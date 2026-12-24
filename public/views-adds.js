// views-adds.js — pose les boutons ajoutés par l'administrateur et cache ce qu'il réserve à d'autres (24/12). Le serveur n'envoie à
// chacun que ce qui le concerne, avec le contenu commun ; une copie reste sur l'appareil pour le mode hors connexion.
import { h, raw } from './ui.js';
import { S, ls } from './state.js';
import { cleanTarget, selectorOf, knownKey } from './site-adds.js';

const KEY = 'sea:ajouts', me = () => (S.user && !S.user.guest ? S.user.id : 'guest');
let now = ls.get(KEY, null) || { id: '', buttons: [], hide: [] };
export const adds = () => (now.id === me() ? now : { buttons: [], hide: [], see: {} });
/** Vrai si quelque chose a changé. */
export function setAdds(id, view) {
  if (!view || !Array.isArray(view.buttons)) return false;
  const next = { id: id || 'guest', buttons: view.buttons, hide: (view.hide || []).filter(knownKey), see: view.see || {} };
  if (JSON.stringify(next) === JSON.stringify(now)) return false;
  now = next; ls.set(KEY, now); return true;
}
export const blockHidden = (page, id) => adds().hide.includes(`bloc:${page}.${id}`);
const WHO = { admin: 'Vu par les administrateurs seulement', comptes: 'Vu avec un compte' };
export const vButton = (b) => { const to = cleanTarget(b.to), out = to.startsWith('https:'); return h`<a class="setrow site-add${b.level === 'admin' ? ' essai' : ''}" href="${to}" data-add-id="${b.id}"${raw(out ? ' target="_blank" rel="noopener noreferrer"' : '')}><span class="sic" aria-hidden="true">${b.icon}</span><span class="grow"><b>${b.label}</b>${b.note ? h`<small>${b.note}</small>` : ''}${WHO[b.level] ? h`<small>${WHO[b.level]}</small>` : ''}</span><span class="chev" aria-hidden="true">${out ? '↗' : '›'}</span></a>`; };
/** Après chaque affichage : feuille de style des éléments réservés, puis boutons de la page. */
export function paintAdds(root) {
  const a = adds(), css = a.hide.map(selectorOf).filter(Boolean).join(',');
  let el = document.getElementById('ajouts-off');
  if (css || el) { if (!el) { el = document.createElement('style'); el.id = 'ajouts-off'; document.head.append(el); } el.textContent = css ? `${css}{display:none!important}` : ''; }
  if (!root || S.lay) return;
  const here = `#/${S.tab}/${S.sub[S.tab] || ''}`;
  for (const b of a.buttons) {
    if (b.page !== here || root.querySelector(`[data-add-id="${b.id}"]`)) continue;
    const t = document.createElement('template'); t.innerHTML = vButton(b).s; const node = t.content.firstElementChild;
    const mark = b.where === 'apres' ? root.querySelector(b.after.startsWith('bloc:') ? `[data-block="${b.after.slice(5)}"]` : selectorOf(b.after) || ':not(*)') : null;
    if (mark) { let at = mark.closest('.slot') || mark; while (at.nextElementSibling?.matches('.site-add')) at = at.nextElementSibling; at.after(node); }
    else if (b.where === 'haut') { const h1 = root.querySelector('h1'), at = h1 && [...root.children].find((x) => x.contains(h1)); if (at) at.after(node); else root.prepend(node); }
    else root.append(node);
  }
}
