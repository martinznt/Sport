// V8 : visite du site à 360 × 800 (relançable, sans donnée réelle : base de test en mémoire, faux comptes).
// Usage : node visite.mjs <dossier-du-depot> <sortie.json> [--axe] [--shots <dossier>]
// Pour chaque page de pages-v1.txt (+ les pages découvertes en route) et deux comptes (membre, admin) :
// adresse finale (redirections), titre h1, nombre de boutons visibles, bouton Assistant présent, débordement
// horizontal, erreurs JavaScript. Avec --axe : contraste (color-contrast) et taille des cibles (target-size),
// thèmes clair et sombre, compte membre. Avec --shots : captures (thème sombre et clair) des pages listées dans SHOTS.
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL, fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const [root, outFile, ...rest] = process.argv.slice(2);
const AXE_ON = rest.includes('--axe'); const shotsDir = rest.includes('--shots') ? rest[rest.indexOf('--shots') + 1] : null;
const here = path.dirname(fileURLToPath(import.meta.url));
const { makeEnv, startServer } = await import(pathToFileURL(path.join(root, 'tests/server.mjs')));
const { Client } = await import(pathToFileURL(path.join(root, 'tests/helpers.mjs')));
const AXE = fs.readFileSync(path.join(here, '../../../node_modules/axe-core/axe.min.js'), 'utf8');
const PAGES = fs.readFileSync(path.join(here, 'pages-v1.txt'), 'utf8').split('\n').filter(Boolean);
const SHOTS = ['#/home', '#/progress', '#/progress/records', '#/library/catalog', '#/library/moments', '#/profile', '#/profile/activities', '#/profile/body', '#/settings', '#/settings/help', '#/settings/data', '#/settings/display'];

const env = makeEnv({ EDIT_PASSWORD: 'secret-admin-de-test' });
const member = new Client(env), admin = new Client(env);
await member.register('VisiteV8'); await admin.register('ChefV8');
if ((await admin.post('/api/admin/activate', { password: 'secret-admin-de-test' })).status !== 200) throw new Error('admin non activé');
const srv = await startServer(env);
const browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});

async function open(name, mode) {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: 'block', bypassCSP: true });
  await ctx.addInitScript((m) => { localStorage.setItem('sea:appearance', JSON.stringify({ mode: m })); }, mode);
  const page = await ctx.newPage(), errors = []; page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(srv.base); await page.click('[data-act=authPick][data-id=login]');
  await page.fill('[name=username]', name); await page.fill('[name=password]', 'motdepasse1');
  await page.click('form[data-submit=login] button[type=submit]'); await page.waitForSelector('nav.tabs');
  await page.waitForFunction(async () => { const { S } = await import('/state.js'); return S.loaded; });
  await page.evaluate(async () => { const { S, putItem } = await import('/state.js'); putItem('config', 'main', { setupDone: true, tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] }); S.settings.onboarded = true; });
  return { ctx, page, errors };
}
async function visit(page, h) {
  await page.evaluate(async () => { const { closeSheet } = await import('/ui.js'); closeSheet?.(); });
  await page.evaluate((x) => { location.hash = x; }, h);
  await page.waitForTimeout(350);
  await page.evaluate(() => document.querySelectorAll('main details').forEach((d) => { d.open = true; }));
  await page.waitForTimeout(50);
  return page.evaluate(() => {
    const vis = (e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== 'hidden'; };
    const links = new Set();
    const SUB = { homeSub: 'home', libSub: 'library', profSub: 'profile', progSub: 'progress', setSub: 'settings', tab: '' };
    document.querySelectorAll('[href^="#/"], [data-to], [data-act]').forEach((e) => {
      const a = e.dataset.act; let v = null;
      if (e.getAttribute('href')?.startsWith('#/')) v = e.getAttribute('href');
      else if (e.dataset.to && (!a || a === 'goPath' || a === 'goSpot')) v = '#/' + e.dataset.to;
      else if (a in SUB && e.dataset.id) v = SUB[a] ? `#/${SUB[a]}/${e.dataset.id}` : `#/${e.dataset.id}`;
      if (v && /^#\/[a-z]+(\/[A-Za-z0-9_-]+)?$/.test(v)) links.add(v);
    });
    return {
      final: location.hash, h1: (document.querySelector('main h1, main h2')?.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 80),
      buttons: [...document.querySelectorAll('main button, main a, main summary')].filter(vis).length,
      labels: [...document.querySelectorAll('main button, main a')].filter(vis).map((b) => (b.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 60)).filter(Boolean),
      assistant: !!document.querySelector('header [data-act=coachOpen], .asst-top[data-act=coachOpen]'),
      overflow: document.documentElement.scrollWidth > window.innerWidth + 1, links: [...links],
    };
  });
}
const axeRun = async (page, rules) => { await page.evaluate(AXE); return page.evaluate(async (r) => (await axe.run('body', { runOnly: r })).violations.flatMap((v) => v.nodes.map((n) => `${v.id} ${n.target[0]} : ${(n.any[0]?.message || '').slice(0, 100)}`)), rules); };

const out = { root, date: new Date().toISOString(), accounts: {} , axe: {} };
try {
  for (const [label, name] of [['membre', 'VisiteV8'], ['admin', 'ChefV8']]) {
    const { ctx, page, errors } = await open(name, 'dark'); const seen = {}; const queue = [...PAGES];
    while (queue.length) {
      const h = queue.shift(); if (seen[h]) continue;
      const before = errors.length; const r = await visit(page, h); r.errors = errors.slice(before); seen[h] = r;
      for (const l of r.links) if (!seen[l] && !queue.includes(l) && !PAGES.includes(l)) { queue.push(l); }
    }
    out.accounts[label] = seen; await ctx.close();
  }
  if (AXE_ON) for (const mode of ['light', 'dark']) {
    const { ctx, page } = await open('VisiteV8', mode); const res = {};
    for (const h of Object.keys(out.accounts.membre)) { await visit(page, h); res[h] = await axeRun(page, ['color-contrast', 'target-size']); }
    out.axe[mode] = res; await ctx.close();
  }
  if (shotsDir) { fs.mkdirSync(shotsDir, { recursive: true });
    for (const mode of ['dark', 'light']) { const { ctx, page } = await open('VisiteV8', mode);
      for (const h of SHOTS) { await visit(page, h); await page.screenshot({ path: path.join(shotsDir, `${mode}-${h.slice(2).replace(/\//g, '_')}.png`) }); }
      await ctx.close(); } }
} finally { await browser.close(); srv.server.close(); }
fs.writeFileSync(outFile, JSON.stringify(out, null, 1));
console.log('pages membre', Object.keys(out.accounts.membre || {}).length, 'admin', Object.keys(out.accounts.admin || {}).length);
