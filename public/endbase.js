// endbase.js — S04 « séance » : si la personne le choisit, ses séances d'endurance des doigts rappellent son test.
// Pur, testé. Aucune charge inventée : un repère écrit, à vérifier (pratique de terrain, non prouvé).
import { LB_PER_KG } from './units.js';
const isHang = (e) => (e?.mode === 'time') && (e?.risk === 'finger' || e?.group === 'doigts') && Number(e?.caps?.endurance_doigts || 0) >= 0.3;
/** Ajoute une phrase sur les exercices d'endurance des doigts. `tests` : tests enregistrés (le plus récent compte). */
export function applyEnduranceTest(exercises = [], tests = [], on = false, st = {}) {
  const t = [...tests].sort((a, b) => (b.date || 0) - (a.date || 0))[0];
  if (!on || !t || !(t.endKg > 0)) return { exercises, changed: 0 };
  const f = `${t.endKg} kg (${Math.round(t.endKg * LB_PER_KG * 10) / 10} lb)`;
  let changed = 0;
  const out = exercises.map((e) => { if (!isHang(e) || /Repère de ton test/.test(e.note || '')) return e; changed++;
    return { ...e, note: `${e.note ? e.note + ' ' : ''}Repère de ton test : force de fin ${f}. Reste bien en dessous (pratique de terrain, non prouvé : à vérifier).` }; });
  return { exercises: out, changed };
}
