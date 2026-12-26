// tests/radial-e2e.mjs — 26/12 (Martin) : ✏️ active tout de suite la modification de la page ; toucher un élément montre un cercle d'outils ;
// retoucher ✏️ en sort. L'affichage du compte reste celui du compte dans le site admin. 360 px.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';

const env = makeEnv({ EDIT_PASSWORD: 'secret-admin-de-test' });
const admin = new Client(env); await admin.register('ChefCercle');
const member = new Client(env); await member.register('MembreCercle');
assert.equal((await admin.post('/api/admin/activate', { password: 'secret-admin-de-test' })).status, 200);
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
let count = 0; const step = async (name, fn) => { await fn(); count++; console.log('  ✓', name); };
const login = async (page, user) => {
  await page.goto(srv.base); await page.click('[data-act=authPick][data-id=login]'); await page.fill('[name=username]', user); await page.fill('[name=password]', 'motdepasse1'); await page.click('form [type=submit], form .btn.pri');
  await page.waitForSelector('nav.tabs'); await page.waitForFunction(async () => (await import('/state.js')).S.loaded);
  await page.evaluate(async () => { const { S, putItem } = await import('/state.js'); putItem('config', 'main', { setupDone: true, tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'level', 'equip', 'name', 'weight', 'height', 'age', 'sex', 'avoid'], goals: ['muscle'] }); S.settings.onboarded = true; (await import('/ui.js')).closeSheet(); });
};
try {
  const mk = async () => { const c = await browser.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: 'block', hasTouch: true }), p = await c.newPage(); p.setDefaultTimeout(8000); p.errors = []; p.on('pageerror', (e) => p.errors.push(e.message)); return p; };
  const page = await mk(), mem = await mk(); await login(page, 'ChefCercle'); await login(mem, 'MembreCercle');
  await page.evaluate(() => { location.hash = '#/settings/main'; }); await page.click('[data-site-admin] [data-act=siteEnter]'); await page.waitForSelector('#adminbar');
  await step('✏️ active tout de suite la modification, sans menu à choisir ; retoucher ✏️ en sort', async () => {
    await page.evaluate(() => { location.hash = '#/home/dash'; }); await page.waitForSelector('[data-block^="home."]');
    await page.click('#adminbar [data-act=editMenu]'); await page.waitForSelector('#eltbar');
    assert.equal(await page.locator('#adminbar [data-act=editMenu]').getAttribute('aria-pressed'), 'true'); assert.equal(await page.locator('[data-edit-menu]').count(), 0, 'pas de menu entre les deux');
    await page.click('#adminbar [data-act=editMenu]'); await page.waitForFunction(() => !document.getElementById('eltbar'));
    assert.equal(await page.locator('#adminbar [data-act=editMenu]').getAttribute('aria-pressed'), 'false');
  });
  await step('toucher un élément : un cercle d’outils apparaît, dans l’écran, avec « Qui y a accès » et « Cacher »', async () => {
    await page.click('#adminbar [data-act=editMenu]'); await page.locator('[data-block="home.create"]').locator('[data-act=newChoose]').click(); await page.waitForSelector('#radial');
    const r = await page.evaluate(() => [...document.querySelectorAll('#radial button')].map((b) => { const x = b.getBoundingClientRect(); return { id: b.dataset.id || 'x', ok: x.left >= 0 && x.right <= innerWidth && x.top >= 0 && x.bottom <= innerHeight, w: x.width }; }));
    assert.ok(r.length >= 4, 'au moins quatre outils'); assert.ok(r.every((b) => b.ok && b.w >= 36), `tout tient dans l’écran, assez grand : ${JSON.stringify(r)}`);
    for (const id of ['acces', 'cacher', 'ajouter', 'plus']) assert.equal(await page.locator(`#radial [data-id=${id}]`).count(), 1, id);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 360), 'pas de débordement');
  });
  await step('« Cacher » demande, puis le membre ne le voit plus ; l’administrateur le voit encore ; rien n’est effacé', async () => {
    await page.click('#radial [data-id=cacher]'); await page.click('#dialog [data-dlg="1"]');
    await page.waitForFunction(async () => Object.keys((await import('/views-adds.js')).adds().see).length > 0);
    await mem.evaluate(async () => { location.hash = '#/home/dash'; await (await import('/content.js')).loadGlobal(); (await import('/state.js')).render(); }); await mem.waitForSelector('[data-block^="home."]');
    assert.equal(await mem.locator('[data-block="home.create"] [data-act=newChoose]:visible').count(), 0, 'le bouton est caché pour le membre'); assert.equal(await page.locator('[data-block="home.create"] [data-act=newChoose]').count(), 1, 'toujours là pour l’administrateur');
  });
  await step('« Tout le reste » ouvre la fiche complète ; fermer le cercle ne change rien', async () => {
    await page.locator('[data-block="home.create"]').locator('[data-act=newChoose]').click(); await page.waitForSelector('#radial'); await page.click('#radial [data-id=plus]'); await page.waitForSelector('[data-elt-sheet]'); assert.equal(await page.locator('#radial').count(), 0);
    await page.click('#sheet [data-act=closeSheet]:visible >> nth=-1'); await page.locator('[data-block="home.create"]').locator('[data-act=newChoose]').click(); await page.waitForSelector('#radial'); await page.click('#radial [data-act=radialOff]'); assert.equal(await page.locator('#radial').count(), 0);
  });
  assert.deepEqual([...page.errors, ...mem.errors], []); console.log(`${count} étapes OK`);
} finally { await browser.close(); await srv.close?.(); }
process.exit(0);
