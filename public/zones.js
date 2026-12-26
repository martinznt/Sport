// zones.js — chaque carte d'une page (un titre et son contenu) est une « zone » : on peut la réserver, la supprimer, la remettre et la déplacer (26/12).
// Les pages sont dessinées comme avant ; on repère ensuite les cartes par leur titre, puis on applique l'ordre choisi par l'administrateur.
import { S } from './state.js';
import { globalLayout } from './global.js';
import { isAlertText } from './site-adds.js';

const slug = (t) => String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const CARD = '.card, section.card, .setcard';
const titleOf = (n) => { const t = n.querySelector(':scope > h2, :scope > h3, :scope > .row > h3, :scope > .row > h2, :scope > b') || (n.id && n.querySelector(':scope > summary > span')); // une carte à dérouler (avec un nom fixe) se range comme les autres
  if (t) return t.textContent.trim().replace(/\s+/g, ' ');
  // Carte sans titre à la place habituelle : premier titre ou gras à l'intérieur, sinon début du texte (sans chiffres, qui changent) — toute carte doit pouvoir se régler.
  const d = n.querySelector('h2, h3, h4, b, strong, summary, legend, label'); const raw = (d ? d.textContent : n.textContent) || '';
  return raw.replace(/[0-9]+/g, '').replace(/\s+/g, ' ').trim().slice(0, 40) || 'carte'; };
export const zoneName = (n) => titleOf(n);
/** Les noms donnés par la personne (séances, objectifs, notes…) : une carte qui en porte un est À ELLE, jamais une « zone du site ».
 *  Sinon, supprimer « Séance jambes » ici cacherait aussi la « Séance jambes » d'un autre compte. */
function ownNames() {
  const out = new Set(), add = (v) => { const t = String(v || '').replace(/[0-9]+/g, '').replace(/\s+/g, ' ').trim().toLowerCase(); if (t.length > 2) out.add(t.slice(0, 40)); };
  for (const x of S.seances?.items || []) add(x.name);
  for (const x of S.history || []) add(x.sessionName);
  for (const x of S.events || []) add(x.title || x.name);
  for (const x of S.items?.values?.() || []) if (!x.del && x.d) { add(x.d.name); add(x.d.label); add(x.d.title); add(x.d.text); }
  return [...out];
}
/** Repère les cartes de la page (data-zone = adresse + titre) ; une carte déjà repérée par un bloc ou une rubrique garde son repère. */
export function markZones(root) {
  if (!root) return;
  const here = slug(`${S.tab}-${S.sub?.[S.tab] || ''}`).slice(0, 12), seen = new Set(); let own = null;
  // Une carte qui contient un rappel de santé reste visible pour tous, même si une réserve a été enregistrée.
  for (const n of root.querySelectorAll(`${CARD}, [data-block], [data-zone]`)) if (isAlertText(n.textContent)) n.dataset.alerte = ''; else delete n.dataset.alerte;
  for (const n of root.querySelectorAll(CARD)) {
    if (n.closest('#sheet, #dialog, #radial, #eltbar, .acc-body') && !n.closest('main')) continue;
    if (n.dataset.zone) { seen.add(n.dataset.zone); continue; }
    const t = titleOf(n); if (!t) continue;
    const plain = t.replace(/[0-9]+/g, '').toLowerCase(); if ((own ||= ownNames()).some((x) => plain.includes(x))) continue;
    let id = `${here}-${slug(t)}`.slice(0, 30).replace(/-$/, ''), k = 2; const base = id;
    while (seen.has(id)) id = `${base.slice(0, 27)}-${k++}`;
    seen.add(id); n.dataset.zone = id;
  }
}
/** Les boutons d'une même rangée (même parent) se déplacent aussi : même mécanisme, repère « b-… » (le repère de réservation reste celui du bouton). */
export function markButtons(root) {
  if (!root) return; const here = slug(`${S.tab}-${S.sub?.[S.tab] || ''}`).slice(0, 10), seen = new Set([...root.querySelectorAll('[data-zone]')].map((n) => n.dataset.zone));
  for (const p of new Set([...root.querySelectorAll('button[data-act]')].map((b) => b.parentElement))) {
    if (!p || p.closest('#sheet, #dialog, #radial, #eltbar, #adminbar, nav, .topicons, .editdock')) continue;
    const bs = [...p.children].filter((b) => b.matches('button[data-act]') && !b.dataset.zone); if (bs.length < 2 || bs.length !== [...p.children].filter((b) => b.tagName === 'BUTTON').length) continue;
    for (const b of bs) { let id = `b-${here}-${slug(`${b.dataset.act}-${b.dataset.id || b.textContent}`)}`.slice(0, 30).replace(/-$/, ''), k = 2; const base = id; while (seen.has(id)) id = `${base.slice(0, 27)}-${k++}`; seen.add(id); b.dataset.zone = id; }
  }
}
/** L'ordre choisi (page « zones » de la mise en page de base) : parmi les zones sœurs, on les remet dans l'ordre enregistré. */
export function applyZoneOrder(root) {
  const saved = (globalLayout().pages?.zones || []).map((e) => e.id); if (!root || !saved.length) return;
  const rank = (n) => { const i = saved.indexOf(n.dataset.zone); return i < 0 ? 1e6 : i; };
  const parents = new Set([...root.querySelectorAll('[data-zone]')].map((n) => n.parentElement)); 
  for (const p of parents) {
    const zs = [...p.children].filter((n) => n.dataset?.zone); if (zs.length < 2) continue;
    const sorted = [...zs].sort((a, b) => rank(a) - rank(b));
    if (sorted.every((n, i) => n === zs[i])) continue;
    const slots = zs.map((n) => { const m = document.createComment(''); n.before(m); return m; });
    sorted.forEach((n, i) => slots[i].replaceWith(n));
  }
}
/** Voisine à échanger : { saved: nouvelle liste enregistrable } ou null si on est déjà au bord. */
export function zoneSwap(node, dir) {
  const p = node.parentElement, zs = [...p.children].filter((n) => n.dataset?.zone), i = zs.indexOf(node), j = i + dir;
  if (i < 0 || j < 0 || j >= zs.length) return null;
  const ids = zs.map((n) => n.dataset.zone); [ids[i], ids[j]] = [ids[j], ids[i]];
  const old = (globalLayout().pages?.zones || []).map((e) => e.id).filter((x) => !ids.includes(x));
  return { list: [...old, ...ids].slice(-400).map((id) => ({ id, as: 'big' })) };
}
