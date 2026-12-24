// Vrais clics à 360 × 800 : S9 « Niveau d'aide » et S11 « Unités » dans Paramètres › Affichage.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';

const env = makeEnv(), account = new Client(env); await account.register('Aide');
const now = Date.now();
assert.equal((await account.post('/api/items', { changes: [
  { c: 'config', id: 'main', u: now, d: { setupDone: true, tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] } },
  { c: 'activity', id: 'act-strength', u: now, d: { preset: 'strength', label: 'Musculation', archived: false } },
] })).status, 200);
assert.equal((await account.post('/api/history', { id: 'h-sq', sessionName: 'Jambes', startedAt: now - 86400000, durationSeconds: 1800,
  data: { activity: 'strength', exercises: [{ name: 'Squat', sets: [{ reps: 5, load: 100 }] }] } })).status, 200);
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
const page = await (await browser.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: 'block' })).newPage(), errors = [];
page.on('pageerror', (e) => errors.push(e.message));
let count = 0; const step = async (name, fn) => { await fn(); count++; console.log('  ✓', name); };
const go = async (hash, sel) => { await page.evaluate((x) => { location.hash = x; }, hash); await page.waitForSelector(sel); };
try {
  await page.goto(srv.base); await page.click('[data-act=authPick][data-id=login]'); await page.fill('[name=username]', 'Aide'); await page.fill('[name=password]', 'motdepasse1'); await page.click('form[data-submit=login] button[type=submit]');
  await page.waitForSelector('nav.tabs'); await page.waitForFunction(async () => { const { S } = await import('/state.js'); return S.loaded && S.sync === 'ok'; });

  await step('Niveau d’aide « Aucun » : plus de suggestions ni d’explications de page, le « ? » reste', async () => {
    await go('#/settings/dHelp', 'select[name=helpLevel]');
    assert.equal(await page.inputValue('select[name=helpLevel]'), 'full', 'complet par défaut');
    await page.selectOption('select[name=helpLevel]', 'none');
    await page.waitForFunction(() => document.documentElement.dataset.help === 'none');
    await go('#/progress/summary', 'main');
    assert.equal(await page.locator('.hints').count(), 0, 'aucune suggestion');
    const visibleHelp = await page.locator('.pagehelp').evaluateAll((l) => l.filter((e) => e.offsetParent !== null).length);
    assert.equal(visibleHelp, 0, 'aucune explication de page visible');
    assert.ok(await page.locator('header .help-top').isVisible(), 'le « ? » Nouveautés et aide reste');
    await page.reload(); await page.waitForSelector('nav.tabs');
    await page.waitForFunction(() => document.documentElement.dataset.help === 'none'); // retenu
  });

  await step('Unités « Livres et miles » : le journal montre 220,5 lb au lieu de 100 kg, et c’est retenu', async () => {
    await go('#/settings/dHelp', 'select[name=units]');
    await page.selectOption('select[name=units]', 'imperial');
    await page.waitForFunction(async () => (await import('/state.js')).S.settings.units === 'imperial');
    const t = await page.evaluate(async () => (await import('/units.js')).fmtLoad(100, (await import('/state.js')).S.settings));
    assert.equal(t, '220,5 lb');
    let saved = ''; for (let i = 0; i < 60 && saved !== 'imperial'; i++) { saved = (await account.get('/api/settings')).data.settings.units; if (saved !== 'imperial') await page.waitForTimeout(250); }
    assert.equal(saved, 'imperial', 'enregistré sur le compte');
  });
  // V7 lot 4 (C-50) : l'étape d'avant appelle la fonction de calcul ; celle-ci lit vraiment l'écran du journal.
  await step('Unités « Livres et miles » : l’écran du journal montre vraiment 220,5 lb, sans kg', async () => {
    await page.evaluate(async () => { const { addHistory } = await import('/state.js'); addHistory({ id: 'h-lb', sessionName: 'Jambes lourdes', startedAt: Date.now() - 3600e3, durationSeconds: 1800, data: { rpe: 3, exercises: [{ name: 'Squats', sets: [{ reps: 5, load: 100, done: true }] }] } }); });
    await go('#/progress/journal', 'main');
    const entry = page.locator('main').getByText('Jambes lourdes').first(); await entry.waitFor(); await entry.click(); await page.waitForTimeout(400);
    const t = await page.locator('#sheet.open, main').last().innerText() + '\n' + await page.locator('main').innerText();
    assert.match(t, /220,5 lb/, 'la charge en lb à l’écran'); assert.match(t, /220,5 lb \(100 kg\)/, 'l’autre unité seulement entre parenthèses (deux unités partout, 24/12)'); assert.doesNotMatch(t, /[^(]\b100 kg\b/, '100 kg jamais en premier');
  });
  assert.deepEqual(errors, []); console.log(`\n${count} étapes Aide et unités E2E OK`);
} finally { await browser.close(); await srv.close?.(); }
process.exit(0);
