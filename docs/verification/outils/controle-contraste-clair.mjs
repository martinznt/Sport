// Étape V5 (lecture seule) : détail des échecs de contraste en thème clair (choisi dans Affichage), par couleurs.
// détaille les échecs de contraste en thème clair : couleur avant/fond -> nb pages, exemples
import fs from 'node:fs';
import { chromium } from 'playwright';
import { startServer } from '../../../tests/server.mjs';

const crawl = JSON.parse(fs.readFileSync('docs/verification/outils/donnees/crawl-user.json', 'utf8'));
const routes = Object.entries(crawl.pages).filter(([, v]) => !v.alias).map(([k]) => k);
const axeSrc = fs.readFileSync('node_modules/axe-core/axe.min.js', 'utf8');
const srv = await startServer(); const browser = await chromium.launch();
const p = await (await browser.newContext({ viewport: { width: 360, height: 800 }, bypassCSP: true })).newPage();
await p.goto(srv.base); await p.click('[data-act=authPick][data-id=register]'); await p.fill('input[name=username]', 'Contraste'); await p.fill('input[name=password]', 'motdepasse1'); await p.click('button[type=submit]'); await p.waitForSelector('nav.tabs');
await p.evaluate(async () => { const m = await import('/state.js'); m.putItem('config', 'main', { tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] }); });
const skip = await p.$('[data-act=setupSkip]'); if (skip) await skip.click();
await p.evaluate((x) => { location.hash = x; }, '#/settings/display'); await p.waitForSelector('[data-act=appear][data-k=mode]');
await p.click('[data-act=appear][data-k=mode][data-v=light]');
const agg = {};
for (const r of routes) {
  await p.evaluate((h) => { location.hash = h; }, r); await p.waitForTimeout(250);
  await p.evaluate(() => document.querySelectorAll('#main details').forEach((d) => { d.open = true; }));
  if (!(await p.evaluate(() => !!window.axe))) await p.addScriptTag({ content: axeSrc });
  const nodes = await p.evaluate(async () => (await window.axe.run(document, { runOnly: { type: 'rule', values: ['color-contrast'] } })).violations.flatMap((v) => v.nodes.map((n) => ({ d: n.any[0]?.data || {}, t: n.target.join(' '), txt: (document.querySelector(n.target[0])?.innerText || '').trim().slice(0, 40), cls: document.querySelector(n.target[0])?.className?.toString().slice(0, 40) }))));
  for (const n of nodes) { const k = `${n.d.fgColor} sur ${n.d.bgColor} = ${n.d.contrastRatio} (attendu ${n.d.expectedContrastRatio})`; const a = agg[k] = agg[k] || { pages: new Set(), ex: [] }; a.pages.add(r); if (a.ex.length < 4) a.ex.push(`${n.cls || n.t} « ${n.txt} »`); }
}
const outp = Object.entries(agg).map(([k, a]) => ({ couleurs: k, pages: a.pages.size, listePages: [...a.pages], exemples: a.ex })).sort((a, b) => b.pages - a.pages);
fs.writeFileSync('/tmp/contraste-clair.json', JSON.stringify(outp, null, 1));
for (const x of outp) console.log(x.pages, x.couleurs, '|', x.exemples.join(' ; '));
await browser.close(); srv.server.close(); process.exit(0);
