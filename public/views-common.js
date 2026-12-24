// views-common.js — pages reprises du Livre de recettes (24/12) : corbeille, réglages propres à l'appareil, « Avec ou sans
// Internet » ; et l'autre unité ajoutée après chaque mesure affichée (« 20 kg (44,1 lb) »).
import { h, toast, ask, fmtDay } from './ui.js';
import { S, ACT, CHG, render, device, setDeviceGroup, item, itemsOf, putItem, delItem, saveSeance, addHistory, saveEvent, queue } from './state.js';
import { DEVICE_GROUPS, isLocal } from './appareil.js';
import { offlineList, onlineList } from './connectivity.js';
import { TRASH_KINDS, TRASH_ITEMS, TRASH_DAYS, daysLeft, fromTrash, expired } from './trash.js';
import { twoUnits, plurals } from './units.js';
import { draw } from './traits.js';

/* ───────── Corbeille ───────── */
const trashList = () => itemsOf('trash').sort((a, b) => b.at - a.at);
export function vTrash() {
  const gone = expired(trashList()), list = trashList().filter((t) => !gone.includes(t.id));
  return h`<div class="card stack"><p class="small muted">Ce que tu supprimes reste ici ${TRASH_DAYS} jours, puis s’efface tout seul. « Reprendre » le remet à sa place.</p>
    ${list.length ? h`${list.map((t) => h`<div class="item" data-trash="${t.id}"><div class="ico" aria-hidden="true">${TRASH_KINDS[t.kind]?.[0] || '📄'}</div><div class="grow"><b>${t.name}</b><div class="tiny muted">${TRASH_KINDS[t.kind]?.[1] || 'Élément'} · supprimé le ${fmtDay(t.at)} · encore ${daysLeft(t)} jour${daysLeft(t) > 1 ? 's' : ''}</div></div>
      <button class="btn sm pri" data-act="trashBack" data-id="${t.id}">Reprendre</button><button class="btn sm danger" data-act="trashDrop" data-id="${t.id}" aria-label="Effacer pour toujours : ${t.name}">✕</button></div>`)}<button class="btn danger" data-act="trashEmpty">Vider la corbeille</button>` : h`<p class="small" data-trash-empty>Rien ici. Ce que tu supprimeras apparaîtra sur cette page.</p>`}</div>`;
}
ACT.trashBack = (el) => {
  const t = item('trash', el.dataset.id), x = t && fromTrash(t); if (!x) { toast('Cet élément ne peut pas être repris.', 4000, 'bad'); return; }
  if (x.kind === 'seance') saveSeance({ ...x.data, id: x.ref });
  else if (x.kind === 'history') { if (!S.history.some((y) => y.id === x.ref)) addHistory({ ...x.data, id: x.ref }); }
  else if (x.kind === 'event') saveEvent({ ...x.data, id: x.ref });
  else if (x.kind === 'exercise') { S.personal.push({ id: x.ref, name: t.name, data: x.data }); queue('POST', '/api/exercises/personal', { id: x.ref, exercise: x.data }); }
  else if (TRASH_ITEMS.includes(x.kind)) putItem(x.kind, x.ref, x.data);
  else return;
  delItem('trash', t.id); toast(`« ${t.name} » est de retour`); render();
};
ACT.trashDrop = async (el) => { const t = item('trash', el.dataset.id); if (!t || !(await ask(`Effacer « ${t.name} » pour toujours ?`, { ok: 'Effacer', danger: true }))) return; delItem('trash', t.id); render(); };
ACT.trashEmpty = async () => { const l = trashList(); if (!l.length || !(await ask(`Effacer pour toujours ${l.length > 1 ? `ces ${l.length} éléments` : 'cet élément'} ?`, { ok: 'Vider', danger: true }))) return; for (const t of l) delItem('trash', t.id); toast('Corbeille vidée'); render(); };

/* ───────── Sur cet appareil ou sur mon compte ───────── */
export function vDevice() {
  const dev = device();
  return h`<div class="card stack" data-choice-group="appareil"><p class="small muted">Tes réglages te suivent sur tous tes appareils. Coche un groupe pour le garder seulement ici, par exemple un grand affichage sur une tablette.</p>
    ${DEVICE_GROUPS.map((g) => { const on = isLocal(dev, g.id); return h`<label class="chk"><input type="checkbox" data-change="deviceGroup" name="${g.id}" ${on ? 'checked' : ''}><span class="grow">${g.label}<small class="tiny muted" style="display:block">${on ? 'Seulement sur cet appareil' : 'Partagé avec mon compte'}</small></span></label>`; })}</div>`;
}
CHG.deviceGroup = (el) => { setDeviceGroup(el.name, el.checked); toast(el.checked ? 'Gardé seulement sur cet appareil' : 'Partagé avec ton compte'); render(); };

/* ───────── Avec ou sans Internet ───────── */
export function vOffline() {
  const off = navigator.onLine === false, col = (title, list, mark) => h`<h3>${title}</h3><ul class="clean tight">${list.map((f) => h`<li data-net="${f.id}">${mark} <b>${f.name}</b><div class="tiny muted">${f.why}</div></li>`)}</ul>`;
  return h`<div class="card stack"><p role="status" data-net-status><b>${off ? '📴 Tu es hors connexion en ce moment.' : '📶 Tu es connecté à Internet en ce moment.'}</b></p><p class="small muted">L’app marche sans Internet pour l’essentiel.</p></div>
    <div class="card">${col('Marche sans Internet', offlineList(), '✅')}</div><div class="card">${col('Demande Internet', onlineList(), '📶')}</div>`;
}
for (const e of ['online', 'offline']) window.addEventListener(e, () => { if (S.tab === 'settings' && S.sub.settings === 'horsligne') render(); });

/* ───────── Deux unités partout ───────── */
const SKIP = 'option,textarea,input,script,style,svg,.stepper,.timer,[data-one-unit],[contenteditable=true],#textbar';
const HAS = /\d\s?(?:kg|lb|km|mi|mph|cm|po|°[CF]|min\/(?:km|mi))(?![\p{L}])/u;
// Ce que la personne a écrit elle-même (objectif « Courir 10 km », note, nom de séance) n'est jamais modifié.
let own = { at: 0, list: [] };
export function ownTexts() {
  if (Date.now() - own.at < 1000) return own.list;
  const out = new Set(), take = (v, depth = 0) => {
    if (typeof v === 'string') { if (v.length > 4 && HAS.test(v)) out.add(v.trim()); } else if (v && typeof v === 'object' && depth < 4) for (const x of Object.values(v)) take(x, depth + 1);
  };
  for (const it of S.items.values()) if (!it.del && it.c !== 'trash') take(it.d);
  for (const s of S.seances?.items || []) { take(s.name); take(s.note); }
  for (const x of S.history) { take(x.sessionName); take(x.data?.note); }
  for (const x of S.personal || []) { take(x.name); take(x.note); }
  own = { at: Date.now(), list: [...out] };
  return own.list;
}
export function addUnits(root) {
  if (S.settings?.twoUnits === false || S.textMode || !root?.isConnected || !HAS.test(root.textContent)) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    if (!HAS.test(n.data) || n.parentElement.closest(SKIP)) continue;
    if (ownTexts().some((t) => n.data.includes(t))) continue;
    const next = twoUnits(n.data); if (next !== n.data) n.data = next;
  }
}
/* ───────── Petits dessins au trait ───────── */
let written = { at: 0, list: [] };
const EMO = /\p{Extended_Pictographic}/u;
/** Ce que la personne a écrit avec un émoji (nom de séance, note, objectif) : laissé tel quel. Les réglages et choix de listes n'en font pas partie. */
function ownEmoji() {
  if (Date.now() - written.at < 1000) return written.list;
  const out = new Set(), take = (v) => { if (typeof v === 'string' && v.trim().length > 2 && EMO.test(v)) out.add(v.trim()); };
  for (const it of S.items.values()) if (!it.del && it.d) for (const k of ['name', 'title', 'label', 'note', 'text', 'body']) take(it.d[k]);
  for (const s of S.seances?.items || []) { take(s.name); take(s.note); }
  for (const x of S.history) { take(x.sessionName); take(x.data?.note); }
  written = { at: Date.now(), list: [...out] }; return written.list;
}
const drawn = (el) => { if (S.settings?.dessins !== 'emojis' && !S.textMode) draw(el, ownEmoji); };
/** Pluriels justes dans les textes du site (français). */
const POLISH = /\(s\)/, NO_POLISH = 'textarea,input,script,style,option,pre,code,[contenteditable=true]';
function polish(root) {
  if ((S.settings?.lang || 'fr') !== 'fr' || S.textMode || !root?.isConnected || !POLISH.test(root.textContent)) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) { const n = walker.currentNode; if (!POLISH.test(n.data) || n.parentElement.closest(NO_POLISH)) continue; const next = plurals(n.data); if (next !== n.data) n.data = next; }
}
const waiting = new Set();
new MutationObserver((list) => {
  if (!waiting.size) requestAnimationFrame(() => { const l = [...waiting]; waiting.clear(); for (const el of l) if (!l.some((o) => o !== el && o.contains(el))) { addUnits(el); polish(el); drawn(el); } });
  for (const m of list) if (m.target.nodeType === 1) waiting.add(m.target);
}).observe(document.body, { childList: true, subtree: true });
