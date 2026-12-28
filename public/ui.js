// ui.js — outils d'affichage : gabarits HTML échappés, feuilles (bottom sheets), confirmations, formats.
// RÈGLE : tout contenu passe par h`` qui échappe automatiquement ; raw() n'est utilisé que pour du HTML
// produit par h`` lui-même ou par des générateurs à coordonnées fixes (SVG anatomique, graphiques).

import { plurals } from './units.js';
export class Raw { constructor(s) { this.s = s; } toString() { return this.s; } }
export const raw = (s) => new Raw(String(s));
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const val = (v) => (v instanceof Raw ? v.s : Array.isArray(v) ? v.map(val).join('') : v === false || v == null ? '' : esc(v));
const ARIA_ATTR = /\saria-[a-z]+="$/;
export const h = (strings, ...vals) => new Raw(strings.reduce((out, s, i) => out + s + (i < vals.length ? (typeof vals[i] === 'boolean' && ARIA_ATTR.test(s) ? String(vals[i]) : val(vals[i])) : ''), ''));
export const ICONS = {
  home: 'M3 10l9-7 9 7M5 9v12h5v-7h4v7h5V9',
  progress: 'M4 4v16h16M7 14l4-5 4 3 5-7',
  library: 'M12 5v15M12 5C9 3 6 3 3 4v15c3-1 6-1 9 1 3-2 6-2 9-1V4c-3-1-6-1-9 1',
  profile: 'M12 3a4 4 0 1 0 0 8 4 4 0 1 0 0-8M4 21v-2a8 8 0 0 1 16 0v2',
  settings: 'M4 6h6m4 0h6M10 3v6M4 12h11m4 0h1M15 9v6M4 18h3m4 0h9M7 15v6',
  display: 'M12 3v2m0 14v2M3 12h2m14 0h2M5.6 5.6 7 7m10 10 1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4M12 7a5 5 0 1 0 0 10 5 5 0 1 0 0-10',
  session: 'M8 4l12 8-12 8z',
  notifs: 'M5 17h14l-2-3V9a5 5 0 0 0-10 0v5zM10 21h4M12 2v2',
  data: 'M12 3v12m-4-4 4 4 4-4M4 15v6h16v-6',
  help: 'M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20M9 9a3 3 0 0 1 6 0c0 2-3 2-3 4M12 17h.01',
  admin: 'M12 2l8 3v6c0 5-8 11-8 11S4 16 4 11V5zM8 11l3 3 5-5',
  search: 'M10.5 3a7.5 7.5 0 1 0 0 15 7.5 7.5 0 1 0 0-15M16 16l5 5',
  cal: 'M4 6h16v14H4zM4 10h16M8 3v5M16 3v5M8 14h2m4 0h2M8 17h2', // dessiné : l'émoji 📅 affichait « 17 juillet », en anglais
  program: 'M4 6h16v14H4zM4 10h16M8 3v5M16 3v5M8 15l2 2 4-4',
  timer: 'M12 9v4l3 2M12 5a8 8 0 1 0 0 16 8 8 0 1 0 0-16M9 2h6',
  all: 'M4 6h16M4 12h16M4 18h16',
  edit: 'M14 4l6 6M4 16 16 4l4 4L8 20H4z',
  easy: 'M6 3h12v18H6zM9 7h6M9 11h6M9 15h4',
  big: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  contrast: 'M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20M12 2v20M5 6h7M3 10h9M3 14h9M5 18h7',
  cb: 'M12 3a9 9 0 1 0 0 18h2a2 2 0 0 0 0-4h-1a2 2 0 0 1 0-4h3a5 5 0 0 0 5-5c0-3-5-5-9-5M7 10h.01M10 7h.01M15 7h.01',
};
/** Mes dessins (« À ma façon ») à la place de ceux du site : nom → contenu du dessin. Les icônes déjà affichées suivent. */
let MIENNES = new Map();
export function miennes(m) {
  MIENNES = m; if (typeof document === 'undefined') return;
  for (const s of document.querySelectorAll('svg[data-ic]')) s.innerHTML = h`${raw(m.get(s.dataset.ic) || `<path d="${ICONS[s.dataset.ic]}"></path>`)}`.s;
}
/** Icônes de navigation : dessin commun et libellé porté par le bouton. */
export const icon = (name, fallback = '') => ICONS[name] ? h`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" data-ic="${name}">${raw(MIENNES.get(name) || `<path d="${ICONS[name]}"></path>`)}</svg>` : h`${fallback}`;
/** Petit message en italique « Pour …, va dans [rubrique] › [page] » : le chemin est un lien qui y mène directement (8.35). */
/** 8.47.0 (C-32) : le texte des petits messages passe par ce crochet (l'appli y branche les deux unités). */
let hintText = (t) => t;
export const setHintText = (fn) => { hintText = typeof fn === 'function' ? fn : (t) => t; };
export const goHint = (text, path, to) => h`<p class="gohint" data-choice-group="aide"><em>${hintText(text)} <button type="button" class="linkish acc-t" data-act="pathGo" data-to="${to}">${path}</button>.</em></p>`;
export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

/* ───────── Formats ───────── */
export const pad = (n) => String(n).padStart(2, '0');
export const ymd = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const tz = () => new Date().getTimezoneOffset();
export const fmtDate = (t) => new Date(t).toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short' });
export const fmtDay = (t) => new Date(t).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' });
export const fmtDateTime = (t) => new Date(t).toLocaleString('fr-FR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
export function relDate(t, now = Date.now()) {
  const d = Math.round((new Date(now).setHours(0, 0, 0, 0) - new Date(t).setHours(0, 0, 0, 0)) / 86400000);
  if (d === 0) return 'aujourd’hui'; if (d === 1) return 'hier'; if (d === -1) return 'demain';
  if (d > 1 && d < 7) return `il y a ${d} jours`; if (d < -1 && d > -7) return `dans ${-d} jours`;
  return fmtDay(t);
}
export const MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
export const JOURS = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
const frNum = (v) => String(v).replace('.', ',');
export const rng = (a, b) => (a === b ? frNum(a) : `${frNum(a)}–${frNum(b)}`);
export const fmtDur = (s) => { s = Math.max(0, Math.round(s)); const m = Math.floor(s / 60), r = s % 60; return m ? (r ? `${m} min ${r}` : `${m} min`) : `${r} s`; };
export const mmss = (s) => `${Math.floor(s / 60)}:${pad(Math.max(0, s) % 60)}`;
const secTxt = (a, b) => (a >= 120 ? (a === b ? fmtDur(a) : `${fmtDur(a)} à ${fmtDur(b)}`) : rng(a, b) + ' s');
const oneEach = (e) => e.mode !== 'time' && e.repsMax === 1 && e.repsMin === 1;
export const exLine = (e) => `${oneEach(e) && !e.unit && e.sets === 1 ? '1 fois' : oneEach(e) && /^\d/.test(e.unit || '') ? `${e.sets} × ${e.unit}${e.perSide ? ' / côté' : ''}` : oneEach(e) && /^\S+s(?=\s|$)/.test(e.unit || '') ? `${e.sets} ${e.sets > 1 ? e.unit : e.unit.replace(/^(\S+)s(?=\s|$)/, '$1')}` : `${e.sets === 1 && (e.mode === 'time' || e.unit) ? '' : e.sets + ' × '}${e.mode === 'time' ? secTxt(e.secMin, e.secMax) : rng(e.repsMin, e.repsMax) + (e.unit ? ' ' + e.unit : '')}${e.perSide ? ' / côté' : ''}`}${e.rest ? ' · repos ' + fmtDur(e.rest) : ''}${e.load ? ' · ' + e.load : ''}`;

/* ───────── Appui en cours ───────── */
// 8.35 : un redessin différé (aperçu, liste filtrée pendant la frappe) attend que le doigt soit levé. Sinon le bouton
// visé bougeait sous le doigt et le toucher était perdu (« Ajouter à ma séance » descendait quand l'aperçu s'allongeait).
let pressedAt = 0, lastPress = null, shield = null;
if (typeof addEventListener === 'function') {
  addEventListener('pointerdown', (e) => { pressedAt = Date.now(); lastPress = { x: e.clientX, y: e.clientY, t: pressedAt, inWin: !!e.target?.closest?.('#sheet, #dialog') }; }, true);
  const up = () => { setTimeout(() => { pressedAt = 0; }, 0); }; // après le « click » qui suit le relâchement
  addEventListener('pointerup', up, true); addEventListener('pointercancel', up, true);
  // 8.35 : double toucher sur un bouton qui ferme une fenêtre (« Ajouter à ma séance »…) : le second toucher tombait sur
  // le bouton de la page situé dessous (à 768 px, « Préparer des étirements » ouvrait la page Étirements). Juste après
  // la fermeture, le second toucher d'un double toucher (compté 2 par le navigateur) au même endroit est ignoré, une
  // fois ; un nouveau toucher, même au même endroit, passe normalement.
  addEventListener('click', (e) => {
    if (!shield || Date.now() > shield.until) { shield = null; return; }
    if (e.detail < 2 || e.target?.closest?.('#sheet.open, #dialog.open') || Math.abs(e.clientX - shield.x) > 30 || Math.abs(e.clientY - shield.y) > 30) return;
    shield = null; e.preventDefault(); e.stopImmediatePropagation();
  }, true);
}
/** Une fenêtre se ferme après un toucher dans la fenêtre : le second toucher d'un double toucher au même endroit est ignoré. */
function guardBehind() { if (lastPress?.inWin && Date.now() - lastPress.t < 1500) shield = { x: lastPress.x, y: lastPress.y, until: Date.now() + 400 }; }
/** Lance fn tout de suite, ou dès que l'appui en cours est terminé (3 s au plus : un appui long ne bloque rien). */
export function whenReleased(fn) { if (!pressedAt || Date.now() - pressedAt > 3000) return fn(); setTimeout(() => whenReleased(fn), 100); }

/* ───────── Messages et feuilles ───────── */
// Un message reste au moins 1,8 s à l'écran avant d'être remplacé (sinon un « Nouveau badge » effaçait aussitôt
// « Séances exportées… »). 8.35 : les suivants attendent leur tour dans l'ordre (3 au plus, sans doublon) ; avant,
// seul le plus récent était gardé et un message comme « … déjà présent(s) » pouvait être perdu. Une erreur passe tout de suite.
let toastAt = 0;
const toastQ = [];
function nextToast() { toast.q = 0; const x = toastQ.shift(); if (x) toast(...x); }
/** Changement de compte : aucun message en attente de l'autre compte ne s'affiche. */
export function clearToasts() { clearTimeout(toast.q); toast.q = 0; toastQ.length = 0; }
export function toast(msg, ms = 2800, kind = '') {
  msg = plurals(msg);
  const t = $('#toast'); if (!t) return;
  const wait = t.classList.contains('show') && kind !== 'bad' ? toastAt + 1800 - Date.now() : 0;
  if (wait > 0) {
    if (!toastQ.some((x) => x[0] === msg) && t.textContent !== msg) toastQ.push([msg, ms, kind]);
    if (toastQ.length > 3) toastQ.shift();
    if (!toast.q) toast.q = setTimeout(nextToast, wait);
    return;
  }
  t.textContent = msg; t.className = 'show ' + kind; toastAt = Date.now();
  clearTimeout(toast.t); toast.t = setTimeout(() => { t.className = ''; }, ms);
  if (toastQ.length && !toast.q) toast.q = setTimeout(nextToast, 1800);
}
export const buzzOk = () => { try { if (navigator.vibrate && document.documentElement.dataset.haptics !== 'off') navigator.vibrate(12); } catch { /* rien */ } };
let sheetStack = 0;
/* ═════════ Écran redessiné sans sauter : rubriques et position gardées ═════════ */
// Un choix (une couleur, un sport, un créneau…) redessine l'écran. Les rubriques <details> que la personne a ouvertes
// ou fermées ELLE-MÊME (toucher sur le titre) le restent, page par page ; celles que l'app ouvre (créateur, étape…)
// suivent l'app. Rubriques à état propre : .setsec, [data-free], ou un titre avec data-act (l'app gère son état).
// Une fenêtre (#sheet) garde ses rubriques tant qu'elle est ouverte ; rouverte plus tard, elle repart de zéro.
const userOpen = new Map();
// Un titre qui dit le choix en cours change avec lui : `data-detail` donne alors un nom fixe à la rubrique.
const detailText = (d) => d.dataset.detail || (d.querySelector(':scope > summary')?.textContent || '').replace(/\d+/g, '#').replace(/\s+/g, ' ').trim().slice(0, 80);
const scopeOf = (root) => (root.id === 'main' ? 'page:' + (location.hash || '#/').split('?')[0] : root.id === 'player' ? 'player' : 'sheet:' + sheetTitle(root));
function keyOf(root, target) {
  const seen = new Map();
  for (const d of root.querySelectorAll('details')) { const t = detailText(d), n = seen.get(t) || 0; seen.set(t, n + 1); if (d === target) return `${scopeOf(root)}|${t}|${n}`; }
  return '';
}
if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') document.addEventListener('click', (e) => {
  const sm = e.target.closest?.('summary'), d = sm?.parentElement;
  if (!d || d.tagName !== 'DETAILS' || d.matches('.setsec,[data-free]') || sm.matches('[data-act]')) return;
  const root = d.closest('#sheet > .panel') || d.closest('#main') || d.closest('#player'); if (!root) return;
  // À la fin du toucher, avant tout autre geste : écran déjà redessiné = c'est l'app qui a répondu, rien à retenir. Sinon on
  // retient tout de suite (attendre, même un instant, perdait le choix si la page se redessinait juste après).
  const k = keyOf(root, d);
  if (k) window.addEventListener('click', (ev) => { if (ev === e && d.isConnected && !ev.defaultPrevented) { userOpen.set(k, !d.open); if (!d.open) othersShut(root, d); } }, { once: true });
  setTimeout(() => { if (d.isConnected && k) userOpen.set(k, d.open); }, 0);
}, true);
/** Rubriques « une seule ouverte à la fois » (même nom) : en ouvrir une oublie que les autres étaient ouvertes. */
function othersShut(root, d) { if (d.name) for (const o of root.querySelectorAll('details')) if (o !== d && o.name === d.name) { const k = keyOf(root, o); if (userOpen.has(k)) userOpen.set(k, false); } }
/** Ouvre les rubriques qui contiennent un élément (recherche, lien) et s'en souvient, comme si la personne les avait touchées. */
export function openAround(el) {
  const root = el?.closest('#sheet > .panel') || el?.closest('#main'); if (!root) return;
  for (let d = el.closest('details'); d; d = d.parentElement?.closest('details')) { d.open = true; const k = keyOf(root, d); if (k) { userOpen.set(k, true); othersShut(root, d); } }
}
/** Réapplique les rubriques ouvertes ou fermées par la personne sur cet écran (après un rendu). */
export function restoreUserDetails(root) {
  if (!root || !userOpen.size) return;
  const seen = new Map(), scope = scopeOf(root);
  for (const d of root.querySelectorAll('details')) {
    const t = detailText(d), n = seen.get(t) || 0; seen.set(t, n + 1);
    if (d.matches('.setsec,[data-free]')) continue;
    const k = `${scope}|${t}|${n}`; if (userOpen.has(k) && d.open !== userOpen.get(k)) d.open = userOpen.get(k);
  }
}
const sheetTitle = (el) => (el?.querySelector('h2,h3')?.textContent || '').replace(/\d+/g, '#').trim();
let sheetHook = null;
/** Appelé après chaque ouverture de fenêtre (ex. liens des indications de chemin). */
export const onSheetRender = (fn) => { sheetHook = fn; };
// Clavier et lecteurs d'écran : le focus entre dans la fenêtre, y reste tant qu'elle est ouverte, puis revient au bouton
// qui l'a ouverte (ou au même bouton redessiné), sans faire défiler la page.
let returnFocus = null;
const focusKey = (el) => (el?.dataset?.act ? `[data-act="${CSS.escape(el.dataset.act)}"]${el.dataset.id ? `[data-id="${CSS.escape(el.dataset.id)}"]` : ''}` : '');
const rememberFocus = (box) => { const a = document.activeElement; return a && a !== document.body && !box.contains(a) ? { el: a, key: focusKey(a) } : null; };
// Tout de suite si le bouton est encore là (le focus ne passe jamais par le haut de la page), sinon après le redessin.
const overlayOpen = () => !!document.querySelector('#sheet.open, #dialog.open, #player.open');
const giveBackFocus = (r) => {
  if (!r) return;
  if (r.el.isConnected && !overlayOpen()) r.el.focus?.({ preventScroll: true });
  setTimeout(() => {
    if (overlayOpen() || (r.el.isConnected && document.activeElement === r.el)) return;
    const target = r.el.isConnected ? r.el : r.key ? document.querySelector('#app ' + r.key) : null; target?.focus?.({ preventScroll: true });
  }, 0);
};
if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') document.addEventListener('focusin', (e) => {
  const s = document.getElementById('sheet'); if (!s?.classList.contains('open') || e.target.closest?.('#sheet, #dialog, #toast, #player, #itimer, #grp, #tour')) return;
  s.querySelector('.panel')?.focus({ preventScroll: true });
});
export function openSheet(content, { wide = false } = {}) {
  const s = $('#sheet');
  if (!s.classList.contains('open')) returnFocus = rememberFocus(s);
  const body = val(content), close = body.includes('data-act="closeSheet"') ? '' : '<button type="button" class="btn sm ghost" data-act="closeSheet" aria-label="Fermer la fenêtre">Fermer</button>';
  // La même fenêtre redessinée (même titre) garde sa position et ses rubriques ouvertes.
  const old = s.classList.contains('open') ? s.querySelector('.panel') : null, oldTitle = sheetTitle(old), keep = old ? { top: old.scrollTop } : null;
  s.innerHTML = `<div class="back" data-act="closeSheet"></div><div class="panel${wide ? ' wide' : ''}" role="dialog" aria-modal="true" tabindex="-1"><div class="sheet-tools"><div class="grab" aria-hidden="true"></div>${close}</div>${body}</div>`;
  const panel = s.querySelector('.panel');
  try { sheetHook?.(panel); } catch { /* un lien de moins, jamais une fenêtre cassée */ }
  restoreUserDetails(panel);
  if (keep && oldTitle && sheetTitle(panel) === oldTitle) panel.scrollTop = keep.top;
  s.classList.toggle('redraw', !!old); s.classList.add('open'); sheetStack++; // redessinée : pas d'animation (sinon elle clignote à chaque choix)
  setTimeout(() => { if (!s.classList.contains('open')) return; const f = s.querySelector('[autofocus]'); if (f) f.focus(); else if (!s.contains(document.activeElement)) s.querySelector('.panel')?.focus({ preventScroll: true }); }, 30);
}
export function closeSheet() { const s = $('#sheet'), wasOpen = s.classList.contains('open'); s.classList.remove('open'); s.innerHTML = ''; if (wasOpen) { giveBackFocus(returnFocus); returnFocus = null; guardBehind(); } sheetStack = 0; for (const k of [...userOpen.keys()]) if (k.startsWith('sheet:')) userOpen.delete(k); }
export const sheetOpen = () => $('#sheet')?.classList.contains('open');

/** Confirmation dans une feuille (testable, accessible). Résout true / false. */
/** Saisie d'un texte court dans la boîte de dialogue de l'app (à la place du prompt() du navigateur). Renvoie le texte, ou null. */
export function askText(message, { value = '', placeholder = '', ok = 'Valider', cancel = 'Annuler', max = 120, detail = '' } = {}) {
  return new Promise((resolve) => {
    const d = $('#dialog');
    d.innerHTML = h`<div class="back"></div><div class="panel" role="dialog" aria-modal="true" aria-labelledby="dlg-t"><h2 id="dlg-t" style="margin:0">${message}</h2>${detail ? h`<p class="muted small">${detail}</p>` : ''}
      <input id="dlg-in" type="text" maxlength="${max}" value="${value}" placeholder="${placeholder}" aria-label="${message}">
      <div class="row wrapf end"><button class="btn" data-dlg="0">${cancel}</button><button class="btn pri" data-dlg="1">${ok}</button></div></div>`.s;
    d.classList.add('open');
    const input = d.querySelector('#dlg-in');
    const done = (v) => { const t = v ? String(input.value || '').trim() : null; guardBehind(); d.classList.remove('open'); d.innerHTML = ''; d.removeEventListener('click', onClick); resolve(t); };
    const onClick = (e) => { const b = e.target.closest('[data-dlg]'); if (b) done(b.dataset.dlg === '1'); else if (e.target.classList.contains('back')) done(false); };
    d.addEventListener('click', onClick);
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); done(true); } else if (e.key === 'Escape') done(false); });
    setTimeout(() => { input.focus(); input.select(); }, 20);
  });
}
export function ask(message, { ok = 'Confirmer', cancel = 'Annuler', danger = false, detail = '' } = {}) {
  return new Promise((resolve) => {
    const d = $('#dialog'), back = rememberFocus(d);
    d.innerHTML = h`<div class="back"></div><div class="panel" role="alertdialog" aria-modal="true" aria-labelledby="dlg-t"><h2 id="dlg-t" style="margin:0">${message}</h2>${detail ? h`<p class="muted small">${detail}</p>` : ''}
      <div class="row wrapf end"><button class="btn" data-dlg="0">${cancel}</button><button class="btn ${danger ? 'danger' : 'pri'}" data-dlg="1" autofocus>${ok}</button></div></div>`.s;
    d.classList.add('open');
    const done = (v) => { guardBehind(); d.classList.remove('open'); d.innerHTML = ''; d.removeEventListener('click', onClick); resolve(v); if (back && back.el.isConnected) setTimeout(() => { if (!document.querySelector('#dialog.open')) back.el.focus?.({ preventScroll: true }); }, 0); };
    const onClick = (e) => { const b = e.target.closest('[data-dlg]'); if (b) done(b.dataset.dlg === '1'); else if (e.target.classList.contains('back')) done(false); };
    d.addEventListener('click', onClick);
    setTimeout(() => d.querySelector('[autofocus]')?.focus(), 20);
  });
}

/* ───────── Composants ───────── */
// Un choix parmi quelques-uns : des pastilles qui passent à la ligne (jamais une barre d'onglets).
export const seg = (act, cur, opts, extra = '') => h`<div class="chips choice" role="radiogroup">${opts.map(([v, l]) => h`<button type="button" role="radio" class="chip ${cur === v ? 'on' : ''}" aria-checked="${cur === v}" data-act="${act}" data-id="${v}" ${raw(extra)}>${l}</button>`)}</div>`;
/** Liste de rubriques (comme les réglages d'un téléphone) : [action, id, icône, titre, description]. */
/** Une ligne de liste (comme dans les Paramètres) : [action, id, icône, titre, description, destination]. */
export const menuRow = ([act, id, ic, t, d, to]) => h`<button class="setrow" data-act="${act}" ${id ? raw(`data-id="${id}"`) : ''} ${to ? raw(`data-to="${to}"`) : ''}><span class="sic">${ic}</span><span class="grow"><b>${t}</b>${d ? h`<small>${d}</small>` : ''}</span><span class="chev">›</span></button>`;
export const menuList = (rows) => h`<div class="setmenu">${rows.map(menuRow)}</div>`;
/** En-tête d'une sous-page : retour vers la liste, puis le titre. */
export const subHead = (act, id, backLabel, title) => h`<div class="row subhead"><button class="btn sm ghost" data-act="${act}" data-id="${id}">‹ ${backLabel}</button></div><h1>${title}</h1>`;
export const chip = (on, label, attrs) => h`<button type="button" class="chip ${on ? 'on' : ''}" aria-pressed="${!!on}" ${raw(attrs)}>${label}</button>`;
/** 8.61.0 (rangement n° 2, §3.8) : une liste de choix en groupes de 7 au plus. Les 6 premiers (et toujours les choisis)
 *  sont visibles et « ＋ N autres » (attributs `toggle`, état `open`) montre la suite, par groupes de 7. Rien n'est retiré.
 *  `items` = [[choisi, html], …] dans l'ordre voulu ; `extra` = un bouton toujours visible (« ＋ Ajouter »). */
export function chipGroups(key, items, { extra = '', open = false, toggle = '', cls = 'chips' } = {}) {
  const MAX = 7;
  if (items.length + (extra ? 1 : 0) <= MAX) return h`<div class="${cls}" data-choice-group="${key}">${items.map(([, x]) => x)}${extra}</div>`;
  // L'ordre d'origine est gardé ; les choisis sont toujours dans les 6 visibles (complétés par les premiers de la liste).
  const keepIdx = new Set(items.map((it, i) => (it[0] ? i : -1)).filter((i) => i >= 0).slice(0, MAX - 1));
  for (let i = 0; i < items.length && keepIdx.size < MAX - 1; i++) keepIdx.add(i);
  const first = items.filter((_, i) => keepIdx.has(i)), rest = items.filter((_, i) => !keepIdx.has(i)), chunks = [];
  for (let i = 0; i < rest.length; i += MAX) chunks.push(rest.slice(i, i + MAX));
  const tail = extra ? (open && chunks.at(-1).length < MAX ? '' : h`<div class="${cls}" data-choice-group="${key}-add">${extra}</div>`) : '';
  return h`<div class="${cls}" data-choice-group="${key}">${first.map(([, x]) => x)}<button type="button" class="chip add" ${raw(toggle)} aria-expanded="${!!open}">${open ? '− Moins' : `＋ ${rest.length} autre${rest.length > 1 ? 's' : ''}`}</button></div>
    ${open ? chunks.map((ch, i) => h`<div class="${cls}" data-choice-group="${key}-${i + 2}">${ch.map(([, x]) => x)}${extra && !tail && i === chunks.length - 1 ? extra : ''}</div>`) : ''}${tail}`;
}
/** Jauge : label = ce qu'elle mesure (nom lu par les lecteurs d'écran, avec le pourcentage). */
export const meter = (pct, cls = '', label = 'Progression') => h`<div class="meter ${cls}" role="progressbar" aria-label="${label}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(pct || 0)}"><i style="width:${Math.max(0, Math.min(100, Math.round(pct || 0)))}%"></i></div>`;
export const empty = (text, action = '') => h`<div class="card flat center empty"><p class="muted">${text}</p>${action}</div>`;
export const tag = (text, cls = '') => h`<span class="tag ${cls}">${text}</span>`;
export const SOURCE_TAG = { mesuré: 'ok', déclaré: '', calculé: 'info', estimé: 'warn', recommandé: 'acc', importé: '', 'relevé en séance': 'ok' };
/** Bloc « Comment le sais-tu ? » : faits, estimations, données manquantes, exclusions. */
export function howBox(ex, { open = false, title = 'Comment le sais-tu ?' } = {}) {
  if (!ex) return '';
  const list = (label, items, cls) => (items?.length ? h`<div class="how-sec"><b class="small ${cls}">${label}</b><ul>${items.map((x) => h`<li>${x}</li>`)}</ul></div>` : '');
  return h`<details class="how" ${open ? 'open' : ''}><summary>🔎 ${title}</summary>
    ${list('Faits (mesuré / déclaré / calculé)', ex.facts, 'ok-t')}${list('Estimations (inféré)', ex.inferences, 'warn-t')}${list('Données manquantes', ex.missing, 'muted')}${list('Exclu ou écarté', ex.excluded, 'muted')}
    ${ex.note ? h`<p class="tiny muted">${ex.note}</p>` : ''}</details>`;
}
export function bars(values, labels, { unit = '' } = {}) {
  const max = Math.max(1, ...values);
  return h`<div class="bars" role="img" aria-label="${values.map(frNum).join(' ; ')}">${values.map((v) => h`<div style="height:${Math.round((v / max) * 100)}%" title="${frNum(v)}${unit}"><span>${v ? frNum(v) : ''}</span></div>`)}</div><div class="row between"><span class="tiny muted">${labels[0]}</span><span class="tiny muted">${labels[1]}</span></div>`;
}
export function lineChart(pts, unit = '') {
  if (pts.length < 2) return h`<p class="muted small">Il faut au moins 2 mesures pour tracer une courbe.</p>`;
  const W = 300, H = 110, min = Math.min(...pts.map((p) => p.v)), max = Math.max(...pts.map((p) => p.v)), span = Math.max(1e-9, max - min);
  const xy = pts.map((p, i) => [10 + (i / (pts.length - 1)) * (W - 20), H - 15 - ((p.v - min) / span) * (H - 30)]);
  const n = (x) => (Math.round(x * 10) / 10).toString();
  const fr = (x) => n(x).replace('.', ','); // 8.47.0 (C-31) : virgule décimale dans le texte affiché
  return raw(`<svg viewBox="0 0 ${W} ${H}" class="chart" role="img" aria-label="Évolution"><polyline fill="none" stroke="var(--accent)" stroke-width="2.5" points="${xy.map((p) => p.map(n).join(',')).join(' ')}"/>${xy.map((p) => `<circle cx="${n(p[0])}" cy="${n(p[1])}" r="3.2" fill="var(--accent)"/>`).join('')}<text x="6" y="12" font-size="10" fill="var(--muted)">${esc(fr(max))} ${esc(unit)}</text><text x="6" y="${H - 2}" font-size="10" fill="var(--muted)">${esc(fr(min))} ${esc(unit)}</text></svg>`);
}
export const skeleton = (n = 3) => h`${Array.from({ length: n }, () => h`<div class="card skel"><div></div><div></div></div>`)}`;
export function numberField(name, label, value, { unit = '', step = 'any', min = '', max = '', required = false, placeholder = '' } = {}) {
  return h`<label>${label}<span class="unitbox"><input type="number" inputmode="decimal" name="${name}" value="${value ?? ''}" step="${step}" ${min !== '' ? raw(`min="${esc(min)}"`) : ''} ${max !== '' ? raw(`max="${esc(max)}"`) : ''} ${required ? 'required' : ''} placeholder="${placeholder}">${unit ? h`<em>${unit}</em>` : ''}</span></label>`;
}
/** Avertissement de santé (SPT-044 ; constats C-06, C-07 et réponse Q7 de Martin, 16/12/2026) : visible, jamais replié. */
export const MEDICAL_NOTE = 'Conseils généraux, pas un avis médical : en cas de douleur ou de doute, demande à un médecin ou un kiné.';
export const medicalNote = () => h`<p class="tiny muted medical-note" role="note">⚕️ ${MEDICAL_NOTE}</p>`;
