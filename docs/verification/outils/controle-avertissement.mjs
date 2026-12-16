// Étape V4 (lecture seule) : SPT-044 « avertissement médical visible sur chaque écran de conseil ». Visite chaque page
// connue (compte normal, 360 × 800) et note : mots de conseil santé présents ? avertissement présent ?
// Usage : node docs/verification/outils/controle-avertissement.mjs <sortie.json>
import fs from 'node:fs';
import { chromium } from 'playwright';
import { startServer } from '../../../tests/server.mjs';
const out = process.argv[2] || '/tmp/avert.json';
const crawl = JSON.parse(fs.readFileSync(new URL('./donnees/crawl-user.json', import.meta.url), 'utf8'));
const routes = Object.entries(crawl.pages).filter(([, v]) => !v.alias).map(([k]) => k);
const srv = await startServer(); const browser = await chromium.launch();
const p = await (await browser.newContext({ viewport: { width: 360, height: 800 } })).newPage();
await p.goto(srv.base);
await p.click('[data-act=authPick][data-id=register]'); await p.fill('input[name=username]', 'AvertV4'); await p.fill('input[name=password]', 'motdepasse1');
await p.click('button[type=submit]'); await p.waitForSelector('nav.tabs');
await p.evaluate(async () => { const m = await import('/state.js'); m.putItem('config', 'main', { tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] }); });
const skip = await p.$('[data-act=setupSkip]'); if (skip) await skip.click();
const AVERT = /avis médical|professionnel de santé|médecin|kiné/i;
const CONSEIL = /douleur|blessure|bless|récupér|sommeil|nutrition|manger|repas|protéine|hydrat|fatigue|échauffement|étirement|charge d'entraînement|surentra/i;
const res = [];
for (const r of routes) {
  await p.evaluate((h) => { location.hash = h; }, r); await p.waitForTimeout(250);
  await p.evaluate(() => document.querySelectorAll('#main details').forEach((d) => { d.open = true; })); await p.waitForTimeout(60);
  const t = await p.evaluate(() => (document.querySelector('#main') || document.body).innerText);
  const mots = [...new Set((t.match(new RegExp(CONSEIL.source, 'gi')) || []).map((x) => x.toLowerCase()))];
  res.push({ route: r, avertissement: AVERT.test(t), motsConseil: mots, extraitAvert: (t.match(/[^\n]{0,60}(avis médical|professionnel de santé|médecin)[^\n]{0,40}/i) || [''])[0] });
}
fs.writeFileSync(out, JSON.stringify(res, null, 1));
for (const x of res) if (x.motsConseil.length >= 2 && !x.avertissement) console.log('SANS', x.route, x.motsConseil.join(','));
console.log('pages', res.length, 'avec avertissement', res.filter((x) => x.avertissement).length);
await browser.close(); srv.server.close(); process.exit(0);
