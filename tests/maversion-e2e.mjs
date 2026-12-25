// SP6 — « Ma version » d'une séance prête : copie à moi, modifiable ; l'originale ne change pas ; retour possible.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';

const env = makeEnv(), account = new Client(env); await account.register('MaVersion');
assert.equal((await account.post('/api/items', { changes: [{ c: 'config', id: 'main', u: Date.now(), d: { setupDone: true, tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] } }] })).status, 200);
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
const context = await browser.newContext({ viewport: { width: 320, height: 760 }, serviceWorkers: 'block' }), page = await context.newPage(), errors = [];
page.on('pageerror', (e) => errors.push(e.message));
let count = 0; const step = async (name, fn) => { await fn(); count++; console.log('  ✓', name); };
try {
  await page.goto(srv.base); await page.click('[data-act=authPick][data-id=login]'); await page.fill('[name=username]', 'MaVersion'); await page.fill('[name=password]', 'motdepasse1'); await page.click('form[data-submit=login] button[type=submit]');
  await page.waitForSelector('nav.tabs'); await page.waitForFunction(async () => { const { S } = await import('/state.js'); return S.loaded && S.sync === 'ok'; });
  const cat = await page.evaluate(async () => { await import('/views-catalog.js'); const { CATALOG } = await import('/catalog.js'); const e = CATALOG[0]; const { ACT } = await import('/state.js'); ACT.catOpen({ dataset: { id: e.id } }); return { id: e.id, name: e.name }; });
  await step('la séance prête propose « Ma version »', async () => { await page.waitForSelector('#sheet.open [data-act=catMine]'); });
  await step('« Ma version » crée une copie à moi, nommée, liée à l’originale', async () => {
    await page.click('#sheet [data-act=catMine]'); await page.waitForSelector('#mine-ver');
    const s = await page.evaluate(async () => { const { S } = await import('/state.js'); return S.seances.items.map((x) => ({ name: x.name, origin: x.origin, n: x.exercises.length })); });
    assert.equal(s.length, 1); assert.match(s[0].name, /^Ma version : /); assert.equal(s[0].origin.kind, 'cat'); assert.equal(s[0].origin.id, cat.id);
  });
  await step('je modifie ma version : l’originale du catalogue ne change pas', async () => {
    const r = await page.evaluate(async (id) => { const st = await import('/state.js'), { CATALOG, buildSession } = await import('/catalog.js'); const s = st.S.seances.items[0]; const before = buildSession(CATALOG.find((x) => x.id === id)).exercises.length; st.saveSeance({ ...s, exercises: s.exercises.slice(0, 1) }); return { mine: st.S.seances.items[0].exercises.length, orig: buildSession(CATALOG.find((x) => x.id === id)).exercises.length, before }; }, cat.id);
    assert.equal(r.mine, 1); assert.equal(r.orig, r.before);
  });
  await step('« Revenir à l’originale » remet les exercices', async () => {
    await page.evaluate(async () => { const { go, S } = await import('/state.js'); go('library', 'seance', S.seances.items[0].id); }); await page.waitForSelector('#mine-ver [data-act=catRevert]'); await page.click('#mine-ver [data-act=catRevert]');
    await page.waitForSelector('#modal .btn.danger, .dialog .danger, [data-act=askOk]', { timeout: 5000 }).catch(() => {}); await page.locator('button:has-text("Revenir à l’originale")').last().click();
    await page.waitForFunction(async (id) => { const st = await import('/state.js'), { CATALOG, buildSession } = await import('/catalog.js'); return st.S.seances.items[0].exercises.length === buildSession(CATALOG.find((x) => x.id === id)).exercises.length; }, cat.id);
  });
  assert.deepEqual(errors, []); console.log(`\n${count} étapes « Ma version » E2E OK`);
} finally { await browser.close(); }

process.exit(0); // le serveur local garde le programme ouvert : on le ferme, sinon les essais suivants attendent
