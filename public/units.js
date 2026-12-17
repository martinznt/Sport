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
