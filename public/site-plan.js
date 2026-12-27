// site-plan.js — « Plan du site » (23/12/2026, demande de Martin : le même outil que dans le Livre de recettes).
// Partagé par le serveur (contrôle de ce qui est enregistré) et par la page. Aucun secret.
//
// Deux couches, jamais mélangées :
//  - BASE_PLAN : le site tel qu'il est, lu dans le code (état « Site actuel »). L'outil ne le modifie jamais.
//  - la couche de propositions (« overlay ») : ce que l'administrateur ajoute, renomme, range, annote. Enregistrée à part
//    (table system_state, clé additive « admin:plan »). Rien de ce qui est là ne change le vrai site : c'est une liste de
//    choses à faire, avec leur état.

import { adresseActuelle } from './catchup.js';

/** Les 5 états, toujours dans cet ordre. « actuel » = tel que le site est ; les autres sont des propositions. */
export const PLAN_ETATS = [
  ['actuel', 'Site actuel'],
  ['proposition', 'Proposition'],
  ['conception', 'En conception'],
  ['valide', 'Validé'],
  ['developpe', 'Développé dans le site'],
];
const ETAT_KEYS = new Set(PLAN_ETATS.map((e) => e[0]));

const fn = (id, titre) => ({ id, kind: 'fonction', titre });
const page = (id, titre, route, code, fns = [], key = '') => ({ id, kind: 'page', titre, route, code, key: key || route || '', fns: fns.map(([i, t]) => fn(i, t)) });

/* Pages du site actuel. Identifiants stables : R-xx (rubrique), P-xx (page), FN-xxx (fonctionnalité).
   Source : les rubriques de public/views-*.js (accueil, séances, progrès, profil, paramètres, administration).
   La liste des fonctionnalités n'est pas complète : elle sera enrichie page par page (chaque ajout garde son identifiant). */
const route = (tab, sub) => `#/${tab}/${sub}`;
const PROFIL = [['phases', 'Mes phases'], ['memory', 'Mémoire d’entraînement'], ['bilan', 'Mon bilan physique'], ['analyse', 'Ce que l’app sait de moi'], ['body', 'Mon corps'], ['bMeasures', 'Mes mesures'], ['bForm', 'Ma forme'], ['bChange', 'Ce que je veux changer'], ['bPrefs', 'Mes préférences'], ['bPain', 'Douleurs à ménager'], ['understand', 'Pourquoi ces conseils'], ['map', 'Mes capacités'], ['activities', 'Sports'], ['perfs', 'Mesures'], ['climbing', 'Carnet'], ['goals', 'Objectifs'], ['equipment', 'Matériel'], ['prefs', 'Préférences'], ['public', 'Partage'], ['mine', 'Mes ajouts']];
const PROGRES = [['summary', 'Résumé'], ['history', 'Historique'], ['records', 'Records'], ['timeline', 'Timeline'], ['journal', 'Journal'], ['analyses', 'Analyses'], ['lab', 'Lab'], ['bilan', 'Bilan'], ['analyse', 'Analyse'], ['map', 'Capacités'], ['understand', 'Pourquoi']];
const REGLAGES = [['account', 'Mon compte'], ['notifs', 'Notifications'], ['display', 'Affichage'], ['dTheme', 'Clair ou sombre et taille du texte'], ['dA11y', 'Accessibilité'], ['dColors', 'Couleurs et ambiance'], ['dHelp', 'Aide et unités'], ['appareil', 'Sur cet appareil ou sur mon compte'], ['corbeille', 'Corbeille'], ['impact', 'Énergie et eau'], ['horsligne', 'Avec ou sans Internet'], ['session', 'Pendant la séance'], ['dLayout', 'Organiser mes écrans'], ['data', 'Mes données'], ['sync', 'Synchronisation'], ['integrations', 'Applications connectées'], ['news', 'Nouveautés et aide'], ['updates', 'Toutes les mises à jour'], ['help', 'Aide'], ['bug', 'Signaler un bug']];
const ADMIN = [['aPeople', 'Personnes et accès'], ['aInbox', 'Signalements et demandes'], ['aEdit', 'Modifier le site'], ['aAI', 'IA du site'], ['aTech', 'Santé et journal']];

let n = 0;
const P = () => `P-${String(++n).padStart(2, '0')}`;
const list = (tab, items, code) => items.map(([k, t]) => page(P(), t, route(tab, k), code));

export const BASE_PLAN = {
  rubriques: [
    { id: 'R-01', kind: 'rubrique', titre: 'Accueil', pages: [
      page(P(), 'Accueil (tableau de bord)', '#/home/dash', 'views-home.js', [['FN-001', 'Séance du jour'], ['FN-002', 'Envies : force, endurance, souplesse…'], ['FN-003', 'Séance en moins d’une minute']]),
      page(P(), 'Agenda', '#/home/cal', 'views-agenda.js', [['FN-004', 'Séances planifiées'], ['FN-005', 'Répétitions']]),
      page(P(), 'Première configuration', '#/home/setup', 'views-setup.js'),
    ] },
    { id: 'R-02', kind: 'rubrique', titre: 'Séances', pages: [
      page(P(), 'Séances (sommaire)', '#/library/home', 'views-library.js'),
      page(P(), 'Mes séances', route('library', 'seances'), 'views-library.js', [['FN-010', 'Lancer une séance'], ['FN-011', 'Modifier, dupliquer, archiver'], ['FN-012', 'Planifier'], ['FN-013', 'Fusionner des séances']]),
      page(P(), 'Créer une séance', route('library', 'climbplan'), 'views-climbplan.js', [['FN-014', 'Choisir un sport et un objectif'], ['FN-015', 'Composer à la main']]),
      page(P(), 'Séance sur mesure', route('library', 'generate'), 'views-gen.js', [['FN-016', 'Générateur de séance']]),
      page(P(), 'Ma salle de sport', route('library', 'gym'), 'views-gym.js'),
      page(P(), 'Étirements', route('library', 'stretch'), 'views-stretch.js'),
      page(P(), 'Séances toutes prêtes', route('library', 'catalog'), 'views-catalog.js'),
      page(P(), 'Exercices', route('library', 'exercises'), 'views-library.js'),
      page(P(), 'Séances partagées', route('library', 'common'), 'views-library.js'),
      page(P(), 'Chercher une séance ou un exercice', route('library', 'search'), 'views-library.js'),
      page(P(), 'Mes phases', route('library', 'phases'), 'phaseplan.js'),
      page(P(), 'Une séance (fiche)', null, 'views-library.js', [['FN-017', 'Modifier la séance'], ['FN-018', 'Lancer la séance']], 'seance'),
      page(P(), 'Séance en cours', null, 'player.js', [['FN-019', 'Minuteurs, voix et sons pendant la séance']], 'player'),
    ] },
    { id: 'R-03', kind: 'rubrique', titre: 'Volume et progrès (dans Profil et progrès)', pages: list('progress', PROGRES, 'views-progress.js') },
    { id: 'R-04', kind: 'rubrique', titre: 'Profil et progrès', pages: list('profile', PROFIL, 'views-profile.js') },
    { id: 'R-05', kind: 'rubrique', titre: 'Paramètres', pages: [page(P(), 'Paramètres (sommaire)', '#/settings/main', 'views-settings.js'), ...list('settings', REGLAGES, 'views-settings.js')] },
    { id: 'R-06', kind: 'rubrique', titre: 'Administration', pages: [page(P(), 'Administration (sommaire)', '#/settings/admin', 'views-settings.js'), ...list('settings', ADMIN, 'views-settings.js')] },
  ],
};

// Pages du 25/12/2026, ajoutées à la fin pour que les numéros d'avant ne changent jamais.
BASE_PLAN.rubriques[0].pages.push(page(P(), 'Ma journée', '#/home/jour', 'ma-journee.js'), page(P(), 'Je mange à telle heure', '#/home/repas', 'ma-journee.js'));
BASE_PLAN.rubriques[2].pages.push(page(P(), 'Mon année en affiche', '#/progress/annee', 'ma-journee.js'));
BASE_PLAN.rubriques[4].pages.push(page(P(), 'À ma façon', '#/settings/dMien', 'ma-facon.js'));
// 27/12 : les pages « Calculs » et « Sauvegarder et importer ».
BASE_PLAN.rubriques[1].pages.push(page(P(), 'Calculs', '#/library/calculs', 'views-sports.js'));
BASE_PLAN.rubriques[4].pages.push(page(P(), 'Sauvegarder et importer', '#/settings/backup', 'views-settings.js'));

// S23 (25/12) : l'onglet Progrès est réuni à Profil. Les pages déjà présentes dans Profil ne sont montrées qu'une fois ; les numéros ne changent pas,
// et ce qui était noté sur l'ancienne ligne suit la page gardée (REMPLACE : « P-19 » → « P-41 »).
export const REMPLACE = {};
{
  const [prog, prof] = [BASE_PLAN.rubriques[2], BASE_PLAN.rubriques[3]], garde = new Map(prof.pages.map((p) => [p.route, p]));
  prog.pages = prog.pages.filter((p) => {
    p.route = adresseActuelle(p.route); p.key = p.route;
    const deja = garde.get(p.route); if (deja) { REMPLACE[p.id] = deja.id; return false; }
    garde.set(p.route, p); return true;
  });
  for (const [k, t] of Object.entries({ training: 'Volume et progrès (résumé)', journal: 'Journal', analyses: 'Tendances et diagnostics', perfs: 'Records et mesures' })) garde.get(`#/profile/${k}`).titre = t;
}
const actuel = (id) => (Object.hasOwn(REMPLACE, id) ? REMPLACE[id] : id);

/* ---------- Couche de propositions ---------- */
export const OVERLAY_LIMITS = { added: 200, title: 80, note: 600, pos: 600, titles: 300, journal: 60, copies: 5, copyLabel: 60, bytes: 150000 };
export const emptyOverlay = () => ({ v: 1, added: [], moved: {}, etat: {}, notes: {}, pos: {}, titres: {}, journal: [], copies: [] });
const ID_RE = /^N-[a-z0-9]{4,12}$/;
const KINDS = new Set(['rubrique', 'page', 'fonction']);
const text = (s, max) => String(s == null ? '' : s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').slice(0, max);
const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v);

/** Ce qui était rangé, noté ou renommé sur une ligne réunie à une autre passe sur la ligne gardée (deux notes sont mises bout à bout). */
function suivre(src) {
  const cles = (k) => { const v = isObj(src[k]) ? src[k] : {}, r = {}; for (const [id, x] of Object.entries(v)) { const n = actuel(id); if (n === id) r[n] = x; } for (const [id, x] of Object.entries(v)) { const n = actuel(id); if (n !== id) r[n] = r[n] === undefined ? x : k === 'notes' && r[n] !== x ? `${r[n]}\n${x}` : r[n]; } return r; };
  return { ...src, added: Array.isArray(src.added) ? src.added.map((a) => (isObj(a) ? { ...a, parent: actuel(a.parent) } : a)) : src.added, moved: Object.fromEntries(Object.entries(cles('moved')).map(([k, v]) => [k, actuel(v)])), etat: cles('etat'), notes: cles('notes'), pos: cles('pos'), titres: cles('titres') };
}

/** Rend une couche de propositions sûre : types, tailles et valeurs permises. Ne lève jamais d'erreur. */
export function sanitizeOverlay(o, depth = 0) {
  const src = suivre(isObj(o) ? o : {});
  const out = emptyOverlay();
  const seen = new Set();
  for (const a of Array.isArray(src.added) ? src.added : []) {
    if (!isObj(a) || out.added.length >= OVERLAY_LIMITS.added) continue;
    const id = String(a.id || '');
    if (!ID_RE.test(id) || seen.has(id) || !KINDS.has(a.kind)) continue;
    const titre = text(a.titre, OVERLAY_LIMITS.title).trim();
    if (!titre) continue;
    seen.add(id);
    out.added.push({ id, kind: a.kind, parent: text(a.parent, 12) || null, titre, note: text(a.note, OVERLAY_LIMITS.note), etat: ETAT_KEYS.has(a.etat) && a.etat !== 'actuel' ? a.etat : 'proposition' });
  }
  const idOk = (k) => /^(R|P|FN)-\d{2,3}$/.test(k) || ID_RE.test(k);
  for (const [k, v] of Object.entries(isObj(src.moved) ? src.moved : {})) if (idOk(k) && idOk(String(v))) out.moved[k] = String(v);
  for (const [k, v] of Object.entries(isObj(src.etat) ? src.etat : {})) if (idOk(k) && ETAT_KEYS.has(v)) out.etat[k] = v;
  for (const [k, v] of Object.entries(isObj(src.notes) ? src.notes : {})) { const t = text(v, OVERLAY_LIMITS.note); if (idOk(k) && t) out.notes[k] = t; }
  let tn = 0;
  for (const [k, v] of Object.entries(isObj(src.titres) ? src.titres : {})) { const t = text(v, OVERLAY_LIMITS.title).trim(); if (idOk(k) && t && tn < OVERLAY_LIMITS.titles) { out.titres[k] = t; tn += 1; } }
  for (const j of Array.isArray(src.journal) ? src.journal.slice(-OVERLAY_LIMITS.journal) : []) {
    if (!isObj(j)) continue;
    const at = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(String(j.at)) ? String(j.at).slice(0, 24) : '';
    const t = text(j.t, 140).trim();
    if (at && t) out.journal.push({ at, t });
  }
  let np = 0;
  for (const [k, v] of Object.entries(isObj(src.pos) ? src.pos : {})) {
    if (!idOk(k) || !Array.isArray(v) || v.length !== 2 || np >= OVERLAY_LIMITS.pos) continue;
    const x = Number(v[0]), y = Number(v[1]);
    if (!Number.isFinite(x) || !Number.isFinite(y)) continue;
    out.pos[k] = [Math.max(-20000, Math.min(20000, Math.round(x))), Math.max(-20000, Math.min(20000, Math.round(y)))];
    np += 1;
  }
  if (depth === 0) {
    // Copies datées du plan (au plus 5, la plus ancienne part la première) ; une copie ne contient ni journal ni autres copies.
    const copies = [];
    for (const c of Array.isArray(src.copies) ? src.copies.slice(-OVERLAY_LIMITS.copies) : []) {
      if (!isObj(c) || !/^c-[a-z0-9]{4,12}$/.test(String(c.id)) || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(String(c.at))) continue;
      const inner = sanitizeOverlay(c.o, 1); inner.journal = []; inner.copies = [];
      copies.push({ id: String(c.id), at: String(c.at).slice(0, 24), label: text(c.label, OVERLAY_LIMITS.copyLabel).trim(), o: inner });
    }
    out.copies = copies;
    while (out.copies.length && JSON.stringify(out).length > OVERLAY_LIMITS.bytes) out.copies.shift();
  }
  return out;
}

export const newCopyId = (rand = Math.random, now = Date.now) => `c-${now().toString(36).slice(-5)}${Math.floor(rand() * 1296).toString(36).padStart(2, '0')}`;

/** Ce qui change entre deux couches (a = avant, b = après) : une liste de phrases en français. */
export function comparePlans(a, b) {
  const A = sanitizeOverlay(a, 1), B = sanitizeOverlay(b, 1), out = [];
  const byA = new Map(A.added.map((x) => [x.id, x])), byB = new Map(B.added.map((x) => [x.id, x]));
  for (const [id, x] of byB) if (!byA.has(id)) out.push(`Ajoutée : « ${x.titre} » (${id})`);
  for (const [id, x] of byA) if (!byB.has(id)) out.push(`Retirée : « ${x.titre} » (${id})`);
  const keys = (k) => [...new Set([...Object.keys(A[k]), ...Object.keys(B[k])])].sort();
  for (const id of keys('titres')) if (A.titres[id] !== B.titres[id]) out.push(`Nom de ${id} : « ${A.titres[id] || 'nom du site'} » → « ${B.titres[id] || 'nom du site'} »`);
  for (const id of keys('etat')) if (A.etat[id] !== B.etat[id]) out.push(`État de ${id} : ${A.etat[id] || 'actuel'} → ${B.etat[id] || 'actuel'}`);
  for (const id of keys('notes')) if (A.notes[id] !== B.notes[id]) out.push(`Note de ${id} : ${B.notes[id] ? 'changée' : 'retirée'}`);
  for (const id of keys('moved')) if (A.moved[id] !== B.moved[id]) out.push(`Rangement de ${id} : ${A.moved[id] || 'place d’origine'} → ${B.moved[id] || 'place d’origine'}`);
  for (const id of keys('pos')) if (JSON.stringify(A.pos[id]) !== JSON.stringify(B.pos[id])) out.push(`Carte ${id} déplacée sur le tableau`);
  return out;
}

/** Nouvel identifiant pour une proposition (jamais réutilisé : horodatage + hasard). */
export const newPlanId = (rand = Math.random, now = Date.now) => `N-${now().toString(36).slice(-5)}${Math.floor(rand() * 1296).toString(36).padStart(2, '0')}`;

/** Vrai si `id` est un descendant de `ancestor` (pour refuser un déplacement qui ferait une boucle). */
function isUnder(byId, id, ancestor) {
  for (let cur = byId.get(id), i = 0; cur && i < 50; cur = byId.get(cur.parent), i += 1) if (cur.id === ancestor) return true;
  return false;
}

/** Aplatit le plan et la couche : une liste de fiches { id, kind, titre, parent, etat, note, route, code, added }. */
export function buildNodes(overlay) {
  const o = sanitizeOverlay(overlay);
  const nodes = [];
  for (const r of BASE_PLAN.rubriques) {
    nodes.push({ id: r.id, kind: 'rubrique', titre: r.titre, parent: null, added: false });
    for (const p of r.pages) {
      nodes.push({ id: p.id, kind: 'page', titre: p.titre, parent: r.id, route: p.route || '', code: p.code, key: p.key, added: false });
      for (const f of p.fns || []) nodes.push({ id: f.id, kind: 'fonction', titre: f.titre, parent: p.id, added: false });
    }
  }
  for (const a of o.added) nodes.push({ id: a.id, kind: a.kind, titre: a.titre, parent: a.parent, etat: a.etat, note: a.note, added: true });
  const byId = new Map(nodes.map((x) => [x.id, x]));
  for (const x of nodes) {
    if (o.moved[x.id] && byId.has(o.moved[x.id]) && o.moved[x.id] !== x.id && !isUnder(byId, o.moved[x.id], x.id)) x.parent = o.moved[x.id];
    if (!x.added) x.etat = o.etat[x.id] || 'actuel';
    else if (o.etat[x.id]) x.etat = o.etat[x.id];
    if (o.notes[x.id]) x.note = o.notes[x.id];
    if (o.titres[x.id]) { x.titreBase = x.titre; x.titre = o.titres[x.id]; }
    if (x.parent && !byId.has(x.parent)) x.parent = null; // parent supprimé : retour à la racine
  }
  return nodes;
}

export const countByEtat = (nodes) => Object.fromEntries(PLAN_ETATS.map(([k]) => [k, nodes.filter((x) => x.etat === k).length]));

/** Les différences entre le site actuel et les propositions : { ajouts, deplaces, renommes, etats, notes } (listes de fiches). */
export function diffPlan(overlay) {
  const o = sanitizeOverlay(overlay);
  const nodes = buildNodes(o);
  const base = new Map();
  for (const r of BASE_PLAN.rubriques) { base.set(r.id, null); for (const p of r.pages) { base.set(p.id, r.id); for (const f of p.fns || []) base.set(f.id, p.id); } }
  return {
    ajouts: nodes.filter((x) => x.added),
    deplaces: nodes.filter((x) => !x.added && base.has(x.id) && x.parent !== base.get(x.id)),
    renommes: nodes.filter((x) => x.titreBase),
    etats: nodes.filter((x) => !x.added && x.etat !== 'actuel'),
    notes: nodes.filter((x) => x.note),
  };
}

/** Parcours : des suites de pages que suit une personne pour faire quelque chose (identifiants lus dans BASE_PLAN par adresse). */
const idOfRoute = (r) => BASE_PLAN.rubriques.flatMap((x) => x.pages).find((p) => p.route === r)?.id;
export const PARCOURS = [
  { id: 'creer', titre: 'Créer une séance', routes: ['#/library/home', '#/library/climbplan', '#/library/generate', '#/library/seances'] },
  { id: 'faire', titre: 'Faire une séance', routes: ['#/home/dash', '#/library/seances', '#/profile/journal', '#/profile/perfs'] },
  { id: 'suivre', titre: 'Suivre mes progrès', routes: ['#/profile/training', '#/profile/journal', '#/profile/perfs', '#/profile/analyses'] },
  { id: 'regler', titre: 'Régler le site (administrateur)', routes: ['#/settings/main', '#/settings/admin', '#/settings/aEdit'] },
].map((p) => ({ id: p.id, titre: p.titre, pas: p.routes.map(idOfRoute).filter(Boolean) }));

/** Le texte « pour Claude » : ce que l'administrateur a proposé, en français, prêt à coller. */
export function planToMarkdown(overlay) {
  const o = sanitizeOverlay(overlay);
  const nodes = buildNodes(o);
  const KIND = { rubrique: 'Rubrique', page: 'Page', fonction: 'Fonctionnalité' };
  const ETAT = Object.fromEntries(PLAN_ETATS);
  const byId = new Map(nodes.map((x) => [x.id, x]));
  const nm = (id) => { const x = byId.get(id); return x ? `${id} « ${x.titre} »` : id; };
  const L = ['# Plan du site : mes propositions', '', 'Rien de ceci n’est encore dans le site. Ce sont des demandes à coder, avec leur état.', ''];
  const ajouts = nodes.filter((x) => x.added);
  const etats = nodes.filter((x) => !x.added && x.etat !== 'actuel');
  const notes = nodes.filter((x) => x.note && !x.added);
  const ren = nodes.filter((x) => x.titreBase);
  if (ajouts.length) { L.push('## À ajouter', ''); for (const x of ajouts) L.push(`- **${x.id}** (${KIND[x.kind]}) « ${x.titre} », dans ${x.parent ? nm(x.parent) : 'la racine'}, état : ${ETAT[x.etat]}.${x.note ? ` Note : ${x.note}` : ''}`); L.push(''); }
  if (Object.keys(o.moved).length) { L.push('## À déplacer', ''); for (const [id, to] of Object.entries(o.moved)) L.push(`- ${nm(id)} → vers ${nm(to)}`); L.push(''); }
  if (ren.length) { L.push('## À renommer', ''); for (const x of ren) L.push(`- ${x.id} : « ${x.titreBase} » → « ${x.titre} »`); L.push(''); }
  if (etats.length) { L.push('## États choisis', ''); for (const x of etats) L.push(`- ${nm(x.id)} : ${ETAT[x.etat]}`); L.push(''); }
  if (notes.length) { L.push('## Notes', ''); for (const x of notes) L.push(`- ${nm(x.id)} : ${x.note}`); L.push(''); }
  if (L.length <= 4) L.push('(Aucune proposition pour l’instant.)', '');
  return L.join('\n');
}

export const NODE_W = 230, NODE_H = 52, GAP_Y = 12, COL_GAP = 40;

/** Position de chaque fiche : une colonne par rubrique, ses pages et fonctionnalités en dessous ; ou la position choisie. */
export function layoutNodes(nodes, overlay) {
  const o = sanitizeOverlay(overlay);
  const kids = new Map();
  for (const x of nodes) { const k = x.parent || ''; if (!kids.has(k)) kids.set(k, []); kids.get(k).push(x); }
  const pos = new Map();
  let col = 0;
  const place = (x, left, y, depth) => {
    pos.set(x.id, { x: left + depth * 22, y });
    let yy = y + NODE_H + GAP_Y;
    for (const c of kids.get(x.id) || []) yy = place(c, left, yy, depth + 1);
    return yy;
  };
  for (const r of kids.get('') || []) { place(r, col * (NODE_W + COL_GAP + 44), 0, 0); col += 1; }
  for (const [id, p] of Object.entries(o.pos)) if (pos.has(id)) pos.set(id, { x: p[0], y: p[1] });
  return pos;
}

/** Le numéro de la fiche du plan qui correspond à une page du site (adresse « #/tab/sub », ou « seance », « player »). */
export const planIdOfKey = (key) => BASE_PLAN.rubriques.flatMap((r) => r.pages).find((p) => p.key === key)?.id || '';
