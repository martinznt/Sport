// variety.js — S07 : « Jamais deux fois la même séance par hasard ». Pur, testé.
// Trois choix : refaire pareil (pour comparer), un peu de neuf (comportement habituel), tout changer.
import { exKey } from './shared.js';

export const VARIETY = [['same', 'Refaire pareil'], ['some', 'Un peu de neuf'], ['new', 'Tout changer']];
export const VARIETY_LABEL = Object.fromEntries(VARIETY);
/** Les exercices des n dernières séances faites (par défaut 3), tels que l'historique les garde. */
export function recentKeys(history = [], n = 3) {
  const out = new Set(); [...history].sort((a, b) => (b.startedAt || 0) - (a.startedAt || 0)).slice(0, n).forEach((h) => { for (const e of h.data?.exercises || []) out.add(exKey(e.name)); });
  return out;
}
/** Ce que le choix change dans la note de chaque exercice déjà fait récemment : « pareil » le favorise, « tout changer » l'évite fort. */
export const recentScore = (variety) => (variety === 'same' ? 2 : variety === 'new' ? -1.2 : -0.2);
/** Ce qui change par rapport aux 3 dernières séances : exercices gardés et nouveaux. */
export function compareWithRecent(session, history = [], n = 3) {
  const prev = recentKeys(history, n), main = (session?.exercises || []).filter((e) => e.block !== 'warmup' && e.block !== 'cool');
  const kept = main.filter((e) => prev.has(exKey(e.name))).map((e) => e.name), fresh = main.filter((e) => !prev.has(exKey(e.name))).map((e) => e.name);
  return { kept, fresh, known: prev.size > 0 };
}
export const compareText = (c) => (!c.known ? '' : `Par rapport à tes 3 dernières séances : ${c.kept.length} exercice${c.kept.length > 1 ? 's' : ''} gardé${c.kept.length > 1 ? 's' : ''}, ${c.fresh.length} nouveau${c.fresh.length > 1 ? 'x' : ''}.`);
