// setedit.js — corriger une série déjà faite, sans quitter la séance (poids, répétitions, durée).
// Pur (aucun écran) : player.js dessine les boutons et appelle ces fonctions.
import { loadOut, fmtLoad, unitsOf, LB_PER_KG } from './units.js';

/** Grand pas de charge : 2,5 kg, ou 5 lb. En kg. */
export const bigLoadStepKg = (st) => (unitsOf(st).imperial ? 5 / LB_PER_KG : 2.5);
/** Petit pas de charge : 0,5 kg, ou 1 lb. */
export const smallLoadStepKg = (st) => (unitsOf(st).imperial ? 1 / LB_PER_KG : 0.5);
const round2 = (n) => Math.round(n * 100) / 100;

/** Les boutons utiles pour une série : [champ, sens, texte]. Charge seulement si l'exercice en a une. */
export function setButtons(ex, set, st) {
  const out = [];
  if (ex?.mode === 'time') out.push(['seconds', -5, '− 5 s'], ['seconds', 5, '+ 5 s']);
  else out.push(['reps', -1, '− 1'], ['reps', 1, '+ 1']);
  /* S06 « doigts » : une suspension (temps tenu) peut aussi porter une charge ajoutée (ou un allègement noté en moins). */
  const hang = ex?.mode === 'time' && (ex?.risk === 'finger' || ex?.group === 'doigts');
  if (hang || Number(set?.load) > 0 || String(ex?.load || '').trim()) {
    const o = loadOut(bigLoadStepKg(st), st), n = String(o.v).replace('.', ',');
    out.push(['load', -1, `− ${n} ${o.u}`], ['load', 1, `+ ${n} ${o.u}`]);
  }
  return out;
}
/** Change une série (copie). champ : reps, seconds ou load ; sens : -1 ou 1. Jamais sous zéro. */
export function adjustSet(set, field, dir, st) {
  const s = { ...set }, d = dir < 0 ? -1 : 1;
  if (field === 'reps') s.reps = Math.max(0, Math.round((Number(s.reps) || 0) + d));
  else if (field === 'seconds') s.seconds = Math.max(0, Math.round((Number(s.seconds) || 0) + 5 * d));
  else if (field === 'load') s.load = Math.max(0, round2((Number(s.load) || 0) + d * bigLoadStepKg(st)));
  else return s;
  s.edited = true;
  return s;
}
/** « 8 × 40 kg » ou « 45 s » (deux unités ailleurs : ici l'unité choisie). */
export function setText(set, ex, st) {
  const load = Number(set?.load) > 0 ? ` × ${fmtLoad(set.load, st)}` : '';
  return ex?.mode === 'time' ? `${Number(set?.seconds) || 0} s${load}` : `${Number(set?.reps) || 0}${load}`.replace(/^(\d+) × /, '$1 × ');
}
