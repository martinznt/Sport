# Ergonomie du site Sport — analyse et corrections du 11 décembre 2026 (version 8.42.0)

Demande de Martin (11/12, 20 h 04) : les mêmes aides que le site Recettes ; analyser toute l'ergonomie ; que
l'utilisateur ait le moins possible à réfléchir et à remplir ; être guidé pour trouver ses objectifs et ses séances ;
barre du bas sans vide à droite ; plus rien « à dérouler pour savoir ce qu'il y a dedans » ; regrouper en grandes
fonctions avec les petites dedans (comme les Paramètres : 7 rubriques) ; Administration bien mieux rangée ; les
administrateurs doivent pouvoir tout modifier.

Légende : **V** vérifié (code lu, test exécuté) · **R** rapporté (résumé d'une source que je n'ai pas pu ouvrir) · **H** hypothèse.

## 1. Méthode

1. 73 captures du site en local (vrai `worker.js`, écran 360 × 800, compte neuf puis administrateur), avant et après.
2. Relevé automatique des blocs « à dérouler » (`<details>`) et des titres de chaque page (46 pages + 15 pages admin).
3. Lecture des aides du Livre de recettes (`public/js/ui/home.js` « Pour commencer », `display-seg.js` bulles « ? »,
   `gohint.js`, `pagetour.js`) pour reprendre les mêmes.
4. Sources d'ergonomie (ci-dessous), puis corrections, puis un test navigateur qui échoue sans elles.

## 2. Sources

| Source | Ce qu'elle dit (utile ici) | Niveau |
|---|---|---|
| NN/G, « Progressive Disclosure » — https://www.nngroup.com/articles/progressive-disclosure/ | Peu d'options d'abord, le reste sur un 2e niveau ; le passage au 2e niveau doit être évident et bien nommé. | R (site bloqué depuis l'environnement ; résumé du moteur de recherche) |
| NN/G, « Mobile Tutorials: Wasted Effort or Efficiency Boost? » — https://www.nngroup.com/articles/mobile-tutorials/ | 70 personnes, 4 applis : les tutoriels en cartes n'améliorent pas la réussite (91 % contre 94 %, non significatif) et font paraître l'appli plus difficile ; préférer l'aide contextuelle. | R |
| NN/G, « Onboarding Tutorials vs. Contextual Help » — https://www.nngroup.com/articles/onboarding-tutorials/ | L'aide au moment et à l'endroit du besoin est préférée. | R |
| NN/G, « Wizards: Definition and Design Recommendations » — https://www.nngroup.com/articles/wizards/ | Assistants pour les tâches rares ou les débutants ; étapes numérotées, ordre fixe, retour possible, boutons qui disent où ils mènent. | R |
| NN/G, « The Power of Defaults » et « EAS framework » — https://www.nngroup.com/articles/the-power-of-defaults/ | Pré-remplir avec la valeur probable ; se souvenir des choix précédents ; un mauvais défaut induit en erreur. | R |
| Android / Material 3, barre de navigation — https://developer.android.com/develop/ui/compose/components/navigation-bar et SAP Fiori (reprise de M3) | 3 à 5 destinations d'égale importance ; sur téléphone la barre occupe toute la largeur, éléments répartis également. | R |
| W3C, WCAG 2.2, 2.5.8 « Target Size (Minimum) » — https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html | Cible tactile d'au moins 24 × 24 px (ou espacement équivalent). | V (page lue) |
| W3C, WCAG 2.2, 3.2.6 « Consistent Help » — https://www.w3.org/WAI/WCAG22/Understanding/consistent-help.html | Les aides répétées restent dans le même ordre d'une page à l'autre. | V (page lue) |

Le site NN/G et le site Material Design (m3.material.io) sont bloqués par le réseau de l'environnement : leurs
chiffres sont rapportés d'après les résumés du moteur de recherche, à relire si le réseau est ouvert.

## 3. Défauts trouvés (avant) et ce qui a été fait

| # | Défaut (V, captures avant) | Correction (8.42.0) |
|---|---|---|
| 1 | Barre du bas : 5 colonnes prévues pour 4 onglets → vide à droite | Autant de colonnes égales que d'onglets (`style.css`) |
| 2 | Séances : « Programmes et outils spécialisés » à dérouler (cachait la salle de sport et la recherche) ; « Créer une séance » absent de la page | « ＋ Créer une séance » en tête + 3 rubriques visibles : Mes séances · Séances prêtes à lancer · Exercices et recherche |
| 3 | Accueil : 8 façons de créer, dont « Sport et durée » (doublon exact de « Créer une séance ») et « Autres façons de créer » à dérouler | 1 bouton principal « Créer une séance » (l’app prépare tout), puis « Séance prête » / « Je l'écris moi-même », puis 3 petits choix visibles |
| 4 | Planning : « Programmes, disponibilités et autres outils » à dérouler ; fiche du jour avec 2 blocs à dérouler | 2 rubriques visibles (Organiser ma semaine · Agenda du téléphone et partage) ; fiche du jour : 2 boutons qui ouvrent chacun leur formulaire |
| 5 | « Décrire mon envie » : sport et lieu cachés dans un bloc à dérouler | Visibles |
| 6 | Administration : 20 lignes en 5 groupes, « Maintenance » et « Mode maintenance » confondables | 6 grandes rubriques (Membres et accès · Messages des membres · Contenu · Modifier le site · IA · Technique et sauvegardes) ; « Maintenance » renommé « Pistes de correction » ; recherche gardée en haut |
| 7 | Objectifs : 2 boutons « Ajouter un objectif », envies et objectifs précis mélangés, aucun guide | « 🧭 Trouver mon objectif » en 3 étapes (envies → tests de départ facultatifs → objectifs calculés depuis tes valeurs, un toucher pour ajouter) ; « Je sais déjà ce que je veux » ; envies en dessous |
| 8 | Aucune carte « Pour commencer » (Recettes en a une) | 4 étapes qui se cochent toutes seules (profil, objectif, 1re séance, la faire) ; masquable ; absente si Niveau d'aide = Aucun |
| 9 | Pas de bulles « ? » (Recettes en a) | Bulles sur l'express, Créer ma séance, Objectifs, envies, but / temps / forme de la création, rubriques de Séances, Planning, Mon parcours ; cible 26 px (WCAG 2.5.8) ; textes modifiables par les admins (Modifier les textes) |
| 10 | En-tête : le mot « Assistant » coupé (« Assistai ») | Le bouton garde sa largeur |
| 12 | Les admins ne pouvaient pas changer la barre du bas | « 🧭 Barre du bas » : ordre, nom, icône, pour tous, annulable (type de contenu additif `tabs`) |
| 11 | Records et mesures : titre en double, 2 boutons « Noter un résultat », tests de départ seulement par un lien | Doublons retirés ; « ▶ Faire les tests guidés » directement |

## 4. Ce qui reste volontairement « à déplier » (et pourquoi)

- Création de séance › « ⚙️ Autres sports, lieux et horaires » : options rarement utiles, titre qui dit ce qu'il y a
  dedans (NN/G, divulgation progressive). Ouvert d'office dès qu'une de ces options est utilisée.
- Paramètres › Affichage : 3 sous-parties titrées (Martin a validé les Paramètres actuels le 11/12).
- Explications « Pourquoi ? / Comment faire le test ? » et questions de l'aide : du texte d'explication, pas des fonctions.
- Carnet de séances : « Voir les N autres séances » (le titre dit combien).

## 5. Ce que les administrateurs peuvent modifier sans code (V, code lu)

Textes de n'importe quelle page (Modifier les textes), mise en page de chaque page pour tous (ordre, taille, blocs
masqués, raccourcis du haut), raccourcis d'une page vers une autre, annonces avec notification, icône de l'appli,
exercices, séances prêtes, intentions par sport, questions de l'aide et sources, cotations et styles, réglages des
nouveaux comptes, rôles, fonctions coupées par compte, mode maintenance. Chaque changement « pour tout le monde » est
annulable dans « Tout ce qui a été modifié ». **Ajouté le 11/12 soir** : « 🧭 Barre du bas » (Modifier le site) : ordre, nom
et icône des 4 onglets pour tout le monde (les 4 restent toujours présents), avec « Remettre la barre d’origine ».

## 6. Preuves

- `tests/ergonomie-e2e.mjs` (8 parcours, 360 px) ; `tests/guidance.test.mjs` (6) ; `tests/admin-clarity-e2e.mjs` (6 rubriques, 23 outils, chacun une seule fois).
- Tests adaptés au nouveau rangement (même vérification, nouveau chemin) : `e2e.mjs`, `admin-search-e2e.mjs`,
  `assistant-ui-e2e.mjs`, `availability-e2e.mjs`, `experience-e2e.mjs`, `navigation-coach-e2e.mjs`.
