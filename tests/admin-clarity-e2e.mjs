// Administration : 6 réglages, une page chacun (12/12), rien de replié, droits cohérents avec le serveur.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { startServer } from './server.mjs';

const srv = await startServer();
const browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
const errors = [];
let steps = 0;
const step = async (name, fn) => { await fn(); console.log('  ✓', name); steps++; };
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'allow' });
const p = await ctx.newPage();
p.on('pageerror', (e) => errors.push(e.message));
const api = async (method, path, body) => {
  const r = await ctx.request.fetch(srv.base + path, { method, headers: { Origin: srv.base }, data: body });
  assert.equal(r.status(), 200, `${method} ${path}`); return r.json();
};
const open = async (id) => { await p.evaluate((id) => { location.hash = '#/settings/' + id; }, id); await p.waitForTimeout(150); };
try {
  await api('POST', '/api/auth/register', { username: 'AdminClarte', password: 'motdepasse1' });
  await api('POST', '/api/admin/activate', { password: 'secret-admin-de-test' });
  await p.goto(srv.base);
  await p.waitForSelector('nav.tabs');
  await p.evaluate(async () => {
    const { S, putItem } = await import('/state.js');
    putItem('config', 'main', { tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] });
    S.settings.onboarded = true;
  });
  if (await p.locator('[data-act=setupSkip]').count()) await p.click('[data-act=setupSkip]');
  await p.click('nav [data-id=settings]');
  await p.click('[data-act=setSub][data-id=admin]');
  await p.getByRole('region', { name: 'Rubriques de l’administration', exact: true }).waitFor();
  await step('12/12 : 6 réglages, chacun UNE page avec sommaire ; chaque outil dans un seul réglage, bandeaux à dérouler', async () => {
    const hubs = await p.locator('main section[aria-label="Rubriques de l’administration"] .porte').evaluateAll((rows) => rows.map((x) => `${x.dataset.act}/${x.dataset.id || ''}`));
    assert.deepEqual(hubs, /* 27/12 (maquette de Martin) : cinq portes ; les signalements sont dans l'état, en haut */ ['setSub/content', 'setSub/aPeople', 'setSub/aAI', 'setSub/aEdit', 'setSub/aTech']);
    assert.deepEqual(await p.locator('main [data-choice-group=etat] .setrow').evaluateAll((r) => r.map((x) => x.dataset.id)), ['release', 'aInbox', 'members'], 'l’état d’un coup d’œil');
    assert.equal(await p.locator('main details').count(), 0, 'aucune rubrique repliée');
    const all = [];
    const TITLES = { aPeople: 'Personnes et accès', aInbox: 'Signalements et demandes', aEdit: 'Modifier le site', aAI: 'IA du site', aTech: 'Santé et journal' };
    for (const hub of ['aPeople', 'aInbox', 'aEdit', 'aAI', 'aTech']) {
      await p.click(`main [data-act=setSub][data-id=${hub}]`); await p.waitForFunction((t) => document.querySelector('main h1')?.textContent.includes(t), TITLES[hub]);
      await p.waitForSelector('main nav.adm-toc');
      // 28/12 (Martin) : chaque section est un bandeau à dérouler avec un court résumé ; ce qui attend une action s'ouvre seul.
      assert.equal(await p.locator('main details').count(), await p.locator('main section.adm-sec > details.adm-fold').count(), `${hub} : seules les sections sont des bandeaux`);
      assert.ok(await p.locator('main details.adm-fold > summary .adm-res').evaluateAll((l) => l.length > 0 && l.every((x) => x.textContent.trim().length > 3)), `${hub} : un résumé sur chaque bandeau`);
      // Outils de tête (ils s'ouvrent ailleurs) + sections de la page (sommaire).
      all.push(...await p.locator('#adm-tools .setmenu > .setrow').evaluateAll((rows) => rows.map((x) => `${x.dataset.act}/${x.dataset.id || ''}`)));
      all.push(...await p.locator('main nav.adm-toc .chip').evaluateAll((rows) => rows.filter((x) => x.dataset.id !== 'tools').map((x) => `${x.dataset.act === 'admJump' ? 'section' : x.dataset.act}/${x.dataset.id}`)));
      await p.click('main .subhead [data-act=setSub][data-id=admin]'); await p.waitForSelector('main section[aria-label="Rubriques de l’administration"]'); await p.waitForTimeout(100);
    }
    assert.equal(new Set(all).size, all.length, 'chaque outil présent dans un seul réglage : ' + all.join(', '));
    for (const d of ['setSub/release', 'setSub/users', 'setSub/acces', 'setSub/maintMode', 'adminNewbie/', 'adminStatsOpen/', 'setSub/members', 'setSub/bugs', 'adminIdeasOpen/', 'libSub/common', 'editStart/', 'tabsEdit/', 'hintNew/', 'announceNew/', 'setSub/icons', 'setSub/plan', 'setSub/changes', 'setSub/studio', 'setSub/assistant', 'setSub/lab', 'setSub/health', 'adminGlobalExport/', 'setSub/audit', 'setSub/push', 'setSub/maint', 'setSub/code', 'section/roles', 'section/defaults', 'section/siteicon']) assert.ok(all.includes(d), d);
    assert.equal(all.length, 29); // 27/12 : « Modifier les textes » et « Modifier une page en la touchant » réunis en « Modifier une page »
    // ancien total 31 : // 24/12 : + « Propositions » ; + « Qui a accès à quoi » ; 8.51.0 : + « 🚀 Mises en ligne » ; 8.56.0 : + « 🗺️ Plan du site » (Modifier le site)
  });
  await step('administration lisible sur petit écran et bureau, outils accessibles à la demande', async () => {
    for (const [width, height] of [[320, 568], [390, 844], [1280, 900]]) {
      await p.setViewportSize({ width, height });
      assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
      assert.doesNotMatch(await p.locator('main').innerText(), /undefined|NaN|\[object Object\]|Cet écran n’a pas pu/);
      await p.screenshot({ path: `/tmp/escalade-admin-${width}.png`, fullPage: true });
    }
    await p.setViewportSize({ width: 390, height: 844 });
    await p.click('[data-act=setSub][data-id=aTech]'); await p.click('[data-act=setSub][data-id=health]');
    await p.waitForSelector('[data-act=healthReload]');
    assert.match(await p.locator('main').innerText(), /Aucun problème détecté/);
  });
  await step('brouillons : création évidente sur la page « Modifier le site », sans rien à déplier, et retour clair', async () => {
    await open('studio'); await p.waitForSelector('[data-act=studioNew]');
    assert.ok(await p.locator('[data-act=studioNew]').isVisible());
    assert.equal(await p.locator('#adm-studio details.adm-fold[open]').count(), 1, 'la section des brouillons s’ouvre d’elle-même');
    assert.match(await p.locator('main h1').textContent(), /Modifier le site/);
    await p.click('[data-act=studioNew]'); await p.waitForSelector('[data-submit=studioDraftGo]');
    await p.fill('#sheet input[name=title]', 'Aide lisible');
    await p.fill('#sheet input[name=q]', 'Comment publier ?');
    await p.fill('#sheet textarea[name=a]', 'Crée puis vérifie un brouillon.');
    await p.click('[data-submit=studioDraftGo] button.pri'); await p.waitForSelector('[data-act=studioPublish]');
    assert.match(await p.locator('.subhead').innerText(), /Brouillons et publication/);
    await p.click('.subhead [data-act=setSub]'); await p.waitForSelector('[data-act=studioNew]');
    assert.match(await p.locator('main').innerText(), /Aide lisible/);
  });
  await step('rôle Contenu : aucun outil ni action réservés à Technique ou Intelligence', async () => {
    // Un deuxième super-administrateur permet de limiter les droits du compte testé.
    const keeper = await browser.newContext();
    for (const [path, data] of [
      ['/api/auth/register', { username: 'AdminGardien', password: 'motdepasse2' }],
      ['/api/admin/activate', { password: 'secret-admin-de-test' }],
    ]) assert.equal((await keeper.request.post(srv.base + path, { headers: { Origin: srv.base }, data })).status(), 200);
    const me = (await api('GET', '/api/auth/me')).user;
    await api('POST', `/api/admin/users/${me.id}/roles`, { roles: ['content'] });
    await p.reload(); await p.waitForSelector('nav.tabs'); await open('admin');
    await open('aEdit'); assert.ok(await p.locator('[data-act=setSub][data-id=studio]').isVisible());
    for (const hub of ['admin', 'aPeople', 'aInbox', 'aEdit', 'aAI', 'aTech']) { await open(hub); for (const id of ['push', 'bugs', 'users', 'health', 'lab', 'maint', 'code']) assert.equal(await p.locator(`[data-act=setSub][data-id=${id}]`).count(), 0, `${hub} : ${id}`); }
    await open('studio'); await p.waitForSelector('[data-act=studioNew]');
    assert.equal(await p.locator('[data-act=studioAi]').count(), 0, 'pas de formulaire IA qui serait refusé par le serveur');
    await open('users'); assert.match(await p.locator('main').innerText(), /Rôle « Utilisateurs » nécessaire/);
    assert.equal(await p.locator('[data-act=usersReload]').count(), 0);
    await open('lab'); assert.match(await p.locator('main').innerText(), /Rôle « Intelligence » nécessaire/);
    assert.equal(await p.locator('[data-act=labGo]').count(), 0);
    await keeper.close();
  });
  assert.deepEqual(errors, [], 'aucune erreur JavaScript');
  console.log(`\n${steps} parcours de clarté de l’administration OK`);
} catch (e) {
  await p.screenshot({ path: '/tmp/escalade-admin-fail.png', fullPage: true }).catch(() => {});
  throw e;
} finally {
  await browser.close();
  await new Promise((resolve) => srv.server.close(resolve));
}
