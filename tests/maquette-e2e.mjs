// tests/maquette-e2e.mjs — 27/12/2026 : l'organisation de la maquette choisie par Martin, en vrais clics. Accueil (« Ma séance
// du jour » en un toucher), « Ma semaine », même barre du haut partout, Séances en six portes, Profil en cinq cartes,
// Mes données en quatre lignes ; rien de coupé à 320, 360 et 1280 px ; les anciennes adresses mènent toujours au contenu.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';
import './attente.mjs';

const env = makeEnv(), c = new Client(env); await c.register('Maquette');
await c.post('/api/items', { changes: [{ c: 'config', id: 'main', u: Date.now(), d: { setupDone: true, tourDone: true, perWeek: 3, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] } }] });
const srv = await startServer(env), browser = await chromium.launch({ executablePath: process.env.PW_EXEC || undefined });
let count = 0; const step = async (name, fn) => { await fn(); count++; console.log(`  ✓ ${name}`); };
try {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 780 }, serviceWorkers: 'block', locale: 'fr-FR' }), p = await ctx.newPage(), errors = [];
  p.on('pageerror', (e) => errors.push(e.message));
  await p.goto(srv.base); await p.click('[data-act=authPick][data-id=login]'); await p.fill('[name=username]', 'Maquette'); await p.fill('[name=password]', 'motdepasse1'); await p.click('form[data-submit=login] button[type=submit]');
  await p.waitForSelector('nav.tabs'); await p.waitForFunction(async () => { const { S } = await import('/state.js'); return S.loaded && S.sync === 'ok'; });
  await p.evaluate(async () => { (await import('/demo.js')).seedDemo(); });
  const go = async (route, sel = '#main h1') => { await p.evaluate(async (r) => { (await import('/ui.js')).closeSheet(); location.hash = '#/' + r; }, route); await p.waitForFunction((r) => location.hash.startsWith('#/' + r), route); await p.waitForSelector(sel); await p.waitForTimeout(80); };
  const player = async () => { await p.waitForSelector('#player.open'); const t = await p.evaluate(async () => (await import('/state.js')).S.player.s.name); await p.evaluate(async () => { (await import('/state.js')).S.player = null; document.getElementById('player').classList.remove('open'); }); return t; };

  await step('Accueil : « Lancer » se voit sans défiler et démarre une vraie séance en un toucher', async () => {
    await go('home/dash', '[data-act=dayGo]'); const b = await p.locator('[data-act=dayGo]').boundingBox(); assert.ok(b.y + b.height <= 780 - 60, `bas du bouton : ${b.y + b.height}`);
    await p.click('[data-act=dayGo]'); assert.ok(await player(), 'la séance écrite sur la carte démarre, même si les idées ont changé depuis l’affichage'); await p.evaluate(async () => (await import('/state.js')).render());
  });
  await step('« Autre idée » change la proposition et finit par revenir à la première ; « Voir avant » ne lance rien', async () => {
    await go('home/dash', '[data-act=dayNext]'); const nom = () => p.locator('.jour').getAttribute('data-jour'), un = await nom(); await p.click('[data-act=dayNext]'); assert.notEqual(await nom(), un);
    for (let i = 0; i < 12 && await nom() !== un; i++) await p.click('[data-act=dayNext]'); assert.equal(await nom(), un, 'on fait le tour');
    await p.click('.jour [data-act=todayDo]'); await p.waitForTimeout(300); assert.equal(await p.locator('#player.open').count(), 0);
  });
  await step('Accueil : « Noter ce que j’ai fait » juste sous la séance du jour, puis la semaine ; un jour ouvre la planification', async () => {
    // Une séance faite à l'instant : le lundi, la semaine de l'exemple est encore vide et « les jours faits » échouait (28/12).
    await p.evaluate(async () => { const { bump, render, addHistory } = await import('/state.js'); addHistory({ id: 'essai-lundi', sessionName: 'Essai du lundi', startedAt: Date.now() - 1000, durationSeconds: 600, data: { activity: 'conditioning', exercises: [] } }); bump(); render(); }); // addHistory l'envoie au serveur : sinon la synchronisation suivante l'efface
    await go('home/dash', '.semaine .fait'); const y = await p.evaluate(() => ['.jour', '.noter', '.semaine', '.create-card'].map((s) => document.querySelector(s).getBoundingClientRect().top)); assert.deepEqual(y, [...y].sort((a, b) => a - b));
    assert.equal(await p.locator('.semaine button').count(), 7); assert.equal(await p.locator('.semaine .auj').count(), 1); assert.ok(await p.locator('.semaine .fait').count() >= 1, 'les jours faits sont cochés');
    await p.click('.semaine .auj'); await p.waitForSelector('#sheet.open'); await p.evaluate(async () => (await import('/ui.js')).closeSheet());
    await p.click('.noter'); await p.waitForSelector('#sheet form[data-submit=quickSave]');
  });
  await step('Accueil : un seul grand bouton plein dans la séance du jour, trois chiffres lisibles par un lecteur d’écran ; deux colonnes sur ordinateur, une sur téléphone', async () => {
    await go('home/dash', '.chiffres'); assert.equal(await p.locator('.accueil [data-home-block=next] .btn.pri').count(), 1);
    const dit = await p.locator('.chiffres [role=img]').evaluateAll((l) => l.map((x) => x.getAttribute('aria-label'))); assert.equal(dit.length, 3); assert.match(dit[0], /^\d+ séances? sur 3 cette semaine$/); assert.match(dit[1], /minutes cette semaine/); assert.match(dit[2], /semaines d’affilée/);
    const cote = () => p.evaluate(() => { const a = document.querySelector('[data-home-block=next]').getBoundingClientRect(), b = document.querySelector('[data-home-block=shortcuts]').getBoundingClientRect(); return b.left >= a.right; });
    assert.equal(await cote(), false); await p.setViewportSize({ width: 1280, height: 800 }); assert.equal(await cote(), true); await p.setViewportSize({ width: 360, height: 780 });
  });
  await step('la barre du haut est la même sur toutes les pages', async () => {
    const barre = async (r) => { await go(r); return p.locator('header.top [data-act]').evaluateAll((l) => l.map((x) => x.dataset.act + '/' + (x.dataset.id || ''))); }, base = await barre('home/dash');
    assert.ok(base.length >= 5, base.join(' ')); for (const r of ['home/cal', 'library/home', 'library/catalog', 'profile/home', 'profile/body', 'settings/main', 'settings/data']) assert.deepEqual(await barre(r), base, r);
  });
  await step('Séances : six portes ; Escalade mène au choix du niveau ; Calculs et Planning sont dans les outils', async () => {
    await go('library/home', '.porte'); assert.deepEqual(await p.locator('.porte b').allInnerTexts(), ['Escalade', 'Renforcement', 'Course à pied', 'Étirements', 'Salle de sport', 'Programmes']);
    await p.click('.porte[data-id=climbing]'); await p.waitForSelector('[data-cat-step=level]'); await go('library/home', '.porte');
    await p.click('#main [data-act=libSub][data-id=calculs]'); await p.waitForFunction(() => location.hash === '#/library/calculs'); await go('library/home', '.porte');
    await p.click('#main [data-act=libSub][data-id=cal]'); await p.waitForSelector('[data-date-grid] .cal'); assert.match(await p.locator('nav.tabs .on').innerText(), /Séances/); assert.match(await p.locator('#main').innerText(), /3 séances par semaine : \d\/3/);
    await p.click('#main .subhead button'); await p.waitForFunction(() => location.hash === '#/library/home');
  });
  await step('Profil : cinq cartes, un chiffre et une courbe quand il y a des données ; tout le sujet est dedans', async () => {
    await go('profile/home', '.sujet'); assert.deepEqual(await p.locator('.sujet b.t').allInnerTexts(), ['Mes objectifs', 'Mon corps', 'Mes sports', 'Journal', 'Ce que l’app sait de moi']);
    assert.match(await p.locator('.sujet[data-id=body]').innerText(), /\d+,?\d* kg/); assert.ok(await p.locator('.sujet .spark').count() >= 2);
    await p.click('.sujet[data-id=body]'); await p.waitForSelector('[data-sujet=photos]'); await p.click('[data-sujet=photos] > summary'); await p.waitForSelector('[data-sujet=photos][open] [data-act=photosOpen]');
    await p.click('[data-sujet=bForm] > summary'); await p.waitForSelector('[data-sujet=bForm][open]'); assert.equal(await p.locator('details[data-sujet][open]').count(), 1, 'une seule rubrique ouverte');
    await p.evaluate(async () => (await import('/state.js')).render()); await p.waitForTimeout(100); assert.equal(await p.locator('[data-sujet=bForm][open]').count(), 1, 'la page redessinée garde la rubrique ouverte'); assert.equal(await p.locator('details[data-sujet][open]').count(), 1);
  });
  await step('« Ce que l’app sait de moi » : trois vues, et tout ce que le compte a enregistré', async () => {
    await go('profile/analyse', '#about-me'); await p.click('[data-act=saitTab][data-id=habitudes]'); await p.waitForFunction(() => location.hash === '#/profile/memory'); await p.click('[data-act=saitTab][data-id=corrections]'); await p.waitForFunction(() => location.hash === '#/profile/mine');
  });
  await step('Paramètres : cinq rubriques ensemble, Administration à part juste en dessous', async () => {
    await go('settings/main', '.setmain > .setmenu .setrow');
    assert.deepEqual(await p.locator('.setmain > .setmenu').evaluateAll((g) => g.map((x) => [...x.querySelectorAll('.setrow')].map((r) => r.dataset.id))), [['account', 'notifs', 'display', 'data', 'news'], ['admin']]);
  });
  await step('Mes données : quatre lignes, la sauvegarde s’ouvre ; la recherche mène au bon bouton', async () => {
    await go('settings/data', '[data-choice-group=data]'); assert.equal(await p.locator('[data-choice-group=data] .setrow').count(), 4); await p.click('[data-act=setSub][data-id=backup]'); await p.waitForSelector('[data-act=export]');
    await go('home/dash'); await p.click('header [data-act=findOpen]'); await p.fill('#sheet input[data-input=findQ]', 'exporter'); await p.locator('#findres [data-act=findGo]').first().click(); await p.waitForSelector('[data-act=export]');
  });
  await step('les anciennes adresses mènent toujours à leur contenu', async () => {
    for (const [r, t] of [['profile/bMeasures', /Mes mesures/i], ['profile/bilan', /bilan/i], ['profile/training', /Volume et progrès/i], ['profile/public', /Partag|profil/i], ['progress/records', /Records/i], ['library/common', /partagées/i], ['library/phases', /phases/i], ['settings/aTech', /./]]) { await p.evaluate((x) => { location.hash = '#/' + x; }, r); await p.waitForTimeout(250); assert.match(await p.locator('#main').innerText(), t, r); assert.doesNotMatch(await p.locator('#main').innerText(), /n’a pas pu s’afficher/, r); }
  });
  await step('rien de coupé ni qui dépasse à 320, 360 et 1280 px', async () => {
    for (const w of [320, 360, 1280]) { await p.setViewportSize({ width: w, height: 800 }); for (const r of ['home/dash', 'home/cal', 'library/home', 'library/catalog', 'library/calculs', 'profile/home', 'profile/body', 'profile/activities', 'profile/journal', 'profile/analyse', 'settings/main', 'settings/data', 'settings/backup']) { await go(r); const x = await p.evaluate(() => [document.documentElement.scrollWidth - innerWidth, [...document.querySelectorAll('#main button')].filter((b) => b.getClientRects().length && b.scrollWidth > b.clientWidth + 2 && !b.matches('.help-bubble') && !b.closest('[data-scroll-x]')).map((b) => b.textContent.trim().slice(0, 40))]); assert.ok(x[0] <= 1, `${r} à ${w} px dépasse de ${x[0]}`); assert.deepEqual(x[1], [], `${r} à ${w} px : texte de bouton coupé`); } }
  });
  assert.deepEqual(errors, []); console.log(`\n${count} étapes maquette E2E OK`);
} finally { await browser.close(); await new Promise((r) => srv.server.close(r)); }
