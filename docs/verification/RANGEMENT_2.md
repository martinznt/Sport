# Rangement n° 2 de Sport : de grandes fonctions, puis un choix (comme Recettes)

- Dépôt `martinznt/Sport`, `main` au SHA `330338f` + lot 7 (`#51`, version 8.50.0). Date : 17/12/2026, 18 h.
- Demande de Martin (17/12, 17 h 55, mot à mot) : « je veux surtout que ce soit rangé dans des fonctionnalités générales,
  genre en cliquant sur créer une séance il y a le choix entre express, séance du jour etc. et je veux ce système un peu
  partout, un peu comme dans le site Recettes […] il n'y a jamais 15 réglages à défiler, c'est trié en catégories ».
- **Rien n'est codé.** Ce plan attend l'accord de Martin.

Repères : **V** = vu (visite automatique des 79 pages, comptes membre et admin, 360 × 800, ou code lu) ; **H** = proposition.

## 1. La règle (reprise de Recettes)

Recettes range ainsi (V, `docs/verification/RANGEMENT_AVANT_APRES.md` du Livre, §2) : « Ajouter » ouvre 4 groupes
(Écrire, Importer, Avec l'assistant, S'inspirer) ; Paramètres = 7 lignes ; Administration = 6 groupes, un groupe = une page.

Pour Sport, même règle (H) :
1. **Une fonction = un bouton = un nom**, au même endroit partout.
2. **Au plus 7 choix visibles** sur un écran. Au-delà : des catégories, et chaque catégorie s'ouvre.
3. **Les réglages sont rangés en rubriques** : une rubrique = une page courte, jamais une longue page à défiler.
4. Rien n'est supprimé : chaque fonction garde sa place, seulement mieux rangée. Aucune donnée ne change.

## 2. Les écrans trop chargés aujourd'hui (V, nombre de boutons visibles, compte membre)

| Écran | Boutons | Problème |
|---|---|---|
| Carnet de séances | 120 | Tous les filtres et toutes les séances d'un coup ; annonce 513 séances, en montre 132 (filtre « Adapté à moi » déjà choisi) |
| Toutes les mises à jour | 57 | Toute l'histoire du site d'un coup |
| Mon corps et mes préférences | 43 | Mesures, forme, muscles (deux fois), préférences, douleurs sur une seule page |
| Planning | 42 | — |
| Séance sur mesure | 37 | — |
| Créer une séance (pas à pas) | 33 | — |
| Étirements | 30 | — |
| Affichage | 28 | Thème, 4 réglages d'accessibilité, 6 ambiances, 7 couleurs… sur une page |
| Accueil | 20 | Deux cartes pour créer (« Séance express » et « Créer ma séance » avec 5 boutons) |
| Progrès | 11 | 11 cartes au même niveau |

Créer une séance : **6 noms différents** aujourd'hui (V) : « ＋ Nouvelle séance », « ＋ Créer une séance », « Créer ma séance »,
« Séance express », « Me proposer une séance », « Faire la séance du jour ». Le choix proposé change selon la page
(Accueil : 5 choix ; Séances : 6 choix, pas les mêmes).

## 3. Le plan, entrée par entrée (H)

### 3.1 « Créer une séance » : UN bouton, partout le même choix

Le même bouton « ＋ Créer une séance » sur l'Accueil, dans Séances et dans le Journal. Il ouvre toujours ce choix, en 4 groupes
(comme « Ajouter » de Recettes) :

| Groupe | Choix |
|---|---|
| **Vite** | ⚡ Séance express · 🎯 Séance du jour (l'app la propose) |
| **Avec l'app** | ✨ Pas à pas (6 étapes) · 🎛️ Je règle chaque étape (séance sur mesure) · 💬 Décrire mon envie |
| **Partir d'une séance** | 📖 Séance prête du carnet · 🌍 Séance partagée · 🔀 Fusionner deux séances |
| **Moi-même** | ✍️ Page blanche · 📋 Coller un texte · 👥 Séance à plusieurs |

« Reprendre ma séance en cours » reste en haut quand un brouillon existe. L'Accueil n'a plus qu'une carte pour créer.

### 3.2 Accueil

Ma prochaine séance · ＋ Créer une séance · Pour commencer (tant que ce n'est pas fini) · Mes raccourcis · le reste dans
« Tout l'accueil ». Au plus 7 blocs.

### 3.3 Séances (3 groupes, déjà presque fait)

- **Mes séances** : Mes séances · Mes phases · Ma salle de sport
- **Trouver une séance** : Carnet de séances · Séances partagées · Chercher
- **Exercices et étirements** : Exercices · Étirements

**Carnet** : d'abord le choix du sport (6 tuiles), puis le niveau (3), puis la liste ; les filtres restent dans « Filtres »
fermé. Un seul nombre : « 132 séances pour toi · 513 en tout ».

### 3.4 Progrès (3 groupes au lieu de 11 cartes)

- **Mon suivi** : Journal · Records et mesures · Avant / après · Photos de progrès
- **Comprendre** : Mon bilan physique · Mon analyse (avec « Pourquoi ces conseils » dedans, question Q3)
- **Me motiver** : Lancer une saison · Lettre à moi-même · Mon année en sport · Rapport du mois

Toucher « Progrès » ouvre toujours cet accueil (aujourd'hui, il rouvre la dernière sous-page : H-14).

### 3.5 Profil › Mon corps (5 rubriques au lieu d'une longue page)

Mes mesures (âge, taille, poids, pesées) · Ma forme (forme, souffle, quotidien) · Ce que je veux changer (une seule liste de
muscles, question Q2) · Mes préférences (aime, évite) · Douleurs à ménager.

### 3.6 Paramètres › Affichage (6 rubriques, une page chacune)

Clair ou sombre et taille du texte · Accessibilité (lecture facile, gros boutons, contraste, daltonisme) · Couleurs et ambiance ·
Aide et unités · Pendant la séance · Organiser mes écrans.

### 3.7 Mises à jour : de grosses mises à jour, approuvées par l'admin (décision de Martin, 17/12 18 h 08)

Mots de Martin : « regrouper en grosses mises à jour avec les vrais changements globaux » ; « le site ne doit pas être mis à
jour si l'admin n'a pas approuvé la mise en ligne » ; « les utilisateurs doivent juste voir ce qui a changé depuis leur
dernière connexion » ; « pas dans le guide toutes les petites corrections d'un truc qui ne marchait pas ».

1. **Mise en ligne approuvée** (voir le choix A/B dans le fil) : une fusion dans `main` ne met plus le site en ligne ;
   elle part sur l'adresse d'essai. Le site change seulement quand l'admin approuve la mise en ligne.
2. **Chaque nouveauté est classée** dans `news.js` : `pour: 'tous'` (un vrai changement qui sert à l'utilisateur) ou
   `pour: 'admin'` (petite correction, détail technique). Un test refuse une nouveauté sans classement.
3. **Une mise en ligne = une grosse mise à jour** : toutes les nouveautés `tous` depuis la mise en ligne précédente sont
   regroupées sous un seul titre, avec au plus 7 points.
4. **L'utilisateur voit seulement « Depuis ta dernière visite »** : les grosses mises à jour qu'il a ratées, et leur visite
   guidée. Les petites corrections n'apparaissent jamais dans le guide ni dans la visite.
5. **L'admin garde tout** : « Journal des changements » dans Administration › Données et sauvegardes, avec les petites corrections.
6. Les anciennes nouveautés (avant 8.51) sont regroupées à la main en quelques grosses mises à jour.

### 3.8 Écrans longs restants (Planning, Séance sur mesure, Pas à pas, Étirements)

Même règle, écran par écran, dans un second temps : chaque écran découpé en étapes ou en rubriques de 7 choix au plus.

## 4. Doublons corrigés en même temps (V, liste du 17/12 à 17 h 55)

Un seul nombre pour le carnet ; « Mes phases » et « Records » à un seul endroit (l'autre adresse mène au même écran) ;
un seul bouton d'import GPX/TCX ; filtres nommés (« Tous les sports », « Tous les niveaux », « Toutes les durées »).

## 5. Comment ce sera vérifié

- Un test automatique compte les choix visibles de **chaque** écran à 360 px : il échoue au-delà de 7 par groupe.
- Un test vérifie que « Créer une séance » ouvre le même choix depuis l'Accueil, Séances et le Journal.
- Les anciennes adresses mènent toujours au bon écran (aucun lien cassé).
- Les tests existants restent verts ; aucun n'est affaibli.

## 6. Ordre de travail proposé

1. Créer une séance (3.1) et Accueil (3.2).
2. Affichage (3.6) et Mon corps (3.5). — fait en 8.53.0 (branche claude/verif-sport-rangement2-etape2, test `tests/rangement2-etape2-e2e.mjs`) ; choix faits par défaut dans `QUESTIONS_MARTIN.md`.
3. Progrès (3.4) et Séances / Carnet (3.3). — fait en 8.54.0 (branche claude/verif-sport-rangement2-etape3, test `tests/rangement2-etape3-e2e.mjs`) ; choix faits par défaut dans `QUESTIONS_MARTIN.md`.
4. Mises à jour (3.7) et écrans longs (3.8). — 3.7 fait en 8.55.0 (demande n° 59) ; 3.8 fait en 8.61.0 (branche claude/project-thread-9uh8yt, test `tests/rangement2-etape4b-e2e.mjs`) ; choix par défaut dans `QUESTIONS_MARTIN.md`.

Une demande de fusion par étape, mise en ligne après tests verts.
