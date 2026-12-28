// climbextra.js — S01 (lire la voie), S02 (blocs qui disparaissent), S03 (ma méthode), S04 (endurance des doigts). Pur, testé.
const DAY = 86400000;

/* ───────── S02 : blocs en cours ───────── */
/** Durée de vie habituelle d'un bloc dans MA salle : moyenne des projets finis ou mis de côté (au moins 2), sinon rien. */
export function typicalLifespan(projects = []) {
  const d = projects.filter((p) => p.openedAt && (p.doneAt || p.archivedAt) && (p.doneAt || p.archivedAt) > p.openedAt).map((p) => ((p.doneAt || p.archivedAt) - p.openedAt) / DAY);
  return d.length >= 2 ? Math.round(d.reduce((a, b) => a + b, 0) / d.length) : 0;
}
/** Jours qu'il reste au bloc : durée habituelle (la mienne, sinon 'fallback' choisi par l'utilisateur) moins son âge. */
export function daysLeft(p, now, typical = 0, fallback = 0) {
  if (!p.openedAt) return null; const life = p.closesAt ? Math.round((p.closesAt - p.openedAt) / DAY) : (typical || fallback); if (!life) return null;
  return Math.round((p.openedAt + life * DAY - now) / DAY);
}
/** Les projets actifs, du plus pressé au moins pressé ; ceux sans date d'ouverture à la fin. */
export function urgentProjects(projects = [], now = Date.now(), fallback = 0) {
  const typical = typicalLifespan(projects);
  return projects.filter((p) => p.status === 'active' && !p.board).map((p) => ({ p, left: daysLeft(p, now, typical, fallback), typical }))
    .sort((a, b) => (a.left == null) - (b.left == null) || (a.left ?? 0) - (b.left ?? 0));
}
/** S02 « plan des secteurs » : combien de mes blocs en cours par secteur, le secteur le plus pressé d'abord. */
export function sectorPlan(projects = [], now = Date.now(), fallback = 0) {
  const m = new Map();
  for (const { p, left } of urgentProjects(projects, now, fallback)) {
    const name = String(p.sector || '').trim(); if (!name) continue; const k = name.toLocaleLowerCase('fr'), s = m.get(k) || { key: k, name, n: 0, left: null, ids: [] };
    s.n++; s.ids.push(p.id); if (left != null && (s.left == null || left < s.left)) s.left = left; m.set(k, s);
  }
  return [...m.values()].sort((a, b) => (a.left == null) - (b.left == null) || (a.left ?? 0) - (b.left ?? 0) || a.name.localeCompare(b.name, 'fr'));
}
/** S02 « groupe » : ce que je choisis de montrer (nom, secteur, jour de fermeture estimé). Jamais la photo, ni la méthode. */
export function closingsOf(projects = [], now = Date.now(), fallback = 0) {
  const ymd = (t) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  return urgentProjects(projects, now, fallback).filter((x) => x.left != null).slice(0, 8).map(({ p, left }) => ({ n: String(p.name || 'Projet').slice(0, 60), s: String(p.sector || '').slice(0, 40), d: ymd(now + Math.max(0, left) * 86400000) }));
}
/** Jours restants d'un jour de fermeture partagé (0 si passé). */
export const daysUntil = (day, now = Date.now()) => Math.max(0, Math.round((Date.parse(day + 'T12:00:00') - now) / 86400000));
export const leftText = (left) => (left == null ? 'date d’ouverture à noter' : left <= 0 ? 'peut être démonté à tout moment' : left === 1 ? 'encore ~1 jour' : `encore ~${left} jours`);

/* ───────── S01 : lire la voie ───────── */
export const THIRDS = [['bas', 'Bas'], ['milieu', 'Milieu'], ['haut', 'Haut']];
export const READ_SECONDS = 180;
/** « Tu avais vu juste » : le passage dur, et le repos, prévus puis réels. */
export function readScore(reads = []) {
  const done = reads.filter((r) => r.realHard);
  const right = done.filter((r) => r.planHard && r.planHard === r.realHard).length, restDone = reads.filter((r) => r.planRest && r.realRest), restRight = restDone.filter((r) => r.planRest === r.realRest).length;
  return { n: done.length, right, restN: restDone.length, restRight, text: done.length ? `Passage dur : tu avais vu juste ${right} fois sur ${done.length}${restDone.length ? ` · repos : ${restRight} sur ${restDone.length}` : ''}.` : 'Pas encore de lecture comparée à la réalité.' };
}
/** Mise à jour de la lecture en cours : les réponses ne sont gardées que si elles sont des tiers connus. */
/** Tiers de la voie d'après la hauteur d'une pastille posée sur la photo (y = 0 en haut). */
export const thirdOfY = (y) => (y < 1 / 3 ? 'haut' : y < 2 / 3 ? 'milieu' : 'bas');
export const cleanThird = (v) => (THIRDS.some(([k]) => k === v) ? v : '');

/* ───────── S03 : ma méthode, mouvement par mouvement ───────── */
export const MOVE_KINDS = [['depart', 'Départ'], ['main', 'Main'], ['pied', 'Pied'], ['saut', 'Jeté'], ['autre', 'Autre']];
/** Découpe un texte dicté ou écrit (« départ assis, main droite réglette, talon gauche… ») en petites cartes. */
const word = (l, list) => new RegExp('(?<![\\p{L}])(?:' + list.join('|') + ')(?![\\p{L}])', 'u').test(l); // \\b ne connaît pas les accents
export function parseMoves(text = '') {
  return String(text).split(/[\n,.;]+|(?<![\p{L}])(?:puis|ensuite|après|et après)(?![\p{L}])/iu).map((s) => s.trim().replace(/\s+/g, ' ')).filter((s) => s.length > 1).slice(0, 30).map((t) => {
    const l = t.toLowerCase();
    const kind = word(l, ['départ', 'depart', 'assis', 'je commence']) ? 'depart' : word(l, ['jeté', 'jete', 'saut', 'dyno', 'lancer']) ? 'saut' : word(l, ['pied', 'talon', 'pointe', 'crochet']) ? 'pied' : word(l, ['main', 'doigt', 'prise', 'réglette', 'reglette', 'bac', 'pince', 'plat', 'arête', 'arete']) ? 'main' : 'autre';
    return { kind, text: t[0].toUpperCase() + t.slice(1, 60) };
  });
}
export function moveMove(list, i, d) { const j = i + d; if (j < 0 || j >= list.length) return list; const a = [...list]; [a[i], a[j]] = [a[j], a[i]]; return a; }

/** S03 « sur la photo » : la prise déjà posée sous le doigt (la plus proche), ou -1. 'ratio' = hauteur / largeur de la photo. */
export function holdAt(holds = [], x, y, ratio = 1, radius = 0.045) {
  let best = -1, d = radius; holds.forEach((h, i) => { const k = Math.hypot(h.x - x, (h.y - y) * ratio); if (k <= d) { d = k; best = i; } }); return best;
}

/* ───────── S04 : test d'endurance des doigts (7 s de serrage, 3 s de repos) ───────── */
export const CYCLE = { work: 7, rest: 3, cycles: 24 }; // 24 × 10 s = 4 minutes
/** Force de fin : moyenne des 3 derniers serrages (kg). Un seul point est trop bruité. */
export function endForce(values = []) { const v = values.filter((x) => x > 0).slice(-3); return v.length ? Math.round((v.reduce((a, b) => a + b, 0) / v.length) * 10) / 10 : 0; }
/** Part de la force du début qui reste à la fin (%). */
export function enduranceRatio(values = []) { const v = values.filter((x) => x > 0); if (v.length < 6) return 0; const start = v.slice(0, 3).reduce((a, b) => a + b, 0) / 3; return Math.round((endForce(v) / start) * 100); }
/** La courbe du test : un point par serrage (x, y de 0 à 1 ; y = 1 en haut). Même échelle pour deux tests, sinon la comparaison ment. */
export function testCurve(values = [], max = 0) { const v = values.filter((x) => x > 0), top = Math.max(max, ...v, 1); return v.length < 2 ? [] : v.map((x, i) => ({ x: Math.round((i / (v.length - 1)) * 1000) / 1000, y: Math.round((x / top) * 1000) / 1000, v: x })); }
/** Faut-il refaire le test ? Toutes les 8 semaines au plus tôt ; aucun test = proposer. */
export function retestDue(tests = [], now = Date.now(), weeks = 8) { const last = Math.max(0, ...tests.map((t) => t.date || 0)); return !last ? 'jamais' : now - last >= weeks * 7 * DAY ? 'oui' : 'non'; }
/** Séances d'endurance réglées dessus : durée de série (s) = ce que mes doigts tiennent à 60 % de la force de fin, sans inventer de charge. */
export function enduranceAdvice(tests = []) {
  const t = [...tests].sort((a, b) => b.date - a.date)[0]; if (!t) return '';
  const f = t.endKg ? `${t.endKg} kg (${Math.round(t.endKg * 2.2046 * 10) / 10} lb)` : `${t.cycles || 0} cycles`;
  return `Dernier test : force de fin ${f}. Pour tes séances d’endurance, vise des efforts bien en dessous (pratique de terrain, non prouvé : à vérifier).`;
}
