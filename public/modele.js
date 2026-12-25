// modele.js — « Réfléchir au site » (25/12/2026, demande de Martin) : réunir des rubriques de plusieurs pages, choisir la forme
// (groupe dans le menu, bandeau, carte, ou cacher), voir avant et après, puis « Envoyer à Claude ».
// Partagé par le serveur (contrôle de ce qui est enregistré) et par la page. Aucune dépendance, aucun secret.
// Rien ici ne change le vrai site : ce sont des projets. « Cacher » ne supprime aucune donnée : la rubrique n'est plus montrée, on peut la remettre.

export const FORMES = [
  ['menu', '🧩', 'Un groupe dans le menu', 'Une liste de rubriques sous un seul titre'],
  ['bandeau', '🎗️', 'Un bandeau en haut', 'Des boutons côte à côte, toujours visibles'],
  ['carte', '🗂️', 'Une grosse carte', 'Une carte sur la page, avec un résumé'],
  ['cacher', '🙈', 'Cacher les anciennes rubriques', 'Elles ne sont plus montrées. Rien n’est effacé : on peut les remettre'],
];
export const MODELE_LIMITS = { projets: 20, groupes: 12, items: 40, nom: 60, note: 1000 };
const FORME_KEYS = new Set(FORMES.map((f) => f[0]));
const ROUTE = /^#\/(home|library|progress|profile|settings)\/[\w-]{1,40}$/;
const ID = /^[a-z0-9]{4,16}$/;
const text = (v, n) => String(v ?? '').replace(/[\u0000-\u001f\u007f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);
const para = (v, n) => String(v ?? '').replace(/[\u0000-\u0009\u000b-\u001f\u007f<>]/g, ' ').replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim().slice(0, n);
export const newModeleId = () => Math.random().toString(36).slice(2, 10).padEnd(8, '0');

export function cleanGroupe(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const items = [...new Set((Array.isArray(raw.items) ? raw.items : []).filter((r) => typeof r === 'string' && ROUTE.test(r)))].slice(0, MODELE_LIMITS.items);
  return { id: ID.test(raw.id || '') ? raw.id : '', nom: text(raw.nom, MODELE_LIMITS.nom) || 'Nouveau groupe', forme: FORME_KEYS.has(raw.forme) ? raw.forme : 'menu', items };
}
export function cleanProjet(raw) {
  if (!raw || typeof raw !== 'object' || !ID.test(raw.id || '')) return null;
  const ids = new Set(), groupes = [];
  for (const g of Array.isArray(raw.groupes) ? raw.groupes : []) { const c = cleanGroupe(g); if (c && c.id && !ids.has(c.id) && groupes.length < MODELE_LIMITS.groupes) { ids.add(c.id); groupes.push(c); } }
  const p = { id: raw.id, nom: text(raw.nom, MODELE_LIMITS.nom) || 'Mon projet', note: para(raw.note, MODELE_LIMITS.note), etat: raw.etat === 'envoye' ? 'envoye' : 'brouillon', groupes };
  const e = raw.envoye;
  if (p.etat === 'envoye' && e && typeof e === 'object') p.envoye = { at: Number.isFinite(e.at) ? e.at : 0, url: typeof e.url === 'string' && /^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/(issues|pull)\/\d+$/.test(e.url) ? e.url : '' };
  return p;
}
export function sanitizeModele(raw) {
  const ids = new Set(), projets = [];
  for (const x of Array.isArray(raw?.projets) ? raw.projets : []) { const p = cleanProjet(x); if (p && !ids.has(p.id) && projets.length < MODELE_LIMITS.projets) { ids.add(p.id); projets.push(p); } }
  return { v: 1, projets };
}
const tabOf = (route) => route.split('/')[1];
export const TAB_NAMES = { home: 'Accueil', library: 'Séances', progress: 'Profil et progrès', profile: 'Profil et progrès', settings: 'Paramètres' };
/** Avant / après, par menu : combien de rubriques restent, et ce qui entre dans chaque groupe. `catalog` : [{ route, titre }]. */
export function impact(projet, catalog) {
  const before = {}; for (const c of catalog) before[tabOf(c.route)] = (before[tabOf(c.route)] || 0) + 1;
  const after = { ...before }, groupes = [];
  const taken = new Set();
  for (const g of projet.groupes) {
    const items = g.items.filter((r) => catalog.some((c) => c.route === r) && !taken.has(r)); items.forEach((r) => taken.add(r));
    if (g.forme !== 'cacher') groupes.push({ nom: g.nom, forme: g.forme, n: items.length });
    for (const r of items) after[tabOf(r)] = Math.max(0, (after[tabOf(r)] || 0) - 1);
  }
  return { before, after, groupes, hidden: projet.groupes.filter((g) => g.forme === 'cacher').reduce((n, g) => n + g.items.length, 0) };
}
/** Le problème qui empêche d'envoyer, en français, ou ''. */
export function envoiProblem(projet) {
  if (!projet) return 'Ce projet n’existe pas.';
  const gs = projet.groupes.filter((g) => g.items.length);
  if (!gs.length) return 'Choisis d’abord des rubriques à réunir.';
  if (!gs.some((g) => g.items.length >= 2 || g.forme === 'cacher')) return 'Réunis au moins deux rubriques dans un groupe.';
  return '';
}
/** La demande en français simple, lue par Claude. Ne contient ni secret ni donnée de compte. */
export function requestText(projet, titleOf = (r) => r) {
  const forme = Object.fromEntries(FORMES.map((f) => [f[0], f[2]]));
  const lines = [`# Demande de Martin : ${projet.nom}`, '', 'Projet fait dans « Réfléchir au site » (Sport). Rien n’a été changé sur le vrai site : c’est à coder, en essai visible de l’administrateur seul d’abord, avec les anciennes adresses qui marchent toujours et un retour en arrière possible.', ''];
  for (const g of projet.groupes) { lines.push(`## ${g.nom}`, `Forme voulue : ${forme[g.forme]}.`, ...g.items.map((r) => `- ${titleOf(r)} (${r})`), ''); }
  if (projet.note) lines.push('## Ce que Martin explique', projet.note, '');
  lines.push('« Cacher » ne supprime aucune donnée enregistrée. La mise en ligne reste décidée par Martin.');
  return lines.join('\n');
}
