// calrange.js — S4-1 : le planning se regarde sur 1 semaine, 1 mois, ou plusieurs semaines (selon l'objectif). Pur, testé.
export const RANGES = [['week', 'Une semaine'], ['month', 'Un mois'], ['weeks', 'Plusieurs semaines']];
export const MIN_WEEKS = 2, MAX_WEEKS = 26;
const pad = (n) => String(n).padStart(2, '0');
const fmt = (d) => `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
const at = (s) => new Date(s + 'T12:00:00Z');
export const addDays = (s, n) => { const d = at(s); d.setUTCDate(d.getUTCDate() + n); return fmt(d); };
/** Lundi de la semaine du jour donné. */
export const mondayOf = (s) => addDays(s, -((at(s).getUTCDay() + 6) % 7));
export const clampWeeks = (n) => Math.max(MIN_WEEKS, Math.min(MAX_WEEKS, Math.round(Number(n)) || 6));
/** Les semaines à montrer : liste de lignes de 7 jours (AAAA-MM-JJ). Le mois est géré à part (grille du mois existante). */
export function weekRows(mode, anchor, weeks = 6) {
  const n = mode === 'week' ? 1 : clampWeeks(weeks), start = mondayOf(anchor);
  return [...Array(n).keys()].map((w) => [...Array(7).keys()].map((d) => addDays(start, w * 7 + d)));
}
/** Se déplacer : une semaine, ou autant de semaines que la plage. */
export const shiftAnchor = (mode, anchor, dir, weeks = 6) => addDays(anchor, dir * 7 * (mode === 'week' ? 1 : clampWeeks(weeks)));
/** Titre de la plage : « 21 – 27 déc. » ou « 21 déc. – 31 janv. ». */
export function rangeLabel(rows) {
  const M = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'], a = rows[0][0], b = rows.at(-1)[6], da = at(a), db = at(b);
  const x = (d) => `${d.getUTCDate()} ${M[d.getUTCMonth()]}`; return `${x(da)} – ${x(db)}${da.getUTCFullYear() !== db.getUTCFullYear() ? ' ' + db.getUTCFullYear() : ''}`;
}
/** Nombre de semaines « selon l'objectif » : le programme en cours, sinon l'échéance de l'objectif le plus proche ; 0 si rien. */
export function weeksForGoal(program, goals = [], today) {
  if (program?.weeks) return clampWeeks(program.weeks);
  const days = goals.map((g) => g.deadline).filter(Boolean).map((d) => (Date.parse(d + 'T12:00:00Z') - Date.parse(today + 'T12:00:00Z')) / 86400000).filter((n) => n > 0).sort((a, b) => a - b)[0];
  return days ? clampWeeks(Math.ceil(days / 7)) : 0;
}
