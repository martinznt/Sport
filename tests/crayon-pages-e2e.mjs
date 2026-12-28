// tests/crayon-pages-e2e.mjs — parcourt toutes les pages du plan : toute carte doit avoir « accès » et « supprimer » au crayon (26/12). 360 px.
// Une carte où le cercle ne s'ouvre pas compte comme un échec.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';

const env = makeEnv({ EDIT_PASSWORD: 'secret-admin-de-test' });
const admin = new Client(env); await admin.register('ChefCercle');
const member = new Client(env); await member.register('MembreCercle');
assert.equal((await admin.post('/api/admin/activate', { password: 'secret-admin-de-test' })).status, 200);
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
const login = async (page, user) => {
  await page.goto(srv.base); await page.click('[data-act=authPick][data-id=login]'); await page.fill('[name=username]', user); await page.fill('[name=password]', 'motdepasse1'); await page.click('form [type=submit], form .btn.pri');
  await page.waitForSelector('nav.tabs'); await page.waitForFunction(async () => (await import('/state.js')).S.loaded);
  await page.evaluate(async () => { const { S, putItem } = await import('/state.js'); putItem('config', 'main', { setupDone: true, tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'level', 'equip', 'name', 'weight', 'height', 'age', 'sex', 'avoid'], goals: ['muscle'] }); S.settings.onboarded = true; (await import('/ui.js')).closeSheet(); });
};
const ensureEdit = async (page, r) => {
  await page.evaluate(async () => { (await import('/ui.js')).closeSheet(); });
  if (!(await page.locator('#adminbar').count())) { await page.evaluate(() => { location.hash = '#/home/dash'; }); await page.waitForSelector('#penentry [data-act=editHere]'); await page.click('#penentry [data-act=editHere]'); await page.waitForSelector('#eltbar'); await page.click('#adminbar [data-act=editMenu]'); await page.waitForSelector('#adminbar'); await page.evaluate((x) => { location.hash = x; }, r); await page.waitForTimeout(500); }
  if (!(await page.locator('#eltbar').count()) && (await page.locator('#adminbar [data-act=editMenu]').count())) await page.click('#adminbar [data-act=editMenu]');
};
const { BASE_PLAN } = await import('../public/site-plan.js');
const routes = [...new Set(Object.values(BASE_PLAN).flat().flatMap((r) => (r.pages || []).map((p) => p.route)).filter((x) => /^#\//.test(x || '')))];
const bad = [], boutons = [];
try {
  const c = await browser.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: 'block', hasTouch: true }), page = await c.newPage(); page.setDefaultTimeout(6000); const errors = []; page.on('pageerror', (e) => errors.push(String(e)));
  await login(page, 'ChefCercle');
  await page.evaluate(() => { location.hash = '#/home/dash'; }); await page.waitForSelector('#penentry [data-act=editHere]'); await page.click('#penentry [data-act=editHere]'); await page.waitForSelector('#eltbar'); await page.click('#adminbar [data-act=editMenu]'); await page.waitForSelector('#adminbar');
  await page.evaluate(() => { location.hash = '#/home/dash'; }); await page.waitForSelector('[data-block^="home."]'); await page.click('#adminbar [data-act=editMenu]'); await page.waitForSelector('#eltbar');
  // Une carte qui porte un nom donné par la personne est à elle : ce n'est pas une zone du site (la supprimer cacherait la carte du même nom chez les autres).
  const z = await page.evaluate(async () => {
    const { S } = await import('/state.js'), { markZones } = await import('/zones.js'), old = S.history; S.history = [...(old || []), { id: 'x', sessionName: 'Jambes du mardi soir' }];
    const box = document.createElement('div'); box.innerHTML = '<section class="card"><b>Jambes du mardi soir</b></section><section class="card"><b>Conseils du site</b></section>'; markZones(box); S.history = old;
    return [...box.querySelectorAll('.card')].map((n) => n.dataset.zone || '');
  });
  assert.equal(z[0], '', 'la carte de la personne n’est pas une zone du site'); assert.ok(z[1], 'une carte du site, même sans titre habituel, a son repère');
  for (const r of routes) {
    await page.evaluate((x) => { location.hash = x; }, r); await page.waitForTimeout(500);
    await ensureEdit(page, r);
    const home = await page.evaluate(() => location.hash); const n = await page.locator('main .card, main .setcard').count();
    for (let i = 0; i < Math.min(n, 10); i++) {
      const el = page.locator('main .card, main .setcard').nth(i);
      await el.evaluate((x) => { for (let d = x.parentElement?.closest('details'); d; d = d.parentElement?.closest('details')) d.open = true; }).catch(() => {}); // carte rangée dans une partie repliée : on l'ouvre (outil « Ouvrir ou replier », essayé plus bas)
      try {
        if (await el.evaluate((x) => x.matches('[data-site-admin], [data-edit-ui]') || !!x.querySelector('[data-site-admin], [data-edit-ui]') || !!x.closest('[data-site-admin], [data-edit-ui]'))) continue; // zone d'administration : passe outre le crayon, voulu
        const name = (await el.evaluate((x) => { window.scrollBy({ top: x.getBoundingClientRect().top - 160, behavior: 'instant' }); return (x.querySelector('h2,h3,summary,b') || x).textContent.trim().slice(0, 30); }));
        const pt = await el.evaluate((x) => { const b = x.getBoundingClientRect(); for (let dy = 6; dy < Math.min(b.height, innerHeight - b.top - 70); dy += 9) for (let dx = 6; dx < b.width; dx += 9) { const px = b.left + dx, py = b.top + dy; if (py < 70 || py > innerHeight - 70) continue; const t = document.elementFromPoint(px, py); if (t && x.contains(t) && !t.closest('[data-act], a, button, input, select, textarea')) return [px, py]; } return null; });
        if (!pt) { // carte faite seulement de boutons : toucher un bouton propose aussi de supprimer toute la carte
          const at = await el.evaluate((x) => { const l = [x, ...x.querySelectorAll('[data-act]')].filter((b) => b.dataset.act && b.getBoundingClientRect().height > 0); for (const b of l) { const q = b.getBoundingClientRect(), px = q.left + q.width / 2, py = q.top + q.height / 2; if (py > 70 && py < innerHeight - 70 && b.contains(document.elementFromPoint(px, py))) return [px, py]; } return null; });
          if (!at) { bad.push(`${r} « ${name} » : rien à toucher`); continue; }
          await page.mouse.click(at[0], at[1]); await page.waitForSelector('#radial', { timeout: 1500 }); boutons.push(`${r} « ${name} »`);
          const has = await page.evaluate(() => [...document.querySelectorAll('#radial [data-id]')].map((b) => b.dataset.id)); if (!has.includes('carte') && !has.includes('rubrique') && !(await el.evaluate((x) => x.hasAttribute('data-alerte') || (!!x.dataset.act && !!document.querySelector('#radial [data-id=cacher]'))))) bad.push(`${r} « ${name} » : pas de « Supprimer toute la carte » (${has.join(',')})`);
          await page.evaluate(async () => (await import('/editsite-adds.js')).closeRadial()); continue;
        }
        await page.mouse.click(pt[0], pt[1]); await page.waitForSelector('#radial', { timeout: 1500 });
        const ids = await page.evaluate(() => [...document.querySelectorAll('#radial [data-id]')].map((b) => b.dataset.id));
        if ((!ids.includes('acces') || !ids.includes('cacher')) && !(await el.evaluate((x) => x.hasAttribute('data-alerte')))) bad.push(`${r} carte ${i + 1} « ${name} » : ${ids.join(',')}`);
        await page.evaluate(async () => { try { (await import('/editsite-adds.js')).closeRadial(); } catch { document.getElementById('radial')?.remove(); } });
        if (await page.evaluate((x) => location.hash !== x, home)) throw new Error('le clic a changé de page');
      } catch (e) { bad.push(`${r} carte ${i + 1} : ${String(e.message).split('\n')[0]}`);
        await page.evaluate(async () => { try { (await import('/ui.js')).closeSheet(); } catch {} }); await ensureEdit(page, r); }
    }
  }
  // Pendant la modification, l'outil « Ouvrir ou replier » montre ce qu'il y a dans une partie repliée.
  await page.evaluate(() => { location.hash = '#/profile/understand'; }); await page.waitForTimeout(500); await ensureEdit(page, '#/profile/understand');
  const sum = page.locator('main details:not([open]) > summary:visible').first(); await sum.evaluate((n) => { n.id = 'essai-sum'; n.scrollIntoView({ block: 'center' }); }); await sum.click({ position: { x: 20, y: 12 } }); await page.click('#radial [data-id=ouvrir]');
  assert.equal(await page.locator('#essai-sum').evaluate((n) => n.parentElement.open), true, 'la partie repliée s’ouvre pendant la modification');
  console.log(routes.length, 'pages parcourues ; cartes faites seulement de boutons (un bouton touché propose la carte entière) :', boutons.length, boutons.join(' ; '));
  assert.deepEqual(errors, []); assert.deepEqual(bad, [], `cartes sans accès ou sans suppression :\n${bad.join('\n')}`);
  console.log('Toute carte de toute page a accès + supprimer : OK');
} finally { await browser.close(); await srv.close?.(); }
process.exit(0);
