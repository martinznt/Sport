// V7 lot 7 (17/12/2026) — recontrôle V8 : N-02 (Mon corps en lb et pouces) et N-04 (mot « Assistant » dans l'en-tête),
// vrais écrans, vrai serveur, téléphone 360 px, thème clair et sombre.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';

const env = makeEnv();
const member = new Client(env); await member.register('LotSept');
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
let count = 0; const step = async (name, fn) => { await fn(); count++; console.log('  ✓', name); };
try {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: 'block' }), page = await ctx.newPage(), errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(srv.base); await page.click('[data-act=authPick][data-id=login]'); await page.fill('[name=username]', 'LotSept'); await page.fill('[name=password]', 'motdepasse1'); await page.click('form[data-submit=login] button[type=submit]');
  await page.waitForSelector('nav.tabs'); await page.waitForFunction(async () => (await import('/state.js')).S.loaded);
  await page.evaluate(async () => { const { S, putItem, saveSettings } = await import('/state.js'); putItem('config', 'main', { setupDone: true, tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] }); S.settings.onboarded = true; S.settings.units = 'imperial'; saveSettings(); (await import('/ui.js')).closeSheet(); });
  const body = () => page.evaluate(async () => (await import('/state.js')).item('config', 'body') || {});
  await step('N-02 : « Livres et miles » → Mon corps demande le poids en lb et la taille en pouces', async () => {
    await page.evaluate(async () => { const { go } = await import('/state.js'); go('profile', 'bMeasures'); }); // 8.53.0 : poids et taille dans « Mes mesures »
    await page.waitForSelector('input[data-change=bodyIn][data-k=weight]');
    const unit = async (k) => (await page.locator(`input[data-k=${k}] + em`).innerText()).trim();
    assert.equal(await unit('weight'), 'lb'); assert.equal(await unit('height'), 'po');
  });
  await step('N-02 : 154,3 lb et 69 pouces sont enregistrés en kg et en cm, et relus à l’identique', async () => {
    await page.fill('input[data-k=weight]', '154.3'); await page.dispatchEvent('input[data-k=weight]', 'change');
    await page.waitForFunction(async () => ((await import('/state.js')).item('config', 'body') || {}).weight > 0);
    await page.fill('input[data-k=height]', '69'); await page.dispatchEvent('input[data-k=height]', 'change');
    await page.waitForFunction(async () => ((await import('/state.js')).item('config', 'body') || {}).height > 0);
    const b = await body(); assert.equal(b.weight, 69.99); assert.equal(b.height, 175.3);
    await page.waitForSelector('[data-other=weight]');
    assert.equal(await page.inputValue('input[data-k=weight]'), '154.3'); assert.equal(await page.inputValue('input[data-k=height]'), '69');
    assert.match(await page.locator('[data-other=weight]').innerText(), /soit 70 kg/); assert.match(await page.locator('[data-other=height]').innerText(), /5 pieds 9 pouces, 175 cm/);
  });
  await step('N-02 : la pesée du jour suit aussi (enregistrée en kg)', async () => {
    const perf = await page.evaluate(async () => (await import('/state.js')).ctx().perfs.filter((p) => p.metricId === 'body_weight').at(-1));
    assert.equal(perf.unit, 'kg'); assert.equal(perf.value, 69.99);
  });
  await step('N-02 : en kilos, le formulaire reste en kg et cm, avec l’équivalent dessous', async () => {
    await page.evaluate(async () => { const { S, saveSettings, render } = await import('/state.js'); S.settings.units = 'metric'; saveSettings(); render(); });
    await page.waitForFunction(() => document.querySelector('input[data-k=weight] + em')?.textContent === 'kg');
    assert.equal(await page.inputValue('input[data-k=weight]'), '70'); assert.match(await page.locator('[data-other=weight]').innerText(), /soit 154,3 lb/);
  });
  for (const mode of ['light', 'dark']) {
    await step(`N-04 (${mode === 'light' ? 'clair' : 'sombre'}) : le mot « Assistant » est visible sous 💬, en entier, sans débordement à 360 px`, async () => {
      await page.evaluate(async (m) => { const { S, saveSettings, render } = await import('/state.js'); S.settings.mode = m; saveSettings(); render(); }, mode);
      for (const tab of ['home', 'library', 'profile', 'settings']) {
        await page.evaluate(async (t) => { const { go } = await import('/state.js'); go(t); }, tab);
        const btn = page.locator('header.top [data-act=coachOpen]'); await btn.waitFor();
        assert.equal((await btn.innerText()).replace(/\s+/g, ' ').includes('Assistant'), true, tab);
        const r = await btn.boundingBox(), lbl = await btn.locator('small').boundingBox();
        assert.ok(r.x >= 0 && r.x + r.width <= 360, `${tab} : bouton dans l’écran (${r.x}, ${r.width})`);
        assert.ok(lbl.x >= r.x - 0.5 && lbl.x + lbl.width <= r.x + r.width + 0.5, `${tab} : mot entier dans le bouton`);
        const nav = await page.locator('header.top nav.topicons').boundingBox();
        assert.ok(r.x >= nav.x - 0.5 && r.x + r.width <= nav.x + nav.width + 0.5, `${tab} : bouton non caché par le défilement des raccourcis`);
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 360), `${tab} : pas de défilement horizontal`);
        assert.ok(r.height >= 24 && r.width >= 24, `${tab} : cible assez grande (${r.width} × ${r.height})`);
      }
    });
  }
  assert.deepEqual(errors, [], 'aucune erreur JavaScript');
} catch (e) { console.error(e); process.exit(1); } finally { await browser.close(); await srv.close?.(); }
console.log(`\n${count} étapes lot 7 E2E OK`); process.exit(0);
