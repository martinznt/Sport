// V7 lot 4 (17/12/2026) — vrais écrans, vrai serveur, téléphone 360 px. Chaque étape échoue sur la branche du lot 3.
// Écran allumé (réponse de Martin du 16/12) : allumé par défaut pendant une séance, avec un réglage pour le désactiver.
// Le navigateur libère l'écran allumé quand la page est cachée : il faut le redemander au retour
// (W3C, Screen Wake Lock API, https://www.w3.org/TR/screen-wake-lock/).
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';

const env = makeEnv({ EDIT_PASSWORD: 'secret-admin-de-test' }), member = new Client(env);
await member.register('LotQuatre');
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
let count = 0; const step = async (name, fn) => { await fn(); count++; console.log('  ✓', name); };
// Faux « écran allumé » : compte les demandes et les libérations ; faux état « page cachée / visible ».
const STUB = () => {
  window.__wl = { req: 0, rel: 0 }; window.__vis = 'visible';
  Object.defineProperty(Document.prototype, 'visibilityState', { configurable: true, get: () => window.__vis });
  Object.defineProperty(Document.prototype, 'hidden', { configurable: true, get: () => window.__vis === 'hidden' });
  const wl = { request: async () => { window.__wl.req++; const s = { released: false, release: async () => { if (!s.released) { s.released = true; window.__wl.rel++; } }, addEventListener() {} }; return s; } };
  Object.defineProperty(Navigator.prototype, 'wakeLock', { configurable: true, get: () => wl });
};
async function open(name) {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: 'block' }); await ctx.addInitScript(STUB);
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
  assert.deepEqual(errors, []); await ctx.close();
} finally { await browser.close(); await srv.close?.(); }
console.log(`\n${count} étapes lot 4 (vérification) E2E OK`); process.exit(0);
