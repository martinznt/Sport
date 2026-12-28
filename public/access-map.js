// access-map.js — « Qui a accès à quoi » (24/12, demande de Martin, même page que le Livre de recettes) : la liste de toutes
// les fonctions du site, rangée par thème, et la règle qui dit si une personne y a droit. Partagé par le serveur (contrôle
// réel, worker.js) et l'app (affichage, access.js).
//
// Pour chaque fonction, un niveau : tout le monde, les comptes, seulement les rôles et personnes choisis, ou personne.
// Puis des exceptions, de la plus forte à la moins forte :
//   fermée pour tous > bloquée pour la personne > ouverte pour la personne > bloquée par un rôle > ouverte par un rôle > niveau.
// Une fonction rangée sous une autre demande aussi l'accès à celle du dessus.

/** Niveaux d'accès : [clé, nom, explication]. Mêmes noms que dans le Livre de recettes. */
export const LEVELS = [
  ['tous', 'Tout le monde', 'Les comptes et les visiteurs en mode invité.'],
  ['comptes', 'Avec un compte', 'Toute personne connectée avec son compte.'],
  ['choisis', 'Personnes choisies', 'Les administrateurs, plus les rôles et les personnes à qui tu ouvres la fonction.'],
  ['personne', 'Personne (fermée)', 'Plus personne ne la voit, administrateurs compris. Rien n’est effacé.'],
];
export const LEVEL_KEYS = LEVELS.map((l) => l[0]);

/**
 * key : jamais renommée (elle est enregistrée) ; parent : fonction du dessus ; guest : marche en mode invité ;
 * acts : boutons qui l'ouvrent (« action » ou « action:identifiant ») ; pages : ses pages (« onglet/rubrique ») ;
 * api : ce que le serveur refuse ([méthode, début d'adresse]). Sans api, la fonction est seulement retirée de l'écran.
 */
export const ACCESS_GROUPS = [
  { id: 'creer', title: 'Créer une séance', items: [
    { key: 'create', name: 'Créer une séance', what: 'Toute la partie « ＋ Créer une séance » : sans elle, aucune des façons ci-dessous.', guest: true, acts: ['newChoose', 'cpSurprise', 'cpResume'] },
    { key: 'create-express', parent: 'create', name: 'Séance express', what: 'Toucher son sport, puis « Commencer ».', guest: true, acts: ['xpChoose', 'xpGo'] },
    { key: 'create-jour', parent: 'create', name: 'Séance du jour', what: 'L’app la propose d’après le profil et la forme.', guest: true, acts: ['genOpen'] },
    { key: 'create-pas', parent: 'create', name: 'Pas à pas (6 étapes)', what: 'Choisir le but, l’app guide.', guest: true, acts: ['cpNew', 'libSub:climbplan'], pages: ['library/climbplan'] },
    { key: 'create-regle', parent: 'create', name: 'Je règle chaque étape', what: 'Objectifs, format et exercices, étape par étape.', guest: true, acts: ['advancedCreate', 'libSub:generate'], pages: ['library/generate'] },
    { key: 'create-envie', parent: 'create', name: 'Décrire mon envie', what: 'Écrire « 30 min tirage et gainage » : l’app prépare la séance.', guest: true, acts: ['expressOpen'] },
    { key: 'create-fusion', parent: 'create', name: 'Fusionner des séances', what: 'Une nouvelle séance faite de 2 à 4 des siennes.', guest: true, acts: ['mergeOpen', 'selMerge'] },
    { key: 'create-vide', parent: 'create', name: 'Page blanche', what: 'Tout écrire soi-même.', guest: true, acts: ['newSeance'] },
    { key: 'create-texte', parent: 'create', name: 'Coller un texte', what: 'Coller une séance déjà écrite ailleurs.', guest: true, acts: ['openImport', 'importOpen'], pages: ['library/import'] },
    { key: 'create-adresse', parent: 'create', name: 'Lire une page web', what: 'Donner l’adresse d’une page : l’app y cherche les exercices.', acts: ['impUrl'], api: [['POST', '/api/import-url']] },
  ] },
  { id: 'entrainer', title: 'S’entraîner', items: [
    { key: 'play', name: 'Séance guidée', what: 'Le bouton « Commencer » et l’écran de séance, avec les chronos.', guest: true, acts: ['play', 'cpPlay', 'quickPlay', 'linkPlay'] },
    { key: 'timer', name: 'Chrono', what: 'EMOM, AMRAP, Tabata, compte à rebours.', guest: true, acts: ['timerOpen'] },
    { key: 'catalog', name: 'Séances toutes prêtes', what: 'Les séances prêtes, expliquées et sourcées.', guest: true, acts: ['libSub:catalog'], pages: ['library/catalog'] },
    { key: 'exercises', name: 'Exercices', what: 'La liste des exercices et le top pour chacun.', guest: true, acts: ['libSub:exercises', 'libSub:best'], pages: ['library/exercises', 'library/best'] },
    { key: 'stretch', name: 'Étirements', what: 'Une séance d’étirement adaptée.', guest: true, acts: ['libSub:stretch'], pages: ['library/stretch'] },
    { key: 'gym', name: 'Ma salle de sport', what: 'Machines, charges et réglages.', guest: true, acts: ['libSub:gym'], pages: ['library/gym'] },
    { key: 'duo', name: 'Séance à deux et à plusieurs', what: 'Rejoindre ou lancer une séance avec un code.', acts: ['groupMenu', 'groupNew', 'groupTimer', 'groupJoinAsk', 'duoOpen', 'duoJoinAsk'], api: [['POST', '/api/duo'], ['POST', '/api/group']] },
    { key: 'termes', name: 'Mots du sport expliqués', what: 'Les mots techniques soulignés : les toucher ouvre l’explication.', guest: true },
  ] },
  { id: 'organiser', title: 'Prévoir', items: [
    { key: 'calendar', name: 'Calendrier et programme', what: 'Prévoir ses séances et son programme sur plusieurs semaines.', guest: true, acts: ['topCal', 'topProgram', 'planSeance', 'autoWeek'], pages: ['home/cal'] },
    { key: 'jour', name: 'Ma journée', what: 'Le sport et la cuisine le même jour, sur une ligne du temps.', guest: true, acts: ['topJour'], pages: ['home/jour'] },
    { key: 'jour-relier', parent: 'jour', name: 'Relier Sport à Recettes', what: 'Une adresse secrète montre le planning d’un site dans l’autre.', api: [['POST', '/api/mien/agenda']] },
    { key: 'repas', name: 'Repas et séance', what: 'Quoi manger autour d’une séance, et quelle séance avant un repas.', guest: true, pages: ['home/repas'] },
    { key: 'ical', name: 'Agenda du téléphone', what: 'Le lien qui affiche ses séances dans l’agenda du téléphone.', acts: ['icalOpen', 'icalNew'], api: [['POST', '/api/ical']] },
  ] },
  { id: 'suivre', title: 'Suivre ses progrès', items: [
    { key: 'analyse', name: 'Ce que l’app sait de moi', what: 'Tendances, capacités, expériences et explications.', guest: true, acts: ['progSub:analyse'], pages: ['profile/analyse', 'profile/analyses', 'profile/map', 'profile/lab', 'profile/understand'] },
    { key: 'climbing', name: 'Carnet d’escalade', what: 'Blocs, voies et projets.', guest: true, acts: ['profSub:climbing'], pages: ['profile/climbing'] },
    { key: 'strava', name: 'Applications connectées', what: 'Relier Strava et reprendre des activités.', acts: ['setSub:integrations'], pages: ['settings/integrations'], api: [['POST', '/api/integrations/strava'], ['GET', '/api/integrations/strava']] },
  ] },
  { id: 'ia', title: 'Assistant (IA)', items: [
    { key: 'coach', name: 'La discussion du coach', what: 'La fenêtre 💬 : réponses de l’app, sans IA d’abord.', guest: true, acts: ['coachOpen'] },
    { key: 'ia', name: 'L’assistant (IA)', what: 'Tout ce qui appelle une IA. Fermé, le reste du site marche.', acts: ['aiOpen'], api: [['POST', '/api/ai/']] },
    { key: 'ia-discuter', parent: 'ia', name: 'Poser une question à l’IA', what: 'Dans la discussion, « Demander à l’assistant ».', acts: ['chatAskAI'], api: [['POST', '/api/ai/chat']] },
    { key: 'ia-seance', parent: 'ia', name: 'Comprendre une envie ou préparer un brouillon', what: 'L’IA traduit une phrase en choix de séance.', acts: ['cpAiAdd', 'aiOpen'], api: [['POST', '/api/ai/draft'], ['POST', '/api/ai/intent']] },
    { key: 'ia-modifier', parent: 'ia', name: 'Modifier une séance avec l’IA', what: 'Écrire le changement voulu, relire, appliquer.', acts: ['cpEditAi'], api: [['POST', '/api/ai/session-edit']] },
    { key: 'ia-objectif', parent: 'ia', name: 'Écrire un objectif avec l’IA', what: 'Transformer une phrase en objectif mesurable.', api: [['POST', '/api/ai/goal']] },
    { key: 'ia-journal', parent: 'ia', name: 'Remplir le journal avec l’IA', what: 'Écrire ce qu’on a fait, l’IA prépare la fiche.', api: [['POST', '/api/ai/agenda']] },
  ] },
  { id: 'partager', title: 'Partager et échanger', items: [
    { key: 'common', name: 'Voir les séances partagées', what: 'Les séances que les membres ont partagées.', acts: ['libSub:common'], pages: ['library/common', 'library/common-detail'], api: [['GET', '/api/shared']] },
    { key: 'share', name: 'Partager et proposer', what: 'Partager une séance avec les membres, proposer une idée ou un changement.', acts: ['sPublish', 'commonPublish', 'ideaNew', 'propose'], api: [['POST', '/api/shared'], ['PUT', '/api/shared/'], ['POST', '/api/proposals']] },
    { key: 'social', name: 'Profil public et amis', what: 'Montrer son profil, suivre quelqu’un, encourager.', acts: ['profSub:public', 'cheerOpen'], pages: ['profile/public'], api: [['POST', '/api/social/']] },
    { key: 'ideas', name: 'Voter pour des idées', what: 'La liste des idées à voter.', acts: ['ideasOpen'], api: [['POST', '/api/ideas/']] },
    { key: 'bugs', name: 'Signaler un problème', what: 'Écrire aux administrateurs depuis le site.', acts: ['setSub:bug', 'bugOpen'], pages: ['settings/bug'], api: [['POST', '/api/bugs']] },
  ] },
];
export const ACCESS_ITEMS = ACCESS_GROUPS.flatMap((g) => g.items);
export const ACCESS_BY_KEY = new Map(ACCESS_ITEMS.map((i) => [i.key, i]));
/** Pseudo-fonction : le site entier (seulement pour bloquer une personne ou un rôle). */
export const SITE_KEY = 'site';
export const defaultLevel = (key) => (ACCESS_BY_KEY.get(key)?.guest ? 'tous' : 'comptes');
/** Niveaux possibles : « Tout le monde » seulement si la fonction marche en mode invité. */
export const levelsFor = (key) => LEVELS.filter(([l]) => l !== 'tous' || ACCESS_BY_KEY.get(key)?.guest);

/** Niveaux enregistrés : seulement ceux qui diffèrent du départ. */
export function sanitizeLevels(raw) {
  const out = {};
  if (raw && typeof raw === 'object' && !Array.isArray(raw)) for (const { key } of ACCESS_ITEMS) {
    const l = Object.hasOwn(raw, key) ? raw[key] : null;
    if (LEVEL_KEYS.includes(l) && l !== defaultLevel(key) && levelsFor(key).some(([k]) => k === l)) out[key] = l;
  }
  return out;
}
/** Une fonction bloquée bloque aussi celles rangées dessous. */
export function isBlocked(blocks, key) {
  if (!Array.isArray(blocks)) return false;
  for (let k = key; k; k = ACCESS_BY_KEY.get(k)?.parent) if (blocks.includes(k)) return true;
  return false;
}
/** Accès d'une personne à UNE fonction (sans regarder celle du dessus), avec la raison.
 *  who : { admin, guest, blocks: Set, allows: Set, roles: [{ name, blocks, allows }] } */
export function decide(levels, key, who) {
  const level = levels[key] || defaultLevel(key);
  if (level === 'personne') return { ok: false, why: 'Fermée pour tout le monde' };
  if (who.admin) return { ok: true, why: 'Administrateur' };
  if (who.guest) return level === 'tous' ? { ok: true, why: 'Ouverte à tout le monde' } : { ok: false, why: 'Il faut un compte' };
  if (who.blocks.has(key)) return { ok: false, why: 'Bloquée pour cette personne' };
  if (who.allows.has(key)) return { ok: true, why: 'Ouverte pour cette personne' };
  const bad = who.roles.find((r) => r.blocks.includes(key));
  if (bad) return { ok: false, why: `Bloquée par le rôle « ${bad.name} »` };
  const good = who.roles.find((r) => (r.allows || []).includes(key));
  if (good) return { ok: true, why: `Ouverte par le rôle « ${good.name} »` };
  if (level === 'choisis') return { ok: false, why: 'Réservée aux administrateurs et personnes choisies' };
  return { ok: true, why: level === 'tous' ? 'Ouverte à tout le monde' : 'Ouverte à tous les comptes' };
}
/** Comme `decide`, en tenant compte de la fonction du dessus. */
export function decideFull(levels, key, who) {
  const parent = ACCESS_BY_KEY.get(key)?.parent;
  if (parent && !decideFull(levels, parent, who).ok) return { ok: false, why: `« ${ACCESS_BY_KEY.get(parent).name} » est fermée`, parent };
  return decide(levels, key, who);
}
export const siteClosed = (who) => !who.admin && !who.guest && (who.blocks.has(SITE_KEY) || (!who.allows.has(SITE_KEY) && who.roles.some((r) => r.blocks.includes(SITE_KEY))));
/** Fonctions fermées pour cette personne (sans répéter celles dont la fonction du dessus est déjà fermée). */
export function blockedKeys(levels, who) {
  const out = ACCESS_ITEMS.filter(({ key, parent }) => !decide(levels, key, who).ok && !(parent && !decideFull(levels, parent, who).ok)).map((i) => i.key);
  if (siteClosed(who)) out.unshift(SITE_KEY);
  return out;
}

/* ───────── Rôles : { roles:[{id,name,perms[],blocks[],allows[],pw?,pv}], members:{compte:[rôle]}, codes:{compte:{rôle:pv}},
 *            userBlocks:{compte:[clé]}, userAllows:{compte:[clé]}, levels } ───────── */
/** Droits d'administration qu'un rôle peut donner (ceux du serveur, sauf « tout »). */
export const ROLE_PERMS = [
  ['content', 'Contenu', 'Exercices, séances prêtes, textes, mise en page, annonces, demandes des membres.'],
  ['intelligence', 'Intelligence', 'Assistant du site, ses essais, santé des données.'],
  ['users', 'Utilisateurs', 'Comptes : accès, mot de passe, pseudo.'],
  ['technical', 'Technique', 'Signalements, suspendre le site, mises en ligne, propositions de code.'],
];
export const ROLES_MAX = 20;
const PERM_KEYS = new Set(ROLE_PERMS.map((p) => p[0])), BLOCK_KEYS = new Set([SITE_KEY, ...ACCESS_ITEMS.map((i) => i.key)]);
const ID_RE = /^[a-z0-9-]{2,30}$/, USER_RE = /^[\w-]{1,64}$/;
const pick = (arr, allowed) => (Array.isArray(arr) ? [...new Set(arr.filter((k) => typeof k === 'string' && allowed.has(k)))] : []);
const cleanName = (s) => String(s ?? '').replace(/[\u0000-\u001f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 40);
export const own = (o, k) => (o && Object.hasOwn(o, k) ? o[k] : []);
/** Identifiant stable tiré du nom (« Modérateurs » → « moderateurs »). */
export function roleIdFrom(name, taken = new Set()) {
  const b = cleanName(name).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 24), base = b.length >= 2 ? b : `role-${b || 'x'}`;
  let id = base;
  for (let i = 2; taken.has(id); i++) id = `${base}-${i}`;
  return id;
}
export function sanitizeAccess(raw) {
  const r = raw && typeof raw === 'object' ? raw : {}, roles = [], ids = new Set();
  for (const x of Array.isArray(r.roles) ? r.roles : []) {
    if (!x || typeof x !== 'object' || roles.length >= ROLES_MAX) continue;
    const name = cleanName(x.name); if (!name) continue;
    const id = typeof x.id === 'string' && ID_RE.test(x.id) && !ids.has(x.id) ? x.id : roleIdFrom(name, ids);
    ids.add(id);
    const blocks = pick(x.blocks, BLOCK_KEYS); // bloquer gagne sur ouvrir : jamais dans les deux listes
    roles.push({ id, name, perms: pick(x.perms, PERM_KEYS), blocks, allows: pick(x.allows, BLOCK_KEYS).filter((k) => !blocks.includes(k)), pv: Number.isInteger(x.pv) && x.pv >= 0 ? x.pv : 0,
      ...(typeof x.pw?.salt === 'string' && typeof x.pw?.hash === 'string' ? { pw: { salt: x.pw.salt, hash: x.pw.hash } } : {}) });
  }
  const lists = (o, allowed) => Object.fromEntries(Object.entries(o && typeof o === 'object' ? o : {}).filter(([u]) => USER_RE.test(u)).map(([u, l]) => [u, pick(l, allowed)]).filter(([, l]) => l.length));
  const userBlocks = lists(r.userBlocks, BLOCK_KEYS), userAllows = Object.fromEntries(Object.entries(lists(r.userAllows, BLOCK_KEYS)).map(([u, l]) => [u, l.filter((k) => !own(userBlocks, u).includes(k))]).filter(([, l]) => l.length));
  const codes = {};
  for (const [u, m] of Object.entries(r.codes && typeof r.codes === 'object' ? r.codes : {})) {
    if (!USER_RE.test(u) || !m || typeof m !== 'object') continue;
    const kept = Object.fromEntries(Object.entries(m).filter(([id, pv]) => ids.has(id) && Number.isInteger(pv)));
    if (Object.keys(kept).length) codes[u] = kept;
  }
  return { roles, members: lists(r.members, ids), codes, userBlocks, userAllows, levels: sanitizeLevels(r.levels) };
}
/** Rôles actifs d'un compte : donnés par un administrateur, ou ouverts avec leur code (tant que le code n'a pas changé). */
export function activeRoles(cfg, id) {
  const given = own(cfg.members, id), codes = Object.hasOwn(cfg.codes || {}, id) ? cfg.codes[id] : {};
  return cfg.roles.filter((r) => given.includes(r.id) || (Object.hasOwn(codes, r.id) && (r.pw || r.hasCode) && codes[r.id] === r.pv));
}
export function whoIs(cfg, id, admin = false) {
  return { admin, guest: false, blocks: new Set(own(cfg.userBlocks, id)), allows: new Set(own(cfg.userAllows, id)), roles: activeRoles(cfg, id) };
}
export const guestBlocks = (cfg) => blockedKeys(cfg.levels, { admin: false, guest: true, blocks: new Set(), allows: new Set(), roles: [] })
  .filter((k) => ACCESS_BY_KEY.get(k).guest || cfg.levels[k] === 'personne');
/** Ce que l'app d'un administrateur peut voir : jamais les empreintes des codes. */
export const accessView = (cfg) => ({ ...cfg, roles: cfg.roles.map(({ pw, ...r }) => ({ ...r, hasCode: !!pw })) });

/** Fonction visée par une demande au serveur (la plus précise), ou null. */
export function keyForApi(method, path) {
  let best = null, len = 0;
  for (const it of ACCESS_ITEMS) for (const [m, start] of it.api || []) {
    const hit = start.endsWith('/') ? path.startsWith(start) : path === start || path.startsWith(start + '/');
    if (m === method && hit && start.length > len) { best = it.key; len = start.length; }
  }
  return best;
}
/** Fonction ouverte par un bouton (action, identifiant) ou une page (« onglet/rubrique »). */
export const keysForAct = (act, id = '') => ACCESS_ITEMS.filter((i) => (i.acts || []).some((a) => a === act || a === `${act}:${id}`)).map((i) => i.key);
export const keyForPage = (page) => ACCESS_ITEMS.find((i) => (i.pages || []).includes(page))?.key || null;
