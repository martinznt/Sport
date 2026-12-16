// Étape V5 (lecture seule) : lecteur de séance (séance express Bloc), thème clair puis sombre choisis dans Affichage,
// 360 × 800 : axe-core (WCAG 2.2 A/AA) sur #player à chaque état, débordement, cibles < 24 px, capture.
// Usage : node docs/verification/outils/controle-lecteur.mjs <sortie.json> <dossier-captures>
import fs from 'node:fs';
import { chromium } from 'playwright';
import { startServer } from '../../../tests/server.mjs';
const [out, capDir] = [process.argv[2] || '/tmp/lecteur-v5.json', process.argv[3] || '/tmp/captures-lecteur'];
fs.mkdirSync(capDir, { recursive: true });
const axeSrc = fs.readFileSync('node_modules/axe-core/axe.min.js', 'utf8');
const srv = await startServer(), browser = await chromium.launch(); const res = []; let errs = 0;
for (const scheme of ['light', 'dark']) {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 800 }, timezoneId: 'Europe/Paris', bypassCSP: true }), p = await ctx.newPage(); p.on('pageerror', () => { errs++; });
  await p.goto(srv.base); await p.click('[data-act=authPick][data-id=register]');
  await p.fill('input[name=username]', 'Lecteur' + scheme); await p.fill('input[name=password]', 'motdepasse1'); await p.click('button[type=submit]'); await p.waitForSelector('nav.tabs');
  await p.evaluate(async () => { const m = await import('/state.js'); m.putItem('config', 'main', { tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] }); });
  const sk = await p.$('[data-act=setupSkip]'); if (sk) await sk.click();
  await p.evaluate((x) => { location.hash = x; }, '#/settings/display'); await p.waitForSelector('[data-act=appear][data-k=mode]');
  await p.click(`[data-act=appear][data-k=mode][data-v=${scheme}]`); await p.waitForFunction((m) => document.documentElement.dataset.mode === m, scheme);
  await p.evaluate((x) => { location.hash = x; }, '#/home'); await p.waitForTimeout(400);
  await p.click('[data-act=xpSport][data-id=climbing_boulder]'); await p.waitForTimeout(300); await p.click('[data-act=xpGo]'); await p.waitForTimeout(800);
  const seen = new Set();
  for (let i = 0; i < 12; i++) {
    const acts = await p.evaluate(() => [...document.querySelectorAll('#player [data-act]')].map((e) => e.dataset.act)); const k = acts.join(',');
    if (!seen.has(k)) { seen.add(k);
      if (!(await p.evaluate(() => !!window.axe))) await p.addScriptTag({ content: axeSrc });
      const o = await p.evaluate(async () => { const root = document.querySelector('#player'); const a = await window.axe.run(root, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] } });
        const vis = (e) => { const b = e.getBoundingClientRect(); return b.width > 0 && b.height > 0; };
        return { titre: (root.querySelector('h1,h2,h3')?.innerText || '').trim().slice(0, 60), viol: a.violations.map((v) => ({ id: v.id, n: v.nodes.length, ex: v.nodes[0]?.target.join(' ').slice(0, 70), msg: (v.nodes[0]?.any[0]?.message || '').slice(0, 120) })), largeur: document.documentElement.scrollWidth,
          petits: [...root.querySelectorAll('button,[role=button],a[href],input,select,summary')].filter(vis).map((e) => { const b = e.getBoundingClientRect(); return { w: Math.round(b.width), h: Math.round(b.height), t: (e.getAttribute('aria-label') || e.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 30) }; }).filter((x) => x.w < 24 || x.h < 24) }; });
      const cap = `lecteur-etat${seen.size}-${scheme}.jpg`; await p.screenshot({ path: `${capDir}/${cap}`, type: 'jpeg', quality: 55 });
      res.push({ theme: scheme, etat: seen.size, capture: cap, ...o });
    }
    const next = ['pGo', 'pSkipWarm', 'pWorkDone', 'pRestSkip'].find((a) => acts.includes(a)); if (!next) break; await p.click(`#player [data-act=${next}]`); await p.waitForTimeout(350);
  }
  await ctx.close();
}
fs.writeFileSync(out, JSON.stringify({ res, erreursPage: errs }, null, 1));
for (const r of res) console.log(r.theme, 'état', r.etat, r.titre, '| largeur', r.largeur, '| défauts', r.viol.map((v) => `${v.id}(${v.n}) ${v.msg.slice(0, 70)}`).join(' ; ') || 'aucun', '| petits', r.petits.length);
console.log('erreurs JS', errs);
await browser.close(); srv.server.close(); process.exit(0);
