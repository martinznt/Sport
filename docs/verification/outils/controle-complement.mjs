// Étape V5 (lecture seule) : complément pour les écrans trouvés en V1 en ouvrant un bouton (pas dans la visite de base) :
// #/library/exercises, #/library/gym, #/profile/home, #/home/dash, l'état « Personnaliser l'Accueil » (layEdit) ;
// et les fenêtres timerOpen et adaptOpen. Thème clair puis sombre, compte administrateur, axe-core, 360 × 800.
// Usage : node docs/verification/outils/controle-complement.mjs <sortie.json> <dossier-captures>
import fs from 'node:fs';
import { chromium } from 'playwright';
import { startServer } from '../../../tests/server.mjs';
const [out, capDir] = [process.argv[2] || '/tmp/complement.json', process.argv[3] || 'docs/verification/captures'];
const axeSrc = fs.readFileSync('node_modules/axe-core/axe.min.js', 'utf8');
const srv = await startServer(), browser = await chromium.launch(); const res = []; let errs = 0;
const axe = async (p, sel) => { if (!(await p.evaluate(() => !!window.axe))) await p.addScriptTag({ content: axeSrc }); return p.evaluate(async (s) => { const a = await window.axe.run(document.querySelector(s), { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] } }); return { viol: a.violations.map((v) => ({ id: v.id, n: v.nodes.length, msg: (v.nodes[0]?.any[0]?.message || '').slice(0, 110) })), largeur: document.documentElement.scrollWidth }; }, sel); };
for (const [scheme, nom] of [['light', 'clair'], ['dark', 'sombre']]) {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 800 }, timezoneId: 'Europe/Paris', bypassCSP: true }), p = await ctx.newPage(); p.on('pageerror', () => { errs++; });
  await p.goto(srv.base); await p.click('[data-act=authPick][data-id=register]'); await p.fill('input[name=username]', 'Compl' + nom); await p.fill('input[name=password]', 'motdepasse1'); await p.click('button[type=submit]'); await p.waitForSelector('nav.tabs');
  await p.evaluate(async () => { const m = await import('/state.js'); m.putItem('config', 'main', { tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] }); });
  const sk = await p.$('[data-act=setupSkip]'); if (sk) await sk.click();
  await p.evaluate(async () => { await fetch('/api/admin/activate', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ password: 'secret-admin-de-test' }) }); }); await p.reload(); await p.waitForSelector('nav.tabs');
  await p.evaluate((x) => { location.hash = x; }, '#/settings/display'); await p.waitForSelector('[data-act=appear][data-k=mode]');
  await p.click(`[data-act=appear][data-k=mode][data-v=${scheme}]`); await p.waitForFunction((m) => document.documentElement.dataset.mode === m, scheme);
  const go = async (h) => { await p.evaluate((x) => { document.querySelector('[data-act=closeSheet]')?.click(); location.hash = x; }, h); await p.waitForTimeout(400); };
  for (const r of ['#/library/exercises', '#/library/gym', '#/profile/home', '#/home/dash']) { await go(r); res.push({ quoi: r, theme: scheme, ...(await axe(p, 'body')) }); }
  await go('#/settings/display'); await p.evaluate(() => document.querySelectorAll('#main details').forEach((d) => { d.open = true; }));
  const lay = await p.$('[data-act=layEditAt]'); if (lay) await lay.click(); await p.waitForTimeout(700);
  const editing = await p.evaluate(() => !!document.querySelector('.editdock'));
  if (editing) { res.push({ quoi: 'Personnaliser l’Accueil (layEdit)', theme: scheme, ...(await axe(p, 'body')) }); await p.screenshot({ path: `${capDir}/personnaliser-accueil-${nom}.jpg`, type: 'jpeg', quality: 45 }); const q = await p.$('[data-act=layQuit]'); if (q) await q.click(); await p.waitForTimeout(300); }
  else res.push({ quoi: 'Personnaliser l’Accueil (layEdit)', theme: scheme, ouvert: false });
  for (const [r, act] of [['#/library', 'timerOpen'], ['#/library/seances', 'adaptOpen']]) {
    await go(r); const b = await p.$(`[data-act=${act}]`); if (!b) { res.push({ quoi: act, theme: scheme, ouvert: false, raison: 'bouton absent' }); continue; }
    await b.click(); await p.waitForTimeout(500); const open = await p.evaluate(() => !!document.querySelector('#sheet.open'));
    if (!open) { res.push({ quoi: act, theme: scheme, ouvert: false, raison: 'rien ne s’ouvre en fenêtre' }); continue; }
    res.push({ quoi: act, theme: scheme, ...(await axe(p, '#sheet')) }); await p.screenshot({ path: `${capDir}/${act}-${nom}.jpg`, type: 'jpeg', quality: 45 });
  }
  await ctx.close();
}
fs.writeFileSync(out, JSON.stringify({ res, erreursPage: errs }, null, 1));
for (const r of res) console.log(r.theme, r.quoi, r.ouvert === false ? 'NON OUVERT ' + (r.raison || '') : `largeur ${r.largeur} | ${r.viol.map((v) => `${v.id}(${v.n}) ${v.msg.slice(0, 60)}`).join(' ; ') || 'aucun défaut'}`);
console.log('erreurs JS', errs);
await browser.close(); srv.server.close(); process.exit(0);
