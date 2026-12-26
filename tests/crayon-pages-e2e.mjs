// tests/crayon-pages-e2e.mjs — parcourt toutes les pages du plan : toute carte doit avoir « accès » et « supprimer » au crayon (26/12). Ancien: radial-e2e — 26/12 (Martin) : ✏️ active tout de suite la modification de la page ; toucher un élément montre un cercle d'outils ;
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
const ensureEdit = async (page, r) => {
  await page.evaluate(async () => { (await import('/ui.js')).closeSheet(); });
  if (!(await page.locator('#adminbar').count())) { await page.evaluate(() => { location.hash = '#/settings/main'; }); await page.click('[data-site-admin] [data-act=siteEnter]'); await page.waitForSelector('#adminbar'); await page.evaluate((x) => { location.hash = x; }, r); await page.waitForTimeout(500); }
  if (!(await page.locator('#eltbar').count()) && (await page.locator('#adminbar [data-act=editMenu]').count())) await page.click('#adminbar [data-act=editMenu]');
};
const { BASE_PLAN } = await import('../public/site-plan.js');
const routes = [...new Set(Object.values(BASE_PLAN).flat().flatMap((r) => (r.pages || []).map((p) => p.route)).filter((x) => /^#\//.test(x || '')))];
const bad = [];
try {
  const c = await browser.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: 'block', hasTouch: true }), page = await c.newPage(); page.setDefaultTimeout(6000); const errors = []; page.on('pageerror', (e) => errors.push(String(e)));
  await login(page, 'ChefCercle');
  await page.evaluate(() => { location.hash = '#/settings/main'; }); await page.click('[data-site-admin] [data-act=siteEnter]'); await page.waitForSelector('#adminbar');
  await page.evaluate(() => { location.hash = '#/home/dash'; }); await page.waitForSelector('[data-block^="home."]'); await page.click('#adminbar [data-act=editMenu]'); await page.waitForSelector('#eltbar');
  for (const r of routes) {
    await page.evaluate((x) => { location.hash = x; }, r); await page.waitForTimeout(500);
    await ensureEdit(page, r);
    const n = await page.locator('main .card, main .setcard').count();
    for (let i = 0; i < Math.min(n, 10); i++) {
      const el = page.locator('main .card, main .setcard').nth(i);
      try {
        if (await el.evaluate((x) => x.matches('[data-site-admin], [data-edit-ui]') || !!x.querySelector('[data-site-admin], [data-edit-ui]') || !!x.closest('[data-site-admin], [data-edit-ui]'))) continue; // zone d'administration : passe outre le crayon, voulu
        const name = (await el.evaluate((x) => { x.scrollIntoView({ block: 'center' }); return (x.querySelector('h2,h3,summary,b') || x).textContent.trim().slice(0, 30); }));
        await el.click({ position: { x: 10, y: 10 }, force: true, timeout: 2000 }); await page.waitForSelector('#radial', { timeout: 1500 });
        const ids = await page.evaluate(() => [...document.querySelectorAll('#radial [data-id]')].map((b) => b.dataset.id));
        if (!ids.includes('acces') || !ids.includes('cacher')) bad.push(`${r} carte ${i + 1} « ${name} » : ${ids.join(',')}`);
        await page.evaluate(async () => { try { (await import('/editsite-adds.js')).closeRadial(); } catch { document.getElementById('radial')?.remove(); } });
        if (await page.evaluate((x) => location.hash !== x, r)) throw new Error('le clic a changé de page');
      } catch (e) { if (!globalThis.__d && r.includes('cal')) { globalThis.__d = 1; await page.screenshot({ path: '/tmp/dbg.png' }); console.log('DEBUG', i, r, JSON.stringify(await page.evaluate(() => ({ h: location.hash, elt: !!document.getElementById('eltbar'), sheet: !!document.querySelector('#sheet.open, #sheet:not([hidden])'), radial: !!document.getElementById('radial'), bodyc: document.body.className, em: document.querySelectorAll('main .card').length, top: (() => { const c = document.querySelector('main .card'); const b = c.getBoundingClientRect(); const t = document.elementFromPoint(b.left + 10, Math.min(b.top + 10, innerHeight - 5)); return t && (t.tagName + '.' + t.className + '#' + t.id); })(), mode: (document.querySelector('#eltbar') || {}).outerHTML?.slice(0, 80) })))); } bad.push(`${r} carte ${i + 1} : pas de cercle (${String(e.message).slice(0, 40)})`);
        await page.evaluate(async () => { try { (await import('/ui.js')).closeSheet(); } catch {} }); await ensureEdit(page, r); }
    }
  }
  console.log(routes.length, 'pages parcourues');
  assert.deepEqual(errors, []); assert.deepEqual(bad, [], `cartes sans accès ou sans suppression :\n${bad.join('\n')}`);
  console.log('Toute carte de toute page a accès + supprimer : OK');
} finally { await browser.close(); await srv.close?.(); }
process.exit(0);
