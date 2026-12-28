// editsite-adds.js — « Modifier le site » (24/12, Martin) : ajouter un bouton, et choisir un élément de la page pour voir qui y a accès,
// le changer, ou y poser une idée. Mêmes étapes et mêmes mots que dans le Livre de recettes. Administrateurs seulement.
import { h, raw, openSheet, closeSheet, toast, ask } from './ui.js';
import { S, ACT, CHG, SUBMIT, api, render } from './state.js';
import { FEATURES, layQuick, HOME_SIMPLE, foldable } from './layout.js';
import { openTextAt, saveLayoutGlobal } from './content.js';
import { globalLayout } from './global.js';
import { zoneName, zoneSwap } from './zones.js';
import { FORMES, formeOf } from './rubriques.js';
import { formeHub } from './views-settings.js';
import { ACCESS_BY_KEY, levelsFor, defaultLevel, keysForAct } from './access-map.js';
import { ADD_ACTIONS, AUDIENCES, DESTINATIONS, ADD_ICONS, ADD_TABS, canRestrict, keyOfButton, TONES, isAlertText } from './site-adds.js';
import { adds, setAdds } from './views-adds.js';

// Blocs de l'accueil simple (les autres noms viennent de la mise en page).
const SIMPLE = { now: 'Séance en cours', next: 'Ma prochaine séance', create: 'Créer une séance', begin: 'Pour commencer', install: 'Installer l’application', shortcuts: 'Mes raccourcis' };
const isAdmin = () => !!S.user?.isAdmin && !S.user?.guest;
const A = () => (S.admin.adds ||= { form: null, pick: null });
let host = { page: () => '', idea: async () => false }; // fourni par editsite.js
export const linkEditor = (x) => { host = x; };
/** Un rappel de santé reste visible pour tous : on le dit au lieu d'enregistrer une réserve sans effet. */
const alertAt = (key) => { const [t, id] = [key.split(':')[0], key.slice(key.indexOf(':') + 1)], n = t === 'zone' ? `[data-zone="${id}"]` : t === 'bloc' ? `[data-block="${id}"]` : /^btn:dispBand:/.test(key) ? `[data-acc="${id.slice(9)}"], [data-display-band-body="${id.slice(9)}"]` : ''; return !!n && [...document.querySelectorAll(n)].some((x) => isAlertText(x.textContent)); };
async function send(body, done) {
  if (body.op === 'voir' && body.level !== 'tous' && alertAt(body.key)) { toast('Cette carte contient un rappel de santé : elle reste visible pour tout le monde. Tu peux la déplacer.', 5500); return null; }
  if (navigator.onLine === false) { toast('Il faut Internet pour ce changement : il s’applique à tout le monde.', 4500, 'bad'); return null; }
  try { const r = await api('POST', '/api/admin/site-adds', body); setAdds(S.user.id, r.adds); render(); toast(done, 4000); return r; } catch (e) { toast(e.message, 4500, 'bad'); return null; }
}
const who = (now, name, only = ['tous', 'comptes', 'admin']) => h`<fieldset class="stack" style="border:0;padding:0;margin:0"><legend><b>Qui le voit</b></legend><div class="whobox">${AUDIENCES.filter(([k]) => only.includes(k)).map(([k, n, why]) => h`<label class="chk"><input type="radio" name="${name}" value="${k}"${raw(name === 'who' ? ' data-change="addWho"' : name === 'level' ? ' data-change="whoPick"' : '')}${k === now ? ' checked' : ''}> <span><b>${n}</b><br><span class="tiny muted">${why}</span></span></label>`)}</div></fieldset>`;

/* ───────── Un bouton neuf, ou un bouton ajouté que l'on change ───────── */
function vForm() {
  const f = A().form, own = !f.do && !DESTINATIONS.some(([k]) => k === f.to);
  return h`<form data-submit="addSave" class="stack" data-add-form><h2 style="margin:0">${f.id ? 'Changer ce bouton' : '➕ Ajouter un bouton'}</h2>
    <p class="small muted">Page : <b>${host.label(f.page)}</b></p>
    <label>Nom<input name="label" maxlength="40" value="${f.label || ''}" required></label>
    <label>Il mène à<select name="to" data-change="addTo"><option value=""${f.to === undefined && !f.do ? ' selected' : ''}>Choisir une page</option>${DESTINATIONS.map(([k, n]) => h`<option value="${k}"${f.to === k ? ' selected' : ''}>${n}</option>`)}<option value="autre"${f.to !== undefined && own ? ' selected' : ''}>Une autre page ou un autre site</option><optgroup label="Ou une action">${ADD_ACTIONS.map(([k, n]) => h`<option value="do:${k}"${f.do === k ? ' selected' : ''}>${n}</option>`)}</optgroup></select></label>
    <label data-add-url${f.to !== undefined && own ? '' : ' hidden'}>Adresse complète<input name="url" inputmode="url" maxlength="500" placeholder="https://…" value="${own ? f.to || '' : ''}"></label>
    <label>Petite phrase (facultatif)<input name="note" maxlength="90" value="${f.note || ''}"></label>
    <fieldset style="border:0;padding:0;margin:0"><legend><b>Dessin</b></legend><div class="row wrapf">${ADD_ICONS.map((k) => h`<label class="chip iconpick"><input type="radio" name="icon" value="${k}"${k === f.icon ? ' checked' : ''} aria-label="Dessin ${k}"> ${k}</label>`)}</div></fieldset>
    <label>Place<select name="where"><option value="haut"${f.where === 'haut' ? ' selected' : ''}>En haut de la page</option>${f.after ? h`<option value="apres"${f.where === 'apres' ? ' selected' : ''}>Après « ${f.afterName || 'l’élément choisi'} »</option>` : ''}<option value="bas"${f.where === 'bas' ? ' selected' : ''}>En bas de la page</option></select></label>
    ${whoFull(f)}
    <div class="grid2"><button class="btn pri">${f.id ? 'Garder' : 'Ajouter ce bouton'}</button><button type="button" class="btn" data-act="closeSheet">Annuler</button></div>
    ${f.id ? h`<div class="row wrapf"><button type="button" class="btn" data-act="addMove" data-id="-1" data-move-up>↑ Monter</button><button type="button" class="btn" data-act="addMove" data-id="1" data-move-down>↓ Descendre</button></div>` : ''}
    ${f.id ? h`<button type="button" class="btn danger" data-act="addRemove">Retirer ce bouton</button>` : ''}</form>`;
}
ACT.addNew = (el) => {
  if (!isAdmin()) return; const page = host.page(); if (!page.startsWith('#/')) { toast('On ne peut pas poser de bouton pendant une séance. Garde plutôt une idée.', 4500); return; }
  const p = el.dataset.after ? A().pick : null;
  A().form = { icon: '⭐', page, where: p ? 'apres' : 'bas', after: p?.key || '', afterName: p?.name || '', level: 'admin', roles: [], people: [] }; openSheet(vForm()); fillWho(A().form); fillWho(A().form);
};
CHG.addTo = (el) => { const u = el.form.querySelector('[data-add-url]'); u.hidden = el.value !== 'autre'; if (!u.hidden) u.querySelector('input').focus(); };
SUBMIT.addSave = async (f) => {
  const d = Object.fromEntries(new FormData(f)), b = A().form; const isDo = String(d.to).startsWith('do:'), to = isDo ? '' : d.to === 'autre' ? d.url : d.to;
  const fdm = new FormData(f), r = await send({ op: 'bouton', button: { id: b.id, page: b.page, after: b.after, label: d.label, note: d.note, icon: d.icon, where: d.where, level: d.level, roles: fdm.getAll('roles'), people: fdm.getAll('people'), to, do: isDo ? d.to.slice(3) : '' } }, b.id ? 'Bouton changé' : d.level === 'admin' ? 'Bouton ajouté. Seuls les administrateurs le voient pour l’instant.' : 'Bouton ajouté');
  if (r) { A().form = null; closeSheet(); ACT.eltOff(); }
};
ACT.addRemove = async () => {
  const b = A().form; if (!b?.id || !(await ask('Retirer ce bouton ?', { ok: 'Retirer', detail: `« ${b.label} » disparaît pour tout le monde. La page où il mène ne change pas.` }))) return;
  if (await send({ op: 'retirer', id: b.id }, 'Bouton retiré')) { closeSheet(); ACT.eltOff(); }
};

/* ───────── Un réglage, un texte ou un schéma (25/12) ───────── */
const KIND = { reglage: 'réglage', texte: 'texte', schema: 'schéma' };
const LINES = (t) => String(t || '').split('\n').map((x) => x.trim()).filter(Boolean);
/** Rôles et comptes que l'on peut nommer (lus une fois). */
async function people() {
  if (A().people) return A().people;
  try { const r = await api('GET', '/api/admin/acces'); A().people = { roles: (r.roles || []).map((x) => ({ id: x.id, name: x.name })), users: (r.users || []).filter((u) => !u.blocked).map((u) => ({ id: u.id, name: u.username })) }; } catch { A().people = { roles: [], users: [] }; }
  return A().people;
}
/** Qui voit : les 4 choix, et pour « Personnes choisies » les rôles et les comptes à cocher. */
export const whoFull = (f) => h`<div class="stack" data-who-picker>${who(f.level, 'level', AUDIENCES.map(([k]) => k))}
  <div class="stack" data-who-list${f.level === 'choisis' ? '' : ' hidden'}><p class="tiny muted">Chargement des rôles et des comptes…</p></div></div>`;
async function fillWho(f) {
  const box = document.querySelector('[data-who-list]'); if (!box) return; const p = await people(); if (!document.body.contains(box)) return;
  const chk = (name, id, label, on) => h`<label class="chk"><input type="checkbox" name="${name}" value="${id}"${raw(on ? ' checked' : '')} data-pick-${name === 'roles' ? 'role' : 'person'}="${id}"> <span>${label}</span></label>`;
  box.innerHTML = h`<b>Rôles</b>${p.roles.length ? p.roles.map((r) => chk('roles', r.id, r.name, (f.roles || []).includes(r.id))) : h`<p class="tiny muted">Aucun rôle créé pour l’instant.</p>`}<b>Personnes</b>${p.users.length ? p.users.map((u) => chk('people', u.id, u.name, (f.people || []).includes(u.id))) : h`<p class="tiny muted">Aucun compte pour l’instant.</p>`}`.s;
}
CHG.whoPick = (el) => { const box = document.querySelector('[data-who-list]'); if (box) box.hidden = el.value !== 'choisis'; };
const placeSel = (f) => h`<label>Place<select name="where"><option value="haut"${f.where === 'haut' ? ' selected' : ''}>En haut de la page</option>${f.after ? h`<option value="apres"${f.where === 'apres' ? ' selected' : ''}>Après « ${f.afterName || 'l’élément choisi'} »</option>` : ''}<option value="bas"${f.where === 'bas' ? ' selected' : ''}>En bas de la page</option></select></label>`;
function vItemForm() {
  const f = A().form, k = f.kind;
  const body = k === 'reglage' ? h`<label>Nom du réglage<input name="label" maxlength="40" value="${f.label || ''}" required data-add-label></label>
      <label>Petite phrase sous le nom (facultatif)<input name="note" maxlength="90" value="${f.note || ''}"></label>
      <fieldset class="stack" style="border:0;padding:0;margin:0"><legend><b>Genre</b></legend><div class="row wrapf"><label class="chip"><input type="radio" name="type" value="onoff" data-change="itemType"${f.type !== 'choix' ? ' checked' : ''}> Interrupteur (oui / non)</label><label class="chip"><input type="radio" name="type" value="choix" data-change="itemType"${f.type === 'choix' ? ' checked' : ''}> Un choix dans une liste</label></div></fieldset>
      <div class="stack" data-item-choix${f.type === 'choix' ? '' : ' hidden'}><label>Les choix (un par ligne, 2 à 8)<textarea name="optionsText" rows="4" maxlength="300" data-item-options>${f.optionsText || ''}</textarea></label><label>Numéro du choix de départ (1 = le premier)<input name="defIndex" type="number" min="1" max="8" value="${Number(f.def || 0) + 1}"></label></div>
      <label data-item-onoff${f.type === 'choix' ? ' hidden' : ''}>Au départ<select name="defOnoff"><option value="off"${f.def !== 'on' ? ' selected' : ''}>Coupé</option><option value="on"${f.def === 'on' ? ' selected' : ''}>Allumé</option></select></label>
      <p class="tiny muted">Chaque personne règle pour elle. Le réglage est retenu sur son compte, et un code ajouté ensuite peut le lire.</p>`
    : k === 'texte' ? h`<label>Titre (facultatif)<input name="label" maxlength="40" value="${f.label || ''}" data-add-label></label>
      <label>Le texte<textarea name="body" rows="5" maxlength="600" required data-item-body>${f.body || ''}</textarea></label>
      <label>Genre<select name="tone">${TONES.map(([t, n]) => h`<option value="${t}"${(f.tone || 'note') === t ? ' selected' : ''}>${n}</option>`)}</select></label>`
    : h`<label>Titre du schéma<input name="label" maxlength="40" value="${f.label || ''}" required data-add-label></label>
      <label>Petite phrase (facultatif)<input name="note" maxlength="90" value="${f.note || ''}"></label>
      <label>Les cases (une par ligne, 2 à 12)<textarea name="stepsText" rows="6" maxlength="1500" data-item-steps>${f.stepsText || ''}</textarea><span class="tiny muted">Pour une explication sous la case, écris « | » puis la phrase. Exemple : Pétrir | 10 minutes</span></label>
      <label>Sens des flèches<select name="dir"><option value="bas"${f.dir !== 'droite' ? ' selected' : ''}>Vers le bas</option><option value="droite"${f.dir === 'droite' ? ' selected' : ''}>Vers la droite</option></select></label>`;
  return h`<form data-submit="itemSave" class="stack" data-add-form data-item-kind="${k}"><h2 style="margin:0">${f.id ? `Changer ce ${KIND[k]}` : `➕ Ajouter un ${KIND[k]}`}</h2>
    <p class="small muted">Page : <b>${host.label(f.page)}</b></p>${body}${k === 'reglage' ? h`<p class="small muted" data-item-limits>Bon à savoir : un réglage posé ne change encore rien tout seul, on le branche ensuite dans le code. Pour un compte partagé ou un visiteur, le choix reste sur cet appareil.</p>` : ''}${placeSel(f)}${whoFull(f)}
    <div class="grid2"><button class="btn pri" data-save-item>${f.id ? 'Garder' : `Ajouter ce ${KIND[k]}`}</button><button type="button" class="btn" data-act="closeSheet">Annuler</button></div>
    ${f.id ? h`<div class="row wrapf"><button type="button" class="btn" data-act="addMove" data-id="-1" data-move-up>↑ Monter</button><button type="button" class="btn" data-act="addMove" data-id="1" data-move-down>↓ Descendre</button></div>` : ''}
    ${f.id ? h`<button type="button" class="btn danger" data-act="itemRemove" data-remove-item>Retirer ce ${KIND[k]}</button>` : ''}</form>`;
}
CHG.itemType = (el) => { const f = el.form; f.querySelector('[data-item-choix]').hidden = el.value !== 'choix'; f.querySelector('[data-item-onoff]').hidden = el.value === 'choix'; };
const openItem = () => { openSheet(vItemForm()); fillWho(A().form); };
ACT.addItem = (el) => {
  if (!isAdmin()) return; const page = host.page(); if (!page.startsWith('#/') && page !== 'player') { toast('On ne peut rien poser sur cette page. Garde plutôt une idée.', 4500); return; }
  if (page === 'player' && el.dataset.id === 'reglage') { toast('Pendant la séance, on ne pose qu’un texte ou un schéma, pour ne rien cacher.', 4500); return; }
  const p = el.dataset.after ? A().pick : null;
  A().form = { kind: el.dataset.id, type: 'onoff', def: 'off', tone: 'note', dir: 'bas', page, where: p && page !== 'player' ? 'apres' : 'bas', after: p?.key || '', afterName: p?.name || '', level: 'admin', roles: [], people: [] }; openItem();
};
/** La fiche d'un élément ajouté → le formulaire (pour la changer). */
export const formFromItem = (it) => ({ ...it, roles: it.roles || [], people: it.people || [], optionsText: (it.options || []).join('\n'), stepsText: (it.steps || []).map((x) => (x.note ? `${x.t} | ${x.note}` : x.t)).join('\n') });
SUBMIT.itemSave = async (form) => {
  const fd = new FormData(form), d = Object.fromEntries(fd), b = A().form, k = b.kind;
  const item = { id: b.id, kind: k, page: b.page, where: d.where, after: b.after, label: d.label || '', note: d.note || '', level: d.level, roles: fd.getAll('roles'), people: fd.getAll('people') };
  if (k === 'reglage') Object.assign(item, { type: d.type, options: LINES(d.optionsText), def: d.type === 'choix' ? String(Math.max(0, Number(d.defIndex || 1) - 1)) : d.defOnoff });
  else if (k === 'texte') Object.assign(item, { body: d.body || '', tone: d.tone });
  else Object.assign(item, { dir: d.dir, steps: LINES(d.stepsText).map((l) => { const [t, ...n] = l.split('|'); return { t: t.trim(), note: n.join('|').trim() }; }) });
  const r = await send({ op: 'element', item }, b.id ? 'Changé' : d.level === 'admin' ? 'Ajouté. Seuls les administrateurs le voient pour l’instant.' : 'Ajouté');
  if (r) { A().form = null; closeSheet(); ACT.eltOff(); }
};
ACT.itemRemove = async () => {
  const b = A().form; if (!b?.id || !(await ask(`Retirer ce ${KIND[b.kind]} ?`, { ok: 'Retirer', detail: `« ${b.label || 'Ce texte'} » disparaît pour tout le monde.` }))) return;
  if (await send({ op: 'retirer-element', id: b.id }, 'Retiré')) { closeSheet(); ACT.eltOff(); }
};

/* ───────── Choisir un élément ───────── */
function bar(on) {
  document.getElementById('eltbar')?.remove(); document.body.classList.toggle('eltpick', on); if (!on) return;
  const b = document.createElement('div'); b.id = 'eltbar';
  b.innerHTML = h`<span data-elt-name>${raw(BAR_TXT)}</span><button class="btn sm" data-act="editMore" aria-label="Toutes les actions : commentaires, textes, mise en page">⋯</button><button class="btn sm pri" data-act="eltOff">Terminer</button>`.s; document.body.append(b);
}
ACT.eltOn = () => { if (!isAdmin()) return; S.eltMode = true; closeSheet(); bar(true); render(); };
ACT.eltOff = () => { if (!S.eltMode) return; S.eltMode = false; closeRadial(); bar(false); render(); };
const short = (t, n = 50) => String(t || '').replace(/\s+/g, ' ').trim().slice(0, n);
/** Décrit ce qui a été touché : un bouton ajouté, un bouton du site, un bloc de la page, ou un simple texte. */
export function describe(node) {
  const mine = node.closest('[data-add-id]'); if (mine) return { added: mine.dataset.addId, name: short(mine.querySelector('b')?.textContent) };
  const btn = node.closest('[data-act]'), block = node.closest('[data-block]');
  const key = btn ? keyOfButton(btn.dataset.act, btn.dataset.id) : '';
  const [page, id] = (block?.dataset.block || '').split('.'), feature = (page === 'home' && SIMPLE[id]) || FEATURES[page]?.[id]?.l || '';
  const act = btn ? keysForAct(btn.dataset.act, btn.dataset.id || '')[0] || '' : '';
  if (key) return { key, name: short(btn.querySelector('b')?.textContent || btn.getAttribute('aria-label') || btn.textContent) || btn.dataset.act, block: block ? `bloc:${block.dataset.block}` : '', blockName: feature, fn: act };
  if (block) return { key: `bloc:${block.dataset.block}`, name: feature || id, fn: '' };
  const zone = node.closest('[data-zone]'); if (zone) return { key: `zone:${zone.dataset.zone}`, name: zoneName(zone) || 'Cette carte', fn: '', zone: true };
  return { key: '', name: short((node.closest('h1,h2,h3,p,li,label,.card') || node).textContent), fn: '' };
}
document.addEventListener('click', (e) => {
  if (!S.eltMode || e.target.closest('#eltbar, #adminbar, #radial, #sheet, #dialog, #toast, [data-rub-away]')) return;
  e.preventDefault(); e.stopPropagation(); const p = describe(e.target);
  if (p.added) {
    const it = adds().items.find((x) => x.id === p.added); if (it) { A().form = { ...formFromItem(it), afterName: '' }; openItem(); return; }
    const b = adds().buttons.find((x) => x.id === p.added); if (b) { A().form = { ...b, roles: b.roles || [], people: b.people || [] }; openSheet(vForm()); fillWho(A().form); } return;
  }
  p.hit = e.target; p.el = (p.key && (e.target.closest('[data-act]') || e.target.closest('[data-block]'))) || e.target.closest('.card, li, h1, h2, h3, p, label') || e.target; A().pick = p; showRadial(p, e.clientX, e.clientY);
}, true);
/* 26/12 (Martin) : un toucher sur un élément fait apparaître un cercle d'outils autour de lui ; « Plus » ouvre la fiche complète. */
const RADIAL = [
  ['ouvrir', '⤵️', 'Ouvrir ou replier (pour modifier ce qu’il y a dedans)', (p) => !!foldOf(p)],
  ['acces', '🔑', 'Qui y a accès', (p) => !!(p.key && canRestrict(p.key))],
  ['cacher', '🗑️', 'Supprimer (tu pourras le remettre)', (p) => !!(p.key && canRestrict(p.key)) && !p.key.startsWith('btn:dispBand:')], // titre d'une rubrique : un seul bouton, « Supprimer toute la rubrique »,
  ['monter', '↑', 'Monter', (p) => !!blockOf(p) || !!zoneOf(p)],
  ['descendre', '↓', 'Descendre', (p) => !!blockOf(p) || !!zoneOf(p)],
  ['forme', '🧩', 'Changer la forme (grand ou petite icône)', hasForms],
  ['deplacer', '🔀', 'Déplacer dans un autre menu', (p) => !blockOf(p)],
  ['organisation', '🧱', 'Changer la forme de la page : à dérouler, bandeau ou liste (pour tout le monde)', () => !!formeHub()],
  ['rubrique', '🗂️', 'Supprimer toute la rubrique (tu pourras la remettre)', (p) => !!rubOf(p) && !isGone(rubOf(p).key)],
  ['carte', '📦', 'Supprimer toute la carte (tu pourras la remettre)', (p) => !!cardOf(p) && !isGone(cardOf(p).key)],
  ['remettre', '↩️', 'Remettre', (p) => (!!cardOf(p) && isGone(cardOf(p).key)) || (!!rubOf(p) && isGone(rubOf(p).key)) || (!rubOf(p) && !!p.key && isGone(p.key))],
  ['ajouter', '➕', 'Ajouter à côté', (p) => !!p.key],
  ['miseenpage', '🧩', 'Organiser toute la page : blocs, ordre, tailles, couleurs (pour tout le monde)', () => !!FEATURES[S.tab] && !document.getElementById('player')?.classList.contains('open')],
  ['texte', '✏️', 'Changer le texte touché', () => true],
  ['idee', '💡', 'Une idée sur cet élément', () => true],
  ['plus', '⋯', 'Voir toutes les actions', () => true],
];
/** Le bloc de page qui contient l'élément touché (« home.create »), s'il peut être déplacé ou changer de forme par la mise en page. */
const blockOf = (p) => {
  const m = /^bloc:(\w+)\.([\w-]+)$/.exec(p.block || p.key || ''); if (!m || S.tab !== m[1]) return null;
  if (m[1] === 'home' && document.querySelector('[data-home-block]')) return HOME_SIMPLE.includes(m[2]) ? { page: 'homesimple', id: m[2], simple: true } : null; // accueil simple : 7 blocs à ordre fixe
  return FEATURES[m[1]]?.[m[2]] ? { page: m[1], id: m[2] } : null;
};
function hasForms(p) { const b = blockOf(p); return !!(b && (b.simple || FEATURES[b.page][b.id].k.length > 1 || foldable(FEATURES[b.page][b.id]))); }
/** La rubrique (bandeau ou zone dépliée) qui contient l'élément touché. */
function rubOf(p) {
  const n = (p.hit || p.el)?.closest?.('[data-acc], [data-display-band-body]'); if (!n) return p.key?.startsWith('btn:dispBand:') ? { key: p.key, name: p.name } : null;
  const id = n.dataset.acc || n.dataset.displayBandBody, head = document.querySelector(`[data-act=dispBand][data-id="${id}"] b`);
  return { key: `btn:dispBand:${id}`, name: short(head?.textContent) || id };
}
/** Le titre d'une partie repliée : pendant la modification un toucher ne l'ouvre pas, il faut donc un outil pour voir ce qu'il y a dedans. */
const foldOf = (p) => { const n = p.hit?.closest?.('summary, .acc-head[data-act=dispBand]'); return n && n.isConnected && (n.tagName !== 'SUMMARY' || n.parentElement?.tagName === 'DETAILS') ? n : null; };
/** Un bouton touché dans une carte (ou un bloc) : la carte entière, pour pouvoir la supprimer même quand elle n'est faite que de boutons. */
function cardOf(p) {
  if (!p.key?.startsWith('btn:') || rubOf(p)) return null; const n = p.hit?.closest?.('.card[data-zone], .setcard[data-zone], [data-block]'); if (!n || n.dataset.alerte !== undefined) return null;
  const key = n.dataset.block ? `bloc:${n.dataset.block}` : `zone:${n.dataset.zone}`; if (!canRestrict(key)) return null;
  const [page, id] = (n.dataset.block || '').split('.'); return { key, name: (n.dataset.block ? (page === 'home' && SIMPLE[id]) || FEATURES[page]?.[id]?.l : zoneName(n)) || 'Cette carte' };
}
const isGone = (k) => { const s = adds().see?.[k]; return !!s && s.level && s.level !== 'tous'; };
/** La carte (zone) touchée, si elle a une voisine à côté de laquelle elle peut passer. */
const zoneOf = (p) => { const n = (p.el?.dataset?.zone ? p.el : null) || ((p.zone || p.key?.startsWith('zone:')) && (p.el?.closest?.('[data-zone]') || p.hit?.closest?.('[data-zone]'))); return n && [...n.parentElement.children].filter((x) => x.dataset?.zone).length > 1 ? n : null; };
const BAR_TXT = '👆 <b>Touche un élément</b> de la page. ✏️ pour finir.';
let follow = null;
export function closeRadial() {
  document.getElementById('radial')?.remove(); document.querySelectorAll('.radial-on').forEach((x) => x.classList.remove('radial-on')); follow = null;
  const t = document.querySelector('#eltbar [data-elt-name]'); if (t) t.innerHTML = BAR_TXT;
}
/** Le cercle suit l'élément quand la page défile ; si l'élément sort de l'écran ou disparaît, il se ferme. */
function placeRadial() {
  const box = document.getElementById('radial'); if (!box || !follow) return; const { el, dx, dy, R } = follow;
  if (!el.isConnected) { closeRadial(); return; }
  const r = el.getBoundingClientRect(), y = r.top + dy, x = r.left + dx;
  if (r.bottom < 70 || r.top > innerHeight - 20 || y < 60 || y > innerHeight - 10) { closeRadial(); return; }
  box.style.left = `${Math.min(Math.max(x, R + 28), innerWidth - R - 28)}px`; box.style.top = `${Math.min(Math.max(y, R + 70), innerHeight - R - 28)}px`;
}
let tick = 0;
const later = () => { if (!follow || tick) return; tick = requestAnimationFrame(() => { tick = 0; placeRadial(); }); };
// Changer de page ferme le cercle : sinon il reste par-dessus la page suivante et empêche de toucher ses boutons.
addEventListener('hashchange', () => { if (follow) closeRadial(); });
addEventListener('scroll', later, { passive: true, capture: true }); addEventListener('resize', later);
function showRadial(p, x, y) {
  closeRadial();
  const tools = RADIAL.filter((t) => t[3](p)), R = tools.length > 11 ? 124 : tools.length > 10 ? 112 : tools.length > 7 ? 98 : 80;
  const el = p.el || document.body, r = el.getBoundingClientRect(); follow = { el, dx: x - r.left, dy: y - r.top, R };
  const box = document.createElement('div'); box.id = 'radial'; box.setAttribute('role', 'menu'); box.setAttribute('aria-label', `Outils pour ${p.name || 'cet élément'}`);
  box.innerHTML = h`${tools.map(([k, ic, t], i) => { const a = (-90 + (360 / tools.length) * i) * Math.PI / 180; return h`<button type="button" role="menuitem" class="radial-b" data-act="radial" data-id="${k}" aria-label="${t}" title="${t}" style="left:${Math.round(Math.cos(a) * R)}px;top:${Math.round(Math.sin(a) * R)}px">${ic}</button>`; })}<button type="button" class="radial-x" data-act="radialOff" aria-label="Fermer le cercle">✕</button>`.s;
  document.body.append(box); if (el !== document.body) el.classList.add('radial-on'); placeRadial();
  const t = document.querySelector('#eltbar [data-elt-name]'); if (t) t.innerHTML = h`🎯 Tu modifies : <b>${p.name || 'cet élément'}</b>`.s;
}
ACT.radialOff = () => closeRadial();
ACT.rubBack = async (el) => { if (await send({ op: 'voir', key: `btn:dispBand:${el.dataset.id}`, name: el.dataset.name, level: 'tous' }, `« ${el.dataset.name} » est remise`)) render(); };
ACT.formePick = async (el) => { closeSheet(); const hub = formeHub(); if (hub && await layQuick('formes', hub, el.dataset.id) === 'ok') { render(); setTimeout(() => A().keepFn?.(), 150); } };
ACT.radial = async (el) => {
  const p = A().pick, k = el.dataset.id; if (!p) return;
  const keep = () => { if (S.eltMode && p.el?.isConnected) { p.el.scrollIntoView({ block: 'center' }); const r = p.el.getBoundingClientRect(); showRadial(p, Math.min(Math.max(r.left + r.width / 2, 20), innerWidth - 20), Math.min(Math.max(r.top + Math.min(r.height / 2, 120), 100), innerHeight - 100)); } };
  closeRadial();
  if (k === 'ouvrir') { const n = foldOf(p); if (n) { if (n.tagName === 'SUMMARY') n.parentElement.open = !n.parentElement.open; else ACT.dispBand(n); } return; }
  if (k === 'acces' || k === 'plus') { showPick(); return; }
  if (k === 'monter' || k === 'descendre' || k === 'forme') {
    const zn = !blockOf(p) && zoneOf(p);
    if (zn && k !== 'forme') { const sw = zoneSwap(zn, k === 'monter' ? -1 : 1); if (!sw) { toast(k === 'monter' ? 'Elle est déjà tout en haut.' : 'Elle est déjà tout en bas.', 3000); keep(); return; } const gl = globalLayout(); try { await saveLayoutGlobal({ pages: { ...(gl.pages || {}), zones: sw.list }, off: gl.off || {} }); toast(`${k === 'monter' ? 'Montée' : 'Descendue'} (pour tout le monde)`, 3000); } catch (e) { toast(e.message, 4500, 'bad'); } render(); setTimeout(() => { p.el = document.querySelector(`[data-zone="${zn.dataset.zone}"]`) || p.el; keep(); }, 150); return; }
    const b = blockOf(p); if (!b) return; const r = await layQuick(b.page, b.id, k === 'monter' ? 'up' : k === 'descendre' ? 'down' : 'forme');
    if (r === 'bord') toast(k === 'forme' ? 'Ce bloc n’a qu’une seule forme.' : k === 'monter' ? 'Il est déjà tout en haut.' : 'Il est déjà tout en bas.', 3000);
    if (r === 'ok') { render(); setTimeout(() => { const n = document.querySelector(`[data-block="${(p.block || p.key).replace(/^bloc:/, '')}"]`); if (n) p.el = n; keep(); }, 120); } else keep(); return;
  }
  if (k === 'miseenpage') { closeRadial(); ACT.eltOff(); ACT.layEdit(); return; }
  if (k === 'organisation') {
    A().keepFn = keep; const cur = formeOf(formeHub());
    openSheet(h`<div class="stack"><h2 style="margin:0">Forme de cette page</h2><p class="small muted">Pour tout le monde. Rien n’est effacé : tu peux changer encore.</p>${FORMES.map(([id, t]) => h`<button class="btn${id === cur ? ' pri' : ''}" data-act="formePick" data-id="${id}">${t}${id === cur ? ' ✓' : ''}</button>`)}<button class="btn ghost" data-act="closeSheet">Fermer</button></div>`); return;
  }
  if (k === 'rubrique' || k === 'carte' || k === 'remettre') {
    const back = k === 'remettre', c = cardOf(p), r = (c && (k === 'carte' || isGone(c.key)) ? c : rubOf(p)) || { key: p.key, name: p.name };
    if (!back && !(await ask(`Supprimer ${k === 'carte' ? 'la carte' : 'la rubrique'} « ${r.name} » ?`, { ok: 'Supprimer', detail: 'Elle disparaît pour tout le monde sauf les administrateurs. Rien n’est effacé : tu pourras la remettre (touche-la puis « Remettre »).' }))) { keep(); return; }
    if (await send({ op: 'voir', key: r.key, name: r.name, level: back ? 'tous' : 'admin' }, back ? `« ${r.name} » est remise` : `« ${r.name} » supprimée (retour possible)`)) { render(); setTimeout(keep, 150); } else keep(); return;
  }
  if (k === 'deplacer') { ACT.eltOff(); ACT.editPlanOpen?.(); toast('Choisis « Ranger dans un autre menu » dans la fiche de la page.', 5000); return; }
  if (k === 'cacher') { if (await ask(`Supprimer « ${p.name} » ?`, { ok: 'Supprimer', detail: 'Seuls les administrateurs le voient encore. Rien n’est effacé : pour le remettre, touche-le puis « Qui y a accès » › Tous.' }) && await send({ op: 'voir', key: p.key, name: p.name, level: 'admin' }, `${p.name} : supprimé (retour possible)`)) A().pick = p; return; }
  if (k === 'ajouter') { ACT.addNew({ dataset: { after: '1' } }); return; }
  if (k === 'texte') { if (!openTextAt(p.hit || p.el, keep)) keep(); return; }
  if (k === 'idee') { showPick(); setTimeout(() => document.querySelector('[data-elt-sheet] [name=note]')?.focus(), 80); }
};
async function showPick() {
  const p = A().pick, seeNow = adds().see?.[p.key], level = A().seeChoisis === p.key ? 'choisis' : seeNow?.level || 'tous', fn = ACCESS_BY_KEY.get(p.fn), body = (levels) => h`<div class="stack" data-elt-sheet><h2 style="margin:0">${p.name || 'Élément choisi'}</h2>
    ${p.key && canRestrict(p.key) ? h`${who(level, 'who', AUDIENCES.map(([k]) => k))}${level === 'choisis' ? h`<div class="stack" data-see-choisis><div class="stack" data-who-list><p class="tiny muted">Chargement des rôles et des comptes…</p></div><button type="button" class="btn pri" data-act="seeSave" data-save-see>Garder ce choix</button></div>` : ''}<p class="tiny muted">Le changement compte tout de suite, pour tout le monde. Toi, tu continues à voir l’élément.</p>` : h`<p class="small" data-who-always>${p.key ? 'Cet élément est indispensable : tout le monde le voit.' : 'Cet endroit suit la page où il se trouve : il n’a pas de réglage à lui.'}</p>`}
    ${fn ? h`<div class="card flat stack" data-who-function="${p.fn}"><b>Fonction : ${fn.name}</b><p class="tiny muted">Ici on ouvre ou ferme vraiment la fonction, partout dans le site.</p>${levels ? h`<div class="row wrapf">${levelsFor(p.fn).map(([k, n]) => h`<button class="chip${k === (levels[p.fn] || defaultLevel(p.fn)) ? ' on' : ''}" aria-pressed="${k === (levels[p.fn] || defaultLevel(p.fn))}" data-act="eltFn" data-id="${k}">${n}</button>`)}</div>` : h`<p class="tiny muted">Chargement…</p>`}</div>` : ''}
    <form data-submit="eltIdea" class="row"><input class="input grow" name="note" maxlength="600" placeholder="Une idée pour cet élément…" aria-label="Une idée pour cet élément" required><button class="btn">💡 Noter</button></form>
    <div class="row wrapf">${p.key ? h`<button class="btn" data-act="addNew" data-after="1">➕ Ajouter un bouton après</button><button class="btn" data-act="addItem" data-id="reglage" data-after="1">➕ Un réglage après</button><button class="btn" data-act="addItem" data-id="texte" data-after="1">➕ Un texte après</button><button class="btn" data-act="addItem" data-id="schema" data-after="1">➕ Un schéma après</button>` : ''}${p.block ? h`<button class="btn" data-act="eltBlock">Choisir tout le bloc « ${p.blockName} »</button>` : ''}<button class="btn" data-act="setSub" data-id="acces">Qui a accès à quoi (tout le site)</button></div>
    <button class="btn ghost" data-act="closeSheet">Fermer</button></div>`;
  openSheet(body(null)); if (level === 'choisis') fillWho({ roles: seeNow?.roles || [], people: seeNow?.people || [] });
  if (!fn) return;
  try { const r = await api('GET', '/api/admin/acces'); if (A().pick === p && document.querySelector('[data-elt-sheet]')) openSheet(body(r.levels || {})); if (level === 'choisis') fillWho({ roles: seeNow?.roles || [], people: seeNow?.people || [] }); } catch (e) { toast(e.message, 4500, 'bad'); }
}
CHG.addWho = async (el) => { const p = A().pick, name = AUDIENCES.find(([k]) => k === el.value)[1]; if (el.value === 'choisis') { A().seeChoisis = p.key; showPick(); return; } A().seeChoisis = null; if (!await send({ op: 'voir', key: p.key, name: p.name, level: el.value }, `${p.name} : ${name.toLowerCase()}`)) showPick(); };
ACT.eltBlock = () => { const p = A().pick; A().pick = { key: p.block, name: p.blockName, fn: '' }; showPick(); };
ACT.eltFn = async (el) => {
  const p = A().pick, l = el.dataset.id, fn = ACCESS_BY_KEY.get(p.fn);
  if (l === 'personne' && !(await ask(`Fermer « ${fn.name} » ?`, { ok: 'Fermer', detail: 'Plus personne ne pourra s’en servir, toi compris. Rien n’est effacé.' }))) return;
  try { await api('PUT', '/api/admin/acces', { levels: { [p.fn]: l } }); toast(`« ${fn.name} » : ${levelsFor(p.fn).find(([k]) => k === l)[1].toLowerCase()}`); host.reload(); showPick(); } catch (e) { toast(e.message, 4500, 'bad'); }
};
SUBMIT.eltIdea = async (f) => { const note = String(new FormData(f).get('note') || '').trim(); if (note && await host.idea(note, A().pick.name)) { closeSheet(); toast('Idée notée sur cet élément'); } };
export const tabName = (page) => ADD_TABS[page.split('/')[1]] || page;

ACT.seeSave = async () => {
  const p = A().pick, box = document.querySelector('[data-elt-sheet]'); if (!p || !box) return;
  const pick = (n) => [...box.querySelectorAll(`[name=${n}]:checked`)].map((x) => x.value);
  if (await send({ op: 'voir', key: p.key, name: p.name, level: 'choisis', roles: pick('roles'), people: pick('people') }, `${p.name} : personnes choisies`)) { A().seeChoisis = null; showPick(); }
};
/** Monte ou descend l'ajout ouvert dans sa fiche. */
ACT.addMove = async (el) => { const b = A().form; if (b?.id && await send({ op: 'deplacer', id: b.id, dir: Number(el.dataset.id) }, Number(el.dataset.id) < 0 ? 'Monté' : 'Descendu')) { A().form = { ...b }; } };
