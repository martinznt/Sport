// site-adds.js — « Modifier le site » : boutons ajoutés par l'administrateur, et qui voit chaque élément (24/12, demande de Martin ;
// même principe et mêmes mots que le Livre de recettes). Règles partagées par le serveur (contrôle) et l'app (affichage).
// Un bouton neuf n'est vu que des administrateurs : c'est un essai. Cacher un élément change l'affichage seulement ; fermer vraiment
// une fonction se fait dans « Qui a accès à quoi ».

/** Qui voit : [clé, nom, explication]. */
export const AUDIENCES = [
  ['tous', 'Tout le monde', 'Les comptes et les visiteurs.'],
  ['comptes', 'Avec un compte', 'Pas les visiteurs.'],
  ['admin', 'Administrateurs', 'Toi et les autres administrateurs seulement.'],
];
const KEYS = AUDIENCES.map((a) => a[0]);
export const ADD_TABS = { home: 'Accueil', library: 'Séances', progress: 'Progrès', profile: 'Profil', settings: 'Paramètres' };
/** Endroits du site proposés comme destination. */
export const DESTINATIONS = [['#/home/dash', 'Accueil'], ['#/home/cal', 'Calendrier et programme'], ['#/library/seances', 'Mes séances'], ['#/library/catalog', 'Carnet de séances'], ['#/library/exercises', 'Exercices'], ['#/library/stretch', 'Étirements'], ['#/library/gym', 'Ma salle de sport'], ['#/library/common', 'Séances partagées'], ['#/progress/summary', 'Mes progrès'], ['#/progress/records', 'Records'], ['#/progress/journal', 'Journal'], ['#/profile/climbing', 'Carnet d’escalade'], ['#/profile/goals', 'Objectifs'], ['#/settings/main', 'Paramètres'], ['#/settings/news', 'Aide et nouveautés']];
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
export const PAGE_ACTS = { tab: '', libSub: 'library', progSub: 'progress', profSub: 'profile', setSub: 'settings' };
/** Jamais réservés : se repérer, se connecter, sortir, gérer son compte et ses données, demander de l'aide, et les outils de l'administrateur. */
const NEVER = [/^btn:(tab|closeSheet|logout|login|auth\w*|site\w*|edit\w*|textMode\w*|elt(?:On|Off|Fn|Block)|add(?:New|Remove)|lay\w*|access\w*|update\w*|delete\w*|bug\w*|fold\w*)(:|$)/, /^btn:setSub(:(main|account|data|news|bug|privacy|plan|acces|admin|a[A-Z]\w*))?$/];
/** Clé d'un élément (« bloc:home.hero », « btn:setSub:display ») : reconnue, et réservable ou non. */
export const knownKey = (k) => typeof k === 'string' && (BLOC.test(k) || BTN.test(k));
export const canRestrict = (k) => knownKey(k) && !NEVER.some((re) => re.test(k)) && (!BTN.test(k) || !(BTN.exec(k)[1] in PAGE_ACTS) || !!BTN.exec(k)[2]);
/** Sélecteur d'un bouton, fabriqué ici : la clé est déjà contrôlée. */
export function selectorOf(k) { const m = BTN.exec(k); return m ? `[data-act="${m[1]}"]${m[2] ? `[data-id="${m[2]}"]` : ''}` : ''; }
/** Clé du bouton touché. */
export const keyOfButton = (act, id = '') => { const k = `btn:${act}${act in PAGE_ACTS && id ? `:${id}` : ''}`; return BTN.test(k) ? k : ''; };

export function cleanButton(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const b = { id: /^b-[a-z0-9]{4,16}$/.test(raw.id || '') ? raw.id : '', label: text(raw.label, ADD_LIMITS.label), note: text(raw.note, ADD_LIMITS.note), icon: ADD_ICONS.includes(raw.icon) ? raw.icon : '⭐', to: cleanTarget(raw.to), page: PAGE.test(raw.page || '') ? raw.page : '', where: ['haut', 'bas', 'apres'].includes(raw.where) ? raw.where : 'bas', after: '', level: KEYS.includes(raw.level) ? raw.level : 'admin' };
  if (b.where === 'apres') { if (knownKey(raw.after)) b.after = raw.after; else b.where = 'bas'; }
  return b.id && b.label.length > 1 && b.to && b.page ? b : null;
}
export function cleanAdds(raw) {
  const r = raw && typeof raw === 'object' ? raw : {}, ids = new Set(), buttons = [], see = {};
  for (const x of Array.isArray(r.buttons) ? r.buttons : []) { const b = cleanButton(x); if (b && !ids.has(b.id) && buttons.length < ADD_LIMITS.buttons) { ids.add(b.id); buttons.push(b); } }
  for (const [k, v] of Object.entries(r.see && typeof r.see === 'object' ? r.see : {}).slice(0, ADD_LIMITS.see)) if (canRestrict(k) && (v?.level === 'comptes' || v?.level === 'admin')) see[k] = { level: v.level, name: text(v.name, 60) || k };
  return { buttons, see };
}
/** Une modification demandée par l'administrateur → nouvel enregistrement, ou une erreur en français. */
export function changeAdds(prev, op, newId = '') {
  const cur = cleanAdds(prev), fail = (error) => ({ error });
  if (op?.op === 'bouton') {
    const id = op.button?.id || newId, at = cur.buttons.findIndex((b) => b.id === id);
    if (at < 0 && cur.buttons.length >= ADD_LIMITS.buttons) return fail(`${ADD_LIMITS.buttons} boutons ajoutés au plus : retire d’abord un ancien.`);
    if (text(op.button?.label, 60).length < 2) return fail('Écris le nom du bouton.');
    if (!cleanTarget(op.button?.to)) return fail('Choisis où mène le bouton : une page du site, ou une adresse complète qui commence par https://');
    const b = cleanButton({ ...op.button, id }); if (!b) return fail('Ce bouton ne peut pas être posé ici.');
    const buttons = [...cur.buttons]; if (at < 0) buttons.push(b); else buttons[at] = b;
    return { adds: { ...cur, buttons }, id };
  }
  if (op?.op === 'retirer') return { adds: { ...cur, buttons: cur.buttons.filter((b) => b.id !== op.id) } };
  if (op?.op === 'voir') {
    if (!knownKey(op.key)) return fail('Cet élément n’existe pas (ou plus) dans le site.');
    if (!canRestrict(op.key)) return fail('Cet élément est indispensable : tout le monde doit le voir.');
    if (!KEYS.includes(op.level)) return fail('Choix inconnu.');
    const see = { ...cur.see }; if (op.level === 'tous') delete see[op.key]; else { if (!see[op.key] && Object.keys(see).length >= ADD_LIMITS.see) return fail('Trop d’éléments réservés : remets-en un pour tout le monde.'); see[op.key] = { level: op.level, name: text(op.name, 60) || op.key }; }
    return { adds: { ...cur, see } };
  }
  return fail('Demande inconnue.');
}
const sees = (level, who) => level === 'tous' || who === 'admin' || (level === 'comptes' && who === 'comptes');
/** Ce que reçoit une personne (who : admin, comptes ou visiteur). L'administrateur reçoit tout. */
export function viewAdds(raw, who) {
  const a = cleanAdds(raw);
  return { buttons: a.buttons.filter((b) => sees(b.level, who)).map((b) => { if (who === 'admin') return b; const { level, ...x } = b; return x; }), hide: Object.entries(a.see).filter(([, v]) => !sees(v.level, who)).map(([k]) => k), ...(who === 'admin' ? { see: a.see } : {}) };
}
