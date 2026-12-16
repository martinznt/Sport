// checksession.js — « 🔎 Vérifier ma séance » (S4 de REPRISE.md) : contrôles SANS IA d'une séance, chacun avec sa source.
// Principe (docs/PLAN_NIVEAU_SEANCE.md) : on ne juge que ce qui est connu. Un exercice hors bibliothèque n'est jamais
// deviné : il est listé comme « non reconnu ». Chaque contrôle donne un niveau : 'ok' (conforme), 'warn' (à regarder),
// 'info' (repère). Aucun contrôle n'interdit rien : la personne reste libre. Sources détaillées :
// docs/passation/GRANDE_ANALYSE_2026-12-11.md (§3 et §4). Sans DOM, testé (tests/checksession.test.mjs).
import { LIB_BY_ID } from './library.js';

export const CHECK_SOURCES = {
  ramp: { label: 'Échauffement RAMP (Jeffreys), standard de l’UKSCA', url: 'https://www.scienceforsport.com/?p=2329', proof: 'pratique d’entraîneurs reconnue, peu d’essais' },
  order: { label: 'Force avant endurance : méta-analyse Eddens 2018 (Sports Med) ; « le plus exigeant d’abord » : entraîneurs d’escalade', url: 'https://pubmed.ncbi.nlm.nih.gov/28917030/', proof: 'méta-analyse (force) + pratique de terrain (escalade)' },
  rest: { label: 'Repos selon le but : ACSM 2009 (position officielle) et manuels NSCA ; la position ACSM 2026 qui la remplace ne fixe pas de durée de repos', url: 'https://pubmed.ncbi.nlm.nih.gov/19204579/', proof: 'position officielle (2009) ; non contredite par celle de 2026' },
  volume: { label: 'Séries par exercice : position ACSM 2026 (2 à 3 séries pour la force ; 10 séries ou plus par semaine pour le muscle) ; dose-réponse Schoenfeld 2017', url: 'https://pubmed.ncbi.nlm.nih.gov/41843416/', proof: 'position officielle (revue de 137 revues) + méta-analyse' },
  spike: { label: 'Une sortie plus longue de plus de 10 % que la plus longue des 30 derniers jours augmente le risque de blessure (Frandsen et coll., Br J Sports Med 2025, 5 205 coureurs)', url: 'https://pubmed.ncbi.nlm.nih.gov/40623829/', proof: 'étude de cohorte ; l’étude compte la distance, le site compare les minutes (adaptation)' },
  cool: { label: 'Retour au calme : pratique courante', url: '', proof: 'pratique de terrain, non prouvé' },
  muscle: { label: 'Répartir le volume d’un muscle sur la semaine (dose-réponse : Schoenfeld 2017)', url: 'https://pubmed.ncbi.nlm.nih.gov/27433992/', proof: 'méta-analyse pour la semaine ; le plafond par séance est une pratique de terrain, non prouvée' },
};
/** Contrôles qu'un toucher peut réparer (views-check.js) : la séance d'origine n'est modifiée qu'après ce toucher. */
export const FIXABLE = { warmup: 'Ajouter un échauffement', order: 'Remettre dans le bon ordre', cool: 'Ajouter un retour au calme' };

const WARM_KINDS = new Set(['raise', 'activate', 'mobilize', 'potentiate']);
const COOL_KINDS = new Set(['cool', 'recovery']);
/** Exigence (1 = le plus exigeant, à faire frais) d'après la fiche de la bibliothèque et le nombre de répétitions. */
const RANK = { power: 1, plyo: 1, speed: 1, potentiate: 1, finger: 2, wallfinger: 2, lock: 2, pull: 2, legs: 2, antagonist: 2, skill: 3, core: 3, endurance: 4, run: 4, swim: 4, mobility: 5, prehab: 5, mobilize: 5, cool: 5, recovery: 5 };
const ENDURANCE_KINDS = new Set(['endurance', 'swim']);
/** Endurance « cardio » : grimpe continue, intervalles, nage, course facile (pas les accélérations). */
const isEndurance = (lib) => !!lib && (ENDURANCE_KINDS.has(lib.kind) || (lib.kind === 'run' && lib.intensity === 'low'));
const RANK_WORD = { 1: 'puissance', 2: 'force', 3: 'technique / gainage', 4: 'endurance', 5: 'mobilité' };

const libOf = (e) => (e?.libId && LIB_BY_ID.get(e.libId)) || null;
const isWarm = (e, lib) => e.block === 'warmup' || WARM_KINDS.has(lib?.kind);
const isCool = (e, lib) => e.block === 'cool' || COOL_KINDS.has(lib?.kind);
function rankOf(e, lib) {
  if (!lib || RANK[lib.kind] == null) return null;
  let r = RANK[lib.kind];
  if (r === 2 && lib.intensity === 'low') r = 3; // exercice de force facile (gainage, contrôle) : pas « exigeant »
  if (r === 2 && e.mode !== 'time' && Number(e.repsMin) >= 15) r = 4; // beaucoup de répétitions : c'est de l'endurance
  return r;
}
const nm = (e) => String(e?.name || 'Exercice').slice(0, 60);

/**
 * Vérifie une séance. ctx (facultatif) : { history: [{ startedAt, durationSeconds, data:{activity} }], now }.
 * Retourne { items: [{ id, level, title, text, source }], unknown: [noms non reconnus], known, total }.
 */
export function checkSession(session = {}, ctx = {}) {
  const exs = (Array.isArray(session.exercises) ? session.exercises : []).filter((e) => e && typeof e === 'object');
  const items = [], add = (id, level, title, text, source) => items.push({ id, level, title, text, source });
  const rows = exs.map((e) => ({ e, lib: libOf(e) }));
  const unknown = rows.filter((r) => !r.lib).map((r) => nm(r.e));
  const main = rows.filter((r) => !isWarm(r.e, r.lib) && !isCool(r.e, r.lib));
  if (!exs.length) return { items: [{ id: 'empty', level: 'info', title: 'Séance vide', text: 'Ajoute des exercices pour qu’elle puisse être vérifiée.', source: '' }], unknown, known: 0, total: 0 };

  // 1. Échauffement
  const ranks = main.map((r) => rankOf(r.e, r.lib) || 9), hard = ranks.includes(1) || ranks.filter((x) => x === 2).length >= 2;
  if (rows.some((r) => isWarm(r.e, r.lib))) add('warmup', 'ok', 'Échauffement présent', 'La séance commence par se mettre en route.', 'ramp');
  else add('warmup', hard ? 'warn' : 'info', 'Pas d’échauffement', hard ? 'La séance contient de la force ou de la puissance : 5 à 10 min de mise en route (monter en température, activer, mobiliser, puis quelques essais progressifs) sont conseillées.' : 'Quelques minutes de mise en route restent conseillées.', 'ramp');

  // 2. Ordre : le plus exigeant d'abord
  let bad = null;
  for (let i = 0; i < main.length && !bad; i++) for (let j = i + 1; j < main.length; j++) {
    // Seule l'endurance « cardio » (course, grimpe continue, 4×4…) fatigue assez pour gêner la force qui suit (Eddens 2018) ;
    // un exercice d'isolation à 15 répétitions ou de la mobilité avant n'est pas signalé (vérifié sur les 513 séances du catalogue).
    const a = isEndurance(main[i].lib) ? 4 : null, b = rankOf(main[j].e, main[j].lib);
    if (a != null && b != null && b <= 2) { bad = [main[i], main[j], a, b]; break; }
  }
  // But du jour = l'endurance (plus d'exercices d'endurance que de force) : enchaîner fatigué peut être voulu → simple repère.
  const endGoal = main.filter((r) => isEndurance(r.lib)).length >= main.filter((r) => (rankOf(r.e, r.lib) || 9) <= 2).length;
  if (bad) add('order', endGoal ? 'info' : 'warn', 'Ordre à revoir', `« ${nm(bad[1].e)} » (${RANK_WORD[bad[3]]}) vient après « ${nm(bad[0].e)} » (${RANK_WORD[bad[2]]}). Fais plutôt le travail le plus exigeant quand tu es frais, l’endurance ensuite (sauf si l’endurance est ton but du jour).`, 'order');
  else if (main.filter((r) => rankOf(r.e, r.lib) != null).length >= 2) add('order', 'ok', 'Ordre cohérent', 'Le travail le plus exigeant passe avant l’endurance.', 'order');

  // 3. Repos selon le nombre de répétitions (exercices à répétitions dont le repos est noté)
  // Le nombre de répétitions ne dit pas la charge : moins de 60 s pour 1 à 6 répétitions est trop court dans tous les cas
  // (à regarder) ; 60 à 119 s n'est trop court que si la charge est proche du maximum (simple repère).
  const low = (r) => r.e.mode !== 'time' && Number(r.e.repsMax) > 0 && Number(r.e.repsMax) <= 6 && Number(r.e.rest) > 0 && (rankOf(r.e, r.lib) || 9) <= 2;
  const shortRest = main.filter((r) => low(r) && Number(r.e.rest) < 60), midRest = main.filter((r) => low(r) && Number(r.e.rest) >= 60 && Number(r.e.rest) < 120);
  if (shortRest.length) add('rest', 'warn', 'Repos très court pour de la force', `${shortRest.slice(0, 3).map((r) => `« ${nm(r.e)} » (${r.e.repsMax} rép., ${r.e.rest} s)`).join(', ')} : pour 1 à 6 répétitions difficiles, 2 à 5 min de repos sont conseillées ; moins d’une minute ne laisse pas récupérer.`, 'rest');
  else if (midRest.length) add('rest', 'info', 'Repos à allonger si c’est lourd', `${midRest.slice(0, 3).map((r) => `« ${nm(r.e)} » (${r.e.repsMax} rép., ${r.e.rest} s)`).join(', ')} : si la charge est proche de ton maximum, prends 2 à 5 min ; si c’est léger ou explosif, ce repos convient.`, 'rest');
  const longRest = main.filter((r) => r.e.mode !== 'time' && Number(r.e.repsMin) >= 15 && Number(r.e.rest) > 120);
  if (longRest.length) add('rest-endurance', 'info', 'Repos long pour de l’endurance', `${longRest.slice(0, 3).map((r) => `« ${nm(r.e)} »`).join(', ')} : pour l’endurance musculaire (15 répétitions et plus), le repos conseillé est court (moins de 90 s).`, 'rest');
  if (!shortRest.length && !midRest.length && !longRest.length && main.some((r) => r.e.mode !== 'time' && Number(r.e.rest) > 0 && r.lib)) add('rest', 'ok', 'Repos cohérents', 'Les repos correspondent aux répétitions prévues.', 'rest');

  // 4. Séries par exercice
  // Des intervalles (course, nage, cardio, ou effort court avec 15 s de repos ou moins, comme le Tabata) ne sont pas des
  // séries de musculation : la règle ACSM ne les concerne pas (C-40 de docs/verification/CONSTATS.md).
  const intervals = (r) => ['run', 'swim', 'endurance'].includes(r.lib?.kind) || (Number(r.e.rest) > 0 && Number(r.e.rest) <= 15);
  const many = main.filter((r) => Number(r.e.sets) >= 8 && !intervals(r));
  if (many.length) add('sets', 'info', 'Beaucoup de séries sur un exercice', `${many.slice(0, 3).map((r) => `« ${nm(r.e)} » (${r.e.sets} séries)`).join(', ')} : au-delà de 6 séries, l’effet supplémentaire est faible ; répartir sur plusieurs exercices ou séances est souvent plus efficace.`, 'volume');

  // 5. Retour au calme
  if (!rows.some((r) => isCool(r.e, r.lib)) && main.length) add('cool', 'info', 'Pas de retour au calme', 'Quelques minutes au calme pour finir : habitude courante (non prouvée pour éviter les courbatures).', 'cool');

  // 5 bis. Même muscle très sollicité dans une seule séance (fiches qui indiquent leurs muscles ; muscle principal = le 1er).
  const perMuscle = {};
  for (const r of main) { const m = r.lib?.muscles?.[0]; if (m && (rankOf(r.e, r.lib) || 9) <= 3) perMuscle[m] = (perMuscle[m] || 0) + (Number(r.e.sets) || 1); }
  const heavy = Object.entries(perMuscle).filter(([, n]) => n > 12).sort((a, b) => b[1] - a[1]);
  if (heavy.length) add('muscle', 'info', 'Même muscle très sollicité', `${heavy.slice(0, 2).map(([m, n]) => `${m} : ${n} séries`).join(' ; ')} dans cette séance. Au-delà d’une douzaine de séries, l’effet en plus est faible et la fatigue grimpe : répartis plutôt sur deux séances dans la semaine.`, 'muscle');

  // 6. Course : séance bien plus longue que la plus longue des 30 derniers jours (repère par la durée)
  // Séance de course seulement (un footing d'échauffement dans une séance d'escalade ne compte pas).
  const running = session.activity === 'running' || (main.length > 0 && main.every((r) => r.lib?.kind === 'run'));
  const planned = Number(session.durationMin) || 0;
  if (running && planned > 0) {
    const now = ctx.now || Date.now(), month = (ctx.history || []).filter((x) => x?.data?.activity === 'running' && now - (x.startedAt || 0) <= 30 * 864e5 && x.startedAt <= now);
    const longest = Math.max(0, ...month.map((x) => Math.round((Number(x.durationSeconds) || 0) / 60)));
    if (longest > 0 && planned > longest * 1.1) add('spike', 'warn', 'Plus long que d’habitude', `Prévue : ${planned} min ; ta plus longue course des 30 derniers jours : ${longest} min. Une seule sortie bien plus longue que d’habitude augmente le risque de blessure : monte plutôt par petites étapes. (Repère calculé sur la durée, l’étude parlait de distance.)`, 'spike');
    else if (longest > 0) add('spike', 'ok', 'Durée dans tes habitudes', `Prévue : ${planned} min ; ta plus longue des 30 derniers jours : ${longest} min.`, 'spike');
  }

  if (unknown.length) add('unknown', 'info', 'Exercices non reconnus', `${unknown.length} exercice${unknown.length > 1 ? 's' : ''} hors bibliothèque (${unknown.slice(0, 3).join(', ')}${unknown.length > 3 ? '…' : ''}) : l’app ne devine pas leur type, ils ne sont pas pris en compte dans l’ordre et les repos.`, '');
  const order = { warn: 0, info: 1, ok: 2 };
  items.sort((a, b) => order[a.level] - order[b.level]);
  return { items, unknown, known: rows.length - unknown.length, total: rows.length };
}

/** Réparation « Remettre dans le bon ordre » : l'endurance « cardio » passe après le reste de la partie principale ;
 *  échauffement et retour au calme gardent leur place ; l'ordre entre exercices de même type ne change pas. */
export function repairOrder(session = {}) {
  const exs = [...(session.exercises || [])], slots = [], main = [];
  exs.forEach((e, i) => { const lib = libOf(e); if (!isWarm(e, lib) && !isCool(e, lib)) { slots.push(i); main.push({ e, end: isEndurance(lib) }); } });
  const sorted = [...main.filter((x) => !x.end), ...main.filter((x) => x.end)];
  slots.forEach((i, k) => { exs[i] = sorted[k].e; });
  return { ...session, exercises: exs };
}
/** Ajoute un bloc (échauffement au début, retour au calme à la fin) sans toucher aux exercices existants. */
export function repairAdd(session = {}, block, list = []) {
  const exs = session.exercises || [], add = list.map((e) => ({ ...e, block }));
  return { ...session, exercises: block === 'warmup' ? [...add, ...exs] : [...exs, ...add] };
}
