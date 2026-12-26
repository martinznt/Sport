// site-adds.js — « Modifier le site » : boutons ajoutés par l'administrateur, et qui voit chaque élément (24/12, demande de Martin ;
// même principe et mêmes mots que le Livre de recettes). Règles partagées par le serveur (contrôle) et l'app (affichage).
// Un bouton neuf n'est vu que des administrateurs : c'est un essai. Cacher un élément change l'affichage seulement ; fermer vraiment
// une fonction se fait dans « Qui a accès à quoi ».

import { adresseActuelle } from './catchup.js';
import { WHO_LEVELS, cleanWho, whoSees, viewerOf, cleanItems, changeItems, viewItems, cleanOrder, moveInOrder, cleanAction } from './site-items.js';
export * from './site-items.js';

/** Qui voit : [clé, nom, explication]. Pour cacher un élément du site : seulement les 3 premiers choix « simples ». */
export const AUDIENCES = [WHO_LEVELS[0], WHO_LEVELS[1], WHO_LEVELS[3], WHO_LEVELS[2]];
const KEYS = AUDIENCES.map((a) => a[0]);
export const ADD_TABS = { home: 'Accueil', library: 'Séances', progress: 'Profil et progrès', profile: 'Profil et progrès', settings: 'Paramètres' };
/** Endroits du site proposés comme destination. */
export const DESTINATIONS = [['#/home/dash', 'Accueil'], ['#/home/cal', 'Calendrier et programme'], ['#/library/seances', 'Mes séances'], ['#/library/catalog', 'Séances toutes prêtes'], ['#/library/exercises', 'Exercices'], ['#/library/stretch', 'Étirements'], ['#/library/gym', 'Ma salle de sport'], ['#/library/common', 'Séances partagées'], ['#/profile/training', 'Mes progrès'], ['#/profile/perfs', 'Records'], ['#/profile/journal', 'Journal'], ['#/profile/climbing', 'Carnet d’escalade'], ['#/profile/goals', 'Objectifs'], ['#/settings/main', 'Paramètres'], ['#/settings/news', 'Nouveautés et aide']];
export const ADD_ICONS = ['⭐', '📚', '💪', '🧗', '🏃', '🚴', '📅', '💡', '❤️', '🔥', '🎁', '💬', '🔗', '🎯'];
export const ADD_LIMITS = { buttons: 40, label: 40, note: 90, see: 120 };

const text = (v, n) => String(v ?? '').replace(/[\u0000-\u001f\u007f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);
/** Destination : une page du site, ou une adresse https:// complète. Rien d'autre (jamais « javascript: »). */
export function cleanTarget(v) {
  const s = String(v ?? '').trim();
  if (/^#\/(home|library|progress|profile|settings)\/[\w-]{1,40}$/.test(s)) return s;
  try { const u = new URL(s); return u.protocol === 'https:' && !u.username && !u.password && u.hostname.includes('.') && s.length <= 500 ? u.href : ''; } catch { return ''; }
}
const PAGE = /^#\/(home|library|progress|profile|settings)\/[\w-]{1,40}$/, BLOC = /^bloc:(home|library|progress|profile)\.[a-z][\w-]{0,30}$/, BTN = /^btn:([a-z][A-Za-z0-9]{1,40})(?::([\w-]{1,40}))?$/;
/** Boutons dont l'identifiant désigne une page (les autres identifiants changent d'une personne à l'autre : on prend tous les boutons). */
export const PAGE_ACTS = { tab: '', libSub: 'library', progSub: 'progress', profSub: 'profile', setSub: 'settings', dispBand: '' }; // dispBand = titre d'une rubrique : sa clé porte toujours SA rubrique, sinon « Supprimer » ne supprime rien
/** Jamais réservés : se repérer, se connecter, sortir, gérer son compte et ses données, demander de l'aide, et les outils de l'administrateur. */
/** Alertes et rappels de santé : jamais cachés ni réservés, quel que soit le réglage (Martin, 25/12 : « je veux jamais que ça cache »).
 *  Les blocs connus sont refusés par le serveur ; pour une carte, dont le serveur ne voit pas le contenu, l'app regarde le texte. */
export const ALERT_BLOCKS = new Set(['bloc:home.finger']);
const ALERT_TEXT = /avis m[ée]dical|diagnostic m[ée]dical|conseil m[ée]dical|m[ée]decin|kin[ée]sith[ée]rapeute|professionnels? de sant[ée]|en cas de (?:douleur|blessure|doute)|(?:sens|as|ressens) (?:une |mal|des )?douleur|arr[êe]te(?:-toi)? (?:si|d[èe]s|le test|tout)|(?:repose|laisse) tes doigts|douleur (?:vive|forte|aigu[ëe]|qui dure|inhabituelle)|allergi/i;
export const isAlertText = (t) => ALERT_TEXT.test(String(t || ''));
const NEVER = [/^btn:(tab|closeSheet|logout|login|auth\w*|site\w*|edit\w*|textMode\w*|elt(?:On|Off|Fn|Block)|add(?:New|Remove)|lay\w*|access\w*|update\w*|delete\w*|bug\w*|fold\w*)(:|$)/, /^btn:setSub(:(main|account|data|news|bug|privacy|plan|acces|admin|a[A-Z]\w*))?$/];
/** Clé d'un élément (« bloc:home.hero », « btn:setSub:display ») : reconnue, et réservable ou non. */
/** « Zone » : une carte d'une page (titre + contenu), repérée par son titre ; on peut la réserver, la supprimer, la remettre. */
export const ZONE = /^zone:[a-z0-9][a-z0-9-]{0,40}$/;
export const knownKey = (k) => typeof k === 'string' && (BLOC.test(k) || BTN.test(k) || ZONE.test(k));
export const canRestrict = (k) => knownKey(k) && !ALERT_BLOCKS.has(k) && !NEVER.some((re) => re.test(k)) && (!BTN.test(k) || !(BTN.exec(k)[1] in PAGE_ACTS) || !!BTN.exec(k)[2]);
/** Pages qui ont une ligne dans le menu de leur onglet : « #/profile/bilan » → « btn:profSub:bilan ». */
const ROW_ACT = { library: 'libSub', progress: 'progSub', profile: 'profSub', settings: 'setSub' };
export function rowKeyOfRoute(route) {
  const m = /^#\/(library|progress|profile|settings)\/([\w-]{1,40})$/.exec(route || ''); if (!m) return '';
  const k = keyOfButton(ROW_ACT[m[1]], m[2]); return k && canRestrict(k) ? k : '';
}
/** Menus où l'on peut ranger une page : l'accueil de chaque onglet (adresse où le bouton est posé). */
export const RANGER_MENUS = [['#/library/home', 'Séances'], ['#/profile/home', 'Profil et progrès']];
/** Sélecteur d'un bouton, fabriqué ici : la clé est déjà contrôlée. */
export function selectorOf(k) { if (ZONE.test(k)) return `[data-zone="${k.slice(5)}"]:not([data-alerte])`; const m = BTN.exec(k); return m ? `[data-act="${m[1]}"]${m[2] ? `[data-id="${m[2]}"]` : ''}` : ''; }
/** Clé du bouton touché. */
export const keyOfButton = (act, id = '') => { const k = `btn:${act}${act in PAGE_ACTS && id ? `:${id}` : ''}`; return BTN.test(k) ? k : ''; };

export function cleanButton(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const b = { id: /^b-[a-z0-9]{4,16}$/.test(raw.id || '') ? raw.id : '', label: text(raw.label, ADD_LIMITS.label), note: text(raw.note, ADD_LIMITS.note), icon: ADD_ICONS.includes(raw.icon) ? raw.icon : '⭐', do: cleanAction(raw.do), to: cleanAction(raw.do) ? '' : cleanTarget(raw.to), page: PAGE.test(raw.page || '') ? adresseActuelle(raw.page) : '', where: ['haut', 'bas', 'apres'].includes(raw.where) ? raw.where : 'bas', after: '', ...cleanWho(raw) };
  if (b.where === 'apres') { if (knownKey(raw.after)) b.after = raw.after; else b.where = 'bas'; }
  if (PAGE.test(raw.from || '')) b.from = adresseActuelle(raw.from); // rangé depuis cette page (« Ranger dans un autre menu »)
  return b.id && b.label.length > 1 && (b.to || b.do) && b.page ? b : null;
}
export function cleanAdds(raw) {
  const r = raw && typeof raw === 'object' ? raw : {}, ids = new Set(), buttons = [], see = {};
  for (const x of Array.isArray(r.buttons) ? r.buttons : []) { const b = cleanButton(x); if (b && !ids.has(b.id) && buttons.length < ADD_LIMITS.buttons) { ids.add(b.id); buttons.push(b); } }
  for (const [k, v] of Object.entries(r.see && typeof r.see === 'object' ? r.see : {}).slice(0, ADD_LIMITS.see)) if (canRestrict(k) && (v?.level === 'comptes' || v?.level === 'admin' || v?.level === 'choisis')) see[k] = { ...(v.level === 'choisis' ? cleanWho(v) : { level: v.level }), name: text(v.name, 60) || k };
  const items = cleanItems(r.items, ITEM_OPTS).map((i) => ({ ...i, page: adresseActuelle(i.page) }));
  return { buttons, see, items, order: cleanOrder(r.order, [...buttons.map((b) => b.id), ...items.map((i) => i.id)]) };
}
/** Éléments posés : pages permises (« #/onglet/rubrique ») et repère « après tel élément ». */
const ITEM_OPTS = { pageOk: (p) => PAGE.test(p) || p === 'player', afterOk: (k) => knownKey(k) };
/** Une modification demandée par l'administrateur → nouvel enregistrement, ou une erreur en français. */
export function changeAdds(prev, op, newId = '') {
  if (op?.op === 'deplacer') {
    const cur = cleanAdds(prev), all = [...cur.buttons, ...cur.items], me = all.find((x) => x.id === op.id); if (!me) return { error: 'Cet ajout n’existe plus.' };
    const o = moveInOrder(cur.order, all.filter((x) => x.page === me.page && x.where === me.where && (x.after || '') === (me.after || '')).map((x) => x.id), me.id, op.dir);
    return { adds: o ? { ...cur, order: o } : cur };
  }
  if (op?.op === 'element' || op?.op === 'retirer-element') { const r = changeItems(cleanAdds(prev).items, op, { ...ITEM_OPTS, newId: newId.replace(/^b-/, 'i-') }); return r.error ? r : { adds: { ...cleanAdds(prev), items: r.items }, id: r.id || '' }; }
  const cur = cleanAdds(prev), fail = (error) => ({ error });
  if (op?.op === 'bouton') {
    const id = op.button?.id || newId, at = cur.buttons.findIndex((b) => b.id === id);
    if (at < 0 && cur.buttons.length >= ADD_LIMITS.buttons) return fail(`${ADD_LIMITS.buttons} boutons ajoutés au plus : retire d’abord un ancien.`);
    if (text(op.button?.label, 60).length < 2) return fail('Écris le nom du bouton.');
    if (!cleanAction(op.button?.do) && !cleanTarget(op.button?.to)) return fail('Choisis où mène le bouton : une page du site, ou une adresse complète qui commence par https://');
    const b = cleanButton({ ...op.button, id }); if (!b) return fail('Ce bouton ne peut pas être posé ici.');
    const buttons = [...cur.buttons]; if (at < 0) buttons.push(b); else buttons[at] = b;
    return { adds: { ...cur, buttons }, id };
  }
  if (op?.op === 'ranger') {
    // Ranger une page dans un autre menu : un lien est posé dans le menu choisi (l'ancienne adresse marche toujours) ;
    // « essai » = visible de l'administrateur seul ; « tous » = tout le monde, et la ligne d'origine ne reste que pour l'administrateur ; « annuler » remet tout.
    const route = op.route, dest = op.dest, key = rowKeyOfRoute(route), at = cur.buttons.findIndex((b) => b.from === route);
    if (!key) return fail('Cette page ne peut pas être rangée ailleurs.');
    if (op.mode === 'annuler') { const see = { ...cur.see }; delete see[key]; return { adds: { ...cur, buttons: cur.buttons.filter((b) => b.from !== route), see } }; }
    if (!['essai', 'tous'].includes(op.mode)) return fail('Choix inconnu.');
    if (!RANGER_MENUS.some(([k]) => k === dest)) return fail('Choisis un menu : Séances ou Profil et progrès.');
    if (route.split('/')[1] === dest.split('/')[1]) return fail('Cette page est déjà dans ce menu.');
    const label = text(op.label, 60); if (label.length < 2) return fail('Cette page n’a pas de nom.');
    if (at < 0 && cur.buttons.length >= ADD_LIMITS.buttons) return fail(`${ADD_LIMITS.buttons} boutons ajoutés au plus : retire d’abord un ancien.`);
    const b = cleanButton({ id: at < 0 ? newId : cur.buttons[at].id, label, to: route, from: route, page: dest, where: 'bas', icon: '🔗', note: op.mode === 'essai' ? 'Rangé ici (essai)' : '', level: op.mode === 'tous' ? 'tous' : 'admin' }); if (!b) return fail('Ce rangement ne peut pas être fait.');
    const buttons = [...cur.buttons]; if (at < 0) buttons.push(b); else buttons[at] = b;
    const see = { ...cur.see }; if (op.mode === 'tous') { if (!see[key] && Object.keys(see).length >= ADD_LIMITS.see) return fail('Trop d’éléments réservés : remets-en un pour tout le monde.'); see[key] = { level: 'admin', name: label }; } else delete see[key];
    return { adds: { ...cur, buttons, see }, id: b.id };
  }
  if (op?.op === 'retirer') return { adds: { ...cur, buttons: cur.buttons.filter((b) => b.id !== op.id) } };
  if (op?.op === 'voir') {
    if (!knownKey(op.key)) return fail('Cet élément n’existe pas (ou plus) dans le site.');
    if (ALERT_BLOCKS.has(op.key)) return fail('C’est une alerte de santé : tout le monde doit la voir.');
    if (!canRestrict(op.key)) return fail('Cet élément est indispensable : tout le monde doit le voir.');
    if (!['tous', 'comptes', 'admin', 'choisis'].includes(op.level)) return fail('Choix inconnu.');
    const see = { ...cur.see }; if (op.level === 'tous') delete see[op.key]; else { if (!see[op.key] && Object.keys(see).length >= ADD_LIMITS.see) return fail('Trop d’éléments réservés : remets-en un pour tout le monde.'); see[op.key] = { ...(op.level === 'choisis' ? cleanWho(op) : { level: op.level }), name: text(op.name, 60) || op.key }; }
    return { adds: { ...cur, see } };
  }
  return fail('Demande inconnue.');
}
/** Cet élément du site est-il vu par cette personne ? `level` : « comptes », « admin », ou { level: 'choisis', roles, people }. */
const sees = (level, who) => { const v = viewerOf(who); if (level && typeof level === 'object') return whoSees(level, v); return level === 'tous' || v.kind === 'admin' || (level === 'comptes' && v.kind === 'comptes'); };
/** Ce que reçoit une personne (`who` : « admin », « comptes », « visiteur », ou { kind, user, roles }). L'administrateur reçoit tout. */
export function viewAdds(raw, who) {
  const a = cleanAdds(raw), v = viewerOf(who), admin = v.kind === 'admin';
  const shown = new Set([...a.buttons.filter((b) => whoSees(b, v)).map((b) => b.id), ...viewItems(a.items, v, ITEM_OPTS).map((i) => i.id)]);
  return { order: a.order.filter((id) => shown.has(id)), buttons: a.buttons.filter((b) => whoSees(b, v)).map((b) => { if (admin) return b; const { level, roles, people, ...x } = b; return x; }), items: viewItems(a.items, v, ITEM_OPTS), hide: Object.entries(a.see).filter(([, x]) => !sees(x.level === 'choisis' ? x : x.level, v)).map(([k]) => k), ...(admin ? { see: a.see } : {}) };
}
