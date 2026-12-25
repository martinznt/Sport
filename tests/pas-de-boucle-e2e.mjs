// tests/pas-de-boucle-e2e.mjs — 25/12/2026 : aucune page ne se bloque quand Internet est lent ou quand le serveur répond « erreur ».
// Défaut trouvé : pendant la lecture des commentaires, le Plan du site se redessinait sans fin (page figée). Chaque page est ouverte par un vrai rechargement.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';
import { ADMIN_ROUTES, MEMBER_ROUTES } from './audit/routes.mjs';

const env = makeEnv({ EDIT_PASSWORD: 'secret-admin-de-test' }), admin = new Client(env); await admin.register('ChefBoucle');
assert.equal((await admin.post('/api/admin/activate', { password: 'secret-admin-de-test' })).status, 200);
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
const ROUTES = [...new Set([...ADMIN_ROUTES, ...MEMBER_ROUTES])], MAX = 6, wrong = [], wait = (ms) => new Promise((r) => setTimeout(r, ms));
const BASE = /\/api\/(auth\/|items|content|public)/; // connexion et données de base : le site en a besoin pour s'ouvrir

async function tour(mode, routes) {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: 'block', locale: 'fr-FR' }); let page, calls = new Map();
  const open = async () => { page = await ctx.newPage(); page.setDefaultTimeout(15000); page.on('request', (r) => { const u = new URL(r.url()); if (u.pathname.startsWith('/api/')) { const k = r.method() + ' ' + u.pathname; calls.set(k, (calls.get(k) || 0) + 1); } }); };
  await open(); await page.goto(srv.base); await page.click('[data-act=authPick][data-id=login]'); await page.fill('[name=username]', 'ChefBoucle'); await page.fill('[name=password]', 'motdepasse1'); await page.click('form[data-submit=login] [type=submit]');
  await page.waitForSelector('nav.tabs'); await page.waitForFunction(async () => (await import('/state.js')).S.loaded);
  await page.evaluate(async () => { (await import('/state.js')).putItem('config', 'main', { setupDone: true, tourDone: true }); }); await wait(500);
  await ctx.route((u) => u.pathname.startsWith('/api/') && !BASE.test(u.pathname), async (r) => {
    if (r.request().method() !== 'GET') return r.continue().catch(() => {});
    await wait(mode === 'lent' ? 350 : 5); return (mode === 'lent' ? r.continue() : r.fulfill({ status: 500, contentType: 'application/json', body: '{"error":"Panne simulée"}' })).catch(() => {});
  });
  for (const route of routes) {
    calls = new Map(); await page.goto('about:blank'); await page.goto(`${srv.base}/#/${route}`, { waitUntil: 'commit' });
    const alive = await Promise.race([page.waitForSelector('#main h1, #main h2, #main section', { state: 'attached' }).then(() => wait(700)).then(() => page.evaluate(() => true)).catch(() => false), wait(12000).then(() => false)]);
    if (!alive) { wrong.push(`${mode} ${route} : page bloquée`); page.close().catch(() => {}); await open(); continue; }
    for (const [k, n] of calls) if (n > MAX) wrong.push(`${mode} ${route} : ${k} demandé ${n} fois`);
  }
  await ctx.close();
}
/** Page redessinée 12 fois pendant une lecture lente : chaque adresse n'est demandée que par une seule lecture (elle l'était à chaque dessin). */
async function redessinee(route, adresses) {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: 'block', locale: 'fr-FR' }), page = await ctx.newPage(), n = new Map();
  await page.goto(srv.base); await page.click('[data-act=authPick][data-id=login]'); await page.fill('[name=username]', 'ChefBoucle'); await page.fill('[name=password]', 'motdepasse1'); await page.click('form[data-submit=login] [type=submit]');
  await page.waitForSelector('nav.tabs'); await page.waitForFunction(async () => { const { S } = await import('/state.js'); return S.loaded && S.sync === 'ok' && S.user?.isAdmin; });
  await ctx.route((u) => adresses.includes(u.pathname), async (r) => { const k = new URL(r.request().url()).pathname; n.set(k, (n.get(k) || 0) + 1); await wait(600); return r.continue().catch(() => {}); });
  await page.evaluate(async (x) => { const { render } = await import('/state.js'); location.hash = '#/' + x; for (let i = 0; i < 12; i++) { await new Promise((ok) => setTimeout(ok, 30)); render(); } }, route);
  await wait(1500); await ctx.close();
  for (const a of adresses) { const k = n.get(a) || 0; if (k < 1 || k > 3) wrong.push(`${route} redessinée : ${a} demandé ${k} fois`); }
}
try {
  await redessinee('settings/bugs', ['/api/admin/bugs', '/api/admin/proposals']);
  await redessinee('settings/users', ['/api/admin/users']);
  const half = Math.ceil(ROUTES.length / 2), a = ROUTES.slice(0, half), b = ROUTES.slice(half);
  await Promise.all([tour('lent', a), tour('lent', b), tour('panne', a), tour('panne', b)]);
  assert.deepEqual(wrong, []); console.log(`  ✓ ${ROUTES.length} pages ouvertes avec Internet lent, puis avec un serveur en panne : aucune ne se bloque`);
} finally { await Promise.race([browser.close(), wait(4000)]); }
process.exit(0);
