// scripts/audit/options.mjs — essaie CHAQUE option d'Affichage de Mes séances « comme une vraie personne » :
// clic sur l'option → l'effet est bien appliqué à la page → il est gardé après rechargement → pas de débordement →
// contraste et accessibilité (axe-core) sur 3 pages, en thème clair ET sombre. Lecture seule pour le dépôt (serveur local).
// Usage : AUDIT_TAILLE=telephone AUDIT_SORTIE=dossier node scripts/audit/options.mjs  (code 1 s'il y a un défaut)
import fs from 'node:fs';
import path from 'node:path';
import { makeEnv, startServer } from '../../tests/server.mjs';
import { Client } from '../../tests/helpers.mjs';
import { lancer, optionsContexte, lireAxe, examiner } from './noyau.mjs';

const moteur = process.env.AUDIT_MOTEUR || 'chromium', taille = process.env.AUDIT_TAILLE || 'telephone';
const sortie = process.env.AUDIT_SORTIE || 'test-results/options';
const CONFIG = { setupDone: true, tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid', 'physique', 'climbPerWeek'] };
fs.mkdirSync(path.join(sortie, 'captures'), { recursive: true });
const axeSrc = lireAxe(), env = makeEnv(), srv = await startServer(env), nav = await lancer(moteur);
const c = new Client(env); await c.register('EssaiOptions', 'motdepasse1'); await c.post('/api/items', { changes: [{ c: 'config', id: 'main', u: Date.now(), d: CONFIG }] });
const SURFACES = ['settings/display', 'home/dash', 'library/seances'];
const lignes = [];
const ATTR = { mode: 'mode', palette: 'palette', shape: 'shape', radius: 'radius', size: 'size', density: 'density', motion: 'motion', vibe: 'vibe', easy: 'easy', cb: 'cb', big: 'big', contrast: 'contrast', tint: 'tint' };

async function ouvrir(theme) {
  const ctx = await nav.newContext(optionsContexte(moteur, taille, { colorScheme: theme }));
  await ctx.addCookies([{ name: 'session', value: c.jar.session, url: srv.base, httpOnly: true, sameSite: 'Lax' }]);
  await ctx.addInitScript((t) => { try { if (!localStorage.getItem('sea:appearance')) localStorage.setItem('sea:appearance', JSON.stringify({ mode: t })); } catch (e) { /* vide */ } }, theme);
  const page = await ctx.newPage();
  await page.goto(srv.base + '/#/settings/display');
  await page.waitForSelector('nav.tabs'); await page.waitForFunction(async () => { const { S } = await import('/state.js'); return S.loaded && !S.syncing; }); await page.waitForTimeout(300);
  return { ctx, page };
}
const aller = async (page, r) => { await page.evaluate((x) => { location.hash = '#/' + x; }, r); await page.waitForTimeout(350); await page.evaluate(() => document.querySelectorAll('#main details').forEach((d) => { d.open = true; })).catch(() => {}); };

for (const theme of ['light', 'dark']) {
  const { ctx, page } = await ouvrir(theme);
  await aller(page, 'settings/display');
  const options = await page.evaluate(() => [...document.querySelectorAll('[data-act=appear]')].map((e) => ({ k: e.dataset.k, v: e.dataset.v, nom: (e.getAttribute('aria-label') || e.textContent || '').trim().slice(0, 30) })));
  console.log(theme, options.length, 'options trouvées');
  const base = await page.evaluate(() => JSON.parse(localStorage.getItem('sea:appearance') || '{}'));
  for (const o of options) {
    const defauts = [];
    await aller(page, 'settings/display');
    const sel = `[data-act=appear][data-k="${o.k}"][data-v="${o.v}"]`;
    if (!(await page.$(sel))) { defauts.push({ type: 'option-disparue', detail: 'le bouton n’est plus là après un autre choix' }); lignes.push({ page: `${o.k}=${o.v}`, taille, theme, role: 'utilisateur', moteur, defauts }); continue; }
    await page.click(sel); await page.waitForTimeout(300);
    const eff = await page.evaluate(([k, v]) => ({ stocke: (JSON.parse(localStorage.getItem('sea:appearance') || '{}'))[k], attr: document.documentElement.dataset[k], sombre: document.documentElement.dataset.mode }), [o.k, o.v]);
    if (eff.stocke !== o.v) defauts.push({ type: 'choix-non-garde', detail: `après le clic, ${o.k} vaut « ${eff.stocke} » au lieu de « ${o.v} »` });
    if (ATTR[o.k] && eff.attr !== undefined && o.k !== 'mode' && eff.attr !== o.v) defauts.push({ type: 'effet-absent', detail: `data-${o.k} vaut « ${eff.attr} » au lieu de « ${o.v} »` });
    for (const r of SURFACES) { await aller(page, r); for (const d of await examiner(page, axeSrc)) if (!/toast/.test(d.detail)) defauts.push({ ...d, detail: `[${r}] ${d.detail}` }); }
    await page.reload(); await page.waitForSelector('nav.tabs'); await page.waitForTimeout(500);
    const apres = await page.evaluate((k) => (JSON.parse(localStorage.getItem('sea:appearance') || '{}'))[k], o.k);
    if (apres !== o.v) defauts.push({ type: 'perdu-apres-rechargement', detail: `${o.k} vaut « ${apres} » après rechargement` });
    lignes.push({ page: `${o.k}=${o.v} (${o.nom})`, taille, theme, role: 'utilisateur', moteur, defauts });
    if (defauts.length) await page.screenshot({ path: path.join(sortie, 'captures', `option-${o.k}-${o.v}-${taille}-${theme}.png`) }).catch(() => {});
    // On remet l'état de départ pour que chaque option soit jugée seule.
    await page.evaluate((b) => { localStorage.setItem('sea:appearance', JSON.stringify(b)); window.__sea.apply(b); }, base);
  }
  await ctx.close();
}
await nav.close(); srv.server.closeAllConnections?.(); srv.server.close();
const resume = ['# Options d’affichage — Mes séances', '', `Taille : ${taille} ; options essayées : ${lignes.length / 2} × 2 thèmes`, ''];
for (const l of lignes.filter((x) => x.defauts.length)) resume.push(`- **${l.page}** (${l.theme}) : ` + l.defauts.map((d) => `${d.type} — ${d.detail}`).join(' / ').slice(0, 500));
if (resume.length === 4) resume.push('Aucun défaut.');
fs.writeFileSync(path.join(sortie, 'options.md'), resume.join('\n') + '\n'); fs.writeFileSync(path.join(sortie, 'options.json'), JSON.stringify(lignes, null, 1));
console.log(resume.join('\n'));
process.exit(lignes.some((l) => l.defauts.length) ? 1 : 0);
