// Étape V5 (lecture seule) : pour chaque page connue, à 360 × 800, thème clair puis sombre : axe-core (WCAG 2.x A/AA),
// débordement horizontal, cibles tactiles < 24 px (WCAG 2.2, 2.5.8). Usage : node docs/verification/outils/controle-affichage.mjs <sortie.json> [admin]
import fs from 'node:fs';
import { chromium } from 'playwright';
import { startServer } from '../../../tests/server.mjs';
const [out, mode] = [process.argv[2] || '/tmp/affichage.json', process.argv[3] || 'user'];
const crawl = JSON.parse(fs.readFileSync(new URL(`./donnees/crawl-${mode}.json`, import.meta.url), 'utf8'));
const routes = Object.entries(crawl.pages).filter(([, v]) => !v.alias).map(([k]) => k);
const axeSrc = fs.readFileSync('node_modules/axe-core/axe.min.js', 'utf8');
const srv = await startServer(); const browser = await chromium.launch();
const res = [];
for (const scheme of ['light', 'dark']) {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 800 }, timezoneId: 'Europe/Paris', colorScheme: scheme, bypassCSP: true });
  const p = await ctx.newPage();
  await p.goto(srv.base);
  await p.click('[data-act=authPick][data-id=register]');
  await p.fill('input[name=username]', 'AffichageV5' + scheme); await p.fill('input[name=password]', 'motdepasse1');
  await p.click('button[type=submit]'); await p.waitForSelector('nav.tabs');
  await p.evaluate(async () => { const m = await import('/state.js'); m.putItem('config', 'main', { tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] }); });
  const skip = await p.$('[data-act=setupSkip]'); if (skip) await skip.click();
  // Le site est en sombre par défaut quel que soit le système (public/boot.js:5) : on choisit le thème dans Affichage.
  await p.evaluate((x) => { location.hash = x; }, '#/settings/display'); await p.waitForSelector('[data-act=appear][data-k=mode]');
  await p.click(`[data-act=appear][data-k=mode][data-v=${scheme}]`); await p.waitForFunction((m) => document.documentElement.dataset.mode === m, scheme);
  if (mode === 'admin') { await p.evaluate(async () => { await fetch('/api/admin/activate', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ password: 'secret-admin-de-test' }) }); }); await p.reload(); await p.waitForSelector('nav.tabs'); }
  await p.addScriptTag({ content: axeSrc }).catch(() => {});
  for (const r of routes) {
    await p.evaluate((h) => { location.hash = h; }, r); await p.waitForTimeout(250);
    await p.evaluate(() => document.querySelectorAll('#main details').forEach((d) => { d.open = true; })); await p.waitForTimeout(80);
    if (!(await p.evaluate(() => !!window.axe))) await p.addScriptTag({ content: axeSrc });
    const o = await p.evaluate(async () => {
      const a = await window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] } });
      const vis = (e) => { const b = e.getBoundingClientRect(); return b.width > 0 && b.height > 0 && getComputedStyle(e).visibility !== 'hidden'; };
      const petits = [...document.querySelectorAll('button,[role=button],a[href],input:not([type=hidden]),select,summary')].filter(vis).map((e) => { const b = e.getBoundingClientRect(); return { w: Math.round(b.width), h: Math.round(b.height), t: (e.getAttribute('aria-label') || e.innerText || e.name || '').replace(/\s+/g, ' ').trim().slice(0, 40), act: e.dataset.act || '' }; }).filter((x) => x.w < 24 || x.h < 24);
      return { viol: a.violations.map((v) => ({ id: v.id, impact: v.impact, n: v.nodes.length, ex: v.nodes[0] && v.nodes[0].target.join(' ').slice(0, 80) })), largeur: document.documentElement.scrollWidth, petits };
    });
    res.push({ route: r, theme: scheme, modeReel: await p.evaluate(() => document.documentElement.dataset.mode), ...o });
  }
  await ctx.close();
}
fs.writeFileSync(out, JSON.stringify(res, null, 1));
console.log('pages x thèmes', res.length);
await browser.close(); srv.server.close(); process.exit(0);
