// catchup.js — rattrapage des mises à jour : quand on a raté plusieurs versions depuis sa dernière visite, une seule
// visite reprend tout ce qui a changé, dans l'ordre, sans doublon, et en suivant les pages qui ont été regroupées depuis.
// Sans DOM, testé.

export const vnum = (v) => String(v || '0').split('.').map((x) => Number(x) || 0).reduce((t, x) => t * 1000 + x, 0);

/** Pages regroupées depuis : une ancienne étape mène à la page qui les remplace (avec son titre en repère). */
export const MOVED = {
  'profile/prefs': ['profile', 'bPrefs'], 'library/generate': ['library', 'climbplan'], 'profile/phases': ['library', 'phases'],
  // S23 (8.73.0) : l'onglet Progrès n'existe plus ; ses pages sont dans « Profil et progrès ».
  'progress/summary': ['profile', 'training'], 'progress/journal': ['profile', 'journal'], 'progress/history': ['profile', 'journal'], 'progress/timeline': ['profile', 'journal'],
  'progress/records': ['profile', 'perfs'], 'progress/bilan': ['profile', 'bilan'], 'progress/analyse': ['profile', 'analyse'], 'progress/map': ['profile', 'map'],
  'progress/understand': ['profile', 'understand'], 'progress/analyses': ['profile', 'analyses'], 'progress/lab': ['profile', 'lab'], 'progress/annee': ['profile', 'annee'],
};

/** Adresse d'aujourd'hui d'une page déménagée (« #/progress/records » → « #/profile/perfs ») : ce que l'administrateur y a posé, noté ou commenté la suit. */
const ANCIENNES = Object.fromEntries(Object.entries(MOVED).filter(([k]) => k.startsWith('progress/')).map(([k, v]) => [`#/${k}`, `#/${v.join('/')}`]));
export const adresseActuelle = (page) => (Object.hasOwn(ANCIENNES, page) ? ANCIENNES[page] : page);

/** Versions ratées : plus récentes que la dernière visitée, jusqu'à la version actuelle (la plus ancienne d'abord). */
/** Les petites corrections (`pour: 'admin'`) n'en font jamais partie : l'utilisateur ne voit que de vrais changements utiles. */
export const missedVersions = (news, done, now) => news.filter((n) => n.pour !== 'admin' && vnum(n.v) > vnum(done) && vnum(n.v) <= vnum(now));

/**
 * Étapes de la visite de rattrapage : toutes les versions ratées, les pages déplacées suivies, les étapes en double
 * (même page, même élément) gardées une seule fois avec le texte le plus récent. S'il y a plusieurs versions,
 * une première étape résume ce qui a été raté.
 */
export function catchUpSteps(news, done, now, { since = 0, groups = null, summary = true } = {}) {
  const missed = missedVersions(news, done, now);
  const out = [], at = new Map();
  for (const n of missed) {
    for (const st of n.steps) {
      let [tab, sub, sel, title, text] = st;
      const to = MOVED[`${tab}/${sub}`];
      if (to) { [tab, sub] = to; sel = '#main h1'; }
      const key = `${tab}/${sub}/${sel}`;
      const step = [tab, sub, sel, title, text];
      if (at.has(key)) { out[at.get(key)] = null; }
      at.set(key, out.length); out.push(step);
    }
  }
  const steps = out.filter(Boolean);
  // `groups` : les grosses mises à jour ratées (ce que voit l'utilisateur) ; sans elles, les versions ratées.
  const named = groups || missed;
  if (summary && named.length > 1) {
    const when = since ? ` (depuis le ${new Date(since).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })})` : '';
    steps.unshift(['', '', '', `🧭 ${named.length} mises à jour à rattraper${when}`, `On fait le tour de tout ce qui a changé : ${(named.length > 4 ? named.slice(-3) : named).map((n) => `« ${n.title} »`).join(', ')}${named.length > 4 ? ` et ${named.length - 3} autres` : ''}. Tu peux quitter la visite à tout moment et la reprendre dans Paramètres › Toutes les mises à jour.`]);
  }
  return steps;
}
