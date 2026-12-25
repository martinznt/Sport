// meet.js — S12 « Quand se retrouver ? ». Pur, testé. On ne partage que « libre / pris » par période, jamais le détail.
// Périodes : matin 6 h–12 h, midi 12 h–14 h, soir 17 h–22 h. Jour 0 = lundi. Une case = 1 si au moins 45 min de mes disponibilités tombent dedans.
export const PERIODS = [['matin', 'matin', 360, 720], ['midi', 'midi', 720, 840], ['soir', 'soir', 1020, 1320]];
export const DAYS = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
const toMin = (hm) => { const [h, m] = String(hm).split(':').map(Number); return h * 60 + (m || 0); };
/** Une chaîne de 21 caractères « 0 »/« 1 » (7 jours × 3 périodes) à partir de mes créneaux d'entraînement. */
export function availFromSlots(slots = []) {
  let out = '';
  for (let d = 0; d < 7; d++) for (const [, , a, b] of PERIODS) {
    const free = (slots || []).some((s) => s.d === d && Math.min(toMin(s.to), b) - Math.max(toMin(s.from), a) >= 45);
    out += free ? '1' : '0';
  }
  return out;
}
export const cleanAvail = (s) => (/^[01]{21}$/.test(String(s || '')) ? String(s) : '');
export const cellName = (i) => `${DAYS[Math.floor(i / 3)]} ${PERIODS[i % 3][1]}`;
/** Les créneaux communs : toi + les autres qui ont partagé. Triés par nombre de présents, puis dans la semaine. Au moins 2 personnes. */
export function commonSlots(mine, others = [], { top = 3 } = {}) {
  const all = [cleanAvail(mine), ...others.map((o) => cleanAvail(o.avail))].filter(Boolean), total = all.length;
  if (total < 2) return { total, slots: [] };
  const cells = [...Array(21).keys()].map((i) => ({ i, n: all.filter((a) => a[i] === '1').length, who: others.filter((o) => cleanAvail(o.avail)[i] === '1').map((o) => o.username) }));
  const best = cells.filter((c) => c.n >= 2).sort((a, b) => b.n - a.n || a.i - b.i).slice(0, top);
  return { total, slots: best.map((c) => ({ i: c.i, name: cellName(c.i), n: c.n, who: c.who, text: `${c.n} sur ${total}` })), cells: cells.map((c) => c.n) };
}
/** La salle la plus fréquentée du groupe (au moins 2 personnes qui la citent), sinon rien. */
export function topPlace(places = []) {
  const n = {}; for (const p of places.map((x) => String(x || '').trim()).filter(Boolean)) n[p.toLowerCase()] = (n[p.toLowerCase()] || { p, n: 0 }), n[p.toLowerCase()].n++;
  const best = Object.values(n).sort((a, b) => b.n - a.n)[0]; return best && best.n >= 2 ? best.p : '';
}
/** La salle de l'utilisateur qui revient le plus dans ses créneaux (nom, 40 caractères). */
export function myPlace(slots = [], envs = []) {
  const n = {}; for (const s of slots) if (s.envId) n[s.envId] = (n[s.envId] || 0) + 1;
  const id = Object.entries(n).sort((a, b) => b[1] - a[1])[0]?.[0]; return String(envs.find((e) => e.id === id)?.name || '').slice(0, 40);
}
/** Prochain jour (AAAA-MM-JJ) correspondant à un jour de semaine 0 = lundi, à partir d'un jour donné (compris). */
export function nextDayOf(dayIndex, fromDay) {
  const d = new Date(fromDay + 'T12:00:00Z'); const cur = (d.getUTCDay() + 6) % 7; d.setUTCDate(d.getUTCDate() + ((dayIndex - cur + 7) % 7)); return d.toISOString().slice(0, 10);
}
export const periodTime = (i) => ['09:00', '12:30', '18:30'][i % 3];
