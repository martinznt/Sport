// Étape V4/V5 (lecture seule) : rouvre chaque fenêtre trouvée en V1 (donnees/ouvertures.json, compte administrateur),
// thème clair puis sombre choisis dans Affichage, à 360 × 800. Pour chaque fenêtre : axe-core (WCAG 2.2 A/AA) limité
// à la fenêtre, débordement, cibles < 24 px, capture, et présence de l'avertissement médical (SPT-044).
// Usage : node docs/verification/outils/controle-fenetres.mjs <sortie.json> <dossier-captures>
import fs from 'node:fs';
import { chromium } from 'playwright';
import { startServer } from '../../../tests/server.mjs';
const [out, capDir] = [process.argv[2] || '/tmp/fenetres.json', process.argv[3] || '/tmp/captures-fenetres'];
fs.mkdirSync(capDir, { recursive: true });
const all = JSON.parse(fs.readFileSync(new URL('./donnees/ouvertures.json', import.meta.url), 'utf8')).ouvertures.filter((x) => x.resultat === 'fenêtre');
const seen = new Set(), list = all.filter((x) => { const k = x.act + '|' + x.id + '|' + x.depuis; if (seen.has(k)) return false; seen.add(k); return true; });
const axeSrc = fs.readFileSync('node_modules/axe-core/axe.min.js', 'utf8');
const AVERT = /avis médical|professionnel de santé|médecin|kiné/i;
const CONSEIL = /douleur|blessure|récupér|sommeil|manger|repas|protéine|glucide|hydrat|fatigue|surentra|régime/gi;
const srv = await startServer(); const browser = await chromium.launch(); const res = []; let errs = 0;
for (const scheme of ['light', 'dark']) {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 800 }, timezoneId: 'Europe/Paris', bypassCSP: true });
  const p = await ctx.newPage(); p.on('pageerror', () => { errs++; });
  await p.goto(srv.base);
  await p.click('[data-act=authPick][data-id=register]'); await p.fill('input[name=username]', 'Fenetres' + scheme); await p.fill('input[name=password]', 'motdepasse1');
  await p.click('button[type=submit]'); await p.waitForSelector('nav.tabs');
  await p.evaluate(async () => { const m = await import('/state.js'); m.putItem('config', 'main', { tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] }); });
  const skip = await p.$('[data-act=setupSkip]'); if (skip) await skip.click();
  await p.evaluate(async () => { await fetch('/api/admin/activate', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ password: 'secret-admin-de-test' }) }); });
  await p.reload(); await p.waitForSelector('nav.tabs');
  await p.evaluate((x) => { location.hash = x; }, '#/settings/display'); await p.waitForSelector('[data-act=appear][data-k=mode]');
  await p.click(`[data-act=appear][data-k=mode][data-v=${scheme}]`); await p.waitForFunction((m) => document.documentElement.dataset.mode === m, scheme);
  for (const [n, c] of list.entries()) {
    await p.evaluate(() => document.querySelector('[data-act=closeSheet]')?.click());
    await p.evaluate((h) => { location.hash = h; }, c.depuis); await p.waitForTimeout(250);
    await p.evaluate(() => document.querySelectorAll('#main details').forEach((d) => { d.open = true; })); await p.waitForTimeout(60);
    const ok = await p.evaluate(({ act, id }) => { const e = [...document.querySelectorAll(`#main [data-act="${act}"]`)].find((x) => (x.dataset.id || '') === id); if (!e) return false; e.click(); return true; }, c);
    if (!ok) { res.push({ n, theme: scheme, ...c, ouvert: false }); continue; }
    await p.waitForTimeout(300);
    if (!(await p.evaluate(() => !!document.querySelector('#sheet.open')))) { res.push({ n, theme: scheme, depuis: c.depuis, act: c.act, id: c.id, txt: c.txt, ouvert: false }); continue; }
    if (!(await p.evaluate(() => !!window.axe))) await p.addScriptTag({ content: axeSrc });
    const o = await p.evaluate(async ({ AV, CO }) => {
      const panel = document.querySelector('#sheet .panel') || document.querySelector('#sheet');
      panel.querySelectorAll('details').forEach((d) => { d.open = true; });
      const a = await window.axe.run(panel, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] } });
      const t = panel.innerText;
      const vis = (e) => { const b = e.getBoundingClientRect(); return b.width > 0 && b.height > 0; };
      const petits = [...panel.querySelectorAll('button,[role=button],a[href],input:not([type=hidden]),select,summary')].filter(vis).map((e) => { const b = e.getBoundingClientRect(); return { w: Math.round(b.width), h: Math.round(b.height), t: (e.getAttribute('aria-label') || e.innerText || e.name || '').replace(/\s+/g, ' ').trim().slice(0, 40) }; }).filter((x) => x.w < 24 || x.h < 24);
      return { titre: (panel.querySelector('h1,h2,h3')?.innerText || '').trim().slice(0, 80), viol: a.violations.map((v) => ({ id: v.id, impact: v.impact, n: v.nodes.length, ex: v.nodes[0]?.target.join(' ').slice(0, 80), msg: (v.nodes[0]?.any[0]?.message || '').slice(0, 120) })),
        deborde: panel.scrollWidth > panel.clientWidth + 1 || document.documentElement.scrollWidth > 360, petits, avertissement: new RegExp(AV, 'i').test(t), motsConseil: [...new Set((t.match(new RegExp(CO, 'gi')) || []).map((x) => x.toLowerCase()))] };
    }, { AV: AVERT.source, CO: CONSEIL.source });
    const cap = `fenetre-${String(n).padStart(3, '0')}-${c.act}-${scheme}.jpg`;
    if (scheme === 'light' || o.viol.length) await p.screenshot({ path: `${capDir}/${cap}`, type: 'jpeg', quality: 50 });
    res.push({ n, theme: scheme, depuis: c.depuis, act: c.act, id: c.id, txt: c.txt, ouvert: true, capture: cap, ...o });
  }
  await ctx.close();
}
fs.writeFileSync(out, JSON.stringify({ fenetres: list.length, res, erreursPage: errs }, null, 1));
const v = {}; for (const r of res) for (const x of r.viol || []) (v[x.id] = v[x.id] || []).push(`${r.theme} ${r.act} (${r.depuis})`);
console.log('fenêtres', list.length, 'essais', res.length, 'non rouvertes', res.filter((r) => !r.ouvert).length, 'débordements', res.filter((r) => r.deborde).length, 'erreurs JS', errs);
for (const [k, l] of Object.entries(v)) console.log(k, l.length, l.slice(0, 6).join(' ; '));
await browser.close(); srv.server.close(); process.exit(0);
