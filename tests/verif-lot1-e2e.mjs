// V7 lot 1 (16/12/2026) — vrais écrans, vrai serveur, téléphone 360 px. Constats de docs/verification/CONSTATS.md :
// C-01/C-02 couleurs lisibles en thème clair, C-03 notifications déjà vues lisibles en sombre, C-04 « Livres et
// miles » dans les mesures, C-06/C-07 et Q7 avertissement de santé visible.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';

const env = makeEnv(), user = new Client(env);
await user.register('LotUn');
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
const AXE = readFileSync(new URL('../node_modules/axe-core/axe.min.js', import.meta.url), 'utf8');
let count = 0; const step = async (name, fn) => { await fn(); count++; console.log('  ✓', name); };
async function open(appearance) {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: 'block', bypassCSP: true });
  await ctx.addInitScript((a) => { localStorage.setItem('sea:appearance', JSON.stringify(a)); }, appearance);
  const page = await ctx.newPage(), errors = []; page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(srv.base); await page.click('[data-act=authPick][data-id=login]'); await page.fill('[name=username]', 'LotUn'); await page.fill('[name=password]', 'motdepasse1'); await page.click('form[data-submit=login] button[type=submit]');
  await page.waitForSelector('nav.tabs'); await page.waitForFunction(async () => { const { S } = await import('/state.js'); return S.loaded; });
  await page.evaluate(async () => { const { S, putItem } = await import('/state.js'); putItem('config', 'main', { tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] }); S.settings.onboarded = true; });
  return { ctx, page, errors };
}
const hash = async (page, h) => { await page.evaluate((x) => { location.hash = x; }, h); await page.waitForFunction((x) => location.hash === x, h); await page.waitForTimeout(250); };
const contrast = async (page, sel = 'body') => { await page.evaluate(AXE); return page.evaluate(async (s) => (await axe.run(s, { runOnly: ['color-contrast'] })).violations.flatMap((v) => v.nodes.map((n) => `${n.target[0]} : ${n.any[0]?.message?.slice(0, 90)}`)), sel); };
try {
  for (const [label, appearance] of [['Or (par défaut)', { mode: 'light' }], ['couleur choisie : jaune contraste élevé, ambiance Nature', { mode: 'light', vibe: 'nature', accent: '#ffd60a' }], ['ambiance Chaleureux', { mode: 'light', vibe: 'chaleureux' }]]) {
    await step(`C-01/C-02 thème clair, ${label} : aucun texte illisible sur les pages principales`, async () => {
      const { ctx, page, errors } = await open(appearance);
      assert.equal(await page.evaluate(() => document.documentElement.dataset.mode), 'light', 'le thème clair est vraiment affiché');
      const bad = [];
      for (const r of ['#/home', '#/library', '#/library/catalog', '#/profile/training', '#/profile', '#/settings']) { await hash(page, r); bad.push(...(await contrast(page, 'main')).map((x) => `${r} ${x}`)); }
      bad.push(...(await contrast(page, 'nav.tabs')).map((x) => `barre du bas ${x}`));
      assert.deepEqual(bad, []); assert.deepEqual(errors, []); await ctx.close();
    });
  }
  await step('C-03 thème sombre : une notification déjà vue reste lisible', async () => {
    const { ctx, page } = await open({ mode: 'dark' });
    await page.evaluate(() => { const d = document.createElement('div'); d.id = 'essai'; d.className = 'card'; d.innerHTML = '<div class="nitem seen"><span class="nic">🔔</span><div class="grow"><b>Déjà vue</b><details class="how mini"><summary>Comment faire ?</summary><p>Texte</p></details><p class="tiny muted">il y a 2 jours</p></div></div>'; document.querySelector('main').prepend(d); });
    assert.deepEqual(await contrast(page, '#essai'), []); await ctx.close();
  });
  await step('C-04 « Livres et miles » : poids et charges en lb dans Mon corps et Records', async () => {
    const { ctx, page } = await open({ mode: 'dark' });
    await page.evaluate(async () => { const { S, putItem, saveSettings } = await import('/state.js'); S.settings.units = 'imperial'; saveSettings();
      putItem('perf', 'bw-a', { metricId: 'body_weight', value: 70, unit: 'kg', date: Date.now() - 864e5 * 10, source: 'measured' });
      putItem('perf', 'bw-b', { metricId: 'body_weight', value: 71.5, unit: 'kg', date: Date.now() - 864e5, source: 'measured' });
      putItem('perf', 'sq-a', { metricId: 'squat_1rm', value: 107.5, unit: 'kg', date: Date.now() - 864e5, source: 'measured' }); });
    for (const [r, want] of [['#/profile/bMeasures', /157,6 lb/], ['#/profile/perfs', /237 lb/], ['#/profile/analyse', /157,6 lb/]]) {
      await hash(page, r); if (r === '#/profile/analyse') await page.click('#about-me > summary'); const t = await page.locator('main').innerText();
      assert.doesNotMatch(t.replace(/\([^()]*kg\)/g, ''), /\d\s?kg\b/, `${r} : les kg seulement entre parenthèses, après les lb (deux unités partout, 24/12)`); assert.match(t, want, `${r} : la valeur en lb`);
    }
    await page.evaluate(async () => (await import('/state.js')).ACT.weighIn());
    assert.equal(await page.locator('#sheet form[data-submit=weighSave] em').innerText(), 'lb', 'la pesée se tape en lb');
    await page.fill('#sheet input[name=kg]', '165'); await page.click('#sheet form[data-submit=weighSave] button[type=submit]');
    const kg = await page.evaluate(async () => { const { itemsOf } = await import('/state.js'); return itemsOf('perf').filter((p) => p.metricId === 'body_weight').sort((a, b) => b.date - a.date)[0].value; });
    // 8.50.0 (N-02) : le poids garde 0,01 kg (avant 0,1 kg : 74,8 kg se relisait 164,9 lb). La conversion reste exigée exacte.
    assert.equal(kg, 74.84, '165 lb enregistrées comme 74,84 kg');
    assert.equal(Math.round(kg * 2.20462262 * 10) / 10, 165, '74,84 kg se relisent 165 lb, comme tapé');
    await ctx.close();
  });
  await step('C-06, C-07 et Q7 : avertissement de santé visible (Coach, détail d’une séance prête, Carnet, Meilleures séances, Bilan)', async () => {
    const { ctx, page } = await open({ mode: 'dark' });
    const note = /pas un avis médical/i;
    for (const r of ['#/library/catalog', '#/library/best', '#/profile/bilan']) { await hash(page, r); assert.ok(await page.locator('main .medical-note').isVisible(), `${r} : avertissement visible`); assert.match(await page.locator('main .medical-note').innerText(), note); }
    await hash(page, '#/library/catalog'); await page.click('[data-act=catPick][data-k=sport][data-v=climbing]'); await page.click('[data-act=catPick][data-k=level][data-v=all]'); /* 8.54.0 : sport puis niveau */ await page.locator('[data-act=catOpen]').first().click(); await page.waitForSelector('#sheet.open .catd');
    assert.ok(await page.locator('#sheet.open .medical-note').isVisible(), 'détail d’une séance prête');
    await page.evaluate(async () => { const { closeSheet } = await import('/ui.js'); closeSheet(); (await import('/state.js')).ACT.coachOpen(); });
    await page.waitForSelector('#sheet.open .chat'); assert.ok(await page.locator('#sheet.open .chat .medical-note').isVisible(), 'fenêtre Coach');
    await ctx.close();
  });
  console.log(`\n${count} étapes lot 1 (vérification) E2E OK`);
} finally { await browser.close(); await srv.close?.(); }
process.exit(0);
