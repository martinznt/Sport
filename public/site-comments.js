// site-comments.js — 23/12/2026 : commentaires de l'administrateur sur les pages du site (« Modifier le site », comme dans
// le Livre de recettes : « proposer des commentaires » partout, y compris sur une séance et pendant la séance).
// Module pur partagé par le serveur (contrôle de ce qui est enregistré) et par l'écran. Un commentaire ne change jamais le vrai site :
// c'est une note, rangée par page, qu'on peut copier pour la donner à Claude. Enregistrés par compte administrateur.
import { adresseActuelle } from './catchup.js';

export const COMMENT_TAGS = [['derange', 'Me dérange'], ['a-changer', 'À changer'], ['idee', 'Idée'], ['bien', 'C’est bien']];
export const COMMENT_STATUTS = [['ouvert', 'Ouvert'], ['traite', 'Traité'], ['a-revoir', 'À revoir']];
export const COMMENT_LIMITS = { comments: 200, note: 600, element: 80 };
const TAG_KEYS = new Set(COMMENT_TAGS.map((t) => t[0])), STATUT_KEYS = new Set(COMMENT_STATUTS.map((t) => t[0]));
const clean = (v, n) => String(v == null ? '' : v).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').replace(/[<>]/g, '').trim().slice(0, n);
/** Clé d'une page : « #/tab/sub » (adresse), ou « seance » (fiche d'une séance), ou « player » (séance en cours). */
const PAGE_RE = /^(#\/[A-Za-z]+\/[A-Za-z0-9_-]*|seance|player)$/;

export const emptyComments = () => ({ v: 1, list: [] });
/** Rend la liste sûre : types, tailles, valeurs permises. Ne lève jamais d'erreur. */
export function sanitizeComments(o) {
  const out = emptyComments(), seen = new Set();
  for (const c of Array.isArray(o?.list) ? o.list : []) {
    if (!c || typeof c !== 'object' || out.list.length >= COMMENT_LIMITS.comments) continue;
    const id = String(c.id || ''), page = adresseActuelle(String(c.page || '')), note = clean(c.note, COMMENT_LIMITS.note);
    if (!/^c-[a-z0-9]{4,12}$/.test(id) || seen.has(id) || !PAGE_RE.test(page) || !note) continue;
    seen.add(id);
    const at = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(String(c.at)) ? String(c.at).slice(0, 24) : '';
    out.list.push({ id, page, tag: TAG_KEYS.has(c.tag) ? c.tag : 'idee', statut: STATUT_KEYS.has(c.statut) ? c.statut : 'ouvert', element: clean(c.element, COMMENT_LIMITS.element), note, at });
  }
  return out;
}
export const newCommentId = (rand = Math.random, now = Date.now) => `c-${now().toString(36).slice(-5)}${Math.floor(rand() * 1296).toString(36).padStart(2, '0')}`;

/** Le texte « pour Claude » : les commentaires ouverts, rangés par page, prêts à coller. `label(page)` donne le nom d'une page. */
export function commentsToMarkdown(o, label = (p) => p) {
  const { list } = sanitizeComments(o), tag = Object.fromEntries(COMMENT_TAGS), st = Object.fromEntries(COMMENT_STATUTS);
  const L = ['# Commentaires sur le site', '', 'Rien de ceci n’est encore dans le site. Ce sont des remarques à traiter, page par page.', ''];
  const pages = [...new Set(list.map((c) => c.page))];
  for (const p of pages) {
    L.push(`## ${label(p)}`, '');
    for (const c of list.filter((x) => x.page === p)) L.push(`- **${c.id}** (${tag[c.tag]}, ${st[c.statut]})${c.element ? ` · ${c.element}` : ''} : ${c.note}`);
    L.push('');
  }
  if (!list.length) L.push('(Aucun commentaire pour l’instant.)', '');
  return L.join('\n');
}
