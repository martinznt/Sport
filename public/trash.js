// trash.js — corbeille (24/12, comme dans le Livre de recettes) : ce qu'on supprime y reste 30 jours, sur tous les appareils
// du compte (élément « trash », synchronisé comme les autres données). Restaurer remet l'élément à sa place.
export const TRASH_DAYS = 30, TRASH_MAX = 80, TRASH_BYTES = 90000;
export const TRASH_KINDS = {
  seance: ['📋', 'Séance'], history: ['✅', 'Séance réalisée'], exercise: ['💪', 'Exercice à moi'], event: ['📅', 'Planning'],
  goal: ['🎯', 'Objectif'], perf: ['📏', 'Résultat'], project: ['🧗', 'Projet'], ascent: ['🧗', 'Voie ou bloc'], env: ['📍', 'Lieu'], routine: ['🔁', 'Routine'], chrono: ['⏱️', 'Chrono'], lab: ['🧪', 'Essai'], jnote: ['📝', 'Note'], category: ['🏷️', 'Catégorie'],
};
/** Collections de données personnelles qui passent par la corbeille quand on les supprime. */
export const TRASH_ITEMS = ['goal', 'perf', 'project', 'ascent', 'env', 'routine', 'chrono', 'lab', 'jnote', 'category'];
const DAY = 86400000;
const title = (kind, d) => String(d?.name || d?.sessionName || d?.title || d?.label || d?.metricId || d?.text || TRASH_KINDS[kind]?.[1] || 'Élément').slice(0, 100);
/** Fiche de corbeille, ou null si l'élément est inconnu ou trop lourd (il est alors supprimé comme avant). */
export function toTrash(kind, id, data, now = Date.now()) {
  if (!TRASH_KINDS[kind] || !id || !data) return null;
  const json = JSON.stringify(data);
  return json.length > TRASH_BYTES ? null : { id: `${kind}:${id}`.slice(0, 80), d: { kind, ref: String(id), name: title(kind, data), json, at: now } };
}
export function fromTrash(t) { try { const data = JSON.parse(t.json); return data && typeof data === 'object' ? { kind: t.kind, ref: t.ref, data } : null; } catch { return null; } }
export const daysLeft = (t, now = Date.now()) => Math.max(0, Math.ceil((t.at + TRASH_DAYS * DAY - now) / DAY));
/** À effacer pour de bon : plus de 30 jours, puis les plus anciens au-delà de la limite. */
export function expired(list, now = Date.now()) {
  const old = list.filter((t) => now - t.at >= TRASH_DAYS * DAY), kept = list.filter((t) => now - t.at < TRASH_DAYS * DAY).sort((a, b) => b.at - a.at);
  return [...old, ...kept.slice(TRASH_MAX)].map((t) => t.id);
}
