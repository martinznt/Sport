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
// Rangement n° 2 (17/12) : la séance express est dans « ＋ Créer une séance » › Vite (même carte, dans la feuille).
const openExpress = async () => {
  await page.waitForSelector('#main [data-home-block=create] [data-act=newChoose]'); await page.click('#main [data-home-block=create] [data-act=newChoose]');
  await page.click('#sheet [data-create-choice][data-act=xpChoose]'); await page.waitForSelector('#sheet .express [data-act=xpSport]');
};
try {
  await page.goto(srv.base); await page.click('[data-act=authPick][data-id=login]'); await page.fill('[name=username]', 'Express'); await page.fill('[name=password]', 'motdepasse1'); await page.click('form[data-submit=login] button[type=submit]');
  await page.waitForSelector('nav.tabs'); await page.waitForFunction(async () => { const { S } = await import('/state.js'); return S.loaded && S.sync === 'ok'; });
  await step('« Créer une séance › Vite › Séance express » : la carte express montre seulement mes sports v1, en gros boutons, sans débordement', async () => {
    await openExpress();
    const ids = await page.locator('#sheet .express [data-act=xpSport]').evaluateAll((b) => b.map((x) => x.dataset.id));
    assert.deepEqual(ids.sort(), ['running', 'strength']);
    for (const box of await page.locator('#sheet .express [data-act=xpSport]').evaluateAll((b) => b.map((x) => x.getBoundingClientRect().height))) assert.ok(box >= 44, `bouton ${box}px`);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'rien ne dépasse à 360 px');
  });
  await step('2 touchers : sport puis « Commencer » → la séance démarre (préparée sans IA)', async () => {
    await page.click('#sheet .express [data-act=xpSport][data-id=running]');
    await page.waitForSelector('[data-act=xpGo]'); assert.match(await page.locator('[data-act=xpGo]').innerText(), /Commencer · \d+ min/i);
    assert.ok((await page.locator('[data-act=xpGo]').boundingBox()).height >= 44);
    await page.click('[data-act=xpSet][data-k=minutes][data-v="60"]'); assert.match(await page.locator('[data-act=xpGo]').innerText(), /60 min/i);
    await page.click('[data-act=xpGo]'); await page.waitForSelector('#player.open');
    assert.ok((await page.locator('#player').innerText()).length > 20);
    await quit();
  });
  await step('la durée choisie est retenue pour la fois suivante', async () => {
    await page.evaluate(() => { location.hash = '#/home'; }); await openExpress();
    await page.click('#sheet .express [data-act=xpSport][data-id=running]'); await page.waitForSelector('[data-act=xpGo]');
    assert.match(await page.locator('[data-act=xpGo]').innerText(), /60 min/i);
    assert.equal(await page.locator('[data-act=xpRedo]').count(), 0, 'pas de « refaire » sans course passée');
    await page.keyboard.press('Escape');
  });
  await step('« Refaire ma dernière séance » relance la muscu du lundi', async () => {
    await page.evaluate(() => { location.hash = '#/home'; }); await openExpress();
    await page.click('#sheet .express [data-act=xpSport][data-id=strength]'); await page.waitForSelector('[data-act=xpRedo]');
    assert.match(await page.locator('[data-act=xpRedo]').innerText(), /Muscu du lundi/);
    await page.click('[data-act=xpRedo]'); await page.waitForSelector('#player.open');
    assert.match(await page.locator('#player').innerText(), /Squat/);
    await quit();
  });
  await step('page de la séance : « 🍽️ Avant ta séance » avec mon poids (70 kg → 100 à 140 g de protéines par jour) et ses sources', async () => {
    await page.evaluate(async () => { const { putItem, item } = await import('/state.js'); putItem('config', 'body', { ...(item('config', 'body') || {}), weight: 70 }); });
    const id = await page.evaluate(async () => { const { saveSeance } = await import('/state.js'); return saveSeance({ name: 'Muscu test', activity: 'strength', exercises: [{ name: 'Tractions', libId: 'pullup', sets: 3, repsMin: 5, repsMax: 6, rest: 120 }] }).id; });
    await page.evaluate((i) => { location.hash = `#/library/seance/${i}`; }, id); await page.waitForSelector('#main .fuelcard');
    await page.click('#main .fuelcard > summary'); const t = await page.locator('#main .fuelcard').innerText();
    assert.match(t, /100 à 140 g/); assert.match(t, /pas un régime ni un avis médical/); assert.match(t, /ISSN 2017/);
  });
  await step('objectif daté : la page de l’objectif rappelle la date visée', async () => {
    await page.evaluate(async () => { const { putItem } = await import('/state.js'); const d = new Date(Date.now() + 20 * 864e5).toISOString().slice(0, 10);
      putItem('goal', 'g-pace', { type: 'custom', label: 'Courir 10 km', target: 10, current: 1, unit: 'km', deadline: d, status: 'active', startedAt: Date.now() - 20 * 864e5 }); });
    await page.evaluate(() => { location.hash = '#/profile/goals/g-pace'; }); await page.waitForSelector('#main .goalpace');
    assert.match(await page.locator('#main .goalpace').innerText(), /Date visée dans 20 jours/); // objectif « perso » : la date seulement (pas d'avance/retard inventé)
  });
  await step('la séance express garde le brouillon de « Créer une séance », sa mémoire est propre au compte, « Sans matériel » = aucun matériel', async () => {
    const r = await page.evaluate(async () => {
      const { S, ctx, ls, own } = await import('/state.js'); const cp = await import('/views-climbplan.js'); const { availableEquipment } = await import('/brain.js');
      cp.openWizard({ sport: 'strength', minutes: 75 }); const before = JSON.stringify([S.cp.sport, S.cp.minutes]);
      const s = cp.expressSession({ sport: 'running', minutes: 20, envId: 'none' });
      return { before, after: JSON.stringify([S.cp.sport, S.cp.minutes]), made: !!s?.exercises?.length, eq: availableEquipment(ctx(), 'none').size,
        mine: Object.keys(own.get('sea:express', null) || {}).length > 0, shared: ls.get('sea:express', null) };
    });
    assert.equal(r.after, r.before, 'brouillon intact'); assert.ok(r.made, 'séance express préparée');
    assert.equal(r.eq, 0, 'Sans matériel'); assert.ok(r.mine, 'mémoire dans le compte'); assert.equal(r.shared, null, 'rien dans la mémoire commune du téléphone');
    await page.evaluate(() => { location.hash = '#/home'; }); await page.waitForSelector('nav.tabs');
  });
  await step('en-tête : jamais plus large que l’écran, même avec une police large (DejaVu) de 320 à 430 px, sur les 4 onglets et les Paramètres', async () => {
    await page.addStyleTag({ content: '*{font-family:"DejaVu Sans" !important}' });
    for (const w of [320, 360, 390, 412, 430]) { await page.setViewportSize({ width: w, height: 800 });
      for (const hsh of ['#/home', '#/library/home', '#/progress/summary', '#/profile/home', '#/settings/main']) { await page.evaluate((x) => { location.hash = x; }, hsh); await page.waitForTimeout(150);
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `débordement à ${w} px sur ${hsh}`); } }
    await page.setViewportSize({ width: 360, height: 800 });
  });
  assert.deepEqual(errors, []); console.log(`\n${count} étapes Séance express E2E OK`);
} catch (error) { await page.screenshot({ path: '/tmp/express-fail.png', fullPage: true }).catch(() => {}); throw error; } finally { await browser.close(); await new Promise((resolve) => srv.server.close(resolve)); }
