// S04 « séance » : cocher « Rappeler mon test… » ajoute le repère aux suspensions d'endurance d'une séance préparée.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';
const env = makeEnv(); await new Client(env).register('EndBase');
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
let count = 0; const step = async (name, fn) => { await fn(); count++; console.log('  ✓', name); };
try {
  const ctx = await browser.newContext({ viewport: { width: 320, height: 760 }, serviceWorkers: 'block' }), page = await ctx.newPage(), errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(srv.base); await page.click('[data-act=authPick][data-id=login]'); await page.fill('[name=username]', 'EndBase'); await page.fill('[name=password]', 'motdepasse1'); await page.click('form[data-submit=login] button[type=submit]');
  await page.waitForSelector('nav.tabs'); await page.waitForFunction(async () => (await import('/state.js')).S.loaded);
  await page.evaluate(async () => { const { S, putItem } = await import('/state.js'); putItem('config', 'main', { setupDone: true, tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] }); S.settings.onboarded = true; putItem('activity', 'act-climbing_boulder', { preset: 'climbing_boulder', label: 'Bloc', emoji: '🧗', archived: false }); putItem('fingertest', 'ft-1', { mode: 'dyn', date: Date.now() - 864e5, values: [], endKg: 21 }); });
  const notes = () => page.evaluate(async () => { const { ctx } = await import('/state.js'), g = await import('/generator.js'), lib = await import('/library.js'), { applyEnduranceTest } = await import('/endbase.js'); const c = ctx();
    const hang = lib.LIBRARY.find((x) => x.name === 'Repeaters 7/3'); const ex = [{ ...hang, libId: hang.id, note: '' }];
    return applyEnduranceTest(ex, c.fingertests, !!c.config?.sports?.endBase, c.settings).exercises[0].note; });
  await step('le test est lu par l’application (ctx.fingertests)', async () => assert.equal(await page.evaluate(async () => (await import('/state.js')).ctx().fingertests.length), 1));
  await step('sans la case : aucune phrase ajoutée', async () => assert.equal(await notes(), ''));
  await step('la case « Rappeler mon test… » du Carnet est cochable et garde le choix', async () => {
    await page.evaluate(() => { location.hash = '#/profile/climbing'; }); await page.waitForSelector('#plus-escalade summary'); await page.click('#plus-escalade summary'); await page.waitForSelector('[data-change=endBase]'); await page.check('[data-change=endBase]');
    await page.waitForFunction(async () => !!(await import('/state.js')).ctx().config?.sports?.endBase);
  });
  await step('avec la case : le repère de ton test (deux unités) est écrit sur la suspension', async () => { const n = await notes(); assert.match(n, /21 kg \(46,3 lb\)|21 kg \(46\.3 lb\)/); });
  assert.deepEqual(errors, []); console.log(`\n${count} étapes S04 séance E2E OK`);
} finally { await browser.close(); }

process.exit(0); // le serveur local garde le programme ouvert : on le ferme, sinon les essais suivants attendent
