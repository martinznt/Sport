// views-lot2.js — idées Sport S14 à S22 (25/12/2026). Règle de Martin : simple d'abord, le détail seulement si on le demande,
// rien à remplir d'avance. Chaque idée est un bouton qui ouvre une feuille ; rien n'est affiché de force.
import { h, toast, openSheet, closeSheet } from './ui.js';
import { S, ACT, SUBMIT, CHG, api, render, putItem, item, itemsOf, delItem, ctx, saveEvent } from './state.js';
import { ropeSession, CHECK_GESTES, gymCompare, gymSentence, gymOverall, SIDES, sideGap, gapHistory, testValue, fingerPct, pctSeries, drawTwists, weekKey, CROWD, slotOf, calmSlot, calmText, GEAR_KINDS, gearAge, IFTHEN_READY, planKept, rainSwap, MIN_SENDS } from './lot2.js';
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
    <div class="grid2" data-choice-group="reperes"><button class="btn" data-act="lotGyms">Mes salles</button><button class="btn" data-act="lotSides">Gauche et droite</button><button class="btn" data-act="lotPct">Mes doigts en %</button><button class="btn" data-act="lotTwist">🎲 Une contrainte</button><button class="btn" data-act="lotCrowd">Monde dans ma salle</button></div></section>`;
}

/* ───── S14 : ma cotation, salle par salle ───── */
ACT.lotGyms = () => {
  const cmp = gymCompare(itemsOf('ascent').map((x) => x.data || x));
  const body = !cmp.enough ? h`<p class="small">Pas encore de comparaison : il faut au moins ${MIN_SENDS} réussites dans chacune de deux salles (tes propres chiffres, rien n’est converti).</p>
      ${cmp.places.length ? h`<div class="setmenu">${cmp.places.map((p) => h`<div class="setrow"><span class="grow"><b>${p.place}</b><small>${Math.min(p.sends, MIN_SENDS)} sur ${MIN_SENDS} réussites</small></span></div>`)}</div>` : h`<p class="tiny muted">Note le nom de la salle quand tu enregistres un bloc ou une voie.</p>`}`
    : h`<div class="grid2">${cmp.ready.map((p) => h`<div class="stack"><b>${p.place}</b>${p.rows.map((r) => bar(r.grade, r.pct, `${r.done} sur ${r.total}`))}</div>`)}</div>
      ${gymSentence(cmp, cmp.ready[0].place) ? h`<p class="note small">${gymSentence(cmp, cmp.ready[0].place)}</p>` : ''}
      <details><summary class="small">Mon niveau, toutes salles ensemble</summary>${gymOverall(cmp).map((x) => bar(x.place, x.pct, `${x.pct} % de réussite`))}<p class="tiny muted">Un repère, pas une conversion de cotation.</p></details>`;
  sheet('🧗 Ma cotation, salle par salle', h`${body}${sourcesLine(['Training for Climbing (blog), 29/10/2026 : les cotations varient de 2 à 4 niveaux d’une salle à l’autre (article de blog, à lire avec prudence)', 'https://trainingforclimbing.com/climbing-gym-grade-variance-and-training-system/'])}`);
};

/* ───── S15 gauche et droite, S22 doigts en % du poids : même feuille de saisie ───── */
const tests = () => itemsOf('fingertest').map((x) => ({ ...(x.data || x), id: x.id }));
const bodyKg = () => item('config', 'body')?.weight || 0;
let sideChoice = '2';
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
function sheetSides() {
  const gap = sideGap(tests()), hist = gapHistory(tests()), name = (k) => SIDES.find(([x]) => x === k)?.[1].toLowerCase();
  sheet('✋ Gauche et droite', h`${gap ? h`<div class="stack">${bar('Droite', 100 * gap.d / Math.max(gap.d, gap.g), kg(gap.d))}${bar('Gauche', 100 * gap.g / Math.max(gap.d, gap.g), kg(gap.g))}
      <p class="note small">Écart : ${gap.pct} %${gap.weaker ? ` — la ${name(gap.weaker)} est plus faible.` : '.'}</p>
      ${gap.pct >= 10 ? h`<p class="tiny muted">Repère : une série de plus du côté le plus faible. Jamais un avis médical.</p>` : ''}
      ${hist.length > 1 ? h`<details><summary class="small">Mon écart dans le temps</summary>${curve(hist.map((x) => x + ' %'))}</details>` : ''}</div>`
    : h`<p class="small">Fais un test de chaque main pour voir l’écart.</p>`}
    <details ${gap ? '' : 'open'}><summary class="small">Ajouter un test</summary>${entryForm()}</details>
    ${sourcesLine(['Assmann et al., 2020 (IJERPH) : l’écart entre mains est plus petit chez les grimpeurs ; l’étude ne dit pas que l’écart cause des blessures', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7796164/'])}`);
}
ACT.lotSides = () => sheetSides();
ACT.lotPct = () => {
  const ser = pctSeries(tests(), []), last = ser[ser.length - 1];
  sheet('📈 Mes doigts en % de mon poids', h`${last ? h`<div class="stack"><div style="font-size:2rem"><b>${last.pct} %</b></div><p class="small">de ton poids, avec ${kg(last.weight)} ce jour-là.</p>${ser.length > 1 ? h`<details><summary class="small">La courbe</summary>${curve(ser.map((x) => x.pct + ' %'))}</details>` : ''}</div>`
    : h`<p class="small">${bodyKg() ? 'Ajoute une force maximale de tes doigts pour voir le pourcentage.' : 'Il faut ton poids (dans Profil › Mon corps et mes préférences), puis une force maximale ci-dessous.'}</p>`}
    <details><summary class="small">Ajouter ma force</summary>${entryForm()}</details>
    <details><summary class="small">Une séance de 10 minutes à faible charge ?</summary><p class="small">Chauffe-toi 5 minutes, puis suspends-toi à faible charge, par petites séries, pour 10 minutes en tout. Note comment tu te sens. Adultes entraînés et échauffés seulement ; arrête dès qu’il y a une douleur.</p></details>
    ${sourcesLine(['Gilmore et al., 2024 (Sports Medicine – Open) : 526 grimpeurs ; étude non randomisée, auto-déclarée', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11576708/'])}`);
};

/* ───── S16 : une contrainte tirée au sort ───── */
let twDraw = null;
const ownTwists = () => itemsOf('twist').map((x) => x.data || x).filter((x) => x.own).map((x) => x.text);
function sheetTwist() {
  const week = item('config', 'sports')?.twistWeek || '', wk = week.startsWith(weekKey() + '|') ? week.split('|')[1] : '';
  twDraw = twDraw || drawTwists(ownTwists(), 3);
  const recent = itemsOf('twist').map((x) => ({ ...(x.data || x), id: x.id })).filter((x) => !x.own).sort((a, b) => b.date - a.date).slice(0, 4);
  sheet('🎲 Une contrainte', h`<div class="stack" data-choice-group="tirage">${twDraw.map((t) => h`<button class="btn" data-act="lotTwistPick" data-t="${t}">${t}</button>`)}<button class="btn sm" data-act="lotTwistAgain">Trois autres</button></div>
    ${wk ? h`<p class="small">Défi de la semaine : <b>${wk}</b></p>` : ''}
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
function sheetCrowd() {
  const place = gyms()[0]?.name || 'Ma salle', touches = itemsOf('crowd').map((x) => x.data || x), c = calmSlot(touches, place);
  sheet('👥 Monde dans ma salle', h`<p class="small">Aujourd’hui, dans <b>${place}</b> :</p><div class="grid2" data-choice-group="monde">${CROWD.map(([k, n]) => h`<button class="btn" data-act="lotCrowdSet" data-v="${k}" data-p="${place}">${n}</button>`)}</div>
    ${c ? h`<p class="note small">${calmText(c)}</p>` : h`<p class="tiny muted">${touches.filter((x) => x.place === place).length} touche(s) sur 5 : après 5, l’app te dit quand ta salle est la plus calme. Tout vient de tes touches, rien d’extérieur.</p>`}`);
}
ACT.lotCrowd = () => sheetCrowd();
ACT.lotCrowdSet = (el) => { const d = today(), now = d.getTime(); putItem('crowd', 'cr-' + now.toString(36), { place: el.dataset.p, dow: d.getDay(), slot: slotOf(d.getHours()), level: el.dataset.v, date: now }); toast('Noté.'); sheetCrowd(); };

/* ───── S20 : le matériel qui vieillit (page « Mes lieux et matériel ») ───── */
export function gearCard() { return h`<section class="card stack" id="gear"><h3 style="margin:0">🧵 Mon matériel</h3><button class="btn" data-act="lotGear">Voir mon matériel</button></section>`; }
const gearList = () => itemsOf('gear').map((x) => ({ ...(x.data || x), id: x.id })).filter((g) => !g.retired);
function sheetGear() {
  const list = gearList();
  sheet('🧵 Mon matériel', h`${list.length ? h`<div class="setmenu">${list.map((g) => { const a = gearAge(g); return h`<div class="setrow"><span class="grow"><b>${g.name}</b><small>${a.months != null ? a.months + ' mois' : 'date d’achat inconnue'}${g.uses ? ' · ' + g.uses + ' sorties' : ''}${g.falls ? ' · ' + g.falls + ' grosse(s) chute(s)' : ''}${a.toCheck ? ' · à contrôler' : ''}</small></span><button class="btn sm ${a.toCheck ? 'pri' : ''}" data-act="lotGearCheck" data-id="${g.id}">Contrôlé</button></div>`; })}</div>` : h`<p class="small">Rien pour l’instant. Ajoute ta corde, ton baudrier ou tes chaussons.</p>`}
    <p class="tiny muted">L’app rappelle de contrôler, mais ne fixe jamais de date limite : c’est la notice du fabricant qui fait foi. Pratique de terrain, non prouvé.</p>
    <details ${list.length ? '' : 'open'}><summary class="small">Ajouter un objet</summary><form class="stack" data-submit="lotGearAdd"><select name="k">${GEAR_KINDS.map(([k, n]) => h`<option value="${k}">${n}</option>`)}</select><input name="n" maxlength="60" placeholder="Nom (ex. corde 60 m)"><label>Date d’achat (facultatif)<input type="date" name="d"></label><button class="btn pri">Ajouter</button></form></details>
    ${list.some((g) => g.kind === 'corde') ? h`<details><summary class="small">Noter une grosse chute sur la corde</summary><button class="btn" data-act="lotGearFall">C’est arrivé</button></details>` : ''}`);
}
ACT.lotGear = () => sheetGear();
SUBMIT.lotGearAdd = (f) => { const v = new FormData(f), name = String(v.get('n') || '').trim(); if (!name) return toast('Donne un nom.'); const now = Date.now(); putItem('gear', 'gr-' + now.toString(36), { kind: v.get('k'), name, bought: v.get('d') || '', uses: 0, checked: 0, falls: 0, retired: false }); sheetGear(); };
ACT.lotGearCheck = (el) => { const g = item('gear', el.dataset.id); if (g) putItem('gear', el.dataset.id, { ...g, checked: Date.now() }); sheetGear(); };
ACT.lotGearFall = () => { for (const g of gearList().filter((x) => x.kind === 'corde')) putItem('gear', g.id, { ...item('gear', g.id), falls: (g.falls || 0) + 1 }); sheetGear(); toast('Noté. Relis la notice du fabricant avant de la réutiliser.', 5000); };

/* ───── S19 : un plan « si… alors… » (page Calendrier) ───── */
const plans = () => itemsOf('ifthen').map((x) => ({ ...(x.data || x), id: x.id })).sort((a, b) => b.date - a.date);
export function ifThenCard() {
  const ask = plans().find((p) => !p.outcome && Date.now() - p.date > 20 * 3600000);
  return h`<section class="card stack" id="ifthen" data-choice-group="si-alors"><h3 style="margin:0">🪜 Si… alors…</h3>
    ${ask ? h`<p class="small">« ${ask.si}, ${ask.alors} » : ça a marché ?</p><div class="row wrapf" data-choice-group="bilan-plan">${[['oui', 'Oui'], ['moitie', 'À moitié'], ['non', 'Non']].map(([k, n]) => h`<button class="btn sm" data-act="lotPlanRes" data-id="${ask.id}" data-v="${k}">${n}</button>`)}</div>` : ''}
    <button class="btn" data-act="lotPlans">Mes plans</button></section>`;
}
function sheetPlans() {
  const list = plans(), kept = planKept(list);
  sheet('🪜 Un plan « si… alors… »', h`<p class="small">Choisis un plan tout fait, ou écris le tien. L’app te demandera le lendemain si ça a marché.</p>
    <div class="stack" data-choice-group="plans">${IFTHEN_READY.map(([si, alors]) => h`<button class="btn" data-act="lotPlanAdd" data-si="${si}" data-alors="${alors}">${si}, ${alors}</button>`)}</div>
    <details><summary class="small">Écrire le mien</summary><form class="stack" data-submit="lotPlanOwn"><input name="si" maxlength="100" placeholder="Si… (ex. je finis tard le mardi)"><input name="alors" maxlength="120" placeholder="alors… (ex. je fais 20 min de doigts)"><button class="btn pri">Ajouter</button></form></details>
    ${kept ? h`<p class="small">Bilan : ${kept.yes} fois oui, ${kept.half} à moitié, ${kept.no} non.</p>` : ''}
    ${sourcesLine(['da Silva et al., 2018 (PLoS ONE) : 13 essais ; effet global non significatif, mais significatif quand le plan est rappelé', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6235272/'])}`);
}
ACT.lotPlans = () => sheetPlans();
ACT.lotPlanAdd = (el) => { const now = Date.now(); putItem('ifthen', 'if-' + now.toString(36), { si: el.dataset.si, alors: el.dataset.alors, date: now, outcome: '', asked: false }); closeSheet(); render(); toast('Plan ajouté. Je te redemande demain.'); };
SUBMIT.lotPlanOwn = (f) => { const v = new FormData(f), si = String(v.get('si') || '').trim(), alors = String(v.get('alors') || '').trim(); if (!si || !alors) return toast('Écris les deux phrases.'); const now = Date.now(); putItem('ifthen', 'if-' + now.toString(36), { si, alors, date: now, outcome: '', asked: false }); closeSheet(); render(); toast('Plan ajouté.'); };
ACT.lotPlanRes = (el) => { const p = item('ifthen', el.dataset.id); if (p) putItem('ifthen', el.dataset.id, { ...p, outcome: el.dataset.v, asked: true }); render(); toast('Merci, noté.'); };

/* ───── S17 : quand il pleut, la sortie se transforme (dans la feuille « Conditions en falaise ») ───── */
export function rainBlock(env, conditions) {
  const evs = (S.events || []).filter((e) => e.meta?.envId === env.id && !e.completed), out = [];
  for (const e of evs) { const sw = rainSwap(conditions, e.date); if (sw) out.push({ e, sw }); }
  return out.length ? h`${out.map(({ e, sw }) => h`<div class="note small stack"><span>Pluie ou rocher humide prévu le ${e.date} (${sw.why}). On change ?</span><div class="row wrapf" data-choice-group="pluie">${sw.dry ? h`<button class="btn sm pri" data-act="lotRainMove" data-id="${e.id}" data-day="${sw.dry.day}">Passer au ${sw.dry.day}</button>` : ''}<button class="btn sm" data-act="lotRainGym">Une séance de salle</button><button class="btn sm" data-act="closeSheet">Je garde</button></div></div>`)}` : '';
}
ACT.lotRainMove = (el) => { const e = S.events.find((x) => x.id === el.dataset.id); if (e) { saveEvent({ ...e, date: el.dataset.day }); toast('Sortie déplacée.'); } closeSheet(); render(); };
ACT.lotRainGym = () => { closeSheet(); ACT.genOpen?.(); };

/* ───── S21 : un coach qui lit mon carnet (lien secret en lecture seule, ce que je coche, ses notes) ───── */
export function coachCard() { return h`<section class="card stack" id="coach"><h3 style="margin:0">🤝 Mon coach</h3><p class="tiny muted">Un lien secret en lecture seule : tu choisis ce qui est visible, tu l’arrêtes quand tu veux.</p><button class="btn" data-act="lotCoach">Partager mon carnet</button></section>`; }
const COACH = [['seances', 'Séances', true], ['blocs', 'Blocs et voies', true], ['tests', 'Tests', false], ['poids', 'Poids', false], ['douleurs', 'Douleurs', false]];
let coachUrl = '';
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
    ${sourcesLine(['KAYA, 29/07/2026 : un « carnet intelligent » partageable avec un coach (annonce de l’entreprise)', 'https://blog.kayaclimb.com/introducing-the-kaya-smart-logbook-climb-smarter-and-train-better/'])}`);
}
ACT.lotCoach = () => { coachUrl = ''; return sheetCoach(); };
SUBMIT.lotCoachMake = async (f) => { const v = new FormData(f); const r = await api('POST', '/api/coach', { scope: v.getAll('s'), canWrite: v.get('w') === 'on' }); coachUrl = r.url; await sheetCoach(); };
ACT.lotCoachStop = async () => { await api('DELETE', '/api/coach'); coachUrl = ''; toast('Partage arrêté.'); await sheetCoach(); };
ACT.lotCoachCopy = async () => { try { await navigator.clipboard.writeText(coachUrl); toast('Lien copié.'); } catch { toast('Sélectionne le lien et copie-le.'); } };

/* ───── S13 : contrôle à deux avant une voie en corde (rappel, jamais un cours ni l’œil de l’assureur) ───── */
export function checkTwoMaybe(s, { asked = false } = {}) {
  if (!asked && (!check2On() || !ropeSession(s, byId) || sessionStorage.getItem('sea:check2:' + (s.id || s.name)))) return;
  if (!S.player || S.player.s !== s || !document.querySelector('#player.open')) return; // la personne est déjà partie
  sessionStorage.setItem('sea:check2:' + (s.id || s.name), '1');
  sheet('🪢 Contrôle à deux', h`<p class="small">Avant la première voie : vous regardez chacun le harnais et le nœud de l’autre.</p>
    <div class="stack" data-choice-group="check2"><button class="btn pri" data-act="lotCheckDone">J’ai vérifié</button></div>
    <details><summary class="small">Comment vérifier ?</summary><ul class="small">${CHECK_GESTES.map((g) => h`<li>${g}</li>`)}</ul><p class="tiny muted">Un rappel : ça ne remplace ni un cours ni l’œil de ton partenaire.</p>
      ${sourcesLine(['DAV (club alpin allemand), 27/08/2026 : le contrôle du partenaire avant de grimper est l’une des mesures de sécurité les plus importantes', 'https://www.alpenverein.de/verband/kletterhallen-unfallstatistik-2025-viele-schwere-unfaelle-waeren-vermeidbar'])}</details>
    <button class="btn sm ghost" data-act="lotCheckOff">Ne plus me le proposer</button>`);
}
ACT.lotCheckDone = () => closeSheet();
ACT.lotCheckOff = () => { putItem('config', 'sports', { ...(item('config', 'sports') || {}), check2on: false }); closeSheet(); toast('C’est retiré. Tu peux le remettre dans Profil › Carnet › Plus.', 5000); };
CHG.check2 = (el) => { putItem('config', 'sports', { ...(item('config', 'sports') || {}), check2on: !!el.checked }); toast(el.checked ? 'Le rappel apparaîtra avant une voie en corde.' : 'Rappel retiré.'); };
export const check2On = () => item('config', 'sports')?.check2on === true;
