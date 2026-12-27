// Vrais clics, écran du Galaxy A05s (360 × 800) : Sport v1 (SPT-005, SPT-033). La natation et les sports libres sont
// masqués partout sans rien supprimer ; l'historique reste ; « Afficher aussi… » les fait revenir d'un toucher.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';

const env = makeEnv(), account = new Client(env); await account.register('SportV1');
const now = Date.now();
assert.equal((await account.post('/api/items', { changes: [
  { c: 'config', id: 'main', u: now, d: { setupDone: true, tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] } },
  { c: 'activity', id: 'act-climbing_boulder', u: now, d: { preset: 'climbing_boulder', label: 'Escalade — bloc', archived: false } },
  { c: 'activity', id: 'act-swimming', u: now, d: { preset: 'swimming', label: 'Natation', archived: false } },
  { c: 'activity', id: 'custom-velo', u: now, d: { preset: '', label: 'Vélo', emoji: '🚴', archived: false } },
] })).status, 200);
for (const [id, name] of [['h-nage', 'Natation du lundi'], ['h-velo', 'Vélo du mardi'], ['h-bloc', 'Bloc du mercredi']])
  assert.equal((await account.post('/api/history', { id, sessionName: name, startedAt: now - 86400000, durationSeconds: 1800, data: { exercises: [] } })).status, 200);
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
const context = await browser.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: 'block' }), page = await context.newPage(), errors = [];
page.on('pageerror', (e) => errors.push(e.message));
let count = 0; const step = async (name, fn) => { await fn(); count++; console.log('  ✓', name); };
const state = () => page.evaluate(async () => { const { ctx, S } = await import('/state.js'); return { acts: Object.keys(ctx().activities).sort(), history: S.history.length }; });
try {
  await page.goto(srv.base); await page.click('[data-act=authPick][data-id=login]'); await page.fill('[name=username]', 'SportV1'); await page.fill('[name=password]', 'motdepasse1'); await page.click('form[data-submit=login] button[type=submit]');
  await page.waitForSelector('nav.tabs'); await page.waitForFunction(async () => { const { S } = await import('/state.js'); return S.loaded && S.sync === 'ok'; });
  await step('par défaut : ni natation ni vélo proposés ; les 3 séances passées sont toujours là', async () => {
    assert.deepEqual(await state(), { acts: ['climbing_boulder'], history: 3 });
    await page.evaluate(() => { location.hash = '#/profile/activities'; }); await page.waitForSelector('#main [data-sujet=choix]'); if (!await page.locator('#main [data-sujet=choix][open]').count()) await page.click('#main [data-sujet=choix] > summary'); await page.waitForSelector('input[data-change=showAllSports]');
    assert.equal(await page.locator('#main [data-act=sportPick][data-id=swimming]').count(), 0, 'natation absente de Mes sports');
    assert.ok(await page.locator('#main [data-act=sportPick][data-id=running]').count() > 0, 'course présente');
    assert.doesNotMatch(await page.locator('#main').innerText(), /Mes activités personnalisées/);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'rien ne dépasse à 360 px');
  });
  await step('pas de natation dans le créateur de séance', async () => {
    await page.evaluate(async () => { const m = await import('/views-climbplan.js'); m.openWizard({ sport: 'climbing_boulder', auto: false }); }); await page.waitForSelector('#main [data-act=cpSport]');
    assert.equal(await page.locator('#main [data-act=cpSport][data-id=swimming]').count(), 0);
    assert.equal(await page.locator('#main [data-act=cpSport][data-id=custom-velo]').count(), 0);
  });
  await step('« Afficher aussi… » : natation et vélo reviennent, rien n’a été perdu ; décocher les remasque', async () => {
    await page.evaluate(() => { location.hash = '#/profile/activities'; }); await page.waitForSelector('#main [data-sujet=choix]'); if (!await page.locator('#main [data-sujet=choix][open]').count()) await page.click('#main [data-sujet=choix] > summary'); await page.waitForSelector('input[data-change=showAllSports]');
    await page.check('input[data-change=showAllSports]'); await page.waitForSelector('#main [data-act=sportPick][data-id=swimming]');
    assert.deepEqual(await state(), { acts: ['climbing_boulder', 'custom-velo', 'swimming'], history: 3 });
    assert.match(await page.locator('#main').innerText(), /Mes activités personnalisées[\s\S]*Vélo/);
    await page.uncheck('input[data-change=showAllSports]'); await page.waitForTimeout(200);
    assert.deepEqual(await state(), { acts: ['climbing_boulder'], history: 3 });
  });
  assert.deepEqual(errors, []); console.log(`\n${count} étapes Sport v1 (4 sports) E2E OK`);
} catch (error) { await page.screenshot({ path: '/tmp/sport-v1-fail.png', fullPage: true }).catch(() => {}); throw error; } finally { await browser.close(); await new Promise((resolve) => srv.server.close(resolve)); }
