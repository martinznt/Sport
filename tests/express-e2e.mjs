// Vrais clics, écran du Galaxy A05s (360 × 800) : « ⚡ Séance express » (SPT-010, 011, 013, 014). Une séance démarre en
// 2 touchers depuis l'accueil (sport, puis « Commencer ») ; boutons d'au moins 44 px ; durée retenue pour la fois
// suivante ; « Refaire ma dernière séance » relance la dernière séance de ce sport.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';

const env = makeEnv(), account = new Client(env); await account.register('Express');
const now = Date.now();
assert.equal((await account.post('/api/items', { changes: [
  { c: 'config', id: 'main', u: now, d: { setupDone: true, tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] } },
  { c: 'activity', id: 'act-running', u: now, d: { preset: 'running', label: 'Course à pied', archived: false } },
  { c: 'activity', id: 'act-strength', u: now, d: { preset: 'strength', label: 'Musculation', archived: false } },
] })).status, 200);
assert.equal((await account.post('/api/history', { id: 'h-muscu', sessionName: 'Muscu du lundi', startedAt: now - 2 * 86400000, durationSeconds: 2400,
  data: { activity: 'strength', exercises: [{ name: 'Squat', sets: [{ reps: 8, load: 60 }, { reps: 8, load: 60 }] }] } })).status, 200);
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
const context = await browser.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: 'block' }), page = await context.newPage(), errors = [];
page.on('pageerror', (e) => errors.push(e.message));
let count = 0; const step = async (name, fn) => { await fn(); count++; console.log('  ✓', name); };
const quit = async () => {
  await page.click('#player [data-act=pQuit]'); await page.waitForSelector('#dialog.open [data-dlg="1"]'); await page.click('#dialog.open [data-dlg="1"]');
  await page.waitForSelector('#player.open [data-act=pDiscard], #player:not(.open)', { state: 'attached' });
  if (await page.locator('#player [data-act=pDiscard]').count()) { await page.click('#player [data-act=pDiscard]'); await page.waitForSelector('#dialog.open [data-dlg="1"]'); await page.click('#dialog.open [data-dlg="1"]'); }
  await page.waitForSelector('#player:not(.open)', { state: 'attached' });
};
try {
  await page.goto(srv.base); await page.click('[data-act=authPick][data-id=login]'); await page.fill('[name=username]', 'Express'); await page.fill('[name=password]', 'motdepasse1'); await page.click('form[data-submit=login] button[type=submit]');
  await page.waitForSelector('nav.tabs'); await page.waitForFunction(async () => { const { S } = await import('/state.js'); return S.loaded && S.sync === 'ok'; });
  await step('accueil : la carte express montre seulement mes sports v1, en gros boutons, sans débordement', async () => {
    await page.waitForSelector('#main .express [data-act=xpSport]');
    const ids = await page.locator('#main .express [data-act=xpSport]').evaluateAll((b) => b.map((x) => x.dataset.id));
    assert.deepEqual(ids.sort(), ['running', 'strength']);
    for (const box of await page.locator('#main .express [data-act=xpSport]').evaluateAll((b) => b.map((x) => x.getBoundingClientRect().height))) assert.ok(box >= 44, `bouton ${box}px`);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'rien ne dépasse à 360 px');
  });
  await step('2 touchers : sport puis « Commencer » → la séance démarre (préparée sans IA)', async () => {
    await page.click('#main .express [data-act=xpSport][data-id=running]');
    await page.waitForSelector('[data-act=xpGo]'); assert.match(await page.locator('[data-act=xpGo]').innerText(), /Commencer · \d+ min/);
    assert.ok((await page.locator('[data-act=xpGo]').boundingBox()).height >= 44);
    await page.click('[data-act=xpSet][data-k=minutes][data-v="60"]'); assert.match(await page.locator('[data-act=xpGo]').innerText(), /60 min/);
    await page.click('[data-act=xpGo]'); await page.waitForSelector('#player.open');
    assert.ok((await page.locator('#player').innerText()).length > 20);
    await quit();
  });
  await step('la durée choisie est retenue pour la fois suivante', async () => {
    await page.evaluate(() => { location.hash = '#/home'; }); await page.waitForSelector('#main .express [data-act=xpSport][data-id=running]');
    await page.click('#main .express [data-act=xpSport][data-id=running]'); await page.waitForSelector('[data-act=xpGo]');
    assert.match(await page.locator('[data-act=xpGo]').innerText(), /60 min/);
    assert.equal(await page.locator('[data-act=xpRedo]').count(), 0, 'pas de « refaire » sans course passée');
    await page.keyboard.press('Escape');
  });
  await step('« Refaire ma dernière séance » relance la muscu du lundi', async () => {
    await page.evaluate(() => { location.hash = '#/home'; }); await page.waitForSelector('#main .express [data-act=xpSport][data-id=strength]');
    await page.click('#main .express [data-act=xpSport][data-id=strength]'); await page.waitForSelector('[data-act=xpRedo]');
    assert.match(await page.locator('[data-act=xpRedo]').innerText(), /Muscu du lundi/);
    await page.click('[data-act=xpRedo]'); await page.waitForSelector('#player.open');
    assert.match(await page.locator('#player').innerText(), /Squat/);
    await quit();
  });
  assert.deepEqual(errors, []); console.log(`\n${count} étapes Séance express E2E OK`);
} catch (error) { await page.screenshot({ path: '/tmp/express-fail.png', fullPage: true }).catch(() => {}); throw error; } finally { await browser.close(); await new Promise((resolve) => srv.server.close(resolve)); }
