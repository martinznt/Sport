// units.js — S11 : unités d'affichage. Tout est ENREGISTRÉ en kg, km et secondes (rien ne change dans les données) ;
// seul l'affichage suit le réglage de la personne : kg ou lb, km ou miles, allure en min/km (min/mile) ou vitesse en km/h (mph).
// Sans DOM, testé (tests/units.test.mjs).
export const LB_PER_KG = 2.20462262, KM_PER_MILE = 1.609344;
const r1 = (n) => Math.round(n * 10) / 10;
const fr = (n) => String(r1(n)).replace('.', ',');
/** Réglages : { units: 'metric' | 'imperial', pace: 'pace' | 'speed' } (valeurs inconnues → métrique, allure). */
export const unitsOf = (st = {}) => ({ imperial: st.units === 'imperial', speed: st.pace === 'speed' });
/** Charge en kg → nombre affiché et unité. */
export function loadOut(kg, st) { const n = Number(kg) || 0; return unitsOf(st).imperial ? { v: r1(n * LB_PER_KG), u: 'lb' } : { v: r1(n), u: 'kg' }; }
export const fmtLoad = (kg, st) => { const o = loadOut(kg, st); return `${fr(o.v)} ${o.u}`; };
/** Mesure quelconque (16/12/2026, constat C-04) : kg et km suivent le réglage « Livres et miles » ; les autres
 * unités (s, cm, %, rép.…) restent telles quelles. Virgule décimale française partout. */
export function qtyOut(v, unit, st) {
  const n = Number(v);
  if (!Number.isFinite(n)) return { v: n, u: unit || '' };
  if (unit === 'kg') return loadOut(n, st);
  if (unit === 'km') { const o = distOut(n, st); return { v: r1(o.v), u: o.u }; }
  return { v: Math.round(n * 100) / 100, u: unit || '' };
}
export const fmtQty = (v, unit, st) => { const o = qtyOut(v, unit, st); return `${String(o.v).replace('.', ',')}${o.u ? ' ' + o.u : ''}`; };
/** Valeur saisie dans l'unité de la personne → kg enregistrés. */
export const loadIn = (v, st) => { const n = Number(v) || 0; return unitsOf(st).imperial ? Math.round((n / LB_PER_KG) * 100) / 100 : n; };
/** Pas du bouton +/− de la charge, en kg : 0,5 kg, ou 1 lb. */
export const loadStepKg = (st) => (unitsOf(st).imperial ? 1 / LB_PER_KG : 0.5);
/** Texte libre de charge (« 80 kg », « +10kg », « poids du corps ») : seuls les nombres en kg sont convertis. */
export function fmtLoadText(text, st) {
  const s = String(text ?? ''); if (!unitsOf(st).imperial) return s;
  return s.replace(/([+-]?)\s*(\d+(?:[.,]\d+)?)\s*kg\b/gi, (_, sign, n) => `${sign}${fr(Number(n.replace(',', '.')) * LB_PER_KG)} lb`);
}
export function distOut(km, st) { const n = Number(km) || 0; return unitsOf(st).imperial ? { v: n / KM_PER_MILE, u: 'mi' } : { v: n, u: 'km' }; }
export const fmtDist = (km, st) => { const o = distOut(km, st); return `${fr(o.v)} ${o.u}`; };
const mmss = (min) => { const t = Math.round(min * 60); return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`; };
/** Allure donnée en minutes par km → « 5:30 min/km », « 8:51 min/mi », « 10,9 km/h » ou « 6,8 mph ». */
export function fmtPaceMinKm(minPerKm, st) {
  const m = Number(minPerKm); if (!(m > 0) || !Number.isFinite(m)) return '—';
  const u = unitsOf(st);
  if (u.speed) return u.imperial ? `${fr(60 / m / KM_PER_MILE)} mph` : `${fr(60 / m)} km/h`;
  return u.imperial ? `${mmss(m * KM_PER_MILE)} min/mi` : `${mmss(m)} min/km`;
}
/** Texte de distance libre (« 5 km », « 400 m ») : km convertis en miles, mètres laissés (pistes). */
export function fmtDistText(text, st) {
  const s = String(text ?? ''); if (!unitsOf(st).imperial) return s;
  return s.replace(/(\d+(?:[.,]\d+)?)\s*km\b/gi, (_, n) => `${fr(Number(n.replace(',', '.')) / KM_PER_MILE)} mi`);
}

/**
 * 8.47.0 (C-32) : les exemples écrits en dur (« +2,5 kg », « 10 km en 50 min ») gardent leur unité d'origine et
 * reçoivent l'équivalent en lb ou en miles quand la personne a choisi « Livres et miles ». En métrique : inchangés.
 * Entre parenthèses, l'équivalent s'écrit « , soit … » pour ne pas ouvrir une parenthèse dans une autre.
 */
export function bothUnits(text, st) {
  const t = String(text ?? '');
  if (!unitsOf(st).imperial || !t) return t;
  const num = (s) => Number(String(s).replace(',', '.'));
  return t.replace(/(\d+(?:,\d+)?)(?:\s+à\s+(\d+(?:,\d+)?))?\s(kg|km)\b(?!\s*[(,]\s*(?:soit\s+)?\d+(?:,\d+)?(?:\s+à\s+\d+(?:,\d+)?)?\s*(?:lb|mi)\b)/g, (m, a, b, u, at, all) => {
    const k = u === 'kg' ? LB_PER_KG : 1 / KM_PER_MILE, uo = u === 'kg' ? 'lb' : 'mi';
    const eq = `${fr(num(a) * k)}${b ? ` à ${fr(num(b) * k)}` : ''} ${uo}`;
    const before = all.slice(0, at), open = (before.match(/\(/g) || []).length - (before.match(/\)/g) || []).length;
    if (open <= 0) return `${m} (${eq})`;
    const next = all.slice(at + m.length).trimStart()[0];
    return `${m}, soit ${eq}${next && ![')', ',', '.', ';'].includes(next) ? ',' : ''}`;
  });
}

/** 8.47.0 (H-13) : valeur saisie dans l'unité affichée (lb, mi) → valeur enregistrée dans l'unité de la mesure (kg, km).
 * Les autres unités ne changent pas. */
export function qtyIn(v, unit, st) {
  const n = Number(v);
  if (!Number.isFinite(n) || !unitsOf(st).imperial) return n;
  if (unit === 'kg') return Math.round((n / LB_PER_KG) * 100) / 100;
  if (unit === 'km') return Math.round(n * KM_PER_MILE * 1000) / 1000;
  return n;
}

/**
 * 8.50.0 (constat N-02, recontrôle V8) : Profil › Mon corps et mes préférences. Le poids et la taille sont ENREGISTRÉS en kg et en cm ;
 * avec « Livres et miles », on les saisit et on les lit en lb et en pouces, et l'autre unité est rappelée dessous.
 */
export const CM_PER_IN = 2.54;
/** Valeur enregistrée (kg ou cm) → { v: valeur affichée dans le champ, u: unité, other: rappel dans l'autre unité }. */
export function bodyOut(k, v, st) {
  const n = Number(v), has = v !== '' && v != null && Number.isFinite(n), imp = unitsOf(st).imperial;
  if (k === 'weight') {
    const lb = has ? r1(n * LB_PER_KG) : '';
    return imp ? { v: lb, u: 'lb', other: has ? `soit ${fr(n)} kg` : '' } : { v: has ? r1(n) : '', u: 'kg', other: has ? `soit ${fr(lb)} lb` : '' };
  }
  if (k === 'height') {
    const inch = has ? Math.round(n / CM_PER_IN) : '', ftin = has ? `${Math.floor(inch / 12)} pieds ${inch % 12} pouces` : '';
    return imp ? { v: inch, u: 'po', other: has ? `soit ${ftin}, ${Math.round(n)} cm` : '' } : { v: has ? Math.round(n) : '', u: 'cm', other: has ? `soit ${ftin}` : '' };
  }
  return { v: has ? n : '', u: '', other: '' };
}
/** Valeur saisie dans l'unité de la personne → kg ou cm enregistrés (texte vide → vide). Virgule acceptée. */
export function bodyIn(k, v, st) {
  const s = String(v ?? '').trim().replace(',', '.'); if (s === '') return '';
  const n = Number(s); if (!Number.isFinite(n)) return '';
  if (!unitsOf(st).imperial) return n;
  if (k === 'weight') return Math.round((n / LB_PER_KG) * 100) / 100;
  if (k === 'height') return Math.round(n * CM_PER_IN * 10) / 10;
  return n;
}

/**
 * 24/12 (Martin : « deux unités partout ») : ajoute l'autre unité après chaque mesure, dans les deux sens.
 * « 20 kg » → « 20 kg (44,1 lb) », « 10 km » → « 10 km (6,2 mi) », « 18 °C » → « 18 °C (64 °F) », « 5:30 min/km » → « … (8:51 min/mi) ».
 * Un texte qui donne déjà les deux unités reste tel quel. Les mètres, millimètres et secondes ne changent pas (pistes, prises).
 */
const PAIRS = [
  ['kg', 'lb', (n) => n * LB_PER_KG, 1], ['lb', 'kg', (n) => n / LB_PER_KG, 1],
  ['km/h', 'mph', (n) => n / KM_PER_MILE, 1], ['mph', 'km/h', (n) => n * KM_PER_MILE, 1],
  ['km', 'mi', (n) => n / KM_PER_MILE, 1], ['mi', 'km', (n) => n * KM_PER_MILE, 1],
  ['cm', 'po', (n) => n / CM_PER_IN, 1], ['po', 'cm', (n) => n * CM_PER_IN, 0],
  ['°C', '°F', (n) => n * 1.8 + 32, 0], ['°F', '°C', (n) => (n - 32) / 1.8, 0],
];
const NUM = '\\d+(?:[  \\u202f]\\d{3})*(?:[.,]\\d+)?', escU = (u) => u.replace('/', '\\/');
const UNIT_RE = PAIRS.map(([u, o, f, d]) => [u, o, f, d, new RegExp(`(?<![\\p{L}\\d,.])([+−-]?)(${NUM})(?:(\\s*(?:à|–|-|ou|et)\\s*)([+−-]?)(${NUM}))?[ \\u00a0\\u202f]?${escU(u)}(?![\\p{L}\\d/²³])`, 'gu'), new RegExp(`\\d[ \\u00a0\\u202f]?${escU(o)}(?![\\p{L}/])`, 'u')]);
const SUM_RE = new RegExp(`(?:${NUM}\\s\\+\\s)+$`);
const PACE_RE = /(\d{1,2}):(\d{2}) min\/(km|mi)(?![\p{L}])/gu;
export function twoUnits(text) {
  let t = String(text ?? '');
  if (!/\d/.test(t)) return t;
  const val = (s) => Number(s.replace(/[  \u202f]/g, '').replace(',', '.'));
  const wrap = (m, eq, at, all) => {
    const before = all.slice(0, at), open = (before.match(/\(/g) || []).length - (before.match(/\)/g) || []).length;
    const next = all.slice(at + m.length).trimStart()[0];
    return open > 0 ? `${m}, soit ${eq}${next && ![')', ',', '.', ';', ':'].includes(next) ? ',' : ''}` : `${m} (${eq})`;
  };
  const done = new Set();
  for (const [u, o, f, digits, re, other] of UNIT_RE) {
    if (done.has(u) || other.test(t)) continue;
    const out = (sg, s) => { const n = f(val(s) * (sg === '-' || sg === '−' ? -1 : 1)), k = Math.abs(n) >= 100 ? 1 : 10 ** digits; return String(Math.round(n * k) / k).replace('.', ',').replace('-', '−').replace(/\B(?=(\d{3})+$)/g, ' '); };
    const diff = (sg) => (sg === '+' ? '+' : '');
    const next = t.replace(re, (m, s1, a, sep, s2, b, at, all) => {
      // « 45 + 45 lb » (disques) : l'autre unité donne le total, sinon on croirait que 45 + 45 lb = 20,4 kg.
      const sum = !b && !s1 && all.slice(0, at).match(SUM_RE);
      if (sum) return wrap(m, `${out('', String(sum[0].split('+').reduce((n, x) => n + (x.trim() ? val(x.trim()) : 0), val(a))))} ${o} en tout`, at, all);
      return (`${u}`.startsWith('°') && s1 === '+' ? m : wrap(m, `${diff(s1)}${out(s1, a)}${b ? ` à ${diff(s2)}${out(s2, b)}`.replace(' à ', /ou/.test(sep) ? ' ou ' : /et/.test(sep) ? ' et ' : ' à ') : ''} ${o}`, at, all));
    });
    if (next !== t) { t = next; done.add(o); }
  }
  if (!(/min\/km/.test(t) && /min\/mi/.test(t))) t = t.replace(PACE_RE, (m, a, b, u, at, all) => wrap(m, `${mmss((Number(a) + Number(b) / 60) * (u === 'km' ? KM_PER_MILE : 1 / KM_PER_MILE))} min/${u === 'km' ? 'mi' : 'km'}`, at, all));
  return t;
}

/* ───────── Petites règles d'écriture (24/12) : pluriels et durées ───────── */
/** « 1 séance(s) enregistrée(s) » → « 1 séance enregistrée » ; « 3 bloc(s) » → « 3 blocs ». Zéro et un : singulier. */
export const plurals = (text) => String(text).replace(/(\d+(?:[.,]\d+)?)((?:[ \u00a0]\p{L}[\p{L}’'-]*(?:\(s\))?)*?[ \u00a0]\p{L}[\p{L}’'-]*\(s\)(?:[ \u00a0/]\p{L}[\p{L}’'-]*\(s\))*)/gu,
  (_, n, words) => n + words.replace(/\(s\)/g, Number(n.replace(',', '.')) >= 2 ? 's' : ''));
/** Durée lisible sans DOM : 2100 → « 35 min », 95 → « 1 min 35 », 45 → « 45 s ». */
export const secText = (n) => { const s = Math.max(0, Math.round(Number(n) || 0)), m = Math.floor(s / 60), r = s % 60; return !m ? `${s} s` : r ? `${m} min ${String(r).padStart(2, '0')}` : `${m} min`; };
