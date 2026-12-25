// scripts/audit/audit-complet.mjs — « comme une vraie personne » sur le site Mes séances, SANS Claude.
// Pour une taille d'écran et un moteur (Chromium, Firefox ou WebKit) : chaque page, 3 rôles (invité, utilisateur,
// administrateur), thèmes clair et sombre (+ contrôle du thème « système »), débordements, texte coupé, contraste et
// règles d'accessibilité (axe-core, avec bypassCSP), erreurs de la console, réponses HTTP en erreur.
// Serveur : le vrai worker.js + base simulée (tests/server.mjs). Comptes d'essai créés par ce serveur, aucun vrai mot de passe.
// Usage : AUDIT_MOTEUR=chromium AUDIT_TAILLE=telephone AUDIT_SORTIE=dossier node scripts/audit/audit-complet.mjs
import fs from 'node:fs';
import path from 'node:path';
import { makeEnv, startServer } from '../../tests/server.mjs';
import { Client } from '../../tests/helpers.mjs';
import { MEMBER_ROUTES, ADMIN_ROUTES } from '../../tests/audit/routes.mjs';
import { lancer, optionsContexte, lireAxe, surveiller, examiner, slug, ecrireRapport } from './noyau.mjs';

const moteur = process.env.AUDIT_MOTEUR || 'chromium', taille = process.env.AUDIT_TAILLE || 'telephone';
const sortie = process.env.AUDIT_SORTIE || 'test-results/audit-complet';
const captures = process.env.AUDIT_CAPTURES || 'echecs'; // all | echecs | aucune
const limite = Number(process.env.AUDIT_LIMITE || 0); // 0 = toutes les pages (essai rapide : AUDIT_LIMITE=5)
const themes = (process.env.AUDIT_THEMES || 'light,dark').split(',');
const ADMIN_PASSWORD = 'secret-admin-de-test', PASSWORD = 'motdepasse1';
const CONFIG = { setupDone: true, tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid', 'physique', 'climbPerWeek'] };
const axeSrc = lireAxe();
fs.mkdirSync(path.join(sortie, 'captures'), { recursive: true });

const env = makeEnv(), srv = await startServer(env);
async function compte(nom, admin) {
  const c = new Client(env); await c.register(nom, PASSWORD);
  await c.post('/api/items', { changes: [{ c: 'config', id: 'main', u: Date.now(), d: CONFIG }] });
  if (admin) { const r = await c.post('/api/admin/activate', { password: ADMIN_PASSWORD }); if (r.status !== 200) throw new Error('activation admin : ' + r.status); }
  return c;
}
const comptes = { utilisateur: await compte('EssaiUtilisateur', false), administrateur: await compte('EssaiAdmin', true) };
let navigateur = await lancer(moteur);
const lignes = [];

async function charge(page) {
  await page.waitForSelector('nav.tabs', { timeout: 20000 });
  await page.waitForFunction(async () => { const { S } = await import('/state.js'); return S.loaded && !S.syncing; }, null, { timeout: 20000 });
  await page.waitForTimeout(200);
}

/** Ouvre une page ; si elle n'arrive pas, dit quelles demandes étaient encore en attente (sinon l'échec n'apprend rien). */
async function ouvrir(page, adresse) {
  const attente = new Set(); page.on('request', (r) => attente.add(r.url())); for (const e of ['requestfinished', 'requestfailed']) page.on(e, (r) => attente.delete(r.url()));
  try { await page.goto(adresse); } catch (e) { console.error(`Page jamais arrivée (${moteur}, ${taille}). Demandes en attente : ${[...attente].join(' ') || 'aucune'}`); throw e; }
}
/** Une page figée ne répond plus jamais (25/12 : le Plan du site, 70 min d'attente muette). Au bout de 60 s, l'audit s'arrête et dit laquelle. */
function avecLimite(promesse, quoi, ms = 60000) { let t; return Promise.race([promesse, new Promise((_, non) => { t = setTimeout(() => non(new Error(`Page figée (${moteur}, ${taille}) : ${quoi}`)), ms); })]).finally(() => clearTimeout(t)); }
async function parcours(role, theme) {
  // Navigateur neuf à chaque parcours : dans un Firefox déjà utilisé, la première page du parcours suivant n'arrivait parfois
  // jamais (audits des 24 et 25/12), sans lien avec le site : Chrome, Safari et les autres parcours Firefox passent.
  await navigateur.close(); navigateur = await lancer(moteur);
  const ctx = await navigateur.newContext(optionsContexte(moteur, taille, { colorScheme: theme === 'dark' ? 'dark' : 'light' }));
  await ctx.addInitScript((t) => { try { if (!localStorage.getItem('sea:appearance')) localStorage.setItem('sea:appearance', JSON.stringify({ mode: t })); } catch (e) { /* vide */ } }, theme);
  const page = await ctx.newPage(), suivi = surveiller(page);
  const routes = role === 'invité' ? [''] : role === 'utilisateur' ? MEMBER_ROUTES : [...MEMBER_ROUTES, ...ADMIN_ROUTES];
  try {
    if (role !== 'invité') await ctx.addCookies([{ name: 'session', value: comptes[role === 'utilisateur' ? 'utilisateur' : 'administrateur'].jar.session, url: srv.base, httpOnly: true, sameSite: 'Lax' }]);
    await ouvrir(page, srv.base + '/');
    if (role === 'invité') await page.waitForSelector('[data-act=authPick], form[data-submit=login]', { timeout: 20000 }); else {
      await charge(page);
      if (theme === 'light' && role === 'utilisateur') { // données d'exemple : aucune page ne reste vide (comme la démo du site)
        await page.evaluate(async () => { const demo = await import('/demo.js'); demo.seedDemo(); }).catch(() => {});
        await page.evaluate(async () => { const m = await import('/state.js'); await m.syncAll(); }).catch(() => {});
      }
    }
    suivi.vider();
    let n = 0;
    for (const route of routes) {
      if (limite && ++n > limite) break;
      if (role !== 'invité') { await avecLimite(page.evaluate((r) => { location.hash = '#/' + r; }, route), `avant ${route}, ${theme}, ${role}`); await page.waitForTimeout(350); await avecLimite(page.evaluate(() => document.querySelectorAll('#main details').forEach((d) => { d.open = true; })).catch(() => {}), `${route}, ${theme}, ${role}`); }
      const nom = role === 'invité' ? 'connexion' : route;
      const defauts = await avecLimite(examiner(page, axeSrc, { zone: 'body' }), `${nom}, ${theme}, ${role}`).catch((e) => [{ type: 'examen-impossible', detail: String(e.message).slice(0, 120) }]);
      const ev = suivi.vider();
      if (/\/inexistant$/.test(route)) ev.http = ev.http.filter((x) => !/^404 GET .*\/inexistant$/.test(x)); // adresse volontairement fausse : la réponse « 404 » est la bonne
      for (const [k, v] of Object.entries(ev)) if (v.length) defauts.push({ type: 'navigateur:' + k, detail: v.slice(0, 3).join(' | ') });
      const fichier = `${slug(nom)}-${taille}-${theme}-${role}.png`;
      if (captures === 'all' || (captures === 'echecs' && defauts.length)) await page.screenshot({ path: path.join(sortie, 'captures', moteur + '-' + fichier) }).catch(() => {});
      lignes.push({ page: nom, taille, theme, role, moteur, defauts });
    }
  } finally { await avecLimite(ctx.close(), 'fermeture', 20000).catch(() => {}); }
}

for (const role of ['invité', 'utilisateur', 'administrateur']) for (const theme of themes) await parcours(role, theme);

// Thème « système » : le site doit suivre le réglage de l'appareil, en direct. Navigateur neuf, comme à chaque parcours.
await navigateur.close(); navigateur = await lancer(moteur);
for (const scheme of ['light', 'dark']) {
  const ctx = await navigateur.newContext(optionsContexte(moteur, taille, { colorScheme: scheme }));
  const page = await ctx.newPage();
  await ctx.addCookies([{ name: 'session', value: comptes.utilisateur.jar.session, url: srv.base, httpOnly: true, sameSite: 'Lax' }]);
  await ouvrir(page, srv.base + '/'); await charge(page);
  const mode = await page.evaluate(() => document.documentElement.dataset.mode);
  lignes.push({ page: 'theme-systeme', taille, theme: 'système/' + scheme, role: 'utilisateur', moteur, defauts: mode === scheme ? [] : [{ type: 'theme-systeme', detail: `l'appareil est en ${scheme} mais le site affiche ${mode}` }] });
  await ctx.close();
}

await navigateur.close(); srv.server.closeAllConnections?.(); srv.server.close();
const r = ecrireRapport(sortie, `Audit complet — Mes séances (${moteur}, ${taille})`, lignes, { moteur, taille, site: 'Sport' });
console.log(`audit-complet Sport ${moteur}/${taille} : ${r.total} pages examinées, ${r.avec} avec défaut(s)`);
process.exit(0);
