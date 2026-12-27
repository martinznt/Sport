// views-sujets.js — Profil et progrès en cinq sujets (27/12, maquette choisie par Martin) : une carte = un chiffre et une
// petite courbe ; toucher la carte ouvre le sujet, avec tout dedans (deux niveaux au plus). Rien n'est supprimé : les
// anciennes adresses mènent toujours à leur page. Les contenus viennent des pages existantes (données par `parts`).
import { h, raw, menuList, bars, lineChart, seg, relDate } from './ui.js';
import { S, ACT, ctx, go, item } from './state.js';
import { activeGoals, goalProgress, goalLabel, regularity, bestPerf, perfText, entryActivity, loadAnalysis } from './brain.js';
import { assessment } from './assess.js';
import { fmtQty, qtyOut, twoUnits } from './units.js';
import { storyRows } from './views-story.js';

const WEEK = 7 * 86400000;
/** Petite courbe sans axes : la tendance d'un coup d'œil (le détail est dans le sujet). Moins de deux points : rien. */
export function spark(values) {
  const v = values.filter(Number.isFinite); if (v.length < 2) return '';
  const min = Math.min(...v), span = Math.max(...v) - min;
  return raw(`<svg class="spark" viewBox="0 0 120 30" aria-hidden="true">${`<polyline points="${v.map((x, i) => `${((i / (v.length - 1)) * 116 + 2).toFixed(1)},${(span ? 27 - ((x - min) / span) * 24 : 15).toFixed(1)}`).join(' ')}"/>`}</svg>`);
}
/** Le poids en gros, son autre unité en petit (sauf si la personne ne veut qu'une unité). */
const kilo = (v) => { const [a, b] = twoUnits(fmtQty(v, 'kg', S.settings)).split(' ('); return h`<span data-one-unit>${a}${b && S.settings.twoUnits !== false ? h` <small class="autre">(${b}</small>` : ''}</span>`; };
const plural = (n, w) => `${n} ${w}${n > 1 ? 's' : ''}`;
/** Semaines : nombre de séances sur les six dernières (la plus ancienne d'abord). */
export function sixWeeks(history, now) { const w = Array(6).fill(0); for (const x of history) { const k = Math.floor((now - x.startedAt) / WEEK); if (k >= 0 && k < 6) w[5 - k]++; } return w; }
const weights = (c) => c.perfs.filter((p) => p.metricId === 'body_weight' && Number.isFinite(p.value) && !p.unknown).sort((a, b) => a.date - b.date);
function weightSince(w) {
  if (w.length < 2) return '';
  const last = w.at(-1), old = w.filter((p) => last.date - p.date <= 6 * WEEK && p !== last)[0] || w.at(-2);
  const d = Math.round((last.value - old.value) * 10) / 10, wk = Math.max(1, Math.round((last.date - old.date) / WEEK));
  return `${d > 0 ? '+' : d < 0 ? '−' : ''}${fmtQty(Math.abs(d), 'kg', S.settings)} en ${wk} sem.`;
}
/** Le repère le plus parlant : cotation maximale pour qui grimpe, sinon le sport le plus pratiqué. */
function sportHeadline(c) {
  for (const [id, word] of [['max_bloc', 'en bloc, au maximum'], ['max_voie', 'en voie, au maximum']]) { const p = bestPerf(id, c); if (p && c.activities && Object.keys(c.activities).some((a) => a.startsWith('climbing'))) return [p.grade?.label || perfText(p, c), word, (c.perfs || []).filter((x) => x.metricId === id && !x.unknown && Number.isFinite(x.value)).sort((a, b) => a.date - b.date).map((x) => x.value)]; }
  const acts = Object.values(c.activities); if (!acts.length) return ['', 'Choisis tes sports', []];
  return [String(acts.length), acts.length > 1 ? 'sports suivis' : `sport suivi : ${acts[0].label}`, []];
}
export function subjectCards() {
  const c = ctx(), gs = activeGoals(c), first = gs[0], pr = first ? goalProgress(first, c) : null, perWeek = Number(item('config', 'main')?.perWeek) || 0;
  const monday = new Date(); monday.setHours(0, 0, 0, 0); monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
  const week = c.history.filter((x) => x.startedAt >= monday.getTime()).length, w = weights(c), six = sixWeeks(c.history, Date.now()), total = six.reduce((a, b) => a + b, 0), bil = assessment(c), sport = sportHeadline(c), body = item('config', 'body') || {};
  const card = (id, ic, title, big, side, curve, small) => h`<button class="sujet" data-act="profSub" data-id="${id}"><span class="row"><span class="sic" aria-hidden="true">${ic}</span><b class="t">${title}</b></span><span class="v"><span>${big ? h`<span class="n">${big}</span> ` : ''}${side ? h`<small style="display:inline">${side}</small>` : ''}</span>${curve}</span><small>${small}</small></button>`;
  return h`<div class="sujets stack">${[
    card('goals', '🎯', 'Mes objectifs', pr?.pct != null ? `${pr.pct} %` : gs.length ? String(gs.length) : '', first ? goalLabel(first) : 'Choisir mon premier objectif', pr?.pct != null ? h`<progress max="100" value="${pr.pct}" aria-hidden="true" style="width:110px"></progress>` : '', perWeek ? `${week} séance${week > 1 ? 's' : ''} sur ${perWeek} cette semaine` : gs.length > 1 ? `${gs.length} objectifs en cours` : 'Ce que je veux réussir, où j’en suis'),
    card('body', '❤️', 'Mon corps', w.length ? kilo(w.at(-1).value) : body.weight ? kilo(Number(body.weight)) : '', weightSince(w), spark(w.slice(-12).map((p) => p.value)), 'Mesures, photos, forme, douleurs, bilan : dedans'),
    card('activities', '🏅', 'Mes sports', sport[0], sport[1], spark(sport[2].slice(-12)), 'Carnet, records, lieux : dedans'),
    card('journal', '📝', 'Journal', String(total), `séance${total > 1 ? 's' : ''} en 6 semaines`, total ? spark(six) : '', 'Régularité, volume, année, partage : dedans'),
    card('analyse', '🔎', 'Ce que l’app sait de moi', '', '', '', `${bil.total ? `${bil.known} repère${bil.known > 1 ? 's' : ''} sur ${bil.total} · ` : ''}habitudes, corrections`),
  ]}</div>`;
}
/* ───────── Rubriques qui s'ouvrent sur place (une à la fois là où le navigateur le permet) ─────────
   Un vrai <details> : la recherche et les liens ouvrent seuls la rubrique qui contient ce qu'on cherche. */
const folds = (page, rows) => h`<div class="stack" data-choice-group="${page}">${rows.map(([id, ic, title, small, view]) => h`<details class="card fold sujet-pli" name="sujet-${page}" data-sujet="${id}"><summary><span class="row"><span class="sic" aria-hidden="true">${ic}</span><span class="grow"><b>${title}</b><small>${small}</small></span></span></summary><div class="stack" data-choice-group="${page}-${id}">${view()}</div></details>`)}</div>`;

/** ❤️ Mon corps : le poids et sa courbe en haut, puis tout le sujet. parts = contenus des anciennes pages. */
export function vCorps(parts) {
  const c = ctx(), w = weights(c), unit = qtyOut(0, 'kg', S.settings).u, st = storyRows();
  return h`<section class="card stack" data-choice-group="poids"><div class="v row between"><span><b style="font-size:1.6rem">${w.length ? kilo(w.at(-1).value) : 'Mon poids'}</b> <span class="small muted">${weightSince(w)}</span></span><button class="btn sm pri" data-act="weighIn">＋ Pesée</button></div>${w.length >= 2 ? lineChart(w.slice(-30).map((p) => ({ v: qtyOut(p.value, 'kg', S.settings).v, t: p.date })), unit) : h`<p class="small muted" style="margin:0">${w.length ? 'Une pesée de plus et la courbe apparaît ici.' : 'Note ton poids de temps en temps : la courbe apparaît ici.'}</p>`}</section>
    ${folds('corps', [
      ['bMeasures', '⚖️', 'Mesures et courbes', 'Âge, taille, poids, pesées, mensurations', parts.bMeasures],
      ['photos', '📷', 'Photos et avant / après', 'Privées : toi seul les vois', () => menuList([st.baOpen, st.photosOpen])],
      ['bForm', '🔋', 'Ma forme', 'Forme du moment, souffle, quotidien, silhouette', parts.bForm],
      ['bPain', '🩹', 'Douleurs à ménager', 'Douleurs en cours, zones à ménager', parts.bPain],
      ['bChange', '🪞', 'Ce que je veux changer', 'Muscles et silhouette visés', parts.bChange],
      ['bilan', '🩺', 'Bilan et tests guidés', `${assessment(c).known} repère(s) sur ${assessment(c).total}`, parts.bilan],
    ])}${parts.effect()}`;
}
/** 🏅 Mes sports : une ligne par sport suivi (chiffres d'abord), puis carnet, records et lieux, puis le choix des sports. */
export function vSports(parts) {
  const c = ctx(), acts = Object.values(c.activities), climber = acts.some((a) => a.id.startsWith('climbing')), now = Date.now();
  const line = (a) => { const list = c.history.filter((x) => entryActivity(x, c) === a.id), six = list.filter((x) => now - x.startedAt < 6 * WEEK).length, max = bestPerf(a.id === 'climbing_route' ? 'max_voie' : a.id === 'climbing_boulder' ? 'max_bloc' : '', c);
    return h`<button class="setrow" data-act="sportPick" data-id="${a.id}"><span class="sic">${a.emoji || '🏅'}</span><span class="grow"><b>${a.label}</b><small>${[max ? `max ${perfText(max, c)}` : '', list.length ? `${plural(six, 'séance')} en 6 semaines · dernière fois ${relDate(list[0].startedAt)}` : 'pas encore de séance notée'].filter(Boolean).join(' · ')}</small></span><span class="chev">›</span></button>`; };
  return h`${acts.length ? h`<div class="setmenu" data-choice-group="sports-suivis">${acts.map(line)}</div>` : h`<p class="small muted">Choisis tes sports ci-dessous : l’app adapte tes séances.</p>`}
    ${menuList([...(climber ? [['profSub', 'climbing', '🧗', 'Carnet d’escalade', 'Blocs, voies, projets, pyramide']] : []), ['profSub', 'perfs', '🏆', 'Records et mesures', 'Mes records, mes tests, noter un résultat'], ['profSub', 'equipment', '📍', 'Mes lieux', 'Salles, falaises, maison et leur matériel']])}
    ${folds('sports', [['choix', '🧩', 'Choisir et régler mes sports', 'Je le fais, pas pour l’instant, jamais ; cotations et styles', parts.choix]])}`;
}
/** 📝 En haut du Journal : la régularité, et ce qui va avec. */
export function journalHead() {
  const c = ctx(), r = regularity(c);
  return h`<section class="card stack"><h3 style="margin:0">Ma régularité</h3>${c.history.length ? h`${bars(r.weeks, ['il y a 12 sem.', 'cette semaine'])}<p class="small" style="margin:0">${r.text}</p>` : h`<p class="small muted" style="margin:0">Ta première séance apparaîtra ici.</p>`}</section>
    ${menuList([['profSub', 'training', '🏋️', 'Volume et progrès', 'Ce qui change, muscles travaillés, badges, saison'], ['profSub', 'annee', '🖼️', 'Mon année en affiche', 'Tes 12 moments, à imprimer ou à offrir'], ['profSub', 'public', '🤝', 'Partager', 'Coach, carnet, encouragements, se retrouver']])}`;
}
/** 🔎 Ce que l'app sait de moi : trois vues au lieu de cinq pages. */
export const SAIT = [['reperes', 'Repères'], ['habitudes', 'Habitudes'], ['corrections', 'Corrections']];
export function vSait(parts, tab) {
  const t = SAIT.some(([k]) => k === tab) ? tab : 'reperes', bil = assessment(ctx());
  return h`<div data-choice-group="sait">${seg('saitTab', t, SAIT)}</div>${t === 'habitudes' ? parts.habitudes() : t === 'corrections' ? parts.corrections() : menuList([
    ['profSub', 'bilan', '🩺', 'Bilan et tests guidés', bil.total ? `${bil.known} repère${bil.known > 1 ? 's' : ''} connu${bil.known > 1 ? 's' : ''} sur ${bil.total}` : 'Mes repères et les tests'],
    ['profSub', 'map', '🗺️', 'Mes capacités', 'Forces et points à travailler, muscles travaillés'], ['profSub', 'analyses', '📊', 'Tendances et diagnostics', 'Peu travaillé, objectifs délaissés, pourquoi je stagne'],
    ['profSub', 'understand', '💡', 'Pourquoi ces conseils', 'D’où viennent les conseils, et ce qui manque'], ['profSub', 'lab', '🧪', 'Mes essais', 'Tester une idée sur quelques semaines']])}${t === 'reperes' ? parts.compte() : ''}`;
}
ACT.saitTab = (el) => go('profile', { habitudes: 'memory', corrections: 'mine' }[el.dataset.id] || 'analyse');
