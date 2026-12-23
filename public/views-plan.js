// views-plan.js — « Plan du site » (23/12/2026, demande de Martin : le même outil que dans le Livre de recettes).
// Administration › Modifier le site › 🗺️ Plan du site. Une carte par rubrique, page ou fonctionnalité du site : on la
// renomme, on la range, on lui donne un état et une note. Rien ici ne change le vrai site : ce sont des PROPOSITIONS,
// enregistrées à part (clé additive « admin:plan »). Vue Liste (téléphone) et vue Tableau, annuler / rétablir,
// parcours, différences avec le site actuel, historique, « Copier mes propositions ».
// Hors connexion : une copie est gardée sur l'appareil (jamais de secret) et part au retour du réseau.
import { h, toast, askText, ask, closeSheet } from './ui.js';
import { S, ACT, CHG, api, render, go } from './state.js';
import { adminShows } from './admin-pages.js';
import { currentPageKey, commentsFor, loadComments } from './editsite.js';
import { COMMENT_TAGS } from './site-comments.js';
import { PLAN_ETATS, planIdOfKey, buildNodes, layoutNodes, countByEtat, sanitizeOverlay, newPlanId, diffPlan, planToMarkdown, PARCOURS, NODE_W, NODE_H } from './site-plan.js';

const ETAT_LABEL = Object.fromEntries(PLAN_ETATS);
const KIND_LABEL = { rubrique: 'Rubrique', page: 'Page', fonction: 'Fonctionnalité' };
const CHILD_KIND = { rubrique: 'page', page: 'fonction' };
const TAG = Object.fromEntries(COMMENT_TAGS);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

const P = () => (S.admin.plan ||= { overlay: null, loaded: false, error: '', sel: null, filter: '', parcours: '', mode: window.innerWidth < 700 ? 'liste' : 'tableau', full: false, zoom: 0.8, save: 'ok', undo: [], redo: [] });
const localKey = () => `seances_plan_du_site:${S.user?.id || ''}`;
function readLocal() { try { const v = JSON.parse(localStorage.getItem(localKey()) || 'null'); return v && typeof v === 'object' ? { overlay: sanitizeOverlay(v.overlay), pending: !!v.pending } : null; } catch { return null; } }
function writeLocal(overlay, pending) { try { localStorage.setItem(localKey(), JSON.stringify({ overlay, pending })); } catch { /* stockage plein : pas grave */ } }
const isNet = (e) => !!e && (e.offline || navigator.onLine === false);

let timer = 0;
async function load() {
  const p = P(), token = S.user?.id;
  try {
    const r = await api('GET', '/api/admin/plan');
    if (S.user?.id !== token) return;
    const local = readLocal();
    p.overlay = local?.pending ? local.overlay : sanitizeOverlay(r.overlay); // une copie « à envoyer » passe avant le serveur
    if (!local?.pending) writeLocal(p.overlay, false); // copie pour ouvrir le plan sans réseau
    p.loaded = true; p.error = '';
    if (local?.pending) push();
  } catch (e) {
    if (S.user?.id !== token) return;
    const local = readLocal();
    if (local) { p.overlay = local.overlay; p.loaded = true; p.save = local.pending ? 'device' : 'ok'; p.error = ''; } else p.error = e.offline ? 'Connexion requise pour ouvrir le plan la première fois.' : e.message;
  }
  if (adminShows('plan')) render();
}
async function push() {
  const p = P();
  try { await api('PUT', '/api/admin/plan', { overlay: p.overlay }); writeLocal(p.overlay, false); p.save = 'ok'; return true; } catch (e) {
    if (isNet(e)) p.save = 'device'; else { p.save = 'error'; toast(e.message || 'Plan non enregistré.', 4000, 'bad'); }
    return false;
  } finally { if (adminShows('plan')) render(); }
}
function save() {
  const p = P();
  writeLocal(p.overlay, true); // d'abord sur l'appareil : rien ne se perd si le réseau manque
  p.save = 'saving';
  clearTimeout(timer); timer = setTimeout(push, 600);
}
addEventListener('online', () => { const l = readLocal(); if (l?.pending && S.user?.isAdmin && S.admin.plan) { S.admin.plan.overlay = l.overlay; push(); } });

const snap = () => JSON.stringify(P().overlay);
const core = (o) => JSON.stringify({ ...o, journal: [] }); // un changement sans effet (même valeur) n'est ni noté ni annulable
function mutate(fnc, label = 'Modification') {
  const p = P(), before = snap(), beforeCore = core(p.overlay);
  fnc(p.overlay);
  p.overlay = sanitizeOverlay(p.overlay);
  if (core(p.overlay) === beforeCore) { render(); return; }
  p.overlay.journal = [...(p.overlay.journal || []), { at: new Date().toISOString(), t: label }];
  p.overlay = sanitizeOverlay(p.overlay);
  p.undo.push(before); if (p.undo.length > 100) p.undo.shift(); p.redo.length = 0;
  save(); render();
}
const restore = (json) => { const p = P(); p.overlay = sanitizeOverlay(JSON.parse(json)); save(); render(); };

const SAVE_TXT = { saving: 'Enregistrement…', error: 'Pas enregistré : réessaie.', device: 'Gardé sur cet appareil : envoyé au retour du réseau.', ok: 'Enregistré' };
const matches = (n, f) => !f || `${n.titre} ${n.id} ${n.route || ''}`.toLowerCase().includes(f);

function rowOf(n, depth, p, steps) {
  const si = steps.indexOf(n.id);
  return h`<button type="button" class="plan-row k-${n.kind} e-${n.etat}${p.sel === n.id ? ' sel' : ''}${si >= 0 ? ' hit' : ''}" style="padding-left:${0.6 + depth * 1.1}rem" data-act="planSel" data-id="${n.id}" aria-pressed="${p.sel === n.id}">
    <span class="plan-row-id">${si >= 0 ? `Étape ${si + 1} · ${n.id}` : n.id}</span><span class="plan-row-t">${n.titre}</span>${n.etat !== 'actuel' ? h`<span class="plan-node-e">${ETAT_LABEL[n.etat]}</span>` : ''}</button>`;
}

function listView(nodes, p) {
  const kids = new Map();
  for (const n of nodes) { const k = n.parent || ''; if (!kids.has(k)) kids.set(k, []); kids.get(k).push(n); }
  const steps = p.parcours ? PARCOURS.find((x) => x.id === p.parcours)?.pas || [] : [];
  const walk = (x) => [x, ...(kids.get(x.id) || []).flatMap(walk)];
  const sub = (n, depth) => [[n, depth], ...(kids.get(n.id) || []).flatMap((c) => sub(c, depth + 1))];
  const blocks = (kids.get('') || []).map((r) => {
    const all = walk(r);
    if (p.filter && !all.some((x) => matches(x, p.filter))) return '';
    const body = [[r, 0], ...(kids.get(r.id) || []).flatMap((c) => sub(c, 1))].filter(([x]) => matches(x, p.filter) || x === r && !p.filter);
    return h`<details class="plan-rub"${p.filter || r.id === 'R-01' ? ' open' : ''}><summary><span class="plan-row-id">${r.id}</span><b>${r.titre}</b><span class="plan-rub-n">${all.length - 1}</span></summary>
      <div class="plan-rub-body">${body.map(([x, d]) => rowOf(x, d, p, steps))}</div></details>`;
  }).filter((x) => x !== '');
  return h`<div class="plan-listview" data-plan-list>${blocks.length ? blocks : h`<p class="plan-hint small muted">Rien ne correspond à cette recherche.</p>`}</div>`;
}

function tableView(nodes, p) {
  const pos = layoutNodes(nodes, p.overlay);
  let maxX = 0, maxY = 0;
  for (const n of nodes) { const q = pos.get(n.id); maxX = Math.max(maxX, q.x + NODE_W); maxY = Math.max(maxY, q.y + NODE_H); }
  const steps = p.parcours ? PARCOURS.find((x) => x.id === p.parcours)?.pas || [] : [];
  const edges = nodes.filter((n) => n.parent && pos.has(n.parent)).map((n) => { const a = pos.get(n.parent), q = pos.get(n.id); return `M${a.x + 13} ${a.y + NODE_H} V${q.y + NODE_H / 2} H${q.x}`; });
  const f = p.filter;
  return h`<div class="plan-stage" tabindex="0" data-plan-stage data-zoom="${p.zoom.toFixed(2)}" aria-label="Plan du site. Fais défiler pour te déplacer, touche une fiche pour la choisir.">
    <div class="plan-world" style="width:${maxX + 40}px;height:${maxY + 40}px;transform:scale(${p.zoom});transform-origin:0 0">
      <svg class="plan-edges" width="${maxX + 40}" height="${maxY + 40}" aria-hidden="true"><path d="${edges.join(' ')}"/></svg>
      ${nodes.map((n) => { const q = pos.get(n.id), si = steps.indexOf(n.id), hit = f && matches(n, f); const dim = (f && !hit) || (p.parcours && si < 0);
        return h`<button type="button" class="plan-node k-${n.kind} e-${n.etat}${p.sel === n.id ? ' sel' : ''}${dim ? ' dim' : ''}${hit || si >= 0 ? ' hit' : ''}" data-act="planSel" data-id="${n.id}" style="left:${q.x}px;top:${q.y}px;width:${NODE_W}px;height:${NODE_H}px" aria-pressed="${p.sel === n.id}">
          <span class="plan-node-id">${si >= 0 ? `Étape ${si + 1} · ${n.id}` : n.id}</span><span class="plan-node-t">${n.titre}</span>${n.etat !== 'actuel' ? h`<span class="plan-node-e">${ETAT_LABEL[n.etat]}</span>` : ''}</button>`; })}
    </div></div>`;
}

function overview(p) {
  const d = diffPlan(p.overlay);
  const li = (title, arr) => (arr.length ? h`<h3 class="plan-h3">${title} (${arr.length})</h3><ul class="clean tight small">${arr.slice(0, 30).map((x) => h`<li><button type="button" class="plan-link" data-act="planSel" data-id="${x.id}">${x.id} · ${x.titre}</button></li>`)}</ul>` : '');
  const any = d.ajouts.length + d.deplaces.length + d.renommes.length + d.etats.length + d.notes.length;
  const j = (p.overlay.journal || []).slice(-15).reverse();
  return h`<h2 class="plan-h">Mode d’emploi</h2>
    <p class="small">Chaque carte est une rubrique, une page ou une fonctionnalité du site. Touche une carte pour la renommer, la ranger ailleurs, lui donner un état ou une note.</p>
    <p class="plan-hint small muted">Rien ici ne change le vrai site : ce sont des propositions, à copier ensuite avec « Copier mes propositions ».</p>
    <div class="row wrapf"><button type="button" class="btn pri" data-act="planAddRub">➕ Ajouter une rubrique</button></div>
    <h3 class="plan-h3">Parcours : suivre ce que fait une personne</h3>
    <div class="row wrapf">${PARCOURS.map((x) => h`<button type="button" class="btn${p.parcours === x.id ? ' pri' : ''}" data-act="planParcours" data-id="${x.id}" data-parcours="${x.id}" aria-pressed="${p.parcours === x.id}">${x.titre}</button>`)}</div>
    <h3 class="plan-h3">Site actuel ou proposé : ce qui change</h3>
    ${any ? h`${li('Ajoutés', d.ajouts)}${li('Déplacés', d.deplaces)}${li('Renommés', d.renommes)}${li('Avec un état choisi', d.etats)}${li('Avec une note', d.notes)}` : h`<p class="plan-hint small muted">Aucune différence : le plan est comme le site actuel.</p>`}
    <h3 class="plan-h3">Historique</h3>
    ${j.length ? h`<ul class="clean tight small" data-plan-journal>${j.map((x) => h`<li>${new Date(x.at).toLocaleString('fr-FR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })} · ${x.t}</li>`)}</ul>` : h`<p class="plan-hint small muted">Rien encore. Annuler et Rétablir sont en haut.</p>`}`;
}

function commentBlock(n) {
  if (!n.key) return '';
  const list = commentsFor(n.key);
  return list.length ? h`<div class="card flat stack" data-plan-comments><b class="small">💬 Tes commentaires sur cette page (${list.length})</b>${list.map((c) => h`<p class="small"><b>${TAG[c.tag]}</b> · ${c.note}</p>`)}</div>` : '';
}
function panel(n, nodes, p) {
  if (!n) return overview(p);
  const parents = nodes.filter((x) => x.id !== n.id && ((n.kind === 'page' && x.kind === 'rubrique') || (n.kind === 'fonction' && x.kind === 'page')));
  return h`<p class="plan-kind small muted">${KIND_LABEL[n.kind]} · ${n.id}${n.added ? ' · ajoutée par toi' : ''}</p>
    <h2 class="plan-h">${n.titre}</h2>
    ${n.route ? h`<p class="small muted">Adresse : <code>${n.route}</code></p>` : ''}${n.code ? h`<p class="small muted">Code : <code>${n.code}</code></p>` : ''}
    <label class="plan-field"><span>Nom</span><input class="input" type="text" maxlength="80" value="${n.titre}" aria-label="Nom de cette carte" data-change="planName" data-id="${n.id}"></label>
    ${n.titreBase ? h`<p class="small muted">Nom actuel du site : « ${n.titreBase} »</p>` : ''}
    ${commentBlock(n)}
    <label class="plan-field"><span>État</span><select class="input" data-change="planEtat" data-id="${n.id}">${PLAN_ETATS.filter(([k]) => !n.added || k !== 'actuel').map(([k, t]) => h`<option value="${k}"${n.etat === k ? ' selected' : ''}>${t}</option>`)}</select></label>
    <label class="plan-field"><span>Note</span><textarea class="input" rows="4" maxlength="600" placeholder="Une idée, une question, ce qu’il faudrait changer…" data-change="planNote" data-id="${n.id}">${n.note || ''}</textarea></label>
    ${parents.length ? h`<label class="plan-field"><span>Ranger dans</span><select class="input" data-change="planMove" data-id="${n.id}">${parents.map((x) => h`<option value="${x.id}"${n.parent === x.id ? ' selected' : ''}>${x.id} · ${x.titre}</option>`)}</select></label>` : ''}
    <div class="row wrapf">
      ${n.route ? h`<a class="btn" href="${n.route}">👁️ Voir cette page dans le site</a>` : ''}
      ${CHILD_KIND[n.kind] ? h`<button type="button" class="btn pri" data-act="planAddChild" data-id="${n.id}">➕ ${n.kind === 'rubrique' ? 'Ajouter une page ici' : 'Ajouter une fonctionnalité ici'}</button>` : ''}
      ${n.added ? h`<button type="button" class="btn danger" data-act="planRemove" data-id="${n.id}">🗑️ Retirer cette proposition</button>` : ''}
      <button type="button" class="btn" data-act="planClose">Fermer</button></div>`;
}

export function vPlan() {
  const p = P();
  if (!S.admin.edit?.loaded) loadComments().then(() => { if (adminShows('plan')) render(); });
  if (!p.loaded && !p.error && !p.loading) { p.loading = true; load().finally(() => { p.loading = false; }); }
  if (p.error) return h`<section class="card stack" data-plan><h3>🗺️ Plan du site</h3><p class="err small">${p.error}</p><button class="btn" data-act="planReload">Réessayer</button></section>`;
  if (!p.loaded) return h`<section class="card stack" data-plan><h3>🗺️ Plan du site</h3><p class="small muted">Ouverture du plan…</p></section>`;
  const nodes = buildNodes(p.overlay);
  const sel = nodes.find((x) => x.id === p.sel) || null;
  const c = countByEtat(nodes);
  return h`<section class="card stack plan${p.full ? ' plan-full' : ''}${p.mode === 'liste' ? ' mode-liste' : ''}${sel ? ' has-sel' : ''}" data-plan>
    <div class="row between wrapf"><h3>🗺️ Plan du site</h3><span class="plan-save small muted" role="status">${SAVE_TXT[p.save] || ''}</span></div>
    <p class="small">Toutes les rubriques, pages et fonctionnalités du site. Pour réfléchir à ce qui change : rien ici ne modifie le vrai site.</p>
    <div class="row wrapf">
      <button type="button" class="btn${p.mode === 'liste' ? ' pri' : ''}" data-act="planMode" data-mode="liste" aria-pressed="${p.mode === 'liste'}">Liste</button>
      <button type="button" class="btn${p.mode === 'tableau' ? ' pri' : ''}" data-act="planMode" data-mode="tableau" aria-pressed="${p.mode === 'tableau'}">Tableau</button>
      <button type="button" class="btn" data-act="planFull" aria-pressed="${p.full}">${p.full ? 'Quitter le plein écran' : 'Plein écran'}</button>
      <button type="button" class="btn" data-act="planUndo"${p.undo.length ? '' : ' disabled'}>↩️ Annuler</button>
      <button type="button" class="btn" data-act="planRedo"${p.redo.length ? '' : ' disabled'}>↪️ Rétablir</button>
      ${p.mode === 'tableau' ? h`<button type="button" class="btn" data-act="planZoom" data-f="0.8" aria-label="Zoom arrière">➖</button><button type="button" class="btn" data-act="planZoom" data-f="1.25" aria-label="Zoom avant">➕</button>` : ''}
      <button type="button" class="btn" data-act="planCopy">📋 Copier mes propositions</button></div>
    <input class="input plan-search" type="search" placeholder="Chercher une page ou une fonction" aria-label="Chercher dans le plan" value="${p.filter}" data-change="planSearch">
    <div class="row wrapf">${PLAN_ETATS.map(([k, t]) => h`<span class="plan-chip e-${k}">${t} : ${c[k]}</span>`)}</div>
    <div class="plan-body">${p.mode === 'liste' ? listView(nodes, p) : tableView(nodes, p)}<aside class="plan-panel stack" aria-live="polite">${panel(sel, nodes, p)}</aside></div>
  </section>`;
}

/** Une idée (commentaire) devient en un clic une carte « proposition » du Plan, rangée dans la page concernée. */
ACT.editCommentToPlan = async (el) => {
  const c = (S.admin.edit?.list || []).find((x) => x.id === el.dataset.id); if (!c) return;
  const p = P();
  if (!p.loaded) { await load(); if (!p.loaded) { toast('Plan non disponible : réessaie.', 4000, 'bad'); return; } }
  const titre = c.note.replace(/\s+/g, ' ').slice(0, 70), pageId = planIdOfKey(c.page);
  if (p.overlay.added.some((a) => a.note === c.note && a.parent === (pageId || null))) { toast('Cette idée est déjà dans le Plan.', 3000); return; }
  const id = newPlanId();
  mutate((o) => o.added.push(pageId ? { id, kind: 'fonction', parent: pageId, titre, note: c.note, etat: 'proposition' } : { id, kind: 'rubrique', parent: null, titre, note: c.note, etat: 'proposition' }), `Idée ajoutée : « ${titre} »`);
  closeSheet(); toast('Carte ajoutée au Plan (état : proposition).', 3500);
};

/* Téléphone : zoom à deux doigts sur le tableau. */
{
  let start = null;
  const dist = (t) => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
  const setZoom = (z) => {
    const p = P(); p.zoom = clamp(z, 0.3, 2);
    const w = document.querySelector('.plan-world'); if (w) w.style.transform = `scale(${p.zoom})`;
    const st = document.querySelector('[data-plan-stage]'); if (st) st.dataset.zoom = p.zoom.toFixed(2);
  };
  document.addEventListener('touchstart', (e) => { if (e.touches.length === 2 && e.target.closest?.('[data-plan-stage]')) start = { d: dist(e.touches), z: P().zoom }; }, { passive: true });
  document.addEventListener('touchmove', (e) => { if (start && e.touches.length === 2) { e.preventDefault(); setZoom(start.z * dist(e.touches) / start.d); } }, { passive: false });
  document.addEventListener('touchend', (e) => { if (e.touches.length < 2) start = null; }, { passive: true });
}

/** Depuis le bouton ✏️ d'une page : ouvre le plan sur la fiche de cette page. */
ACT.editPlanOpen = () => { const p = P(), id = planIdOfKey(currentPageKey()); if (id) p.sel = id; closeSheet(); go('settings', 'plan'); };
ACT.planReload = () => { const p = P(); p.error = ''; p.loaded = false; render(); };
ACT.planSel = (el) => { const p = P(); p.sel = el.dataset.id; render(); document.querySelector('.plan-panel')?.scrollIntoView?.({ block: 'nearest' }); };
ACT.planClose = () => { P().sel = null; render(); };
ACT.planMode = (el) => { const p = P(); p.mode = el.dataset.mode === 'tableau' ? 'tableau' : 'liste'; render(); };
ACT.planFull = () => { const p = P(); p.full = !p.full; render(); };
ACT.planZoom = (el) => { const p = P(); p.zoom = clamp(p.zoom * Number(el.dataset.f || 1), 0.3, 2); render(); };
ACT.planParcours = (el) => { const p = P(); p.parcours = p.parcours === el.dataset.id ? '' : el.dataset.id; render(); };
ACT.planUndo = () => { const p = P(); if (!p.undo.length) return; p.redo.push(snap()); restore(p.undo.pop()); };
ACT.planRedo = () => { const p = P(); if (!p.redo.length) return; p.undo.push(snap()); restore(p.redo.pop()); };
ACT.planCopy = async () => {
  const text = planToMarkdown(P().overlay);
  try { await navigator.clipboard.writeText(text); toast('Propositions copiées'); } catch { toast('Copie impossible ici : sélectionne le texte à la main.', 4000); }
};
async function addNode(kind, parent, label) {
  const titre = (await askText(label, { ok: 'Ajouter', max: 80 }) || '').trim();
  if (!titre) return;
  const id = newPlanId();
  mutate((o) => o.added.push({ id, kind, parent, titre, note: '', etat: 'proposition' }), `${KIND_LABEL[kind]} ajoutée : « ${titre} »`);
  P().sel = id; render();
}
ACT.planAddRub = () => addNode('rubrique', null, 'Nom de la nouvelle rubrique');
ACT.planAddChild = (el) => {
  const n = buildNodes(P().overlay).find((x) => x.id === el.dataset.id);
  if (n && CHILD_KIND[n.kind]) return addNode(CHILD_KIND[n.kind], n.id, n.kind === 'rubrique' ? 'Nom de la nouvelle page' : 'Nom de la nouvelle fonctionnalité');
};
ACT.planRemove = async (el) => {
  const n = buildNodes(P().overlay).find((x) => x.id === el.dataset.id);
  if (!n || !n.added || !(await ask(`Retirer « ${n.titre} » ?`, { ok: 'Retirer', danger: true, detail: 'Les cartes ajoutées dedans sont retirées aussi. Tu peux annuler.' }))) return;
  mutate((o) => {
    const gone = new Set([n.id]);
    for (let again = true; again;) { again = false; for (const a of o.added) if (!gone.has(a.id) && gone.has(a.parent)) { gone.add(a.id); again = true; } }
    o.added = o.added.filter((a) => !gone.has(a.id));
    for (const k of ['moved', 'etat', 'notes', 'pos', 'titres']) for (const id of gone) delete o[k][id];
  }, `Retiré : « ${n.titre} »`);
  P().sel = null; render();
};
CHG.planSearch = (el) => { P().filter = String(el.value || '').trim().toLowerCase(); render(); };
CHG.planName = (el) => {
  const n = buildNodes(P().overlay).find((x) => x.id === el.dataset.id), v = String(el.value || '').trim();
  if (!n) return;
  if (!v) { render(); return; }
  mutate((o) => { if (n.added) { const a = o.added.find((x) => x.id === n.id); if (a) a.titre = v; } else if (v === (n.titreBase || n.titre) && n.titreBase) delete o.titres[n.id]; else o.titres[n.id] = v; }, `Renommé : ${n.id} → « ${v} »`);
};
CHG.planEtat = (el) => {
  const id = el.dataset.id, v = el.value;
  if (!ETAT_LABEL[v]) return;
  mutate((o) => { o.etat[id] = v; const a = o.added.find((x) => x.id === id); if (a) a.etat = v === 'actuel' ? 'proposition' : v; }, `État : ${id} → ${ETAT_LABEL[v]}`);
};
CHG.planNote = (el) => { const id = el.dataset.id, v = String(el.value || '').trim(); mutate((o) => { if (v) o.notes[id] = v; else delete o.notes[id]; }, `Note : ${id}`); };
CHG.planMove = (el) => { const id = el.dataset.id; mutate((o) => { o.moved[id] = el.value; }, `Rangé : ${id}`); };
