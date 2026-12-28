// views-lot2.js — idées Sport S14 à S22 (25/12/2026). Règle de Martin : simple d'abord, le détail seulement si on le demande,
// rien à remplir d'avance. Chaque idée est un bouton qui ouvre une feuille ; rien n'est affiché de force.
import { h, toast, openSheet, closeSheet } from './ui.js';
import { S, ACT, SUBMIT, CHG, api, render, putItem, item, itemsOf, delItem, ctx, saveEvent, saveSeance, go } from './state.js';
import { ropeSession, CHECK_GESTES, CHECK_BLOC, gymCompare, gymSentence, gymOverall, SIDES, sideGap, gapHistory, testValue, fingerPct, pctSeries, drawTwists, weekKey, CROWD, slotOf, calmSlot, calmText, GEAR_KINDS, gearAge, IFTHEN_READY, planKept, rainSwap, MIN_SENDS, placeName, gymPyramid, newGymHint, SIDE_TESTS, repGap, MIN_GAP, twistOf, twistCount, crowdGrid, busySlot, planToAsk } from './lot2.js';
import { retestDue } from './climbextra.js';
import { ecrireIcs } from './journee.js';
import { DAYS as WEEK } from './meet.js';
import { uid } from './shared.js';
import { byId } from './library.js';
import { bothUnits, qtyIn } from './units.js';

const kg = (v) => bothUnits(`${Math.round(v * 10) / 10} kg`, S.settings);
const bar = (label, pct, text) => h`<div class="small"><div class="row between"><span>${label}</span><span class="tiny muted">${text}</span></div><div class="bar"><i style="width:${Math.max(2, Math.min(100, pct))}%"></i></div></div>`;
const curve = (vals) => h`<div class="row wrapf" aria-label="courbe">${vals.map((v, i) => h`<span class="tiny" style="display:inline-block;min-width:2.4em">${v}${i < vals.length - 1 ? ' →' : ''}</span>`)}</div>`;
const sheet = (title, body) => openSheet(h`<div class="stack"><h2 style="margin:0">${title}</h2>${body}</div>`, { wide: true });
const today = () => new Date();
const sourcesLine = ([text, url]) => h`<p class="tiny muted">📚 ${text} · <a href="${url}" target="_blank" rel="noopener noreferrer">Lire la source</a></p>`;

/* ───── La carte : un seul rang de boutons, jamais plus de 6 ───── */
export function lot2Card() {
  return h`<section class="card stack" id="reperes"><h3 style="margin:0">🧭 Mes repères</h3>
    ${pctRetest() ? h`<p class="small">Ton dernier test des doigts a plus de 6 semaines : tu peux le refaire dans « Mes doigts en % ».</p>` : ''}
    <div class="grid2" data-choice-group="reperes"><button class="btn" data-act="lotGyms">Mes salles</button><button class="btn" data-act="lotSides">Gauche et droite</button><button class="btn" data-act="lotPct">Mes doigts en %</button><button class="btn" data-act="lotTwist">🎲 Une contrainte</button><button class="btn" data-act="lotCrowd">Monde dans ma salle</button></div></section>`;
}

/* ───── S14 : ma cotation, salle par salle ───── */
const ascents = () => itemsOf('ascent').map((x) => x.data || x), compare = () => gymCompare(ascents(), ctx().envs);
/** Un mot sous « Où ? » quand la salle choisie est encore peu connue (formulaire « Bloc ou voie » et début de séance). */
export const newGymNote = (place) => { const t = newGymHint(compare(), place); return t ? h`<p class="tiny muted" data-new-gym>${t}</p>` : ''; };
const pyramidOf = (p) => { const rows = gymPyramid(p), top = Math.max(1, ...rows.map((r) => r.done)); return rows.length ? h`<div class="stack" data-pyramid="${p.place}"><b class="small">${p.place}</b>${rows.map((r) => bar(r.grade, 100 * r.done / top, `${r.done} réussi${r.done > 1 ? 's' : ''}`))}</div>` : ''; };
ACT.lotGyms = () => {
  const cmp = compare();
  const body = !cmp.enough ? h`<p class="small">Pas encore de comparaison : il faut au moins ${MIN_SENDS} réussites dans chacune de deux salles (tes propres chiffres, rien n’est converti).</p>
      ${cmp.places.length ? h`<div class="setmenu">${cmp.places.map((p) => h`<div class="setrow"><span class="grow"><b>${p.place}</b><small>${Math.min(p.sends, MIN_SENDS)} sur ${MIN_SENDS} réussites</small></span></div>`)}</div>` : h`<p class="tiny muted">Note le nom de la salle quand tu enregistres un bloc ou une voie.</p>`}`
    : h`<div class="grid2">${cmp.ready.map((p) => h`<div class="stack"><b>${p.place}</b>${p.rows.map((r) => bar(r.grade, r.pct, `${r.done} sur ${r.total}`))}</div>`)}</div>
      ${gymSentence(cmp, cmp.ready[0].place) ? h`<p class="note small">${gymSentence(cmp, cmp.ready[0].place)}</p>` : ''}
      <details><summary class="small">Mon niveau, toutes salles ensemble</summary>${gymOverall(cmp).map((x) => bar(x.place, x.pct, `${x.pct} % de réussite`))}<p class="tiny muted">Un repère, pas une conversion de cotation.</p></details>`;
  const pyr = cmp.places.filter((p) => p.sends);
  sheet('🧗 Ma cotation, salle par salle', h`${body}${pyr.length ? h`<details><summary class="small">Ma pyramide, salle par salle</summary>${pyr.map(pyramidOf)}</details>` : ''}${sourcesLine(['Training for Climbing (blog), 29/10/2026 : les cotations varient de 2 à 4 niveaux d’une salle à l’autre (article de blog, à lire avec prudence)', 'https://trainingforclimbing.com/climbing-gym-grade-variance-and-training-system/'])}`);
};

/* ───── S15 gauche et droite, S22 doigts en % du poids : même feuille de saisie ───── */
const tests = () => itemsOf('fingertest').map((x) => ({ ...(x.data || x), id: x.id }));
const bodyKg = () => item('config', 'body')?.weight || 0;
let sideChoice = '2', sideWhat = 'doigts';
const sideTests = () => itemsOf('sidetest').map((x) => ({ ...(x.data || x), id: x.id }));
const sportCfg = () => item('config', 'sports') || {}, setSport = (o) => putItem('config', 'sports', { ...sportCfg(), ...o });
ACT.lotSide = (el) => { sideChoice = el.dataset.v; sheetSides(); };
function entryForm() {
  return h`<form class="stack" data-submit="lotForce"><span class="small">Quelle main ?</span><div class="row wrapf" data-choice-group="cote">${SIDES.map(([k, n]) => h`<button type="button" class="btn sm ${sideChoice === k ? 'pri' : ''}" data-act="lotSide" data-v="${k}">${n}</button>`)}</div>
    <label>Force maximale (${S.settings?.units === 'imperial' ? 'lb' : 'kg'})<input name="f" inputmode="decimal" autocomplete="off"></label><button class="btn pri">Enregistrer</button></form>`;
}
SUBMIT.lotForce = (f) => {
  const typed = Number(String(new FormData(f).get('f') ?? '').replace(',', '.')), v = qtyIn(typed, 'kg', S.settings);
  if (!(v > 0 && v < 500)) return toast('Écris la force en chiffres.');
  const now = Date.now(); putItem('fingertest', 'ft-' + now.toString(36), { mode: 'hang', side: sideChoice, bw: bodyKg() || null, date: now, values: [{ v: Math.round(v * 10) / 10 }], endKg: 0, cycles: 0, note: '' });
  toast('Enregistré.'); sheetSides();
};
ACT.lotSideWhat = (el) => { sideWhat = el.dataset.v; if (sideWhat !== 'doigts' && sideChoice === '2') sideChoice = 'g'; sheetSides(); };
SUBMIT.lotReps = (f) => {
  const reps = Math.round(Number(new FormData(f).get('r'))); if (!(reps > 0 && reps <= 200)) return toast('Écris le nombre de répétitions.');
  const now = Date.now(); putItem('sidetest', 'st-' + now.toString(36), { what: sideWhat, side: sideChoice === 'd' ? 'd' : 'g', reps, date: now }); toast('Enregistré.'); sheetSides();
};
CHG.lotWeakSide = (el) => { setSport({ weakSide: !!el.checked }); toast(el.checked ? 'Tes prochaines séances diront quel côté travailler un peu plus.' : 'C’est retiré.'); };
const repsForm = () => h`<form class="stack" data-submit="lotReps"><span class="small">Quel côté ?</span><div class="row wrapf" data-choice-group="cote">${SIDES.slice(0, 2).map(([k, n]) => h`<button type="button" class="btn sm ${sideChoice === k ? 'pri' : ''}" data-act="lotSide" data-v="${k}">${n}</button>`)}</div>
    <label>${sideWhat === 'bras' ? 'Tirages propres à un bras (à la poulie ou aidé, même réglage des deux côtés)' : 'Flexions propres sur une jambe (même hauteur des deux côtés)'}<input name="r" inputmode="numeric" autocomplete="off"></label><button class="btn pri">Enregistrer</button></form>`;
function repsBlock() {
  const l = sideTests(), gap = repGap(l, sideWhat);
  return h`${gap ? h`<div class="stack">${bar('Droite', 100 * gap.d / Math.max(gap.d, gap.g), `${gap.d} rép.`)}${bar('Gauche', 100 * gap.g / Math.max(gap.d, gap.g), `${gap.g} rép.`)}<p class="note small">Écart : ${gap.pct} %${gap.weaker ? ` — ${gap.weaker === 'g' ? 'la gauche' : 'la droite'} est plus faible.` : '.'}</p></div>` : h`<p class="small">Fais le même test de chaque côté pour voir l’écart. Arrête dès qu’il y a une douleur.</p>`}
    <details ${gap ? '' : 'open'}><summary class="small">Ajouter un test</summary>${repsForm()}</details>`;
}
const weakOption = () => ([sideGap(tests()), repGap(sideTests(), 'bras'), repGap(sideTests(), 'jambe')].some((g) => g && g.pct >= MIN_GAP) || sportCfg().weakSide
  ? h`<label class="chk"><input type="checkbox" data-change="lotWeakSide" ${sportCfg().weakSide ? 'checked' : ''}> Écrire « une série de plus du côté faible » dans mes prochaines séances</label>` : '');
const whatChoice = () => h`<div class="row wrapf" data-choice-group="quoi">${SIDE_TESTS.map(([k, n]) => h`<button type="button" class="btn sm ${sideWhat === k ? 'pri' : ''}" data-act="lotSideWhat" data-v="${k}">${n}</button>`)}</div>`;
function sheetSides() {
  if (sideWhat !== 'doigts') return sheet('✋ Gauche et droite', h`${whatChoice()}${repsBlock()}${weakOption()}`);
  const gap = sideGap(tests()), hist = gapHistory(tests()), name = (k) => SIDES.find(([x]) => x === k)?.[1].toLowerCase();
  sheet('✋ Gauche et droite', h`${whatChoice()}${gap ? h`<div class="stack">${bar('Droite', 100 * gap.d / Math.max(gap.d, gap.g), kg(gap.d))}${bar('Gauche', 100 * gap.g / Math.max(gap.d, gap.g), kg(gap.g))}
      <p class="note small">Écart : ${gap.pct} %${gap.weaker ? ` — la ${name(gap.weaker)} est plus faible.` : '.'}</p>
      ${gap.pct >= 10 ? h`<p class="tiny muted">Repère : une série de plus du côté le plus faible. Jamais un avis médical.</p>` : ''}
      ${hist.length > 1 ? h`<details><summary class="small">Mon écart dans le temps</summary>${curve(hist.map((x) => x + ' %'))}</details>` : ''}</div>`
    : h`<p class="small">Fais un test de chaque main pour voir l’écart.</p>`}
    <details ${gap ? '' : 'open'}><summary class="small">Ajouter un test</summary>${entryForm()}</details>${weakOption()}
    ${sourcesLine(['Assmann et al., 2020 (IJERPH) : l’écart entre mains est plus petit chez les grimpeurs ; l’étude ne dit pas que l’écart cause des blessures', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7796164/'])}`);
}
ACT.lotSides = () => { sideWhat = 'doigts'; sheetSides(); };
const pctRetest = () => retestDue(pctSeries(tests(), []), Date.now(), 6) === 'oui';
ACT.lotPct = () => {
  const ser = pctSeries(tests(), []), last = ser[ser.length - 1];
  sheet('📈 Mes doigts en % de mon poids', h`${last ? h`<div class="stack"><div style="font-size:2rem"><b>${last.pct} %</b></div><p class="small">de ton poids, avec ${kg(last.weight)} ce jour-là.</p>${ser.length > 1 ? h`<details><summary class="small">La courbe</summary>${curve(ser.map((x) => x.pct + ' %'))}</details>` : ''}</div>`
    : h`<p class="small">${bodyKg() ? 'Ajoute une force maximale de tes doigts pour voir le pourcentage.' : 'Il faut ton poids (dans Profil › Mon corps), puis une force maximale ci-dessous.'}</p>`}
    ${pctRetest() ? h`<p class="note small">Ça fait plus de 6 semaines : tu peux refaire le test.</p>` : ''}
    <details><summary class="small">Ajouter ma force</summary>${entryForm()}</details>
    <button class="btn sm" data-act="lotWeight">Mettre mon poids à jour</button>
    <details><summary class="small">Une séance de 10 minutes à faible charge ?</summary><p class="small">Pieds au sol, tu charges tes doigts tout doucement : une légère tension dans l’avant-bras, environ 40 % de ton maximum. Laisse au moins 6 heures avec la grimpe ou une autre séance de doigts. Adultes entraînés et échauffés seulement ; arrête dès qu’il y a une douleur.</p>
      <form class="stack" data-submit="lotEasy"><label>Quel jour ?<input type="date" name="d" min="${dayKey()}" required></label><button class="btn pri">Mettre dans mon programme</button></form><p class="tiny muted">15 secondes d’effort, 20 de repos, 12 fois : ce découpage est de la pratique de terrain, l’étude donne seulement la durée et l’intensité.</p></details>
    ${sourcesLine(['Gilmore et al., 2024 (Sports Medicine – Open) : 526 grimpeurs ; étude non randomisée, auto-déclarée', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11576708/'])}`);
};

const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
ACT.lotWeight = () => { closeSheet(); go('profile', 'bMeasures'); };
/** La vraie séance de 10 minutes : rangée dans « Mes séances » (une seule fois) et posée sur le jour choisi. */
SUBMIT.lotEasy = (f) => {
  const d = String(new FormData(f).get('d') || ''); if (!/^\d{4}-\d{2}-\d{2}$/.test(d) || d < dayKey()) return toast('Choisis un jour, aujourd’hui ou plus tard.');
  const id = 'lot-doigts-doux', name = 'Doigts tout doux — 10 min';
  if (!S.seances.items.some((s) => s.id === id)) saveSeance({ id, name, emoji: '🖐️', activity: 'climbing_boulder', source: 'manual', durationMin: 10, objectives: ['Charger les doigts tout doucement'],
    exercises: [{ id: uid(), libId: 'hang-active', name: 'Doigts à faible charge, pieds au sol', emoji: '🖐️', group: 'doigts', risk: 'finger', mode: 'time', sets: 12, secMin: 15, secMax: 15, rest: 20, block: 'main', intensity: 'low',
      note: 'Pieds au sol : légère tension dans l’avant-bras, environ 40 % de ton maximum. Aucune douleur.', ok: ['Pieds au sol, réglette confortable d’environ 20 mm (0,8 pouce).', 'Charge doucement, puis relâche doucement.'], bad: ['Forcer ou décoller les pieds.', 'Continuer avec une douleur dans un doigt.'], needs: ['hangboard'] }],
    notes: [{ title: 'Source', text: 'Gilmore et al., 2024 (Sports Medicine – Open) : 10 minutes, pieds au sol, environ 40 % du maximum. Étude non randomisée. Le découpage 15 s / 20 s est de la pratique de terrain.' }] });
  saveEvent({ id: 'ev-' + uid().slice(0, 14), date: d, title: name, time: '', completed: false, recurrence: null, sessionId: id, meta: { minutes: 10, status: 'planned' } });
  closeSheet(); render(); toast('Séance ajoutée à ton calendrier.', 4000);
};

/* ───── S16 : une contrainte tirée au sort ───── */
CHG.lotTwistOn = (el) => { setSport({ twistOn: !!el.checked }); toast(el.checked ? 'La contrainte de la semaine sera écrite dans tes séances de technique.' : 'C’est retiré.'); };
/** Dans le formulaire « Bloc ou voie » : noter que c'était fait avec une contrainte (facultatif, replié). */
export function twistField(value = '') {
  const wk = twistOf(sportCfg()), list = [...new Set([value, wk, ...itemsOf('twist').map((x) => x.data || x).sort((a, b) => b.date - a.date).map((x) => x.text)].filter(Boolean))].slice(0, 5);
  return list.length ? h`<details class="how mini" ${value ? 'open' : ''}><summary>Avec une contrainte ?</summary><div class="chips">${list.map((t) => h`<button type="button" class="chip ${t === value ? 'on' : ''}" aria-pressed="${t === value}" data-act="aqTwist" data-v="${t}">${t}</button>`)}</div></details>` : '';
}
let twDraw = null;
const ownTwists = () => itemsOf('twist').map((x) => x.data || x).filter((x) => x.own).map((x) => x.text);
function sheetTwist() {
  const wk = twistOf(sportCfg()), n = twistCount(ascents(), wk);
  twDraw = twDraw || drawTwists(ownTwists(), 3);
  const recent = itemsOf('twist').map((x) => ({ ...(x.data || x), id: x.id })).filter((x) => !x.own).sort((a, b) => b.date - a.date).slice(0, 4);
  sheet('🎲 Une contrainte', h`<div class="stack" data-choice-group="tirage">${twDraw.map((t) => h`<button class="btn" data-act="lotTwistPick" data-t="${t}">${t}</button>`)}<button class="btn sm" data-act="lotTwistAgain">Trois autres</button></div>
    ${wk ? h`<p class="small">Défi de la semaine : <b>${wk}</b></p><p class="small">Faits : <b>${n}</b> bloc${n > 1 ? 's' : ''} ou voie${n > 1 ? 's' : ''} cette semaine. Touche « Avec une contrainte ? » quand tu notes un bloc.</p>` : ''}
    <label class="chk"><input type="checkbox" data-change="lotTwistOn" ${sportCfg().twistOn ? 'checked' : ''}> L’écrire dans mes séances de technique</label>
    ${recent.length ? h`<details><summary class="small">Mes dernières contraintes</summary><div class="setmenu">${recent.map((r) => h`<div class="setrow"><span class="grow"><b>${r.text}</b><small>${r.result === 'ok' ? 'réussi' : r.result === 'non' ? 'pas encore' : 'à noter'}</small></span>${r.result ? '' : h`<button class="btn sm" data-act="lotTwistRes" data-id="${r.id}" data-v="ok">Réussi</button><button class="btn sm" data-act="lotTwistRes" data-id="${r.id}" data-v="non">Pas encore</button>`}</div>`)}</div></details>` : ''}
    <details><summary class="small">Écrire ma propre contrainte</summary><form class="row" data-submit="lotTwistOwn"><input name="t" maxlength="100" placeholder="Ma contrainte"><button class="btn">Ajouter</button></form></details>
    ${sourcesLine(['van Bergen et al., 2025 (Eur. J. Sport Sci.) : plus de trajectoires variées va avec de meilleures performances (un lien, pas une preuve de cause)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12275459/'])}`);
}
ACT.lotTwist = () => { twDraw = null; sheetTwist(); };
ACT.lotTwistAgain = () => { twDraw = drawTwists(ownTwists(), 3, Math.random, twDraw || []); sheetTwist(); };
ACT.lotTwistPick = (el) => {
  const now = Date.now(), t = el.dataset.t; putItem('twist', 'tw-' + now.toString(36), { text: t, own: false, date: now, result: '', ref: '' });
  putItem('config', 'sports', { ...(item('config', 'sports') || {}), twistWeek: `${weekKey()}|${t}` }); closeSheet(); render(); toast(`Contrainte : ${t}. Note si tu as réussi, dans « Mes repères ».`, 5000);
};
ACT.lotTwistRes = (el) => { const x = item('twist', el.dataset.id); if (x) putItem('twist', el.dataset.id, { ...x, result: el.dataset.v }); sheetTwist(); };
SUBMIT.lotTwistOwn = (f) => { const t = String(new FormData(f).get('t') || '').trim(); if (!t) return; const now = Date.now(); putItem('twist', 'tw-' + now.toString(36), { text: t, own: true, date: now, result: '', ref: '' }); twDraw = null; sheetTwist(); };

/* ───── S18 : monde dans ma salle (mes propres touches seulement) ───── */
const gyms = () => ctx().envs.filter((e) => !e.archived && /salle|escalade/.test(e.type || ''));
const crowdMine = () => itemsOf('crowd').map((x) => x.data || x);
let crowdGroup = { place: '', list: [], people: 0 };
const crowdOthers = (place) => (sportCfg().crowdShare && crowdGroup.place === place ? crowdGroup.list.map((x) => ({ ...x, place })) : []);
async function loadCrowd(place) { if (!sportCfg().crowdShare || S.user?.guest) return; try { const r = await api('GET', '/api/social/crowd?place=' + encodeURIComponent(place)); crowdGroup = { place, list: r.touches || [], people: r.people || 0 }; } catch { /* hors connexion : mes touches suffisent */ } }
CHG.lotCrowdShare = async (el) => { setSport({ crowdShare: !!el.checked }); crowdGroup = { place: '', list: [], people: 0 }; if (el.checked) await loadCrowd(gyms()[0]?.name || 'Ma salle'); sheetCrowd(); };
const crowdTable = (touches, place) => h`<details><summary class="small">La semaine, case par case</summary><div class="meetgrid" role="table" aria-label="Monde dans la salle">${crowdGrid(touches, place).map((r) => h`<div class="mrow" role="row">${r.cells.map((x, i) => { const w = x.n ? (x.avg < 0.67 ? 'peu de monde' : x.avg < 1.5 ? 'normal' : 'beaucoup de monde') : 'pas de touche'; return h`<span class="mc n${x.n ? (x.avg < 0.67 ? 1 : x.avg < 1.5 ? 2 : 4) : 0}" role="cell" aria-label="${WEEK[i]} ${r.name.toLowerCase()} : ${w}" title="${w}">${x.n ? (x.avg < 0.67 ? '−' : x.avg < 1.5 ? '=' : '+') : '·'}</span>`; })}</div>`)}</div><p class="tiny muted">Lignes : matin, journée, soir. Colonnes : lundi à dimanche. − peu de monde, = normal, + beaucoup.</p></details>`;
/** Petit mot dans l'agenda : « souvent beaucoup de monde » (mes touches, au moins 2 sur ce créneau). */
export const busyNote = (place, day, time) => (busySlot(crowdMine(), place, day, time) ? h`<p class="tiny warn-t" data-busy>👥 Souvent beaucoup de monde à cette heure.</p>` : '');
const isGym = (e) => !!e && ['salle', 'escalade'].includes(e.type) && !e.archived;
/** Fin de séance dans une salle : une seule touche, facultative. */
export function crowdQuiz(p) {
  const env = ctx().envs.find((e) => e.id === (p?.s?.context?.env || '')); if (!isGym(env)) return '';
  if (env.type === 'escalade' && !String(p.s.activity || '').startsWith('climbing')) return ''; // renforcement, course… : la question sur la salle d'escalade n'a pas de sens
  const id = 'cr-' + Number(p.startedAt || 0).toString(36), cur = item('crowd', id)?.level || '';
  return h`<div class="card"><b class="small">Du monde à ${env.name} ?</b><div class="chips">${CROWD.map(([k, n]) => h`<button type="button" class="chip ${cur === k ? 'on' : ''}" aria-pressed="${cur === k}" data-act="lotCrowdEnd" data-id="${id}" data-p="${env.name}" data-at="${p.startedAt || 0}" data-v="${k}">${n}</button>`)}</div></div>`;
}
ACT.lotCrowdEnd = (el) => { const d = new Date(Number(el.dataset.at) || Date.now()); putItem('crowd', el.dataset.id, { place: el.dataset.p, dow: d.getDay(), slot: slotOf(d.getHours()), level: el.dataset.v, date: d.getTime() }); ACT.pRedraw?.(); };
function sheetCrowd() {
  const place = gyms()[0]?.name || 'Ma salle', mine = crowdMine(), touches = [...mine, ...crowdOthers(place)], c = calmSlot(touches, place);
  sheet('👥 Monde dans ma salle', h`<p class="small">Aujourd’hui, dans <b>${place}</b> :</p><div class="grid2" data-choice-group="monde">${CROWD.map(([k, n]) => h`<button class="btn" data-act="lotCrowdSet" data-v="${k}" data-p="${place}">${n}</button>`)}</div>
    ${c ? h`<p class="note small">${calmText(c)}</p>` : h`<p class="tiny muted">${touches.filter((x) => x.place === place).length} touche(s) sur 5 : après 5, l’app te dit quand ta salle est la plus calme. Tout vient de tes touches, rien d’extérieur.</p>`}
    ${touches.some((x) => x.place === place) ? crowdTable(touches, place) : ''}
    ${S.user?.guest ? '' : h`<details ${sportCfg().crowdShare ? 'open' : ''}><summary class="small">Avec mes partenaires</summary><label class="chk"><input type="checkbox" data-change="lotCrowdShare" ${sportCfg().crowdShare ? 'checked' : ''}> Mélanger nos touches pour cette salle</label><p class="tiny muted">Seulement entre partenaires qui se suivent tous les deux et qui ont coché la même case. On partage le jour, le moment et « peu / normal / beaucoup », jamais ton nom.${sportCfg().crowdShare ? ` ${crowdGroup.people} partenaire${crowdGroup.people > 1 ? 's' : ''} pour l’instant.` : ''}</p></details>`}`);
}
ACT.lotCrowd = async () => { sheetCrowd(); if (sportCfg().crowdShare) { await loadCrowd(gyms()[0]?.name || 'Ma salle'); if (document.querySelector('[data-choice-group=monde]')) sheetCrowd(); } };
ACT.lotCrowdSet = (el) => { const d = today(), now = d.getTime(); putItem('crowd', 'cr-' + now.toString(36), { place: el.dataset.p, dow: d.getDay(), slot: slotOf(d.getHours()), level: el.dataset.v, date: now }); toast('Noté.'); sheetCrowd(); };

/* ───── S20 : le matériel qui vieillit (page « Mes lieux et matériel ») ───── */
export function gearCard() { return h`<section class="card stack" id="gear"><h3 style="margin:0">🧵 Mon équipement d’escalade</h3><button class="btn" data-act="lotGear">Voir mon équipement</button></section>`; }
const gearList = () => itemsOf('gear').map((x) => ({ ...(x.data || x), id: x.id })).filter((g) => !g.retired);
let gearOut = new Set(); // cochés pour la sortie du jour : jamais d'avance, oubliés à la fermeture de la page
const noticeOf = (g) => (g.notice ? item('photo', g.id)?.data || '' : '');
function gearRow(g) {
  const a = gearAge(g), src = noticeOf(g);
  return h`<details class="card flat" data-gear="${g.id}"><summary><b>${g.name}</b> <small>${a.months != null ? a.months + ' mois' : 'date d’achat inconnue'}${g.uses ? ` · ${g.uses} sortie${g.uses > 1 ? 's' : ''}` : ''}${g.falls ? ' · ' + g.falls + ' grosse(s) chute(s)' : ''}${a.toCheck ? ' · à contrôler' : ''}</small></summary>
    <div class="stack"><div class="row wrapf"><button class="btn sm ${a.toCheck ? 'pri' : ''}" data-act="lotGearCheck" data-id="${g.id}">Contrôlé</button><button class="btn sm" data-act="lotGearUse" data-id="${g.id}">+1 sortie</button>${g.kind === 'corde' ? h`<button class="btn sm" data-act="lotGearFall" data-id="${g.id}">Grosse chute dessus</button>` : ''}</div>
    ${src ? h`<img src="${src}" alt="Notice de ${g.name}" style="max-width:100%">` : ''}<label class="btn sm filebtn">📷 ${src ? 'Changer la photo de la notice' : 'Photo de la notice'}<input type="file" accept="image/*" class="hidden" data-change="lotGearNotice" data-id="${g.id}"></label>
    <button class="btn sm ghost" data-act="lotGearRetire" data-id="${g.id}">Je ne l’utilise plus</button></div></details>`;
}
const gearBefore = (list) => h`<div class="stack" data-choice-group="avant-sortie">${list.map((g) => h`<label class="chk"><input type="checkbox" data-change="lotGearPick" value="${g.id}" ${gearOut.has(g.id) ? 'checked' : ''}> ${g.name}${gearAge(g).toCheck ? ' (à contrôler)' : ''}</label>`)}<button class="btn pri" data-act="lotGearGo">C’est vérifié : +1 sortie</button></div>`;
function sheetGear({ sortie = false } = {}) {
  const list = gearList();
  sheet('🧵 Mon équipement d’escalade', h`${list.length ? h`<details ${sortie ? 'open' : ''}><summary class="small">Avant la sortie</summary><p class="small">Coche ce que tu prends, une fois regardé.</p>${gearBefore(list)}</details><div class="stack">${list.map(gearRow)}</div>` : h`<p class="small">Rien pour l’instant. Ajoute ta corde, ton baudrier ou tes chaussons.</p>`}
    <p class="tiny muted">L’app rappelle de contrôler, mais ne fixe jamais de date limite : c’est la notice du fabricant qui fait foi. Pratique de terrain, non prouvé.</p>
    <details ${list.length ? '' : 'open'}><summary class="small">Ajouter un objet</summary><form class="stack" data-submit="lotGearAdd"><select name="k" aria-label="Type d’objet">${GEAR_KINDS.map(([k, n]) => h`<option value="${k}">${n}</option>`)}</select><input name="n" maxlength="60" placeholder="Nom (ex. corde 60 m)" aria-label="Nom"><label>Date d’achat (facultatif)<input type="date" name="d"></label><button class="btn pri">Ajouter</button></form></details>`);
}
const gearPut = (id, o) => { const g = item('gear', id); if (g) putItem('gear', id, { ...g, ...o(g) }); };
CHG.lotGearPick = (el) => { if (el.checked) gearOut.add(el.value); else gearOut.delete(el.value); };
ACT.lotGearGo = () => { if (!gearOut.size) return toast('Coche au moins un objet.'); const n = gearOut.size; for (const id of gearOut) gearPut(id, (g) => ({ uses: (g.uses || 0) + 1, checked: Date.now() })); gearOut = new Set(); sheetGear(); toast(`Noté pour ${n} objet${n > 1 ? 's' : ''}. Bonne sortie.`); };
ACT.lotGearUse = (el) => { gearPut(el.dataset.id, (g) => ({ uses: (g.uses || 0) + 1 })); sheetGear(); };
ACT.lotGearRetire = (el) => { gearPut(el.dataset.id, () => ({ retired: true })); sheetGear(); toast('Mis de côté.', 4000); };
CHG.lotGearNotice = async (el) => {
  const f = el.files?.[0], id = el.dataset.id; if (!f) return;
  try { const { compressPhoto } = await import('./views-climb.js'); putItem('photo', id, await compressPhoto(f)); gearPut(id, () => ({ notice: true })); sheetGear(); toast('Photo de la notice gardée.'); } catch (e) { toast(e.message || 'Photo illisible.', 4000, 'bad'); }
};
ACT.lotGearOut = () => sheetGear({ sortie: true });
/** Dans l'agenda, sur une sortie en falaise : un bouton vers la liste « avant la sortie ». */
export const gearNote = (e) => { const env = ctx().envs.find((v) => v.id === e.meta?.envId); return env && ['falaise', 'exterieur'].includes(env.type) && gearList().length ? h`<button class="btn sm" data-act="lotGearOut">🧵 Mon matériel</button>` : ''; };
ACT.lotGear = () => sheetGear();
SUBMIT.lotGearAdd = (f) => { const v = new FormData(f), name = String(v.get('n') || '').trim(); if (!name) return toast('Donne un nom.'); const now = Date.now(); putItem('gear', 'gr-' + now.toString(36), { kind: v.get('k'), name, bought: v.get('d') || '', uses: 0, checked: 0, falls: 0, retired: false }); sheetGear(); };
ACT.lotGearCheck = (el) => { const g = item('gear', el.dataset.id); if (g) putItem('gear', el.dataset.id, { ...g, checked: Date.now() }); sheetGear(); };
ACT.lotGearFall = (el) => { gearPut(el.dataset.id, (g) => ({ falls: (g.falls || 0) + 1 })); sheetGear(); toast('Noté sur cette corde. Relis la notice du fabricant avant de la réutiliser.', 5000); };

/* ───── S19 : un plan « si… alors… » (page Calendrier) ───── */
const plans = () => itemsOf('ifthen').map((x) => ({ ...(x.data || x), id: x.id })).sort((a, b) => b.date - a.date);
export function ifThenCard() {
  const ask = planToAsk(plans());
  return h`<section class="card stack" id="ifthen" data-choice-group="si-alors"><h3 style="margin:0">🪜 Si… alors…</h3>
    ${ask ? h`<p class="small">« ${ask.si}, ${ask.alors} » : ça a marché ?</p><div class="row wrapf" data-choice-group="bilan-plan">${[['oui', 'Oui'], ['moitie', 'À moitié'], ['non', 'Non']].map(([k, n]) => h`<button class="btn sm" data-act="lotPlanRes" data-id="${ask.id}" data-v="${k}">${n}</button>`)}</div>` : ''}
    <button class="btn" data-act="lotPlans">Mes plans</button></section>`;
}
function sheetPlans() {
  const list = plans(), kept = planKept(list), open = list.filter((p) => !p.outcome).slice(0, 5);
  sheet('🪜 Un plan « si… alors… »', h`<p class="small">Choisis un plan tout fait, ou écris le tien. L’app te demandera ensuite si ça a marché.</p>
    ${open.length ? h`<div class="stack" data-mes-plans>${open.map((p) => h`<details class="card flat" data-plan="${p.id}"><summary>${p.si}, ${p.alors}${p.day ? h` <small>· ${new Date(p.day + 'T12:00').toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'short' })}${p.time ? ' à ' + p.time.replace(':', ' h ') : ''}</small>` : ''}</summary>
      <form class="stack" data-submit="lotPlanWhen" data-id="${p.id}"><label>Quel jour ? (facultatif)<input type="date" name="d" value="${p.day || ''}"></label><label>À quelle heure ? (facultatif)<input type="time" name="t" value="${p.time || ''}"></label><button class="btn">Garder</button></form>
      ${p.day ? h`<button class="btn" data-act="lotPlanBell" data-id="${p.id}">🔔 Rappel dans l’agenda du téléphone</button>` : ''}<button class="btn sm ghost" data-act="lotPlanDel" data-id="${p.id}">Enlever ce plan</button></details>`)}</div>` : ''}
    <div class="stack" data-choice-group="plans">${IFTHEN_READY.map(([si, alors]) => h`<button class="btn" data-act="lotPlanAdd" data-si="${si}" data-alors="${alors}">${si}, ${alors}</button>`)}</div>
    <details><summary class="small">Écrire le mien</summary><form class="stack" data-submit="lotPlanOwn"><input name="si" maxlength="100" placeholder="Si… (ex. je finis tard le mardi)"><input name="alors" maxlength="120" placeholder="alors… (ex. je fais 20 min de doigts)"><button class="btn pri">Ajouter</button></form></details>
    ${kept ? h`<p class="small">Bilan : ${kept.yes} fois oui, ${kept.half} à moitié, ${kept.no} non.</p>` : ''}
    ${sourcesLine(['da Silva et al., 2018 (PLoS ONE) : 13 essais ; effet global non significatif, mais significatif quand le plan est rappelé', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6235272/'])}`);
}
ACT.lotPlans = () => sheetPlans();
ACT.lotPlanAdd = (el) => { const now = Date.now(); putItem('ifthen', 'if-' + now.toString(36), { si: el.dataset.si, alors: el.dataset.alors, date: now, outcome: '', asked: false }); closeSheet(); render(); toast('Plan ajouté. Je te redemande demain.'); };
SUBMIT.lotPlanOwn = (f) => { const v = new FormData(f), si = String(v.get('si') || '').trim(), alors = String(v.get('alors') || '').trim(); if (!si || !alors) return toast('Écris les deux phrases.'); const now = Date.now(); putItem('ifthen', 'if-' + now.toString(36), { si, alors, date: now, outcome: '', asked: false }); closeSheet(); render(); toast('Plan ajouté.'); };
SUBMIT.lotPlanWhen = (f) => { const v = new FormData(f), p = item('ifthen', f.dataset.id); if (!p) return; putItem('ifthen', f.dataset.id, { ...p, day: String(v.get('d') || ''), time: v.get('d') ? String(v.get('t') || '') : '' }); render(); sheetPlans(); toast(v.get('d') ? 'Gardé. Je te redemande ce soir-là.' : 'Sans jour : je te redemande demain.'); };
ACT.lotPlanDel = (el) => { delItem('ifthen', el.dataset.id); render(); sheetPlans(); };
/** Rappel sans rien installer : un fichier d'agenda, le téléphone sonne avec son propre agenda. */
ACT.lotPlanBell = (el) => {
  const p = item('ifthen', el.dataset.id); if (!p?.day) return; const at = new Date(`${p.day}T${p.time || '18:00'}`);
  const u = URL.createObjectURL(new Blob([ecrireIcs([{ id: el.dataset.id, titre: `${p.si}, ${p.alors}`, debut: at, fin: new Date(+at + 15 * 60000) }], { rappel: 0, nom: 'Mon plan' })], { type: 'text/calendar' })), a = document.createElement('a');
  a.href = u; a.download = 'mon-plan.ics'; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 5000); toast('Ouvre le fichier : ton agenda te le rappellera.', 5000);
};
/** Dans « Je n'ai pas pu » : le plan prévu pour ce cas, à cocher s'il a été suivi. */
export const plansNow = () => { const l = plans().filter((p) => !p.outcome).slice(0, 2); return l.length ? h`<div class="note small stack">${l.map((p) => h`<div class="row between wrapf"><span>Ton plan : ${p.si}, ${p.alors}.</span><button class="btn sm" data-act="lotPlanDone" data-id="${p.id}">J’ai suivi mon plan</button></div>`)}</div>` : ''; };
ACT.lotPlanDone = (el) => { const p = item('ifthen', el.dataset.id); if (p) putItem('ifthen', el.dataset.id, { ...p, outcome: 'oui', asked: true }); closeSheet(); render(); toast('Bravo, plan suivi. C’est noté.'); };
ACT.lotPlanRes = (el) => { const p = item('ifthen', el.dataset.id); if (p) putItem('ifthen', el.dataset.id, { ...p, outcome: el.dataset.v, asked: true }); render(); toast('Merci, noté.'); };

/* ───── S17 : quand il pleut, la sortie se transforme (dans la feuille « Conditions en falaise ») ───── */
export function rainBlock(env, conditions) {
  const evs = (S.events || []).filter((e) => e.meta?.envId === env.id && !e.completed), out = [];
  for (const e of evs) { const sw = rainSwap(conditions, e.date); if (sw) out.push({ e, sw }); }
  return out.length ? h`${out.map(({ e, sw }) => h`<div class="note small stack"><span>Pluie ou rocher humide prévu le ${e.date} (${sw.why}). On change ?</span><div class="row wrapf" data-choice-group="pluie">${sw.dry ? h`<button class="btn sm pri" data-act="lotRainMove" data-id="${e.id}" data-day="${sw.dry.day}">Passer au ${sw.dry.day}</button>` : ''}<button class="btn sm" data-act="lotRainGym" data-id="${e.id}">Une séance de salle</button><button class="btn sm" data-act="lotRainTell" data-id="${e.id}" data-day="${sw.dry?.day || ''}">Prévenir le groupe</button><button class="btn sm" data-act="closeSheet">Je garde</button></div></div>`)}` : '';
}
ACT.lotRainMove = (el) => { const e = S.events.find((x) => x.id === el.dataset.id); if (e) { saveEvent({ ...e, date: el.dataset.day }); toast('Sortie déplacée.'); } closeSheet(); render(); };
/** Une séance de salle qui ressemble à la sortie : même sport, même durée, dans ma salle. */
ACT.lotRainGym = async (el) => {
  const e = S.events.find((x) => x.id === el?.dataset?.id), gym = ctx().envs.find((v) => v.type === 'escalade' && !v.archived) || gyms()[0]; closeSheet();
  const { openWizard } = await import('./views-climbplan.js'); openWizard({ sport: String(e?.meta?.activityId || 'climbing_route'), minutes: Math.min(180, e?.meta?.minutes || 0), envId: gym?.id || '' });
};
ACT.lotRainTell = async (el) => {
  const e = S.events.find((x) => x.id === el.dataset.id); if (!e) return; const fr = (d) => new Date(d + 'T12:00').toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
  const text = `${e.title || 'Notre sortie'} du ${fr(e.date)} : pluie ou rocher humide prévu.${el.dataset.day ? ` On passe au ${fr(el.dataset.day)} ?` : ' On change pour la salle ?'}`;
  try { if (navigator.share) await navigator.share({ text }); else { await navigator.clipboard.writeText(text); toast('Message copié : colle-le dans ta conversation.', 5000); } } catch (err) { if (err?.name !== 'AbortError') toast(text, 8000); }
};

/* ───── S21 : un coach qui lit mon carnet (lien secret en lecture seule, ce que je coche, ses notes) ───── */
export function coachCard() { return h`<section class="card stack" id="coach"><h3 style="margin:0">🤝 Mon coach</h3><p class="tiny muted">Un lien secret en lecture seule : tu choisis ce qui est visible, tu l’arrêtes quand tu veux.</p><button class="btn" data-act="lotCoach">Partager mon carnet</button></section>`; }
const COACH = [['seances', 'Séances', true], ['blocs', 'Blocs et voies', true], ['tests', 'Tests', false], ['poids', 'Poids', false], ['douleurs', 'Douleurs', false]];
let coachUrl = '', friendUrl = '';
async function sheetCoach() {
  let info; try { info = await api('GET', '/api/coach'); } catch (e) { return toast('Indisponible : ' + (e.message || 'réessaie plus tard')); }
  const on = info.active ? info.scope : COACH.filter((x) => x[2]).map((x) => x[0]);
  sheet('🤝 Mon coach', h`${info.active ? h`<p class="small">Partage actif jusqu’au ${new Date(info.expiresAt).toLocaleDateString('fr-FR')}. Voit : ${info.scope.length ? info.scope.map((k) => COACH.find((x) => x[0] === k)?.[1].toLowerCase()).join(', ') : 'rien'}.</p>` : ''}
    ${coachUrl ? h`<div class="note small stack"><b>Ton lien (montré une seule fois)</b><input readonly value="${coachUrl}" aria-label="Lien secret"><button class="btn sm" data-act="lotCoachCopy">Copier</button></div>` : ''}
    <form class="stack" data-submit="lotCoachMake"><div class="stack" data-choice-group="coach-voir">${COACH.map(([k, n]) => h`<label class="chk"><input type="checkbox" name="s" value="${k}" ${on.includes(k) ? 'checked' : ''}> ${n}</label>`)}</div>
      <label class="chk"><input type="checkbox" name="w" ${info.canWrite ? 'checked' : ''}> Il peut écrire une note</label>
      <p class="tiny muted">Poids et douleurs ne sont jamais montrés si tu ne les coches pas. Le lien vaut 30 jours.</p><button class="btn pri">${info.active ? 'Nouveau lien' : 'Créer le lien'}</button></form>
    ${info.notes?.length ? h`<details open><summary class="small">Notes de ton coach (${info.notes.length})</summary><div class="setmenu">${info.notes.map((n) => h`<div class="setrow"><span class="grow"><b>${n.ref || 'Note'}</b><small>${n.text}</small></span></div>`)}</div></details>` : ''}
    ${info.active ? h`<button class="btn sm" data-act="lotCoachStop">Arrêter le partage</button>` : ''}
    <details ${info.friend?.active || friendUrl ? 'open' : ''}><summary class="small">Un lien pour mes amis</summary><p class="small">Un deuxième lien, séparé : ils voient la semaine, les séances et les blocs. Jamais les tests, le poids ni les douleurs. Pas de note.</p>
      ${friendUrl ? h`<div class="note small stack"><b>Ton lien d’amis (montré une seule fois)</b><input readonly value="${friendUrl}" aria-label="Lien pour mes amis"><button class="btn sm" data-act="lotFriendShare">Envoyer</button></div>` : ''}
      ${info.friend?.active ? h`<p class="tiny muted">Actif jusqu’au ${new Date(info.friend.expiresAt).toLocaleDateString('fr-FR')}.</p>` : ''}<div class="row wrapf"><button class="btn sm" data-act="lotFriendMake">${info.friend?.active ? 'Nouveau lien d’amis' : 'Créer le lien d’amis'}</button>${info.friend?.active ? h`<button class="btn sm" data-act="lotFriendStop">Arrêter</button>` : ''}</div></details>
    ${sourcesLine(['KAYA, 29/07/2026 : un « carnet intelligent » partageable avec un coach (annonce de l’entreprise)', 'https://blog.kayaclimb.com/introducing-the-kaya-smart-logbook-climb-smarter-and-train-better/'])}`);
}
ACT.lotCoach = () => { coachUrl = ''; friendUrl = ''; return sheetCoach(); };
ACT.lotFriendMake = async () => { friendUrl = (await api('POST', '/api/coach', { kind: 'amis' })).url; await sheetCoach(); };
ACT.lotFriendStop = async () => { await api('DELETE', '/api/coach?kind=amis'); friendUrl = ''; toast('Lien d’amis arrêté.'); await sheetCoach(); };
ACT.lotFriendShare = async () => { try { if (navigator.share) await navigator.share({ title: 'Ma semaine d’escalade', url: friendUrl }); else { await navigator.clipboard.writeText(friendUrl); toast('Lien copié.'); } } catch (e) { if (e?.name !== 'AbortError') toast('Sélectionne le lien et copie-le.'); } };
/** Sous une séance du journal : les notes laissées par le coach pour elle. Le reste du temps, rien. */
let coachNotes = null;
export function coachNotesFor(e) {
  if (S.user?.guest) return '';
  if (!coachNotes || Date.now() - coachNotes.at > 60000) { coachNotes = { at: Date.now(), list: coachNotes?.list || [] }; api('GET', '/api/coach').then((r) => { coachNotes.list = r.notes || []; if (coachNotes.list.some((n) => n.ref === noteRef(e))) render(); }).catch(() => {}); }
  const l = coachNotes.list.filter((n) => n.ref === noteRef(e)); return l.length ? h`<div class="card" data-coach-notes><b>🤝 Ton coach</b>${l.map((n) => h`<p class="small">${n.text}</p>`)}</div>` : '';
}
const noteRef = (e) => `${e.sessionName} · ${new Date(e.startedAt).toISOString().slice(0, 10)}`.slice(0, 80);
SUBMIT.lotCoachMake = async (f) => { const v = new FormData(f); const r = await api('POST', '/api/coach', { scope: v.getAll('s'), canWrite: v.get('w') === 'on' }); coachUrl = r.url; await sheetCoach(); };
ACT.lotCoachStop = async () => { await api('DELETE', '/api/coach'); coachUrl = ''; toast('Partage arrêté.'); await sheetCoach(); };
ACT.lotCoachCopy = async () => { try { await navigator.clipboard.writeText(coachUrl); toast('Lien copié.'); } catch { toast('Sélectionne le lien et copie-le.'); } };

/* ───── S13 : contrôle à deux avant une voie en corde (rappel, jamais un cours ni l’œil de l’assureur) ───── */
const c2 = () => item('config', 'sports') || {};
export function checkTwoMaybe(s, { asked = false, last = false } = {}) {
  const bloc = s.activity === 'climbing_boulder', on = bloc ? c2().check2bloc === true : check2On() && ropeSession(s, byId), key = `sea:check2:${last ? 'fin:' : ''}${s.id || s.name}`;
  if (!asked && (!on || (last && !c2().check2last) || sessionStorage.getItem(key))) return;
  if (!S.player || S.player.s !== s || !document.querySelector('#player.open')) return; // la personne est déjà partie
  sessionStorage.setItem(key, '1'); const mine = c2().check2mine || [], vu = (l) => h`<label class="chk"><input type="checkbox"> ${l}</label>`;
  sheet(bloc ? '🧗 Avant de grimper' : last ? '🪢 Dernière voie : on revérifie' : '🪢 Contrôle à deux', h`<p class="small">${bloc ? 'Un coup d’œil au tapis avant de partir.' : last ? 'On est fatigué, on oublie plus facilement : regardez encore une fois.' : 'Avant la première voie : vous regardez chacun le harnais et le nœud de l’autre.'}</p>
    <div class="stack" data-choice-group="check2"><button class="btn pri" data-act="lotCheckDone">J’ai vérifié</button></div>
    <details><summary class="small">Comment vérifier ?</summary><div class="stack tight" data-check-boxes>${(bloc ? CHECK_BLOC : CHECK_GESTES).map(vu)}${mine.map(vu)}</div>
      ${bloc ? h`<p class="tiny muted">Pratique de terrain, non prouvé : à vérifier.</p>` : h`<p class="small">Chacun valide l’autre, si vous voulez :</p><div class="row wrapf"><button type="button" class="btn sm" data-act="lotCheckWho" aria-pressed="false">J’ai vérifié ton nœud</button><button type="button" class="btn sm" data-act="lotCheckWho" aria-pressed="false">Tu as vérifié le mien</button></div>
      <p class="tiny muted">Un rappel : ça ne remplace ni un cours ni l’œil de ton partenaire.</p>
      ${sourcesLine(['DAV (club alpin allemand), 27/08/2026 : le contrôle du partenaire avant de grimper est l’une des mesures de sécurité les plus importantes', 'https://www.alpenverein.de/verband/kletterhallen-unfallstatistik-2025-viele-schwere-unfaelle-waeren-vermeidbar'])}`}</details>
    <button class="btn sm ghost" data-act="lotCheckOff" data-v="${bloc ? 'bloc' : ''}">Ne plus me le proposer</button>`);
}
ACT.lotCheckWho = (el) => { const on = el.getAttribute('aria-pressed') !== 'true'; el.setAttribute('aria-pressed', on); el.classList.toggle('on', on); };
/** Les réglages du contrôle, dans Carnet › Plus : tout est coupé au départ, le reste s'ouvre seulement si le rappel est voulu. */
export function checkTwoSettings() {
  const c = c2(), box = (k, l) => h`<label class="chk"><input type="checkbox" data-change="check2opt" data-k="${k}" ${c[k] ? 'checked' : ''}> ${l}</label>`;
  return h`<div class="stack tight" id="check2-reglages"><label class="chk"><input type="checkbox" data-change="check2" ${check2On() ? 'checked' : ''}> Me rappeler le contrôle à deux avant une voie en corde</label>
    <details class="mini" data-detail="check2-plus"><summary class="small">Plus de rappels</summary><div class="stack tight">${box('check2last', 'Encore une fois avant la dernière voie')}${box('check2bloc', 'Avant une séance de bloc : tapis et zone de chute')}
      <label class="small">Mes gestes à moi, un par ligne<textarea rows="3" maxlength="480" data-change="check2mine" placeholder="Ex. dégaine du bas">${(c.check2mine || []).join('\n')}</textarea></label></div></details></div>`;
}
CHG.check2opt = (el) => { const k = el.dataset.k; if (!['check2last', 'check2bloc'].includes(k)) return; putItem('config', 'sports', { ...c2(), [k]: !!el.checked }); toast(el.checked ? 'Rappel ajouté.' : 'Rappel retiré.'); };
CHG.check2mine = (el) => { putItem('config', 'sports', { ...c2(), check2mine: String(el.value).split('\n').map((x) => x.trim().slice(0, 80)).filter(Boolean).slice(0, 6) }); toast('Tes gestes sont gardés.'); };
ACT.lotCheckDone = () => closeSheet();
ACT.lotCheckOff = (el) => { putItem('config', 'sports', { ...c2(), [el?.dataset?.v === 'bloc' ? 'check2bloc' : 'check2on']: false }); closeSheet(); toast('C’est retiré. Tu peux le remettre dans Profil › Carnet › Plus.', 5000); };
CHG.check2 = (el) => { putItem('config', 'sports', { ...(item('config', 'sports') || {}), check2on: !!el.checked }); toast(el.checked ? 'Le rappel apparaîtra avant une voie en corde.' : 'Rappel retiré.'); };
export const check2On = () => item('config', 'sports')?.check2on === true;
