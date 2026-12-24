// connectivity.js — ce qui marche sans Internet, et ce qui en demande (24/12, même page que le Livre de recettes).
// Table écrite d'après le code et les essais hors connexion ; « test » nomme l'essai qui le prouve (vérifié par tests/connectivity.test.mjs).
export const FEATURES = [
  { id: 'ouvrir', name: 'Ouvrir l’app et toutes ses pages', ok: true, why: 'Après une première visite avec Internet sur cet appareil.', test: 'e2e.mjs' },
  { id: 'faire', name: 'Faire une séance', ok: true, why: 'Séries, repos, chrono et résultats. Tout est envoyé au retour d’Internet.', test: 'connectivity-e2e.mjs' },
  { id: 'creer', name: 'Créer et modifier une séance', ok: true, why: 'La création sans IA se fait sur l’appareil.', test: 'connectivity-e2e.mjs' },
  { id: 'chercher', name: 'Chercher un exercice ou une séance prête', ok: true, why: 'Tout le catalogue est gardé sur l’appareil.', test: 'connectivity-e2e.mjs' },
  { id: 'progres', name: 'Historique, progrès et planning', ok: true, why: 'Tes données déjà reçues restent lisibles et modifiables.', test: 'connectivity-e2e.mjs' },
  { id: 'mots', name: 'Mots du sport et aide', ok: true, why: 'Les explications et les réponses de l’aide sont sur l’appareil.', test: 'connectivity-e2e.mjs' },
  { id: 'ia', name: 'Les aides avec l’IA', ok: false, why: 'L’IA est en ligne. Les autres façons de créer restent disponibles.' },
  { id: 'adresse', name: 'Importer une séance depuis une adresse', ok: false, why: 'Il faut Internet pour lire la page.' },
  { id: 'commun', name: 'Bibliothèque commune, idées et messages', ok: false, why: 'Il faut Internet pour échanger avec les autres.' },
  { id: 'connecte', name: 'Applications connectées (Strava…)', ok: false, why: 'Il faut Internet pour les joindre.' },
  { id: 'synchro', name: 'Retrouver ses séances sur un autre appareil', ok: false, why: 'Il faut Internet pour envoyer et recevoir.' },
  { id: 'compte', name: 'Créer un compte ou changer de mot de passe', ok: false, why: 'Le compte est vérifié en ligne.' },
];
export const offlineList = () => FEATURES.filter((f) => f.ok);
export const onlineList = () => FEATURES.filter((f) => !f.ok);
