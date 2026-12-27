// tests/rangement-e2e.mjs — 25/12 : « Ranger dans un autre menu » (Plan du site › Appliquer au site) : essai pour l'admin, puis pour tous, puis annuler (360 px).
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';

const env = makeEnv({ EDIT_PASSWORD: 'secret-admin-de-test' });
const admin = new Client(env); await admin.register('ChefItem');
const member = new Client(env); await member.register('MembreItem');
assert.equal((await admin.post('/api/admin/activate', { password: 'secret-admin-de-test' })).status, 200);
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
const DEF = 8000; let count = 0; const step = async (name, fn) => { await fn(); count++; console.log('  ✓', name); };
const login = async (page, user) => {
  await page.goto(srv.base); await page.click('[data-act=authPick][data-id=login]'); await page.fill('[name=username]', user); await page.fill('[name=password]', 'motdepasse1'); await page.click('form [type=submit], form .btn.pri');
  await page.waitForSelector('nav.tabs'); await page.waitForFunction(async () => (await import('/state.js')).S.loaded);
  await page.evaluate(async () => { const { S, putItem } = await import('/state.js'); putItem('config', 'main', { setupDone: true, tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'level', 'equip', 'name', 'weight', 'height', 'age', 'sex', 'hr', 'injuries', 'sleep', 'tips', 'notify'] }); });
};
try {
  const mk = async () => { const c = await browser.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: 'block', hasTouch: true }), p = await c.newPage(); p.setDefaultTimeout(DEF); p.errors = []; p.on('pageerror', (e) => p.errors.push(e.message)); return p; };
  const page = await mk(), mem = await mk(); await login(page, 'ChefItem'); await login(mem, 'MembreItem');
  const shot = (p, n) => (process.env.SHOT ? p.screenshot({ path: `${process.env.SHOT}/${n}.png`, fullPage: true }) : null), fits = async (p, n) => assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= 360), n);
  const fresh = async () => { await mem.evaluate(async () => { location.hash = '#/home/dash'; await (await import('/content.js')).loadGlobal(); (await import('/state.js')).render(); }); await mem.waitForSelector('[data-block^="home."]'); };
  const ROUTE = '#/profile/goals', DEST = '#/library/home', op = (mode) => admin.post('/api/admin/site-adds', { op: 'ranger', route: ROUTE, dest: DEST, mode, label: 'Objectifs' });
  const seeAt = async (p, hash, sel) => { await p.evaluate(async (hh) => { location.hash = hh; await (await import('/content.js')).loadGlobal(); (await import('/state.js')).render(); }, hash); await p.waitForTimeout(400); return p.locator(sel).count(); };
  const LINK = '.site-add[href="#/profile/goals"], [data-add-id][data-to="#/profile/goals"], a.site-add:has-text("Objectifs")', ROW = '[data-act=profSub][data-id=goals]:visible';
  await step('essai : l’administrateur voit le lien dans Séances, les autres ne voient rien changer', async () => {
    assert.equal((await op('essai')).status, 200);
    assert.ok(await seeAt(page, '#/library/home', LINK) >= 1, 'l’administrateur voit le lien'); assert.equal(await seeAt(mem, '#/library/home', LINK), 0, 'pas pour les autres');
    assert.ok(await seeAt(mem, '#/profile/home', ROW) >= 1, 'la ligne d’origine reste pour les autres');
  });
  await step('pour tous : le lien est dans Séances, la ligne d’origine disparaît pour les autres, l’ancienne adresse marche', async () => {
    assert.equal((await op('tous')).status, 200);
    assert.ok(await seeAt(mem, '#/library/home', LINK) >= 1, 'les autres voient le lien'); await fits(mem, 'Séances avec le lien');
    assert.equal(await seeAt(mem, '#/profile/home', ROW), 0, 'ligne d’origine cachée');
    await mem.evaluate(() => { location.hash = '#/profile/goals'; }); await mem.waitForTimeout(500); assert.equal(await mem.evaluate(() => location.hash), '#/profile/goals', 'ancienne adresse gardée');
    assert.ok(await seeAt(page, '#/profile/home', ROW) >= 1, 'l’administrateur garde la ligne');
  });
  await step('annuler : tout revient comme avant', async () => {
    assert.equal((await op('annuler')).status, 200);
    assert.equal(await seeAt(mem, '#/library/home', LINK), 0); assert.ok(await seeAt(mem, '#/profile/home', ROW) >= 1);
  });
  await step('refus clairs : même menu, page non rangeable, membre sans droit', async () => {
    const same = await admin.post('/api/admin/site-adds', { op: 'ranger', route: ROUTE, dest: '#/profile/home', mode: 'essai', label: 'Objectifs' }); assert.equal(same.status, 400); assert.match(JSON.stringify(same.data), /déjà dans ce menu/);
    const no = await admin.post('/api/admin/site-adds', { op: 'ranger', route: '#/settings/main', dest: DEST, mode: 'essai', label: 'Paramètres' }); assert.equal(no.status, 400); assert.match(JSON.stringify(no.data), /ne peut pas être rangée/);
    assert.equal((await member.post('/api/admin/site-adds', { op: 'ranger', route: ROUTE, dest: DEST, mode: 'tous', label: 'x y' })).status, 403);
  });
  await step('Plan du site : la fiche de la page propose « Ranger dans un autre menu »', async () => {
    await page.evaluate(async () => { await (await import('/content.js')).loadGlobal(); }); await page.evaluate(() => { location.hash = '#/home/dash'; }); await page.waitForSelector('#penentry [data-act=editHere]'); await page.click('#penentry [data-act=editHere]'); await page.waitForSelector('#eltbar'); await page.click('#adminbar [data-act=editMenu]'); await page.waitForSelector('#adminbar');
    await page.evaluate(() => { location.hash = '#/settings/plan'; }); await page.waitForSelector('[data-plan] [data-plan-list]', { timeout: 8000 });
    await page.evaluate(async () => { const { S } = await import('/state.js'); const { buildNodes } = await import('/site-plan.js'); const n = buildNodes(S.admin.plan.overlay).find((x) => x.route === '#/profile/goals'); S.admin.plan.sel = n.id; (await import('/state.js')).render(); });
    await page.waitForSelector('[data-plan-range]'); await fits(page, 'fiche avec le rangement'); assert.match(await page.locator('[data-plan-range]').innerText(), /menu d’origine/);
    await page.selectOption('[data-plan-range-to]', '#/library/home'); await page.click('[data-act=planRange][data-mode=essai]');
    await page.waitForFunction(() => /En essai dans « Séances »/.test(document.querySelector('[data-plan-range]')?.innerText || ''));
    await page.click('[data-act=planRange][data-mode=annuler]'); await page.waitForFunction(() => /menu d’origine/.test(document.querySelector('[data-plan-range]')?.innerText || ''));
  });
  await step('Réfléchir au site : nouveau projet, deux rubriques de menus différents, une forme, avant / après, envoi expliqué, projet gardé', async () => {
    await page.evaluate(() => { location.hash = '#/settings/plan'; }); await page.waitForSelector('[data-act=modeleOpen]'); await page.click('[data-act=modeleOpen]');
    await page.waitForSelector('[data-act=modeleNew]'); await page.click('[data-act=modeleNew]'); await page.waitForSelector('[data-modele-liste]');
    await page.click('[data-modele-liste] button:has-text("Objectifs")'); await page.click('[data-modele-liste] button:has-text("Journal")');
    await page.waitForFunction(() => /Ce qu'il contient \(2\)/.test(document.querySelector('[data-modele]')?.innerText || ''));
    await page.click('[data-act=modeleForme][data-forme=bandeau]'); await page.waitForFunction(() => /🎗️/.test(document.querySelector('[data-modele-impact]')?.innerText || ''));
    const imp = await page.locator('[data-modele-impact]').innerText(); assert.match(imp, /Profil et progrès : \d+ → \d+/); assert.match(imp, /« Mon suivi » : 2 rubriques/);
    await fits(page, 'Réfléchir au site');
    await page.click('[data-act=modeleEnvoi]'); await page.click('#dialog [data-dlg="1"]'); await page.waitForFunction(() => /pas encore relié à GitHub/.test(document.body.innerText));
    await page.reload(); await page.waitForSelector('[data-act=modeleOpen]'); await page.click('[data-act=modeleOpen]'); await page.waitForSelector('[data-act=modeleOpenProjet]');
    assert.match(await page.locator('[data-act=modeleOpenProjet]').first().innerText(), /Mon projet/);
  });
  await step('Réfléchir au site : trois touches rapides pendant un enregistrement lent, rien ne se perd', async () => {
    await page.click('[data-act=modeleOpenProjet]'); await page.waitForSelector('[data-act=modelePick]');
    if (!(await page.locator('[data-modele-liste]').count())) await page.click('[data-act=modelePick]');
    await page.waitForSelector('[data-modele-liste]');
    await page.route('**/api/admin/modele', async (route) => { if (route.request().method() === 'PUT') await new Promise((r) => setTimeout(r, 700)); await route.continue(); });
    const before = await page.locator('[data-modele-groupe] [data-act=modeleRetirer]').count();
    const free = page.locator('[data-modele-liste] button[aria-pressed=false]:not([disabled])'); assert.ok(await free.count() >= 3, 'au moins trois rubriques libres');
    for (let i = 0; i < 3; i++) await page.locator('[data-modele-liste] button[aria-pressed=false]:not([disabled])').first().click();
    await page.waitForTimeout(2500);
    const now = await page.locator('[data-modele-groupe] [data-act=modeleRetirer]').count(); assert.equal(now, before + 3, `les trois rubriques sont toujours là (avant ${before}, après ${now})`);
    await page.unroute('**/api/admin/modele');
    const saved = await page.evaluate(async () => (await (await fetch('/api/admin/modele')).json()).modele.projets[0].groupes[0].items.length);
    assert.equal(saved, before + 3, 'le serveur a gardé la dernière version');
  });
  assert.deepEqual([...page.errors, ...mem.errors], []); console.log(`${count} étapes OK`);
} finally { await browser.close(); await srv.close?.(); }
process.exit(0);
