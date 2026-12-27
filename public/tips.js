// tips.js — 11/12 soir (Martin : « les mêmes aides que dans le site Recettes ») : petite bulle « ? » à côté d'un titre
// ou d'un choix ; un toucher montre en une ou deux phrases à quoi ça sert, un second la referme. Masquée quand
// « Niveau d'aide » = Aucun (Paramètres › Affichage). Les textes se changent pour tout le monde comme les autres
// (Administration › Modifier le site › Modifier les textes, bulle ouverte).
// Repère : NN/G, « Onboarding Tutorials vs. Contextual Help » : l'aide au moment et à l'endroit où l'on en a besoin
// est préférée aux tutoriels en cartes au démarrage.
import { h } from './ui.js';
import { ACT } from './state.js';

export const TIPS = {
  express: 'La séance la plus rapide : touche ton sport, puis « Commencer ». Durée et lieu : ceux de ta dernière séance de ce sport.',
  create: '« ＋ Créer une séance » ouvre toujours le même choix : vite (express, séance du jour), avec l’app (pas à pas, sur mesure, avec tes mots), à partir d’une séance, ou toi-même. L’app remplit d’après ton profil ; tu peux tout changer ensuite.',
  'goal-finder': 'Un objectif précis (un niveau, un chiffre, une figure, une régularité) permet à l’app d’orienter tes séances et de suivre ta progression. Le guide le calcule depuis tes propres valeurs.',
  envies: 'Tes envies générales (progresser, être plus fort, plus d’endurance…) orientent les séances proposées. Un objectif précis, lui, a une cible et une date.',
  'cp-aim': 'Le but de la séance d’aujourd’hui. Sans choix, la séance est équilibrée d’après tes objectifs.',
  'cp-time': 'Le temps total, échauffement et retour au calme compris. La séance proposée tient dans ce temps.',
  'cp-forme': 'Fatigué ou épuisé : la séance est plus courte et moins intense. En forme : un peu plus de volume.',
  'lib-ready': 'Des séances déjà construites, expliquées et classées par niveau : à lancer tout de suite, sans rien régler.',
  'lib-mine': 'Mes séances : celles que tu as créées ou gardées. Séances toutes prêtes : tout le carnet, avec la recherche et les séances partagées. Le reste : planning, exercices, chrono et calculs.',
  week: 'Tes séances de lundi à dimanche : ce qui est fait, ce qui est prévu. Touche un jour pour planifier ou noter.',
  'plan-week': 'Tes jours disponibles, les vacances ou une blessure, et une semaine proposée automatiquement d’après tout ça.',
  parcours: 'Des petits défis et bilans pour garder la motivation : saison de 4 semaines, lettre à toi-même, rapport du mois.',
};

let n = 0;
/** La bulle « ? » + son texte (caché). label : ce qu'explique la bulle (lu par les lecteurs d'écran). */
export function tip(key, label = 'cette partie') {
  const text = TIPS[key]; if (!text) return '';
  const id = `tip-${key}-${++n}`;
  return h`<button type="button" class="help-bubble" data-act="tipToggle" data-tip="${key}" aria-expanded="false" aria-controls="${id}" aria-label="Aide : ${label}">?</button><span class="help-bubble-text" id="${id}" role="note" hidden>${text}</span>`;
}
ACT.tipToggle = (el) => {
  const box = document.getElementById(el.getAttribute('aria-controls')); if (!box) return;
  const open = box.hidden; box.hidden = !open; el.setAttribute('aria-expanded', String(open));
};
