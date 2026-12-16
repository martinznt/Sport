// Outil de l'étape V1 (lecture seule) : ouvre l'application locale à 360 × 800, visite chaque page connue puis suit
// les boutons de navigation, et écrit ce qu'il voit dans un fichier JSON. Ne modifie aucun fichier du site.
// Usage (depuis la racine du dépôt) : node docs/verification/outils/crawl-ecrans.mjs <sortie.json> [admin]
import fs from 'node:fs';
import { chromium } from 'playwright';
import { startServer } from '../../../tests/server.mjs';
const [out, mode] = [process.argv[2] || '/tmp/crawl.json', process.argv[3] || 'user'];
const srv = await startServer();
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 360, height: 800 }, timezoneId: 'Europe/Paris' });
const p = await ctx.newPage();
const errs = []; p.on('pageerror', (e) => errs.push(e.message));
await p.goto(srv.base);
await p.click('[data-act=authPick][data-id=register]');
await p.fill('input[name=username]', 'InventaireV1'); await p.fill('input[name=password]', 'motdepasse1');
await p.click('button[type=submit]'); await p.waitForSelector('nav.tabs');
await p.evaluate(async () => { const m = await import('/state.js'); m.putItem('config', 'main', { tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] }); });
const skip = await p.$('[data-act=setupSkip]'); if (skip) await skip.click();
if (mode === 'admin') {
  const r = await p.evaluate(async () => (await fetch('/api/admin/activate', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ password: 'secret-admin-de-test' }) })).status);
  console.log('activation admin', r); await p.reload(); await p.waitForSelector('nav.tabs');
}
const NAV = new Set(JSON.parse(fs.readFileSync('/tmp/inv/navacts.json', 'utf8')));
const seeds = JSON.parse(fs.readFileSync('/tmp/inv/seeds.json', 'utf8'));
const seen = new Map(), queue = [...seeds];
async function snap() {
  await p.evaluate(() => document.querySelectorAll('#main details').forEach((d) => { d.open = true; })); await p.waitForTimeout(120); // on déplie tout pour tout compter
  return p.evaluate(() => {
    const t = (e) => (e.getAttribute('aria-label') || e.innerText || e.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 90);
    const main = document.querySelector('#main') || document.body;
    const vis = (e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== 'hidden'; };
    return {
      titres: [...main.querySelectorAll('h1,h2,h3')].map(t).filter(Boolean).slice(0, 40),
      aide: [...main.querySelectorAll('.pagehelp')].map(t).slice(0, 3),
      boutons: [...document.querySelectorAll('button,[role=button],summary,a[href]')].filter(vis).map((e) => ({ act: e.dataset.act || '', id: e.dataset.id || '', to: e.dataset.to || '', href: e.getAttribute('href') || '', txt: t(e), zone: e.closest('nav.tabs') ? 'barre' : e.closest('header') ? 'entete' : e.closest('.sheet,dialog,[role=dialog]') ? 'fenetre' : 'page', dansDetails: !!e.closest('details:not([open])') })).slice(0, 400),
      champs: [...main.querySelectorAll('input,select,textarea')].filter(vis).map((e) => ({ type: e.type || e.tagName.toLowerCase(), name: e.name || e.dataset.input || '', lab: (e.closest('label')?.innerText || e.getAttribute('aria-label') || e.placeholder || '').replace(/\s+/g, ' ').trim().slice(0, 70) })).slice(0, 120),
      details: [...main.querySelectorAll('details')].map((d) => t(d.querySelector('summary') || d)).slice(0, 60),
      largeur: document.documentElement.scrollWidth,
    };
  });
}
let n = 0;
while (queue.length && n < 400) {
  const r = queue.shift(); if (seen.has(r)) continue;
  await p.evaluate((h) => { location.hash = h; }, r); await p.waitForTimeout(250);
  const real = await p.evaluate(() => location.hash);
  if (seen.has(real) && real !== r) { seen.set(r, { alias: real }); continue; }
  const s = await snap(); seen.set(r, { final: real, ...s }); n++;
  for (const b of s.boutons) if (NAV.has(b.act) && b.id) {
    const h = await p.evaluate(({ act, id }) => { const e = document.querySelector(`[data-act="${act}"][data-id="${id}"]`); if (!e) return null; const old = location.hash; e.click(); const nh = location.hash; return nh !== old ? nh : null; }, { act: b.act, id: b.id });
    await p.waitForTimeout(150);
    if (h && !seen.has(h) && !queue.includes(h)) queue.push(h);
    await p.evaluate((x) => { location.hash = x; }, r); await p.waitForTimeout(100);
  }
}
fs.writeFileSync(out, JSON.stringify({ mode, pages: Object.fromEntries(seen), erreursPage: errs }, null, 1));
console.log('pages', seen.size, 'erreurs JS', errs.length);
await browser.close(); srv.server.close(); process.exit(0);
