// tests/ajouts-e2e.mjs — 24/12 : « Modifier le site » : ajouter un bouton, choisir un élément, voir et changer qui y a accès, noter une idée (360 px).
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';

const env = makeEnv({ EDIT_PASSWORD: 'secret-admin-de-test' });
const admin = new Client(env); await admin.register('ChefEdit');
const member = new Client(env); await member.register('MembreEdit');
assert.equal((await admin.post('/api/admin/activate', { password: 'secret-admin-de-test' })).status, 200);
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
const DEF = 8000; let count = 0; const step = async (name, fn) => { await fn(); count++; console.log('  ✓', name); };
const login = async (page, user) => {
  await page.goto(srv.base); await page.click('[data-act=authPick][data-id=login]'); await page.fill('[name=username]', user); await page.fill('[name=password]', 'motdepasse1'); await page.click('form[data-submit=login] [type=submit]');
  await page.waitForSelector('nav.tabs'); await page.waitForFunction(async () => (await import('/state.js')).S.loaded);
  await page.evaluate(async () => { const { S, putItem } = await import('/state.js'); putItem('config', 'main', { setupDone: true, tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] }); S.settings.helpLevel = 'expert'; });
};
try {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: 'block', hasTouch: true }), page = await ctx.newPage(), errors = [];
  page.setDefaultTimeout(DEF); page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript(() => { new MutationObserver(() => { const m = document.documentElement.innerText?.match(/Action impossible[^\n]*/); if (m) console.error('[toast]' + m[0]); }).observe(document, { childList: true, subtree: true }); });
  page.on('console', (m) => { if (m.text().startsWith('[toast]')) errors.push(m.text()); });
  await login(page, 'ChefEdit');
  const other = await browser.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: 'block', hasTouch: true }), mem = await other.newPage(); mem.setDefaultTimeout(DEF); mem.on('pageerror', (e) => errors.push(e.message)); await login(mem, 'MembreEdit');
  const until = async (fn) => { const end = Date.now() + 6000; while (!await fn()) { assert.ok(Date.now() < end, String(fn)); await page.waitForTimeout(40); } };
  const shot = (p, n) => (process.env.SHOT ? p.screenshot({ path: `${process.env.SHOT}/${n}.png` }) : null), fits = async (p, n) => assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= 360), n);
  const fresh = async () => { await mem.evaluate(async () => { location.hash = '#/home/dash'; await (await import('/content.js')).loadGlobal(); (await import('/state.js')).render(); }); await mem.waitForSelector('[data-block^="home."]').catch(async (e) => { await mem.screenshot({ path: '/tmp/shots/sp/ko.png' }); throw e; }); };
  const menu = async () => { await page.click('#adminbar [data-act=editMenu]'); await page.click('#eltbar [data-act=editMore]'); await page.waitForSelector('[data-edit-menu]'); };
  await page.evaluate(() => { location.hash = '#/home/dash'; }); await page.waitForSelector('#penentry [data-act=editHere]'); await page.click('#penentry [data-act=editHere]'); await page.waitForSelector('#eltbar'); await page.click('#adminbar [data-act=editMenu]'); await page.waitForSelector('#adminbar');
  await step('ajouter un bouton : un essai vu de l’administrateur seulement', async () => {
    await menu(); await shot(page, 'menu'); await page.click('[data-act=addNew]'); await page.waitForSelector('[data-add-form]');
    assert.equal(await page.locator('[name=level]:checked').inputValue(), 'admin'); assert.equal(await page.locator('[data-add-url]').isVisible(), false);
    await page.fill('[data-add-form] [name=label]', 'Nos défis de Noël'); await page.selectOption('[data-add-form] [name=to]', 'autre', { force: true }); await page.fill('[data-add-form] [name=url]', 'javascript:alert(1)'); await page.click('[data-add-form] .btn.pri');
    await page.waitForFunction(() => /https/.test(document.getElementById('toast')?.textContent || document.body.innerText)); assert.equal(await page.locator('.site-add').count(), 0); assert.equal(await page.inputValue('[data-add-form] [name=label]'), 'Nos défis de Noël', 'rien de perdu');
    await page.selectOption('[data-add-form] [name=to]', '#/library/exercises', { force: true }); await shot(page, 'form'); await fits(page, 'formulaire'); await page.click('[data-add-form] .btn.pri');
    await page.waitForSelector('.site-add.essai:has-text("Nos défis de Noël")'); await fresh(); assert.equal(await mem.locator('.site-add').count(), 0);
  });
  await step('le toucher pour le changer : ouvert aux comptes, il mène à sa page, aussi hors connexion', async () => {
    await menu(); await page.click('[data-act=closeSheet] >> nth=-1'); await page.waitForFunction(() => !document.querySelector('#sheet.open')); await page.click('#adminbar [data-act=editMenu]'); await page.waitForSelector('#eltbar'); console.log('DBG', await page.evaluate(() => JSON.stringify({ h: location.hash, n: document.querySelectorAll('.site-add').length, a: !!document.querySelector('#adminbar'), b: document.getElementById('adminbar')?.outerHTML.slice(0, 200) }))); await page.locator('.site-add').click(); await page.check('[name=level][value=comptes]'); await page.click('[data-add-form] .btn.pri');
    await page.waitForSelector('.site-add:not(.essai)'); await fresh(); await mem.waitForSelector('.site-add'); await mem.locator('.site-add').scrollIntoViewIfNeeded(); await shot(mem, 'membre'); await fits(mem, 'membre');
    await other.setOffline(true); await mem.click('.site-add'); await mem.waitForFunction(() => location.hash === '#/library/exercises'); await mem.evaluate(() => { location.hash = '#/home/dash'; }); await mem.waitForSelector('.site-add'); await other.setOffline(false);
  });
  await step('choisir un bloc : réservé aux administrateurs, puis rendu à tous ; un indispensable le dit', async () => {
    assert.equal(await mem.locator('[data-block="home.create"]').count(), 1);
    await menu(); await page.click('[data-act=closeSheet] >> nth=-1'); await page.waitForFunction(() => !document.querySelector('#sheet.open')); await page.click('#adminbar [data-act=editMenu]'); await page.locator('[data-block="home.create"]').locator('[data-act=newChoose]').click(); await page.click('#radial [data-id=plus]'); await page.waitForSelector('[data-elt-sheet]');
    await page.waitForSelector('[data-who-function="create"] [data-act=eltFn]'); await shot(page, 'choisi'); await fits(page, 'choisi');
    if (await page.locator('[data-act=eltBlock]').count()) await page.click('[data-act=eltBlock]');
    await page.check('[name=who][value=admin]'); await until(() => page.evaluate(async () => !!(await import('/views-adds.js')).adds().see['bloc:home.create'])); await fresh();
    assert.equal(await mem.locator('[data-block="home.create"]').count(), 0, 'caché pour le membre'); assert.equal(await page.locator('[data-block="home.create"]').count(), 1, 'l’administrateur le voit toujours');
    await page.check('[name=who][value=tous]'); await until(() => page.evaluate(async () => !(await import('/views-adds.js')).adds().see['bloc:home.create'])); await fresh(); assert.equal(await mem.locator('[data-block="home.create"]').count(), 1);
    await page.click('#sheet [data-act=closeSheet]:visible >> nth=-1'); await page.click('nav.tabs [data-id=profile]'); await page.click('#radial [data-id=plus]'); await page.waitForSelector('[data-who-always]'); assert.equal(await page.locator('[name=who]').count(), 0);
  });
  await step('une idée posée sur l’élément est gardée avec son nom', async () => {
    await page.fill('[data-submit=eltIdea] [name=note]', 'Mettre un raccourci ici'); await page.click('[data-submit=eltIdea] .btn'); const end = Date.now() + 5000; let list = [];
    while (!list.length && Date.now() < end) { list = (await admin.get('/api/admin/comments')).data.comments.list; await page.waitForTimeout(60); }
    assert.equal(list[0].tag, 'idee'); assert.match(list[0].element, /Profil/); await page.click('#eltbar [data-act=eltOff]'); assert.equal(await page.locator('#eltbar').count(), 0);
  });
  await step('un lien vers un autre site s’ouvre à part, sans rien lui dire du site', async () => {
    const a = await page.evaluate(async () => { const t = document.createElement('template'); t.innerHTML = (await import('/views-adds.js')).vButton({ id: 'b-aaaa', label: 'Anses', to: 'https://www.anses.fr/fr', icon: '🔗' }).s; const x = t.content.firstElementChild; return [x.target, x.rel, x.href]; });
    assert.deepEqual(a, ['_blank', 'noopener noreferrer', 'https://www.anses.fr/fr']);
  });
  await step('retirer le bouton', async () => {
    await menu(); await page.click('[data-act=closeSheet] >> nth=-1'); await page.waitForFunction(() => !document.querySelector('#sheet.open')); await page.click('#adminbar [data-act=editMenu]'); await page.locator('.site-add').click(); await page.click('[data-act=addRemove]'); await page.click('#dialog.open .btn.pri, #dialog.open .btn.danger'); await page.waitForSelector('.site-add', { state: 'detached' });
  });
  assert.deepEqual(errors, []); console.log(`ajouts-e2e : ${count} étapes OK`);
} finally { await browser.close(); await srv.close?.(); }
process.exit(0);
