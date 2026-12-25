// SP2 — réglages et apparence par défaut des nouveaux comptes : l'admin les règle, un compte tout neuf les reçoit une seule fois.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';
import { cleanGlobal } from '../server/global.js';
import { cleanAppearance } from '../public/appeardef.js';

// Validation côté serveur : valeurs hors liste ignorées
const clean = cleanGlobal('defaults', { settings: { sound: false, volume: 500, soundStyle: 'zzz', redMode: true, defaultRest: 90 }, appearance: { mode: 'dark', tint: 'ardoise', vibe: 'pirate', size: 'xl', evil: 'x' } });
assert.equal(clean.settings.sound, false); assert.equal(clean.settings.redMode, true); assert.equal(clean.settings.volume, 100); assert.equal(clean.settings.soundStyle, undefined); assert.equal(clean.settings.defaultRest, 90);
assert.equal(cleanGlobal('defaults', { settings: {}, langEn: true }).langEn, true); assert.equal(cleanGlobal('defaults', { settings: {} }).langEn, undefined);
assert.deepEqual(clean.appearance, { mode: 'dark', tint: 'ardoise', size: 'xl' }); assert.deepEqual(cleanAppearance(null), {});
console.log('  ✓ la liste fermée refuse les valeurs inconnues');

const env = makeEnv(), ADM = new Client(env); await ADM.register('admin1');
assert.equal((await ADM.post('/api/admin/activate', { password: 'secret-admin-de-test' })).status, 200);
assert.equal((await ADM.put('/api/admin/global/defaults/settings', { data: { settings: { redMode: true, defaultRest: 75, volume: 30 }, appearance: { mode: 'dark', tint: 'ardoise', vibe: 'nature', size: 'l' } } })).status, 200);
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
const context = await browser.newContext({ viewport: { width: 320, height: 760 }, serviceWorkers: 'block' }), page = await context.newPage(), errors = [];
page.on('pageerror', (e) => errors.push(e.message));
try {
  await page.goto(srv.base); await page.click('[data-act=authPick][data-id=register]'); await page.fill('[name=username]', 'NouveauCompte'); await page.fill('[name=password]', 'motdepasse1');
  const pw2 = page.locator('[name=password2], [name=confirm]'); if (await pw2.count()) await pw2.first().fill('motdepasse1');
  await page.click('form[data-submit=register] button[type=submit]'); await page.waitForSelector('nav.tabs', { timeout: 20000 });
  await page.waitForFunction(() => document.documentElement.dataset.tint === 'ardoise' && document.documentElement.dataset.vibe === 'nature' && document.documentElement.dataset.size === 'l');
  console.log('  ✓ le nouveau compte reçoit l’apparence choisie (ardoise, grand air, texte grand)');
  const s = await page.evaluate(async () => { const { S } = await import('/state.js'); return { r: S.settings.redMode, d: S.settings.defaultRest, v: S.settings.volume }; });
  assert.deepEqual(s, { r: true, d: 75, v: 30 }); console.log('  ✓ le nouveau compte reçoit les réglages de séance choisis');
  await page.evaluate(async () => { const { ACT } = await import('/state.js'); ACT.appear({ dataset: { k: 'tint', v: 'marron' } }); });
  await page.reload(); await page.waitForSelector('nav.tabs'); await page.waitForFunction(async () => { const { S } = await import('/state.js'); return S.loaded; });
  assert.equal(await page.evaluate(() => document.documentElement.dataset.tint), 'marron'); console.log('  ✓ son propre choix n’est pas écrasé au rechargement');
  const langSel = async () => { await page.evaluate(async () => { (await import('/state.js')).go('settings', 'dHelp'); }); await page.waitForSelector('[data-lang-note]'); return page.locator('select[name=lang]').count(); };
  assert.equal(await langSel(), 0); console.log('  ✓ l’anglais n’est pas proposé tant que l’administrateur ne l’a pas allumé');
  assert.equal((await ADM.put('/api/admin/global/defaults/settings', { data: { settings: { redMode: true }, langEn: true } })).status, 200);
  await page.reload(); await page.waitForSelector('nav.tabs'); await page.waitForFunction(async () => (await import('/state.js')).S.loaded);
  await page.evaluate(async () => { const { loadGlobal } = await import('/content.js'); await loadGlobal(); });
  assert.equal(await langSel(), 1); console.log('  ✓ une fois allumé, le choix de langue apparaît');
  assert.deepEqual(errors, []);
} finally { await browser.close(); }
console.log('\n5 étapes réglages par défaut E2E OK');

process.exit(0); // le serveur local garde le programme ouvert : on le ferme, sinon les essais suivants attendent
