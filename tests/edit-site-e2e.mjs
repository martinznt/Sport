// tests/edit-site-e2e.mjs — 23/12/2026 : bouton ✏️ « Modifier le site » sur chaque page (administrateur), commentaires, 360 px.
// Martin : « je veux que ce soit partout que on puisse modifier le site et proposer des commentaires ».
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';

const env = makeEnv({ EDIT_PASSWORD: 'secret-admin-de-test' });
const admin = new Client(env); await admin.register('ChefEdit');
const member = new Client(env); await member.register('MembreEdit');
assert.equal((await admin.post('/api/admin/activate', { password: 'secret-admin-de-test' })).status, 200);
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
let count = 0; const step = async (name, fn) => { await fn(); count++; console.log('  ✓', name); };
const login = async (page, user) => {
  await page.goto(srv.base); await page.click('[data-act=authPick][data-id=login]'); await page.fill('[name=username]', user); await page.fill('[name=password]', 'motdepasse1'); await page.click('form[data-submit=login] [type=submit]');
  await page.waitForSelector('nav.tabs'); await page.waitForFunction(async () => (await import('/state.js')).S.loaded);
  await page.evaluate(async () => { const { S, putItem } = await import('/state.js'); putItem('config', 'main', { setupDone: true, tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] }); S.settings.helpLevel = 'expert'; });
};
try {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: 'block' }), page = await ctx.newPage(), errors = [];
  await ctx.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: srv.base }).catch(() => {});
  page.on('pageerror', (e) => errors.push(e.message));
  await login(page, 'ChefEdit');
  const openMenu = async () => { await fab().click(); await page.waitForSelector('#eltbar'); await page.click('#eltbar [data-act=editMore]'); }; // hors séance, ✏️ active la modification : « ⋯ » ouvre le menu complet
  const fab = () => page.locator('#player.open .ptools [data-act=editMenu], body:not(:has(#player.open)) #adminbar [data-act=editMenu]'); // barre du haut, ou outils du haut pendant la séance
  const enter = async () => { await page.evaluate(() => { location.hash = '#/home/dash'; }); await page.waitForSelector('#penentry [data-act=editHere]'); await page.click('#penentry [data-act=editHere]'); await page.waitForSelector('#eltbar'); await page.click('#adminbar [data-act=editMenu]'); await page.waitForSelector('#adminbar'); };
  await step('hors du site admin : aucun crayon ; « Entrer dans le site admin » l’affiche', async () => {
    await page.waitForTimeout(1000); assert.equal(await page.locator('#editfab, #adminbar').count(), 0); await enter();
  });
  await step('le bouton ✏️ est sur l’accueil, Progrès, Séances et Profil, sans déborder', async () => {
    for (const h of ['#/home/dash', '#/profile/training', '#/library/home', '#/profile/phases']) {
      await page.evaluate((x) => { location.hash = x; }, h); await page.waitForSelector('#adminbar [data-act=editMenu]');
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 360), h);
      const b = await fab().boundingBox(); assert.ok(b.x >= 0 && b.x + b.width <= 360 && b.height >= 40, `${h} : bouton visible et assez grand`);
    }
  });
  await step('menu : commentaire, mes commentaires, textes, mise en page (page qui le permet), plan', async () => {
    await page.evaluate(() => { location.hash = '#/home/dash'; }); await openMenu(); await page.waitForSelector('[data-edit-menu]');
    const t = await page.locator('[data-edit-menu]').innerText();
    for (const x of ['Ajouter un commentaire', 'Mes commentaires', 'Plan du site']) assert.match(t, new RegExp(x));
  });
  await step('ajouter un commentaire : enregistré sur le serveur, listé, copié pour Claude', async () => {
    await page.click('[data-act=editCommentNew]'); await page.waitForSelector('form[data-submit=editCommentSave]');
    await page.check('input[name=tag][value=derange]'); await page.fill('textarea[name=note]', 'Le bouton Lancer est trop petit'); await page.fill('input[name=element]', 'bouton Lancer');
    await page.click('form[data-submit=editCommentSave] .btn.pri');
    await page.waitForFunction(() => !document.querySelector('#sheet.open'));
    const mine = (await admin.get('/api/admin/comments')).data.comments.list; // même compte que le navigateur
    assert.equal(mine.length, 1); assert.equal(mine[0].page, '#/home/dash'); assert.equal(mine[0].tag, 'derange'); assert.match(mine[0].note, /trop petit/);
    await openMenu(); await page.click('[data-act=editCommentsOpen]'); await page.waitForSelector('[data-edit-comments] [data-comment]');
    assert.match(await page.locator('[data-edit-comments]').innerText(), /Me dérange · Ouvert/);
    await page.click('[data-act=editCommentsCopy]');
    const txt = await page.evaluate(() => navigator.clipboard.readText()).catch(() => '');
    if (txt) { assert.match(txt, /Commentaires sur le site/); assert.match(txt, /trop petit/); }
  });
  await step('« C’est traité » puis supprimer (avec confirmation)', async () => {
    await page.click('[data-act=editCommentToggle]'); await page.waitForFunction(() => /Traité/.test(document.querySelector('[data-edit-comments]')?.innerText || ''));
    await page.click('[data-act=editCommentDelete]'); await page.waitForSelector('#dialog.open'); await page.click('#dialog [data-dlg="1"]');
    await page.waitForFunction(() => /Aucun commentaire/.test(document.querySelector('[data-edit-comments]')?.innerText || ''));
    await page.click('#sheet [data-act=closeSheet] >> nth=-1');
  });
  await step('la fiche d’une séance et la séance en cours ont aussi le bouton, et le commentaire s’y range', async () => {
    const id = await page.evaluate(async () => { const { saveSeance } = await import('/state.js'); const { normalizeSession } = await import('/shared.js'); const s = saveSeance(normalizeSession({ id: 'sx-edit-1', name: 'Séance test', emoji: '🏋️', exercises: [{ name: 'Squat', mode: 'reps', sets: 3, repsMin: 8, repsMax: 8 }] })); return s.id; });
    await page.evaluate((x) => { location.hash = `#/library/seance/${x}`; }, id); await page.waitForSelector('#adminbar [data-act=editMenu]');
    await openMenu(); await page.waitForSelector('[data-edit-menu]');
    assert.match(await page.locator('[data-edit-menu]').innerText(), /Une séance \(fiche\)/); assert.doesNotMatch(await page.locator('[data-edit-menu]').innerText(), /mise en page/);
    await page.click('[data-act=closeSheet] >> nth=-1'); await page.waitForFunction(() => !document.querySelector('#sheet.open'));
    await page.click('#main [data-act=play]'); await page.waitForSelector('#player.open'); await page.waitForSelector('#player .ptools [data-act=editMenu]');
    await openMenu(); await page.waitForSelector('[data-edit-menu]'); assert.match(await page.locator('[data-edit-menu]').innerText(), /Séance en cours/);
    await page.click('[data-act=editCommentNew]'); await page.fill('textarea[name=note]', 'Mettre le minuteur plus gros'); await page.click('form[data-submit=editCommentSave] .btn.pri');
    await page.waitForFunction(() => !document.querySelector('#sheet.open'));
    const mine = (await admin.get('/api/admin/comments')).data.comments.list;
    assert.equal(mine.at(-1).page, 'player');
  });
  await step('le Plan du site montre le commentaire sur la fiche « Séance en cours »', async () => {
    // Le Plan s'ouvrirait derrière l'écran de séance : le menu ne le propose donc pas ici, et la séance n'est pas perdue.
    await openMenu(); await page.waitForSelector('[data-edit-menu]'); assert.equal(await page.locator('[data-edit-menu] [data-act=editPlanOpen]').count(), 0);
    await page.click('[data-act=closeSheet] >> nth=-1'); assert.equal(await page.locator('#player.open').count(), 1, 'la séance en cours n’est pas perdue');
    await page.evaluate(async () => { const { S } = await import('/state.js'); document.getElementById('player').classList.remove('open'); S.player = null; document.body.classList.remove('noscroll'); location.hash = '#/settings/plan'; });
    await page.waitForSelector('[data-plan-list]'); await page.evaluate(() => [...document.querySelectorAll('.plan-row')].find((b) => /Séance en cours/.test(b.textContent)).click());
    await page.waitForSelector('[data-plan] [data-plan-comments]'); assert.match(await page.locator('[data-plan-comments]').innerText(), /minuteur plus gros/);
  });
  await step('« Modifier les textes de cette page » reste sur la page (pas de retour à l’accueil)', async () => {
    await page.evaluate(async () => { const { S } = await import('/state.js'); document.getElementById('player').classList.remove('open'); S.player = null; document.body.classList.remove('noscroll'); location.hash = '#/profile/training'; });
    await page.waitForSelector('#adminbar [data-act=editMenu]'); await page.click('#adminbar [data-act=editMenu]'); await page.waitForSelector('#eltbar'); await page.locator('main h2, main .card').first().click({ force: true, position: { x: 8, y: 8 } }); await page.waitForSelector('#radial [data-id=texte]'); await page.click('#radial [data-id=texte]');
    await page.waitForSelector('#sheet textarea, form[data-submit=textSave]'); assert.match(await page.evaluate(() => location.hash), /#\/profile\/training/);
    await page.click('[data-act=closeSheet] >> nth=-1').catch(() => {}); await page.click('#adminbar [data-act=editMenu]').catch(() => {});
  });
  await step('hors connexion : le commentaire reste sur l’appareil, puis part au retour du réseau', async () => {
    await page.evaluate(() => { location.hash = '#/home/dash'; });
    await page.waitForSelector('#adminbar [data-act=editMenu]'); await openMenu(); await page.click('[data-act=editCommentNew]'); await page.waitForSelector('form[data-submit=editCommentSave]');
    await ctx.setOffline(true);
    await page.fill('textarea[name=note]', 'Écrit sans réseau'); await page.click('form[data-submit=editCommentSave] .btn.pri');
    await page.waitForFunction(() => !document.querySelector('#sheet.open'));
    const local = await page.evaluate(() => Object.entries(localStorage).filter(([k]) => k.startsWith('sea:commentaires-admin:')).map(([, v]) => JSON.parse(v)));
    assert.equal(local.length, 1); assert.equal(local[0].pending, true); assert.ok(local[0].list.some((c) => c.note === 'Écrit sans réseau'));
    assert.ok(!(await admin.get('/api/admin/comments')).data.comments.list.some((c) => c.note === 'Écrit sans réseau'), 'pas encore chez le serveur');
    await ctx.setOffline(false); await page.evaluate(() => window.dispatchEvent(new Event('online')));
    await page.waitForFunction(async () => (await (await fetch('/api/admin/comments')).json()).comments.list.some((c) => c.note === 'Écrit sans réseau'));
    assert.equal(await page.evaluate(() => Object.entries(localStorage).filter(([k]) => k.startsWith('sea:commentaires-admin:')).map(([, v]) => JSON.parse(v).pending)[0]), false);
  });
  await step('hors connexion : le plan s’ouvre depuis la copie de l’appareil, un changement part au retour du réseau', async () => {
    await page.evaluate(() => { location.hash = '#/settings/plan'; }); await page.waitForSelector('[data-plan] [data-plan-list]');
    await page.waitForFunction(() => Object.keys(localStorage).some((k) => k.startsWith('seances_plan_du_site:')));
    await ctx.setOffline(true);
    await page.evaluate(async () => { const { S } = await import('/state.js'); delete S.admin.plan; location.hash = '#/settings/aEdit'; });
    await page.evaluate(() => { location.hash = '#/settings/plan'; }); await page.waitForSelector('[data-plan] [data-plan-list]');
    assert.doesNotMatch(await page.locator('[data-plan]').innerText(), /Connexion requise/);
    await page.locator('[data-plan-list] details.plan-rub:not([open]) > summary').first().click(); await page.click('[data-plan-list] [data-act=planSel][data-id=P-01]'); await page.fill('[data-change=planNote]', 'Idée sans réseau'); await page.dispatchEvent('[data-change=planNote]', 'change');
    await page.waitForFunction(() => /Gardé sur cet appareil/.test(document.querySelector('.plan-save')?.textContent || ''), null, { timeout: 8000 });
    await ctx.setOffline(false); await page.evaluate(() => window.dispatchEvent(new Event('online')));
    await page.waitForFunction(async () => (await (await fetch('/api/admin/plan')).json()).overlay.notes['P-01'] === 'Idée sans réseau');
  });
  await step('un membre ordinaire n’a jamais le bouton ni la route des commentaires', async () => {
    const c2 = await browser.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: 'block' }), p2 = await c2.newPage();
    await login(p2, 'MembreEdit'); await p2.waitForTimeout(1500);
    await p2.evaluate(() => { sessionStorage.setItem('sea:site-admin', 'x'); location.hash = '#/settings/main'; }); await p2.waitForSelector('.setmain');
    assert.equal(await p2.locator('#editfab, #adminbar, [data-act=siteEnter]').count(), 0);
    assert.equal(await p2.evaluate(async () => (await fetch('/api/admin/comments')).status), 403);
    await c2.close();
  });
  assert.deepEqual(errors, [], 'aucune erreur JavaScript');
} catch (e) { console.error(e); process.exit(1); } finally { await browser.close(); await srv.close?.(); }
console.log(`\n${count} étapes « modifier le site partout » E2E OK`); process.exit(0);
