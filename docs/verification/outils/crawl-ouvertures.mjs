// Outil de l'étape V1 (lecture seule) : sur chaque page déjà visitée, touche les boutons qui OUVRENT quelque chose
// (fenêtre, page, sous-page) et note ce qui s'ouvre. Ne touche pas aux boutons qui suppriment, envoient ou enregistrent.
// Usage : node docs/verification/outils/crawl-ouvertures.mjs <crawl-admin.json> <sortie.json>
import fs from 'node:fs';
import { chromium } from 'playwright';
import { startServer } from '../../../tests/server.mjs';
const [inFile, out] = [process.argv[2], process.argv[3]];
const pages = Object.entries(JSON.parse(fs.readFileSync(inFile, 'utf8')).pages).filter(([, v]) => !v.alias).map(([k]) => k);
const OPEN = /(Open|Sub|Go|Choose|Details?|Tour|Pick|Spot)$|^(new|open|setupStart|setupAgain|quickLog|agendaPlan|advancedCreate|cpResume|tipToggle|pathGo|goPath|helpTour|layEditAt|appearMore)/;
const DENY = /(Del|Remove|Hide|Reset|Logout|Off|Delete|Save|Send|Submit|Install|Share|Clear|Wipe|Restore|Import|Export|Print|Copy|Download|Start$|Stop|Ok$)/;
const srv = await startServer();
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 360, height: 800 }, timezoneId: 'Europe/Paris' });
const p = await ctx.newPage();
await p.goto(srv.base);
await p.click('[data-act=authPick][data-id=register]');
await p.fill('input[name=username]', 'InventaireV1b'); await p.fill('input[name=password]', 'motdepasse1');
await p.click('button[type=submit]'); await p.waitForSelector('nav.tabs');
await p.evaluate(async () => { const m = await import('/state.js'); m.putItem('config', 'main', { tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] }); });
const skip = await p.$('[data-act=setupSkip]'); if (skip) await skip.click();
await p.evaluate(async () => (await fetch('/api/admin/activate', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ password: 'secret-admin-de-test' }) })).status);
await p.reload(); await p.waitForSelector('nav.tabs');
const snap = (sel) => p.evaluate((sel) => {
  const root = document.querySelector(sel) || document.body, t = (e) => (e.getAttribute('aria-label') || e.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 90);
  const vis = (e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  root.querySelectorAll('details').forEach((d) => { d.open = true; });
  return { titres: [...root.querySelectorAll('h1,h2,h3,h4')].map(t).filter(Boolean).slice(0, 30), boutons: [...root.querySelectorAll('button,summary,a[href]')].filter(vis).map((e) => ({ act: e.dataset.act || '', id: e.dataset.id || '', txt: t(e) })).slice(0, 200), champs: [...root.querySelectorAll('input,select,textarea')].filter(vis).map((e) => ({ type: e.type || e.tagName.toLowerCase(), name: e.name || e.dataset.input || '', lab: (e.closest('label')?.innerText || e.getAttribute('aria-label') || e.placeholder || '').replace(/\s+/g, ' ').trim().slice(0, 70) })).slice(0, 60) };
}, sel);
const res = [], tried = new Set(); let errs = 0; p.on('pageerror', () => { errs++; });
for (const route of pages) {
  await p.evaluate((h) => { location.hash = h; }, route); await p.waitForTimeout(250);
  await p.evaluate(() => document.querySelectorAll('#main details').forEach((d) => { d.open = true; })); await p.waitForTimeout(100);
  const cands = await p.evaluate(() => [...document.querySelectorAll('#main [data-act]')].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; }).map((e) => ({ act: e.dataset.act, id: e.dataset.id || '', txt: (e.innerText || e.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim().slice(0, 70) })));
  for (const c of cands) {
    if (!OPEN.test(c.act) || DENY.test(c.act)) continue;
    const key = c.act + '|' + c.id + '|' + route; if (tried.has(key)) continue; tried.add(key);
    const before = await p.evaluate(() => location.hash);
    const clicked = await p.evaluate(({ act, id }) => { const e = [...document.querySelectorAll(`#main [data-act="${act}"]`)].find((x) => (x.dataset.id || '') === id); if (!e) return false; e.click(); return true; }, c);
    if (!clicked) continue;
    await p.waitForTimeout(220);
    const after = await p.evaluate(() => ({ hash: location.hash, sheet: !!document.querySelector('#sheet.open'), dialog: !!document.querySelector('#dialog[open], #dialog.open') }));
    const r = { depuis: route, act: c.act, id: c.id, txt: c.txt };
    if (after.sheet) { r.resultat = 'fenêtre'; Object.assign(r, await snap('#sheet .panel')); await p.evaluate(() => document.querySelector('[data-act=closeSheet]')?.click()); await p.waitForTimeout(100); }
    else if (after.dialog) { r.resultat = 'boîte de dialogue'; await p.keyboard.press('Escape'); }
    else if (after.hash !== before) { r.resultat = 'page'; r.hash = after.hash; Object.assign(r, await snap('#main')); }
    else r.resultat = 'rien de visible';
    res.push(r);
    if (after.hash !== before || after.sheet) { await p.evaluate((h) => { document.querySelector('[data-act=closeSheet]')?.click(); location.hash = h; }, route); await p.waitForTimeout(200); await p.evaluate(() => document.querySelectorAll('#main details').forEach((d) => { d.open = true; })); }
  }
}
fs.writeFileSync(out, JSON.stringify({ ouvertures: res, erreursPage: errs }, null, 1));
console.log('essais', res.length, 'fenêtres', res.filter((r) => r.resultat === 'fenêtre').length, 'pages', res.filter((r) => r.resultat === 'page').length, 'dialogues', res.filter((r) => r.resultat.startsWith('boîte')).length, 'erreurs JS', errs);
await browser.close(); srv.server.close(); process.exit(0);
