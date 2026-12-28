// ma-facon.js — « À ma façon » (25/12/2026, idées C01, C02, C03, C06, C07 choisies par Martin) : mes dessins, mon écriture, mes photos,
// à une main, mon accueil. Les pages et les règles (mien*.js) sont les mêmes fichiers que dans Recettes ; ici, ce qui est propre à Sport.
import { h, toast, esc, raw, ICONS, miennes } from './ui.js';
import { S, ACT, CHG, api, go, itemsOf } from './state.js';
import { sain, reunir, dessins, choix } from './mien.js';
import { chemin } from './mien-trait.js';
import { appliquer, monterMien, PAGES_MIEN } from './mien-ui.js';
import { photoAvecCadre } from './photo-cadre.js';
import { DESSINS } from './traits-data.js';
import { remplacer } from './traits.js';

const cle = () => `sea:mien:${S.user?.id || ''}`;
let etat = sain(null), aEnvoyer = false, pour = null, minuterie = 0, envoi = null;
const garder = () => { try { localStorage.setItem(cle(), JSON.stringify({ etat, aEnvoyer })); return true; } catch { return false; } };
const surLeCompte = () => !!S.user && !S.user.guest;
/** L'état d'aujourd'hui, pour les autres pages. */
/** « À ma façon » a été retiré (28/12, Martin) : dessins, écriture, une main, teinte, cadre photo et accueil par moment ne s'appliquent plus ;
 *  ce qui a été choisi reste gardé (rien n'est effacé) mais n'a plus d'effet. Seuls « Ma journée » et « Mon année » lisent encore l'état. */
const RETIRES = ['main', 'mainEnCours', 'tirer', 'teinte', 'ecriture', 'ecritureOu', 'cadre', 'moments', 'moment', 'retenir'];
export const monEtat = () => { const e = sain(etat); for (const k of RETIRES) delete e.choix[k]; e.dessins = {}; e.ecritures = {}; e.choix.cadre = { v: 'non', at: 0 }; return e; };

/* ───── Les petits dessins de l'appli : ceux des textes (traits-data.js) et ceux des onglets (ui.js) ───── */
const NOMS = { 'menu-home': 'Accueil', 'menu-library': 'Séances', 'menu-progress': 'Profil et progrès', 'menu-profile': 'Profil et progrès', 'menu-settings': 'Paramètres', 'menu-cal': 'Planning', 'menu-search': 'Chercher', 'menu-timer': 'Chrono',
  dumbbell: 'Musculation', mountain: 'Escalade', 'biceps-flexed': 'Force', 'person-standing': 'Au poids du corps', 'chevrons-right': 'Course', waves: 'Natation', bike: 'Vélo', 'flower-2': 'Souplesse', footprints: 'Jambes et pas', target: 'Objectif', flame: 'Série en cours', trophy: 'Record', medal: 'Médaille', 'trending-up': 'En progrès', 'trending-down': 'En baisse', 'chart-column': 'Chiffres', zap: 'Énergie', heart: 'Cœur', 'battery-medium': 'Forme du jour', brain: 'Réfléchir', moon: 'Repos et sommeil', bandage: 'À ménager', stethoscope: 'Santé', timer: 'Durée', clock: 'Heure', hourglass: 'Attendre', 'alarm-clock': 'Réveil', calendar: 'Calendrier', 'notebook-pen': 'Note', pencil: 'Écrire', 'clipboard-list': 'Consignes', library: 'Mes séances', 'book-open': 'Carnet', compass: 'Se repérer', 'map-pin': 'Lieu', lightbulb: 'Idée', puzzle: 'Morceaux', 'wand-sparkles': 'Proposé', sparkle: 'Nouveau', dices: 'Au hasard', repeat: 'Refaire', 'refresh-cw': 'Actualiser', shuffle: 'Mélanger', users: 'À plusieurs', user: 'Moi', hand: 'Bonjour', smile: 'Facile', frown: 'Difficile', meh: 'Moyen', 'thumbs-up': 'J’aime', 'thumbs-down': 'Je n’aime pas', star: 'Favori', 'party-popper': 'Bravo', rocket: 'C’est parti', sprout: 'Débuter', search: 'Loupe', save: 'Enregistrer', 'trash-2': 'Supprimer', archive: 'Archives', download: 'Recevoir', upload: 'Envoyer', printer: 'Imprimer', link: 'Lien', paperclip: 'Joindre', camera: 'Photo', image: 'Image', clapperboard: 'Vidéo', bell: 'Rappel', 'bell-off': 'Sans rappel', megaphone: 'Annonce', 'message-circle': 'Discuter', mail: 'Message', bot: 'Assistant', palette: 'Couleurs', type: 'Taille du texte', eye: 'Voir', 'eye-off': 'Cacher', lock: 'Privé', key: 'Mot de passe', shield: 'Administration', settings: 'Outils', 'sliders-horizontal': 'Régler', smartphone: 'Téléphone', laptop: 'Ordinateur', wifi: 'Avec Internet', 'wifi-off': 'Sans Internet', 'circle-check': 'Fait', 'triangle-alert': 'Attention', 'circle-help': 'Question', info: 'Aide', ban: 'Interdit', flag: 'Arrivée', house: 'Maison', building: 'Salle', 'brick-wall': 'Pan', trees: 'Dehors', sun: 'Soleil', wind: 'Souffle', droplet: 'Eau', utensils: 'Manger', backpack: 'Sac', briefcase: 'Matériel', scale: 'Poids', ruler: 'Mesure', bone: 'Os et articulations', pointer: 'Toucher', pause: 'Pause', music: 'Musique', mic: 'Micro', 'volume-2': 'Son', 'volume-x': 'Sans son' };
const formes = (k) => () => { const t = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); t.innerHTML = k.startsWith('menu-') ? `<path d="${ICONS[k.slice(5)]}"/>` : DESSINS[k] || ''; return [...t.children]; };
function poser() {
  const miens = dessins(monEtat()).map((d) => [d.k, `<path d="${esc(chemin(d.d))}" fill="${d.c || '#000'}" fill-rule="evenodd" stroke="none"/>`, d.c || '']);
  miennes(new Map(miens.filter(([k]) => k.startsWith('menu-')).map(([k, t, c]) => [k.slice(5), c ? t : t.replace('fill="#000"', 'fill="currentColor"')])));
  remplacer(new Map(miens.filter(([k]) => !k.startsWith('menu-')).map(([k, t, c]) => [k, { t, c }])));
  appliquer(monEtat()).catch(() => {});
}
export function changer(suivant) {
  // Les pages encore là (journée, année) changent leurs propres choix à partir de l'état effectif : les réglages retirés restent tels qu'ils étaient gardés.
  const x = sain(suivant); for (const k of RETIRES) { if (etat.choix[k]) x.choix[k] = etat.choix[k]; else delete x.choix[k]; } x.dessins = etat.dessins; x.ecritures = etat.ecritures;
  etat = sain(x); aEnvoyer = surLeCompte(); if (!garder()) toast('Plus de place sur cet appareil : ce choix sera perdu en fermant l’appli.', 4000, 'bad');
  poser(); clearTimeout(minuterie); if (aEnvoyer) minuterie = setTimeout(envoyer, 700);
}
async function envoyer() {
  if (!aEnvoyer || envoi || !surLeCompte()) return; const qui = cle(), parti = JSON.stringify(etat); let encore = false;
  envoi = api('PUT', '/api/mien', { etat });
  try { const r = await envoi; if (qui !== cle()) return; if (JSON.stringify(etat) === parti) aEnvoyer = false; else encore = true; etat = reunir(etat, r.etat); garder(); poser(); } catch (e) { if (!e.offline && navigator.onLine !== false && e.status !== 401) toast(e.message, 4000, 'bad'); /* gardé ici, renvoyé plus tard */ } finally { envoi = null; if (encore) minuterie = setTimeout(envoyer, 700); }
}
/** Appelé à chaque affichage : ne fait quelque chose que si le compte a changé. */
export async function suivreCompte() {
  const qui = cle(); if (qui === pour) return; pour = qui; clearTimeout(minuterie); let lu = null; try { lu = JSON.parse(localStorage.getItem(qui) || 'null'); } catch { lu = null; }
  etat = sain(lu?.etat); aEnvoyer = !!lu?.aEnvoyer && surLeCompte(); poser(); if (!surLeCompte()) return;
  try { const r = await api('GET', '/api/mien', undefined, { quiet401: true }); if (qui !== cle()) return; etat = reunir(etat, r.etat); garder(); poser(); poserBlocs(); } catch { /* hors connexion : la copie de l'appareil suffit */ }
  envoyer();
}
addEventListener('online', envoyer);

/* ───── Les pages sont dessinées en texte par l'app ; ces outils vivent dans un bloc gardé en mémoire et replacé à chaque affichage ───── */
const FABRIQUES = new Map(), vivants = new Map();
/** Un bloc vivant. `f(boite)` le construit et rend { redessine?, quitter? }. */
export function bloc(nom, f) { FABRIQUES.set(nom, f); return h`<div data-bloc-vivant="${nom}"></div>`; }
export function poserBlocs() {
  const vus = new Set();
  for (const ici of document.querySelectorAll('[data-bloc-vivant]')) {
    const nom = ici.dataset.blocVivant, k = `${S.user?.id}:${nom}`; vus.add(k); if (ici.firstChild) { continue; }
    const v = vivants.get(k); if (v) { ici.append(v.boite); v.outil?.redessine?.(); continue; }
    const boite = document.createElement('div'); ici.append(boite); vivants.set(k, { boite, outil: FABRIQUES.get(nom)?.(boite) });
  }
  for (const [k, v] of vivants) if (!vus.has(k)) { v.outil?.quitter?.(); vivants.delete(k); }
}

/* ───── Le cadre au moment de la photo ───── */
const AIDE = { photoAdd: 'Toujours la même distance, la même pose et la même lumière.', def: 'De face, à 2 m (6,5 pi). Le mur dans le cadre.', mediaPhoto: 'Ce que tu veux garder, dans le rond.' };
/** Bouton « avec le cadre » : la photo passe ensuite par le même chemin que l'image choisie à la main. */
export const boutonCadre = (action, id = '') => (choix(monEtat(), 'cadre') === 'non' ? '' : h`<button type="button" class="btn sm" data-act="photoCadre" data-pour="${action}"${raw(id ? ` data-id="${esc(id)}"` : '')}>📷 Avec le cadre</button>`);
ACT.photoCadre = async (b) => { const action = b.dataset.pour, id = b.dataset.id || ''; if (!CHG[action]) return; const f = await photoAvecCadre({ aide: AIDE[action] || AIDE.def }); if (f) CHG[action]({ files: [f], dataset: { id }, value: '' }); };
