// views-climbextra.js — S01 lire la voie, S02 blocs qui disparaissent, S03 ma méthode, S04 test d'endurance des doigts, S05 deux essais côte à côte.
import { h, raw, toast, openSheet, closeSheet, buzzOk, mmss, ymd } from './ui.js';
import { S, ACT, SUBMIT, CHG, INPUT, ctx, render, putItem, item, itemsOf } from './state.js';
import { THIRDS, READ_SECONDS, readScore, cleanThird, thirdOfY, urgentProjects, sectorPlan, testCurve, leftText, typicalLifespan, parseMoves, moveMove, MOVE_KINDS, CYCLE, endForce, enduranceRatio, retestDue, enduranceAdvice } from './climbextra.js';
import { sourcesLine } from './srcui.js';
import { checkTwoSettings } from './views-lot2.js';
import { bothUnits, qtyOut, qtyIn } from './units.js';

const DAY = 86400000, reopen = (id) => ACT.projOpen({ dataset: { id } });
const proj = (id) => item('project', id);
const upd = (p, patch) => putItem('project', p.id, { ...p, ...patch });
const dayOf = (t) => (t ? ymd(new Date(t)) : '');
const fallbackDays = () => Number(S.settings.projectLife) || 0;

/* ───────── Sections de la fiche d'un projet ───────── */
export function projectExtras(p) {
  const hasPhoto = !!p.hasPhoto, typical = typicalLifespan(itemsOf('project')), reads = p.reads || [], sc = readScore(reads), open = reads.find((r) => !r.realHard);
  return h`<details class="how mini" ${p.openedAt ? 'open' : ''}><summary>🏢 Dans ma salle</summary><div class="stack tight">
      <label class="small">Secteur<input maxlength="40" value="${p.sector || ''}" placeholder="Ex. Dévers jaune" data-change="pxSector" data-id="${p.id}"></label>
      <label class="small">Bloc ouvert le<input type="date" value="${dayOf(p.openedAt)}" data-change="pxOpened" data-id="${p.id}"></label>
      <label class="small">Il sera démonté vers le (si tu le sais)<input type="date" value="${dayOf(p.closesAt)}" data-change="pxCloses" data-id="${p.id}"></label>
      <p class="tiny muted">${typical ? `Dans ta salle, un bloc dure en général ~${typical} jours (d’après tes blocs finis). ` : 'Après 2 blocs finis, l’app apprendra le rythme de ta salle. '}Un repère, pas une certitude.</p></div></details>
    <details class="how mini" ${reads.length ? 'open' : ''}><summary>👀 Lire la voie avant de monter</summary><div class="stack tight">
      <p class="tiny muted">Prends le temps que tu veux au pied du bloc ou de la voie. ${hasPhoto ? 'Tu peux poser « Repos » et « Passage dur » sur la photo (types de prises en haut). ' : ''}Puis dis ce que tu as prévu ; après, dis ce qui s’est passé.</p>
      <div class="row wrapf"><label class="small">Chrono (minutes)<input type="number" inputmode="numeric" id="rdMin" min="1" max="60" value="${Math.round(READ_SECONDS / 60)}" style="width:5em" aria-label="Minutes de lecture"></label><button class="btn sm" data-act="readStart" data-id="${p.id}">▶ Lancer le chrono</button><output id="rdClock" class="big" aria-live="polite"></output></div>
      ${open ? h`<p class="small"><b>Lecture en cours</b> : prévu « passage dur : ${THIRDS.find(([k]) => k === open.planHard)?.[1] || '?'} », « repos : ${THIRDS.find(([k]) => k === open.planRest)?.[1] || '?'} ».</p>
        <b class="small">Où était vraiment le passage dur ?</b><div class="chips">${THIRDS.map(([k, l]) => h`<button type="button" class="chip ${open.realHard === k ? 'on' : ''}" data-act="readReal" data-id="${p.id}" data-f="realHard" data-v="${k}">${l}</button>`)}</div>
        <b class="small">Où as-tu vraiment pu te reposer ?</b><div class="chips">${THIRDS.map(([k, l]) => h`<button type="button" class="chip ${open.realRest === k ? 'on' : ''}" data-act="readReal" data-id="${p.id}" data-f="realRest" data-v="${k}">${l}</button>`)}</div>`
      : h`<b class="small">Où sera le passage dur ?</b><div class="chips">${THIRDS.map(([k, l]) => h`<button type="button" class="chip" data-act="readPlan" data-id="${p.id}" data-f="planHard" data-v="${k}">${l}</button>`)}</div>
        <b class="small">Où penses-tu te reposer ?</b><div class="chips">${THIRDS.map(([k, l]) => h`<button type="button" class="chip" data-act="readPlan" data-id="${p.id}" data-f="planRest" data-v="${k}">${l}</button>`)}</div>
        <p class="tiny muted">Choisis les deux puis touche « Noter ma lecture ».</p><button class="btn sm pri" data-act="readSave" data-id="${p.id}">Noter ma lecture</button>`}
      <p class="small" id="readscore">${sc.text}</p>${sourcesLine(['sanchez2012'])}</div></details>
    <details class="how mini" ${(p.moves || []).length ? 'open' : ''}><summary>🧩 Ma méthode (${(p.moves || []).length} mouvement${(p.moves || []).length > 1 ? 's' : ''})</summary><div class="stack tight">
      ${(p.moves || []).map((m, i) => h`<div class="row movecard ${m.fall ? 'fell' : ''}"><span class="gpill">${i + 1} · ${MOVE_KINDS.find(([k]) => k === m.kind)?.[1] || 'Autre'}</span><span class="grow small">${m.text}</span>
        <button class="btn sm ghost" data-act="mvUp" data-id="${p.id}" data-i="${i}" aria-label="Monter ce mouvement">↑</button><button class="btn sm ghost" data-act="mvDown" data-id="${p.id}" data-i="${i}" aria-label="Descendre ce mouvement">↓</button>
        <button class="btn sm ghost ${m.fall ? 'on' : ''}" data-act="mvFall" data-id="${p.id}" data-i="${i}" aria-pressed="${!!m.fall}">${m.fall ? '🪂 Je tombe ici' : 'Je tombe ici ?'}</button><button class="btn sm ghost" data-act="mvDel" data-id="${p.id}" data-i="${i}" aria-label="Retirer ce mouvement">✕</button></div>`)}
      <label class="small">Écris ou dicte ta méthode<textarea id="mvText" rows="3" maxlength="600" placeholder="Départ assis, main droite réglette, talon gauche sur l’arête, jeté vers le bac"></textarea></label>
      <div class="row wrapf"><button class="btn sm" data-act="mvDictate" data-id="${p.id}">🎙 Dicter</button><button class="btn sm pri" data-act="mvAdd" data-id="${p.id}">Ranger en cartes</button></div>
      <label class="small">Mes notes<textarea rows="2" maxlength="300" data-change="pxNote" data-id="${p.id}" placeholder="Ex. au 3e mouvement, le talon est plus haut">${p.note || ''}</textarea></label>
      <label class="small">La prochaine fois, je veux essayer<input maxlength="200" value="${p.nextTry || ''}" data-change="pxNext" data-id="${p.id}" placeholder="Ex. talon plus haut"></label>
      ${(p.moves || []).length ? h`<div class="row wrapf"><button class="btn sm" data-act="mvReplay" data-id="${p.id}">▶ Relire juste avant l’essai</button><button class="btn sm" data-act="mvShare" data-id="${p.id}">Envoyer à un ami</button></div>` : ''}</div></details>`;
}
CHG.pxSector = (el) => { const p = proj(el.dataset.id); if (p) upd(p, { sector: String(el.value).trim().slice(0, 40) }); };
const toTs = (v) => (/^\d{4}-\d{2}-\d{2}$/.test(v) ? Date.parse(v + 'T12:00:00') : 0);
CHG.pxOpened = (el) => { const p = proj(el.dataset.id); if (p) { upd(p, { openedAt: toTs(el.value) }); reopen(p.id); } };
CHG.pxCloses = (el) => { const p = proj(el.dataset.id); if (p) { upd(p, { closesAt: toTs(el.value) }); reopen(p.id); } };
CHG.pxNote = (el) => { const p = proj(el.dataset.id); if (p) upd(p, { note: String(el.value).trim().slice(0, 300) }); };
CHG.pxNext = (el) => { const p = proj(el.dataset.id); if (p) upd(p, { nextTry: String(el.value).trim().slice(0, 200) }); };

/* ───────── S01 : lecture ───────── */
let clock = 0;
ACT.readStart = (el) => {
  const mins = Math.max(1, Math.min(60, Math.round(Number(document.getElementById('rdMin')?.value) || 3))); let left = mins * 60; clearInterval(clock);
  const out = () => document.getElementById('rdClock'), paint = () => { const o = out(); if (!o) { clearInterval(clock); return false; } o.textContent = left > 0 ? mmss(left) : '✓ Temps écoulé'; return true; };
  paint(); clock = setInterval(() => { left--; if (!paint()) return; if (left <= 0) { clearInterval(clock); buzzOk(); toast('Temps de lecture écoulé. Tu peux monter !'); } }, 1000);
  S.read = { id: el.dataset.id, secs: mins * 60 };
};
const draft = {};
ACT.readPlan = (el) => { const d = (draft[el.dataset.id] ||= {}); d[el.dataset.f] = cleanThird(el.dataset.v); for (const b of el.parentElement.querySelectorAll('.chip')) b.classList.toggle('on', b === el); };
ACT.readSave = (el) => {
  const p = proj(el.dataset.id); if (!p) return; let d = draft[p.id] || {};
  if (!d.planHard && p.hasPhoto) { const m = (p.holds || []).filter((x) => x.t === 'dur').at(-1), r = (p.holds || []).filter((x) => x.t === 'repos').at(-1); d = { planHard: m ? thirdOfY(m.y) : '', planRest: r ? thirdOfY(r.y) : d.planRest || '' }; }
  if (!d.planHard && !d.planRest) { toast('Choisis au moins où sera le passage dur.'); return; }
  upd(p, { reads: [...(p.reads || []), { date: Date.now(), secs: S.read?.id === p.id ? S.read.secs : 0, planHard: d.planHard || '', planRest: d.planRest || '', realHard: '', realRest: '' }].slice(-40) }); delete draft[p.id]; reopen(p.id); toast('Lecture notée. Dis après ce qui s’est passé.');
};
ACT.readReal = (el) => {
  const p = proj(el.dataset.id); if (!p) return; const list = [...(p.reads || [])], i = list.findIndex((r) => !r.realHard); if (i < 0) return;
  list[i] = { ...list[i], [el.dataset.f]: cleanThird(el.dataset.v) }; if (list[i].realHard && !list[i].planRest) list[i].realRest = list[i].realRest || ''; upd(p, { reads: list }); reopen(p.id);
};

/* ───────── S03 : méthode ───────── */
const setMoves = (p, moves) => { upd(p, { moves: moves.slice(0, 30) }); reopen(p.id); };
ACT.mvAdd = (el) => { const p = proj(el.dataset.id); if (!p) return; const t = document.getElementById('mvText')?.value || '', add = parseMoves(t); if (!add.length) { toast('Écris ou dicte au moins un mouvement.'); return; } setMoves(p, [...(p.moves || []), ...add]); };
ACT.mvUp = (el) => { const p = proj(el.dataset.id); if (p) setMoves(p, moveMove(p.moves || [], Number(el.dataset.i), -1)); };
ACT.mvDown = (el) => { const p = proj(el.dataset.id); if (p) setMoves(p, moveMove(p.moves || [], Number(el.dataset.i), 1)); };
ACT.mvDel = (el) => { const p = proj(el.dataset.id); if (p) setMoves(p, (p.moves || []).filter((_, i) => i !== Number(el.dataset.i))); };
ACT.mvFall = (el) => { const p = proj(el.dataset.id); if (p) setMoves(p, (p.moves || []).map((m, i) => (i === Number(el.dataset.i) ? { ...m, fall: !m.fall } : m))); };
ACT.mvDictate = () => {
  const R = window.SpeechRecognition || window.webkitSpeechRecognition, box = document.getElementById('mvText');
  if (!R) { toast('Ton téléphone ne sait pas écrire ce que tu dis ici : tape ta méthode, ou utilise le micro du clavier.', 5000); box?.focus(); return; }
  const r = new R(); r.lang = 'fr-FR'; r.interimResults = false; r.onresult = (e) => { if (box) box.value = (box.value ? box.value + ', ' : '') + e.results[0][0].transcript; }; r.onerror = () => toast('Je n’ai pas compris. Réessaie ou tape ton texte.'); try { r.start(); toast('Je t’écoute…'); } catch { /* déjà en cours */ }
};
const methodText = (p) => `${p.name}\n${(p.moves || []).map((m, i) => `${i + 1}. ${m.text}${m.fall ? ' (je tombe ici)' : ''}`).join('\n')}${p.nextTry ? `\nÀ essayer : ${p.nextTry}` : ''}`;
ACT.mvShare = async (el) => { const p = proj(el.dataset.id); if (!p) return; const t = methodText(p); try { if (navigator.share) await navigator.share({ title: p.name, text: t }); else { await navigator.clipboard.writeText(t); toast('Copié : colle-le dans un message.'); } } catch { /* annulé */ } };
ACT.mvReplay = (el) => {
  const p = proj(el.dataset.id); if (!p) return; const m = p.moves || []; let i = 0; const show = () => openSheet(h`<div class="stack replay"><p class="tiny muted">${p.name} · ${i + 1} / ${m.length}</p><h2 class="big">${m[i].text}</h2>${m[i].fall ? h`<p class="warn-t">🪂 Tu tombes souvent ici.</p>` : ''}${p.nextTry && i === m.length - 1 ? h`<p class="small">À essayer : ${p.nextTry}</p>` : ''}
    <div class="row"><button class="btn" data-act="rpPrev" ${i === 0 ? 'disabled' : ''}>‹ Avant</button><button class="btn pri grow" data-act="${i === m.length - 1 ? 'closeSheet' : 'rpNext'}">${i === m.length - 1 ? 'À toi !' : 'Suivant ›'}</button></div></div>`);
  ACT.rpNext = () => { i = Math.min(m.length - 1, i + 1); show(); }; ACT.rpPrev = () => { i = Math.max(0, i - 1); show(); }; show();
};

/* ───────── Cartes du carnet : S02 blocs qui disparaissent, S04 endurance des doigts, S05 deux essais ───────── */
const endBaseOn = () => !!(item('config', 'sports') || {}).endBase;
CHG.endBase = (el) => { putItem('config', 'sports', { ...(item('config', 'sports') || {}), endBase: !!el.checked }); toast(el.checked ? 'Ton test sera rappelé dans tes séances d’endurance des doigts.' : 'Rappel du test retiré.'); render(); };
export function climbExtraCards() {
  const list = urgentProjects(itemsOf('project'), Date.now(), fallbackDays()).filter((x) => x.left != null).slice(0, 5), tests = itemsOf('fingertest'), due = retestDue(tests), plan = sectorPlan(itemsOf('project'), Date.now(), fallbackDays());
  return h`${list.length || plan.length ? h`<section class="card stack" id="urgent"><h3 style="margin:0">⏳ Mes blocs, avant qu’ils disparaissent</h3>
      ${list.map(({ p, left }) => h`<div class="row between wrapf"><div><b>${p.name}</b><div class="tiny muted">${[p.sector, p.grade?.label].filter(Boolean).join(' · ')} · ${leftText(left)}</div></div><button class="btn sm ${left <= 7 ? 'pri' : ''}" data-act="urgentTrain" data-id="${p.id}">Dans ma séance</button></div>`)}
      ${plan.length ? h`<details class="mini" data-detail="plan-secteurs"><summary class="small">Voir par secteur (${plan.length})</summary><div class="sectors" role="group" aria-label="Mes secteurs">${plan.map((s) => h`<button type="button" class="sector ${s.left != null && s.left <= 7 ? 'soon' : ''}" data-act="sectorOpen" data-v="${s.key}"><b>${s.name}</b><span>${s.n} bloc${s.n > 1 ? 's' : ''}</span><small>${s.left == null ? 'sans date' : leftText(s.left)}</small></button>`)}</div></details>` : ''}</section>` : ''}
    <details class="card how" id="plus-escalade"><summary><b>Plus : endurance des doigts, deux essais, contrôle à deux</b></summary><div class="stack">
    ${checkTwoSettings()}
    <section class="card stack" id="enduro"><h3 style="margin:0">🔥 Endurance des doigts</h3>
      <p class="tiny muted">${tests.length ? enduranceAdvice(tests.map((t) => ({ date: t.date, endKg: t.endKg, cycles: t.cycles }))) : 'Un test de 4 minutes : 7 secondes de serrage, 3 de repos. L’app garde la force de la fin, celle qui dure.'}</p>
      ${endoChart(tests)}
      ${due === 'oui' ? h`<p class="small warn-t">Ça fait plus de 8 semaines : tu peux refaire le test.</p>` : ''}
      ${tests.length ? h`<label class="chk"><input type="checkbox" data-change="endBase" ${endBaseOn() ? 'checked' : ''}> Rappeler mon test dans mes séances d’endurance des doigts <span class="tiny muted">(un repère écrit sur l’exercice, rien n’est changé d’office)</span></label>` : ''}
      <button class="btn" data-act="endoOpen">Faire le test</button></section>
    <section class="card stack" id="duo"><h3 style="margin:0">🎬 Deux essais côte à côte</h3>
      <p class="tiny muted">Choisis deux vidéos du même bloc. Elles restent sur ton téléphone : rien n’est envoyé.</p><button class="btn" data-act="twoVideosOpen">Comparer deux essais</button></section></div></details>`;
}
/** S02 : un secteur touché montre mes blocs de ce secteur. */
ACT.sectorOpen = (el) => {
  const s = sectorPlan(itemsOf('project'), Date.now(), fallbackDays()).find((x) => x.key === el.dataset.v); if (!s) return;
  openSheet(h`<div class="stack"><h2 style="margin:0">🏢 ${s.name}</h2>${s.ids.map(proj).filter(Boolean).map((p) => h`<button class="setrow" data-act="projOpen" data-id="${p.id}"><span class="grow"><b>${p.name}</b><small>${p.grade?.label || p.gradeText || 'Niveau à noter'}</small></span><span class="chev">›</span></button>`)}</div>`);
};
/** S04 : la courbe du dernier test, et celle d'avant en clair, à la même échelle. */
function endoChart(tests) {
  const [a, b] = tests.filter((t) => t.mode === 'dyn' && (t.values || []).length > 1).sort((x, y) => y.date - x.date).map((t) => t.values.map((x) => x.v)); if (!a) return '';
  const top = Math.max(...a, ...(b || [])), W = 300, H = 110, line = (v) => testCurve(v, top).map((p) => `${(8 + p.x * (W - 16)).toFixed(1)},${(H - 8 - p.y * (H - 24)).toFixed(1)}`).join(' ');
  const f = (v) => bothUnits(`${String(v).replace('.', ',')} kg`, S.settings), say = `Du premier au dernier serrage : de ${f(a[0])} à ${f(a.at(-1))}`;
  return h`<details class="mini" data-detail="courbe-endurance"><summary class="small">Voir la courbe</summary>${raw(`<svg viewBox="0 0 ${W} ${H}" class="chart endochart" role="img" aria-label="${say.replace(/"/g, '')}">${b ? `<polyline class="before" fill="none" points="${line(b)}"/>` : ''}<polyline class="last" fill="none" points="${line(a)}"/></svg>`)}<p class="tiny muted">${say}.${b ? ' En pointillé : le test d’avant.' : ''}</p></details>`;
}
ACT.urgentTrain = (el) => { const p = proj(el.dataset.id); if (!p) return; ACT.projTrain({ dataset: { id: p.id } }); };

/* ───────── S04 : le test ───────── */
const endo = { mode: 'dyn', i: 0, values: [], timer: 0 };
ACT.endoOpen = () => { endo.mode = 'dyn'; endo.values = []; endoDraw(); };
function endoDraw() {
  const dyn = endo.mode === 'dyn';
  openSheet(h`<div class="stack"><h2 style="margin:0">🔥 Test d’endurance des doigts</h2>
    <p class="small">Adultes entraînés et échauffés seulement. ${CYCLE.cycles} fois : <b>${CYCLE.work} secondes</b> de serrage, <b>${CYCLE.rest} secondes</b> de repos (4 minutes). Arrête tout de suite si un doigt fait mal.</p>
    <div class="chips" role="group" aria-label="Avec ou sans matériel"><button type="button" class="chip ${dyn ? 'on' : ''}" data-act="endoMode" data-v="dyn">Avec dynamomètre</button><button type="button" class="chip ${dyn ? '' : 'on'}" data-act="endoMode" data-v="hang">Sans matériel (suspensions)</button></div>
    ${dyn ? h`<p class="small">Serre le dynamomètre et note le chiffre de chaque serrage (en ${qtyOut(0, 'kg', S.settings).u}). Touche « Noter » après chacun.</p><div class="row"><input id="endoV" type="number" inputmode="decimal" min="1" max="200" step="0.5" aria-label="Force du serrage en ${qtyOut(0, 'kg', S.settings).u}" class="grow"><button class="btn pri" data-act="endoAdd">Noter</button></div>
       <p class="small" id="endoList">${endo.values.length ? endo.values.map((v) => qtyOut(v, 'kg', S.settings).v).join(' · ') : 'Aucun serrage noté.'}</p><button class="btn pri big" data-act="endoSave" ${endo.values.length >= 6 ? '' : 'disabled'}>Enregistrer le test</button><p class="tiny muted">Au moins 6 serrages pour calculer la force de fin.</p>`
      : h`<p class="small">Fais des suspensions de ${CYCLE.work} s sur une réglette, ${CYCLE.rest} s de repos, jusqu’à ne plus pouvoir tenir. Combien de cycles ?</p><div class="row"><input id="endoC" type="number" inputmode="numeric" min="1" max="${CYCLE.cycles}" aria-label="Nombre de cycles" class="grow"><button class="btn pri" data-act="endoSave">Enregistrer</button></div><p class="tiny muted">Moins précis que le dynamomètre : c’est écrit, et c’est normal.</p>`}
    ${sourcesLine(['balas2024'])}<p class="tiny muted">Petite étude (12 grimpeurs) : à prendre comme un repère personnel, à refaire toujours pareil.</p></div>`);
  document.getElementById('endoV')?.focus();
}
ACT.endoMode = (el) => { endo.mode = el.dataset.v === 'hang' ? 'hang' : 'dyn'; endo.values = []; endoDraw(); };
ACT.endoAdd = () => { const i = document.getElementById('endoV'), v = qtyIn(String(i?.value).replace(',', '.'), 'kg', S.settings); if (!(v > 0 && v <= 200)) { toast('Écris la force du serrage (en ' + qtyOut(0, 'kg', S.settings).u + ').'); return; } endo.values.push(v); endoDraw(); };
ACT.endoSave = () => {
  const hang = endo.mode === 'hang', now = Date.now();
  if (hang) { const c = Math.round(Number(document.getElementById('endoC')?.value) || 0); if (c < 1 || c > CYCLE.cycles) { toast('Écris le nombre de cycles (1 à ' + CYCLE.cycles + ').'); return; } putItem('fingertest', 'ft-' + now.toString(36), { mode: 'hang', date: now, values: [], endKg: 0, cycles: c, note: '' }); }
  else { if (endo.values.length < 6) return; putItem('fingertest', 'ft-' + now.toString(36), { mode: 'dyn', date: now, values: endo.values.map((v) => ({ v })), endKg: endForce(endo.values), cycles: 0, note: '' }); }
  const r = hang ? '' : ` Force de fin : ${bothUnits(`${endForce(endo.values)} kg`, S.settings)}, ${enduranceRatio(endo.values)} % de ton début.`; closeSheet(); render(); toast('Test enregistré.' + r, 6000);
};

/* ───────── S05 : deux essais côte à côte (tout reste sur le téléphone) ───────── */
const duo = { a: '', b: '', mode: 'side', rate: 0.5, op: 50, line: false, draw: false, strokes: [], note: '' };
const url = (f) => (f && /^video\//.test(f.type) ? URL.createObjectURL(f) : '');
ACT.twoVideosOpen = () => { for (const u of [duo.a, duo.b]) if (u) URL.revokeObjectURL(u); Object.assign(duo, { a: '', b: '', mode: 'side', rate: 0.5, op: 50, line: false, draw: false, strokes: [] }); duoDraw(); };
function duoDraw() {
  const ready = duo.a && duo.b;
  openSheet(h`<div class="stack duo"><h2 style="margin:0">🎬 Deux essais côte à côte</h2><p class="tiny muted">Rien n’est envoyé : les vidéos restent sur ton téléphone et disparaissent quand tu fermes.</p>
    <div class="grid2"><label class="btn filebtn">${duo.a ? '✓ Essai 1' : '🎬 Essai 1'}<input type="file" accept="video/*" data-change="duoFile" data-k="a" class="hidden"></label><label class="btn filebtn">${duo.b ? '✓ Essai 2' : '🎬 Essai 2'}<input type="file" accept="video/*" data-change="duoFile" data-k="b" class="hidden"></label></div>
    ${ready ? h`<div class="chips" role="group" aria-label="Façon de comparer"><button type="button" class="chip ${duo.mode === 'side' ? 'on' : ''}" data-act="duoMode" data-v="side">L’une à côté de l’autre</button><button type="button" class="chip ${duo.mode === 'over' ? 'on' : ''}" data-act="duoMode" data-v="over">Superposées</button></div>
      <div class="duostage ${duo.mode}" id="duostage"><video id="vA" src="${duo.a}" playsinline muted preload="auto"></video><video id="vB" src="${duo.b}" playsinline muted preload="auto" style="${duo.mode === 'over' ? `opacity:${duo.op / 100}` : ''}"></video>${duo.line ? h`<i class="duoline"></i>` : ''}${raw(`<svg id="duoink" class="${duo.draw ? 'on' : ''}" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">${duo.strokes.map((s) => `<polyline points="${s}"/>`).join('')}</svg>`)}</div>
      <div class="row wrapf"><button class="btn pri" data-act="duoPlay">▶ Lancer les deux</button><button class="btn" data-act="duoReset">↺ Au début</button></div>
      <div class="chips" role="group" aria-label="Vitesse">${[[0.25, '×0,25'], [0.5, '×0,5'], [1, '×1']].map(([r, l]) => h`<button type="button" class="chip ${duo.rate === r ? 'on' : ''}" data-act="duoRate" data-v="${r}">${l}</button>`)}</div>
      ${duo.mode === 'over' ? h`<label class="small">Transparence : <output id="duoOp">${duo.op}</output> %<input type="range" min="10" max="90" step="5" value="${duo.op}" data-input="duoOpLive" aria-label="Transparence de l’essai 2"></label>` : ''}
      <button class="btn sm ${duo.line ? 'on' : ''}" data-act="duoLine" aria-pressed="${duo.line}">${duo.line ? 'Retirer le trait' : '➖ Poser un trait vertical'}</button>
      <div class="row wrapf"><button class="btn sm ${duo.draw ? 'on' : ''}" data-act="duoPen" aria-pressed="${duo.draw}">${duo.draw ? '✓ Je dessine au doigt' : '✏️ Dessiner un trait'}</button>${duo.strokes.length ? h`<button class="btn sm ghost" data-act="duoInkUndo">↶ Retirer le dernier trait</button>` : ''}</div>
      <label class="small">Ce qui change entre les deux essais<textarea id="duoNote" rows="2" maxlength="300" placeholder="Ex. au 3e mouvement, le talon est plus haut">${duo.note}</textarea></label>
      <div class="row wrapf"><button class="btn sm" data-act="duoNoteCopy">Copier ma note</button>${actives().length ? h`<select id="duoProj" class="grow" aria-label="Projet où garder la note"><option value="">Garder dans quel projet ?</option>${actives().map((p) => h`<option value="${p.id}">${p.name}</option>`)}</select><button class="btn sm" data-act="duoNoteKeep">Garder</button>` : ''}</div>` : h`<p class="small muted center">Choisis les deux vidéos.</p>`}</div>`);
  if (ready) inkOn();
  if (ready) setTimeout(() => { for (const id of ['vA', 'vB']) { const v = document.getElementById(id); if (v) v.playbackRate = duo.rate; } }, 0);
}
CHG.duoFile = (el) => { const f = el.files?.[0], u = url(f); if (!u) { toast('Choisis une vidéo.'); return; } const k = el.dataset.k === 'b' ? 'b' : 'a'; if (duo[k]) URL.revokeObjectURL(duo[k]); duo[k] = u; duoDraw(); };
const actives = () => itemsOf('project').filter((p) => p.status === 'active' && !p.board).slice(0, 30);
/* S05 : un trait au doigt sur l'image. Il reste sur l'écran, il n'est ni enregistré ni envoyé. */
function inkOn() {
  const svg = document.getElementById('duoink'); if (!svg || !duo.draw) return; let pts = null, line = null;
  const at = (e) => { const r = svg.getBoundingClientRect(); return `${Math.round(((e.clientX - r.left) / r.width) * 1000)},${Math.round(((e.clientY - r.top) / r.height) * 1000)}`; };
  svg.onpointerdown = (e) => { e.preventDefault(); try { svg.setPointerCapture(e.pointerId); } catch { /* sans capture, le trait suit quand même */ } pts = [at(e)]; line = document.createElementNS('http://www.w3.org/2000/svg', 'polyline'); svg.appendChild(line); };
  svg.onpointermove = (e) => { if (!pts || pts.length > 400) return; pts.push(at(e)); line.setAttribute('points', pts.join(' ')); };
  svg.onpointerup = svg.onpointercancel = () => { if (!pts) return; const s = pts.join(' '), ok = pts.length > 1; pts = null; if (ok) duo.strokes = [...duo.strokes, s].slice(-20); keepNote(); duoDraw(); };
}
const keepNote = () => { duo.note = document.getElementById('duoNote')?.value ?? duo.note; };
ACT.duoPen = () => { keepNote(); duo.draw = !duo.draw; duoDraw(); };
ACT.duoInkUndo = () => { keepNote(); duo.strokes = duo.strokes.slice(0, -1); duoDraw(); };
ACT.duoNoteKeep = () => {
  const t = String(document.getElementById('duoNote')?.value || '').trim(), p = proj(document.getElementById('duoProj')?.value || ''); if (!t) { toast('Écris d’abord ce qui change.'); return; } if (!p) { toast('Choisis le projet.'); return; }
  duo.note = t; upd(p, { note: [t, p.note].filter(Boolean).join('\n').slice(0, 300) }); toast(`Gardé dans « ${p.name} ».`);
};
const vids = () => ['vA', 'vB'].map((i) => document.getElementById(i)).filter(Boolean);
ACT.duoMode = (el) => { duo.note = document.getElementById('duoNote')?.value || duo.note; duo.mode = el.dataset.v === 'over' ? 'over' : 'side'; duoDraw(); };
ACT.duoPlay = () => { for (const v of vids()) { v.playbackRate = duo.rate; v.play?.(); } };
ACT.duoReset = () => { for (const v of vids()) { v.pause(); v.currentTime = 0; } };
ACT.duoRate = (el) => { duo.rate = Number(el.dataset.v) || 0.5; for (const v of vids()) v.playbackRate = duo.rate; for (const b of el.parentElement.querySelectorAll('.chip')) b.classList.toggle('on', b === el); };
ACT.duoLine = () => { duo.note = document.getElementById('duoNote')?.value || duo.note; duo.line = !duo.line; duoDraw(); };
ACT.duoNoteCopy = async () => { const t = document.getElementById('duoNote')?.value || ''; try { await navigator.clipboard.writeText(t); toast('Copié'); } catch { toast('Copie refusée'); } };
INPUT.duoOpLive = (el) => { duo.op = Number(el.value) || 50; const o = document.getElementById('duoOp'); if (o) o.textContent = String(duo.op); const b = document.getElementById('vB'); if (b) b.style.opacity = String(duo.op / 100); };
