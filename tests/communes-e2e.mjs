// Fonctions communes reprises du Livre de recettes (24/12), vrais clics à 360 px, avec deux appareils du même compte.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';

const env = makeEnv(), c = new Client(env); await c.register('DeuxAppareils');
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {}), errors = [];
const open = async (init) => {
  const p = await (await browser.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: 'block', deviceScaleFactor: process.env.SHOTS ? 2 : 1 })).newPage(); p.on('pageerror', (e) => errors.push(e.message)); p.on('dialog', (d) => d.accept().catch(() => {}));
  if (init) await p.addInitScript(init);
  await p.goto(srv.base); await p.click('[data-act=authPick][data-id=login]'); await p.fill('[name=username]', 'DeuxAppareils'); await p.fill('[name=password]', 'motdepasse1'); await p.click('form[data-submit=login] button[type=submit]'); await p.waitForSelector('nav.tabs'); return p;
};
const to = (p, x) => p.evaluate((v) => { location.hash = v; }, x);
const sync = (p) => p.evaluate(async () => { const m = await import('/state.js'); for (let i = 0; i < 50; i++) { await m.syncAll(); if (!m.S.syncing && !m.pendingCount()) return; await new Promise((r) => setTimeout(r, 60)); } });
const until = async (p, fn) => { for (let i = 0; i < 80; i++) { if (await p.evaluate(fn)) return; await p.waitForTimeout(60); } assert.fail('jamais vrai : ' + fn); }; // waitForFunction(async…) passerait toujours
const shot = async (p, n) => { if (process.env.SHOTS) await p.screenshot({ path: `${process.env.SHOTS}/${n}.png`, fullPage: true }); };
const fits = async (p) => assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'pas de débordement');
let count = 0; const step = async (name, fn) => { await fn(); count++; console.log('  ✓', name); };
try {
  const a = await open(() => { try { Object.defineProperty(navigator, 'wakeLock', { value: { request: () => Promise.reject(new Error('refus')) } }); } catch { /* rien */ } }), b = await open();
  await step('deux unités affichées partout, et le réglage les retire', async () => {
    await a.evaluate(async () => { const { saveSeance } = await import('/state.js'); saveSeance({ id: 'dos-lourd', name: 'Dos lourd', exercises: [{ id: 'e1', name: 'Rowing', sets: 3, repsMin: 8, repsMax: 8, load: '40 kg', rest: 60 }] }); });
    await to(a, '#/library/seance/dos-lourd'); await a.waitForFunction(() => /40 kg \(88,2 lb\)/.test(document.querySelector('#main').innerText)); await shot(a, 'communes-unites'); await fits(a);
    await to(a, '#/settings/dHelp'); await a.uncheck('input[name=twoUnits]'); await to(a, '#/library/seance/dos-lourd'); await a.waitForFunction(() => /40 kg/.test(document.querySelector('#main').innerText)); await a.waitForTimeout(150); assert.doesNotMatch(await a.locator('#main').innerText(), /88,2 lb/);
    await to(a, '#/settings/dHelp'); await a.check('input[name=twoUnits]');
  });
  await step('corbeille : supprimer une séance, la voir et la reprendre depuis l’autre appareil', async () => {
    await a.evaluate(async () => (await import('/state.js')).deleteSeance('dos-lourd')); await sync(a); await sync(b);
    await to(b, '#/settings/data'); await b.click('[data-act=setSub][data-id=corbeille]'); await b.waitForSelector('[data-trash]'); assert.match(await b.locator('[data-trash]').innerText(), /Dos lourd[\s\S]*30 jours/); await shot(b, 'communes-corbeille'); await fits(b);
    await b.click('[data-act=trashBack]'); await b.waitForSelector('[data-trash-empty]'); await sync(b); await sync(a);
    assert.equal(await a.evaluate(async () => (await import('/state.js')).getSeance('dos-lourd')?.exercises[0].load), '40 kg');
  });
  await step('le brouillon commencé ici se continue sur l’autre appareil, et disparaît partout une fois terminé', async () => {
    await a.evaluate(async () => { const { ACT } = await import('/state.js'); ACT.cpNew(); }); await a.waitForSelector('#main [data-act=cpStep][data-d="1"]:visible');
    await a.locator('#main [data-act=cpStep][data-d="1"]:visible').first().click(); await until(a, async () => !!(await import('/state.js')).item('draft', 'climbplan')); await sync(a); await sync(b);
    await to(b, '#/library/home'); await b.evaluate(async () => { const { ACT } = await import('/state.js'); ACT.newChoose(); }); await b.click('#sheet [data-act=cpResume]');
    await until(b, async () => ((await import('/state.js')).S.cp?.step || 1) > 1);
    await b.evaluate(async () => { const { ACT } = await import('/state.js'); ACT.cpNew(); }); await sync(b); await sync(a);
    assert.equal(await a.evaluate(async () => { const { savedDraft } = await import('/views-climbplan.js'); return savedDraft().step || 1; }), 1);
  });
  await step('réglage gardé seulement sur cet appareil : l’autre garde le sien', async () => {
    await to(a, '#/settings/data'); await a.click('[data-act=setSub][data-id=appareil]'); await a.waitForSelector('input[data-change=deviceGroup][name=sons]'); assert.equal(await a.locator('input[data-change=deviceGroup]:checked').count(), 0, 'rien de coché d’avance');
    await a.check('input[name=sons]'); await shot(a, 'communes-appareil'); await fits(a); await to(a, '#/settings/session'); await a.uncheck('input[name=vibration]'); await sync(a); await sync(b);
    const vib = (p) => p.evaluate(async () => (await import('/state.js')).S.settings.vibration); assert.equal(await vib(a), false); assert.equal(await vib(b), true); await sync(a); assert.equal(await vib(a), false, 'gardé après une synchronisation');
    await to(a, '#/settings/appareil'); await a.uncheck('input[name=sons]'); assert.equal(await vib(a), true, 'le compte reprend la main');
  });
  await step('téléphone qui refuse l’écran allumé : c’est dit pendant la séance', async () => {
    await a.evaluate(async () => { const { ACT } = await import('/state.js'); ACT.catPlay({ dataset: { id: (await import('/catalog.js')).CATALOG[0].id } }); }); await a.waitForSelector('#player', { state: 'visible' });
    await a.waitForFunction(() => /ne permet pas de le garder allumé/.test(document.querySelector('#toast').textContent)); await shot(a, 'communes-ecran');
  });
  assert.deepEqual(errors, []); console.log(`communes-e2e : ${count} étapes OK`);
} finally { await browser.close(); await srv.close?.(); }
process.exit(0); // le navigateur est fermé : rien à attendre
