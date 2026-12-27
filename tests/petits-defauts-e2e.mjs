// Petits défauts relevés le 27/12 (analyse de Sport) : un essai pour chacun, en vrais clics.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';

const env = makeEnv(), account = new Client(env); await account.register('Details'); assert.equal((await account.post('/api/admin/activate', { password: 'secret-admin-de-test' })).status, 200);
assert.equal((await account.post('/api/items', { changes: [{ c: 'config', id: 'main', u: Date.now(), d: { setupDone: true, tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] } }] })).status, 200);
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
const context = await browser.newContext({ viewport: { width: 360, height: 780 }, serviceWorkers: 'block' }), page = await context.newPage(), errors = [];
page.on('pageerror', (e) => errors.push(e.message));
let count = 0; const step = async (name, fn) => { await fn(); count++; console.log('  ✓', name); };
const go = async (r, sel) => { await page.evaluate((x) => { location.hash = '#/' + x; }, r); await page.waitForSelector(sel); };
try {
  await page.goto(srv.base); await page.click('[data-act=authPick][data-id=login]'); await page.fill('[name=username]', 'Details'); await page.fill('[name=password]', 'motdepasse1'); await page.click('form[data-submit=login] button[type=submit]');
  await page.waitForSelector('nav.tabs'); await page.waitForFunction(async () => { const { S } = await import('/state.js'); return S.loaded && S.sync === 'ok'; });
  await step('« Signaler un bug » : la page d’avant a son vrai nom, jamais une adresse technique', async () => {
    await go('settings/horsligne', '#main h1'); await page.waitForTimeout(150); await go('settings/bug', 'form[data-submit=bugSend]'); const t = await page.locator('[name=page] option').first().innerText();
    assert.equal(t, 'La page d’avant : Avec ou sans Internet'); assert.equal(await page.inputValue('[name=page]'), 'settings/horsligne', 'l’administrateur reçoit toujours l’adresse exacte');
    const names = await page.evaluate(async () => { const { pageName } = await import('/views-settings.js'), { PAGE_INTRO } = await import('/pagetour.js'); return [...Object.keys(PAGE_INTRO), 'profile/inconnue', ''].map(pageName); }); for (const n of names) assert.ok(/\p{L}/u.test(n) && !/[a-z]+\/[a-z]+/i.test(n), n);
  });
  await step('Administration : aucun titre écrit deux fois dans la même page', async () => {
    for (const r of ['aPeople', 'aInbox', 'aEdit', 'aAI', 'aTech']) { await go('settings/' + r, '#main .adm-sec'); await page.waitForTimeout(250); const h = await page.locator('#main :is(h1,h2,h3)').evaluateAll((l) => l.filter((e) => e.getClientRects().length).map((e) => e.textContent.trim()).filter(Boolean)); assert.deepEqual(h.filter((x, i) => h.indexOf(x) !== i), [], r); }
  });
  await step('« Pourquoi ces conseils » : chaque nombre une seule fois, avec ce qu’il veut dire', async () => {
    await go('profile/understand', '#u-Mesuré'); assert.equal(await page.locator('#main .statgrid').count(), 0); const t = await page.locator('#main').innerText(); for (const w of ['Mesuré', 'Déclaré', 'Calculé', 'Estimé']) assert.equal(t.split(w).length - 1, 1, w); assert.match(t, /deviné, peut être faux/);
  });
  await step('Boutons : chacun dit son nom, même pour un lecteur d’écran', async () => {
    for (const r of ['library/exercises', 'settings/help', 'profile/prefs']) {
      await go(r, '#main button'); await page.waitForTimeout(200); const l = await page.locator('#main button').evaluateAll((b) => b.filter((e) => e.getClientRects().length).map((e) => (e.getAttribute('aria-label') || e.textContent || e.title).trim()));
      assert.ok(l.every((n) => /[\p{L}\d]/u.test(n)), `${r} : bouton sans mot`); for (const w of ['Voir', 'Modifier', 'Supprimer', '✏️', '🗑']) assert.ok(l.filter((n) => n === w).length < 2, `${r} : plusieurs « ${w} » identiques`);
    }
  });
  await step('Le raccourci « Profil et progrès » ouvre Profil et progrès', async () => { await go('home/dash', 'nav.tabs [data-id=profile]'); await page.evaluate(async () => { (await import('/state.js')).ACT.goProfileTop(); }); await page.waitForFunction(() => location.hash.startsWith('#/profile/home') || location.hash === '#/profile'); });
  const run = (activity) => page.evaluate(async (activity) => { const st = await import('/state.js'); st.putItem('env', 'e-bloc', { name: 'Salle de bloc', type: 'escalade', equipment: ['wall'] }); st.putItem('env', 'e-gym', { name: 'Salle', type: 'salle', equipment: ['weights'] }); const { crowdQuiz } = await import('/views-lot2.js'); return ['e-bloc', 'e-gym'].map((e) => String(crowdQuiz({ startedAt: 5, s: { activity, context: { env: e } } })?.s || '')); }, activity);
  await step('Fin de séance : « du monde ? » sur la salle d’escalade seulement après une séance d’escalade', async () => { const [a, b] = await run('conditioning'); assert.equal(a, ''); assert.match(b, /Du monde à Salle/); assert.match((await run('climbing_boulder'))[0], /Du monde à Salle de bloc/); });
  await step('Un badge gagné pendant une séance attend la fin : pas de confettis sur la consigne', async () => {
    const r = await page.evaluate(async () => {
      const { S } = await import('/state.js'), { checkBadges } = await import('/views-motiv.js'), { ls } = await import('/state.js'), { bump } = await import('/state.js'), wait = (n) => new Promise((ok) => setTimeout(ok, n)), key = 'sea:badges:' + S.user.id;
      const faite = () => { S.history = [{ id: 'h1', sessionName: 'Bloc', startedAt: Date.now() - 3600000, durationSeconds: 1800, data: { exercises: [] } }]; bump(); }; faite(); const fete = () => /Nouveau badge/.test(document.querySelector('#toast')?.textContent || '');
      await wait(1700); ls.set(key, []); S.player = { phase: 'ready', s: { exercises: [] } }; checkBadges(); await wait(700); const pendant = fete(), garde = ls.get(key, null).length; S.player = null; await wait(1600); faite(); checkBadges(); await wait(700); return { pendant, garde, apres: fete() };
    });
    assert.deepEqual(r, { pendant: false, garde: 0, apres: true });
  });
  assert.deepEqual(errors, []); console.log(`\n${count} petits défauts corrigés E2E OK`);
} finally { await browser.close(); }

process.exit(0); // le serveur local garde le programme ouvert : on le ferme, sinon les essais suivants attendent
