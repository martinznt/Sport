// S4 (11/12/2026) — « Vérifier ma séance » : réparation en un toucher, sur une vraie séance enregistrée, à 360 px.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';

const env = makeEnv(), account = new Client(env); await account.register('Reparer');
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
const page = await (await browser.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: 'block' })).newPage(), errors = [];
page.on('pageerror', (e) => errors.push(e.message));
let count = 0; const step = async (name, fn) => { await fn(); count++; console.log('  ✓', name); };
const order = () => page.evaluate(async () => (await import('/state.js')).getSeance('fix-me').exercises.map((e) => e.libId));
try {
  await page.goto(srv.base); await page.click('[data-act=authPick][data-id=login]'); await page.fill('[name=username]', 'Reparer'); await page.fill('[name=password]', 'motdepasse1'); await page.click('form[data-submit=login] button[type=submit]');
  await page.waitForSelector('nav.tabs');
  await page.evaluate(async () => { const { saveSeance, go } = await import('/state.js'); const x = (libId, o = {}) => ({ id: libId, libId, name: libId, mode: 'time', sets: 1, secMin: 600, secMax: 600, rest: 0, block: 'main', ...o });
    saveSeance({ id: 'fix-me', name: 'À réparer', activity: 'climbing_boulder', exercises: [x('arc'), x('hang-max', { secMin: 10, secMax: 10, sets: 6, rest: 180 })] }); go('library', 'seance', 'fix-me'); });
  await step('ordre réparé en un toucher : force d’abord, endurance ensuite, enregistré', async () => {
    await page.waitForSelector('.checkcard'); await page.click('.checkcard > summary');
    assert.match(await page.locator('.checkcard').innerText(), /Ordre à revoir/);
    await page.click('[data-act=checkFix][data-v=order]');
    await page.waitForFunction(async () => (await import('/state.js')).getSeance('fix-me').exercises[0].libId === 'hang-max');
    assert.deepEqual(await order(), ['hang-max', 'arc']);
    assert.doesNotMatch(await page.locator('.checkcard').innerText(), /Ordre à revoir/);
  });
  await step('échauffement ajouté en un toucher, au début, sans matériel', async () => {
    if (!(await page.locator('.checkcard').evaluate((d) => d.open))) await page.click('.checkcard > summary');
    await page.click('[data-act=checkFix][data-v=warmup]');
    await page.waitForFunction(async () => (await import('/state.js')).getSeance('fix-me').exercises[0].block === 'warmup');
    const s = await page.evaluate(async () => (await import('/state.js')).getSeance('fix-me'));
    assert.ok(s.exercises.filter((e) => e.block === 'warmup').length >= 1); assert.deepEqual(s.exercises.filter((e) => e.block === 'main').map((e) => e.libId), ['hang-max', 'arc']);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), true);
  });
  assert.deepEqual(errors, []);
  console.log(`\n${count} étapes réparation en un toucher E2E OK`);
} finally { await browser.close(); await srv.close?.(); }
process.exit(0);
