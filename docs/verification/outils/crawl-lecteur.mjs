// Outil V1 (lecture seule) : lance une séance express dans le lecteur de séance et note les boutons de chaque étape.
// Usage : node docs/verification/outils/crawl-lecteur.mjs <sortie.json>
import fs from 'node:fs';
import { chromium } from 'playwright';
import { startServer } from '../../../tests/server.mjs';
const srv = await startServer(), browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 360, height: 800 }, timezoneId: 'Europe/Paris' }), p = await ctx.newPage();
await p.goto(srv.base); await p.click('[data-act=authPick][data-id=register]');
await p.fill('input[name=username]', 'InventaireV1c'); await p.fill('input[name=password]', 'motdepasse1'); await p.click('button[type=submit]'); await p.waitForSelector('nav.tabs');
await p.evaluate(async () => { const m = await import('/state.js'); m.putItem('config', 'main', { tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] }); });
const sk = await p.$('[data-act=setupSkip]'); if (sk) await sk.click();
const out = [];
const snap = async (label) => { const s = await p.evaluate(() => { const t = (e) => (e.getAttribute('aria-label') || e.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 80); const vis = (e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; }; return { hash: location.hash, titres: [...document.querySelectorAll('#player h1,#player h2,#player h3,#player .ex-name')].filter(vis).map(t).slice(0, 8), boutons: [...document.querySelectorAll('#player [data-act]')].filter(vis).map((e) => ({ act: e.dataset.act, id: e.dataset.id || '', txt: t(e) })).slice(0, 120) }; }); out.push({ etape: label, ...s }); return s; };
await p.click('[data-act=xpSport][data-id=climbing_boulder]'); await p.waitForTimeout(300); 
await p.click('[data-act=xpGo]'); await p.waitForTimeout(700); await snap('séance lancée (lecteur)');
const seen = new Set();
for (let i = 0; i < 12; i++) { const acts = await p.evaluate(() => [...document.querySelectorAll('#player [data-act]')].map((e) => e.dataset.act)); const k = acts.join(','); if (!seen.has(k)) { seen.add(k); await snap('état ' + (i + 1)); }
  const next = ['pGo', 'pSkipWarm', 'pWorkDone', 'pRestSkip'].find((a) => acts.includes(a)); if (!next) break; await p.click(`#player [data-act=${next}]`); await p.waitForTimeout(350); }
fs.writeFileSync(process.argv[2], JSON.stringify(out, null, 1));
console.log(out.map((o) => o.etape + ' : ' + o.boutons.length + ' boutons ; ' + o.titres.slice(0, 2).join(' / ')).join('\n'));
await browser.close(); srv.server.close(); process.exit(0);
