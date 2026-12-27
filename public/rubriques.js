// rubriques.js — la forme d'une page qui a des rubriques (26/12, Martin : « une seule page avec tout en bandeau à dérouler »).
// Trois formes, au choix de l'administrateur, page par page (cercle d'outils) : « deroule » (une page, chaque rubrique est un bandeau
// l'un sous l'autre qui se déroule sur place), « bandeau » (rubriques à faire défiler, une ouverte dessous), « liste » (la page d'avant).
import { h } from './ui.js';
import { S, ACT, render } from './state.js';
import { globalLayout } from './global.js';
import { adds } from './views-adds.js';
import { isAlertText } from './site-adds.js';

export const FORMES = [['deroule', 'Tout sur une page, à dérouler'], ['bandeau', 'Bandeau à faire défiler'], ['liste', 'Liste de pages']];
const AS = { deroule: 'off', bandeau: 'big', liste: 'icon' }, FROM = { off: 'deroule', big: 'bandeau', icon: 'liste' };
/** Forme d'une page : l'administrateur peut l'avoir choisie (mise en page de base, page « formes »). Au départ : Affichage se déroule, les autres restent en liste. */
export const formeOf = (hub) => { const e = (globalLayout().pages?.formes || []).find((x) => x.id === hub); return (e && FROM[e.as]) || (hub === 'display' ? 'deroule' : 'liste'); };
export const asOf = (forme) => AS[forme];
const keyOf = (id) => `btn:dispBand:${id}`;
/** Une rubrique supprimée (retour possible) ne se voit plus ; l'administrateur la voit encore, marquée. */
const gone = (id) => { const s = adds().see?.[keyOf(id)]; return !!s && s.level && s.level !== 'tous'; };
// Supprimée : invisible pour tout le monde ; l'administrateur ne la revoit que pendant la modification (crayon actif).
export const rubHidden = (id) => adds().hide.includes(keyOf(id)) || (gone(id) && !S.eltMode);
S.band = S.band || {}; S.acc = S.acc || {};
// Quand on change de page, les rubriques redeviennent toutes repliées (pas de mémoire d'une visite à l'autre).
addEventListener('hashchange', () => { S.band = {}; S.acc = {}; });
/** items : [{ id, title, desc?, body? }] ; body = texte déjà dessiné ou fonction qui le dessine ; sans body : simple ligne (action). */
export function rubForm(hub, items, forme = formeOf(hub)) {
  const list = rubSeen(hub, items); if (!list.length) return rubAway(items);
  return h`${rubBody(hub, list, forme)}${rubAway(items)}`;
}
const HUBS = {}; // rubriques de chaque page, telles que dessinées la dernière fois (pour la visite guidée)
const bodyOf = (x) => { try { return String((typeof x.body === 'function' ? x.body() : x.body) || ''); } catch { return ''; } };
/** Les rubriques à montrer sur une page, quelle que soit sa forme : tout sauf les supprimées (un rappel de santé reste toujours visible). */
export function rubSeen(hub, items) { HUBS[hub] = items; return items.filter((x) => !rubHidden(x.id) || isAlertText(bodyOf(x).replace(/<[^>]*>/g, ' '))); }
/** Les rubriques supprimées restent à la vue de l'administrateur pendant la modification, avec un bouton bien visible pour les remettre. */
export function rubAway(items) {
  const away = S.user?.isAdmin && S.eltMode ? items.filter((x) => gone(x.id)) : [];
  return away.length ? h`<div class="card flat stack" data-rub-away><b>Rubriques supprimées</b><p class="tiny muted">Seuls les administrateurs les voient. Rien n’est effacé.</p>${away.map((x) => h`<button type="button" class="btn" data-act="rubBack" data-id="${x.id}" data-name="${x.title}">↩️ Remettre « ${x.title} »</button>`)}</div>` : '';
}
/* ───────── Visite guidée : elle ne montre ni ne promet une rubrique supprimée ───────── */
const plain = (t) => String(t || '').toLowerCase();
/** Titres des rubriques encore visibles d'une page (pour la phrase d'accueil de sa visite). */
export const rubTitles = (hub) => (HUBS[hub] ? rubSeen(hub, HUBS[hub]).map((x) => x.title) : []);
/** L'étape parle-t-elle d'une rubrique supprimée (son élément est dedans, ou elle la nomme) ? */
export function rubGoneFor(hub, sel, words) {
  if (!HUBS[hub]) return false; const seen = new Set(rubSeen(hub, HUBS[hub]));
  return HUBS[hub].some((x) => !seen.has(x) && (plain(words).includes(plain(x.title)) || inBody(x, sel)));
}
function inBody(x, sel) { if (!sel) return false; const t = document.createElement('template'); t.innerHTML = bodyOf(x); try { return !!t.content.querySelector(sel.replace(/^#main\s+/, '')); } catch { return false; } }
/** L'élément à montrer est dans une rubrique repliée : on l'ouvre. Vrai si quelque chose a changé. */
export function rubOpenFor(hub, sel) {
  const forme = formeOf(hub); if (!HUBS[hub] || forme === 'liste' || !sel) return false;
  const x = rubSeen(hub, HUBS[hub]).find((r) => r.body != null && inBody(r, sel)); if (!x) return false;
  if (forme === 'deroule') { const s = new Set(S.acc[hub] || []); if (s.has(x.id)) return false; s.add(x.id); S.acc[hub] = [...s]; } else { if (S.band[hub] === x.id) return false; S.band[hub] = x.id; }
  render(); return true;
}
function rubBody(hub, list, forme) {
  const body = (x) => { try { return typeof x.body === 'function' ? x.body() : x.body; } catch (e) { console.error(e); return h`<p class="small warn-t">« ${x.title} » n’a pas pu s’afficher : ${e.message}</p>`; } };
  const mark = (x) => (gone(x.id) ? h` <small class="muted">· supprimée, retour possible</small>` : '');
  const attr = hub === 'display' ? 'data-display-band' : '';
  if (forme === 'bandeau') {
    const cur = list.some((x) => x.id === S.band[hub]) ? S.band[hub] : list[0].id, one = list.find((x) => x.id === cur);
    return h`<div class="band" data-scroll-x data-hub-form="${hub}" data-forme="bandeau" data-choice-group="band-${hub}" role="tablist" aria-label="Rubriques" ${attr}>${list.map((x) => h`<button type="button" role="tab" class="chip band-chip${x.id === cur ? ' on' : ''}" aria-selected="${x.id === cur}" data-act="dispBand" data-id="${x.id}">${x.ic ? h`<span aria-hidden="true">${x.ic}</span> ` : ''}<b>${x.title}</b>${mark(x)}</button>`)}</div>
      ${one.desc ? h`<p class="small muted">${one.desc}</p>` : ''}<div data-display-band-body="${cur}">${body(one)}</div>`;
  }
  const open = new Set(S.acc[hub] || []);
  return h`<div class="acc" data-hub-form="${hub}" data-forme="deroule" ${attr}>${list.map((x) => { const on = open.has(x.id) && x.body != null; return h`<section class="acc-item${on ? ' open' : ''}" data-acc="${x.id}"><button type="button" class="setrow acc-head" data-act="dispBand" data-id="${x.id}" aria-expanded="${on}">${x.ic ? h`<span class="sic" aria-hidden="true">${x.ic}</span>` : ''}<span class="grow"><b>${x.title}</b>${mark(x)}${x.desc ? h`<small>${x.desc}</small>` : ''}</span><span class="chev" aria-hidden="true">${on ? '⌄' : '›'}</span></button>${on ? h`<div class="acc-body" data-display-band-body="${x.id}">${body(x)}</div>` : ''}</section>`; })}</div>`;
}
ACT.dispBand = (el) => {
  const hub = el.closest('[data-hub-form]')?.dataset.hubForm || 'display', id = el.dataset.id;
  if (formeOf(hub) === 'deroule') { const s = new Set(S.acc[hub] || []); if (s.has(id)) s.delete(id); else s.add(id); S.acc[hub] = [...s]; } else S.band[hub] = id;
  render();
};
