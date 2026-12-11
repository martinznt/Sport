// fuel.js — « 🍽️ Avant / après ta séance » : repères généraux de nutrition sportive, calculés SANS IA à partir du poids
// noté (Profil, page « Mon corps et mes préférences ») et de la séance. Pas un régime ni un avis médical. Sources et niveau de preuve :
// docs/passation/GRANDE_ANALYSE_2026-12-11.md §5. Sans DOM, testé (tests/fuel.test.mjs).
export const FUEL_SOURCES = [
  { id: 'issn-protein', label: 'ISSN 2017, protéines et exercice (prise de position)', url: 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5477153/' },
  { id: 'issn-timing', label: 'ISSN 2017, moment des apports (prise de position)', url: 'https://jissn.biomedcentral.com/articles/10.1186/s12970-017-0189-4' },
  { id: 'acsm-2016', label: 'ACSM / Academy of Nutrition and Dietetics / Dietitians of Canada 2016', url: 'https://www.pubmed.gov/26891166/' },
];
const r5 = (x) => Math.round(x / 5) * 5;
/**
 * weightKg : poids noté (sinon null : pas de chiffre par kilo, on dit pourquoi). minutes : durée de la séance.
 * intense : séance dure (force, intervalles, limite). Retourne { day, before, after, missing }.
 */
export function fuelAdvice({ weightKg = null, minutes = 0, intense = false } = {}) {
  const w = Number(weightKg) >= 25 && Number(weightKg) <= 300 ? Number(weightKg) : null, m = Math.max(0, Number(minutes) || 0);
  const long = m >= 75 || (m >= 60 && intense);
  const carbBand = m >= 90 && intense ? [6, 10] : m >= 60 ? [5, 7] : [3, 5];
  const day = [], before = [], after = [];
  if (w) {
    day.push(`Protéines sur la journée : ${r5(w * 1.4)} à ${r5(w * 2)} g (1,4 à 2 g par kilo), en 3 à 5 prises.`);
    day.push(`Glucides sur la journée, pour ce volume d’entraînement : environ ${r5(w * carbBand[0])} à ${r5(w * carbBand[1])} g (${carbBand[0]} à ${carbBand[1]} g par kilo).`);
  } else day.push('Protéines : 1,4 à 2 g par kilo de poids et par jour, en 3 à 5 prises.');
  if (long) before.push(w ? `Séance longue ou dure : un repas riche en glucides 1 à 4 h avant (de ${r5(w * 1)} g à ${r5(w * 2)} g si c’est 2 à 3 h avant), peu gras pour être digeste.` : 'Séance longue ou dure : un repas riche en glucides 1 à 4 h avant, peu gras pour être digeste.');
  else before.push('Séance courte ou modérée : ton repas habituel 2 à 3 h avant suffit, rien de spécial à ajouter.');
  before.push(w ? `Boire : environ ${r5(w * 5)} à ${r5(w * 7)} mL dans les 4 h avant (5 à 7 mL par kilo).` : 'Boire : 5 à 7 mL par kilo dans les 4 h avant.');
  after.push(w ? `Protéines dans les 2 h : environ ${Math.max(20, Math.min(40, r5(w * 0.25)))} g (20 à 40 g selon ton poids), par exemple dans ton repas.` : 'Protéines dans les 2 h : 20 à 40 g, par exemple dans ton repas.');
  after.push('Une autre séance dure dans moins de 4 h ? Alors seulement, recharge vite en glucides ; sinon, tes repas normaux suffisent.');
  return { day, before, after, missing: w ? '' : 'Note ton poids dans Profil › Mon corps et mes préférences pour des quantités adaptées à toi.' };
}
