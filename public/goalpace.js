// goalpace.js — « Où j'en suis par rapport à ma date ? » pour un objectif (techniques « objectif précis » et « plan
// d'action » des revues sur les applis d'activité physique : docs/passation/GRANDE_ANALYSE_2026-12-11.md §2).
// Calcul simple et dit tel quel : progression attendue si elle était régulière entre le début et la date visée.
// Aucune prédiction inventée : sans date, sans début ou sans progression mesurée, on le dit. Sans DOM, testé.
const DAY = 864e5;
/** g : { startedAt, deadline 'AAAA-MM-JJ', status } ; pct : progression mesurée (0-100) ou null. */
const midnight = (t) => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
/** Seuls les objectifs qui comptent depuis leur début (séances, ascensions) ont une progression comparable au temps
 * écoulé ; une performance (10 tractions, une cotation) part de ton niveau actuel : on ne donne alors que la date. */
const PACED = new Set(['sessions', 'ascents']);
export function goalPace(g = {}, pct = null, now = Date.now()) {
  if (g.status === 'done') return null;
  if (!g.deadline) return { level: 'info', text: 'Pas de date visée : en ajouter une (✎ Modifier) aide à s’organiser et à voir si tu es dans les temps.' };
  const endDay = Date.parse(`${g.deadline}T00:00:00`), start = Number(g.startedAt) || 0;
  if (!Number.isFinite(endDay)) return null;
  const left = Math.round((midnight(endDay) - midnight(now)) / DAY); // jours du calendrier (changement d'heure compris)
  if (left < 0) return { level: 'warn', text: `La date visée est passée depuis ${-left} jour${-left > 1 ? 's' : ''} : choisis une nouvelle date réaliste, ou marque l’objectif comme réussi.` };
  const when = left === 0 ? 'aujourd’hui' : `dans ${left} jour${left > 1 ? 's' : ''}`;
  if (!PACED.has(g.type) || pct == null || !start) return { level: 'info', text: `Date visée ${when}.` };
  const end = endDay + DAY; if (end <= start) return { level: 'info', text: `Date visée ${when}.` };
  const expected = Math.max(0, Math.min(100, Math.round(((now - start) / (end - start)) * 100)));
  const p = Math.max(0, Math.min(100, Math.round(pct)));
  if (p >= 100) return { level: 'ok', text: left ? `Cible atteinte, ${left} jour${left > 1 ? 's' : ''} avant la date.` : 'Cible atteinte, le jour même.' };
  if (p >= expected + 10) return { level: 'ok', text: `En avance : ${p} % fait, ${expected} % attendu à ce jour (date ${when}).` };
  if (p >= expected - 10) return { level: 'ok', text: `Dans les temps : ${p} % fait, ${expected} % attendu à ce jour (date ${when}).` };
  return { level: 'warn', text: `En retard : ${p} % fait, ${expected} % attendu à ce jour (date ${when}). Ajoute une séance pour cet objectif par semaine, ou recule la date.` };
}
