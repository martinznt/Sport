// fingers.js — S10 : doigt par doigt, gêne, douleur ou peau abîmée. Pur (aucun écran, aucun réseau).
// Un enregistrement par doigt : { hand: 'g'|'d', finger, state: 'ok'|'gene'|'douleur'|'peau', since, date, note }.
export const DAY = 86400000;
export const FINGERS = [['pouce', 'Pouce'], ['index', 'Index'], ['majeur', 'Majeur'], ['annulaire', 'Annulaire'], ['auriculaire', 'Auriculaire']];
export const HANDS = [['g', 'gauche', 'Main gauche'], ['d', 'droite', 'Main droite']];
export const STATES = [['gene', 'Gêne'], ['douleur', 'Douleur'], ['peau', 'Peau abîmée'], ['ok', 'Plus rien']];
export const STATE_LABEL = Object.fromEntries(STATES);
/** Au-delà de ce délai, une gêne ou une douleur qui dure justifie de consulter (même seuil que la fiche « Noter une douleur »). */
export const CONSULT_DAYS = 14;

export const fingerId = (hand, finger) => `f-${hand}-${finger}`;
const fingerName = (finger) => FINGERS.find(([k]) => k === finger)?.[1] || finger;
const handName = (hand) => HANDS.find(([k]) => k === hand)?.[1] || '';
export const fingerLabel = (hand, finger) => `${fingerName(finger)} ${handName(hand)}`.trim();

/** Les doigts à signaler : gêne, douleur ou peau abîmée (les doigts « plus rien » sont ignorés). */
export const activeFingers = (entries = []) => entries.filter((e) => ['gene', 'douleur', 'peau'].includes(e.state));
export const stateOf = (entries = [], hand, finger) => entries.find((e) => e.hand === hand && e.finger === finger) || null;
export const daysSince = (e, now = Date.now()) => Math.max(0, Math.floor((now - (e.since || e.date || now)) / DAY));
export const lasting = (e, now = Date.now()) => (e.state === 'gene' || e.state === 'douleur') && daysSince(e, now) >= CONSULT_DAYS;

/** Les données à enregistrer quand on change l'état d'un doigt. Garder le même état ne remet pas le compteur à zéro. */
export function nextFinger(prev, hand, finger, state, now = Date.now(), note = '') {
  const ok = STATES.some(([k]) => k === state); if (!ok) return null;
  const same = prev && prev.state === state;
  return { hand, finger, state, since: same ? prev.since || now : now, date: now, note: String(note || prev?.note || '').slice(0, 200) };
}
/** « Annulaire droit : douleur depuis 3 jours ». */
export function fingerLine(e, now = Date.now()) {
  const d = daysSince(e, now), when = d === 0 ? 'depuis aujourd’hui' : d === 1 ? 'depuis hier' : `depuis ${d} jours`;
  return `${fingerLabel(e.hand, e.finger)} : ${STATE_LABEL[e.state].toLowerCase()} ${when}`;
}
/** Les rappels à montrer : un par doigt, avec le conseil de consulter si ça dure. Pratique de terrain, pas un avis médical. */
export function reminders(entries = [], now = Date.now()) {
  return activeFingers(entries).sort((a, b) => (b.date || 0) - (a.date || 0)).map((e) => ({
    key: fingerId(e.hand, e.finger), text: fingerLine(e, now),
    advice: lasting(e, now) ? `Ça dure depuis plus de ${CONSULT_DAYS / 7} semaines : montre-le à un médecin ou à un kiné.`
      : e.state === 'peau' ? 'Laisse la peau cicatriser : évite les prises qui râpent, hydrate le soir. Pratique de terrain, non prouvé.'
      : 'Évite les suspensions et les petites prises sur ce doigt tant que ça gêne. Pratique de terrain, non prouvé.',
    consult: lasting(e, now), state: e.state,
  }));
}
/** Niveau de douleur équivalent pour le suivi existant (une zone à 3/10 ou plus est ménagée) : gêne 3, douleur 5, peau rien. */
export const painLevel = (state) => (state === 'douleur' ? 5 : state === 'gene' ? 3 : 0);
/** Côté du suivi existant pour les doigts signalés : gauche, droite ou les deux. */
export function sideOf(entries = []) {
  const s = new Set(activeFingers(entries).filter((e) => painLevel(e.state) > 0).map((e) => e.hand));
  return s.size === 2 ? 'deux' : s.has('g') ? 'gauche' : s.has('d') ? 'droite' : '';
}
/** Résumé simple, à copier ou à montrer à un kiné. */
export function summaryText(entries = [], now = Date.now()) {
  const l = activeFingers(entries); if (!l.length) return 'Aucun doigt à signaler.';
  return l.map((e) => `- ${fingerLine(e, now)}${e.note ? ` (${e.note})` : ''}`).join('\n');
}
