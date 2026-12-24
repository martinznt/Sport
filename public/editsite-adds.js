// editsite-adds.js — « Modifier le site » (24/12, Martin) : ajouter un bouton, et choisir un élément de la page pour voir qui y a accès,
// le changer, ou y poser une idée. Mêmes étapes et mêmes mots que dans le Livre de recettes. Administrateurs seulement.
import { h, raw, openSheet, closeSheet, toast, ask } from './ui.js';
import { S, ACT, CHG, SUBMIT, api, render } from './state.js';
import { FEATURES } from './layout.js';
import { ACCESS_BY_KEY, levelsFor, defaultLevel, keysForAct } from './access-map.js';
import { AUDIENCES, DESTINATIONS, ADD_ICONS, ADD_TABS, canRestrict, keyOfButton } from './site-adds.js';
import { adds, setAdds } from './views-adds.js';

// Blocs de l'accueil simple (les autres noms viennent de la mise en page).
const SIMPLE = { now: 'Séance en cours', next: 'Ma prochaine séance', create: 'Créer une séance', begin: 'Pour commencer', install: 'Installer l’application', shortcuts: 'Mes raccourcis' };
const isAdmin = () => !!S.user?.isAdmin && !S.user?.guest;
const A = () => (S.admin.adds ||= { form: null, pick: null });
let host = { page: () => '', idea: async () => false }; // fourni par editsite.js
export const linkEditor = (x) => { host = x; };
async function send(body, done) {
  if (navigator.onLine === false) { toast('Il faut Internet pour ce changement : il s’applique à tout le monde.', 4500, 'bad'); return null; }
  try { const r = await api('POST', '/api/admin/site-adds', body); setAdds(S.user.id, r.adds); render(); toast(done, 4000); return r; } catch (e) { toast(e.message, 4500, 'bad'); return null; }
}
const who = (now, name) => h`<fieldset class="stack" style="border:0;padding:0;margin:0"><legend><b>Qui le voit</b></legend><div class="whobox">${AUDIENCES.map(([k, n, why]) => h`<label class="chk"><input type="radio" name="${name}" value="${k}"${raw(name === 'who' ? ' data-change="addWho"' : '')}${k === now ? ' checked' : ''}> <span><b>${n}</b><br><span class="tiny muted">${why}</span></span></label>`)}</div></fieldset>`;

/* ───────── Un bouton neuf, ou un bouton ajouté que l'on change ───────── */
function vForm() {
  const f = A().form, own = !DESTINATIONS.some(([k]) => k === f.to);
  return h`<form data-submit="addSave" class="stack" data-add-form><h2 style="margin:0">${f.id ? 'Changer ce bouton' : '➕ Ajouter un bouton'}</h2>
    <p class="small muted">Page : <b>${host.label(f.page)}</b></p>
    <label>Nom<input name="label" maxlength="40" value="${f.label || ''}" required></label>
    <label>Il mène à<select name="to" data-change="addTo"><option value=""${f.to === undefined ? ' selected' : ''}>Choisir une page</option>${DESTINATIONS.map(([k, n]) => h`<option value="${k}"${f.to === k ? ' selected' : ''}>${n}</option>`)}<option value="autre"${f.to !== undefined && own ? ' selected' : ''}>Une autre page ou un autre site</option></select></label>
    <label data-add-url${f.to !== undefined && own ? '' : ' hidden'}>Adresse complète<input name="url" inputmode="url" maxlength="500" placeholder="https://…" value="${own ? f.to || '' : ''}"></label>
    <label>Petite phrase (facultatif)<input name="note" maxlength="90" value="${f.note || ''}"></label>
    <fieldset style="border:0;padding:0;margin:0"><legend><b>Dessin</b></legend><div class="row wrapf">${ADD_ICONS.map((k) => h`<label class="chip iconpick"><input type="radio" name="icon" value="${k}"${k === f.icon ? ' checked' : ''} aria-label="Dessin ${k}"> ${k}</label>`)}</div></fieldset>
    <label>Place<select name="where"><option value="haut"${f.where === 'haut' ? ' selected' : ''}>En haut de la page</option>${f.after ? h`<option value="apres"${f.where === 'apres' ? ' selected' : ''}>Après « ${f.afterName || 'l’élément choisi'} »</option>` : ''}<option value="bas"${f.where === 'bas' ? ' selected' : ''}>En bas de la page</option></select></label>
    ${who(f.level, 'level')}
    <div class="grid2"><button class="btn pri">${f.id ? 'Garder' : 'Ajouter ce bouton'}</button><button type="button" class="btn" data-act="closeSheet">Annuler</button></div>
    ${f.id ? h`<button type="button" class="btn danger" data-act="addRemove">Retirer ce bouton</button>` : ''}</form>`;
}
ACT.addNew = (el) => {
  if (!isAdmin()) return; const page = host.page(); if (!page.startsWith('#/')) { toast('On ne peut pas poser de bouton pendant une séance. Garde plutôt une idée.', 4500); return; }
  const p = el.dataset.after ? A().pick : null;
  A().form = { icon: '⭐', page, where: p ? 'apres' : 'bas', after: p?.key || '', afterName: p?.name || '', level: 'admin' }; openSheet(vForm());
};
CHG.addTo = (el) => { const u = el.form.querySelector('[data-add-url]'); u.hidden = el.value !== 'autre'; if (!u.hidden) u.querySelector('input').focus(); };
SUBMIT.addSave = async (f) => {
  const d = Object.fromEntries(new FormData(f)), b = A().form; const to = d.to === 'autre' ? d.url : d.to;
  const r = await send({ op: 'bouton', button: { id: b.id, page: b.page, after: b.after, label: d.label, note: d.note, icon: d.icon, where: d.where, level: d.level, to } }, b.id ? 'Bouton changé' : d.level === 'admin' ? 'Bouton ajouté. Seuls les administrateurs le voient pour l’instant.' : 'Bouton ajouté');
  if (r) { A().form = null; closeSheet(); ACT.eltOff(); }
};
ACT.addRemove = async () => {
  const b = A().form; if (!b?.id || !(await ask('Retirer ce bouton ?', { ok: 'Retirer', detail: `« ${b.label} » disparaît pour tout le monde. La page où il mène ne change pas.` }))) return;
  if (await send({ op: 'retirer', id: b.id }, 'Bouton retiré')) { closeSheet(); ACT.eltOff(); }
};

/* ───────── Choisir un élément ───────── */
function bar(on) {
  document.getElementById('eltbar')?.remove(); document.body.classList.toggle('eltpick', on); if (!on) return;
  const b = document.createElement('div'); b.id = 'eltbar';
  b.innerHTML = h`<span>👆 <b>Touche un élément</b> de la page.</span><button class="btn sm pri" data-act="eltOff">Terminer</button>`.s; document.body.append(b);
}
ACT.eltOn = () => { if (!isAdmin()) return; S.eltMode = true; closeSheet(); bar(true); render(); };
ACT.eltOff = () => { if (!S.eltMode) return; S.eltMode = false; bar(false); render(); };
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
  return { key: '', name: short((node.closest('h1,h2,h3,p,li,label,.card') || node).textContent), fn: '' };
}
document.addEventListener('click', (e) => {
  if (!S.eltMode || e.target.closest('#eltbar, #adminbar, #sheet, #dialog, #toast')) return;
  e.preventDefault(); e.stopPropagation(); const p = describe(e.target);
  if (p.added) { const b = adds().buttons.find((x) => x.id === p.added); if (b) { A().form = { ...b }; openSheet(vForm()); } return; }
  A().pick = p; showPick();
}, true);
async function showPick() {
  const p = A().pick, level = adds().see?.[p.key]?.level || 'tous', fn = ACCESS_BY_KEY.get(p.fn), body = (levels) => h`<div class="stack" data-elt-sheet><h2 style="margin:0">${p.name || 'Élément choisi'}</h2>
    ${p.key && canRestrict(p.key) ? h`${who(level, 'who')}<p class="tiny muted">Le changement compte tout de suite, pour tout le monde. Toi, tu continues à voir l’élément.</p>` : h`<p class="small" data-who-always>${p.key ? 'Cet élément est indispensable : tout le monde le voit.' : 'Cet endroit suit la page où il se trouve : il n’a pas de réglage à lui.'}</p>`}
    ${fn ? h`<div class="card flat stack" data-who-function="${p.fn}"><b>Fonction : ${fn.name}</b><p class="tiny muted">Ici on ouvre ou ferme vraiment la fonction, partout dans le site.</p>${levels ? h`<div class="row wrapf">${levelsFor(p.fn).map(([k, n]) => h`<button class="chip${k === (levels[p.fn] || defaultLevel(p.fn)) ? ' on' : ''}" aria-pressed="${k === (levels[p.fn] || defaultLevel(p.fn))}" data-act="eltFn" data-id="${k}">${n}</button>`)}</div>` : h`<p class="tiny muted">Chargement…</p>`}</div>` : ''}
    <form data-submit="eltIdea" class="row"><input class="input grow" name="note" maxlength="600" placeholder="Une idée pour cet élément…" aria-label="Une idée pour cet élément" required><button class="btn">💡 Noter</button></form>
    <div class="row wrapf">${p.key ? h`<button class="btn" data-act="addNew" data-after="1">➕ Ajouter un bouton après</button>` : ''}${p.block ? h`<button class="btn" data-act="eltBlock">Choisir tout le bloc « ${p.blockName} »</button>` : ''}<button class="btn" data-act="setSub" data-id="acces">Qui a accès à quoi (tout le site)</button></div>
    <button class="btn ghost" data-act="closeSheet">Fermer</button></div>`;
  openSheet(body(null)); if (!fn) return;
  try { const r = await api('GET', '/api/admin/acces'); if (A().pick === p && document.querySelector('[data-elt-sheet]')) openSheet(body(r.levels || {})); } catch (e) { toast(e.message, 4500, 'bad'); }
}
CHG.addWho = async (el) => { const p = A().pick, name = AUDIENCES.find(([k]) => k === el.value)[1]; if (!await send({ op: 'voir', key: p.key, name: p.name, level: el.value }, `${p.name} : ${name.toLowerCase()}`)) showPick(); };
ACT.eltBlock = () => { const p = A().pick; A().pick = { key: p.block, name: p.blockName, fn: '' }; showPick(); };
ACT.eltFn = async (el) => {
  const p = A().pick, l = el.dataset.id, fn = ACCESS_BY_KEY.get(p.fn);
  if (l === 'personne' && !(await ask(`Fermer « ${fn.name} » ?`, { ok: 'Fermer', detail: 'Plus personne ne pourra s’en servir, toi compris. Rien n’est effacé.' }))) return;
  try { await api('PUT', '/api/admin/acces', { levels: { [p.fn]: l } }); toast(`« ${fn.name} » : ${levelsFor(p.fn).find(([k]) => k === l)[1].toLowerCase()}`); host.reload(); showPick(); } catch (e) { toast(e.message, 4500, 'bad'); }
};
SUBMIT.eltIdea = async (f) => { const note = String(new FormData(f).get('note') || '').trim(); if (note && await host.idea(note, A().pick.name)) { closeSheet(); toast('Idée notée sur cet élément'); } };
export const tabName = (page) => ADD_TABS[page.split('/')[1]] || page;
