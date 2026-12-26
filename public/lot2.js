// lot2.js — idées Sport S14 à S22 (25/12/2026) : calculs purs, sans écran. Rien n'est inventé : tout vient des chiffres de la personne.
const DONE = new Set(['send', 'flash', 'onsight', 'top']);
export const MIN_SENDS = 10;

/* S14 — cotation salle par salle : réussites par cotation, dans chaque salle. Rien tant qu'une salle a moins de 10 réussites. */
export function gymCompare(ascents = []) {
  const places = new Map();
  for (const a of ascents) {
    const place = String(a.context?.place || '').trim(), g = a.grade?.label || a.gradeText || '';
    if (!place || !g) continue;
    const p = places.get(place) || { place, sends: 0, tries: 0, grades: new Map() };
    const r = p.grades.get(g) || { grade: g, order: a.grade?.order ?? 0, done: 0, total: 0 };
    r.total++; p.tries++; if (DONE.has(a.result)) { r.done++; p.sends++; }
    p.grades.set(g, r); places.set(place, p);
  }
  const list = [...places.values()].map((p) => ({ place: p.place, sends: p.sends, tries: p.tries, ready: p.sends >= MIN_SENDS, rows: [...p.grades.values()].sort((x, y) => x.order - y.order).map((r) => ({ ...r, pct: Math.round((100 * r.done) / r.total) })) }));
  const ready = list.filter((p) => p.ready);
  return { places: list, ready, enough: ready.length >= 2 };
}
/** Une phrase pour « quand je change de salle » : compare la cotation que les deux salles ont en commun. */
export function gymSentence(cmp, here) {
  if (!cmp.enough) return '';
  const a = cmp.ready.find((p) => p.place === here), b = cmp.ready.find((p) => p !== a);
  if (!a || !b) return '';
  let best = null;
  for (const r of a.rows) { const o = b.rows.find((x) => x.grade === r.grade); if (o && r.total >= 3 && o.total >= 3 && (!best || Math.abs(r.pct - o.pct) > Math.abs(best.d))) best = { grade: r.grade, d: r.pct - o.pct }; }
  if (!best || Math.abs(best.d) < 15) return '';
  return `Pour la cotation ${best.grade}, tu en réussis ${best.d < 0 ? 'moins' : 'plus'} ici qu’à ${b.place} (${Math.abs(best.d)} points d’écart). Prends-le comme un repère, pas comme un échec.`;
}
/** « Mon niveau partout » : part de réussite par salle, toutes cotations ensemble (repère, pas une conversion). */
export const gymOverall = (cmp) => cmp.ready.map((p) => ({ place: p.place, pct: Math.round((100 * p.sends) / Math.max(1, p.tries)) }));

/* S15 — gauche / droite. Un test garde son côté ('g', 'd' ou '2' pour les deux). */
export const SIDES = [['g', 'Gauche'], ['d', 'Droite'], ['2', 'Les deux']];
export const testValue = (t) => Math.max(0, Number(t?.endKg) || 0, ...((t?.values || []).map((x) => Number(x.v) || 0)));
export function sideGap(tests = []) {
  const last = (s) => [...tests].filter((t) => t.side === s && testValue(t) > 0).sort((a, b) => (b.date || 0) - (a.date || 0))[0];
  const g = last('g'), d = last('d');
  if (!g || !d) return null;
  const vg = testValue(g), vd = testValue(d), hi = Math.max(vg, vd), pct = Math.round((100 * (hi - Math.min(vg, vd))) / hi);
  return { pct, weaker: vg === vd ? '' : vg < vd ? 'g' : 'd', g: vg, d: vd };
}
export const gapHistory = (tests = []) => {
  const gs = tests.filter((t) => t.side === 'g'), ds = tests.filter((t) => t.side === 'd'), out = [];
  for (const g of gs.sort((a, b) => a.date - b.date)) { const d = ds.filter((x) => x.date <= g.date).sort((a, b) => b.date - a.date)[0]; if (d) { const a = testValue(g), b = testValue(d); out.push(Math.round((100 * Math.abs(a - b)) / Math.max(a, b))); } }
  return out;
};

/* S22 — force des doigts en % du poids du corps. */
export const fingerPct = (force, weight) => (force > 0 && weight > 0 ? Math.round((100 * force) / weight) : null);
export function pctSeries(tests = [], bodies = []) {
  const bw = (date) => { const b = [...bodies].filter((x) => x.weight > 0 && (x.date || 0) <= date + 86400000).sort((a, b) => b.date - a.date)[0]; return b?.weight || 0; };
  return tests.filter((t) => t.mode === 'hang' || t.side === '2' || !t.side).map((t) => ({ date: t.date, force: testValue(t), weight: Number(t.bw) || bw(t.date) })).map((x) => ({ ...x, pct: fingerPct(x.force, x.weight) })).filter((x) => x.pct != null).sort((a, b) => a.date - b.date);
}

/* S16 — contraintes. Les contraintes à soi s'ajoutent à cette liste. */
export const TWISTS = ['Pieds silencieux', 'Sans le pouce', 'Pause de 3 secondes à chaque prise', 'La main faible d’abord', 'Redescendre d’abord', 'Une seule main sur chaque prise', 'Les yeux sur les pieds'];
export function drawTwists(own = [], n = 3, rnd = Math.random, skip = []) {
  const pool = [...TWISTS, ...own].filter((x) => !skip.includes(x)), out = [];
  while (out.length < n && pool.length) out.push(pool.splice(Math.floor(rnd() * pool.length), 1)[0]);
  return out;
}
export const weekKey = (d = new Date()) => { const t = new Date(d); t.setHours(12, 0, 0, 0); t.setDate(t.getDate() - ((t.getDay() + 6) % 7)); return t.toISOString().slice(0, 10); };

/* S18 — créneaux calmes : seulement mes propres touches, au moins 5. */
export const CROWD = [['peu', 'Peu de monde'], ['normal', 'Normal'], ['beaucoup', 'Beaucoup de monde']];
export const slotOf = (hour) => (hour < 12 ? 'matin' : hour < 18 ? 'midi' : 'soir');
const LV = { peu: 0, normal: 1, beaucoup: 2 };
export function calmSlot(touches = [], place = '') {
  const t = touches.filter((x) => (!place || x.place === place) && x.level in LV);
  if (t.length < 5) return null;
  const by = new Map();
  for (const x of t) { const k = `${x.dow}|${x.slot}`, e = by.get(k) || { dow: x.dow, slot: x.slot, sum: 0, n: 0 }; e.sum += LV[x.level]; e.n++; by.set(k, e); }
  const best = [...by.values()].filter((e) => e.n >= 2).sort((a, b) => a.sum / a.n - b.sum / b.n || b.n - a.n)[0];
  return best && best.sum / best.n < 1 ? { dow: best.dow, slot: best.slot, n: best.n, calm: best.sum === 0 ? best.n : best.n - Math.round(best.sum / 2), of: t.length } : null;
}
export const DAYS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
export const calmText = (c) => (c ? `Ta salle est la plus calme le ${DAYS[c.dow]}, ${c.slot === 'soir' ? 'en soirée' : c.slot === 'matin' ? 'le matin' : 'dans la journée'} (d’après tes ${c.of} touches, ${c.n} sur ce créneau).` : '');

/* S20 — matériel. Aucune date limite inventée : la notice du fabricant fait foi. */
export const GEAR_KINDS = [['corde', 'Corde'], ['baudrier', 'Baudrier'], ['degaines', 'Dégaines'], ['chaussons', 'Chaussons'], ['autre', 'Autre']];
export function gearAge(g, now = Date.now()) {
  const months = g.bought ? Math.max(0, Math.round((now - Date.parse(g.bought + 'T12:00')) / (30.44 * 86400000))) : null;
  const sinceCheck = g.checked ? Math.round((now - g.checked) / 86400000) : null;
  return { months, sinceCheck, toCheck: !g.retired && (sinceCheck == null || sinceCheck > 180) };
}

/* S19 — plan « si… alors… ». */
export const IFTHEN_READY = [['Si je suis fatigué', 'je fais la séance courte'], ['S’il pleut', 'je fais une séance en salle ou à la maison'], ['Si je rate une séance', 'je la fais le lendemain']];
export const planKept = (plans = []) => { const d = plans.filter((p) => p.outcome); return d.length ? { yes: d.filter((p) => p.outcome === 'oui').length, half: d.filter((p) => p.outcome === 'moitie').length, no: d.filter((p) => p.outcome === 'non').length } : null; };

/* S17 — la pluie change la sortie : propose le prochain créneau sec (score ≥ 1) et dit si la prévue est mauvaise. */
export function rainSwap(conditions = [], plannedDay = '') {
  const planned = conditions.filter((c) => c.day === plannedDay);
  if (!planned.length || planned.some((c) => c.score >= 1)) return null;
  const dry = conditions.find((c) => c.day > plannedDay && c.score >= 1);
  return { why: planned[0].text, dry: dry ? { day: dry.day, slot: dry.slot } : null };
}

/* S13 — contrôle à deux avant une voie en corde : un seul bouton « j'ai vérifié », le détail sur demande, désactivable. */
export const CHECK_GESTES = ['Harnais fermé, boucle de ceinture doublée', 'Nœud d’encordement : bien fait, bien serré', 'Descendeur et corde : bien engagée', 'Nœud au bout de la corde', 'Main de freinage : la corde est tenue'];
const NOT_L = '(?<![\\p{L}])', END_L = '(?![\\p{L}])';
const ROPE_NAME = new RegExp(`${NOT_L}(voies?|moulinettes?|en\\s+t[êe]te|lead|encord[ée]e?s?|(?:avec|en|sur)\\s+(?:une\\s+)?cordes?)${END_L}`, 'iu');
/** Un exercice est « en corde » si sa fiche demande un mur d'escalade en tête, ou ne se fait qu'en voie, ou si son nom parle de voie, de tête, de lead ou de corde. */
export function ropeExercise(e = {}, lib = null) {
  const f = lib || {};
  if ((f.needs || []).includes('leadwall')) return true;
  const acts = f.acts || [];
  if (acts.includes('climbing_route') && !acts.includes('climbing_boulder')) return true;
  return ROPE_NAME.test(e.name || '');
}
/** Séance d'escalade hors bloc : le contrôle peut toujours être demandé à la main (la corde ne se devine pas toujours). */
export const maybeRope = (s = {}) => String(s.activity || '').startsWith('climbing') && s.activity !== 'climbing_boulder';
export function ropeSession(s = {}, find = () => null) {
  if (!maybeRope(s)) return false; // le bloc ne se fait pas en corde
  return (s.exercises || []).some((e) => e.block !== 'warmup' && e.block !== 'cooldown' && ropeExercise(e, find(e.libId || e.id)));
}
