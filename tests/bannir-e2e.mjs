// S07 (partie « bannir ») — « Ne plus proposer pendant un mois » : vrais clics, l'exercice disparaît des propositions, puis revient.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';
const env = makeEnv(); await new Client(env).register('Bannir');
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
let count = 0; const step = async (name, fn) => { await fn(); count++; console.log('  ✓', name); };
try {
  const ctx = await browser.newContext({ viewport: { width: 320, height: 760 }, serviceWorkers: 'block' }), page = await ctx.newPage(), errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(srv.base); await page.click('[data-act=authPick][data-id=login]'); await page.fill('[name=username]', 'Bannir'); await page.fill('[name=password]', 'motdepasse1'); await page.click('form[data-submit=login] button[type=submit]');
  await page.waitForSelector('nav.tabs'); await page.waitForFunction(async () => (await import('/state.js')).S.loaded);
  await page.evaluate(async () => { const { S, putItem } = await import('/state.js'); putItem('config', 'main', { setupDone: true, tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] }); S.settings.onboarded = true; });
  const pool = () => page.evaluate(async () => { const { ctx } = await import('/state.js'), g = await import('/generator.js'), lib = await import('/library.js'), eq = new Set(lib.LIBRARY.flatMap((x) => x.needs || []));
    const r = g.candidates('conditioning', ctx(), { eq, level: 3, light: false }); return { ok: r.ok.map((x) => x.name), excluded: r.excluded.map((e) => [e.x?.name || e.name, e.why || e.reasons]) }; });
  let target;
  await step('un exercice est proposé au départ', async () => { const p = await pool(); assert.ok(p.ok.length > 3); target = p.ok[0]; });
  await step('« ⏸ 1 mois » dans Mes préférences : l’exercice sort des propositions', async () => {
    await page.evaluate(async (name) => { const { putItem } = await import('/state.js'), { exKey } = await import('/shared.js'); putItem('pref', 'x-seed', { key: exKey(name), label: name, value: 'neutre', source: 'explicit' }); }, target);
    await page.evaluate(() => { location.hash = '#/profile/prefs'; }); await page.waitForSelector('[data-act=prefBan]');
    await page.locator('[data-act=prefBan]').first().click(); await page.waitForFunction(() => /Revient le/.test(document.querySelector('#main').innerText));
    assert.ok(!(await pool()).ok.includes(target), 'exercice encore proposé');
  });
  await step('un deuxième toucher le remet', async () => {
    await page.locator('[data-act=prefBan]').first().click(); await page.waitForFunction(() => !/Revient le/.test(document.querySelector('#main').innerText));
    assert.ok((await pool()).ok.includes(target));
  });
  await step('une date de retour passée ne bloque plus', async () => {
    await page.evaluate(async (name) => { const { putItem } = await import('/state.js'), { exKey } = await import('/shared.js'); putItem('pref', 'x-seed', { key: exKey(name), label: name, value: 'evite', until: Date.now() - 1000, source: 'explicit' }); }, target);
    assert.ok((await pool()).ok.includes(target));
  });
  assert.deepEqual(errors, []); console.log(`\n${count} étapes « mettre de côté un mois » OK`);
} finally { await browser.close(); }

process.exit(0); // le serveur local garde le programme ouvert : on le ferme, sinon les essais suivants attendent
