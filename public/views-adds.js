// views-adds.js — pose les boutons ajoutés par l'administrateur et cache ce qu'il réserve à d'autres (24/12). Le serveur n'envoie à
// chacun que ce qui le concerne, avec le contenu commun ; une copie reste sur l'appareil pour le mode hors connexion.
import { markZones, markButtons, applyZoneOrder } from './zones.js';
import { h, raw } from './ui.js';
import { S, ls, api, CHG, ACT } from './state.js';
import { cleanTarget, selectorOf, knownKey, whoText, valueOf, cleanValue, attrOf } from './site-adds.js';

const KEY = 'sea:ajouts', me = () => (S.user && !S.user.guest ? S.user.id : 'guest');
let now = ls.get(KEY, null) || { id: '', buttons: [], items: [], hide: [], values: {} };
const NONE = { buttons: [], items: [], order: [], hide: [], see: {}, values: {} };
export const adds = () => (now.id === me() ? { ...NONE, ...now } : NONE);
// Réglages changés hors connexion : ils attendent le retour du réseau (la valeur de l'appareil gagne en attendant).
const WAIT = 'sea:ajouts-attente', waiting = () => ls.get(WAIT, {}) || {};
let applied = new Set();
/** Pose la valeur de chaque réglage sur la page : <html data-aj-i-abcd="on">. Le code ajouté plus tard, et les styles, s'en servent. */
export function applyValues() {
  const a = adds(), root = document.documentElement, on = new Set();
  for (const it of a.items) if (it.kind === 'reglage') { const n = attrOf(it.id); on.add(n); const v = valueOf(it, a.values); if (root.getAttribute(n) !== v) root.setAttribute(n, v); }
  for (const n of applied) if (!on.has(n)) root.removeAttribute(n);
  applied = on;
}
/** Vrai si quelque chose a changé. */
export function setAdds(id, view) {
  if (!view || !Array.isArray(view.buttons)) return false;
  const items = view.items || [], mine = now.id === (id || 'guest') ? Object.fromEntries(Object.entries(now.values || {}).filter(([k]) => items.some((i) => i.id === k && i.kind === 'reglage'))) : {};
  const next = { id: id || 'guest', buttons: view.buttons, items, order: view.order || [], hide: (view.hide || []).filter(knownKey), see: view.see || {}, values: { ...mine, ...(view.values || {}), ...waiting() } };
  if (JSON.stringify(next) === JSON.stringify(now)) { applyValues(); return false; }
  now = next; ls.set(KEY, now); applyValues(); flush(); return true;
}
/** Une personne règle un réglage posé : tout de suite sur l'appareil, puis sur le serveur (ou au retour du réseau). */
export async function setValue(id, value) {
  const it = adds().items.find((i) => i.id === id), v = cleanValue(it, value); if (!it || v === null) return false;
  now = { ...now, values: { ...now.values, [id]: v } }; ls.set(KEY, now); applyValues();
  document.dispatchEvent(new CustomEvent('site-reglage', { detail: { id, value: v } }));
  if (!S.user || S.user.guest) return true;
  try { await api('PUT', '/api/site-adds/valeur', { id, value: v }); const w = waiting(); delete w[id]; ls.set(WAIT, w); } catch (e) { if (e?.status && e.status < 500) return true; ls.set(WAIT, { ...waiting(), [id]: v }); }
  return true;
}
/** Envoie les réglages changés hors connexion. Un refus définitif (réglage retiré) les efface. */
export async function flush() {
  if (!S.user || S.user.guest) return;
  for (const [id, value] of Object.entries(waiting())) {
    try { await api('PUT', '/api/site-adds/valeur', { id, value }); } catch (e) { if (!e?.status || e.status >= 500) return; }
    const w = waiting(); delete w[id]; ls.set(WAIT, w);
  }
}
if (typeof addEventListener === 'function') addEventListener('online', flush);
export const blockHidden = (page, id) => adds().hide.includes(`bloc:${page}.${id}`);
const WHO = { admin: 'Vu par les administrateurs seulement', comptes: 'Vu avec un compte' };
const ACTION_TXT = { copier: 'Lien copié', erreur: 'Copie impossible ici' };
/** Les seules actions possibles (liste fermée, voir ADD_ACTIONS). */
async function runAction(name, node) {
  const say = (t) => { const b = node.querySelector('b'); if (!b) return; const old = b.textContent; b.textContent = t; setTimeout(() => { b.textContent = old; }, 2200); };
  const link = location.origin + '/';
  if (name === 'imprimer') window.print();
  else if (name === 'haut') window.scrollTo({ top: 0, behavior: 'smooth' });
  else if (name === 'partager' && navigator.share) { try { await navigator.share({ title: document.title, url: link }); } catch { /* annulé */ } }
  else { try { await navigator.clipboard.writeText(link); say(ACTION_TXT.copier); } catch { say(ACTION_TXT.erreur); } }
}
export const vButton = (b) => {
  if (b.do) return h`<button type="button" class="setrow site-add site-add-do${b.level === 'admin' ? ' essai' : ''}" data-act="addDo" data-id="${b.do}" data-add-id="${b.id}"><span class="sic" aria-hidden="true">${b.icon}</span><span class="grow"><b>${b.label}</b>${b.note ? h`<small>${b.note}</small>` : ''}${WHO[b.level] ? h`<small>${WHO[b.level]}</small>` : ''}</span></button>`; const to = cleanTarget(b.to), out = to.startsWith('https:'); return h`<a class="setrow site-add${b.level === 'admin' ? ' essai' : ''}" href="${to}" data-add-id="${b.id}"${raw(out ? ' target="_blank" rel="noopener noreferrer"' : '')}><span class="sic" aria-hidden="true">${b.icon}</span><span class="grow"><b>${b.label}</b>${b.note ? h`<small>${b.note}</small>` : ''}${WHO[b.level] ? h`<small>${WHO[b.level]}</small>` : ''}</span><span class="chev" aria-hidden="true">${out ? '↗' : '›'}</span></a>`; };
const lines = (t) => String(t || '').split('\n').filter((x) => x.trim()).map((x) => h`<p>${x}</p>`);
/** Un élément posé : réglage, texte ou schéma. Un essai (administrateurs seulement) est marqué en pointillés. */
export const vItem = (it) => {
  const a = adds(), draft = it.level === 'admin' ? ' essai' : '', who = it.level ? h`<small class="site-add-who">${whoText(it)}</small>` : '';
  if (it.kind === 'reglage') {
    const v = valueOf(it, a.values), id = `ajr-${it.id}`;
    const ctl = it.type === 'choix' ? h`<select id="${id}" class="site-reglage-ctl" data-change="itemSet" data-id="${it.id}" aria-label="${it.label}">${it.options.map((o, i) => h`<option value="${i}"${String(i) === v ? ' selected' : ''}>${o}</option>`)}</select>`
      : h`<input id="${id}" type="checkbox" role="switch" class="site-reglage-ctl" data-change="itemSet" data-id="${it.id}" aria-label="${it.label}"${raw(v === 'on' ? ' checked' : '')}>`;
    return h`<div class="setrow site-add site-item site-reglage${draft}" data-add-id="${it.id}" data-kind="reglage"><label for="${id}" class="grow site-item-txt"><b>${it.label}</b>${it.note ? h`<small>${it.note}</small>` : ''}${who}</label>${ctl}</div>`;
  }
  if (it.kind === 'texte') return h`<aside class="setrow site-add site-item site-texte tone-${it.tone || 'note'}${draft}" data-add-id="${it.id}" data-kind="texte"><div class="grow site-item-txt">${it.label ? h`<b>${it.label}</b>` : ''}${lines(it.body)}${who}</div></aside>`;
  return h`<figure class="site-add site-item site-schema dir-${it.dir || 'bas'}${draft}" data-add-id="${it.id}" data-kind="schema"><figcaption><b>${it.label}</b>${it.note ? h`<small>${it.note}</small>` : ''}${who}</figcaption><ol class="site-steps">${it.steps.map((st) => h`<li><b>${st.t}</b>${st.note ? h`<small>${st.note}</small>` : ''}</li>`)}</ol></figure>`;
};
/** Notes posées pour la séance en cours : une liste repliée en bas de l'écran, jamais devant l'exercice ni le chrono. */
export function playerNotes() {
  const a = adds(), rank = (x) => { const i = (a.order || []).indexOf(x.id); return i < 0 ? 1e6 : i; };
  const l = a.items.filter((x) => x.page === 'player').sort((x, y) => rank(x) - rank(y));
  return l.length ? h`<details class="card flat pl-notes" data-player-notes><summary>Notes du site (${l.length})</summary>${l.map(vItem)}</details>` : '';
}
/** Après chaque affichage : feuille de style des éléments réservés, puis boutons de la page. */
export function paintAdds(root) {
  applyValues(); markZones(root); markButtons(root); applyZoneOrder(root);
  const a = adds(), css = a.hide.map(selectorOf).filter(Boolean).join(',');
  let el = document.getElementById('ajouts-off');
  if (css || el) { if (!el) { el = document.createElement('style'); el.id = 'ajouts-off'; document.head.append(el); } el.textContent = css ? `${css}{display:none!important}` : ''; }
  if (!root || S.lay) return;
  const here = `#/${S.tab}/${S.sub[S.tab] || ''}`;
  const rank = (x) => { const i = (a.order || []).indexOf(x.id); return i < 0 ? 1e6 : i; };
  for (const b of [...a.buttons, ...a.items].sort((x, y) => rank(x) - rank(y))) {
    if (b.page !== here || root.querySelector(`[data-add-id="${b.id}"]`)) continue;
    const t = document.createElement('template'); t.innerHTML = (b.kind ? vItem(b) : vButton(b)).s; const node = t.content.firstElementChild;
    const mark = b.where === 'apres' ? root.querySelector(b.after.startsWith('bloc:') ? `[data-block="${b.after.slice(5)}"]` : selectorOf(b.after) || ':not(*)') : null;
    if (mark) { let at = mark.closest('.slot') || mark; while (at.nextElementSibling?.matches('.site-add')) at = at.nextElementSibling; at.after(node); }
    else if (b.where === 'haut') { const h1 = root.querySelector('h1'), at = h1 && [...root.children].find((x) => x.contains(h1)); if (at) at.after(node); else root.prepend(node); }
    else root.append(node);
  }
}

CHG.itemSet = (el) => setValue(el.dataset.id, el.type === 'checkbox' ? (el.checked ? 'on' : 'off') : el.value);
ACT.addDo = (el) => runAction(el.dataset.id, el);
