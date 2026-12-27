// tests/nouvelle-personne-e2e.mjs — 25/12 (Martin) : « trouver une séance ou un programme sans rien remplir ».
// Compte vide, écran de téléphone 360 px : combien de touches entre l'arrivée et une séance lancée ou un programme commencé ?
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { startServer, makeEnv } from './server.mjs';
const require = createRequire(import.meta.url);
let chromium; try { ({ chromium } = require('playwright')); } catch { ({ chromium } = require('/opt/node22/lib/node_modules/playwright')); }
const srv = await startServer(makeEnv({}));
const browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
let n = 0; const step = async (name, fn) => { await fn(); n++; console.log('  ✓', name); };
const neuf = async (nom) => {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 780 }, serviceWorkers: 'block' }), p = await ctx.newPage(), errors = [];
  p.on('pageerror', (e) => errors.push(e.message));
  assert.equal((await ctx.request.post(srv.base + '/api/auth/register', { headers: { Origin: srv.base }, data: { username: nom, password: 'motdepasse1' } })).status(), 200);
  await p.goto(srv.base); await p.waitForSelector('nav.tabs'); await p.waitForSelector('.create-card');
  let taps = 0; const tap = async (sel) => { await p.click(sel); taps++; await p.waitForTimeout(250); };
  return { ctx, p, errors, tap, taps: () => taps };
};
try {
  await step('arrivée : « Créer une séance » et « Séances toutes prêtes » se voient sans défiler, juste sous « Ma séance du jour » (27/12 : « Lancer » en un toucher), rien ne s’ouvre tout seul', async () => {
    const { ctx, p, errors } = await neuf('NeufVue');
    const r = await p.evaluate(() => { const c = document.querySelector('.create-card [data-act=progNew]').getBoundingClientRect(); return { lancer: document.querySelector('[data-act=dayGo]').getBoundingClientRect().bottom, bas: c.bottom, hauteur: innerHeight, ordre: (() => { const b = [...document.querySelectorAll('#main [data-home-block]')].map((x) => x.dataset.homeBlock); return b.indexOf('create') === b.indexOf('next') + 1; })(), ouvert: !!document.querySelector('#sheet.open, #tour, #dialog.open') }; });
    assert.ok(r.bas <= r.hauteur - 60, `les boutons de création sont avant le bas de l’écran (${r.bas} / ${r.hauteur})`);
    assert.ok(r.lancer <= r.hauteur - 60, 'le bouton « Lancer » se voit sans défiler'); assert.equal(r.ordre, true, '« Créer une séance » suit « Ma séance du jour »'); assert.equal(r.ouvert, false);
    assert.deepEqual(errors, []); await ctx.close();
  });
  await step('séance express : 4 touches entre l’arrivée et la séance lancée, rien à remplir', async () => {
    const { ctx, p, tap, taps } = await neuf('NeufExpress');
    await tap('.create-card [data-act=newChoose]'); await tap('#sheet [data-act=xpChoose]'); await tap('#sheet [data-act=xpSport][data-id=conditioning]'); await tap('#sheet [data-act=xpGo]');
    await p.waitForSelector('#player.open'); assert.ok(taps() <= 4, `${taps()} touches`); await ctx.close();
  });
  await step('séance toute prête du carnet : 5 touches au plus jusqu’au lancement', async () => {
    const { ctx, p, tap, taps } = await neuf('NeufCarnet');
    await tap('.create-card [data-act=libSub][data-id=catalog]'); await tap('[data-act=catPick][data-v=conditioning]'); await tap('[data-act=catPick][data-v="0"]');
    await tap('[data-act=catOpen]'); await tap('#sheet [data-act=catPlay]'); await p.waitForSelector('#player.open'); assert.ok(taps() <= 5, `${taps()} touches`); await ctx.close();
  });
  // Le jour est choisi par l'essai : sinon il réussissait un vendredi et échouait un samedi (jour sans séance, vu le 26/12).
  for (const [jour, date, bouton] of [['jour de séance', '2027-01-08T10:00:00', /C’est parti/], ['jour de repos', '2027-01-09T10:00:00', /Faire maintenant/]]) await step(`programme, ${jour} : 2 touches, les réponses par défaut sont déjà cochées ; l’accueil propose de commencer`, async () => {
    const { ctx, p, tap, taps } = await neuf(`Neuf${date.slice(8, 10)}Programme`); await p.clock.setFixedTime(new Date(date));
    await tap('.create-card [data-act=progNew]'); await p.waitForSelector('#sheet [data-act=pwSave]');
    assert.ok(await p.locator('#sheet [data-act=pwSet].on').count() >= 3, 'but, durée et minutes déjà choisis');
    await tap('#sheet [data-act=pwSave]'); await p.locator('#main [data-act=progPlay]', { hasText: bouton }).first().waitFor();
    assert.equal(taps(), 2); await ctx.close();
  });
  await step('Profil › Mon corps › Mesures : le résumé du poids d’abord, la courbe s’ouvre à la demande', async () => {
    const { ctx, p } = await neuf('NeufCourbe');
    await p.evaluate(async () => { const { putItem, render } = await import('/state.js'); putItem('perf', 'bw-a', { metricId: 'body_weight', value: 70, unit: 'kg', date: Date.now() - 864e5 * 10, source: 'measured' }); putItem('perf', 'bw-b', { metricId: 'body_weight', value: 71.5, unit: 'kg', date: Date.now() - 864e5, source: 'measured' }); render(); location.hash = '#/profile/bMeasures'; });
    await p.waitForSelector('[data-detail=courbe-poids]'); const d = p.locator('[data-detail=courbe-poids]');
    assert.equal(await d.evaluate((e) => e.open), false, 'la courbe est repliée'); assert.match(await p.locator('#main').innerText(), /Dernière pesée/);
    assert.equal(await d.locator('svg').first().isVisible(), false); await d.locator('summary').click(); assert.equal(await d.locator('svg').first().isVisible(), true); await ctx.close();
  });
  await step('Profil pour une personne nouvelle : Objectifs et Mon entraînement courts, envies et figures repliées, pas de doublon avec le menu de Profil', async () => {
    const { ctx, p } = await neuf('NeufProfil');
    await p.evaluate(() => { location.hash = '#/profile/goals'; }); await p.waitForSelector('[data-detail=envies]');
    assert.equal(await p.locator('[data-detail=envies]').evaluate((e) => e.open), false); assert.equal(await p.locator('[data-detail=figures]').evaluate((e) => e.open), false);
    assert.equal(await p.locator('[data-act=goalsToggle]:visible').count(), 0, 'aucune case d’envie à l’écran tant qu’on ne le demande pas');
    assert.ok((await p.evaluate(() => document.documentElement.scrollHeight)) < 1300, 'Objectifs tient en moins de deux écrans');
    await p.click('[data-detail=envies] summary'); assert.ok(await p.locator('[data-act=goalsToggle]:visible').count() >= 5);
    await p.evaluate(() => { location.hash = '#/profile/training'; }); await p.waitForSelector('#main [data-progress-group]');
    for (const id of ['journal', 'records', 'bilan', 'analyse']) assert.equal(await p.locator(`#main [data-act=progSub][data-id=${id}]`).count(), 0, `« ${id} » n’est pas répété (il est dans le menu de Profil)`);
    assert.equal(await p.locator('[data-progress-group="Me motiver"]').evaluate((e) => e.open), false); await ctx.close();
  });
  console.log(`\n${n} parcours « personne nouvelle » OK`);
} finally { await browser.close(); await srv.close?.(); }
process.exit(0);
