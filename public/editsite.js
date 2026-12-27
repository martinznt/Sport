// editsite.js — 23/12/2026 (Martin : « je veux que ce soit partout que on puisse modifier le site et proposer des commentaires »).
// Pour un administrateur seulement : un bouton ✏️ « Modifier le site » flottant sur CHAQUE page, y compris la fiche d'une séance et la
// séance en cours. Il ouvre un petit menu : commentaire sur cette page, mes commentaires, modifier les textes ici, modifier la mise en
// page (si la page le permet), voir cette page dans le Plan du site. Les commentaires sont des notes personnelles de l'administrateur :
// ils ne changent jamais le vrai site (enregistrés par compte, clé additive « admin:comments:<compte> »).
import { h, openSheet, closeSheet, toast, ask } from './ui.js';
import { S, ACT, SUBMIT, DEFAULT_SETTINGS, adminSite, setAdminSite, api, go, render } from './state.js';
import { globalItems } from './global.js';
import { FEATURES } from './layout.js';
import { COMMENT_TAGS, COMMENT_STATUTS, COMMENT_LIMITS, sanitizeComments, newCommentId, commentsToMarkdown } from './site-comments.js';
import { BASE_PLAN } from './site-plan.js';
import { linkEditor } from './editsite-adds.js';
import { loadGlobal } from './content.js';

const isAdmin = () => !!S.user?.isAdmin && !S.user?.guest;
const TAG = Object.fromEntries(COMMENT_TAGS), STATUT = Object.fromEntries(COMMENT_STATUTS);
const E = () => (S.admin.edit ||= { list: [], loaded: false, error: '', page: '', element: '' });

/** La page affichée : la séance en cours, la fiche d'une séance, ou l'adresse « #/onglet/rubrique ». */
export function currentPageKey() {
  if (document.getElementById('player')?.classList.contains('open')) return 'player';
  if (S.tab === 'library' && S.sub.library === 'seance') return 'seance';
  return `#/${S.tab}/${S.sub[S.tab] || ''}`.replace(/\/$/, '/');
}
const pages = () => BASE_PLAN.rubriques.flatMap((r) => r.pages);
export const pageLabel = (key) => pages().find((p) => p.key === key)?.titre || (key.startsWith('#/') ? key.slice(2).replace('/', ' › ') : key);
export const commentsFor = (key) => E().list.filter((c) => c.page === key);

/* Hors connexion : une copie des commentaires est gardée sur cet appareil (par compte, jamais de secret). Un changement fait sans réseau reste
   là, marqué « à envoyer », et part au retour du réseau (le serveur reste juge : il nettoie et refuse ce qui n'est pas permis). */
const localKey = () => `sea:commentaires-admin:${S.user?.id || ''}`;
function readLocal() { try { const v = JSON.parse(localStorage.getItem(localKey()) || 'null'); return v && typeof v === 'object' ? { list: sanitizeComments({ list: v.list }).list, pending: !!v.pending } : null; } catch { return null; } }
function writeLocal(list, pending) { try { localStorage.setItem(localKey(), JSON.stringify({ list, pending })); } catch { /* stockage plein : pas grave */ } }
const offlineErr = (err) => !!err && (err.offline || navigator.onLine === false);
/** Une lecture déjà en route est partagée : répondre « fini » tout de suite faisait redessiner le Plan du site sans fin (page bloquée, 25/12). */
let reading = null;
export function loadComments(force = false) { return reading ||= readComments(force).finally(() => { reading = null; }); }
async function readComments(force) {
  const e = E(), owner = S.user?.id;
  if (e.loaded && !force) return;
  try {
    const r = await api('GET', '/api/admin/comments'), local = readLocal();
    if (S.user?.id === owner) {
      e.loaded = true; e.error = '';
      if (local?.pending) { e.list = local.list; flush(); } else { e.list = sanitizeComments(r.comments).list; writeLocal(e.list, false); } // un envoi en attente passe avant le serveur
    }
  } catch (err) {
    const local = readLocal();
    if (local) { e.list = local.list; e.loaded = true; e.error = ''; e.device = local.pending; } else e.error = offlineErr(err) ? 'Connexion requise pour lire tes commentaires la première fois.' : err.message;
  }
}
async function flush() {
  const e = E();
  try { const r = await api('PUT', '/api/admin/comments', { comments: { v: 1, list: e.list } }); e.list = sanitizeComments(r.comments).list; writeLocal(e.list, false); e.device = false; return true; }
  catch (err) { if (offlineErr(err)) { e.device = true; return true; } toast(err.message, 4500, 'bad'); return false; }
}
async function saveComments() {
  const e = E(), prev = readLocal();
  writeLocal(e.list, true); // d'abord sur l'appareil : rien ne se perd si le réseau manque
  const ok = await flush();
  if (!ok) { if (prev) writeLocal(prev.list, prev.pending); else try { localStorage.removeItem(localKey()); } catch { /* ignore */ } } // refusé par le serveur : on ne renverra pas ce qu'il a refusé
  if (ok && e.device) toast('Gardé sur cet appareil : envoyé au retour du réseau.', 4000);
  return ok;
}
addEventListener('online', () => { const l = readLocal(); if (l?.pending && isAdmin()) { E().list = l.list; flush(); } });

/* ───────── Site admin (Martin, 23/12) ─────────
   Un bouton des Paramètres fait entrer dans le « site admin » : le site tel que le voit un nouveau compte (apparence, mise en page et niveau
   d'aide par défaut), avec deux boutons dans la barre du haut, jamais par-dessus la page : ✕ quitter (ou ← quand on vient du Plan) et ✏️ modifier.
   Pendant une séance, le ✏️ est avec les outils du haut de l'écran (player.js). */
const FROM_PLAN = 'sea:site-admin-plan';
const fromPlan = () => { try { return sessionStorage.getItem(FROM_PLAN) === '1'; } catch { return false; } };
const setFromPlan = (on) => { try { if (on) sessionStorage.setItem(FROM_PLAN, '1'); else sessionStorage.removeItem(FROM_PLAN); } catch { /* ignore */ } };
/** Réglages d'un nouveau compte : ceux de l'app, puis ceux choisis par un administrateur. */
export const siteDefaults = () => ({ ...DEFAULT_SETTINGS, ...(globalItems().find((g) => g.kind === 'defaults' && g.id === 'settings' && !g.hidden)?.data?.settings || {}) });
/** Site admin (26/12, Martin) : l'administrateur garde l'affichage de son compte (thème, couleurs, police…). Seule la mise en page de base est montrée. */
export function syncSiteView() {
  const sea = window.__sea, on = adminSite(); if (!sea) return;
  if (sea.force) { sea.force = null; sea.apply(); }
  document.body.classList.toggle('siteadmin', on);
}
export function adminBar() {
  // 27/12 (Martin) : un seul bouton « Modifier » sur chaque page, sans « Entrer dans le site admin » avant : il entre dans le site admin et allume ✏️ sur la page où l'on est.
  if (!adminSite()) return isAdmin() && !S.player ? h`<span id="penentry"><button class="ab pen" data-act="editHere" aria-label="Modifier cette page : touche ensuite un élément" title="Modifier cette page">✏️</button></span>` : '';
  const onPlan = S.tab === 'settings' && S.sub.settings === 'plan', busy = S.textMode || S.lay;
  return h`<span id="adminbar" role="group" aria-label="Site admin">
    ${fromPlan() && !onPlan ? h`<button class="ab" data-act="sitePlanBack" aria-label="Revenir au Plan du site" title="Revenir au Plan">←</button>` : h`<button class="ab" data-act="siteLeave" aria-label="Quitter le site admin" title="Quitter le site admin">✕</button>`}
    ${busy ? '' : h`<button class="ab pen${S.eltMode ? ' on' : ''}" data-act="editMenu" aria-pressed="${!!S.eltMode}" aria-label="${S.eltMode ? 'Finir la modification de cette page' : 'Modifier cette page : touche ensuite un élément'}" title="Modifier cette page">✏️</button>`}</span>`;
}
ACT.siteEnter = () => { if (!isAdmin()) return; setAdminSite(true); setFromPlan(false); closeSheet(); go('home', 'dash'); render(); toast('Site admin : ✏️ en haut pour modifier la page, ✕ pour quitter.', 4000); };
ACT.siteLeave = async () => {
  if (S.lay && !(await ask('Quitter le site admin ?', { ok: 'Quitter', detail: 'La mise en page en cours de modification sera perdue.' }))) return;
  if (S.lay) S.lay = null;
  if (S.textMode) ACT.textModeOff();
  ACT.eltOff();
  setAdminSite(false); setFromPlan(false); closeSheet(); go('settings', 'main'); render(); toast('Tu as retrouvé tes propres réglages.');
};
/** Depuis le Plan : ouvrir la vraie page dans le site admin, avec la flèche ← en haut à gauche. */
export function enterPage(key, route) {
  if (!isAdmin()) return;
  let to = route;
  if (key === 'seance') { const s = (S.seances?.items || []).find((x) => !x.archived); if (!s) { toast('Crée d’abord une séance : sa fiche s’ouvrira ici.', 4000); return; } to = `#/library/seance/${encodeURIComponent(s.id)}`; }
  if (!to) { toast('Lance une séance : le bouton ✏️ est aussi pendant la séance.', 4500); if (key !== 'player') return; to = '#/library/seances'; }
  setAdminSite(true); setFromPlan(true); closeSheet();
  if (location.hash === to) render(); else location.hash = to;
}
ACT.sitePlanBack = async () => {
  if (S.lay && !(await ask('Revenir au Plan ?', { ok: 'Revenir', detail: 'La mise en page en cours de modification sera perdue.' }))) return;
  if (S.lay) S.lay = null;
  if (S.textMode) ACT.textModeOff();
  ACT.eltOff();
  setFromPlan(false); closeSheet(); go('settings', 'plan'); render();
};

/* ───────── Menu ───────── */
function menu() {
  const key = currentPageKey(), n = commentsFor(key).length, inPlayer = key === 'player';
  const canLay = !inPlayer && !!FEATURES[S.tab] && key !== 'seance';
  return h`<div class="stack" data-edit-menu><h2 style="margin:0">✏️ Modifier le site</h2>
    <p class="small muted">Page : <b>${pageLabel(key)}</b>. Ici, rien ne change tant que tu n’as pas enregistré.</p>
    <form data-submit="editQuick" class="row" data-edit-quick><input class="input grow" name="note" maxlength="${COMMENT_LIMITS.note}" placeholder="Une idée sur cette page…" aria-label="Une idée sur cette page" required><button class="btn pri">💡 Noter</button></form>
    <button class="btn" data-act="eltOn">👆 Choisir un élément : qui y a accès, une idée, un bouton à côté</button>
    ${inPlayer ? h`<button class="btn" data-act="addItem" data-id="texte">➕ Ajouter un texte (en notes)</button><button class="btn" data-act="addItem" data-id="schema">➕ Ajouter un schéma (en notes)</button>` : key === 'seance' ? '' : h`<button class="btn" data-act="addNew">➕ Ajouter un bouton sur cette page</button><button class="btn" data-act="addItem" data-id="reglage">➕ Ajouter un réglage</button><button class="btn" data-act="addItem" data-id="texte">➕ Ajouter un texte</button><button class="btn" data-act="addItem" data-id="schema">➕ Ajouter un schéma</button>`}
    <button class="btn" data-act="editCommentNew">💬 Ajouter un commentaire détaillé</button>
    <button class="btn" data-act="editCommentsOpen">📋 Mes commentaires${n ? ` sur cette page (${n})` : ''}</button>
    <button class="btn" data-act="textModeHere">✏️ Modifier les textes de cette page</button>
    ${canLay ? h`<button class="btn" data-act="editLayoutHere">🧩 Modifier la mise en page de cette page</button>` : ''}
    ${inPlayer ? '' : h`<button class="btn" data-act="tabsEdit">🧭 Modifier la barre du bas</button>
    <button class="btn" data-act="setSub" data-id="aEdit">🧰 Tous les outils (séances, exercices, annonces, icônes…)</button>
    <button class="btn" data-act="editPlanOpen">🗺️ Voir cette page dans le Plan du site</button>`}
    <button class="btn ghost" data-act="closeSheet">Fermer</button></div>`;
}
ACT.editMore = () => { ACT.eltOff?.(); loadComments(); openSheet(menu()); };
/* 26/12 (Martin) : ✏️ active tout de suite la modification de la page où l'on est (on touche un élément, un cercle d'outils apparaît) ; retoucher ✏️ en sort.
   Pendant une séance, ✏️ garde son menu (texte et schéma seulement). */
ACT.editHere = () => { if (!isAdmin()) return; setAdminSite(true); setFromPlan(false); closeSheet(); render(); ACT.eltOn(); };
ACT.editStart = () => { if (!isAdmin()) return; setAdminSite(true); setFromPlan(false); closeSheet(); go('home', 'dash'); render(); ACT.eltOn(); };
ACT.editMenu = () => { if (S.eltMode) ACT.eltOff(); else ACT.eltOn(); }; // 27/12 : partout pareil, même pendant une séance (plus de menu avant de modifier)
ACT.textModeHere = () => { closeSheet(); ACT.textModeOn({ dataset: { here: '1' } }); if (!document.getElementById('player')?.classList.contains('open')) render(); }; // séance en cours : elle continue, les touchers réécrivent seulement
ACT.editLayoutHere = () => { closeSheet(); ACT.layEdit(); };

/* ───────── Commentaires ───────── */
function form() {
  const e = E(), key = e.page || currentPageKey();
  return h`<form data-submit="editCommentSave" class="stack"><h2 style="margin:0">💬 Commentaire</h2>
    <p class="small muted">Page : <b>${pageLabel(key)}</b></p>
    <fieldset class="stack" style="border:0;padding:0;margin:0"><legend class="small">Ce que tu veux dire</legend>
      <div class="row wrapf">${COMMENT_TAGS.map(([k, t], i) => h`<label class="chip"><input type="radio" name="tag" value="${k}"${i === 1 ? ' checked' : ''}> ${t}</label>`)}</div></fieldset>
    <label>Ton commentaire<textarea name="note" rows="4" maxlength="${COMMENT_LIMITS.note}" required placeholder="Ce qui te dérange, ce que tu voudrais, ce qui est bien…"></textarea></label>
    <label>À quel endroit ? (facultatif)<input name="element" maxlength="${COMMENT_LIMITS.element}" placeholder="Par exemple : le bouton Terminer"></label>
    <div class="grid2"><button class="btn pri">Enregistrer</button><button type="button" class="btn" data-act="closeSheet">Annuler</button></div></form>`;
}
ACT.editCommentNew = () => { E().page = currentPageKey(); openSheet(form()); };
async function addComment(note, tag, element, page) {
  const e = E(), before = e.list;
  await loadComments();
  e.list = [...e.list, { id: newCommentId(), page: page || currentPageKey(), tag, statut: 'ouvert', element, note, at: new Date().toISOString() }];
  if (await saveComments()) return true;
  e.list = before; return false;
}
SUBMIT.editCommentSave = async (f) => {
  const e = E(), d = new FormData(f), note = String(d.get('note') || '').trim();
  if (!note) return;
  if (await addComment(note, String(d.get('tag') || 'idee'), String(d.get('element') || ''), e.page || currentPageKey())) { closeSheet(); toast('Commentaire enregistré'); }
};
/* Une idée en deux touches : ✏️, puis écrire et « Noter ». */
SUBMIT.editQuick = async (f) => {
  const note = String(new FormData(f).get('note') || '').trim();
  if (!note) return;
  if (await addComment(note, 'idee', '', currentPageKey())) { closeSheet(); toast('Idée notée sur cette page'); }
};
linkEditor({ page: currentPageKey, label: pageLabel, idea: (note, element) => addComment(note, 'idee', element, currentPageKey()), reload: loadGlobal });
function listSheet(all) {
  const e = E(), key = e.page || currentPageKey(), rows = all ? e.list.slice().sort((a, b) => pageLabel(a.page).localeCompare(pageLabel(b.page), 'fr') || (a.at < b.at ? -1 : 1)) : e.list.filter((c) => c.page === key);
  return h`<div class="stack" data-edit-comments><h2 style="margin:0">📋 ${all ? 'Tous mes commentaires' : 'Commentaires de cette page'}</h2>
    ${e.error ? h`<p class="err small">${e.error}</p>` : ''}
    ${rows.length ? rows.map((c) => h`<div class="card flat stack" data-comment="${c.id}"><div class="row between wrapf"><b class="small">${TAG[c.tag]} · ${STATUT[c.statut]}</b>${all ? h`<span class="tiny muted">${pageLabel(c.page)}</span>` : ''}</div>
        ${c.element ? h`<p class="tiny muted">${c.element}</p>` : ''}<p class="small">${c.note}</p>
        <div class="row wrapf"><button class="btn sm" data-act="editCommentToggle" data-id="${c.id}">${c.statut === 'traite' ? '↩️ Rouvrir' : '✅ C’est traité'}</button><button class="btn sm" data-act="editCommentToPlan" data-id="${c.id}">🗺️ En faire une carte du Plan</button><button class="btn sm danger" data-act="editCommentDelete" data-id="${c.id}">🗑️ Supprimer</button></div></div>`) : h`<p class="small muted">Aucun commentaire${all ? '' : ' sur cette page'} pour l’instant.</p>`}
    <div class="row wrapf"><button class="btn" data-act="editCommentsCopy">📋 Copier tout pour Claude</button>${all ? h`<button class="btn" data-act="editCommentsOpen">Cette page seulement</button>` : h`<button class="btn" data-act="editCommentsAll">Toutes les pages</button>`}<button class="btn ghost" data-act="closeSheet">Fermer</button></div></div>`;
}
ACT.editCommentsOpen = async () => { E().page = currentPageKey(); await loadComments(); openSheet(listSheet(false)); };
ACT.editCommentsAll = async () => { await loadComments(); openSheet(listSheet(true)); };
ACT.editCommentToggle = async (el) => {
  const e = E(), c = e.list.find((x) => x.id === el.dataset.id); if (!c) return;
  const before = e.list; e.list = e.list.map((x) => (x === c ? { ...x, statut: c.statut === 'traite' ? 'ouvert' : 'traite' } : x));
  if (await saveComments()) openSheet(listSheet(false)); else e.list = before;
};
ACT.editCommentDelete = async (el) => {
  const e = E(); if (!(await ask('Supprimer ce commentaire ?', { ok: 'Supprimer', danger: true }))) return;
  const before = e.list; e.list = e.list.filter((x) => x.id !== el.dataset.id);
  if (await saveComments()) openSheet(listSheet(false)); else e.list = before;
};
ACT.editCommentsCopy = async () => {
  try { await navigator.clipboard.writeText(commentsToMarkdown({ list: E().list }, pageLabel)); toast('Commentaires copiés'); } catch { toast('Copie impossible ici : sélectionne le texte à la main.', 4000); }
};
