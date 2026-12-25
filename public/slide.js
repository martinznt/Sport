// slide.js — S08 : « La semaine qui glisse ». Quand une séance n'a pas pu se faire : décaler, raccourcir ou laisser tomber.
// Pur, testé. La règle des 48 h entre deux séances de doigts est une pratique de terrain, non prouvée.
import { agendaEvents, shiftDay, weekday } from './agenda.js';

export const FINGER_GAP_HOURS = 48;
export const SHORT_MINUTES = 20;
export const CHOICES = [['shift', 'Décaler d’un jour'], ['short', 'Version de 20 min'], ['drop', 'Laisser tomber']];
const DAY = ['dim.', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.'];
export const dayShort = (day) => DAY[weekday(day)];
/** Lundi de la semaine du jour donné. */
export const weekStart = (day) => shiftDay(day, -((weekday(day) + 6) % 7));
const sameEvent = (a, b) => a.sourceId === b.sourceId && a.occurrenceDate === b.occurrenceDate;
const gapDays = (a, b) => Math.abs((Date.parse(a + 'T12:00:00Z') - Date.parse(b + 'T12:00:00Z')) / 86400000);
/**
 * Le jour où décaler : le lendemain, puis les jours suivants (6 au plus) tant qu'il y a une séance de doigts à moins de 48 h
 * (si cette séance en est une). Jamais le jour d'une autre séance du même titre.
 */
export function slideDay(ev, events, { isFinger = () => false, to = 6, after = '' } = {}) {
  const start = after && after > ev.on ? after : ev.on; // une séance passée se décale à partir d'aujourd'hui, pas dans le passé
  const others = agendaEvents(events, shiftDay(ev.on, -3), shiftDay(after && after > ev.on ? after : ev.on, to + 3)).filter((x) => !sameEvent(x, ev) && (x.meta?.status || 'planned') !== 'cancelled' && (x.meta?.status || 'planned') !== 'missed');
  const fingerDays = others.filter(isFinger).map((x) => x.on);
  for (let n = 1; n <= to; n++) {
    const day = shiftDay(start, n);
    if (others.some((x) => x.on === day && x.title === ev.title)) continue;
    if (isFinger(ev) && fingerDays.some((d) => gapDays(d, day) * 24 < FINGER_GAP_HOURS)) continue;
    return { day, kept48: isFinger(ev) && fingerDays.length > 0 };
  }
  return null;
}
/** La proposition pour un choix : { patch, text }. patch s'applique à l'occurrence (date, meta). */
export function propose(choice, ev, events, opts = {}) {
  if (choice === 'shift') { const s = slideDay(ev, events, opts); return s ? { day: s.day, patch: { date: s.day, meta: { status: 'planned', slidFrom: ev.on } }, text: `Décalée à ${dayShort(s.day)} ${s.day.slice(8)}/${s.day.slice(5, 7)}${s.kept48 ? ' (48 h gardées entre deux séances de doigts)' : ''}.` } : null; }
  if (choice === 'short') return { day: ev.on, patch: { date: ev.on, meta: { status: 'planned', minutes: SHORT_MINUTES, shortFrom: ev.meta?.minutes || 0 } }, text: `Version courte de ${SHORT_MINUTES} min, le même jour.` };
  if (choice === 'drop') return { day: null, patch: { date: ev.on, completed: false, meta: { status: 'missed' } }, text: 'Séance laissée tomber, sans la rattraper.' };
  return null;
}
/** La semaine avant / après : listes « jour : titre » triées. */
export function weekBeforeAfter(ev, events, proposal) {
  const from = weekStart(ev.on), to0 = shiftDay(from, 6), to = proposal.day && proposal.day > to0 ? proposal.day : to0;
  const list = (arr) => arr.filter((x) => x.on >= from && x.on <= to && (x.meta?.status || 'planned') !== 'cancelled').sort((a, b) => a.on.localeCompare(b.on)).map((x) => `${dayShort(x.on)} : ${x.title || 'Activité'}${x.meta?.minutes ? ` (${x.meta.minutes} min)` : ''}`);
  const all = agendaEvents(events, from, to), before = list(all);
  const after = list(all.map((x) => (sameEvent(x, ev) ? (proposal.day === null ? { ...x, meta: { ...x.meta, status: 'cancelled' } } : { ...x, on: proposal.day, meta: { ...x.meta, ...proposal.patch.meta } }) : x)));
  return { before, after };
}
