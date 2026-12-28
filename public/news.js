// news.js — visite des nouveautés : après une mise à jour, une courte visite (même principe que la visite guidée)
// montre seulement ce qui a changé et qu'il faut savoir. Chaque version ajoute ses étapes ici.
// Étape : [onglet, sous-page, sélecteur de l'élément (ou '' pour une bulle au centre), titre, texte].
import { APP_VERSION, ls } from './state.js';
import { catchUpSteps, missedVersions, vnum } from './catchup.js';

export const NEWS = [
  // 28/12 (Martin) : seule la dernière mise à jour garde sa visite. Les anciennes sont résumées dans GROSSES, lues dans
  // l'administration (Mises en ligne). À la version suivante : remplacer cette fiche, ou la compléter si rien n'est encore en ligne.
  { v:'8.83.0', pour: 'tous', date:'2026-12-28', title:'Un site mieux rangé, sujet par sujet', why:'Le plus utile d’abord, le détail si tu le demandes. Rien de ce que tu as enregistré n’a été enlevé.', steps:[
    ['home', 'dash', '.jour', '▶ Ta séance du jour', '« Lancer » la démarre tout de suite. « Autre idée » en propose une autre. Dessous : noter ce que tu as fait, puis ta semaine.'],
    ['library', 'home', '#main .portes', '📚 Six portes pour trouver', 'Escalade, renforcement, course, étirements, salle ou programme. Planning, chrono et calculs sont dessous. Quand tu crées une séance, un curseur dit combien elle change de tes dernières.'],
    ['profile', 'home', '#main', '👤 Un sujet, tout dedans', 'Objectifs, corps, sports, journal, et ce que l’app sait de toi. Ton dernier chiffre et ta courbe se voient sur la carte.'],
    ['settings', 'main', '#main .setmenu', '⚙️ Des réglages courts', 'Tu vois ton réglage dans la ligne. Le texte est un peu plus petit : tu peux l’agrandir dans Affichage. L’aide se cherche et se range par sujet. Pendant une séance, la barre du bas reste en place : précédent, avancement, suivant.'],
  ] },
];

// Ordre croissant des versions : « la plus récente » et « la dernière version » en dépendent.
NEWS.sort((a, b) => vnum(a.v) - vnum(b.v));

/** Grosses mises à jour (rangement n° 2, étape 4, §3.7) : ce que voit l'utilisateur. Une grosse mise à jour regroupe
 *  les versions jusqu'à `upTo` (depuis la grosse précédente), au plus 7 points, seulement de vrais changements utiles.
 *  Les petites corrections (`pour: 'admin'`) n'y paraissent jamais : l'administrateur les lit dans le journal. */
export const GROSSES = [
  { id: 'g1', upTo: '8.14.0', date: '2026-10-01', title: 'Les débuts : séances sur mesure, assistant, visite guidée', why: 'Les bases de l’app : créer et suivre tes séances, avec de l’aide pour comprendre.', points: [
    'Un générateur de séances qui explique ses choix',
    'Un questionnaire de profil, un mode invité et l’installation comme une vraie appli',
    'Un assistant qui prépare la fiche d’un exercice',
    'Une visite guidée de l’app',
    'Un minuteur, un carnet d’escalade, un programme et des rappels',
    'Une loupe pour tout trouver',
    'Tes idées pour tout le monde, et une app qui se modifie sans code'] },
  { id: 'g2', upTo: '8.26.0', date: '2026-10-13', title: 'Séances multi-sports, et créer à ta façon', why: 'Une séance peut mêler plusieurs sports, et l’app s’adapte à l’aide que tu veux.', points: [
    'Séances multi-sports, fusion, rangement et modification de plusieurs séances à la fois',
    'Structurer ta séance d’escalade',
    '« Surprends-moi » : tu dis ce que tu veux, l’app choisit',
    'Trois niveaux d’aide, à toi de choisir',
    'Une seule façon de créer une séance',
    'Tous les sports se règlent comme l’escalade',
    'Des séances structurées avec leurs explications'] },
  { id: 'g3', upTo: '8.35.0', date: '2026-10-10', title: 'Un vrai coach, ta salle, tes objectifs, ton chrono', why: 'L’app te suit du début à la fin de la séance et s’adapte à ton quotidien.', points: [
    'Construire ta séance réglage par réglage, simple d’abord, précis si tu veux',
    'Tes objectifs et ta silhouette',
    'Un vrai coach, du début à la fin',
    'Ta salle, tes moments, ta séance sans limite',
    'Des séances mieux organisées, une app à ton image',
    'Un vrai chrono et tes propres choix',
    'Tes phases, tes étirements et des sources'] },
  { id: 'g4', upTo: '8.43.0', date: '2026-12-12', title: 'Un site plus simple, qui te guide', why: 'Tout est mieux rangé, les boutons disent où ils mènent, et les mises à jour arrivent seules.', points: [
    'Un site mieux rangé, des boutons qui disent où ils mènent',
    'Les mises à jour se font toutes seules',
    '« Proposer ma séance » tient vraiment ta durée',
    'Des objectifs chiffrés et des cotations',
    'Encore plus de séances essayées',
    'Organiser une page en la touchant'] },
  { id: 'g5', upTo: '8.50.0', date: '2026-12-17', title: 'Vérification complète : textes, unités, sources, assistant', why: 'Un contrôle de tout le site a corrigé ce qui gênait.', points: [
    'Textes plus lisibles en thème clair',
    'Tes unités (livres et miles) partout, poids et taille compris',
    'Durées de séances justes, séances prêtes plus justes (échauffement, retour au calme, niveau)',
    'Des sources plus sûres, et un rappel que ce ne sont pas des avis médicaux',
    'Chaque chose à un seul endroit, avec des noms plus clairs',
    'L’assistant partout, qui répond d’abord avec l’aide de l’app']},
  { id: 'g6', upTo: '8.55.0', date: '2026-12-23', title: 'Un site rangé en grandes fonctions', why: 'Chaque grande fonction ouvre un choix trié en catégories : plus de longues pages à défiler.', points: [
    'Un seul bouton « Créer une séance », un accueil plus court',
    'Affichage en 6 rubriques, Mon corps en 5 rubriques',
    'Progrès et Séances rangés en 3 groupes',
    'Un carnet de séances simple : le sport, le niveau, puis la liste',
    'Toucher « Progrès » ouvre toujours son accueil',
    'Mises à jour regroupées : tu vois seulement les vrais changements depuis ta dernière visite'] },
  { id: 'g7', upTo: '8.83.0', date: '2026-12-28', title: 'Un sujet, tout dedans', why: 'Chaque page montre d’abord l’essentiel. Le détail s’ouvre d’un toucher.', points: [
    'Ta séance du jour se lance en un toucher depuis l’accueil',
    'Séances : six portes, puis la bonne liste',
    'Profil et progrès : cinq cartes avec ton dernier chiffre et ta courbe',
    'Pendant la séance : barre du bas fixe, haut allégé, ressenti seulement si tu veux',
    'Le matériel d’une salle se règle à un seul endroit : la fiche du lieu',
    'Escalade : numéros sur la photo d’un projet, secteurs, deux côtés à comparer, contrôle à deux',
    'Tes séances s’impriment, tes notes se dictent',
    'Réglages plus courts, textes plus petits, « Ma couleur » en un seul bouton'] },
];
/** Début (exclu) d'une grosse mise à jour : la fin de la précédente. */
const groupFrom = (g) => GROSSES[GROSSES.indexOf(g) - 1]?.upTo || '0';
/** Les anciennes (sans visite) : l'administrateur les relit dans « Mises en ligne ». */
export const ANCIENNES = GROSSES.slice(0, -1);
/** La dernière grosse mise à jour si elle n'a pas été vue, plus un groupe « Nouveautés récentes » pour les versions
 *  utiles publiées depuis (rien n'est caché en attendant la suivante). Les plus anciennes ne sont plus rattrapées. */
export function missedGroups(done = ls.get(KEY, '0'), now = APP_VERSION) {
  const out = GROSSES.slice(-1).filter((g) => vnum(g.upTo) > vnum(done) && vnum(groupFrom(g)) < vnum(now));
  const last = GROSSES.at(-1)?.upTo || '0';
  const recent = NEWS.filter((n) => n.pour !== 'admin' && vnum(n.v) > vnum(last) && vnum(n.v) > vnum(done) && vnum(n.v) <= vnum(now));
  if (recent.length) out.push({ id: 'recent', upTo: recent.at(-1).v, date: recent.at(-1).date, title: 'Nouveautés récentes', why: 'Depuis la dernière grosse mise à jour.', points: recent.slice(-7).map((n) => n.title) });
  return out;
}
/** Dernière grosse mise à jour connue (pour « la dernière nouveauté » quand il n'y a rien de raté). */
export const latestGroup = () => missedGroups('0', APP_VERSION).at(-1) || null;
/** Étapes de la visite d'une grosse mise à jour (ses versions utiles, sans résumé). */
export function groupSteps(g) {
  const from = g.id === 'recent' ? GROSSES.at(-1)?.upTo || '0' : groupFrom(g);
  return catchUpSteps(NEWS, from, g.upTo, { summary: false });
}

const KEY = 'sea:news-toured';
const num = (v) => String(v || '0').split('.').map((x) => Number(x) || 0).reduce((t, x) => t * 1000 + x, 0);

/** Moment de chaque version (midi, heure locale), jamais plus tardif que celui de la version suivante : les 8.15 à 8.26
 *  portaient des dates postérieures à la 8.27, et passaient « nouvelles » pour un nouveau compte, en tête de liste. */
export function newsDates() {
  const at = {}; let next = Infinity;
  for (const n of NEWS.slice().reverse()) { next = Math.min(new Date((n.date || '2026-09-27') + 'T12:00:00').getTime(), next - 1); at[n.v] = next; }
  return at;
}
export function pendingNews() { return catchUpSteps(NEWS, ls.get(KEY, '0'), APP_VERSION, { since: ls.get(KEY + '-at', 0), groups: missedGroups() }); }
/** Versions ratées depuis la dernière visite (la plus ancienne d'abord). */
export const missedNews = () => missedVersions(NEWS, ls.get(KEY, '0'), APP_VERSION);
/** Étapes de la dernière version (pour « Revoir les nouveautés »). */
export const latestNews = () => NEWS.filter((n) => n.pour !== 'admin' && num(n.v) <= num(APP_VERSION)).at(-1)?.steps || [];
export const markNewsToured = () => { ls.set(KEY, APP_VERSION); ls.set(KEY + '-at', Date.now()); };
/** Première utilisation de l'appareil : rien de « nouveau » à montrer (la visite complète s'en charge).
 *  Appareil déjà utilisé avant l'arrivée de cette visite (il a déjà vu une version du site) : nouveautés depuis la 8.3.
 *  8.35 : un compte connecté ne suffit plus à le croire (le compte peut être tout neuf) ; sinon, au rechargement
 *  suivant, un nouveau compte voyait « 40 mises à jour depuis ta dernière visite ». */
export function initNews() {
  if (ls.get(KEY, null) !== null) return;
  if (ls.get('sea:seen-build', null)) ls.set(KEY, '8.2.9'); else markNewsToured();
}
