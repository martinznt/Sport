// 12/12/2026 — Administration comme le Livre de recettes (demande de Martin : « je veux vraiment pareil dans Sport ») :
// 6 réglages, chacun UNE page avec un sommaire ; une carte par compte (rôle, fonctions coupées, bloquer l'accès,
// nouveau mot de passe, renommer) ; signalements et demandes sur une seule page ; cases « Montrer » gardées sur
// l'appareil ; éditeur de page avec les vrais blocs et une poignée à glisser au doigt. Vrais clics, vrai serveur.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';

const env = makeEnv({ EDIT_PASSWORD: 'secret-admin-de-test' }), admin = new Client(env), member = new Client(env), other = new Client(env);
await admin.register('ChefPage'); assert.equal((await admin.post('/api/admin/activate', { password: 'secret-admin-de-test' })).status, 200);
const M = (await member.register('MembrePage')).data.user.id;
const O = (await other.register('AutrePage')).data.user.id;
await env.DB.prepare("UPDATE users SET email='autre@example.org', email_verified=0 WHERE id=?").bind(O).run();
await member.post('/api/bugs', { id: 'bug-page-1', title: 'Bouton qui ne répond pas', description: 'Le bouton Enregistrer ne fait rien sur mon téléphone.', page: 'accueil' });
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
const ctx = await browser.newContext({ viewport: { width: 360, height: 760 }, serviceWorkers: 'block', hasTouch: true });
const page = await ctx.newPage(), errors = [];
page.on('pageerror', (e) => errors.push(e.message));
let count = 0; const step = async (name, fn) => { await fn(); count++; console.log('  ✓', name); };
const hash = async (h) => { await page.evaluate((x) => { location.hash = x; }, h); await page.waitForFunction((x) => location.hash === x, h); };
const confirm = () => page.click('#dialog.open [data-dlg="1"]');
const noOverflow = async (what) => assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${what} : rien ne dépasse`);
try {
  await page.goto(srv.base); await page.click('[data-act=authPick][data-id=login]'); await page.fill('[name=username]', 'ChefPage'); await page.fill('[name=password]', 'motdepasse1'); await page.click('form[data-submit=login] button[type=submit]');
  await page.waitForSelector('nav.tabs'); await page.waitForFunction(async () => { const { S } = await import('/state.js'); return S.loaded && S.sync === 'ok' && S.user?.isAdmin; });
  await page.evaluate(async () => { const { S, putItem } = await import('/state.js'); putItem('config', 'main', { tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] }); S.settings.onboarded = true; });

  await step('première page : les trois lignes d’état se remplissent toutes seules, et la recherche garde ce qu’on écrit', async () => {
    await page.route('**/api/admin/proposals**', async (r) => { await new Promise((ok) => setTimeout(ok, 1200)); await r.continue(); });
    await hash('#/settings/admin'); await page.waitForSelector('[data-choice-group=etat] .setrow');
    const champ = page.locator('main input[type=search], main input[name=q]').first(); await champ.click(); await champ.pressSequentially('exe', { delay: 60 });
    await page.waitForFunction(() => { const x = [...document.querySelectorAll('[data-choice-group=etat] .setrow small')]; return x.length === 3 && x.every((y) => y.textContent && !y.textContent.includes('Lecture')); }, null, { timeout: 8000 });
    assert.match(await page.locator('[data-choice-group=etat] [data-id=aInbox] small').innerText(), /^1 à lire$/);
    assert.equal(await champ.inputValue(), 'exe'); await champ.fill(''); await page.unrouteAll({ behavior: 'wait' });
  });
  await step('6 réglages ; chacun ouvre UNE page avec un sommaire, sans bandeaux à dérouler', async () => {
    await hash('#/settings/admin'); await page.waitForSelector('section[aria-label="Rubriques de l’administration"]');
    const names = await page.locator('section[aria-label="Rubriques de l’administration"] .porte b').allInnerTexts();
    assert.deepEqual(names.map((x) => x.trim()), /* 27/12 (maquette de Martin) : cinq portes */ ['Contenu', 'Personnes et accès', 'IA du site', 'Modifier le site', 'Santé et journal']);
    const expected = { aPeople: ['users', 'roles', 'maintMode', 'defaults'], aInbox: ['bugs', 'members'], aEdit: ['release', 'siteicon', 'studio', 'changes', 'push', 'code'], aAI: ['assistant', 'lab'], aTech: ['health', 'audit', 'maint'] };
    for (const [hub, secs] of Object.entries(expected)) {
      await hash('#/settings/' + hub); await page.waitForSelector('nav.adm-toc');
      const ids = await page.locator('main section.adm-sec').evaluateAll((list) => list.map((x) => x.id.replace('adm-', '')));
      for (const id of secs) assert.ok(ids.includes(id), `${hub} : section ${id} sur la même page (${ids.join(', ')})`);
      assert.equal(await page.locator('nav.adm-toc .chip').count(), ids.length, `${hub} : une entrée de sommaire par section`);
      // 28/12 (Martin) : chaque section est un bandeau à dérouler avec un court résumé ; ce qui attend une action s'ouvre seul.
      assert.equal(await page.locator('main details').count(), await page.locator('main section.adm-sec > details.adm-fold').count(), `${hub} : seules les sections sont des bandeaux`);
      assert.ok(await page.locator('main details.adm-fold > summary .adm-res').evaluateAll((l) => l.length > 0 && l.every((x) => x.textContent.trim().length > 3)), `${hub} : un résumé sur chaque bandeau`);
      assert.doesNotMatch(await page.locator('main').innerText(), /undefined|NaN|\[object Object\]|n’a pas pu s’afficher/);
      await noOverflow(hub);
    }
  });

  await step('ancienne adresse : #/settings/bugs ouvre « Signalements et demandes » et descend aux signalements', async () => {
    await hash('#/settings/bugs'); await page.waitForSelector('#adm-bugs');
    assert.match(await page.locator('main h1').textContent(), /Signalements et demandes/);
    assert.ok(await page.locator('#adm-members').count(), 'les demandes sont sur la même page');
    await page.waitForFunction(() => { const r = document.getElementById('adm-bugs').getBoundingClientRect(); return r.top >= 0 && r.top < innerHeight / 2; }, null, { timeout: 5000 }).catch(async (e) => { console.log(await page.evaluate(() => ({ y: scrollY, top: document.getElementById('adm-bugs').getBoundingClientRect().top, h: document.body.scrollHeight, ih: innerHeight }))); throw e; });
    assert.match(await page.locator('#adm-bugs').innerText(), /Bouton qui ne répond pas/);
    // Sommaire : un toucher descend à la section, sans changer de page.
    await page.click('nav.adm-toc [data-id=members]'); await page.waitForFunction(() => document.getElementById('adm-members').getBoundingClientRect().top < innerHeight / 2);
    // Sur téléphone le sommaire ne reste pas collé (il cacherait le haut des sections) : « ↑ Sommaire » y ramène.
    await page.click('#adm-members [data-act=admTop]'); await page.waitForFunction(() => { const r = document.querySelector('nav.adm-toc').getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight; });
  });

  await step('Personnes et accès : une carte par compte avec rôle, fonctions coupées et actions', async () => {
    await hash('#/settings/aPeople'); const card = page.locator(`article.person[data-user="${M}"]`); await card.waitFor();
    const txt = await card.innerText();
    assert.match(txt, /MembrePage/); assert.match(txt, /Rôle\s*Membre/); assert.match(txt, /Fonctions coupées/);
    for (const act of ['userAccess', 'userPw', 'userRename', 'userRole']) assert.equal(await card.locator(`[data-act=${act}]`).count(), 1, act);
    const mine = page.locator('article.person', { hasText: 'ChefPage' });
    assert.equal(await mine.locator('[data-act=userAccess],[data-act=userPw],[data-act=userRename]').count(), 0, 'pas d’action sur son propre compte');
    await page.click('nav.adm-toc [data-id=roles]'); await page.waitForSelector('#adm-roles details[open]');
    assert.match(await page.locator('#adm-roles').innerText(), /Super-administrateur/);
    await noOverflow('cartes des comptes');
  });

  await step('Bloquer l’accès : le membre est déconnecté et ne peut plus se connecter ; « Rendre l’accès » le rétablit', async () => {
    assert.equal((await member.get('/api/auth/me')).status, 200);
    await page.click(`article.person[data-user="${M}"] [data-act=userAccess]`); await confirm();
    await page.waitForSelector(`article.person.blocked[data-user="${M}"]`);
    assert.equal((await member.get('/api/auth/me')).status, 401, 'sa session ne marche plus');
    const again = new Client(env); const r = await again.post('/api/auth/login', { username: 'MembrePage', password: 'motdepasse1' });
    assert.equal(r.status, 403); assert.match(r.data.error, /bloqué l’accès/);
    await page.reload(); await page.waitForSelector(`article.person.blocked[data-user="${M}"]`); // gardé côté serveur
    await page.click(`article.person[data-user="${M}"] [data-act=userAccess]`); await confirm();
    await page.waitForSelector(`article.person:not(.blocked)[data-user="${M}"]`);
    assert.equal((await new Client(env).post('/api/auth/login', { username: 'MembrePage', password: 'motdepasse1' })).status, 200);
  });

  await step('Nouveau mot de passe et renommer, depuis la carte', async () => {
    await page.click(`article.person[data-user="${O}"] [data-act=userPw]`); await page.fill('#sheet input[name=password]', 'NouveauSecret9');
    await page.click('#sheet form[data-submit=userPwGo] button[type=submit]'); await page.waitForSelector('#sheet.open', { state: 'detached' }).catch(() => {});
    await page.waitForFunction(() => !document.querySelector('#sheet.open'));
    assert.equal((await other.get('/api/auth/me')).status, 401, 'ses appareils doivent se reconnecter');
    assert.equal((await new Client(env).post('/api/auth/login', { username: 'AutrePage', password: 'motdepasse1' })).status, 401, 'l’ancien ne marche plus');
    assert.equal((await new Client(env).post('/api/auth/login', { username: 'AutrePage', password: 'NouveauSecret9' })).status, 200, 'le nouveau marche');
    await page.click(`article.person[data-user="${O}"] [data-act=userEmailOk]`); await confirm(); await page.waitForFunction((id) => /e-mail vérifié/.test(document.querySelector(`article.person[data-user="${id}"]`)?.innerText || ''), O);
    await page.click(`article.person[data-user="${O}"] [data-act=userRename]`); await page.fill('#sheet input[name=username]', 'AutreRenomme');
    await page.click('#sheet form[data-submit=userRenameGo] button[type=submit]');
    await page.waitForFunction((id) => document.querySelector(`article.person[data-user="${id}"]`)?.innerText.includes('AutreRenomme'), O);
    assert.equal((await new Client(env).post('/api/auth/login', { username: 'AutreRenomme', password: 'NouveauSecret9' })).status, 200);
    const log = (await admin.get('/api/admin/audit?limit=50')).data.events.map((e) => e.action);
    for (const a of ['user_block', 'user_unblock', 'user_password', 'user_rename']) assert.ok(log.includes(a), `journal : ${a}`);
    assert.doesNotMatch(JSON.stringify((await admin.get('/api/admin/audit?limit=50')).data), /NouveauSecret9/, 'jamais de mot de passe dans le journal');
  });

  await step('serveur : un membre ne peut rien faire, et un admin ne peut pas agir sur lui-même', async () => {
    const m2 = new Client(env); assert.equal((await m2.post('/api/auth/login', { username: 'MembrePage', password: 'motdepasse1' })).status, 200); // sa session d'avant a été coupée par le blocage
    assert.equal((await m2.post(`/api/admin/users/${O}/access`, { blocked: true })).status, 403);
    const me = (await admin.get('/api/auth/me')).data.user.id;
    assert.equal((await admin.post(`/api/admin/users/${me}/access`, { blocked: true })).status, 409);
    assert.equal((await admin.post(`/api/admin/users/${M}/password`, { password: 'court' })).status, 400);
    assert.equal((await admin.post(`/api/admin/users/${M}/rename`, { username: 'ChefPage' })).status, 409, 'pseudo déjà pris');
  });

  await step('Tout ce qui a été modifié : cases « Montrer » gardées sur l’appareil', async () => {
    await admin.call('PUT', '/api/admin/global/hint/h-test', { data: { where: 'home/dash', go: 'profile/perfs', text: 'Note ton max', icon: '💡' } }).catch(() => {});
    await page.evaluate(async () => (await import('/content.js')).loadGlobal()); await hash('#/settings/changes'); await page.waitForSelector('#adm-changes fieldset.show-filter');
    const box = page.locator('#adm-changes input[data-change=chgShow][data-id=text]');
    assert.equal(await box.isChecked(), true); await box.uncheck();
    await page.waitForFunction(() => !document.querySelector('#adm-changes input[data-id=text]').checked);
    await page.reload(); await page.waitForSelector('#adm-changes fieldset.show-filter');
    assert.equal(await page.locator('#adm-changes input[data-change=chgShow][data-id=text]').isChecked(), false, 'choix gardé après rechargement');
    await page.locator('#adm-changes input[data-change=chgShow][data-id=text]').check();
  });

  await step('Modifier une page en la touchant : vrais blocs, glisser au doigt, enregistrer', async () => {
    await hash('#/home/dash'); await page.waitForSelector('main'); await page.waitForTimeout(200);
    await page.evaluate(async () => { const { ACT } = await import('/state.js'); ACT.layEdit(); });
    await page.waitForSelector('.edlist .edrow');
    assert.ok(await page.locator('.edlist .edprev').count() > 0, 'les blocs de la page sont montrés tels quels');
    assert.equal(await page.locator('.edlist .edhandle').count(), await page.locator('.edlist .edrow').count(), 'une poignée par bloc');
    const before = await page.locator('.edlist > .edrow').evaluateAll((r) => r.map((x) => x.dataset.ed));
    const moved = before[1], target = before[0];
    await page.locator(`.edrow[data-ed="${target}"]`).evaluate((el) => { el.scrollIntoView({ block: 'start' }); scrollBy(0, -110); });
    const h = await page.locator(`.edrow[data-ed="${moved}"] .edhandle`).boundingBox(), t = await page.locator(`.edrow[data-ed="${target}"]`).boundingBox();
    await page.mouse.move(h.x + h.width / 2, h.y + h.height / 2); await page.mouse.down();
    await page.mouse.move(h.x + h.width / 2, t.y + 4, { steps: 12 }); await page.mouse.up();
    await page.waitForFunction((id) => document.querySelector('.edlist > .edrow')?.dataset.ed === id, moved);
    const lay = await page.evaluate(async () => (await import('/state.js')).S.lay.list.map((e) => e.id));
    assert.equal(lay[0], moved, 'le brouillon suit le glisser'); assert.equal(lay.length, before.length, 'aucun bloc perdu');
    // Au doigt (vrais évènements tactiles de Chromium) : le 3e bloc glissé tout en haut.
    // 16/12 (constat C-27) : avec la police du serveur de test de GitHub, les blocs sont plus hauts et la poignée
    // tombait sous la barre du bas : le doigt touchait la barre, la page défilait, rien ne bougeait. Le doigt se pose
    // donc sur une poignée vraiment touchable (vérifié au point touché), puis monte jusqu'en haut : la page défile
    // seule près du bord haut, comme sur un téléphone, jusqu'à montrer le premier bloc.
    const finger = before[2], cdp = await ctx.newCDPSession(page);
    const free = await page.evaluate(() => ({ top: document.querySelector('header.top')?.getBoundingClientRect().bottom || 0, bottom: document.querySelector('.editdock')?.getBoundingClientRect().top || innerHeight }));
    await page.locator(`.edrow[data-ed="${finger}"] .edhandle`).evaluate((el, f) => { const b = el.getBoundingClientRect(); scrollBy(0, b.top - (f.top + f.bottom) / 2); }, free);
    const fh = await page.locator(`.edrow[data-ed="${finger}"] .edhandle`).boundingBox();
    const fx = Math.round(fh.x + fh.width / 2), fy = Math.round(fh.y + fh.height / 2);
    assert.ok(await page.evaluate(([x, y, id]) => document.elementFromPoint(x, y)?.closest('[data-drag]')?.dataset.drag === id, [fx, fy, finger]), 'le doigt touche bien la poignée (pas une barre posée dessus)');
    const at = (y) => [{ x: fx, y: Math.round(y), id: 1 }];
    const firstTop = () => page.evaluate((id) => [...document.querySelectorAll('.edlist > .edrow')].find((r) => r.dataset.ed !== id).getBoundingClientRect().top, finger);
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: at(fy) });
    for (let k = 1; k <= 10; k++) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: at(fy + (80 - fy) * k / 10) });
    for (let k = 0; k < 400 && await page.evaluate(() => scrollY) > 0; k++) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: at(80 - (k % 2)) });
    assert.equal(await page.evaluate(() => scrollY), 0, 'la page a défilé seule jusqu’en haut pendant le glisser');
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: at(Math.max(95, (await firstTop()) + 4)) });
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await page.waitForFunction((id) => document.querySelector('.edlist > .edrow')?.dataset.ed === id, finger);
    assert.equal((await page.evaluate(async () => (await import('/state.js')).S.lay.list.map((e) => e.id)))[0], finger, 'glissé au doigt');
    await noOverflow('éditeur de page');
    await page.click('.editdock [data-act=laySave]');
    await page.click('#sheet [data-act=scopePick][data-id=me]'); // « Pour moi seulement »
    await page.waitForSelector('.edlist', { state: 'detached' });
    const saved = await page.evaluate(async () => (await import('/layout.js')).layout('home').map((e) => e.id));
    assert.equal(saved[0], finger, 'l’ordre glissé est enregistré'); assert.equal(saved[1], moved);
  });

  assert.deepEqual(errors, [], 'aucune erreur JavaScript');
  console.log(`\n${count} étapes Administration une page E2E OK`);
} catch (e) { await page.screenshot({ path: '/tmp/admin-une-page-fail.png', fullPage: true }).catch(() => {}); throw e; } finally { await browser.close(); await srv.close?.(); }
process.exit(0);
