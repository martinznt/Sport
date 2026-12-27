// tests/ergonomie-e2e.mjs — 11/12 soir (demande de Martin) : vrai navigateur, écran de téléphone 360 px.
// Barre du bas sur toute la largeur ; pages Séances, Accueil et Planning sans bloc à dérouler ; « Pour commencer »
// qui se coche tout seul ; bulles « ? » ; guide « Trouver mon objectif » ; mot « Assistant » non coupé en haut.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { startServer, makeEnv } from './server.mjs';
const require = createRequire(import.meta.url);
let chromium; try { ({ chromium } = require('playwright')); } catch { ({ chromium } = require('/opt/node22/lib/node_modules/playwright')); }
const srv = await startServer(makeEnv({}));
const browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
const ctx = await browser.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: 'block' });
const p = await ctx.newPage(), errors = [];
p.on('pageerror', (e) => errors.push(e.message));
let n = 0; const step = async (name, fn) => { await fn(); n++; console.log('  ✓', name); };
const hash = async (hsh) => { await p.evaluate((x) => { location.hash = x; }, hsh); await p.waitForTimeout(250); };
try {
  assert.equal((await ctx.request.post(srv.base + '/api/auth/register', { headers: { Origin: srv.base }, data: { username: 'Ergonomie', password: 'motdepasse1' } })).status(), 200);
  await p.goto(srv.base); await p.waitForSelector('nav.tabs');
  await p.evaluate(async () => { const { S, putItem, render } = await import('/state.js'), { closeSheet } = await import('/ui.js');
    putItem('config', 'main', { setupDone: true, tourDone: true, asked: ['acts', 'climbPerWeek', 'place', 'minutes', 'perWeek', 'bloc', 'tractions', 'pompes', 'goal', 'avoid'] }); S.setup = null; closeSheet(); render(); });
  await hash('#/home/dash');

  await step('barre du bas : les 4 onglets se partagent TOUTE la largeur (plus de vide à droite)', async () => {
    const r = await p.evaluate(() => { const nav = document.querySelector('nav.tabs').getBoundingClientRect(); const b = [...document.querySelectorAll('nav.tabs button')].map((x) => x.getBoundingClientRect()); return { nav, b }; });
    assert.equal(r.b.length, 3);
    assert.ok(r.nav.width >= 359, 'barre pleine largeur');
    assert.ok(r.b.at(-1).right >= r.nav.right - 8, `dernier onglet collé au bord droit (${r.b.at(-1).right} / ${r.nav.right})`);
    const w = r.b.map((x) => x.width); assert.ok(Math.max(...w) - Math.min(...w) < 2, 'onglets de même largeur');
  });
  // Rangement n° 2 (17/12) : une seule carte, un seul bouton ; toutes les façons sont visibles dans son choix (rien à dérouler).
  await step('Accueil : rien à dérouler ; créer = un bouton, puis toutes les façons visibles', async () => {
    assert.equal(await p.locator('#main details').count(), 0);
    assert.ok(await p.locator('.create-card [data-act=newChoose]').isVisible());
    await p.click('.create-card [data-act=newChoose]'); await p.waitForSelector('#sheet [data-create-group]');
    assert.equal(await p.locator('#sheet details').count(), 0);
    for (const sel of ['[data-act=cpNew]', '[data-act=libSub][data-id=catalog]', '[data-act=newSeance]', '[data-act=expressOpen]', '[data-act=openImport]', '[data-act=xpChoose]', '[data-act=genOpen]']) assert.ok(await p.locator('#sheet ' + sel).isVisible(), sel);
    await p.evaluate(async () => (await import('/ui.js')).closeSheet());
  });
  await step('Pour commencer : 4 étapes ; le profil est coché ; créer une séance coche l’étape suivante', async () => {
    const card = p.locator('[data-start-guide]'); await card.waitFor();
    assert.match(await card.innerText(), /1 sur 4/);
    assert.equal(await card.locator('li.is-done').count(), 1);
    await p.evaluate(async () => { const { saveSeance, render } = await import('/state.js'); saveSeance({ id: 'erg-1', name: 'Séance test', exercises: [{ id: 'e1', name: 'Pompes', mode: 'reps', sets: 3, repsMin: 8, repsMax: 8, rest: 60 }] }); render(); });
    await p.waitForFunction(() => /2 sur 4/.test(document.querySelector('[data-start-guide]')?.textContent || ''));
    assert.ok(await card.locator('li[data-step=seance].is-done').count());
  });
  await step('bulle « ? » : un toucher montre l’explication, un second la referme ; Niveau d’aide « Aucun » les retire', async () => {
    await p.click('.create-card [data-act=newChoose]'); await p.click('#sheet [data-act=xpChoose]'); await p.waitForSelector('#sheet .express');
    const q = p.locator('#sheet .express [data-act=tipToggle]'); const box = p.locator('#sheet .express .help-bubble-text');
    assert.equal(await box.isVisible(), false); await q.click(); assert.ok(await box.isVisible()); assert.match(await box.innerText(), /Commencer/);
    assert.equal(await q.getAttribute('aria-expanded'), 'true'); await q.click(); assert.equal(await box.isVisible(), false);
    const size = await q.boundingBox(); assert.ok(size.width >= 24 && size.height >= 24, 'cible tactile ≥ 24 px (WCAG 2.2)');
    await p.evaluate(async () => (await import('/ui.js')).closeSheet());
    await p.evaluate(async () => { const { S, render, saveSettings } = await import('/state.js'); S.settings.helpLevel = 'none'; saveSettings(); render(); });
    assert.equal(await p.locator('.help-bubble:visible').count(), 0); assert.equal(await p.locator('[data-start-guide]').count(), 0);
    await p.evaluate(async () => { const { S, render, saveSettings } = await import('/state.js'); S.settings.helpLevel = 'full'; saveSettings(); render(); });
  });
  await step('Séances : « Créer une séance » en tête, 3 rubriques visibles, plus de « Programmes et outils spécialisés » à dérouler', async () => {
    await hash('#/library/home');
    assert.equal(await p.locator('#main details').count(), 0);
    assert.ok(await p.locator('#main [data-act=newChoose]').isVisible());
    for (const id of ['seances', 'gym', 'catalog', 'stretch', 'common', 'exercises', 'search']) assert.ok(await p.locator(`#main [data-act=libSub][data-id=${id}]`).isVisible(), id);
    assert.deepEqual(await p.locator('#main .kicker').evaluateAll((k) => k.map((x) => x.firstChild.textContent.trim())), ['Mes séances', 'Trouver une séance', 'Exercices et étirements', 'Planning et outils']); // 8.54.0 : rangement n° 2, §3.3
    await p.click('#main [data-act=newChoose]'); await p.waitForSelector('#sheet.open');
    assert.match(await p.locator('#sheet').innerText(), /Séance express[\s\S]*Séance du jour[\s\S]*Pas à pas[\s\S]*Décrire mon envie[\s\S]*Séance toute prête[\s\S]*Page blanche/);
    await p.evaluate(async () => (await import('/ui.js')).closeSheet());
  });
  await step('Planning : outils visibles en deux rubriques, fiche du jour sans bloc à dérouler', async () => {
    await hash('#/home/cal');
    assert.equal(await p.locator('#main details').count(), 0);
    for (const a of ['autoWeek', 'slotsOpen', 'pauseOpen', 'icalOpen', 'icsExport']) assert.ok(await p.locator(`#main [data-act=${a}]`).isVisible(), a);
    await p.click('[data-act=calDay].today'); await p.waitForSelector('#sheet.open');
    assert.equal(await p.locator('#sheet details').count(), 0);
    await p.click('#sheet [data-act=dayRaceForm]'); await p.waitForSelector('#sheet form[data-submit=addRace]');
    await p.fill('#sheet input[name=title]', 'Contest'); await p.click('#sheet form[data-submit=addRace] button[type=submit]');
    await p.waitForFunction(async () => (await import('/state.js')).S.events.some((e) => e.title === 'Contest'));
    await p.evaluate(async () => (await import('/ui.js')).closeSheet());
  });
  await step('Trouver mon objectif : 3 étapes guidées, un toucher pour ajouter, l’étape « objectif » se coche', async () => {
    await hash('#/profile/goals');
    assert.ok(await p.locator('#main [data-act=goalFinder]').isVisible());
    await p.click('#main [data-act=goalFinder]'); await p.waitForSelector('#sheet.open');
    assert.match(await p.locator('#sheet').innerText(), /Étape 1 sur 3/);
    assert.ok(await p.locator('#sheet [data-act=gfStep][data-id="2"]').isDisabled(), 'continuer impossible sans envie');
    await p.click('#sheet [data-act=gfToggle][data-id=force]'); await p.click('#sheet [data-act=gfStep][data-id="2"]');
    assert.match(await p.locator('#sheet').innerText(), /Étape 2 sur 3[\s\S]*Faire les tests guidés/);
    await p.click('#sheet [data-act=gfStep][data-id="3"]');
    assert.match(await p.locator('#sheet').innerText(), /Étape 3 sur 3[\s\S]*séances par semaine pendant 8 semaines/);
    await p.click('#sheet [data-act=gfAdd][data-k=regular]');
    await p.waitForFunction(async () => (await import('/state.js')).ctx().goals.some((g) => g.type === 'sessions'));
    assert.equal(await p.locator('#sheet [data-act=gfAdd][data-k=regular]').count(), 0, 'pas proposé deux fois');
    await p.click('#sheet [data-act=gfDone]'); await hash('#/home/dash');
    assert.match(await p.locator('[data-start-guide]').innerText(), /3 sur 4/);
  });
  await step('en-tête : le mot « Assistant » tient dans son bouton (n’est plus coupé)', async () => {
    await hash('#/profile/home');
    const cut = await p.evaluate(() => [...document.querySelectorAll('header .topicons .ti.lbl small')].filter((s) => s.scrollWidth > s.parentElement.clientWidth + 1).map((s) => s.textContent));
    assert.deepEqual(cut, []);
    assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'rien ne dépasse à 360 px');
  });
  await step('admin : « Barre du bas » change l’ordre, le nom et l’icône pour tout le monde, puis remet l’origine', async () => {
    assert.equal((await ctx.request.post(srv.base + '/api/admin/activate', { headers: { Origin: srv.base }, data: { password: 'secret-admin-de-test' } })).status(), 200);
    await p.reload(); await p.waitForSelector('nav.tabs'); await hash('#/settings/aEdit');
    await p.click('main [data-act=tabsEdit]'); await p.waitForSelector('#sheet form[data-submit=tabsSave]');
    await p.selectOption('#sheet [name=pos-profile]', '1'); await p.selectOption('#sheet [name=pos-home]', '2');
    await p.fill('#sheet [name=label-profile]', 'Mes progrès'); await p.fill('#sheet [name=icon-profile]', '🚀');
    await p.click('#sheet form[data-submit=tabsSave] button[type=submit]');
    await p.waitForFunction(() => document.querySelector('nav.tabs button')?.dataset.id === 'profile');
    assert.deepEqual(await p.locator('nav.tabs button').evaluateAll((b) => b.map((x) => x.dataset.id)), ['profile', 'home', 'library']);
    assert.match(await p.locator('nav.tabs button').first().innerText(), /🚀[\s\S]*Mes progrès/);
    const member = await browser.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: 'block' }), m = await member.newPage();
    await member.request.post(srv.base + '/api/auth/register', { headers: { Origin: srv.base }, data: { username: 'MembreBarre', password: 'motdepasse1' } });
    await m.goto(srv.base); await m.waitForFunction(() => document.querySelector('nav.tabs button')?.textContent.includes('Mes progrès'));
    await member.close();
    await hash('#/settings/aEdit'); await p.click('main [data-act=tabsEdit]'); await p.waitForSelector('#sheet form[data-submit=tabsSave]'); /* S23 : le serveur garde « progress » dans l'ordre enregistré ; l'éditeur doit s'ouvrir sans ce onglet disparu */ assert.equal(await p.locator('#sheet [name=pos-progress]').count(), 0); assert.equal(await p.locator('#sheet [name^=pos-]').count(), 3); await p.click('#sheet [data-act=tabsReset]'); await p.click('#dialog.open [data-dlg="1"]');
    await p.waitForFunction(() => document.querySelector('nav.tabs button')?.dataset.id === 'home');
    assert.equal(await p.locator('nav.tabs .ico svg').count(), 3, 'icônes d’origine revenues');
  });
  assert.deepEqual(errors, []);
  console.log(`\n${n} parcours d’ergonomie OK`);
} finally { await browser.close(); await srv.close?.(); }
process.exit(0);
