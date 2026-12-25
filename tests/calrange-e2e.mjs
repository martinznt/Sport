// S4-1 — vrais clics : le planning se regarde sur une semaine, un mois (par défaut) ou plusieurs semaines.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';

const env = makeEnv(), account = new Client(env); await account.register('PlanningDuree');
assert.equal((await account.post('/api/items', { changes: [{ c: 'config', id: 'main', u: Date.now(), d: { setupDone: true, tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] } }] })).status, 200);
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
const context = await browser.newContext({ viewport: { width: 320, height: 760 }, serviceWorkers: 'block' }), page = await context.newPage(), errors = [];
page.on('pageerror', (e) => errors.push(e.message));
let count = 0; const step = async (name, fn) => { await fn(); count++; console.log('  ✓', name); };
const cells = () => page.locator('[data-date-grid] .cal button.d').count();
try {
  await page.goto(srv.base); await page.click('[data-act=authPick][data-id=login]'); await page.fill('[name=username]', 'PlanningDuree'); await page.fill('[name=password]', 'motdepasse1'); await page.click('form[data-submit=login] button[type=submit]');
  await page.waitForSelector('nav.tabs'); await page.waitForFunction(async () => { const { S } = await import('/state.js'); return S.loaded && S.sync === 'ok'; });
  await page.evaluate(async () => (await import('/state.js')).go('home', 'cal')); await page.waitForSelector('[data-date-grid] .cal');
  await step('par défaut : le mois', async () => { const n = await cells(); assert.ok(n >= 28 && n <= 31, 'jours du mois : ' + n); assert.equal(await page.locator('[data-act=calRange]').count(), 3); });
  await step('« Une semaine » : 7 jours, et ‹ › change de semaine', async () => {
    await page.click('[data-act=calRange][data-v=week]'); await page.waitForFunction(() => document.querySelectorAll('[data-date-grid] .cal button.d').length === 7); const a = await page.locator('[data-date-grid] .row b').first().innerText();
    await page.click('[data-act=calShift][data-id="1"]'); const b = await page.locator('[data-date-grid] .row b').first().innerText(); assert.notEqual(a, b);
  });
  await step('« Plusieurs semaines » : 6 semaines par défaut, le nombre se choisit', async () => {
    await page.click('[data-act=calRange][data-v=weeks]'); await page.waitForFunction(() => document.querySelectorAll('[data-date-grid] .cal button.d').length === 42);
    await page.fill('input[name], [data-change=calWeeks]', '10'); await page.locator('[data-change=calWeeks]').dispatchEvent('change'); await page.waitForFunction(() => document.querySelectorAll('[data-date-grid] .cal button.d').length === 70);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
  });
  await step('toucher un jour ouvre toujours la planification', async () => { await page.click('[data-date-grid] .cal button.d >> nth=3'); await page.waitForSelector('#sheet.open'); });
  await step('« Un mois » revient à la grille du mois', async () => { await page.evaluate(async () => (await import('/ui.js')).closeSheet()); await page.click('[data-act=calRange][data-v=month]'); await page.waitForFunction(() => { const n = document.querySelectorAll('[data-date-grid] .cal button.d').length; return n >= 28 && n <= 31; }); });
  assert.deepEqual(errors, []); console.log(`\n${count} étapes planning E2E OK`);
} finally { await browser.close(); }

process.exit(0); // le serveur local garde le programme ouvert : on le ferme, sinon les essais suivants attendent
