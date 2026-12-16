// Étape V5 (lecture seule) : chaque réglage de Paramètres › Affichage, à 360 × 800. Pour chaque bouton : on clique,
// puis on mesure le RENDU (couleurs, taille du texte, hauteur des boutons) sur la page Accueil et la page Affichage,
// on prend une capture et on lance axe-core (contraste). Un réglage qui ne change rien au rendu est signalé.
// Usage : node docs/verification/outils/controle-reglages-affichage.mjs <sortie.json> <dossier-captures>
import fs from 'node:fs';
import { chromium } from 'playwright';
import { startServer } from '../../../tests/server.mjs';
const [out, capDir] = [process.argv[2] || '/tmp/reglages.json', process.argv[3] || '/tmp/captures-reglages'];
fs.mkdirSync(capDir, { recursive: true });
const axeSrc = fs.readFileSync('node_modules/axe-core/axe.min.js', 'utf8');
const srv = await startServer(); const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 360, height: 800 }, timezoneId: 'Europe/Paris', bypassCSP: true });
const p = await ctx.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(e.message));
await p.goto(srv.base);
await p.click('[data-act=authPick][data-id=register]'); await p.fill('input[name=username]', 'ReglagesV5'); await p.fill('input[name=password]', 'motdepasse1');
await p.click('button[type=submit]'); await p.waitForSelector('nav.tabs');
await p.evaluate(async () => { const m = await import('/state.js'); m.putItem('config', 'main', { tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] }); });
const skip = await p.$('[data-act=setupSkip]'); if (skip) await skip.click();
const go = async (h) => { await p.evaluate((x) => { location.hash = x; }, h); await p.waitForTimeout(350); };
const mesure = () => p.evaluate(() => {
  const cs = (sel, prop) => { const e = document.querySelector(sel); return e ? getComputedStyle(e)[prop] : null; };
  const btn = document.querySelector('#main button, #main .btn');
  return { fond: cs('body', 'backgroundColor'), texte: cs('body', 'color'), police: cs('body', 'fontSize'), famille: cs('body', 'fontFamily').slice(0, 40), interligne: cs('body', 'lineHeight'),
    bouton: btn ? Math.round(btn.getBoundingClientRect().height) : null, accent: getComputedStyle(document.documentElement).getPropertyValue('--acc') || getComputedStyle(document.documentElement).getPropertyValue('--accent'),
    carte: cs('.card', 'backgroundColor'), bord: cs('.card', 'borderColor'), anim: cs('.card', 'transitionDuration'), attrs: Object.fromEntries([...document.documentElement.attributes].map((a) => [a.name, a.value])) };
});
const axeContraste = async () => { if (!(await p.evaluate(() => !!window.axe))) await p.addScriptTag({ content: axeSrc }); return p.evaluate(async () => (await window.axe.run(document, { runOnly: { type: 'rule', values: ['color-contrast'] } })).violations.flatMap((v) => v.nodes.map((n) => ({ cible: n.target.join(' ').slice(0, 70), msg: (n.any[0]?.message || '').slice(0, 140) })))); };
await go('#/settings/display');
await p.evaluate(() => document.querySelectorAll('#main details').forEach((d) => { d.open = true; }));
const boutons = await p.evaluate(() => [...document.querySelectorAll('#main [data-act=appear],#main [data-act=appearColor],#main [data-act=a11ySize],#main [data-act=a11ySet]')].map((e, i) => ({ i, act: e.dataset.act, k: e.dataset.k || '', v: e.dataset.v || '', txt: e.innerText.replace(/\s+/g, ' ').trim().slice(0, 40) })));
await go('#/home'); const base = { accueil: await mesure() }; await go('#/settings/display'); base.reglages = await mesure();
const res = [];
for (const b of boutons) {
  await go('#/settings/display'); await p.evaluate(() => document.querySelectorAll('#main details').forEach((d) => { d.open = true; }));
  const avant = await mesure();
  const sel = `#main [data-act="${b.act}"]${b.k ? `[data-k="${b.k}"]` : ''}${b.v !== '' ? `[data-v="${b.v}"]` : ''}`;
  const el = (await p.$$(sel)).find(Boolean); if (!el) { res.push({ ...b, erreur: 'introuvable' }); continue; }
  await el.click(); await p.waitForTimeout(400);
  const apresReglages = await mesure();
  await go('#/home'); const apresAccueil = await mesure();
  const nom = `reglage-${String(b.i).padStart(2, '0')}-${b.act}-${(b.k || '')}-${(b.v || b.txt).replace(/[^a-z0-9]+/gi, '_').slice(0, 20)}.jpg`;
  await p.screenshot({ path: `${capDir}/${nom}`, type: 'jpeg', quality: 55 });
  const contraste = await axeContraste();
  const diff = Object.keys(avant).filter((k) => JSON.stringify(avant[k]) !== JSON.stringify(apresReglages[k]));
  res.push({ ...b, capture: nom, change: diff, avant, apresReglages, apresAccueil, contrasteAccueil: contraste });
}
fs.writeFileSync(out, JSON.stringify({ base, res, erreursPage: errs }, null, 1));
for (const r of res) console.log(String(r.i).padStart(2), r.act, r.k, r.v || r.txt, '| change :', (r.change || []).join(',') || 'RIEN', '| contraste accueil :', (r.contrasteAccueil || []).length);
console.log('erreurs JS', errs.length);
await browser.close(); srv.server.close(); process.exit(0);
