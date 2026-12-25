// views-modele.js — « Réfléchir au site » (25/12/2026) : l'administrateur réunit des rubriques de plusieurs pages, choisit la forme,
// voit avant / après, puis « Envoie à Claude ». Ouvert depuis le Plan du site. Rien ici ne change le vrai site.
import { h, toast, ask } from './ui.js';
import { S, ACT, CHG, api, render } from './state.js';
import { buildNodes, sanitizeOverlay } from './site-plan.js';
import { FORMES, TAB_NAMES, MODELE_LIMITS, sanitizeModele, newModeleId, impact, envoiProblem, requestText } from './modele.js';

const M = () => (S.admin.modele ||= { open: false, loaded: false, loading: false, error: '', data: { projets: [] }, sel: '', pick: '', github: false, busy: false });
const TABS = ['progress', 'profile', 'library', 'home'];
const catalog = () => buildNodes(sanitizeOverlay({})).filter((n) => n.kind === 'page' && n.route && TABS.includes(n.route.split('/')[1])).map((n) => ({ route: n.route, titre: n.titre }));
const titleOf = (r) => catalog().find((c) => c.route === r)?.titre || r;
export const modeleOpen = () => !!M().open;
async function load() {
  const m = M(); m.loading = true;
  try { const d = await api('GET', '/api/admin/modele'); m.data = sanitizeModele(d.modele); m.github = !!d.github; m.loaded = true; m.error = ''; }
  catch (e) { m.error = e.message || 'Impossible d’ouvrir « Réfléchir au site ».'; }
  m.loading = false; render();
}
/* Un seul envoi à la fois : si Martin touche trois rubriques vite, la dernière version part après la fin de l'envoi en cours,
   et la réponse du serveur ne remplace jamais ce qui a changé entre-temps. */
async function save() {
  const m = M();
  if (m.saving) { m.dirty = true; render(); return; }
  m.saving = true;
  try {
    do {
      m.dirty = false; const sent = JSON.stringify(m.data);
      try { const d = await api('PUT', '/api/admin/modele', { modele: JSON.parse(sent) }); if (!m.dirty && JSON.stringify(m.data) === sent) m.data = sanitizeModele(d.modele); }
      catch (e) { toast(e.message || 'Rien n’a été enregistré.', 4500, 'bad'); m.dirty = false; }
    } while (m.dirty);
  } finally { m.saving = false; render(); }
}
const proj = () => M().data.projets.find((p) => p.id === M().sel) || null;
const edit = (fn) => { const p = proj(); if (!p) return; fn(p); p.etat = p.etat === 'envoye' ? 'brouillon' : p.etat; delete p.envoye; render(); save(); };

export function vModele() {
  const m = M();
  if (!m.loaded && !m.loading && !m.error) load();
  const head = h`<div class="row between wrapf"><h3>🧠 Réfléchir au site</h3><button type="button" class="btn sm" data-act="modeleClose">← Retour au Plan</button></div>`;
  if (m.error) return h`<section class="card stack" data-modele>${head}<p class="err small">${m.error}</p><button class="btn" data-act="modeleReload">Réessayer</button></section>`;
  if (!m.loaded) return h`<section class="card stack" data-modele>${head}<p class="small muted">Ouverture…</p></section>`;
  const p = proj();
  if (!p) return h`<section class="card stack" data-modele>${head}
    <p class="small">Réunis des rubriques de plusieurs pages (par exemple Objectifs et Mon entraînement), choisis la forme, vois le résultat avant, puis envoie à Claude. <b>Rien ici ne change le vrai site.</b></p>
    ${m.data.projets.map((x) => h`<button type="button" class="btn" data-act="modeleOpenProjet" data-id="${x.id}">${x.etat === 'envoye' ? '✅' : '📝'} ${x.nom}<small class="muted"> · ${x.groupes.length} groupe${x.groupes.length > 1 ? 's' : ''}${x.etat === 'envoye' ? ' · envoyé' : ''}</small></button>`)}
    <button type="button" class="btn pri" data-act="modeleNew"${m.data.projets.length >= MODELE_LIMITS.projets ? ' disabled' : ''}>➕ Nouveau projet</button></section>`;
  const cat = catalog(), im = impact(p, cat), used = new Set(p.groupes.flatMap((g) => g.items)), problem = envoiProblem(p);
  const tabs = TABS.map((t) => [t, cat.filter((c) => c.route.split('/')[1] === t)]);
  return h`<section class="card stack" data-modele>${head}
    <label class="plan-field"><span>Nom du projet</span><input class="input" type="text" maxlength="${MODELE_LIMITS.nom}" value="${p.nom}" data-change="modeleNom" aria-label="Nom du projet"></label>
    ${p.groupes.map((g) => h`<div class="card flat stack" data-modele-groupe="${g.id}">
      <label class="plan-field"><span>Nom du groupe</span><input class="input" type="text" maxlength="${MODELE_LIMITS.nom}" value="${g.nom}" data-change="modeleGroupeNom" data-id="${g.id}" aria-label="Nom du groupe"></label>
      <b class="small">Sous quelle forme ?</b>
      ${FORMES.map(([k, ic, t, note]) => h`<button type="button" class="btn${g.forme === k ? ' pri' : ''}" aria-pressed="${g.forme === k}" data-act="modeleForme" data-id="${g.id}" data-forme="${k}">${g.forme === k ? '●' : '○'} ${ic} ${t}<small class="muted"> ${note}</small></button>`)}
      <b class="small">Ce qu'il contient (${g.items.length})</b>
      ${g.items.length ? g.items.map((r) => h`<div class="row between"><span>• ${titleOf(r)} <small class="muted">${TAB_NAMES[r.split('/')[1]] || ''}</small></span><button type="button" class="btn sm" data-act="modeleRetirer" data-id="${g.id}" data-route="${r}" aria-label="Retirer ${titleOf(r)} du groupe">✕</button></div>`) : h`<p class="small muted">Rien pour l’instant.</p>`}
      <button type="button" class="btn" data-act="modelePick" data-id="${g.id}" aria-pressed="${m.pick === g.id}">${m.pick === g.id ? 'Fermer la liste' : '➕ Ajouter des rubriques'}</button>
      ${m.pick === g.id ? h`<div class="stack" data-modele-liste>${tabs.map(([t, l]) => h`<b class="small">${TAB_NAMES[t]}</b><div class="row wrapf">${l.map((c) => h`<button type="button" class="btn sm${g.items.includes(c.route) ? ' pri' : ''}" aria-pressed="${g.items.includes(c.route)}" data-act="modeleToggle" data-id="${g.id}" data-route="${c.route}"${used.has(c.route) && !g.items.includes(c.route) ? ' disabled title="Déjà dans un autre groupe"' : ''}>${g.items.includes(c.route) ? '✅ ' : ''}${c.titre}</button>`)}</div>`)}</div>` : ''}
      <button type="button" class="btn danger sm" data-act="modeleGroupeSuppr" data-id="${g.id}">Retirer ce groupe du projet</button></div>`)}
    <button type="button" class="btn" data-act="modeleGroupeNew"${p.groupes.length >= MODELE_LIMITS.groupes ? ' disabled' : ''}>➕ Un autre groupe</button>
    <div class="card flat stack" data-modele-impact><b>Avant / après</b>
      <p class="small">${TABS.map((t) => `${TAB_NAMES[t]} : ${im.before[t] || 0} → ${im.after[t] || 0}`).join(' · ')}</p>
      ${im.groupes.map((g) => h`<p class="small">${FORMES.find((f) => f[0] === g.forme)[1]} « ${g.nom} » : ${g.n} rubrique${g.n > 1 ? 's' : ''}</p>`)}
      ${im.hidden ? h`<p class="small">🙈 ${im.hidden} rubrique${im.hidden > 1 ? 's' : ''} cachée${im.hidden > 1 ? 's' : ''} : aucune donnée n’est effacée, on peut les remettre.</p>` : ''}</div>
    <label class="plan-field"><span>Ce que tu veux, avec tes mots</span><textarea class="input" rows="4" maxlength="${MODELE_LIMITS.note}" placeholder="Pourquoi ces rubriques vont ensemble, ce que tu veux voir…" data-change="modeleNote">${p.note}</textarea></label>
    ${p.etat === 'envoye' && p.envoye ? h`<p class="small" data-modele-envoye>✅ Envoyé à Claude${p.envoye.url ? h` : <a href="${p.envoye.url}" target="_blank" rel="noopener noreferrer">voir la demande</a>` : ''}. Il la lit, la code en essai pour toi seul, et prépare la version. <b>La mise en ligne reste ton geste</b> dans « 🚀 Mises en ligne ».</p>` : ''}
    ${problem ? h`<p class="small muted">${problem}</p>` : ''}
    <div class="row wrapf"><button type="button" class="btn pri" data-act="modeleEnvoi"${problem || m.busy || m.saving ? ' disabled' : ''}>🔗 Envoyer à Claude</button><button type="button" class="btn" data-act="modeleCopie"${problem ? ' disabled' : ''}>📋 Copier la demande</button><button type="button" class="btn" data-act="modeleListe">← Mes projets</button><button type="button" class="btn danger" data-act="modeleSuppr">🗑️ Supprimer ce projet</button></div>
    ${m.github ? '' : h`<p class="tiny muted">L’envoi par GitHub n’est pas encore relié à ce site : il faut ajouter une fois la clé GitHub (secrets du site). En attendant, « Copier la demande » et donne-la à Claude.</p>`}
  </section>`;
}
ACT.modeleOpen = () => { M().open = true; render(); };
ACT.modeleClose = () => { M().open = false; render(); };
ACT.modeleReload = () => { const m = M(); m.error = ''; m.loaded = false; render(); };
ACT.modeleListe = () => { const m = M(); m.sel = ''; m.pick = ''; render(); };
ACT.modeleOpenProjet = (el) => { M().sel = el.dataset.id; render(); };
ACT.modeleNew = () => { const m = M(), id = newModeleId(), g = newModeleId(); m.data.projets.push({ id, nom: 'Mon projet', note: '', etat: 'brouillon', groupes: [{ id: g, nom: 'Mon suivi', forme: 'menu', items: [] }] }); m.sel = id; m.pick = g; save(); };
ACT.modeleGroupeNew = () => { const id = newModeleId(); edit((p) => p.groupes.push({ id, nom: 'Nouveau groupe', forme: 'menu', items: [] })); M().pick = id; };
ACT.modeleGroupeSuppr = async (el) => { if (!(await ask('Retirer ce groupe du projet ?', { ok: 'Retirer', danger: true, detail: 'Seul ton projet change. Le site n’est pas touché.' }))) return; edit((p) => { p.groupes = p.groupes.filter((g) => g.id !== el.dataset.id); }); };
ACT.modeleForme = (el) => edit((p) => { const g = p.groupes.find((x) => x.id === el.dataset.id); if (g) g.forme = el.dataset.forme; });
ACT.modelePick = (el) => { const m = M(); m.pick = m.pick === el.dataset.id ? '' : el.dataset.id; render(); };
ACT.modeleToggle = (el) => edit((p) => { const g = p.groupes.find((x) => x.id === el.dataset.id); if (!g) return; const r = el.dataset.route; g.items = g.items.includes(r) ? g.items.filter((x) => x !== r) : [...g.items, r]; });
ACT.modeleRetirer = (el) => edit((p) => { const g = p.groupes.find((x) => x.id === el.dataset.id); if (g) g.items = g.items.filter((x) => x !== el.dataset.route); });
CHG.modeleNom = (el) => edit((p) => { p.nom = String(el.value || '').trim() || 'Mon projet'; });
CHG.modeleGroupeNom = (el) => edit((p) => { const g = p.groupes.find((x) => x.id === el.dataset.id); if (g) g.nom = String(el.value || '').trim() || 'Nouveau groupe'; });
CHG.modeleNote = (el) => edit((p) => { p.note = String(el.value || ''); });
ACT.modeleSuppr = async () => {
  const p = proj(); if (!p || !(await ask('Supprimer ce projet ?', { ok: 'Supprimer', danger: true, detail: 'Seul ton projet est effacé. Le site et tes données ne sont pas touchés.' }))) return;
  const m = M(); m.data.projets = m.data.projets.filter((x) => x.id !== p.id); m.sel = ''; save();
};
ACT.modeleCopie = async () => {
  const p = proj(); if (!p || envoiProblem(p)) return;
  try { await navigator.clipboard.writeText(requestText(p, titleOf)); toast('Demande copiée. Donne-la à Claude.', 4000); } catch { toast('Copie impossible ici : utilise « Envoyer à Claude ».', 4500, 'bad'); }
};
ACT.modeleEnvoi = async () => {
  const p = proj(), m = M(); if (!p || envoiProblem(p) || m.busy || m.saving) return;
  if (!(await ask('Envoyer à Claude ?', { ok: 'Envoyer', detail: 'Ta demande est déposée pour Claude. Rien ne change sur le site tant que tu n’as pas mis en ligne.' }))) return;
  if (navigator.onLine === false) { toast('Il faut Internet pour envoyer.', 4500, 'bad'); return; }
  m.busy = true; render();
  try { const d = await api('POST', '/api/admin/modele/envoyer', { id: p.id }); m.data = sanitizeModele(d.modele); toast('Envoyé à Claude.', 4000); }
  catch (e) { toast(e.data?.unavailable ? 'L’envoi n’est pas encore relié à GitHub : copie la demande et donne-la à Claude.' : (e.message || 'Envoi impossible.'), 6000, 'bad'); }
  m.busy = false; render();
};
