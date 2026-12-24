// V7 lot 4 (17/12/2026) — vrais écrans, vrai serveur, téléphone 360 px. Chaque étape échoue sur la branche du lot 3.
// Écran allumé (réponse de Martin du 16/12) : allumé par défaut pendant une séance, avec un réglage pour le désactiver.
// Le navigateur libère l'écran allumé quand la page est cachée : il faut le redemander au retour
// (W3C, Screen Wake Lock API, https://www.w3.org/TR/screen-wake-lock/).
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';
import { readFileSync } from 'node:fs';

const env = makeEnv({ EDIT_PASSWORD: 'secret-admin-de-test' }), member = new Client(env);
await member.register('LotQuatre');
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
const AXE = readFileSync(new URL('../node_modules/axe-core/axe.min.js', import.meta.url), 'utf8');
const targets = async (page, sel = 'main') => { await page.evaluate(AXE); return page.evaluate(async (x) => (await axe.run(x, { runOnly: ['target-size'] })).violations.flatMap((v) => v.nodes.map((n) => `${n.target[0]} : ${n.any[0]?.message?.slice(0, 80)}`)), sel); };
const contrast = async (page, sel = 'main') => { await page.evaluate(AXE); return page.evaluate(async (x) => (await axe.run(x, { runOnly: ['color-contrast'] })).violations.flatMap((v) => v.nodes.map((n) => `${n.target[0]} : ${n.any[0]?.message?.slice(0, 90)}`)), sel); };
let count = 0; const step = async (name, fn) => { await fn(); count++; console.log('  ✓', name); };
// Faux « écran allumé » : compte les demandes et les libérations ; faux état « page cachée / visible ».
const STUB = () => {
  window.__wl = { req: 0, rel: 0 }; window.__vis = 'visible';
  Object.defineProperty(Document.prototype, 'visibilityState', { configurable: true, get: () => window.__vis });
  Object.defineProperty(Document.prototype, 'hidden', { configurable: true, get: () => window.__vis === 'hidden' });
  const wl = { request: async () => { window.__wl.req++; const s = { released: false, release: async () => { if (!s.released) { s.released = true; window.__wl.rel++; } }, addEventListener() {} }; return s; } };
  Object.defineProperty(Navigator.prototype, 'wakeLock', { configurable: true, get: () => wl });
};
async function open(name, appearance = null) {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: 'block', bypassCSP: true }); await ctx.addInitScript(STUB);
  if (appearance) await ctx.addInitScript((a) => { localStorage.setItem('sea:appearance', JSON.stringify(a)); }, appearance);
  const page = await ctx.newPage(), errors = []; page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(srv.base); await page.click('[data-act=authPick][data-id=login]'); await page.fill('[name=username]', name); await page.fill('[name=password]', 'motdepasse1'); await page.click('form[data-submit=login] button[type=submit]');
  await page.waitForSelector('nav.tabs'); await page.waitForFunction(async () => { const { S } = await import('/state.js'); return S.loaded; });
  await page.evaluate(async () => { const { S, putItem } = await import('/state.js'); putItem('config', 'main', { tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] }); S.settings.onboarded = true; S.settings.autoWarm = false; S.settings.sound = false; S.settings.voice = false; });
  return { ctx, page, errors };
}
const wl = (page) => page.evaluate(() => ({ ...window.__wl }));
const hideShow = (page) => page.evaluate(async () => { window.__vis = 'hidden'; document.dispatchEvent(new Event('visibilitychange')); await new Promise((r) => setTimeout(r, 50)); window.__vis = 'visible'; document.dispatchEvent(new Event('visibilitychange')); await new Promise((r) => setTimeout(r, 200)); });
const SESSION = { id: 'wl-1', name: 'Test écran', exercises: [{ name: 'Gainage', block: 'main', mode: 'time', sets: 2, secMin: 30, secMax: 30, rest: 30 }] };

try {
  const { ctx, page, errors } = await open('LotQuatre');
  await step('écran allumé : réglage activé par défaut, visible dans Paramètres › Pendant la séance', async () => {
    assert.equal(await page.evaluate(async () => (await import('/state.js')).S.settings.keepAwake), true);
    await page.evaluate(() => { location.hash = '#/settings/session'; }); await page.waitForSelector('main input[name=keepAwake]');
    assert.equal(await page.isChecked('main input[name=keepAwake]'), true);
  });
  await step('séance : l’écran reste allumé, et l’est de nouveau quand on revient sur l’appli', async () => {
    await page.evaluate(async (s) => { (await import('/player.js')).startPlayer(s, { fromGenerator: true }); }, SESSION);
    await page.waitForFunction(() => window.__wl.req >= 1);
    const a = await wl(page); await hideShow(page); const b = await wl(page); assert.ok(b.req > a.req, 'redemandé au retour');
    await page.evaluate(async () => { const { S } = await import('/state.js'); const p = await import('/player.js'); p.closePlayer ? p.closePlayer() : null; S.player = null; });
  });
  await step('chrono : l’écran reste allumé, et l’est de nouveau quand on revient sur l’appli', async () => {
    await page.evaluate(() => { window.__wl = { req: 0, rel: 0 }; });
    await page.evaluate(async () => { (await import('/timer.js')).startTimer({ name: 'Essai', work: 30, rest: 10, reps: 3, sets: 1, setRest: 0 }); });
    await page.waitForFunction(() => window.__wl.req >= 1);
    const a = await wl(page); await hideShow(page); const b = await wl(page); assert.ok(b.req > a.req, 'redemandé au retour');
    await page.evaluate(async () => { const { ACT } = await import('/state.js'); ACT.timerStop(); }); await page.waitForTimeout(200);
    assert.ok((await wl(page)).rel >= 1, 'libéré à l’arrêt du chrono');
  });
  await step('réglage désactivé : ni la séance ni le chrono ne gardent l’écran allumé', async () => {
    await page.evaluate(async () => { const { S, saveSettings } = await import('/state.js'); S.settings.keepAwake = false; S.settings.handsFree = false; saveSettings?.(); window.__wl = { req: 0, rel: 0 }; });
    await page.evaluate(async () => { (await import('/timer.js')).startTimer({ name: 'Essai', work: 30, rest: 10, reps: 3, sets: 1, setRest: 0 }); });
    await page.waitForTimeout(400); await hideShow(page);
    assert.equal((await wl(page)).req, 0, 'chrono : pas d’écran allumé');
    await page.evaluate(async () => { const { ACT } = await import('/state.js'); ACT.timerStop(); });
    await page.evaluate(async (s) => { (await import('/player.js')).startPlayer({ ...s, id: 'wl-2' }, { fromGenerator: true }); }, SESSION);
    await page.waitForTimeout(400); await hideShow(page);
    assert.equal((await wl(page)).req, 0, 'séance : pas d’écran allumé');
  });
  await step('C-08, C-16, C-52 : un bouton « Assistant » au même endroit (en-tête) sur toutes les pages ; la fenêtre s’appelle aussi « Assistant »', async () => {
    await page.evaluate(async () => { const p = await import('/player.js'); if ((await import('/state.js')).S.player) p.closePlayer(); });
    for (const r of ['#/home/dash', '#/library/home', '#/library/catalog', '#/library/phases', '#/progress/summary', '#/progress/records', '#/progress/bilan', '#/profile/home', '#/profile/activities', '#/settings/main', '#/settings/display', '#/settings/data', '#/settings/news']) {
      await page.evaluate((x) => { location.hash = x; }, r); await page.waitForTimeout(250);
      const b = page.locator('header.top [data-act=coachOpen]'); assert.equal(await b.count(), 1, `${r} : un seul bouton Assistant dans l’en-tête`);
      assert.ok(await b.isVisible(), `${r} : visible`); assert.equal(await b.getAttribute('aria-label'), 'Assistant');
      const box = await b.boundingBox(); assert.ok(box.width >= 24 && box.height >= 24, `${r} : assez grand pour le doigt`);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `${r} : rien ne dépasse`);
    }
    await page.click('header.top [data-act=coachOpen]'); await page.waitForSelector('.chat h2');
    assert.equal(await page.locator('.chat h2').innerText(), 'Assistant');
    const finder = await page.evaluate(async () => (await import('/finder.js')).FEATURE_INDEX.filter((e) => e.act === 'coachOpen').map((e) => e.title));
    assert.ok(finder.length >= 1 && finder.every((t) => /^Assistant/.test(t)), 'la recherche l’appelle aussi « Assistant » : ' + finder);
  });
  assert.deepEqual(errors, []); await ctx.close();
  await step('C-31 : nombres à virgule (format français) dans Mon corps et Records', async () => {
    const o = await open('LotQuatre');
    await o.page.evaluate(async () => { const { S, putItem } = await import('/state.js'); S.settings.units = 'metric';
      putItem('perf', 'bw-a', { metricId: 'body_weight', value: 70, unit: 'kg', date: Date.now() - 864e5 * 10, source: 'measured' });
      putItem('perf', 'bw-b', { metricId: 'body_weight', value: 71.5, unit: 'kg', date: Date.now() - 864e5, source: 'measured' });
      putItem('perf', 'sq-a', { metricId: 'squat_1rm', value: 107.5, unit: 'kg', date: Date.now() - 864e5, source: 'measured' }); });
    for (const r of ['#/profile/bMeasures', '#/progress/records']) {
      await o.page.evaluate((x) => { location.hash = x; }, r); await o.page.waitForTimeout(300);
      const t = await o.page.locator('main').innerText();
      assert.doesNotMatch(t, /\d\.\d+\s?(kg|lb|cm|%)/, `${r} : pas de point décimal`); assert.match(t, /71,5|107,5/, `${r} : la valeur avec une virgule`);
    }
    assert.deepEqual(o.errors, []); await o.ctx.close();
  });
  await step('C-32 : avec « Livres et miles », les exemples en kg ou km donnent aussi les lb ou les miles (Aide, Toutes les mises à jour, Mes sports)', async () => {
    const o = await open('LotQuatre');
    await o.page.evaluate(async () => { const { S, saveSettings } = await import('/state.js'); S.settings.units = 'imperial'; saveSettings(); });
    for (const r of ['#/settings/help', '#/settings/updates', '#/profile/activities']) {
      await o.page.evaluate((x) => { location.hash = x; }, r); await o.page.waitForTimeout(300);
      await o.page.evaluate(() => document.querySelectorAll('main details').forEach((d) => { d.open = true; })); await o.page.waitForTimeout(150);
      const t = await o.page.locator('main').innerText(), bad = [];
      for (const m of t.matchAll(/\d+(?:,\d+)?(?:\s+à\s+\d+(?:,\d+)?)?\s(kg|km)\b(.{0,24})/g)) if (!/\b(lb|mi)\b/.test(m[2])) bad.push(m[0]);
      assert.deepEqual(bad, [], `${r} : chaque exemple a aussi son équivalent`);
    }
    // Trouvé pendant le lot 3 : « Charges max estimées » écrivait des kg même en « Livres et miles ».
    await o.page.evaluate(async () => { const { addHistory } = await import('/state.js'); addHistory({ id: 'h-rm', sessionName: 'Jambes', startedAt: Date.now() - 864e5, durationSeconds: 1800, data: { rpe: 3, exercises: [{ name: 'Squats', sets: [{ reps: 5, load: 100, done: true }] }] } }); });
    await o.page.evaluate(async () => { const { ACT } = await import('/state.js'); ACT.rmOpen(); }); await o.page.waitForSelector('#sheet [data-act=rmPick]');
    await o.page.click('#sheet [data-act=rmPick]'); await o.page.waitForTimeout(200);
    const sheet = await o.page.locator('#sheet').innerText();
    assert.doesNotMatch(sheet.replace(/\([^()]*kg\)/g, ''), /\d\s?kg\b/, 'charges max : les kg seulement entre parenthèses, après les lb'); assert.match(sheet, /220,5 lb/, '100 kg × 5 écrit 220,5 lb');
    assert.deepEqual(o.errors, []); await o.ctx.close();
  });
  await step('C-33, C-34, C-35 : « Voir les autres séances », les « Comment … » de l’Aide et des Icônes, et « Raconter ma séance » assez grands pour le doigt (24 px au moins)', async () => {
    const o = await open('LotQuatre'), bad = [];
    for (const r of ['#/library/catalog', '#/settings/help', '#/settings/icons']) {
      await o.page.evaluate((x) => { location.hash = x; }, r); await o.page.waitForTimeout(400);
      if (r === '#/library/catalog') { await o.page.click('[data-act=catPick][data-k=sport][data-v=climbing]'); await o.page.click('[data-act=catPick][data-k=level][data-v=all]'); } // 8.54.0 : sport puis niveau
      if (r === '#/library/catalog') await o.page.locator('main summary', { hasText: /autres séances/ }).first().waitFor({ timeout: 8000 });
      if (r === '#/library/catalog') assert.equal(await o.page.locator('main summary', { hasText: /Voir les 1 autres/ }).count(), 0, 'accord : « Voir l’autre séance »');
      if (r === '#/library/catalog') assert.ok(await o.page.locator('main summary', { hasText: /Voir les \d+ autres séances/ }).count(), 'le résumé « Voir les … autres séances » est bien là');
      bad.push(...(await targets(o.page, 'main')).map((x) => `${r} ${x}`));
      // Plus strict que l'outil (qui accepte une petite zone bien espacée) : la hauteur elle-même.
      for (const sm of await o.page.locator('main summary').filter({ hasText: /^(Voir les \d+ autres séances|Voir l’autre séance|Comment .*)$/ }).all()) {
        const b = await sm.boundingBox(); if (b && b.height < 24) bad.push(`${r} « ${(await sm.innerText()).slice(0, 40)} » : ${Math.round(b.height)} px de haut`);
      }
    }
    await o.page.evaluate(async () => { const { ACT } = await import('/state.js'); ACT.quickLog({ dataset: {} }); }); await o.page.waitForSelector('#sheet summary');
    bad.push(...(await targets(o.page, '#sheet')).map((x) => `Raconter ma séance ${x}`));
    assert.deepEqual(bad, []); assert.deepEqual(o.errors, []); await o.ctx.close();
  });
  await step('C-51 : le choix « English » est caché tant que la traduction n’est pas complète (sauf pour revenir au français)', async () => {
    const o = await open('LotQuatre');
    await o.page.evaluate(() => { location.hash = '#/settings/dHelp'; }); await o.page.waitForSelector('main [data-lang-note]', { state: 'attached' });
    assert.equal(await o.page.locator('main option[value=en]').count(), 0, 'pas de choix English');
    assert.match(await o.page.locator('main [data-lang-note]').textContent(), /français/i);
    await o.page.evaluate(async () => { const { S, render } = await import('/state.js'); S.settings.lang = 'en'; render(); }); await o.page.waitForTimeout(300);
    assert.equal(await o.page.locator('main select[name=lang] option[value=fr]').count(), 1, 'qui l’avait choisi peut revenir au français');
    await o.page.evaluate(async () => { const { S, render } = await import('/state.js'); S.settings.lang = 'fr'; render(); });
    assert.deepEqual(o.errors, []); await o.ctx.close();
  });
  await step('H-13 : avec « Livres et miles », un record se saisit en lb et s’enregistre en kg', async () => {
    const o = await open('LotQuatre');
    await o.page.evaluate(async () => { const { S, saveSettings } = await import('/state.js'); S.settings.units = 'imperial'; saveSettings(); });
    await o.page.evaluate(async () => { const { ACT } = await import('/state.js'); ACT.perfAdd({ dataset: { id: 'squat_1rm' } }); });
    await o.page.waitForSelector('#sheet form[data-submit=perfSave] input[name=value]');
    assert.equal(await o.page.locator('#sheet form[data-submit=perfSave] .unitbox em').first().innerText(), 'lb', 'le champ dit lb');
    await o.page.fill('#sheet input[name=value]', '220.5'); await o.page.click('#sheet form[data-submit=perfSave] button[type=submit]'); await o.page.waitForTimeout(300);
    const kg = await o.page.evaluate(async () => { const { itemsOf } = await import('/state.js'); return itemsOf('perf').filter((p) => p.metricId === 'squat_1rm').sort((a, b) => b.updatedAt - a.updatedAt || b.date - a.date)[0]; });
    assert.equal(kg.unit, 'kg'); assert.ok(Math.abs(kg.value - 100) < 0.05, `220,5 lb enregistrées comme 100 kg (reçu ${kg.value})`);
    await o.page.evaluate(async () => { const { ACT } = await import('/state.js'); ACT.perfAdd({ dataset: { id: 'squat_1rm' } }); }); await o.page.waitForSelector('#sheet input[name=value]');
    assert.deepEqual(o.errors, []); await o.ctx.close();
  });
  await step('Thème par défaut = celui du système (demande de Martin du 16/12) ; il suit le système en direct ; un choix déjà fait est gardé', async () => {
    for (const scheme of ['light', 'dark']) {
      const c = await browser.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: 'block', colorScheme: scheme }), p = await c.newPage();
      await p.goto(srv.base); await p.waitForFunction(() => document.documentElement.dataset.mode);
      assert.equal(await p.evaluate(() => document.documentElement.dataset.mode), scheme, `système ${scheme}, rien de choisi`);
      const other = scheme === 'light' ? 'dark' : 'light'; await p.emulateMedia({ colorScheme: other }); await p.waitForTimeout(200);
      assert.equal(await p.evaluate(() => document.documentElement.dataset.mode), other, 'suit le système en direct');
      await c.close();
    }
    const c = await browser.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: 'block', colorScheme: 'light' });
    await c.addInitScript(() => { if (!localStorage.getItem('sea:appearance')) localStorage.setItem('sea:appearance', JSON.stringify({ mode: 'dark' })); });
    const p = await c.newPage(); await p.goto(srv.base); await p.waitForFunction(() => document.documentElement.dataset.mode);
    assert.equal(await p.evaluate(() => document.documentElement.dataset.mode), 'dark', 'un thème déjà choisi est gardé'); await c.close();
  });
  for (const mode of ['light', 'dark']) {
    await step(`C-28, C-29 thème ${mode === 'light' ? 'clair' : 'sombre'} : états (solide, en développement, à renforcer) et éditeur « Organiser » lisibles`, async () => {
      const o = await open('LotQuatre', { mode });
      assert.equal(await o.page.evaluate(() => document.documentElement.dataset.mode), mode);
      await o.page.evaluate(() => { location.hash = '#/profile/home'; }); await o.page.waitForTimeout(300);
      await o.page.evaluate(() => { const d = document.createElement('div'); d.id = 'etats'; d.className = 'card'; d.innerHTML = '<div class="legend small"><span class="tag ok">solide</span><span class="tag info">en développement</span><span class="tag warn">à renforcer</span><span class="tag">non renseignée</span></div>'; document.querySelector('main').prepend(d); });
      const bad = (await contrast(o.page, '#etats')).map((x) => `états ${x}`);
      for (const to of ['library/home', 'profile/home']) {
        await o.page.evaluate(async (t) => { const { ACT } = await import('/state.js'); ACT.layEditAt({ dataset: { to: t } }); }, to); await o.page.waitForSelector('[data-act=layQuit]');
        bad.push(...(await contrast(o.page, 'main')).map((x) => `éditeur ${to} ${x}`));
        await o.page.click('[data-act=layQuit]'); await o.page.waitForTimeout(200);
        if (await o.page.locator('#dialog.open [data-dlg="1"]').count()) await o.page.click('#dialog.open [data-dlg="1"]');
      }
      assert.deepEqual(bad, []); assert.deepEqual(o.errors, []); await o.ctx.close();
    });
  }
} finally { await browser.close(); await srv.close?.(); }
console.log(`\n${count} étapes lot 4 (vérification) E2E OK`); process.exit(0);
