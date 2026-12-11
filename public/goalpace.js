// goalpace.js — « Où j'en suis par rapport à ma date ? » pour un objectif (techniques « objectif précis » et « plan
// d'action » des revues sur les applis d'activité physique : docs/passation/GRANDE_ANALYSE_2026-12-11.md §2).
// Calcul simple et dit tel quel : progression attendue si elle était régulière entre le début et la date visée.
// Aucune prédiction inventée : sans date, sans début ou sans progression mesurée, on le dit. Sans DOM, testé.
const DAY = 864e5;
/** g : { startedAt, deadline 'AAAA-MM-JJ', status } ; pct : progression mesurée (0-100) ou null. */
export function goalPace(g = {}, pct = null, now = Date.now()) {
  if (g.status === 'done') return null;
  if (!g.deadline) return { level: 'info', text: 'Pas de date visée : en ajouter une (✎ Modifier) aide à s’organiser et à voir si tu es dans les temps.' };
  const end = Date.parse(`${g.deadline}T23:59:59`), start = Number(g.startedAt) || 0;
  if (!Number.isFinite(end)) return null;
  const left = Math.ceil((end - now) / DAY);
  if (left < 0) return { level: 'warn', text: `La date visée est passée depuis ${-left} jour${-left > 1 ? 's' : ''} : choisis une nouvelle date réaliste, ou marque l’objectif comme réussi.` };
  const when = left === 0 ? 'aujourd’hui' : `dans ${left} jour${left > 1 ? 's' : ''}`;
  if (pct == null || !start || end <= start) return { level: 'info', text: `Date visée ${when}.` };
  const expected = Math.max(0, Math.min(100, Math.round(((now - start) / (end - start)) * 100)));
  const p = Math.max(0, Math.min(100, Math.round(pct)));
  if (p >= 100) return { level: 'ok', text: `Cible atteinte, ${when} avant la date.` };
  if (p >= expected + 10) return { level: 'ok', text: `En avance : ${p} % fait, ${expected} % attendu à ce jour (date ${when}).` };
  if (p >= expected - 10) return { level: 'ok', text: `Dans les temps : ${p} % fait, ${expected} % attendu à ce jour (date ${when}).` };
  return { level: 'warn', text: `En retard : ${p} % fait, ${expected} % attendu à ce jour (date ${when}). Ajoute une séance pour cet objectif par semaine, ou recule la date.` };
}
