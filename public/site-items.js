/* « Modifier le site » : ce que l'administrateur peut POSER sur une page, en plus des boutons (25 déc. 2026, demande de Martin) :
   un réglage (interrupteur ou choix), un texte, un schéma. Et pour qui : tout le monde, avec un compte, des rôles et des personnes
   choisis, ou les administrateurs seulement.
   Module PUR, sans aucune dépendance. MÊME FICHIER dans le Livre de recettes (public/js/core/site-items.js) et dans le site Sport
   (public/site-items.js) : changer l'un, recopier dans l'autre (test : « mêmes fichiers dans les deux sites »). */

/** Ce que l'on peut poser : [clé, nom, explication]. */
export const ITEM_KINDS = [
  ['reglage', 'Un réglage', 'Un interrupteur ou un choix que chaque personne règle pour elle.'],
  ['texte', 'Un texte', 'Une note, une astuce ou une consigne écrite sur la page.'],
  ['schema', 'Un schéma', 'Des cases reliées par des flèches : les étapes, le chemin.'],
];
/** Public d'un élément : [clé, nom, explication]. « choisis » = les administrateurs, plus les rôles et les personnes nommés. */
export const WHO_LEVELS = [
  ['tous', 'Tout le monde', 'Les comptes et les visiteurs.'],
  ['comptes', 'Avec un compte', 'Pas les visiteurs.'],
  ['choisis', 'Personnes choisies', 'Les administrateurs, plus les rôles et les personnes que tu nommes.'],
  ['admin', 'Administrateurs', 'Toi et les autres administrateurs seulement.'],
];
export const TONES = [['note', 'Note'], ['astuce', 'Astuce'], ['attention', 'Attention']];
export const ITEM_LIMITS = { items: 60, label: 40, note: 90, body: 600, options: 8, option: 30, steps: 12, step: 40, stepNote: 80, roles: 20, people: 30, cat: 30 };

const text = (v, n) => String(v ?? '').replace(/[\u0000-\u001F\u007F<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);
/** Texte sur plusieurs lignes (les retours à la ligne restent). */
const para = (v, n) => String(v ?? '').replace(/\r/g, '').replace(/[\u0000-\u0009\u000B-\u001F\u007F<>]/g, ' ').replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim().slice(0, n);
const KEYS = WHO_LEVELS.map((w) => w[0]);

/** Public : { level, roles, people }. Les listes ne servent qu'avec « choisis ». Sans choix valable : les administrateurs seulement. */
export function cleanWho(raw) {
  const r = raw && typeof raw === 'object' ? raw : {};
  const level = KEYS.includes(r.level) ? r.level : 'admin';
  const list = (v, re, max) => [...new Set((Array.isArray(v) ? v : []).map((x) => String(x ?? '')).filter((x) => re.test(x)))].slice(0, max);
  if (level !== 'choisis') return { level, roles: [], people: [] };
  return { level, roles: list(r.roles, /^[a-z0-9][a-z0-9_-]{0,30}$/, ITEM_LIMITS.roles), people: list(r.people, /^[a-z0-9][a-z0-9_.-]{0,39}$/, ITEM_LIMITS.people) };
}
/** Celui qui regarde : { kind: 'admin' | 'comptes' | 'visiteur', user, roles: [id] }. Une simple chaîne est acceptée (sans rôle ni nom). */
export function viewerOf(v) {
  if (typeof v === 'string') return { kind: v === 'admin' || v === 'comptes' ? v : 'visiteur', user: '', roles: [] };
  const o = v && typeof v === 'object' ? v : {};
  return { kind: o.kind === 'admin' || o.kind === 'comptes' ? o.kind : 'visiteur', user: String(o.user || ''), roles: (Array.isArray(o.roles) ? o.roles : []).map((r) => String(r?.id ?? r)) };
}
/** Cette personne voit-elle un élément qui a ce public ? L'administrateur voit tout. */
export function whoSees(who, viewer) {
  const w = cleanWho(who); const v = viewerOf(viewer);
  if (v.kind === 'admin' || w.level === 'tous') return true;
  if (v.kind !== 'comptes') return false;
  if (w.level === 'comptes') return true;
  if (w.level === 'choisis') return w.people.includes(v.user) || v.roles.some((r) => w.roles.includes(r));
  return false;
}
/** Public en mots, pour l'écran. `names` : { roleId: nom }. */
export function whoText(who, names = {}) {
  const w = cleanWho(who); const base = (WHO_LEVELS.find(([k]) => k === w.level) || WHO_LEVELS[3])[1];
  if (w.level !== 'choisis') return base;
  const parts = [...w.roles.map((r) => names[r] || r), ...w.people];
  return parts.length ? `${base} : ${parts.join(', ')}` : `${base} (aucune pour l’instant : seuls les administrateurs le voient)`;
}

const clampIndex = (v, n) => { const i = Number.parseInt(v, 10); return Number.isInteger(i) && i >= 0 && i < n ? i : 0; };
/** Un élément posé. `pageOk(page)` : cette page existe-t-elle ? `afterOk(id)` : l'élément repère existe-t-il ? */
/** Écrans de travail (cuisine, séance) : seuls un texte ou un schéma, rangés dans une liste repliée « Notes du site », jamais devant l'étape ou le chrono. */
export const FOCUS_PAGES = ['cook', 'player'];
export const isFocusPage = (p) => FOCUS_PAGES.includes(p);
export function cleanItem(raw, { pageOk = () => true, afterOk = () => true } = {}) {
  if (!raw || typeof raw !== 'object' || !ITEM_KINDS.some(([k]) => k === raw.kind)) return null;
  const it = {
    id: /^i-[a-z0-9]{4,16}$/.test(raw.id || '') ? raw.id : '', kind: raw.kind,
    page: typeof raw.page === 'string' && pageOk(raw.page) ? raw.page : '',
    where: ['haut', 'bas', 'apres'].includes(raw.where) ? raw.where : 'bas', after: '',
    label: text(raw.label, ITEM_LIMITS.label), note: text(raw.note, ITEM_LIMITS.note), ...cleanWho(raw),
  };
  if (isFocusPage(it.page)) { if (it.kind === 'reglage') return null; it.where = 'bas'; }
  if (it.where === 'apres') { if (typeof raw.after === 'string' && raw.after && afterOk(raw.after)) it.after = raw.after; else it.where = 'bas'; }
  if (!it.id || !it.page) return null;
  if (it.kind === 'reglage') {
    if (it.label.length < 2) return null;
    it.type = raw.type === 'choix' ? 'choix' : 'onoff'; it.cat = text(raw.cat, ITEM_LIMITS.cat);
    if (it.type === 'choix') {
      it.options = [...new Set((Array.isArray(raw.options) ? raw.options : []).map((o) => text(o, ITEM_LIMITS.option)).filter((o) => o.length > 0))].slice(0, ITEM_LIMITS.options);
      if (it.options.length < 2) return null;
      it.def = String(clampIndex(raw.def, it.options.length));
    } else it.def = raw.def === 'on' ? 'on' : 'off';
  } else if (it.kind === 'texte') {
    it.body = para(raw.body, ITEM_LIMITS.body); it.tone = TONES.some(([k]) => k === raw.tone) ? raw.tone : 'note';
    if (it.body.length < 2) return null;
  } else {
    if (it.label.length < 2) return null;
    it.dir = raw.dir === 'droite' ? 'droite' : 'bas';
    it.steps = (Array.isArray(raw.steps) ? raw.steps : []).map((s) => ({ t: text(s?.t, ITEM_LIMITS.step), note: text(s?.note, ITEM_LIMITS.stepNote) })).filter((s) => s.t.length > 0).slice(0, ITEM_LIMITS.steps);
    if (it.steps.length < 2) return null;
  }
  return it;
}
export function cleanItems(raw, opts) {
  const ids = new Set(); const out = [];
  for (const x of Array.isArray(raw) ? raw : []) { const it = cleanItem(x, opts); if (it && !ids.has(it.id) && out.length < ITEM_LIMITS.items) { ids.add(it.id); out.push(it); } }
  return out;
}
/** Pourquoi un élément est refusé, en français (pour montrer la bonne erreur à l'administrateur). */
export function itemProblem(raw, opts) {
  if (!raw || typeof raw !== 'object' || !ITEM_KINDS.some(([k]) => k === raw.kind)) return 'Choisis ce que tu poses : un réglage, un texte ou un schéma.';
  if (!(typeof raw.page === 'string' && (opts?.pageOk || (() => true))(raw.page))) return 'On ne peut pas poser cela sur cette page.';
  if (raw.kind === 'reglage') {
    if (isFocusPage(raw.page)) return 'Pendant la cuisine ou la séance, on ne pose qu’un texte ou un schéma, pour ne rien cacher à l’écran.';
    if (text(raw.label, 60).length < 2) return 'Écris le nom du réglage.';
    if (raw.type === 'choix' && new Set((Array.isArray(raw.options) ? raw.options : []).map((o) => text(o, ITEM_LIMITS.option)).filter(Boolean)).size < 2) return 'Un choix demande au moins deux possibilités.';
  } else if (raw.kind === 'texte') {
    if (para(raw.body, 2000).length < 2) return 'Écris le texte.';
  } else {
    if (text(raw.label, 60).length < 2) return 'Écris le titre du schéma.';
    if ((Array.isArray(raw.steps) ? raw.steps : []).filter((s) => text(s?.t, 60).length > 0).length < 2) return 'Un schéma demande au moins deux cases.';
  }
  return 'Cet élément ne peut pas être posé ainsi.';
}
/** Une demande de l'administrateur sur la liste. Renvoie { items, id } ou { error }. */
export function changeItems(prev, op, opts = {}) {
  const cur = cleanItems(prev, opts); const fail = (error) => ({ error });
  if (op?.op === 'element') {
    const id = op.item?.id || opts.newId || ''; const known = cur.findIndex((i) => i.id === id);
    if (known < 0 && cur.length >= ITEM_LIMITS.items) return fail(`${ITEM_LIMITS.items} éléments ajoutés au plus : retire d’abord un ancien.`);
    const it = cleanItem({ ...op.item, id }, opts); if (!it) return fail(itemProblem(op.item, opts));
    if (known >= 0 && cur[known].kind !== it.kind) return fail('On ne change pas le genre d’un élément : retire-le et pose-en un autre.');
    const items = [...cur]; if (known < 0) items.push(it); else items[known] = it;
    return { items, id };
  }
  if (op?.op === 'retirer-element') return { items: cur.filter((i) => i.id !== op.id) };
  return fail('Demande inconnue.');
}
/** Ce que reçoit une personne : ses éléments (sans la liste des destinataires, sauf pour l'administrateur). */
export function viewItems(items, viewer, opts) {
  const v = viewerOf(viewer);
  return cleanItems(items, opts).filter((i) => whoSees(i, v)).map((i) => (v.kind === 'admin' ? i : { ...i, level: undefined, roles: undefined, people: undefined }));
}

/* ── Valeurs des réglages posés : chaque personne règle pour elle ── */
export const defaultValue = (item) => (item.kind === 'reglage' ? String(item.def ?? (item.type === 'choix' ? '0' : 'off')) : '');
/** Une valeur permise pour ce réglage, ou null. */
export function cleanValue(item, v) {
  if (!item || item.kind !== 'reglage') return null;
  if (item.type === 'choix') { const i = Number.parseInt(v, 10); return Number.isInteger(i) && i >= 0 && i < (item.options || []).length ? String(i) : null; }
  return v === 'on' || v === true ? 'on' : v === 'off' || v === false ? 'off' : null;
}
/** Toutes les valeurs d'une personne : garde seulement celles de réglages qui existent. */
export function cleanValues(raw, items) {
  const out = {}; const r = raw && typeof raw === 'object' ? raw : {};
  for (const it of Array.isArray(items) ? items : []) { if (it.kind !== 'reglage' || !Object.hasOwn(r, it.id)) continue; const v = cleanValue(it, r[it.id]); if (v !== null) out[it.id] = v; }
  return out;
}
export const valueOf = (item, values) => { const v = values && Object.hasOwn(values, item.id) ? cleanValue(item, values[item.id]) : null; return v ?? defaultValue(item); };
/** Nom de l'attribut posé sur la page : <html data-aj-i-abcd="on">. Le code ajouté plus tard s'en sert. */
export const attrOf = (id) => `data-aj-${String(id).toLowerCase()}`;

/* ── Ordre des ajouts (boutons, réglages, textes, schémas mêlés) ── */
/** Ordre gardé, sans doublon ni inconnu ; les nouveaux ajouts viennent à la fin. */
export function cleanOrder(raw, ids) {
  const have = new Set(ids); const out = [];
  for (const x of Array.isArray(raw) ? raw : []) if (have.has(x) && !out.includes(x)) out.push(x);
  for (const id of ids) if (!out.includes(id)) out.push(id);
  return out;
}
/** Monte ou descend un ajout parmi ceux de son groupe (même page, même place). Renvoie le nouvel ordre, ou null s'il ne peut pas bouger. */
export function moveInOrder(order, group, id, dir) {
  const g = order.filter((x) => group.includes(x)); const i = g.indexOf(id); const j = i + (dir < 0 ? -1 : 1);
  if (i < 0 || j < 0 || j >= g.length) return null;
  const o = [...order]; const a = o.indexOf(id); const b = o.indexOf(g[j]); [o[a], o[b]] = [o[b], o[a]]; return o;
}

/* ── Actions sûres qu'un bouton ajouté peut lancer (au lieu d'ouvrir une page) ── */
/** [clé, nom]. Liste fermée : rien de ce que l'administrateur écrit n'est jamais exécuté. */
export const ADD_ACTIONS = [['imprimer', 'Imprimer cette page'], ['partager', 'Partager le site'], ['copier', 'Copier le lien du site'], ['haut', 'Remonter en haut de la page']];
export const cleanAction = (v) => (ADD_ACTIONS.some(([k]) => k === v) ? v : '');
