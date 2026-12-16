# Inventaire complet du site Sport (étape V1)

**2394 éléments listés (S-0001 à S-2394) ; 4 fichiers sur 507 lus en entier, 13 lus en partie, 155 analysés par script seulement, 335 non lus.**

Fichiers de l'interface (dossier `public/`) : 237 ; lus en entier : 0 ; lus en partie : 8 ; analysés par script : 154 ; non lus : 75.

## Épinglage
- Dépôt : `martinznt/Sport`
- Branche : `main`
- SHA complet : `a9f9dd8362536766e438648d3e26067c96e754c8`
- Date de l'inventaire : 2026-12-16

## Comment lire ce fichier (limites à connaître)
- **Ce qui est fait (V)** : l'application locale (vrai `worker.js`, base de test en mémoire) a été ouverte à 360 × 800 avec un compte normal puis un compte administrateur ; 79 pages ont été visitées (1 adresse(s) qui renvoie(nt) vers une autre) ; toutes les rubriques repliées ont été dépliées avant de compter ; les boutons visibles ont été notés. Les routes de l'API et les gestionnaires d'actions ont été extraits du code par script.
- **Ce qui n'est PAS fait** : aucun fichier n'a été relu en entier, sauf les 4 documents indiqués ; les fichiers « analysés par script » n'ont fourni que des motifs (actions, routes) ; le compte de test était **vide** (aucune séance, aucun objectif, aucun historique) : les écrans qui ne s'affichent qu'avec des données (détail d'une séance, historique rempli, fenêtres ouvertes après un toucher, assistant, lecteur de séance…) sont listés comme « action non vue à l'écran » mais **pas** ouverts ; les boutons qui ouvrent une fenêtre n'ont pas été touchés (V5 le fera) ; aucune capture n'est faite (V5).
- La colonne « Ce qu'il fait » reprend le texte affiché et le nom de l'action, **sans** l'avoir lue ni testée (H : à vérifier en V4/V5). « Source » du bouton = ligne de définition du gestionnaire trouvée par le script ; « Source » d'un écran = fichier probable (H).
- Les éléments sont numérotés S-xxxx dans l'ordre : écrans, menus, boutons et liens, champs, routes de l'API, actions non vues, textes, autres points d'entrée. Les fichiers ont leurs propres numéros F-xxx (liste en fin de document), car ce ne sont pas des éléments que l'utilisateur voit.
- Outils utilisés (relançables) : `docs/verification/outils/`.

## Nombre d'éléments par type

| Type | Nombre |
|---|---|
| Écran | 79 |
| Menu (barre du bas) | 4 |
| Menu (en-tête) | 7 |
| Bouton | 1010 |
| Bouton sans action nommée | 103 |
| Lien | 23 |
| Champ ou réglage | 173 |
| Route API | 142 |
| Action non vue à l'écran | 730 |
| Texte important | 117 |
| Autre point d'entrée | 6 |
| **Total** | **2394** |

## Écrans

| ID | Chemin actuel | Nom affiché | Ce qu'il fait | Source | Autres endroits qui y mènent / où il apparaît | Qui le voit | Capture |
|---|---|---|---|---|---|---|---|
| S-0001 | #/home | Salut InventaireV1 | Page « Salut InventaireV1 » (30 boutons, 0 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-home.js | #/home › Accueil ; #/progress › Accueil ; #/library › Accueil ; #/profile › Accueil ; #/settings › Accueil ; #/progress/summary › Accueil ; #/progress/history › Accueil ; #/progress/records › Accueil ; +71 | tout le monde | non (V5) |
| S-0002 | #/progress | Progrès | Page « Progrès » (20 boutons, 0 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-progress.js | #/home › Progrès ; #/progress › Progrès ; #/library › Progrès ; #/profile › Progrès ; #/settings › Progrès ; #/progress/summary › Progrès ; #/progress/history › Progrès ; #/progress/records › Progrès ; +71 | tout le monde | non (V5) |
| S-0003 | #/library | Séances | Page « Séances » (21 boutons, 0 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-library.js | #/home › Séances ; #/progress › Séances ; #/library › Séances ; #/profile › Séances ; #/settings › Séances ; #/progress/summary › Séances ; #/progress/history › Séances ; #/progress/records › Séances ; +71 | tout le monde | non (V5) |
| S-0004 | #/profile | Profil | Page « Profil » (22 boutons, 0 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-profile.js | #/home › Profil ; #/progress › Profil ; #/library › Profil ; #/profile › Profil ; #/settings › Profil ; #/progress/summary › Profil ; #/progress/history › Profil ; #/progress/records › Profil ; +71 | tout le monde | non (V5) |
| S-0005 | #/settings | Paramètres | Page « Paramètres » (17 boutons, 1 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-settings.js | #/home › Paramètres ; #/progress › Paramètres ; #/library › Paramètres ; #/profile › Paramètres ; #/settings › Paramètres ; #/progress/summary › Paramètres ; #/progress/history › Paramètres ; #/progress/records › Paramètres ; +71 | tout le monde | non (V5) |
| S-0006 | #/progress/summary | Progrès *(même titre et même nombre de boutons que S-0002)* | Page « Progrès » (20 boutons, 0 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-progress.js | #/progress/history › ‹ Progrès ; #/progress/timeline › ‹ Progrès ; #/progress/journal › ‹ Progrès ; #/settings/display › Progrès | tout le monde | non (V5) |
| S-0007 | #/progress/history | 📝 Journal | Page « 📝 Journal » (20 boutons, 1 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-progress.js | #/settings/data › Séances réalisées | tout le monde | non (V5) |
| S-0008 | #/progress/records | 🏆 Records et mesures | Page « 🏆 Records et mesures » (20 boutons, 0 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-progress.js | aucun bouton trouvé par la visite | tout le monde | non (V5) |
| S-0009 | #/progress/timeline | 📝 Journal | Page « 📝 Journal » (18 boutons, 1 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-progress.js | aucun bouton trouvé par la visite | tout le monde | non (V5) |
| S-0010 | #/progress/journal | 📝 Journal *(même titre et même nombre de boutons que S-0009)* | Page « 📝 Journal » (18 boutons, 1 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-progress.js | #/progress › 📝 Journal Séances, blocs et voies, mesures, notes, étapes › ; #/progress/summary › 📝 Journal Séances, blocs et voies, mesures, notes, étapes › ; #/settings/help › Progrès › Journal | tout le monde | non (V5) |
| S-0011 | #/progress/analyses | 🔍 Tendances et diagnostics | Page « 🔍 Tendances et diagnostics » (10 boutons, 0 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-progress.js | #/profile/analyse › 🔍 Tendances et diagnostics Peu travaillé, objectifs délaissés, pourquoi je stagne › | tout le monde | non (V5) |
| S-0012 | #/progress/lab | 🧪 Lab | Page « 🧪 Lab » (11 boutons, 0 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-progress.js | #/profile/analyse › 🧪 Lab Tester une idée sur quelques semaines › ; #/settings/lab › 🧠 Laboratoire ; #/settings/assistant › 🧠 Laboratoire ; #/settings/aAI › 🧠 Laboratoire | tout le monde | non (V5) |
| S-0013 | #/home/dash | Salut InventaireV1 *(même titre et même nombre de boutons que S-0001)* | Page « Salut InventaireV1 » (30 boutons, 0 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-home.js | #/home/cal › ‹ Accueil ; #/settings/display › Accueil ; #/settings/studio › 🧩 Modifier une page en la touchant Glisse les blocs au doigt, change leur taille, leur co ; #/settings/look › 🧩 Modifier une page en la touchant Glisse les blocs au doigt, change leur taille, leur co ; #/settings/changes › 🧩 Modifier une page en la touchant Glisse les blocs au doigt, change leur taille, leur co ; #/settings/aEdit › 🧩 Modifier une page en la touchant Glisse les blocs au doigt, change leur taille, leur co | tout le monde | non (V5) |
| S-0014 | #/home/cal | 📅 Planning | Page « 📅 Planning » (55 boutons, 0 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-home.js | #/home › Planning (calendrier, programme, rappels) ; #/home/dash › Planning (calendrier, programme, rappels) ; #/home/cal › Planning (calendrier, programme, rappels) ; #/home/setup › Planning (calendrier, programme, rappels) | tout le monde | non (V5) |
| S-0015 | #/home/setup | Quels sports pratiques-tu ? | Page « Quels sports pratiques-tu ? » (20 boutons, 1 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-home.js | aucun bouton trouvé par la visite | tout le monde | non (V5) |
| S-0016 | #/library/home | Séances *(même titre et même nombre de boutons que S-0003)* | Page « Séances » (21 boutons, 0 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-library.js | #/progress/records › ‹ Profil ; #/library/seances › ‹ Séances ; #/library/common › ‹ Séances ; #/library/generate › ‹ Séances ; #/library/climbplan › ‹ Séances ; #/library/stretch › ‹ Séances ; #/library/search › ‹ Séances ; #/library/catalog › ‹ Séances ; +14 | tout le monde | non (V5) |
| S-0017 | #/library/seances | 📋 Mes séances | Page « 📋 Mes séances » (17 boutons, 1 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-library.js | #/library › 📋 Mes séances Tes séances : lancer, modifier, planifier › ; #/library/home › 📋 Mes séances Tes séances : lancer, modifier, planifier › ; #/library/stretch › Séances › Mes séances ; #/library/shared-edit › 📋 Mes séances Tes séances : lancer, modifier, planifier › ; #/settings/data › 🏋️ Mes séances 0 séance enregistrée Aucune séance faite notée. › ; #/settings/studio › Séances ; #/settings/look › Séances ; #/settings/changes › Séances ; +3 | tout le monde | non (V5) |
| S-0018 | #/library/common | 🌍 Bibliothèque commune | Page « 🌍 Bibliothèque commune » (19 boutons, 1 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-library.js | #/library › 🌍 Bibliothèque commune Séances partagées par les membres (non vérifiées) › ; #/library/home › 🌍 Bibliothèque commune Séances partagées par les membres (non vérifiées) › ; #/library/shared-edit › 🌍 Bibliothèque commune Séances partagées par les membres (non vérifiées) › ; #/settings/members › 🌍 Bibliothèque commune Séances partagées par les membres : relire, masquer › ; #/settings/bugs › 🌍 Bibliothèque commune Séances partagées par les membres : relire, masquer › ; #/settings/aInbox › 🌍 Bibliothèque commune Séances partagées par les membres : relire, masquer › | tout le monde | non (V5) |
| S-0019 | #/library/common-detail | (sans titre) | Page « (sans titre) » (10 boutons, 0 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-library.js | aucun bouton trouvé par la visite | tout le monde | non (V5) |
| S-0020 | #/library/import | Coller un texte | Page « Coller un texte » (13 boutons, 1 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-library.js | aucun bouton trouvé par la visite | tout le monde | non (V5) |
| S-0021 | #/library/generate | 🎯 Séance sur mesure | Page « 🎯 Séance sur mesure » (86 boutons, 1 champs, 7 rubriques dépliables, dépliées pour compter) | public/views-library.js | aucun bouton trouvé par la visite | tout le monde | non (V5) |
| S-0022 | #/library/climbplan | ✨ Créer une séance | Page « ✨ Créer une séance » (53 boutons, 7 champs, 1 rubriques dépliables, dépliées pour compter) | public/views-library.js | #/library/moments › Séances › Créer une séance ; #/profile/phases › Séances › Créer une séance ; #/profile/equipment › Séances › Créer une séance | tout le monde | non (V5) |
| S-0023 | #/library/stretch | 🧘 Étirements | Page « 🧘 Étirements » (41 boutons, 3 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-library.js | #/library › 🧘 Étirements Une séance d’étirement adaptée à ta séance : muscles, lieu, délai, durée › ; #/library/home › 🧘 Étirements Une séance d’étirement adaptée à ta séance : muscles, lieu, délai, durée › ; #/library/shared-edit › 🧘 Étirements Une séance d’étirement adaptée à ta séance : muscles, lieu, délai, durée › | tout le monde | non (V5) |
| S-0024 | #/library/search | 🔍 Rechercher | Page « 🔍 Rechercher » (12 boutons, 2 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-library.js | #/home › Rechercher dans l’app ; #/progress › Rechercher dans l’app ; #/library › Rechercher dans l’app ; #/library › 🔍 Rechercher Une séance, un exercice, une capacité… › ; #/profile › Rechercher dans l’app ; #/settings › Rechercher dans l’app ; #/progress/summary › Rechercher dans l’app ; #/progress/history › Rechercher dans l’app ; +74 | tout le monde | non (V5) |
| S-0025 | #/library/best | 🏆 Top exercices pour toi | Page « 🏆 Top exercices pour toi » (26 boutons, 0 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-library.js | aucun bouton trouvé par la visite | tout le monde | non (V5) |
| S-0026 | #/library/catalog | 📖 Carnet de séances | Page « 📖 Carnet de séances » (191 boutons, 0 champs, 10 rubriques dépliables, dépliées pour compter) | public/views-library.js | #/home › 📖 Séance prête ; #/library › 📖 Carnet de séances 513 séances prêtes, de débutant à avancé, pour chaque sport › ; #/home/dash › 📖 Séance prête ; #/library/home › 📖 Carnet de séances 513 séances prêtes, de débutant à avancé, pour chaque sport › ; #/library/shared-edit › 📖 Carnet de séances 513 séances prêtes, de débutant à avancé, pour chaque sport › ; #/settings/help › Séances › Carnet de séances ; #/settings/content › 📖 Carnet de séances Ouvre une séance du carnet puis ✏️ Modifier › | tout le monde | non (V5) |
| S-0027 | #/library/moments | 🧩 Mes phases | Page « 🧩 Mes phases » (13 boutons, 0 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-library.js | aucun bouton trouvé par la visite | tout le monde | non (V5) |
| S-0028 | #/library/shared-edit | Séances *(même titre et même nombre de boutons que S-0003)* | Page « Séances » (21 boutons, 0 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-library.js | aucun bouton trouvé par la visite | tout le monde | non (V5) |
| S-0029 | #/profile/phases | 🧩 Mes phases *(même titre et même nombre de boutons que S-0027)* | Page « 🧩 Mes phases » (13 boutons, 0 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-profile.js | #/library › Profil › Mes phases ; #/profile › 🧩 Mes phases Échauffement, spray wall, no foot… proposées quand tu crées une séance › ; #/library/home › Profil › Mes phases ; #/library/shared-edit › Profil › Mes phases ; #/profile/mine › Profil › Mes phases ; #/profile/goal › 🧩 Mes phases Échauffement, spray wall, no foot… proposées quand tu crées une séance › ; #/settings/help › Profil › Mes phases | tout le monde | non (V5) |
| S-0030 | #/profile/memory | 🧠 Mémoire d’entraînement | Page « 🧠 Mémoire d’entraînement » (12 boutons, 0 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-profile.js | #/profile › Ma mémoire d’entraînement ; #/profile/goal › Ma mémoire d’entraînement | tout le monde | non (V5) |
| S-0031 | #/profile/bilan | 🩺 Mon bilan physique | Page « 🩺 Mon bilan physique » (22 boutons, 0 champs, 5 rubriques dépliables, dépliées pour compter) | public/views-profile.js | #/profile › 📋 Mon bilan physique Mes repères et les tests disponibles › ; #/progress/records › Voir mon bilan physique › ; #/profile/perfs › Voir mon bilan physique › ; #/profile/goal › 📋 Mon bilan physique Mes repères et les tests disponibles › | tout le monde | non (V5) |
| S-0032 | #/profile/analyse | 🔎 Mon analyse | Page « 🔎 Mon analyse » (15 boutons, 0 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-profile.js | #/progress › Profil › Mon analyse ; #/profile › 🔎 Mon analyse Mes capacités : faits, estimations et inconnues › ; #/progress/summary › Profil › Mon analyse ; #/progress/analyses › ‹ Mon analyse ; #/progress/lab › ‹ Mon analyse ; #/profile/understand › ‹ Mon analyse ; #/profile/map › ‹ Mon analyse ; #/profile/goal › 🔎 Mon analyse Mes capacités : faits, estimations et inconnues › | tout le monde | non (V5) |
| S-0033 | #/profile/body | 🫀 Mon corps et mes préférences | Page « 🫀 Mon corps et mes préférences » (54 boutons, 14 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-profile.js | #/profile › ❤️ Mon corps et mes préférences Poids, âge, forme, aime / évite, zones à ménager › ; #/library/generate › Profil › Mon corps et mes préférences ; #/profile/memory › Mes préférences détaillées ; #/profile/goal › ❤️ Mon corps et mes préférences Poids, âge, forme, aime / évite, zones à ménager › ; #/settings/help › Profil › Mon corps et mes préférences ; #/settings/data › 🩺 Mon corps et ma santé Poids : jamais noté. Zones à ménager : aucune. Douleurs notées :  | tout le monde | non (V5) |
| S-0034 | #/profile/understand | 🔎 Pourquoi ces conseils | Page « 🔎 Pourquoi ces conseils » (22 boutons, 0 champs, 6 rubriques dépliables, dépliées pour compter) | public/views-profile.js | #/profile/analyse › 🔎 Pourquoi ces conseils Ce que l’app sait de toi, et ce qui manque › | tout le monde | non (V5) |
| S-0035 | #/profile/map | 🗺️ Mes capacités | Page « 🗺️ Mes capacités » (14 boutons, 0 champs, 3 rubriques dépliables, dépliées pour compter) | public/views-profile.js | #/profile/analyse › 🗺️ Mes capacités Forces et points à travailler, muscles travaillés › | tout le monde | non (V5) |
| S-0036 | #/profile/activities | 🏅 Mes sports | Page « 🏅 Mes sports » (24 boutons, 1 champs, 1 rubriques dépliables, dépliées pour compter) | public/views-profile.js | #/profile › 🏅 Mes sports Les sports que je fais, mon niveau › ; #/library/climbplan › ＋ Ajouter un sport ; #/profile/goal › 🏅 Mes sports Les sports que je fais, mon niveau › ; #/settings/help › Profil › Mes sports ; #/settings/data › 🧗 Mes sports et lieux Aucun sport choisi. Aucun lieu décrit. › ; #/settings/updates › Profil › Mes sports ; #/settings/content › 🧗 Cotations et styles Dans Profil › Mes sports : crée un système ou un style, puis « 🌍 P | tout le monde | non (V5) |
| S-0037 | #/profile/perfs | 🏆 Records et mesures *(même titre et même nombre de boutons que S-0008)* | Page « 🏆 Records et mesures » (20 boutons, 0 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-profile.js | #/progress › Profil › Records et mesures ; #/profile › 🏆 Records et mesures Mesures, records et cotations › ; #/progress/summary › Profil › Records et mesures ; #/profile/understand › 📏 3 mesures à faire pour mieux te connaître Dans Records et mesures › ; #/profile/activities › Profil › Records et mesures ; #/profile/climbing › 🏆 Pyramide, maxima et test de doigts Dans Records et mesures › ; #/profile/goal › 🏆 Records et mesures Mesures, records et cotations › ; #/settings/help › Profil › Records et mesures | tout le monde | non (V5) |
| S-0038 | #/profile/climbing | 🧗 Carnet | Page « 🧗 Carnet » (23 boutons, 0 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-profile.js | aucun bouton trouvé par la visite | tout le monde | non (V5) |
| S-0039 | #/profile/goals | 🎯 Objectifs | Page « 🎯 Objectifs » (32 boutons, 0 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-profile.js | #/profile › 🎯 Objectifs Ce que je veux réussir, avec une date › ; #/library/generate › En ajouter ; #/profile/goal › 🎯 Objectifs Ce que je veux réussir, avec une date › ; #/settings/data › 🎯 Mes objectifs et performances 6 objectifs en cours 0 performance notée 0 bloc ou voie n | tout le monde | non (V5) |
| S-0040 | #/profile/equipment | 📍 Mes lieux | Page « 📍 Mes lieux » (15 boutons, 0 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-profile.js | #/profile › 📍 Mes lieux Salles, falaises, maison et leur matériel › ; #/library/climbplan › modifier ; #/library/climbplan › Profil › Mes lieux ; #/profile/goal › 📍 Mes lieux Salles, falaises, maison et leur matériel › ; #/settings/help › Profil › Mes lieux | tout le monde | non (V5) |
| S-0041 | #/profile/public | 🌍 Partage | Page « 🌍 Partage » (16 boutons, 6 champs, 4 rubriques dépliables, dépliées pour compter) | public/views-profile.js | #/profile › 🌍 Partage Je choisis ce que je partage › ; #/profile/goal › 🌍 Partage Je choisis ce que je partage › ; #/settings/help › Profil › Partage | tout le monde | non (V5) |
| S-0042 | #/profile/mine | ✍️ Mes ajouts | Page « ✍️ Mes ajouts » (19 boutons, 7 champs, 7 rubriques dépliables, dépliées pour compter) | public/views-profile.js | #/profile › ✍️ Mes ajouts Mes propres choix ajoutés aux listes › ; #/profile/goal › ✍️ Mes ajouts Mes propres choix ajoutés aux listes › ; #/settings/help › Profil › Mes ajouts | tout le monde | non (V5) |
| S-0043 | #/profile/goal | Profil *(même titre et même nombre de boutons que S-0004)* | Page « Profil » (22 boutons, 0 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-profile.js | aucun bouton trouvé par la visite | tout le monde | non (V5) |
| S-0044 | #/settings/main | Paramètres *(même titre et même nombre de boutons que S-0005)* | Page « Paramètres » (17 boutons, 1 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-settings.js | #/settings/account › ‹ Paramètres ; #/settings/news › ‹ Paramètres ; #/settings/display › ‹ Paramètres ; #/settings/notifs › ‹ Paramètres ; #/settings/data › ‹ Paramètres ; #/settings/admin › ‹ Paramètres | tout le monde | non (V5) |
| S-0045 | #/settings/account | Mon compte | Page « Mon compte » (13 boutons, 0 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-settings.js | #/settings › 👤 Mon compte Nom, mot de passe, déconnexion, suppression › ; #/settings/main › 👤 Mon compte Nom, mot de passe, déconnexion, suppression › ; #/settings/data › 👤 Mon compte Nom affiché : InventaireV1 Mot de passe : enregistré chiffré (personne ne pe ; #/settings/maintMode › Paramètres › Mon compte ; #/settings/users › Paramètres › Mon compte ; #/settings/aPeople › Paramètres › Mon compte | tout le monde (contenu un peu différent pour un administrateur) | non (V5) |
| S-0046 | #/settings/news | Nouveautés et aide | Page « Nouveautés et aide » (15 boutons, 0 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-settings.js | #/home › Nouveautés et aide ; #/progress › Nouveautés et aide ; #/library › Nouveautés et aide ; #/profile › Nouveautés et aide ; #/settings › Nouveautés et aide ; #/settings › 🆕 Nouveautés et aide Mises à jour, aide et visite guidée, signaler un bug, proposer une i ; #/progress/summary › Nouveautés et aide ; #/progress/history › Nouveautés et aide ; +76 | tout le monde | non (V5) |
| S-0047 | #/settings/display | Affichage | Page « Affichage » (51 boutons, 6 champs, 3 rubriques dépliables, dépliées pour compter) | public/views-settings.js | #/settings › Affichage Clair ou sombre, taille du texte, couleurs, icônes, puis pendant la séance (voix ; #/settings/main › Affichage Clair ou sombre, taille du texte, couleurs, icônes, puis pendant la séance (voix ; #/settings/session › ‹ Affichage ; #/settings/notifs › 🖼️ Icône et image des notifications Elles se changent dans Paramètres › Affichage, avec l ; #/settings/help › Paramètres › Affichage | tout le monde | non (V5) |
| S-0048 | #/settings/session | Pendant la séance | Page « Pendant la séance » (12 boutons, 12 champs, 1 rubriques dépliables, dépliées pour compter) | public/views-settings.js | #/progress/history › 🏋️ Séances ; #/progress/timeline › 🏋️ Séances ; #/progress/journal › 🏋️ Séances ; #/settings/display › Pendant la séance Voix, sons, vibration, repos et durée › | tout le monde | non (V5) |
| S-0049 | #/settings/notifs | Notifications | Page « Notifications » (13 boutons, 1 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-settings.js | #/settings › Notifications Rappels de séance, mises à jour, appareils qui reçoivent › ; #/home/cal › ⏰ Rappels d’entraînement Quels jours, à quelle heure (dans Notifications) › ; #/settings/main › Notifications Rappels de séance, mises à jour, appareils qui reçoivent › ; #/settings/audit › Paramètres › Notifications ; #/settings/health › Paramètres › Notifications ; #/settings/maint › Paramètres › Notifications ; #/settings/code › Paramètres › Notifications ; #/settings/push › Paramètres › Notifications ; +1 | tout le monde | non (V5) |
| S-0050 | #/settings/help | Aide | Page « Aide » (246 boutons, 0 champs, 53 rubriques dépliables, dépliées pour compter) | public/views-settings.js | #/settings/news › Aide Visite guidée, questions fréquentes, sources › ; #/settings/content › ❓ Questions fréquentes et sources Dans Aide : ✏️ sur chaque question et chaque source, ＋ p | administrateur (un compte normal qui ouvre cette adresse voit seulement le titre et un bouton retour) | non (V5) |
| S-0051 | #/settings/data | Données | Page « Données » (22 boutons, 1 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-settings.js | #/settings › Données Ce que le site sait de moi, sauvegarde, importer et exporter, synchronisation, app ; #/settings/main › Données Ce que le site sait de moi, sauvegarde, importer et exporter, synchronisation, app ; #/settings/help › Paramètres › Données ; #/settings/data › 🤖 Ce qui part vers une IA Rien n’est envoyé à une IA sans que tu le demandes (bouton de l ; #/settings/data › 📍 Où sont mes données Sur ton téléphone (pour marcher hors connexion) et sur le serveur d ; #/settings/integrations › ‹ Données ; #/settings/sync › ‹ Données ; #/settings/updates › Paramètres › Données | tout le monde | non (V5) |
| S-0052 | #/settings/integrations | Applications connectées | Page « Applications connectées » (37 boutons, 0 champs, 1 rubriques dépliables, dépliées pour compter) | public/views-settings.js | #/settings/data › 🔗 Applications connectées Strava, montres et imports sportifs › | tout le monde | non (V5) |
| S-0053 | #/settings/sync | Synchronisation | Page « Synchronisation » (13 boutons, 0 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-settings.js | #/settings/data › 🔄 Synchronisation État de l’envoi de tes données › | tout le monde | non (V5) |
| S-0054 | #/settings/updates | Toutes les mises à jour | Page « Toutes les mises à jour » (112 boutons, 0 champs, 50 rubriques dépliables, dépliées pour compter) | public/views-settings.js | #/settings/news › 🆕 Toutes les mises à jour L’évolution de l’app depuis le début, avec une visite pour chac | tout le monde | non (V5) |
| S-0055 | #/settings/bug | Signaler un bug | Page « Signaler un bug » (12 boutons, 4 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-settings.js | #/settings/news › 🐞 Signaler un bug Un problème ? Dis-le nous › | tout le monde | non (V5) |
| S-0056 | #/settings/admin | Administration | Page « Administration » (17 boutons, 1 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-settings.js | #/settings › Administration Membres et accès, messages des membres, contenu, modifier le site, IA, tech ; #/settings/main › Administration Membres et accès, messages des membres, contenu, modifier le site, IA, tech ; #/settings/studio › ‹ Administration ; #/settings/audit › ‹ Administration ; #/settings/lab › ‹ Administration ; #/settings/health › ‹ Administration ; #/settings/maint › ‹ Administration ; #/settings/maintMode › ‹ Administration ; +17 | tout le monde (contenu un peu différent pour un administrateur) | non (V5) |
| S-0057 | #/settings/studio | ✏️ Modifier le site | Page « ✏️ Modifier le site » (43 boutons, 7 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-settings.js | #/settings/studio › 🧪 Brouillons et publication ; #/settings/studioSet › ‹ Brouillons et publication ; #/settings/look › 🧪 Brouillons et publication ; #/settings/changes › 🧪 Brouillons et publication ; #/settings/aEdit › 🧪 Brouillons et publication | administrateur (un compte normal qui ouvre cette adresse voit seulement le titre et un bouton retour) | non (V5) |
| S-0058 | #/settings/studioSet | 📝 Brouillon et modifications | Page « 📝 Brouillon et modifications » (10 boutons, 0 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-settings.js | aucun bouton trouvé par la visite | tout le monde (contenu un peu différent pour un administrateur) | non (V5) |
| S-0059 | #/settings/audit | 🗄️ Données et sauvegardes | Page « 🗄️ Données et sauvegardes » (30 boutons, 3 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-settings.js | #/settings/audit › 📜 Journal ; #/settings/health › 📜 Journal ; #/settings/maint › 📜 Journal ; #/settings/code › 📜 Journal ; #/settings/push › 📜 Journal ; #/settings/aTech › 📜 Journal | administrateur (un compte normal qui ouvre cette adresse voit seulement le titre et un bouton retour) | non (V5) |
| S-0060 | #/settings/lab | 💬 IA du site | Page « 💬 IA du site » (29 boutons, 8 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-settings.js | #/settings/lab › 🧠 Laboratoire ; #/settings/assistant › 🧠 Laboratoire ; #/settings/aAI › 🧠 Laboratoire | administrateur (un compte normal qui ouvre cette adresse voit seulement le titre et un bouton retour) | non (V5) |
| S-0061 | #/settings/health | 🗄️ Données et sauvegardes *(même titre et même nombre de boutons que S-0059)* | Page « 🗄️ Données et sauvegardes » (30 boutons, 3 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-settings.js | #/settings/audit › 🩺 Santé des données ; #/settings/health › 🩺 Santé des données ; #/settings/maint › 🩺 Santé des données ; #/settings/code › 🩺 Santé des données ; #/settings/push › 🩺 Santé des données ; #/settings/aTech › 🩺 Santé des données | administrateur (un compte normal qui ouvre cette adresse voit seulement le titre et un bouton retour) | non (V5) |
| S-0062 | #/settings/maint | 🗄️ Données et sauvegardes *(même titre et même nombre de boutons que S-0059)* | Page « 🗄️ Données et sauvegardes » (30 boutons, 3 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-settings.js | #/settings/audit › 🧰 Pistes de correction ; #/settings/health › 🧰 Pistes de correction ; #/settings/maint › 🧰 Pistes de correction ; #/settings/code › 🧰 Pistes de correction ; #/settings/push › 🧰 Pistes de correction ; #/settings/aTech › 🧰 Pistes de correction | administrateur (un compte normal qui ouvre cette adresse voit seulement le titre et un bouton retour) | non (V5) |
| S-0063 | #/settings/maintMode | 👥 Personnes et accès | Page « 👥 Personnes et accès » (29 boutons, 8 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-settings.js | #/settings/maintMode › 🚧 Accès au site ; #/settings/users › 🚧 Accès au site ; #/settings/aPeople › 🚧 Accès au site | administrateur (un compte normal qui ouvre cette adresse voit seulement le titre et un bouton retour) | non (V5) |
| S-0064 | #/settings/code | 🗄️ Données et sauvegardes *(même titre et même nombre de boutons que S-0059)* | Page « 🗄️ Données et sauvegardes » (30 boutons, 3 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-settings.js | #/settings/audit › 💻 Propositions de code ; #/settings/health › 💻 Propositions de code ; #/settings/maint › 💻 Propositions de code ; #/settings/code › 💻 Propositions de code ; #/settings/codeItem › ‹ Propositions de code ; #/settings/push › 💻 Propositions de code ; #/settings/aTech › 💻 Propositions de code | administrateur (un compte normal qui ouvre cette adresse voit seulement le titre et un bouton retour) | non (V5) |
| S-0065 | #/settings/codeItem | 💻 Proposition | Page « 💻 Proposition » (10 boutons, 0 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-settings.js | aucun bouton trouvé par la visite | tout le monde | non (V5) |
| S-0066 | #/settings/assistant | 💬 IA du site *(même titre et même nombre de boutons que S-0060)* | Page « 💬 IA du site » (29 boutons, 8 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-settings.js | #/settings/lab › 💬 Assistant du site ; #/settings/assistant › 💬 Assistant du site ; #/settings/aAI › 💬 Assistant du site | administrateur (un compte normal qui ouvre cette adresse voit seulement le titre et un bouton retour) | non (V5) |
| S-0067 | #/settings/content | 🧩 Séances, exercices et objectifs | Page « 🧩 Séances, exercices et objectifs » (49 boutons, 0 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-settings.js | #/settings/admin › 🧩 Séances, exercices et objectifs Exercices, séances prêtes, intentions par sport, aide,  | administrateur (un compte normal qui ouvre cette adresse voit seulement le titre et un bouton retour) | non (V5) |
| S-0068 | #/settings/look | ✏️ Modifier le site *(même titre et même nombre de boutons que S-0057)* | Page « ✏️ Modifier le site » (43 boutons, 7 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-settings.js | aucun bouton trouvé par la visite | administrateur (un compte normal qui ouvre cette adresse voit seulement le titre et un bouton retour) | non (V5) |
| S-0069 | #/settings/changes | ✏️ Modifier le site *(même titre et même nombre de boutons que S-0057)* | Page « ✏️ Modifier le site » (43 boutons, 7 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-settings.js | #/settings/studio › 📝 Tout ce qui a été modifié ; #/settings/look › 📝 Tout ce qui a été modifié ; #/settings/changes › 📝 Tout ce qui a été modifié ; #/settings/aEdit › 📝 Tout ce qui a été modifié | administrateur (un compte normal qui ouvre cette adresse voit seulement le titre et un bouton retour) | non (V5) |
| S-0070 | #/settings/members | 📬 Signalements et demandes | Page « 📬 Signalements et demandes » (27 boutons, 1 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-settings.js | #/settings/members › 📬 Demandes des membres ; #/settings/bugs › 📬 Demandes des membres ; #/settings/aInbox › 📬 Demandes des membres | administrateur (un compte normal qui ouvre cette adresse voit seulement le titre et un bouton retour) | non (V5) |
| S-0071 | #/settings/bugs | 📬 Signalements et demandes *(même titre et même nombre de boutons que S-0070)* | Page « 📬 Signalements et demandes » (27 boutons, 1 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-settings.js | #/settings/members › 🐞 Signalements ; #/settings/bugs › 🐞 Signalements ; #/settings/aInbox › 🐞 Signalements | administrateur (un compte normal qui ouvre cette adresse voit seulement le titre et un bouton retour) | non (V5) |
| S-0072 | #/settings/users | 👥 Personnes et accès *(même titre et même nombre de boutons que S-0063)* | Page « 👥 Personnes et accès » (29 boutons, 8 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-settings.js | #/settings/maintMode › 👥 Comptes ; #/settings/users › 👥 Comptes ; #/settings/aPeople › 👥 Comptes | administrateur (un compte normal qui ouvre cette adresse voit seulement le titre et un bouton retour) | non (V5) |
| S-0073 | #/settings/push | 🗄️ Données et sauvegardes *(même titre et même nombre de boutons que S-0059)* | Page « 🗄️ Données et sauvegardes » (30 boutons, 3 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-settings.js | #/settings/audit › 🔔 Notifications de mise à jour ; #/settings/health › 🔔 Notifications de mise à jour ; #/settings/maint › 🔔 Notifications de mise à jour ; #/settings/code › 🔔 Notifications de mise à jour ; #/settings/push › 🔔 Notifications de mise à jour ; #/settings/aTech › 🔔 Notifications de mise à jour | administrateur (un compte normal qui ouvre cette adresse voit seulement le titre et un bouton retour) | non (V5) |
| S-0074 | #/settings/icons | 🖼️ Essais d’icônes sur mon compte | Page « 🖼️ Essais d’icônes sur mon compte » (43 boutons, 0 champs, 5 rubriques dépliables, dépliées pour compter) | public/views-settings.js | #/settings/studio › 🖼️ Essais d’icônes sur mon compte Essayer une autre icône de l’app ou des notifications,  ; #/settings/look › 🖼️ Essais d’icônes sur mon compte Essayer une autre icône de l’app ou des notifications,  ; #/settings/changes › 🖼️ Essais d’icônes sur mon compte Essayer une autre icône de l’app ou des notifications,  ; #/settings/aEdit › 🖼️ Essais d’icônes sur mon compte Essayer une autre icône de l’app ou des notifications,  | administrateur (un compte normal qui ouvre cette adresse voit seulement le titre et un bouton retour) | non (V5) |
| S-0075 | #/settings/aPeople | 👥 Personnes et accès *(même titre et même nombre de boutons que S-0063)* | Page « 👥 Personnes et accès » (29 boutons, 8 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-settings.js | #/settings/admin › 👥 Personnes et accès Une carte par compte (rôle, fonctions coupées, accès, mot de passe), | administrateur (un compte normal qui ouvre cette adresse voit seulement le titre et un bouton retour) | non (V5) |
| S-0076 | #/settings/aInbox | 📬 Signalements et demandes *(même titre et même nombre de boutons que S-0070)* | Page « 📬 Signalements et demandes » (27 boutons, 1 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-settings.js | #/settings/admin › 📬 Signalements et demandes Problèmes signalés, demandes des membres, idées à voter, bibli | administrateur (un compte normal qui ouvre cette adresse voit seulement le titre et un bouton retour) | non (V5) |
| S-0077 | #/settings/aEdit | ✏️ Modifier le site *(même titre et même nombre de boutons que S-0057)* | Page « ✏️ Modifier le site » (43 boutons, 7 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-settings.js | #/settings/admin › ✏️ Modifier le site Toucher une page pour la modifier, textes, barre du bas, annonces, icô ; #/settings/icons › ‹ Modifier le site | administrateur (un compte normal qui ouvre cette adresse voit seulement le titre et un bouton retour) | non (V5) |
| S-0078 | #/settings/aAI | 💬 IA du site *(même titre et même nombre de boutons que S-0060)* | Page « 💬 IA du site » (29 boutons, 8 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-settings.js | #/settings/admin › 💬 IA du site Assistant du site et laboratoire (facultatifs) › | administrateur (un compte normal qui ouvre cette adresse voit seulement le titre et un bouton retour) | non (V5) |
| S-0079 | #/settings/aTech | 🗄️ Données et sauvegardes *(même titre et même nombre de boutons que S-0059)* | Page « 🗄️ Données et sauvegardes » (30 boutons, 3 champs, 0 rubriques dépliables, dépliées pour compter) | public/views-settings.js | #/settings/admin › 🗄️ Données et sauvegardes Sauvegarde, santé des données, journal, notifications de mise à | administrateur (un compte normal qui ouvre cette adresse voit seulement le titre et un bouton retour) | non (V5) |

## Menu : barre du bas

| ID | Chemin actuel | Nom affiché | Ce qu'il fait | Source | Autres endroits qui y mènent / où il apparaît | Qui le voit | Capture |
|---|---|---|---|---|---|---|---|
| home | #/home | Accueil | action « tab » (cible « home ») | public/app.js:131 | presque toutes les pages (79 pages) | tout le monde | non (V5) |
| profile | #/home | Profil | action « tab » (cible « profile ») | public/app.js:131 | presque toutes les pages (79 pages) | tout le monde | non (V5) |
| progress | #/home | Progrès | action « tab » (cible « progress ») | public/app.js:131 | presque toutes les pages (79 pages) | tout le monde | non (V5) |
| library | #/home | Séances | action « tab » (cible « library ») | public/app.js:131 | presque toutes les pages (79 pages) | tout le monde | non (V5) |

## Menu : en-tête

| ID | Chemin actuel | Nom affiché | Ce qu'il fait | Source | Autres endroits qui y mènent / où il apparaît | Qui le voit | Capture |
|---|---|---|---|---|---|---|---|
| coach | #/profile | Assistant | action « coachOpen » (cible « coach ») | public/views-coach.js:77 | #/profile, #/progress/records, #/library/moments, #/profile/phases, #/profile/memory, #/profile/bilan +12 (18 pages) | tout le monde | non (V5) |
| timer | #/library | Chrono | action « timerOpen » (cible « timer ») | public/timer.js:134 | #/library, #/library/home, #/library/seances, #/library/common, #/library/common-detail, #/library/import +7 (13 pages) | tout le monde | non (V5) |
| notif | #/home | Notifications | action « notifOpen » (cible « notif ») | public/inbox.js:78 | presque toutes les pages (79 pages) | tout le monde | non (V5) |
| news | #/home | Nouveautés et aide | action « setSub » (cible « news ») | public/views-settings.js:104 | presque toutes les pages (79 pages) | tout le monde | non (V5) |
| settings | #/home | Paramètres | action « tab » (cible « settings ») | public/app.js:131 | presque toutes les pages (79 pages) | tout le monde | non (V5) |
| cal | #/home | Planning (calendrier, programme, rappels) | action « topCal » (cible « cal ») | public/views-home.js:154 | #/home, #/home/dash, #/home/cal, #/home/setup (4 pages) | tout le monde | non (V5) |
| search | #/home | Rechercher dans l’app | action « findOpen » (cible « search ») | public/find-ui.js:32 | presque toutes les pages (79 pages) | tout le monde | non (V5) |

## Boutons

| ID | Chemin actuel | Nom affiché | Ce qu'il fait | Source | Autres endroits qui y mènent / où il apparaît | Qui le voit | Capture |
|---|---|---|---|---|---|---|---|
| dash | #/home/cal | ‹ Accueil | action « homeSub » (cible « dash ») | public/views-home.js:88 | #/home/cal | tout le monde | non (V5) |
| admin | #/settings/studio | ‹ Administration | action « setSub » (cible « admin ») | public/views-settings.js:104 | #/settings/studio, #/settings/audit, #/settings/lab, #/settings/health, #/settings/maint, #/settings/maintMode +14 (20 pages) | tout le monde | non (V5) |
| display | #/settings/session | ‹ Affichage | action « setSub » (cible « display ») | public/views-settings.js:104 | #/settings/session | tout le monde | non (V5) |
| studio | #/settings/studioSet | ‹ Brouillons et publication | action « setSub » (cible « studio ») | public/views-settings.js:104 | #/settings/studioSet | tout le monde | non (V5) |
| data | #/settings/integrations | ‹ Données | action « setSub » (cible « data ») | public/views-settings.js:104 | #/settings/integrations, #/settings/sync (2 pages) | tout le monde | non (V5) |
| exercises | #/library/best | ‹ Exercices | action « libSub » (cible « exercises ») | public/views-library.js:115 | #/library/best | tout le monde | non (V5) |
| aEdit | #/settings/icons | ‹ Modifier le site | action « setSub » (cible « aEdit ») | public/views-settings.js:104 | #/settings/icons | tout le monde | non (V5) |
| analyse | #/progress/analyses | ‹ Mon analyse | action « profSub » (cible « analyse ») | public/views-profile.js:108 | #/progress/analyses, #/progress/lab, #/profile/understand, #/profile/map (4 pages) | tout le monde | non (V5) |
| news | #/settings/help | ‹ Nouveautés et aide | action « setSub » (cible « news ») | public/views-settings.js:104 | #/settings/help, #/settings/updates, #/settings/bug (3 pages) | tout le monde | non (V5) |
| main | #/settings/account | ‹ Paramètres | action « setSub » (cible « main ») | public/views-settings.js:104 | #/settings/account, #/settings/news, #/settings/display, #/settings/notifs, #/settings/data, #/settings/admin (6 pages) | tout le monde | non (V5) |
| home | #/progress/records | ‹ Profil | action « profSub » (cible « home ») | public/views-profile.js:108 | #/progress/records, #/library/moments, #/profile/phases, #/profile/memory, #/profile/bilan, #/profile/analyse +8 (14 pages) | tout le monde | non (V5) |
| summary | #/progress/history | ‹ Progrès | action « progSub » (cible « summary ») | public/views-progress.js:44 | #/progress/history, #/progress/timeline, #/progress/journal (3 pages) | tout le monde | non (V5) |
| code | #/settings/codeItem | ‹ Propositions de code | action « setSub » (cible « code ») | public/views-settings.js:104 | #/settings/codeItem | tout le monde | non (V5) |
| home | #/library/seances | ‹ Séances | action « libSub » (cible « home ») | public/views-library.js:115 | #/library/seances, #/library/common, #/library/generate, #/library/climbplan, #/library/stretch, #/library/search +1 (7 pages) | tout le monde | non (V5) |
|  | #/settings/studio | ↑ Sommaire | action « admTop » | public/views-settings.js:502 | #/settings/studio, #/settings/audit, #/settings/lab, #/settings/health, #/settings/maint, #/settings/maintMode +13 (19 pages) | administrateur | non (V5) |
|  | #/library/common | ↻ Actualiser | action « commonReload » | public/views-library.js:750 | #/library/common | tout le monde | non (V5) |
|  | #/library/seances | ⇅ Trier | action « sfOpen » | public/views-library.js:185 | #/library/seances | tout le monde | non (V5) |
|  | #/library/generate | ＋ Ajouter | action « gWrite » | public/views-gen.js:158 | #/library/generate | tout le monde | non (V5) |
|  | #/settings/help | ＋ Ajouter | action « faqEdit » | public/content.js:459 | #/settings/help | administrateur | non (V5) |
|  | #/settings/help | ＋ Ajouter | action « srcEdit » | public/content.js:474 | #/settings/help | administrateur | non (V5) |
|  | #/library/climbplan | ＋ Ajouter un sport | action « allGo » vers profile/activities | public/views-home.js:163 | #/library/climbplan | tout le monde | non (V5) |
|  | #/settings/content | ＋ Ajouter une intention | action « intEdit » | public/content.js:242 | #/settings/content | administrateur | non (V5) |
|  | #/library/moments | ＋ Ajouter une phase | action « roNew » | public/views-routines.js:60 | #/library/moments, #/profile/phases (2 pages) | tout le monde | non (V5) |
|  | #/library/generate | ＋ Autre | action « gWrite » | public/views-gen.js:158 | #/library/generate | tout le monde | non (V5) |
|  | #/profile/equipment | ＋ Autre lieu | action « envNew » | public/views-profile.js:834 | #/profile/equipment | tout le monde | non (V5) |
|  | #/profile/climbing | ＋ Bloc ou voie | action « ascQuick » | public/views-climb.js:115 | #/profile/climbing | tout le monde | non (V5) |
|  | #/progress/records | ＋ Créer une mesure | action « metricNew » | public/views-profile.js:227 | #/progress/records, #/profile/perfs (2 pages) | tout le monde | non (V5) |
|  | #/library | ＋ Créer une séance | action « newChoose » | public/views-library.js:228 | #/library, #/library/home, #/library/shared-edit (3 pages) | tout le monde | non (V5) |
|  | #/profile/goals | ＋ Je sais déjà ce que je veux | action « goalNew » | public/views-profile.js:594 | #/profile/goals | tout le monde | non (V5) |
|  | #/profile/body | ＋ Noter | action « painNew » | public/views-forme.js:100 | #/profile/body | tout le monde | non (V5) |
|  | #/progress/records | ＋ Noter un résultat | action « perfAdd » | public/views-profile.js:281 | #/progress/records, #/profile/perfs (2 pages) | tout le monde | non (V5) |
|  | #/settings/studio | ＋ Nouveau brouillon Question fréquente, annonce, texte de l’app ou style › | action « studioNew » | public/views-studio.js:166 | #/settings/studio, #/settings/look, #/settings/changes, #/settings/aEdit (4 pages) | administrateur | non (V5) |
|  | #/settings/content | ＋ Nouvel exercice pour tout le monde Fiche complète : consignes, erreurs, matériel, capaci | action « exNewGlobal » | public/content.js:101 | #/settings/content | administrateur | non (V5) |
|  | #/progress/lab | ＋ Nouvelle expérience | action « labNew » | public/views-progress.js:218 | #/progress/lab | tout le monde | non (V5) |
|  | #/settings/audit | ＋ Nouvelle proposition | action « codeNew » | public/views-studio.js:318 | #/settings/audit, #/settings/health, #/settings/maint, #/settings/code, #/settings/push, #/settings/aTech (6 pages) | administrateur | non (V5) |
|  | #/library/seances | ＋ Nouvelle séance | action « newChoose » | public/views-library.js:228 | #/library/seances | tout le monde | non (V5) |
|  | #/library/common | ＋ Partager une de mes séances | action « commonPublish » | public/views-library.js:796 | #/library/common | tout le monde | non (V5) |
|  | #/profile/body | ＋ Pesée | action « weighIn » | public/views-profile.js:474 | #/profile/body | tout le monde | non (V5) |
|  | #/home | ＋ Planifier une activité | action « agendaPlan » | public/views-agenda.js:59 | #/home, #/home/dash (2 pages) | tout le monde | non (V5) |
|  | #/profile/activities | ＋ Style | action « styleNew » | public/views-profile.js:343 | #/profile/activities | tout le monde | non (V5) |
|  | #/profile/activities | ＋ Système | action « sysNew » | public/views-profile.js:318 | #/profile/activities | tout le monde | non (V5) |
|  | #/library/catalog | > 40 min | action « catF » | public/views-catalog.js:146 | #/library/catalog | tout le monde | non (V5) |
|  | #/library/catalog | ≤ 20 min | action « catF » | public/views-catalog.js:146 | #/library/catalog | tout le monde | non (V5) |
|  | #/library/common | ≤ 30 min | action « cFilter » | public/views-library.js:751 | #/library/common | tout le monde | non (V5) |
|  | #/home/cal | ⏰ Rappels d’entraînement Quels jours, à quelle heure (dans Notifications) › | action « allGo » vers settings/notifs | public/views-home.js:163 | #/home/cal | tout le monde | non (V5) |
| abdos-express | #/library/catalog | ⏱️ Abdos express (15 min) 15 min · Quatre exercices complémentaires (avant, côtés, rotatio | action « catOpen » (cible « abdos-express ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| str-tabata | #/library/catalog | ⏱ Tabata au poids du corps 20 min · 8 × (20 s à fond / 10 s de pause) › | action « catOpen » (cible « str-tabata ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
|  | #/home/cal | ⏸️ Pause : vacances ou blessure Rappels coupés, série de semaines gardée › | action « pauseOpen » | public/views-planning.js:182 | #/home/cal | tout le monde | non (V5) |
|  | #/progress/history | ▶ Faire la séance du jour | action « genOpen » | public/views-home.js:166 | #/progress/history | tout le monde | non (V5) |
|  | #/progress/records | ▶ Faire les tests guidés | action « bilanRun » | public/views-profile.js:1010 | #/progress/records, #/profile/perfs (2 pages) | tout le monde | non (V5) |
|  | #/profile/bilan | ▶ Faire les tests guidés (5) | action « bilanRun » | public/views-profile.js:1010 | #/profile/bilan | tout le monde | non (V5) |
| one_arm_pullup | #/profile/goals | ☝️ Traction à un bras | action « goalNewSkill » (cible « one_arm_pullup ») | public/views-profile.js:596 | #/profile/goals | tout le monde | non (V5) |
|  | #/settings/sync | ♻️ Recharger l’application | action « hardReload » | public/views-settings.js:396 | #/settings/sync | tout le monde | non (V5) |
|  | #/progress | ⚖️ Avant / après Tes mesures il y a 3, 6 ou 12 mois et aujourd’hui › | action « baOpen » | public/views-story.js:148 | #/progress, #/progress/summary (2 pages) | tout le monde | non (V5) |
|  | #/progress/records | ⚖️ Disques sur la barre Quels disques mettre de chaque côté › | action « platesOpen » | public/views-sports.js:180 | #/progress/records, #/profile/perfs (2 pages) | tout le monde | non (V5) |
|  | #/library/generate | ⚖️ Équilibre | action « gPick » | public/views-gen.js:142 | #/library/generate | tout le monde | non (V5) |
| eq-seniors | #/library/catalog | ⚖️ Équilibre et force (60 ans et plus) 30 min · L’équilibre et le renforcement des jambes  | action « catOpen » (cible « eq-seniors ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| poids | #/profile/goals | ⚖️ Perdre du poids | action « goalsToggle » (cible « poids ») | public/views-profile.js:483 | #/profile/goals | tout le monde | non (V5) |
|  | #/profile/body | ⚖️ Pesée complète | action « weighFull » | public/views-profile.js:420 | #/profile/body | tout le monde | non (V5) |
|  | #/library/climbplan | ⚙️ Autres sports, lieux et horaires plusieurs sports, horaires, choix détaillés | action « cpMore » | public/views-climbplan.js:309 | #/library/climbplan | tout le monde | non (V5) |
|  | #/library/generate | ⚡ Au top | action « gForme » | public/views-gen.js:140 | #/library/generate | tout le monde | non (V5) |
| top | #/library/climbplan | ⚡ Au top | action « cpForme » (cible « top ») | public/views-climbplan.js:865 | #/library/climbplan | tout le monde | non (V5) |
|  | #/library/generate | ⚡ Explosivité | action « gPick » | public/views-gen.js:142 | #/library/generate | tout le monde | non (V5) |
| run-30-30 | #/library/catalog | ⚡ Fractionné court 30/30 30 min · 30 s vite, 30 s lent › | action « catOpen » (cible « run-30-30 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
|  | #/library/climbplan | ⚡ Proposer ma séance | action « cpQuick » | public/views-climbplan.js:825 | #/library/climbplan | tout le monde | non (V5) |
|  | #/library/climbplan | ⚡ Puissance | action « cpAimAdd » | public/views-climbplan.js:454 | #/library/climbplan | tout le monde | non (V5) |
|  | #/library/catalog | ✅ Déjà faites | action « catF » | public/views-catalog.js:146 | #/library/catalog | tout le monde | non (V5) |
|  | #/progress | ✉️ Lettre à moi-même Écris à toi dans 3 mois › | action « letterOpen » | public/views-story.js:83 | #/progress, #/progress/summary (2 pages) | tout le monde | non (V5) |
|  | #/library/generate | ✋ Doigts | action « gPick » | public/views-gen.js:142 | #/library/generate | tout le monde | non (V5) |
|  | #/library/best | ✋ Doigts | action « bestCat » | public/views-catalog.js:216 | #/library/best | tout le monde | non (V5) |
|  | #/profile/goals | ✍️ Écrire mon objectif avec mes mots | action « goalWrite » | public/views-profile.js:489 | #/profile/goals | tout le monde | non (V5) |
|  | #/home | ✍️ Je l’écris moi-même | action « newSeance » | public/views-library.js:275 | #/home, #/home/dash (2 pages) | tout le monde | non (V5) |
|  | #/library/climbplan | ✍️ Je préfère l’écrire moi-même Page blanche : tes exercices, ton ordre, tes durées. Aucun | action « newSeance » | public/views-library.js:275 | #/library/climbplan | tout le monde | non (V5) |
| mine | #/profile | ✍️ Mes ajouts Mes propres choix ajoutés aux listes › | action « profSub » (cible « mine ») | public/views-profile.js:108 | #/profile, #/profile/goal (2 pages) | tout le monde | non (V5) |
|  | #/library/generate | ✏️ Je compose | action « gFmt » | public/views-gen.js:75 | #/library/generate | tout le monde | non (V5) |
| aEdit | #/settings/admin | ✏️ Modifier le site Toucher une page pour la modifier, textes, barre du bas, annonces, icô | action « setSub » (cible « aEdit ») | public/views-settings.js:104 | #/settings/admin | administrateur | non (V5) |
|  | #/settings/studio | ✏️ Modifier les textes Touche n’importe quel texte de l’app et réécris-le pour tout le mon | action « textModeOn » | public/content.js:394 | #/settings/studio, #/settings/look, #/settings/changes, #/settings/aEdit (4 pages) | administrateur | non (V5) |
|  | #/home | ✓ Raconter ma séance | action « quickLog » | public/views-agenda.js:90 | #/home, #/home/dash (2 pages) | tout le monde | non (V5) |
| 1 | #/library/catalog | ✨ Adapté à moi | action « catPerso » (cible « 1 ») | public/views-catalog.js:111 | #/library/catalog | tout le monde | non (V5) |
|  | #/library/seances | ✨ Créer une séance | action « cpNew » | public/views-climbplan.js:1090 | #/library/seances | tout le monde | non (V5) |
| rank | #/library/catalog | ✨ Pour toi d’abord | action « catView » (cible « rank ») | public/views-catalog.js:145 | #/library/catalog | tout le monde | non (V5) |
|  | #/settings/content | ❓ Questions fréquentes et sources Dans Aide : ✏️ sur chaque question et chaque source, ＋ p | action « allGo » vers settings/help | public/views-home.js:163 | #/settings/content | administrateur | non (V5) |
|  | #/library/generate | ❤️ Cardio | action « gPick » | public/views-gen.js:142 | #/library/generate | tout le monde | non (V5) |
|  | #/library/best | ❤️ Cardio | action « bestCat » | public/views-catalog.js:216 | #/library/best | tout le monde | non (V5) |
| cardio-maison | #/library/catalog | ❤️ Cardio à la maison, sans sauter 25 min · Le cœur monte sans impacts › | action « catOpen » (cible « cardio-maison ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| sante | #/profile/goals | ❤️ Être en meilleure santé | action « goalsToggle » (cible « sante ») | public/views-profile.js:483 | #/profile/goals | tout le monde | non (V5) |
| body | #/profile | ❤️ Mon corps et mes préférences Poids, âge, forme, aime / évite, zones à ménager › | action « profSub » (cible « body ») | public/views-profile.js:108 | #/profile, #/profile/goal (2 pages) | tout le monde | non (V5) |
|  | #/profile/climbing | ⭐ Mes envies Les blocs et voies à essayer, par site › | action « wishOpen » | public/views-sports.js:44 | #/profile/climbing | tout le monde | non (V5) |
|  | #/library/catalog | ⭐ Mes favoris | action « catF » | public/views-catalog.js:146 | #/library/catalog | tout le monde | non (V5) |
|  | #/profile/equipment | 🌄 ＋ Falaise | action « envNewCrag » | public/views-profile.js:836 | #/profile/equipment | tout le monde | non (V5) |
| voie-continuite | #/library/catalog | 🌊 Continuité : longtemps sans être bouteille 50 min · Grimper longtemps à faible intensit | action « catOpen » (cible « voie-continuite ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| common | #/settings/members | 🌍 Bibliothèque commune Séances partagées par les membres : relire, masquer › | action « libSub » (cible « common ») | public/views-library.js:115 | #/settings/members, #/settings/bugs, #/settings/aInbox (3 pages) | administrateur | non (V5) |
| common | #/library | 🌍 Bibliothèque commune Séances partagées par les membres (non vérifiées) › | action « libSub » (cible « common ») | public/views-library.js:115 | #/library, #/library/home, #/library/shared-edit (3 pages) | tout le monde | non (V5) |
| public | #/profile | 🌍 Partage Je choisis ce que je partage › | action « profSub » (cible « public ») | public/views-profile.js:108 | #/profile, #/profile/goal (2 pages) | tout le monde | non (V5) |
|  | #/profile/climbing | 🌤️ Conditions en falaise Ajoute une falaise (avec ses coordonnées) › | action « wxOpen » | public/views-sports.js:107 | #/profile/climbing | tout le monde | non (V5) |
|  | #/library/catalog | 🌱 Débutant | action « catF » | public/views-catalog.js:146 | #/library/catalog | tout le monde | non (V5) |
|  | #/library/generate | 🌱 Mes faiblesses | action « gOpen » | public/views-gen.js:139 | #/library/generate | tout le monde | non (V5) |
| run-start | #/library/catalog | 🌱 Premier pas : marche et course 25 min · Alterner 2 min de course douce et 1 min de marc | action « catOpen » (cible « run-start ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
|  | #/library/catalog | 🌳 Avancé | action « catF » | public/views-catalog.js:146 | #/library/catalog | tout le monde | non (V5) |
|  | #/library/catalog | 🌿 Intermédiaire | action « catF » | public/views-catalog.js:146 | #/library/catalog | tout le monde | non (V5) |
| recup-active | #/library/catalog | 🌿 Récupération active (jour léger) 25 min · Le lendemain d’une grosse séance › | action « catOpen » (cible « recup-active ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
|  | #/profile/body | 🌿 Silhouette affinée | action « bodySet » | public/views-profile.js:468 | #/profile/body | tout le monde | non (V5) |
| fessiers | #/library/stretch | 🍑 Fessiers | action « stZone » (cible « fessiers ») | public/views-stretch.js:56 | #/library/stretch | tout le monde | non (V5) |
| fessiers-maison | #/library/catalog | 🍑 Fessiers à la maison 35 min · Ponts, fentes et une jambe à la fois › | action « catOpen » (cible « fessiers-maison ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
|  | #/profile/body | 🍑 Fessiers plus galbés | action « bodySet » | public/views-profile.js:468 | #/profile/body | tout le monde | non (V5) |
|  | #/profile/body | 🍫 Abdos visibles | action « bodySet » | public/views-profile.js:468 | #/profile/body | tout le monde | non (V5) |
|  | #/profile/climbing | 🎒 Matériel : bien choisir Chaussons, corde, crashpad… et quand les changer › | action « gearOpen » | public/views-sports.js:129 | #/profile/climbing | tout le monde | non (V5) |
| blc-styles | #/library/catalog | 🎨 Tous les styles en une séance 60 min · Dalle, dévers, talons, dynos › | action « catOpen » (cible « blc-styles ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
|  | #/progress | 🎯 Me proposer une séance | action « genOpen » | public/views-home.js:166 | #/progress, #/progress/summary (2 pages) | tout le monde | non (V5) |
|  | #/library/generate | 🎯 Mes objectifs | action « gOpen » | public/views-gen.js:139 | #/library/generate | tout le monde | non (V5) |
|  | #/settings/data | 🎯 Mes objectifs et performances 6 objectifs en cours 0 performance notée 0 bloc ou voie n | action « allGo » vers profile/goals | public/views-home.js:163 | #/settings/data | tout le monde | non (V5) |
|  | #/home/cal | 🎯 Objectif daté Compétition, course, sortie : un programme à rebours jusqu’à la date › | action « eventGoal » | public/views-planning.js:209 | #/home/cal | tout le monde | non (V5) |
| goals | #/profile | 🎯 Objectifs Ce que je veux réussir, avec une date › | action « profSub » (cible « goals ») | public/views-profile.js:108 | #/profile, #/profile/goal (2 pages) | tout le monde | non (V5) |
| 2 | #/library/climbplan | 🎯 Objectifs détaillés › | action « cpStepTo » (cible « 2 ») | public/views-climbplan.js:859 | #/library/climbplan | tout le monde | non (V5) |
| focus | #/library/catalog | 🎯 Par muscle ou compétence | action « catView » (cible « focus ») | public/views-catalog.js:145 | #/library/catalog | tout le monde | non (V5) |
|  | #/library/climbplan | 🎯 Technique | action « cpAimAdd » | public/views-climbplan.js:454 | #/library/climbplan | tout le monde | non (V5) |
| voie-perf | #/library/catalog | 🏁 Voie : essais après-midi 90 min · Échauffement progressif, à vue puis essais sur une vo | action « catOpen » (cible « voie-perf ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-running-seuil-2-20 | #/library/catalog | 🏃 Allure soutenue (seuil) · 25 min avancé · 2 exercices ciblés › | action « catOpen » (cible « gen-running-seuil-2-20 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-running-seuil-1-20 | #/library/catalog | 🏃 Allure soutenue (seuil) · 25 min intermédiaire · 2 exercices ciblés › | action « catOpen » (cible « gen-running-seuil-1-20 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-running-seuil-1-40 | #/library/catalog | 🏃 Allure soutenue (seuil) · 40 min intermédiaire · 2 exercices ciblés › | action « catOpen » (cible « gen-running-seuil-1-40 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-running-seuil-2-40 | #/library/catalog | 🏃 Allure soutenue (seuil) · 45 min avancé · 2 exercices ciblés › | action « catOpen » (cible « gen-running-seuil-2-40 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-running-seuil-0-40 | #/library/catalog | 🏃 Allure soutenue (seuil) · 45 min débutant · 2 exercices ciblés › | action « catOpen » (cible « gen-running-seuil-0-40 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-running-seuil-1-60 | #/library/catalog | 🏃 Allure soutenue (seuil) · 60 min intermédiaire · 3 exercices ciblés › | action « catOpen » (cible « gen-running-seuil-1-60 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
|  | #/progress/records | 🏃 Allures et prévisions de course Depuis ta VMA ou un temps de course › | action « paceOpen » | public/views-sports.js:190 | #/progress/records, #/profile/perfs (2 pages) | tout le monde | non (V5) |
| running | #/home | 🏃 Course | action « xpSport » (cible « running ») | public/views-express.js:39 | #/home, #/home/dash (2 pages) | tout le monde | non (V5) |
|  | #/library/catalog | 🏃 Course | action « catF » | public/views-catalog.js:146 | #/library/catalog | tout le monde | non (V5) |
|  | #/home/setup | 🏃 Course à pied | action « setPick » | public/views-setup.js:124 | #/home/setup | tout le monde | non (V5) |
|  | #/library/generate | 🏃 Course à pied | action « gSet » | public/views-library.js:605 | #/library/generate | tout le monde | non (V5) |
| running | #/library/climbplan | 🏃 Course à pied | action « cpSport » (cible « running ») | public/views-climbplan.js:848 | #/library/climbplan | tout le monde | non (V5) |
| running | #/library/climbplan | 🏃 Course à pied | action « cpSport2 » (cible « running ») | public/views-climbplan.js:850 | #/library/climbplan | tout le monde | non (V5) |
|  | #/settings/content | 🏃 Course à pied | action « admAct » | public/content.js:233 | #/settings/content | administrateur | non (V5) |
| running | #/profile/activities | 🏃 Course à pied Pas pour l’instant › | action « sportPick » (cible « running ») | public/views-profile.js:189 | #/profile/activities | tout le monde | non (V5) |
| gen-running-endurance_aerobie-0-40 | #/library/catalog | 🏃 Endurance fondamentale · 50 min débutant · 2 exercices ciblés › | action « catOpen » (cible « gen-running-endurance_aerobie-0-40 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-running-gainage_anterieur-2-20 | #/library/catalog | 🏃 Gainage antérieur · 15 min avancé · 2 exercices ciblés › | action « catOpen » (cible « gen-running-gainage_anterieur-2-20 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-running-gainage_anterieur-0-20 | #/library/catalog | 🏃 Gainage antérieur · 15 min débutant · 5 exercices ciblés › | action « catOpen » (cible « gen-running-gainage_anterieur-0-20 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-running-gainage_anterieur-1-20 | #/library/catalog | 🏃 Gainage antérieur · 15 min intermédiaire · 3 exercices ciblés › | action « catOpen » (cible « gen-running-gainage_anterieur-1-20 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-running-gainage_anterieur-1-40 | #/library/catalog | 🏃 Gainage antérieur · 30 min intermédiaire · 5 exercices ciblés › | action « catOpen » (cible « gen-running-gainage_anterieur-1-40 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-running-gainage_anterieur-2-40 | #/library/catalog | 🏃 Gainage antérieur · 40 min avancé · 5 exercices ciblés › | action « catOpen » (cible « gen-running-gainage_anterieur-2-40 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-running-mobilite_hanches-1-20 | #/library/catalog | 🏃 Mobilité des hanches · 15 min intermédiaire · 2 exercices ciblés › | action « catOpen » (cible « gen-running-mobilite_hanches-1-20 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-running-mobilite_hanches-2-20 | #/library/catalog | 🏃 Mobilité des hanches · 20 min avancé · 2 exercices ciblés › | action « catOpen » (cible « gen-running-mobilite_hanches-2-20 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-running-mobilite_hanches-0-20 | #/library/catalog | 🏃 Mobilité des hanches · 20 min débutant · 5 exercices ciblés › | action « catOpen » (cible « gen-running-mobilite_hanches-0-20 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-running-mobilite_hanches-0-40 | #/library/catalog | 🏃 Mobilité des hanches · 30 min débutant · 8 exercices ciblés › | action « catOpen » (cible « gen-running-mobilite_hanches-0-40 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-running-mobilite_hanches-2-40 | #/library/catalog | 🏃 Mobilité des hanches · 35 min avancé · 4 exercices ciblés › | action « catOpen » (cible « gen-running-mobilite_hanches-2-40 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-running-mobilite_hanches-1-40 | #/library/catalog | 🏃 Mobilité des hanches · 40 min intermédiaire · 6 exercices ciblés › | action « catOpen » (cible « gen-running-mobilite_hanches-1-40 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-running-mobilite_hanches-1-60 | #/library/catalog | 🏃 Mobilité des hanches · 45 min intermédiaire · 8 exercices ciblés › | action « catOpen » (cible « gen-running-mobilite_hanches-1-60 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-running-mobilite_hanches-2-60 | #/library/catalog | 🏃 Mobilité des hanches · 50 min avancé · 8 exercices ciblés › | action « catOpen » (cible « gen-running-mobilite_hanches-2-60 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-running-technique_course-0-20 | #/library/catalog | 🏃 Technique de course · 20 min débutant · 2 exercices ciblés › | action « catOpen » (cible « gen-running-technique_course-0-20 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-running-technique_course-1-20 | #/library/catalog | 🏃 Technique de course · 20 min intermédiaire · 2 exercices ciblés › | action « catOpen » (cible « gen-running-technique_course-1-20 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-running-technique_course-2-20 | #/library/catalog | 🏃 Technique de course · 25 min avancé · 2 exercices ciblés › | action « catOpen » (cible « gen-running-technique_course-2-20 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-running-technique_course-2-40 | #/library/catalog | 🏃 Technique de course · 35 min avancé · 3 exercices ciblés › | action « catOpen » (cible « gen-running-technique_course-2-40 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-running-technique_course-0-40 | #/library/catalog | 🏃 Technique de course · 35 min débutant · 6 exercices ciblés › | action « catOpen » (cible « gen-running-technique_course-0-40 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-running-technique_course-1-40 | #/library/catalog | 🏃 Technique de course · 35 min intermédiaire · 5 exercices ciblés › | action « catOpen » (cible « gen-running-technique_course-1-40 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-running-technique_course-1-60 | #/library/catalog | 🏃 Technique de course · 45 min intermédiaire · 6 exercices ciblés › | action « catOpen » (cible « gen-running-technique_course-1-60 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-running-technique_course-2-60 | #/library/catalog | 🏃 Technique de course · 55 min avancé · 6 exercices ciblés › | action « catOpen » (cible « gen-running-technique_course-2-60 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-running-vitesse-0-20 | #/library/catalog | 🏃 Vitesse · 15 min débutant · 2 exercices ciblés › | action « catOpen » (cible « gen-running-vitesse-0-20 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-running-vitesse-2-20 | #/library/catalog | 🏃 Vitesse · 20 min avancé · 2 exercices ciblés › | action « catOpen » (cible « gen-running-vitesse-2-20 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-running-vitesse-1-20 | #/library/catalog | 🏃 Vitesse · 20 min intermédiaire · 2 exercices ciblés › | action « catOpen » (cible « gen-running-vitesse-1-20 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-running-vitesse-2-40 | #/library/catalog | 🏃 Vitesse · 30 min avancé · 3 exercices ciblés › | action « catOpen » (cible « gen-running-vitesse-2-40 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-running-vitesse-1-40 | #/library/catalog | 🏃 Vitesse · 30 min intermédiaire · 3 exercices ciblés › | action « catOpen » (cible « gen-running-vitesse-1-40 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-running-vitesse-2-60 | #/library/catalog | 🏃 Vitesse · 55 min avancé · 4 exercices ciblés › | action « catOpen » (cible « gen-running-vitesse-2-60 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-running-vitesse-1-60 | #/library/catalog | 🏃 Vitesse · 55 min intermédiaire · 4 exercices ciblés › | action « catOpen » (cible « gen-running-vitesse-1-60 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| activities | #/profile | 🏅 Mes sports Les sports que je fais, mon niveau › | action « profSub » (cible « activities ») | public/views-profile.js:108 | #/profile, #/profile/goal (2 pages) | tout le monde | non (V5) |
| step | #/progress/history | 🏆 Étapes et records | action « jFilter » (cible « step ») | public/views-progress.js:165 | #/progress/history, #/progress/timeline, #/progress/journal (3 pages) | tout le monde | non (V5) |
|  | #/profile/climbing | 🏆 Mode compétition Tops, zones, essais ; chrono 4 min / 4 min › | action « compOpen » | public/views-sports.js:54 | #/profile/climbing | tout le monde | non (V5) |
|  | #/profile/climbing | 🏆 Pyramide, maxima et test de doigts Dans Records et mesures › | action « allGo » vers profile/perfs | public/views-home.js:163 | #/profile/climbing | tout le monde | non (V5) |
| perfs | #/profile | 🏆 Records et mesures Mesures, records et cotations › | action « profSub » (cible « perfs ») | public/views-profile.js:108 | #/profile, #/profile/goal (2 pages) | tout le monde | non (V5) |
|  | #/progress/records | 🏊 Compteur de longueurs Natation : distance et temps aux 100 m › | action « lapsOpen » | public/views-sports.js:208 | #/progress/records, #/profile/perfs (2 pages) | tout le monde | non (V5) |
|  | #/home/setup | 🏊 Natation | action « setPick » | public/views-setup.js:124 | #/home/setup | tout le monde | non (V5) |
|  | #/library/generate | 🏊 Natation | action « gSet » | public/views-library.js:605 | #/library/generate | tout le monde | non (V5) |
|  | #/library/catalog | 🏊 Natation | action « catF » | public/views-catalog.js:146 | #/library/catalog | tout le monde | non (V5) |
|  | #/settings/content | 🏊 Natation | action « admAct » | public/content.js:233 | #/settings/content | administrateur | non (V5) |
|  | #/progress/records | 🏋️ Charges max estimées (1RM) D’après tes séries, et le tableau des pourcentages › | action « rmOpen » | public/views-sports.js:172 | #/progress/records, #/profile/perfs (2 pages) | tout le monde | non (V5) |
|  | #/library/climbplan | 🏋️ Force | action « cpAimAdd » | public/views-climbplan.js:454 | #/library/climbplan | tout le monde | non (V5) |
| gym | #/library | 🏋️ Ma salle de sport Tes machines, la séance du jour, tes charges et réglages › | action « libSub » (cible « gym ») | public/views-library.js:115 | #/library, #/library/home, #/library/shared-edit (3 pages) | tout le monde | non (V5) |
|  | #/settings/data | 🏋️ Mes séances 0 séance enregistrée Aucune séance faite notée. › | action « allGo » vers library/seances | public/views-home.js:163 | #/settings/data | tout le monde | non (V5) |
| strength | #/home | 🏋️ Muscu | action « xpSport » (cible « strength ») | public/views-express.js:39 | #/home, #/home/dash (2 pages) | tout le monde | non (V5) |
|  | #/library/catalog | 🏋️ Muscu | action « catF » | public/views-catalog.js:146 | #/library/catalog | tout le monde | non (V5) |
|  | #/home/setup | 🏋️ Musculation | action « setPick » | public/views-setup.js:124 | #/home/setup | tout le monde | non (V5) |
|  | #/library/generate | 🏋️ Musculation | action « gSet » | public/views-library.js:605 | #/library/generate | tout le monde | non (V5) |
| strength | #/library/climbplan | 🏋️ Musculation | action « cpSport » (cible « strength ») | public/views-climbplan.js:848 | #/library/climbplan | tout le monde | non (V5) |
| strength | #/library/climbplan | 🏋️ Musculation | action « cpSport2 » (cible « strength ») | public/views-climbplan.js:850 | #/library/climbplan | tout le monde | non (V5) |
|  | #/settings/content | 🏋️ Musculation | action « admAct » | public/content.js:233 | #/settings/content | administrateur | non (V5) |
| strength | #/profile/activities | 🏋️ Musculation Pas pour l’instant › | action « sportPick » (cible « strength ») | public/views-profile.js:189 | #/profile/activities | tout le monde | non (V5) |
| muscle | #/profile/goals | 🏋️ Prendre du muscle | action « goalsToggle » (cible « muscle ») | public/views-profile.js:483 | #/profile/goals | tout le monde | non (V5) |
| session | #/progress/history | 🏋️ Séances | action « jFilter » (cible « session ») | public/views-progress.js:165 | #/progress/history, #/progress/timeline, #/progress/journal (3 pages) | tout le monde | non (V5) |
| run-vitesse | #/library/catalog | 🏎️ Vitesse : lignes droites et fractionné court 40 min · Éducatifs, accélérations progres | action « catOpen » (cible « run-vitesse ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
|  | #/profile/body | 🏔️ Épaules plus larges | action « bodySet » | public/views-profile.js:468 | #/profile/body | tout le monde | non (V5) |
| str-maison | #/library/catalog | 🏠 Renfo maison sans matériel 30 min · Tout le corps avec le poids du corps › | action « catOpen » (cible « str-maison ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
|  | #/profile/equipment | 🏢 ＋ Salle d’escalade | action « envNewGym » | public/views-profile.js:835 | #/profile/equipment | tout le monde | non (V5) |
| bugs | #/settings/members | 🐞 Signalements | action « setSub » (cible « bugs ») | public/views-settings.js:104 | #/settings/members, #/settings/bugs, #/settings/aInbox (3 pages) | administrateur | non (V5) |
| bug | #/settings/news | 🐞 Signaler un bug Un problème ? Dis-le nous › | action « setSub » (cible « bug ») | public/views-settings.js:104 | #/settings/news | tout le monde | non (V5) |
| run-easy | #/library/catalog | 🐢 Footing en endurance fondamentale 40 min · Courir facile, en pouvant parler › | action « catOpen » (cible « run-easy ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
|  | #/settings/maintMode | 🐣 Voir l’app comme un nouveau membre Ce que découvre quelqu’un qui arrive › | action « adminNewbie » | public/views-community.js:80 | #/settings/maintMode, #/settings/users, #/settings/aPeople (3 pages) | administrateur | non (V5) |
|  | #/settings/data | 👤 Mon compte Nom affiché : InventaireV1 Mot de passe : enregistré chiffré (personne ne pe | action « allGo » vers settings/account | public/views-home.js:163 | #/settings/data | tout le monde | non (V5) |
| account | #/settings | 👤 Mon compte Nom, mot de passe, déconnexion, suppression › | action « setSub » (cible « account ») | public/views-settings.js:104 | #/settings, #/settings/main (2 pages) | tout le monde | non (V5) |
| users | #/settings/maintMode | 👥 Comptes | action « setSub » (cible « users ») | public/views-settings.js:104 | #/settings/maintMode, #/settings/users, #/settings/aPeople (3 pages) | administrateur | non (V5) |
| aPeople | #/settings/admin | 👥 Personnes et accès Une carte par compte (rôle, fonctions coupées, accès, mot de passe), | action « setSub » (cible « aPeople ») | public/views-settings.js:104 | #/settings/admin | administrateur | non (V5) |
|  | #/settings/studio | 💡 Ajouter un raccourci Une indication cliquable sur une page, qui mène à une autre › | action « hintNew » | public/content.js:236 | #/settings/studio, #/settings/look, #/settings/changes, #/settings/aEdit (4 pages) | administrateur | non (V5) |
| idea | #/settings/news | 💡 Proposer une amélioration Une idée, une modification ? Les administrateurs répondent › | action « ideaNew » (cible « idea ») | public/content.js:514 | #/settings/news | tout le monde | non (V5) |
|  | #/profile/body | 💥 Au top | action « bodySet » | public/views-profile.js:468 | #/profile/body | tout le monde | non (V5) |
| bras | #/library/stretch | 💪 Bras (biceps, triceps) | action « stZone » (cible « bras ») | public/views-stretch.js:56 | #/library/stretch | tout le monde | non (V5) |
|  | #/profile/body | 💪 Bras plus gros | action « bodySet » | public/views-profile.js:468 | #/profile/body | tout le monde | non (V5) |
|  | #/library/generate | 💪 Coudes | action « gPick » | public/views-gen.js:142 | #/library/generate | tout le monde | non (V5) |
| force | #/profile/goals | 💪 Devenir plus fort(e) | action « goalsToggle » (cible « force ») | public/views-profile.js:483 | #/profile/goals | tout le monde | non (V5) |
|  | #/library/generate | 💪 En forme | action « gForme » | public/views-gen.js:140 | #/library/generate | tout le monde | non (V5) |
| fresh | #/library/climbplan | 💪 En forme | action « cpForme » (cible « fresh ») | public/views-climbplan.js:865 | #/library/climbplan | tout le monde | non (V5) |
| gen-conditioning-equilibre-2-20 | #/library/catalog | 💪 Équilibre · 20 min avancé · 2 exercices ciblés › | action « catOpen » (cible « gen-conditioning-equilibre-2-20 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-conditioning-equilibre-1-20 | #/library/catalog | 💪 Équilibre · 20 min intermédiaire · 2 exercices ciblés › | action « catOpen » (cible « gen-conditioning-equilibre-1-20 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-conditioning-equilibre-2-40 | #/library/catalog | 💪 Équilibre · 35 min avancé · 3 exercices ciblés › | action « catOpen » (cible « gen-conditioning-equilibre-2-40 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| exercises | #/library | 💪 Exercices 295 exercices, et le top pour toi › | action « libSub » (cible « exercises ») | public/views-library.js:115 | #/library, #/library/home, #/library/shared-edit (3 pages) | tout le monde | non (V5) |
|  | #/settings/content | 💪 Exercices Ouvre un exercice puis ✏️ Modifier ; ou crée-en un pour tout le monde › | action « allGo » vers library/exercises | public/views-home.js:163 | #/settings/content | administrateur | non (V5) |
|  | #/library/generate | 💪 Mes forces | action « gOpen » | public/views-gen.js:139 | #/library/generate | tout le monde | non (V5) |
| gen-conditioning-mobilite_hanches-2-20 | #/library/catalog | 💪 Mobilité des hanches · 15 min avancé · 2 exercices ciblés › | action « catOpen » (cible « gen-conditioning-mobilite_hanches-2-20 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-conditioning-mobilite_hanches-0-20 | #/library/catalog | 💪 Mobilité des hanches · 15 min débutant · 4 exercices ciblés › | action « catOpen » (cible « gen-conditioning-mobilite_hanches-0-20 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-conditioning-mobilite_hanches-1-20 | #/library/catalog | 💪 Mobilité des hanches · 20 min intermédiaire · 3 exercices ciblés › | action « catOpen » (cible « gen-conditioning-mobilite_hanches-1-20 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-conditioning-mobilite_hanches-0-40 | #/library/catalog | 💪 Mobilité des hanches · 30 min débutant · 9 exercices ciblés › | action « catOpen » (cible « gen-conditioning-mobilite_hanches-0-40 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-conditioning-mobilite_hanches-1-40 | #/library/catalog | 💪 Mobilité des hanches · 35 min intermédiaire · 5 exercices ciblés › | action « catOpen » (cible « gen-conditioning-mobilite_hanches-1-40 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-conditioning-mobilite_hanches-2-40 | #/library/catalog | 💪 Mobilité des hanches · 40 min avancé · 5 exercices ciblés › | action « catOpen » (cible « gen-conditioning-mobilite_hanches-2-40 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-conditioning-mobilite_hanches-2-60 | #/library/catalog | 💪 Mobilité des hanches · 55 min avancé · 8 exercices ciblés › | action « catOpen » (cible « gen-conditioning-mobilite_hanches-2-60 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-conditioning-mobilite_hanches-1-60 | #/library/catalog | 💪 Mobilité des hanches · 55 min intermédiaire · 10 exercices ciblés › | action « catOpen » (cible « gen-conditioning-mobilite_hanches-1-60 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
|  | #/library/best | 💪 Poussée | action « bestCat » | public/views-catalog.js:216 | #/library/best | tout le monde | non (V5) |
| conditioning | #/home | 💪 Renfo | action « xpSport » (cible « conditioning ») | public/views-express.js:39 | #/home, #/home/dash (2 pages) | tout le monde | non (V5) |
|  | #/library/catalog | 💪 Renfo | action « catF » | public/views-catalog.js:146 | #/library/catalog | tout le monde | non (V5) |
|  | #/home/setup | 💪 Renforcement / préparation physique | action « setPick » | public/views-setup.js:124 | #/home/setup | tout le monde | non (V5) |
|  | #/library/generate | 💪 Renforcement / préparation physique | action « gSet » | public/views-library.js:605 | #/library/generate | tout le monde | non (V5) |
| conditioning | #/library/climbplan | 💪 Renforcement / préparation physique | action « cpSport » (cible « conditioning ») | public/views-climbplan.js:848 | #/library/climbplan | tout le monde | non (V5) |
|  | #/settings/content | 💪 Renforcement / préparation physique | action « admAct » | public/content.js:233 | #/settings/content | administrateur | non (V5) |
| conditioning | #/profile/activities | 💪 Renforcement / préparation physique Pas pour l’instant › | action « sportPick » (cible « conditioning ») | public/views-profile.js:189 | #/profile/activities | tout le monde | non (V5) |
| assistant | #/settings/lab | 💬 Assistant du site | action « setSub » (cible « assistant ») | public/views-settings.js:104 | #/settings/lab, #/settings/assistant, #/settings/aAI (3 pages) | administrateur | non (V5) |
|  | #/settings/studio | 💬 Brouillon avec l’assistant Décris le texte ou l’annonce à préparer › | action « studioAi » | public/views-studio.js:183 | #/settings/studio, #/settings/look, #/settings/changes, #/settings/aEdit (4 pages) | administrateur | non (V5) |
|  | #/home | 💬 Décrire mon envie | action « expressOpen » | public/views-experience.js:24 | #/home, #/home/dash (2 pages) | tout le monde | non (V5) |
| aAI | #/settings/admin | 💬 IA du site Assistant du site et laboratoire (facultatifs) › | action « setSub » (cible « aAI ») | public/views-settings.js:104 | #/settings/admin | administrateur | non (V5) |
|  | #/settings/lab | 💻 Proposer dans le code | action « asCodeNow » | public/views-assistant.js:163 | #/settings/lab, #/settings/assistant, #/settings/aAI (3 pages) | administrateur | non (V5) |
| code | #/settings/audit | 💻 Propositions de code | action « setSub » (cible « code ») | public/views-settings.js:104 | #/settings/audit, #/settings/health, #/settings/maint, #/settings/code, #/settings/push, #/settings/aTech (6 pages) | administrateur | non (V5) |
|  | #/progress | 📅 Mon année en sport Tes chiffres, tes sports, tes réussites › | action « yearOpen » | public/views-story.js:121 | #/progress, #/progress/summary (2 pages) | tout le monde | non (V5) |
|  | #/home/cal | 📅 Ta semaine en 10 secondes Le bilan de la semaine en cours › | action « weekReviewOpen » | public/views-planning.js:278 | #/home/cal | tout le monde | non (V5) |
|  | #/profile/climbing | 📊 Mes styles À vue, flash, après travail ; ce qui te réussit (dévers, dalle…) › | action « styleOpen » | public/views-sports.js:31 | #/profile/climbing | tout le monde | non (V5) |
|  | #/settings/maintMode | 📊 Statistiques anonymes Totaux sur tous les comptes, sans aucune donnée personnelle › | action « adminStatsOpen » | public/views-community.js:65 | #/settings/maintMode, #/settings/users, #/settings/aPeople (3 pages) | administrateur | non (V5) |
|  | #/home | 📋 Coller un texte | action « openImport » | public/views-library.js:580 | #/home, #/home/dash (2 pages) | tout le monde | non (V5) |
| seances | #/library | 📋 Mes séances Tes séances : lancer, modifier, planifier › | action « libSub » (cible « seances ») | public/views-library.js:115 | #/library, #/library/home, #/library/shared-edit (3 pages) | tout le monde | non (V5) |
| bilan | #/profile | 📋 Mon bilan physique Mes repères et les tests disponibles › | action « profSub » (cible « bilan ») | public/views-profile.js:108 | #/profile, #/profile/goal (2 pages) | tout le monde | non (V5) |
|  | #/profile/climbing | 📌 Mes projets Rangés avec tes objectifs › | action « goProjects » | public/views-climb.js:82 | #/profile/climbing | tout le monde | non (V5) |
|  | #/profile/climbing | 📌 Nouveau projet | action « projNew » | public/views-climb.js:181 | #/profile/climbing | tout le monde | non (V5) |
|  | #/library/generate | 📍 Lieu et matériel | action « gOpen » | public/views-gen.js:139 | #/library/generate | tout le monde | non (V5) |
| equipment | #/profile | 📍 Mes lieux Salles, falaises, maison et leur matériel › | action « profSub » (cible « equipment ») | public/views-profile.js:108 | #/profile, #/profile/goal (2 pages) | tout le monde | non (V5) |
|  | #/settings/data | 📍 Où sont mes données Sur ton téléphone (pour marcher hors connexion) et sur le serveur d | action « allGo » vers settings/data | public/views-home.js:163 | #/settings/data | tout le monde | non (V5) |
|  | #/profile/understand | 📏 3 mesures à faire pour mieux te connaître Dans Records et mesures › | action « allGo » vers profile/perfs | public/views-home.js:163 | #/profile/understand | tout le monde | non (V5) |
|  | #/profile/body | 📏 Mensurations | action « measureAll » | public/views-profile.js:425 | #/profile/body | tout le monde | non (V5) |
| perf | #/progress/history | 📏 Mesures | action « jFilter » (cible « perf ») | public/views-progress.js:165 | #/progress/history, #/progress/timeline, #/progress/journal (3 pages) | tout le monde | non (V5) |
| catalog | #/library | 📖 Carnet de séances 513 séances prêtes, de débutant à avancé, pour chaque sport › | action « libSub » (cible « catalog ») | public/views-library.js:115 | #/library, #/library/home, #/library/shared-edit (3 pages) | tout le monde | non (V5) |
|  | #/settings/content | 📖 Carnet de séances Ouvre une séance du carnet puis ✏️ Modifier › | action « allGo » vers library/catalog | public/views-home.js:163 | #/settings/content | administrateur | non (V5) |
| book | #/library/catalog | 📖 Par sport et niveau | action « catView » (cible « book ») | public/views-catalog.js:145 | #/library/catalog | tout le monde | non (V5) |
| catalog | #/home | 📖 Séance prête | action « libSub » (cible « catalog ») | public/views-library.js:115 | #/home, #/home/dash (2 pages) | tout le monde | non (V5) |
| 0 | #/library/catalog | 📚 Tout le carnet | action « catPerso » (cible « 0 ») | public/views-catalog.js:111 | #/library/catalog | tout le monde | non (V5) |
| audit | #/settings/audit | 📜 Journal | action « setSub » (cible « audit ») | public/views-settings.js:104 | #/settings/audit, #/settings/health, #/settings/maint, #/settings/code, #/settings/push, #/settings/aTech (6 pages) | administrateur | non (V5) |
| journal | #/progress | 📝 Journal Séances, blocs et voies, mesures, notes, étapes › | action « progSub » (cible « journal ») | public/views-progress.js:44 | #/progress, #/progress/summary (2 pages) | tout le monde | non (V5) |
| note | #/progress/history | 📝 Notes | action « jFilter » (cible « note ») | public/views-progress.js:165 | #/progress/history, #/progress/timeline, #/progress/journal (3 pages) | tout le monde | non (V5) |
| changes | #/settings/studio | 📝 Tout ce qui a été modifié | action « setSub » (cible « changes ») | public/views-settings.js:104 | #/settings/studio, #/settings/look, #/settings/changes, #/settings/aEdit (4 pages) | administrateur | non (V5) |
|  | #/home/cal | 📡 Abonnement agenda Ton planning toujours à jour dans ton agenda (Google, iPhone, Outlook | action « icalOpen » | public/views-planning.js:281 | #/home/cal | tout le monde | non (V5) |
|  | #/settings/studio | 📣 Écrire une annonce Un message à tous, envoyé en notification › | action « announceNew » | public/content.js:438 | #/settings/studio, #/settings/look, #/settings/changes, #/settings/aEdit (4 pages) | administrateur | non (V5) |
|  | #/settings/data | 📥 Exporter | action « export » | public/views-settings.js:282 | #/settings/data | tout le monde | non (V5) |
|  | #/progress/records | 📥 Importer une activité (GPX, TCX) Depuis ta montre ou ton appli de course › | action « importOpen » | public/views-sports.js:234 | #/progress/records, #/profile/perfs (2 pages) | tout le monde | non (V5) |
|  | #/settings/audit | 📦 Sauvegarder le contenu commun Télécharger une copie des contenus publiés › | action « adminGlobalExport » | public/views-community.js:89 | #/settings/audit, #/settings/health, #/settings/maint, #/settings/code, #/settings/push, #/settings/aTech (6 pages) | administrateur | non (V5) |
| members | #/settings/members | 📬 Demandes des membres | action « setSub » (cible « members ») | public/views-settings.js:104 | #/settings/members, #/settings/bugs, #/settings/aInbox (3 pages) | administrateur | non (V5) |
| aInbox | #/settings/admin | 📬 Signalements et demandes Problèmes signalés, demandes des membres, idées à voter, bibli | action « setSub » (cible « aInbox ») | public/views-settings.js:104 | #/settings/admin | administrateur | non (V5) |
|  | #/home/cal | 📲 Ajouter mes séances à l’agenda du téléphone Un fichier, une fois (programme et séances  | action « icsExport » | public/views-home.js:369 | #/home/cal | tout le monde | non (V5) |
|  | #/home | 📲 Installer | action « installNow » | public/views-setup.js:315 | #/home, #/settings, #/home/dash, #/settings/main (4 pages) | tout le monde | non (V5) |
| shareapp | #/settings | 📲 Partager le site Lien et QR code à montrer ou envoyer à un proche › | action « shareApp » (cible « shareapp ») | public/views-settings.js:65 | #/settings, #/settings/main (2 pages) | tout le monde | non (V5) |
|  | #/profile/climbing | 📶 Dynamomètre (expérimental) Ta force de doigts mesurée en Bluetooth › | action « dynoOpen » | public/views-sports.js:132 | #/profile/climbing | tout le monde | non (V5) |
|  | #/progress | 📷 Photos de progrès Privées : restent sur ce téléphone › | action « photosOpen » | public/views-story.js:194 | #/progress, #/progress/summary (2 pages) | tout le monde | non (V5) |
| media | #/progress/history | 📷 Photos et vidéos | action « jFilter » (cible « media ») | public/views-progress.js:165 | #/progress/history, #/progress/timeline, #/progress/journal (3 pages) | tout le monde | non (V5) |
| str-circuit | #/library/catalog | 🔄 Circuit cardio-renfo 30 min · Enchaîner les exercices avec peu de repos garde le cœur h | action « catOpen » (cible « str-circuit ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| sync | #/settings/data | 🔄 Synchronisation État de l’envoi de tes données › | action « setSub » (cible « sync ») | public/views-settings.js:104 | #/settings/data | tout le monde | non (V5) |
|  | #/settings/sync | 🔄 Synchroniser maintenant | action « syncNow » | public/views-settings.js:388 | #/settings/sync | tout le monde | non (V5) |
|  | #/library/generate | 🔄 Tout le corps | action « gPick » | public/views-gen.js:142 | #/library/generate | tout le monde | non (V5) |
| abdos | #/library/stretch | 🔆 Abdos et flancs | action « stZone » (cible « abdos ») | public/views-stretch.js:56 | #/library/stretch | tout le monde | non (V5) |
| endurance | #/profile/goals | 🔋 Avoir plus d’endurance / de cardio | action « goalsToggle » (cible « endurance ») | public/views-profile.js:483 | #/profile/goals | tout le monde | non (V5) |
|  | #/library/climbplan | 🔋 Endurance | action « cpAimAdd » | public/views-climbplan.js:454 | #/library/climbplan | tout le monde | non (V5) |
| search | #/library | 🔍 Rechercher Une séance, un exercice, une capacité… › | action « libSub » (cible « search ») | public/views-library.js:115 | #/library, #/library/home, #/library/shared-edit (3 pages) | tout le monde | non (V5) |
|  | #/profile/analyse | 🔍 Tendances et diagnostics Peu travaillé, objectifs délaissés, pourquoi je stagne › | action « allGo » vers progress/analyses | public/views-home.js:163 | #/profile/analyse | tout le monde | non (V5) |
|  | #/library/catalog | 🔎 Filtres 132 séances ▴ | action « catFToggle » | public/views-catalog.js:112 | #/library/catalog | tout le monde | non (V5) |
| analyse | #/profile | 🔎 Mon analyse Mes capacités : faits, estimations et inconnues › | action « profSub » (cible « analyse ») | public/views-profile.js:108 | #/profile, #/profile/goal (2 pages) | tout le monde | non (V5) |
| understand | #/profile/analyse | 🔎 Pourquoi ces conseils Ce que l’app sait de toi, et ce qui manque › | action « profSub » (cible « understand ») | public/views-profile.js:108 | #/profile/analyse | tout le monde | non (V5) |
|  | #/settings/session | 🔔 Écouter | action « soundTest » | public/views-settings.js:221 | #/settings/session | tout le monde | non (V5) |
| push | #/settings/audit | 🔔 Notifications de mise à jour | action « setSub » (cible « push ») | public/views-settings.js:104 | #/settings/audit, #/settings/health, #/settings/maint, #/settings/code, #/settings/push, #/settings/aTech (6 pages) | administrateur | non (V5) |
|  | #/settings/notifs | 🔔 Ouvrir mes notifications | action « notifOpen » | public/inbox.js:78 | #/settings/notifs | tout le monde | non (V5) |
| integrations | #/settings/data | 🔗 Applications connectées Strava, montres et imports sportifs › | action « setSub » (cible « integrations ») | public/views-settings.js:104 | #/settings/data | tout le monde | non (V5) |
| lombaires-solides | #/library/catalog | 🔙 Bas du dos solide 30 min · Le bas du dos se protège en le rendant fort et stable › | action « catOpen » (cible « lombaires-solides ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| dos | #/library/stretch | 🔙 Dos (dorsaux, haut du dos) | action « stZone » (cible « dos ») | public/views-stretch.js:56 | #/library/stretch | tout le monde | non (V5) |
|  | #/library/generate | 🔙 Dos, lombaires | action « gPick » | public/views-gen.js:142 | #/library/generate | tout le monde | non (V5) |
| muscle_up | #/profile/goals | 🔝 Muscle-up | action « goalNewSkill » (cible « muscle_up ») | public/views-profile.js:596 | #/profile/goals | tout le monde | non (V5) |
| run-tempo | #/library/catalog | 🔥 Allure seuil (tempo) 45 min · Deux blocs de 10 minutes à allure « confortablement diffi | action « catOpen » (cible « run-tempo ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
|  | #/profile/body | 🔥 Corps plus sec (moins de gras) | action « bodySet » | public/views-profile.js:468 | #/profile/body | tout le monde | non (V5) |
| wu-complet | #/library/catalog | 🔥 Échauffement complet anti-blessures 15 min · Course douce, renforcement, équilibre et s | action « catOpen » (cible « wu-complet ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| run-4x4 | #/library/catalog | 🔥 Fractionné 4 × 4 min 40 min · Quatre blocs de 4 minutes à allure soutenue (90–95 % de t | action « catOpen » (cible « run-4x4 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
|  | #/library/generate | 🔥 Intense | action « gFeel » | public/views-gen.js:141 | #/library/generate | tout le monde | non (V5) |
| run-pyramide | #/library/catalog | 🔺 Pyramide de fractionné 55 min · 1-2-3-2-1 min vite avec récupération égale › | action « catOpen » (cible « run-pyramide ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
|  | #/profile/body | 🔻 Forme en V (dos large, taille fine) | action « bodySet » | public/views-profile.js:468 | #/profile/body | tout le monde | non (V5) |
|  | #/home/cal | 🕒 Mes disponibilités Les jours et heures où tu peux t’entraîner › | action « slotsOpen » | public/views-planning.js:127 | #/home/cal | tout le monde | non (V5) |
| avantbras | #/library/stretch | 🖐️ Avant-bras et doigts | action « stZone » (cible « avantbras ») | public/views-stretch.js:56 | #/library/stretch | tout le monde | non (V5) |
|  | #/progress | 🖨️ Rapport du mois À imprimer ou enregistrer en PDF › | action « reportOpen » | public/views-story.js:160 | #/progress, #/progress/summary (2 pages) | tout le monde | non (V5) |
| icons | #/settings/studio | 🖼️ Essais d’icônes sur mon compte Essayer une autre icône de l’app ou des notifications,  | action « setSub » (cible « icons ») | public/views-settings.js:104 | #/settings/studio, #/settings/look, #/settings/changes, #/settings/aEdit (4 pages) | administrateur | non (V5) |
| siteicon | #/settings/studio | 🖼️ Icône de l’appli | action « admJump » (cible « siteicon ») | public/views-settings.js:503 | #/settings/studio, #/settings/look, #/settings/changes, #/settings/aEdit (4 pages) | administrateur | non (V5) |
|  | #/settings/notifs | 🖼️ Icône et image des notifications Elles se changent dans Paramètres › Affichage, avec l | action « goSpot » vers settings/display | public/app.js:135 | #/settings/notifs | tout le monde | non (V5) |
| aTech | #/settings/admin | 🗄️ Données et sauvegardes Sauvegarde, santé des données, journal, notifications de mise à | action « setSub » (cible « aTech ») | public/views-settings.js:104 | #/settings/admin | administrateur | non (V5) |
|  | #/progress | 🗓️ Lancer une saison 4 semaines, un thème, un petit objectif par semaine › | action « seasonOpen » | public/views-story.js:48 | #/progress, #/progress/summary (2 pages) | tout le monde | non (V5) |
| votes | #/settings/news | 🗳️ Idées à voter Les idées retenues par l’équipe : vote pour celles que tu veux › | action « ideasOpen » (cible « votes ») | public/views-community.js:29 | #/settings/news | tout le monde | non (V5) |
|  | #/settings/members | 🗳️ Idées à voter Publier une idée et suivre son avancement › | action « adminIdeasOpen » | public/views-community.js:42 | #/settings/members, #/settings/bugs, #/settings/aInbox (3 pages) | administrateur | non (V5) |
| map | #/profile/analyse | 🗺️ Mes capacités Forces et points à travailler, muscles travaillés › | action « profSub » (cible « map ») | public/views-profile.js:108 | #/profile/analyse | tout le monde | non (V5) |
|  | #/settings/data | 🤖 Ce qui part vers une IA Rien n’est envoyé à une IA sans que tu le demandes (bouton de l | action « allGo » vers settings/data | public/views-home.js:163 | #/settings/data | tout le monde | non (V5) |
|  | #/home/cal | 🤖 Ma semaine automatique Les 7 prochains jours proposés d’après tes créneaux, ta forme et | action « autoWeek » | public/views-planning.js:94 | #/home/cal | tout le monde | non (V5) |
|  | #/library/generate | 🤚 Poignets | action « gPick » | public/views-gen.js:142 | #/library/generate | tout le monde | non (V5) |
|  | #/home/cal | 🤝 Partager ma semaine Pour caler des séances avec un partenaire › | action « shareWeek » | public/views-planning.js:111 | #/home/cal | tout le monde | non (V5) |
| epaules | #/library/stretch | 🤷 Épaules | action « stZone » (cible « epaules ») | public/views-stretch.js:56 | #/library/stretch | tout le monde | non (V5) |
|  | #/library/catalog | 🤸 Calisthenics | action « catF » | public/views-catalog.js:146 | #/library/catalog | tout le monde | non (V5) |
|  | #/home/setup | 🤸 Calisthenics (street workout) | action « setPick » | public/views-setup.js:124 | #/home/setup | tout le monde | non (V5) |
|  | #/library/generate | 🤸 Calisthenics (street workout) | action « gSet » | public/views-library.js:605 | #/library/generate | tout le monde | non (V5) |
| calisthenics | #/library/climbplan | 🤸 Calisthenics (street workout) | action « cpSport » (cible « calisthenics ») | public/views-climbplan.js:848 | #/library/climbplan | tout le monde | non (V5) |
| calisthenics | #/library/climbplan | 🤸 Calisthenics (street workout) | action « cpSport2 » (cible « calisthenics ») | public/views-climbplan.js:850 | #/library/climbplan | tout le monde | non (V5) |
|  | #/settings/content | 🤸 Calisthenics (street workout) | action « admAct » | public/content.js:233 | #/settings/content | administrateur | non (V5) |
| calisthenics | #/profile/activities | 🤸 Calisthenics (street workout) Pas pour l’instant › | action « sportPick » (cible « calisthenics ») | public/views-profile.js:189 | #/profile/activities | tout le monde | non (V5) |
| gen-calisthenics-equilibre-2-20 | #/library/catalog | 🤸 Équilibre · 20 min avancé · 2 exercices ciblés › | action « catOpen » (cible « gen-calisthenics-equilibre-2-20 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-calisthenics-equilibre-1-20 | #/library/catalog | 🤸 Équilibre · 20 min intermédiaire · 2 exercices ciblés › | action « catOpen » (cible « gen-calisthenics-equilibre-1-20 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-calisthenics-equilibre-2-40 | #/library/catalog | 🤸 Équilibre · 35 min avancé · 3 exercices ciblés › | action « catOpen » (cible « gen-calisthenics-equilibre-2-40 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| handstand | #/profile/goals | 🤸 Équilibre sur les mains | action « goalNewSkill » (cible « handstand ») | public/views-profile.js:596 | #/profile/goals | tout le monde | non (V5) |
|  | #/library/generate | 🤸 Figures (front lever, drapeau…) | action « gPick » | public/views-gen.js:142 | #/library/generate | tout le monde | non (V5) |
| gen-calisthenics-force_jambes-1-20 | #/library/catalog | 🤸 Force des jambes · 20 min intermédiaire · 2 exercices ciblés › | action « catOpen » (cible « gen-calisthenics-force_jambes-1-20 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-calisthenics-force_jambes-2-20 | #/library/catalog | 🤸 Force des jambes · 25 min avancé · 2 exercices ciblés › | action « catOpen » (cible « gen-calisthenics-force_jambes-2-20 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
|  | #/library/climbplan | 🤸 Mobilité | action « cpAimAdd » | public/views-climbplan.js:454 | #/library/climbplan | tout le monde | non (V5) |
| gen-calisthenics-mobilite_hanches-2-20 | #/library/catalog | 🤸 Mobilité des hanches · 15 min avancé · 2 exercices ciblés › | action « catOpen » (cible « gen-calisthenics-mobilite_hanches-2-20 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-calisthenics-mobilite_hanches-0-20 | #/library/catalog | 🤸 Mobilité des hanches · 15 min débutant · 4 exercices ciblés › | action « catOpen » (cible « gen-calisthenics-mobilite_hanches-0-20 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-calisthenics-mobilite_hanches-1-20 | #/library/catalog | 🤸 Mobilité des hanches · 20 min intermédiaire · 3 exercices ciblés › | action « catOpen » (cible « gen-calisthenics-mobilite_hanches-1-20 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-calisthenics-mobilite_hanches-0-40 | #/library/catalog | 🤸 Mobilité des hanches · 30 min débutant · 9 exercices ciblés › | action « catOpen » (cible « gen-calisthenics-mobilite_hanches-0-40 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-calisthenics-mobilite_hanches-1-40 | #/library/catalog | 🤸 Mobilité des hanches · 35 min intermédiaire · 5 exercices ciblés › | action « catOpen » (cible « gen-calisthenics-mobilite_hanches-1-40 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-calisthenics-mobilite_hanches-2-40 | #/library/catalog | 🤸 Mobilité des hanches · 40 min avancé · 5 exercices ciblés › | action « catOpen » (cible « gen-calisthenics-mobilite_hanches-2-40 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-calisthenics-mobilite_hanches-2-60 | #/library/catalog | 🤸 Mobilité des hanches · 55 min avancé · 8 exercices ciblés › | action « catOpen » (cible « gen-calisthenics-mobilite_hanches-2-60 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-calisthenics-mobilite_hanches-1-60 | #/library/catalog | 🤸 Mobilité des hanches · 55 min intermédiaire · 10 exercices ciblés › | action « catOpen » (cible « gen-calisthenics-mobilite_hanches-1-60 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-calisthenics-poussee_horizontale-0-20 | #/library/catalog | 🤸 Poussée horizontale · 15 min débutant · 4 exercices ciblés › | action « catOpen » (cible « gen-calisthenics-poussee_horizontale-0-20 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-calisthenics-poussee_horizontale-1-20 | #/library/catalog | 🤸 Poussée horizontale · 20 min intermédiaire · 3 exercices ciblés › | action « catOpen » (cible « gen-calisthenics-poussee_horizontale-1-20 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-calisthenics-poussee_verticale-1-20 | #/library/catalog | 🤸 Poussée verticale · 15 min intermédiaire · 2 exercices ciblés › | action « catOpen » (cible « gen-calisthenics-poussee_verticale-1-20 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-calisthenics-poussee_verticale-2-20 | #/library/catalog | 🤸 Poussée verticale · 25 min avancé · 2 exercices ciblés › | action « catOpen » (cible « gen-calisthenics-poussee_verticale-2-20 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| figure | #/profile/goals | 🤸 Réussir une figure (front lever, drapeau…) | action « goalsToggle » (cible « figure ») | public/views-profile.js:483 | #/profile/goals | tout le monde | non (V5) |
| souplesse-complete | #/library/catalog | 🤸 Souplesse complète (grand écart, pancake) 35 min · Pancake, fente du canapé, squat prof | action « catOpen » (cible « souplesse-complete ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| hanches | #/library/stretch | 🦋 Hanches (avant, adducteurs) | action « stZone » (cible « hanches ») | public/views-stretch.js:56 | #/library/stretch | tout le monde | non (V5) |
| ischios | #/library/stretch | 🦵 Arrière des cuisses (ischio-jambiers) | action « stZone » (cible « ischios ») | public/views-stretch.js:56 | #/library/stretch | tout le monde | non (V5) |
|  | #/library/generate | 🦵 Genoux | action « gPick » | public/views-gen.js:142 | #/library/generate | tout le monde | non (V5) |
|  | #/library/best | 🦵 Jambes | action « bestCat » | public/views-catalog.js:216 | #/library/best | tout le monde | non (V5) |
|  | #/profile/body | 🦵 Jambes plus musclées | action « bodySet » | public/views-profile.js:468 | #/profile/body | tout le monde | non (V5) |
| jambes-maison | #/library/catalog | 🦵 Jambes sans matériel 40 min · Fentes bulgares, squats, chaise et mollets › | action « catOpen » (cible « jambes-maison ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| pistol_squat | #/profile/goals | 🦵 Pistol squat | action « goalNewSkill » (cible « pistol_squat ») | public/views-profile.js:596 | #/profile/goals | tout le monde | non (V5) |
|  | #/library/generate | 🦶 Chevilles | action « gPick » | public/views-gen.js:142 | #/library/generate | tout le monde | non (V5) |
| mollets | #/library/stretch | 🦶 Mollets et chevilles | action « stZone » (cible « mollets ») | public/views-stretch.js:56 | #/library/stretch | tout le monde | non (V5) |
| clb-technique | #/library/catalog | 🦶 Pieds précis et dalle 45 min · Pieds silencieux, précision et équilibre › | action « catOpen » (cible « clb-technique ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| blc-decouverte | #/library/catalog | 🦶 Premiers blocs : pieds et équilibre 45 min · Grimper avec les jambes plutôt que les bra | action « catOpen » (cible « blc-decouverte ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
|  | #/library/generate | 🦾 Épaules | action « gPick » | public/views-gen.js:142 | #/library/generate | tout le monde | non (V5) |
| quadriceps | #/library/stretch | 🦿 Avant des cuisses (quadriceps) | action « stZone » (cible « quadriceps ») | public/views-stretch.js:56 | #/library/stretch | tout le monde | non (V5) |
| lombaires | #/library/stretch | 🧍 Bas du dos | action « stZone » (cible « lombaires ») | public/views-stretch.js:56 | #/library/stretch | tout le monde | non (V5) |
|  | #/profile/body | 🧍 Meilleure posture | action « bodySet » | public/views-profile.js:468 | #/profile/body | tout le monde | non (V5) |
| clb-4x4 | #/library/catalog | 🧗 4 × 4 blocs 45 min · Quatre blocs faciles enchaînés, 4 fois › | action « catOpen » (cible « clb-4x4 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| climbing_boulder | #/home | 🧗 Bloc | action « xpSport » (cible « climbing_boulder ») | public/views-express.js:39 | #/home, #/home/dash (2 pages) | tout le monde | non (V5) |
| ascent | #/progress/history | 🧗 Blocs et voies | action « jFilter » (cible « ascent ») | public/views-progress.js:165 | #/progress/history, #/progress/timeline, #/progress/journal (3 pages) | tout le monde | non (V5) |
| gen-climbing_boulder-coordination-1-20 | #/library/catalog | 🧗 Coordination · 20 min intermédiaire · 2 exercices ciblés › | action « catOpen » (cible « gen-climbing_boulder-coordination-1-20 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-climbing_boulder-coordination-2-20 | #/library/catalog | 🧗 Coordination · 25 min avancé · 2 exercices ciblés › | action « catOpen » (cible « gen-climbing_boulder-coordination-2-20 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
|  | #/settings/content | 🧗 Cotations et styles Dans Profil › Mes sports : crée un système ou un style, puis « 🌍 P | action « allGo » vers profile/activities | public/views-home.js:163 | #/settings/content | administrateur | non (V5) |
| gen-climbing_boulder-equilibre-0-20 | #/library/catalog | 🧗 Équilibre · 20 min débutant · 4 exercices ciblés › | action « catOpen » (cible « gen-climbing_boulder-equilibre-0-20 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-climbing_boulder-equilibre-1-20 | #/library/catalog | 🧗 Équilibre · 20 min intermédiaire · 2 exercices ciblés › | action « catOpen » (cible « gen-climbing_boulder-equilibre-1-20 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-climbing_boulder-equilibre-2-20 | #/library/catalog | 🧗 Équilibre · 25 min avancé · 2 exercices ciblés › | action « catOpen » (cible « gen-climbing_boulder-equilibre-2-20 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-climbing_boulder-equilibre-0-40 | #/library/catalog | 🧗 Équilibre · 30 min débutant · 6 exercices ciblés › | action « catOpen » (cible « gen-climbing_boulder-equilibre-0-40 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-climbing_boulder-equilibre-2-40 | #/library/catalog | 🧗 Équilibre · 35 min avancé · 3 exercices ciblés › | action « catOpen » (cible « gen-climbing_boulder-equilibre-2-40 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-climbing_boulder-equilibre-1-40 | #/library/catalog | 🧗 Équilibre · 40 min intermédiaire · 5 exercices ciblés › | action « catOpen » (cible « gen-climbing_boulder-equilibre-1-40 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-climbing_boulder-equilibre-1-60 | #/library/catalog | 🧗 Équilibre · 45 min intermédiaire · 6 exercices ciblés › | action « catOpen » (cible « gen-climbing_boulder-equilibre-1-60 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-climbing_boulder-equilibre-2-60 | #/library/catalog | 🧗 Équilibre · 55 min avancé · 6 exercices ciblés › | action « catOpen » (cible « gen-climbing_boulder-equilibre-2-60 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
|  | #/library/catalog | 🧗 Escalade | action « catF » | public/views-catalog.js:146 | #/library/catalog | tout le monde | non (V5) |
|  | #/home/setup | 🧗 Escalade — bloc | action « setPick » | public/views-setup.js:124 | #/home/setup | tout le monde | non (V5) |
|  | #/library/generate | 🧗 Escalade — bloc | action « gSet » | public/views-library.js:605 | #/library/generate | tout le monde | non (V5) |
| climbing_boulder | #/library/climbplan | 🧗 Escalade — bloc | action « cpSport » (cible « climbing_boulder ») | public/views-climbplan.js:848 | #/library/climbplan | tout le monde | non (V5) |
| climbing_boulder | #/library/climbplan | 🧗 Escalade — bloc | action « cpSport2 » (cible « climbing_boulder ») | public/views-climbplan.js:850 | #/library/climbplan | tout le monde | non (V5) |
|  | #/settings/content | 🧗 Escalade — bloc | action « admAct » | public/content.js:233 | #/settings/content | administrateur | non (V5) |
| climbing_boulder | #/profile/activities | 🧗 Escalade — bloc Pas pour l’instant › | action « sportPick » (cible « climbing_boulder ») | public/views-profile.js:189 | #/profile/activities | tout le monde | non (V5) |
|  | #/settings/data | 🧗 Mes sports et lieux Aucun sport choisi. Aucun lieu décrit. › | action « allGo » vers profile/activities | public/views-home.js:163 | #/settings/data | tout le monde | non (V5) |
| gen-climbing_boulder-mobilite_hanches-2-20 | #/library/catalog | 🧗 Mobilité des hanches · 15 min avancé · 2 exercices ciblés › | action « catOpen » (cible « gen-climbing_boulder-mobilite_hanches-2-20 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-climbing_boulder-mobilite_hanches-0-20 | #/library/catalog | 🧗 Mobilité des hanches · 15 min débutant · 4 exercices ciblés › | action « catOpen » (cible « gen-climbing_boulder-mobilite_hanches-0-20 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-climbing_boulder-mobilite_hanches-1-20 | #/library/catalog | 🧗 Mobilité des hanches · 20 min intermédiaire · 3 exercices ciblés › | action « catOpen » (cible « gen-climbing_boulder-mobilite_hanches-1-20 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-climbing_boulder-mobilite_hanches-0-40 | #/library/catalog | 🧗 Mobilité des hanches · 30 min débutant · 9 exercices ciblés › | action « catOpen » (cible « gen-climbing_boulder-mobilite_hanches-0-40 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-climbing_boulder-mobilite_hanches-1-40 | #/library/catalog | 🧗 Mobilité des hanches · 35 min intermédiaire · 5 exercices ciblés › | action « catOpen » (cible « gen-climbing_boulder-mobilite_hanches-1-40 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-climbing_boulder-mobilite_hanches-2-40 | #/library/catalog | 🧗 Mobilité des hanches · 40 min avancé · 5 exercices ciblés › | action « catOpen » (cible « gen-climbing_boulder-mobilite_hanches-2-40 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-climbing_boulder-mobilite_hanches-2-60 | #/library/catalog | 🧗 Mobilité des hanches · 55 min avancé · 8 exercices ciblés › | action « catOpen » (cible « gen-climbing_boulder-mobilite_hanches-2-60 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-climbing_boulder-mobilite_hanches-1-60 | #/library/catalog | 🧗 Mobilité des hanches · 55 min intermédiaire · 10 exercices ciblés › | action « catOpen » (cible « gen-climbing_boulder-mobilite_hanches-1-60 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-climbing_boulder-technique_pieds-0-20 | #/library/catalog | 🧗 Précision des pieds · 20 min débutant · 2 exercices ciblés › | action « catOpen » (cible « gen-climbing_boulder-technique_pieds-0-20 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| climb | #/profile/goals | 🧗 Progresser en escalade | action « goalsToggle » (cible « climb ») | public/views-profile.js:483 | #/profile/goals | tout le monde | non (V5) |
| gen-climbing_boulder-technique_escalade-0-20 | #/library/catalog | 🧗 Technique d’escalade · 20 min débutant · 2 exercices ciblés › | action « catOpen » (cible « gen-climbing_boulder-technique_escalade-0-20 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-climbing_boulder-technique_escalade-1-20 | #/library/catalog | 🧗 Technique d’escalade · 25 min intermédiaire · 2 exercices ciblés › | action « catOpen » (cible « gen-climbing_boulder-technique_escalade-1-20 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-climbing_boulder-technique_escalade-0-40 | #/library/catalog | 🧗 Technique d’escalade · 35 min débutant · 4 exercices ciblés › | action « catOpen » (cible « gen-climbing_boulder-technique_escalade-0-40 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-climbing_boulder-technique_escalade-1-40 | #/library/catalog | 🧗 Technique d’escalade · 35 min intermédiaire · 2 exercices ciblés › | action « catOpen » (cible « gen-climbing_boulder-technique_escalade-1-40 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-climbing_boulder-technique_escalade-2-40 | #/library/catalog | 🧗 Technique d’escalade · 40 min avancé · 2 exercices ciblés › | action « catOpen » (cible « gen-climbing_boulder-technique_escalade-2-40 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-climbing_boulder-technique_escalade-0-60 | #/library/catalog | 🧗 Technique d’escalade · 55 min débutant · 7 exercices ciblés › | action « catOpen » (cible « gen-climbing_boulder-technique_escalade-0-60 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-climbing_boulder-technique_escalade-1-60 | #/library/catalog | 🧗 Technique d’escalade · 55 min intermédiaire · 4 exercices ciblés › | action « catOpen » (cible « gen-climbing_boulder-technique_escalade-1-60 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-climbing_boulder-technique_escalade-2-60 | #/library/catalog | 🧗 Technique d’escalade · 60 min avancé · 3 exercices ciblés › | action « catOpen » (cible « gen-climbing_boulder-technique_escalade-2-60 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
|  | #/library/best | 🧗 Tirage | action « bestCat » | public/views-catalog.js:216 | #/library/best | tout le monde | non (V5) |
|  | #/home/setup | 🧗‍♂️ Escalade — voie | action « setPick » | public/views-setup.js:124 | #/home/setup | tout le monde | non (V5) |
|  | #/library/generate | 🧗‍♂️ Escalade — voie | action « gSet » | public/views-library.js:605 | #/library/generate | tout le monde | non (V5) |
| climbing_route | #/library/climbplan | 🧗‍♂️ Escalade — voie | action « cpSport » (cible « climbing_route ») | public/views-climbplan.js:848 | #/library/climbplan | tout le monde | non (V5) |
| climbing_route | #/library/climbplan | 🧗‍♂️ Escalade — voie | action « cpSport2 » (cible « climbing_route ») | public/views-climbplan.js:850 | #/library/climbplan | tout le monde | non (V5) |
|  | #/settings/content | 🧗‍♂️ Escalade — voie | action « admAct » | public/content.js:233 | #/settings/content | administrateur | non (V5) |
| climbing_route | #/profile/activities | 🧗‍♂️ Escalade — voie Pas pour l’instant › | action « sportPick » (cible « climbing_route ») | public/views-profile.js:189 | #/profile/activities | tout le monde | non (V5) |
| gen-climbing_route-gainage_anterieur-0-20 | #/library/catalog | 🧗‍♂️ Gainage antérieur · 15 min débutant · 4 exercices ciblés › | action « catOpen » (cible « gen-climbing_route-gainage_anterieur-0-20 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-climbing_route-gainage_anterieur-2-20 | #/library/catalog | 🧗‍♂️ Gainage antérieur · 20 min avancé · 2 exercices ciblés › | action « catOpen » (cible « gen-climbing_route-gainage_anterieur-2-20 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-climbing_route-gainage_anterieur-1-20 | #/library/catalog | 🧗‍♂️ Gainage antérieur · 20 min intermédiaire · 3 exercices ciblés › | action « catOpen » (cible « gen-climbing_route-gainage_anterieur-1-20 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-climbing_route-gainage_anterieur-2-40 | #/library/catalog | 🧗‍♂️ Gainage antérieur · 35 min avancé · 4 exercices ciblés › | action « catOpen » (cible « gen-climbing_route-gainage_anterieur-2-40 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-climbing_route-technique_pieds-0-20 | #/library/catalog | 🧗‍♂️ Précision des pieds · 20 min débutant · 2 exercices ciblés › | action « catOpen » (cible « gen-climbing_route-technique_pieds-0-20 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-climbing_route-technique_escalade-0-20 | #/library/catalog | 🧗‍♂️ Technique d’escalade · 20 min débutant · 2 exercices ciblés › | action « catOpen » (cible « gen-climbing_route-technique_escalade-0-20 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-climbing_route-technique_escalade-1-20 | #/library/catalog | 🧗‍♂️ Technique d’escalade · 25 min intermédiaire · 2 exercices ciblés › | action « catOpen » (cible « gen-climbing_route-technique_escalade-1-20 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-climbing_route-technique_escalade-1-40 | #/library/catalog | 🧗‍♂️ Technique d’escalade · 30 min intermédiaire · 2 exercices ciblés › | action « catOpen » (cible « gen-climbing_route-technique_escalade-1-40 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-climbing_route-technique_escalade-0-40 | #/library/catalog | 🧗‍♂️ Technique d’escalade · 35 min débutant · 4 exercices ciblés › | action « catOpen » (cible « gen-climbing_route-technique_escalade-0-40 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-climbing_route-technique_escalade-2-40 | #/library/catalog | 🧗‍♂️ Technique d’escalade · 40 min avancé · 2 exercices ciblés › | action « catOpen » (cible « gen-climbing_route-technique_escalade-2-40 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-climbing_route-technique_escalade-1-60 | #/library/catalog | 🧗‍♂️ Technique d’escalade · 55 min intermédiaire · 4 exercices ciblés › | action « catOpen » (cible « gen-climbing_route-technique_escalade-1-60 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| gen-climbing_route-technique_escalade-2-60 | #/library/catalog | 🧗‍♂️ Technique d’escalade · 60 min avancé · 3 exercices ciblés › | action « catOpen » (cible « gen-climbing_route-technique_escalade-2-60 ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| climbing_route | #/home | 🧗‍♂️ Voie | action « xpSport » (cible « climbing_route ») | public/views-express.js:39 | #/home, #/home/dash (2 pages) | tout le monde | non (V5) |
| stretch | #/library | 🧘 Étirements Une séance d’étirement adaptée à ta séance : muscles, lieu, délai, durée › | action « libSub » (cible « stretch ») | public/views-library.js:115 | #/library, #/library/home, #/library/shared-edit (3 pages) | tout le monde | non (V5) |
| mobilite | #/profile/goals | 🧘 Être plus souple, bouger mieux | action « goalsToggle » (cible « mobilite ») | public/views-profile.js:483 | #/profile/goals | tout le monde | non (V5) |
|  | #/library/generate | 🧘 Mobilité | action « gPick » | public/views-gen.js:142 | #/library/generate | tout le monde | non (V5) |
|  | #/library/best | 🧘 Mobilité | action « bestCat » | public/views-catalog.js:216 | #/library/best | tout le monde | non (V5) |
| mob-avant | #/library/catalog | 🧘 Mobilité avant l’effort 15 min · Des mouvements actifs plutôt que de longs étirements t | action « catOpen » (cible « mob-avant ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| mob-hanches | #/library/catalog | 🧘 Mobilité des hanches 25 min · Rotations contrôlées, squat profond, cosaque et fente du  | action « catOpen » (cible « mob-hanches ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
|  | #/library/stretch | 🧘 Préparer mes étirements | action « stMake » | public/views-stretch.js:64 | #/library/stretch | tout le monde | non (V5) |
| lab | #/settings/lab | 🧠 Laboratoire | action « setSub » (cible « lab ») | public/views-settings.js:104 | #/settings/lab, #/settings/assistant, #/settings/aAI (3 pages) | administrateur | non (V5) |
| cou | #/library/stretch | 🧣 Cou et trapèzes | action « stZone » (cible « cou ») | public/views-stretch.js:56 | #/library/stretch | tout le monde | non (V5) |
|  | #/home | 🧩 Je règle chaque étape | action « advancedCreate » | public/views-experience.js:23 | #/home, #/home/dash (2 pages) | tout le monde | non (V5) |
| phases | #/profile | 🧩 Mes phases Échauffement, spray wall, no foot… proposées quand tu crées une séance › | action « profSub » (cible « phases ») | public/views-profile.js:108 | #/profile, #/profile/goal (2 pages) | tout le monde | non (V5) |
| quiz | #/profile | 🧩 Mettre à jour mon profil sportif Quelques questions : sports, niveau, temps, matériel,  | action « setupAgain » (cible « quiz ») | public/views-settings.js:209 | #/profile, #/profile/goal (2 pages) | tout le monde | non (V5) |
|  | #/settings/studio | 🧩 Modifier une page en la touchant Glisse les blocs au doigt, change leur taille, leur co | action « layEditAt » vers home/dash | public/layout.js:192 | #/settings/studio, #/settings/look, #/settings/changes, #/settings/aEdit (4 pages) | administrateur | non (V5) |
|  | #/profile/climbing | 🧩 Mon pan Photo de ton pan : des blocs générés au hasard › | action « boardOpen » | public/views-sports.js:77 | #/profile/climbing | tout le monde | non (V5) |
| content | #/settings/admin | 🧩 Séances, exercices et objectifs Exercices, séances prêtes, intentions par sport, aide,  | action « setSub » (cible « content ») | public/views-settings.js:104 | #/settings/admin | administrateur | non (V5) |
| studio | #/settings/studio | 🧪 Brouillons et publication | action « setSub » (cible « studio ») | public/views-settings.js:104 | #/settings/studio, #/settings/look, #/settings/changes, #/settings/aEdit (4 pages) | administrateur | non (V5) |
|  | #/profile/analyse | 🧪 Lab Tester une idée sur quelques semaines › | action « allGo » vers progress/lab | public/views-home.js:163 | #/profile/analyse | tout le monde | non (V5) |
|  | #/settings/studio | 🧭 Barre du bas Ordre, nom et icône des 4 onglets du bas, pour tout le monde › | action « tabsEdit » | public/content.js:422 | #/settings/studio, #/settings/look, #/settings/changes, #/settings/aEdit (4 pages) | administrateur | non (V5) |
|  | #/library/generate | 🧭 Intentions | action « gOpen » | public/views-gen.js:139 | #/library/generate | tout le monde | non (V5) |
|  | #/settings/updates | 🧭 Lancer la visite (1 étape) | action « notifTour » | public/inbox.js:85 | #/settings/updates | tout le monde | non (V5) |
|  | #/settings/updates | 🧭 Lancer la visite (2 étapes) | action « notifTour » | public/inbox.js:85 | #/settings/updates | tout le monde | non (V5) |
|  | #/settings/updates | 🧭 Lancer la visite (3 étapes) | action « notifTour » | public/inbox.js:85 | #/settings/updates | tout le monde | non (V5) |
|  | #/settings/updates | 🧭 Lancer la visite (4 étapes) | action « notifTour » | public/inbox.js:85 | #/settings/updates | tout le monde | non (V5) |
|  | #/settings/updates | 🧭 Lancer la visite (5 étapes) | action « notifTour » | public/inbox.js:85 | #/settings/updates | tout le monde | non (V5) |
|  | #/settings/updates | 🧭 Lancer la visite (6 étapes) | action « notifTour » | public/inbox.js:85 | #/settings/updates | tout le monde | non (V5) |
|  | #/settings/updates | 🧭 Lancer la visite (7 étapes) | action « notifTour » | public/inbox.js:85 | #/settings/updates | tout le monde | non (V5) |
|  | #/library/catalog | 🧰 Faisable avec mon matériel | action « catEq » | public/views-catalog.js:147 | #/library/catalog | tout le monde | non (V5) |
| tools | #/settings/studio | 🧰 Outils | action « admJump » (cible « tools ») | public/views-settings.js:503 | #/settings/studio, #/settings/audit, #/settings/health, #/settings/maint, #/settings/maintMode, #/settings/code +10 (16 pages) | administrateur | non (V5) |
| maint | #/settings/audit | 🧰 Pistes de correction | action « setSub » (cible « maint ») | public/views-settings.js:104 | #/settings/audit, #/settings/health, #/settings/maint, #/settings/code, #/settings/push, #/settings/aTech (6 pages) | administrateur | non (V5) |
|  | #/library/generate | 🧱 Gainage | action « gPick » | public/views-gen.js:142 | #/library/generate | tout le monde | non (V5) |
|  | #/library/best | 🧱 Gainage | action « bestCat » | public/views-catalog.js:216 | #/library/best | tout le monde | non (V5) |
|  | #/library/generate | 🩹 À ménager pour cette séance | action « gOpen » | public/views-gen.js:139 | #/library/generate | tout le monde | non (V5) |
|  | #/settings/data | 🩺 Mon corps et ma santé Poids : jamais noté. Zones à ménager : aucune. Douleurs notées :  | action « allGo » vers profile/body | public/views-home.js:163 | #/settings/data | tout le monde | non (V5) |
| health | #/settings/audit | 🩺 Santé des données | action « setSub » (cible « health ») | public/views-settings.js:104 | #/settings/audit, #/settings/health, #/settings/maint, #/settings/code, #/settings/push, #/settings/aTech (6 pages) | administrateur | non (V5) |
|  | #/settings/sync | 🩺 Tester le serveur | action « diag » | public/views-settings.js:392 | #/settings/sync | tout le monde | non (V5) |
| physique | #/profile/goals | 🪞 Changer ma silhouette (V, abdos…) | action « goalsToggle » (cible « physique ») | public/views-profile.js:483 | #/profile/goals | tout le monde | non (V5) |
|  | #/library/generate | 🫀 Muscles | action « gOpen » | public/views-gen.js:139 | #/library/generate | tout le monde | non (V5) |
| pectoraux | #/library/stretch | 🫁 Pectoraux | action « stZone » (cible « pectoraux ») | public/views-stretch.js:56 | #/library/stretch | tout le monde | non (V5) |
|  | #/profile/body | 😀 En forme | action « bodySet » | public/views-profile.js:468 | #/profile/body | tout le monde | non (V5) |
|  | #/library/generate | 😌 Tranquille | action « gFeel » | public/views-gen.js:141 | #/library/generate | tout le monde | non (V5) |
|  | #/profile/body | 😕 Pas top | action « bodySet » | public/views-profile.js:468 | #/profile/body | tout le monde | non (V5) |
|  | #/profile/body | 😮‍💨 À plat | action « bodySet » | public/views-profile.js:468 | #/profile/body | tout le monde | non (V5) |
|  | #/library/generate | 😴 Fatigué | action « gForme » | public/views-gen.js:140 | #/library/generate | tout le monde | non (V5) |
| tired | #/library/climbplan | 😴 Fatigué | action « cpForme » (cible « tired ») | public/views-climbplan.js:865 | #/library/climbplan | tout le monde | non (V5) |
|  | #/library/generate | 😵 Épuisé | action « gForme » | public/views-gen.js:140 | #/library/generate | tout le monde | non (V5) |
| exhausted | #/library/climbplan | 😵 Épuisé | action « cpForme » (cible « exhausted ») | public/views-climbplan.js:865 | #/library/climbplan | tout le monde | non (V5) |
|  | #/profile/body | 🙂 Correct | action « bodySet » | public/views-profile.js:468 | #/profile/body | tout le monde | non (V5) |
|  | #/library/generate | 🙂 Normal | action « gForme » | public/views-gen.js:140 | #/library/generate | tout le monde | non (V5) |
| ok | #/library/climbplan | 🙂 Normal | action « cpForme » (cible « ok ») | public/views-climbplan.js:865 | #/library/climbplan | tout le monde | non (V5) |
| forme | #/profile/goals | 🙂 Rester en forme | action « goalsToggle » (cible « forme ») | public/views-profile.js:483 | #/profile/goals | tout le monde | non (V5) |
|  | #/library/generate | 🙂 Soutenue | action « gFeel » | public/views-gen.js:141 | #/library/generate | tout le monde | non (V5) |
| cal-handstand | #/library/catalog | 🙃 Équilibre sur les mains : progression 35 min · Beaucoup de courtes tentatives contre le | action « catOpen » (cible « cal-handstand ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
|  | #/library/catalog | 🙌 Sans matériel | action « catNoEq » | public/views-catalog.js:148 | #/library/catalog | tout le monde | non (V5) |
|  | #/library/climbplan | 🚀 Performer | action « cpAimAdd » | public/views-climbplan.js:454 | #/library/climbplan | tout le monde | non (V5) |
| maintMode | #/settings/maintMode | 🚧 Accès au site | action « setSub » (cible « maintMode ») | public/views-settings.js:104 | #/settings/maintMode, #/settings/users, #/settings/aPeople (3 pages) | administrateur | non (V5) |
| human_flag | #/profile/goals | 🚩 Drapeau (human flag) | action « goalNewSkill » (cible « human_flag ») | public/views-profile.js:596 | #/profile/goals | tout le monde | non (V5) |
| admin | #/settings/studioSet | 🛡️ Administration | action « setSub » (cible « admin ») | public/views-settings.js:104 | #/settings/studioSet | tout le monde | non (V5) |
|  | #/library/best | 🛡️ Épaules | action « bestCat » | public/views-catalog.js:216 | #/library/best | tout le monde | non (V5) |
|  | #/library/generate | 🛡️ Épaules solides | action « gPick » | public/views-gen.js:142 | #/library/generate | tout le monde | non (V5) |
| pecs-maison | #/library/catalog | 🛡️ Pectoraux à la maison 30 min · Les pompes sous plusieurs angles (mains larges, pieds s | action « catOpen » (cible « pecs-maison ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
|  | #/profile/body | 🛡️ Pectoraux plus développés | action « bodySet » | public/views-profile.js:468 | #/profile/body | tout le monde | non (V5) |
| roles | #/settings/maintMode | 🛡️ Rôles d’administration | action « admJump » (cible « roles ») | public/views-settings.js:503 | #/settings/maintMode, #/settings/users, #/settings/aPeople (3 pages) | administrateur | non (V5) |
| run-long | #/library/catalog | 🛣️ Sortie longue progressive 75 min · La sortie longue construit l’endurance ; finir un p | action « catOpen » (cible « run-long ») | public/views-catalog.js:162 | #/library/catalog | tout le monde | non (V5) |
| front_lever | #/profile/goals | 🛫 Front lever | action « goalNewSkill » (cible « front_lever ») | public/views-profile.js:596 | #/profile/goals | tout le monde | non (V5) |
| Estimé | #/profile/understand | 0 ≈ Estimé | action « uOpen » (cible « Estimé ») | public/views-profile.js:130 | #/profile/understand | tout le monde | non (V5) |
| Mesuré | #/profile/understand | 0 📏 Mesuré | action « uOpen » (cible « Mesuré ») | public/views-profile.js:130 | #/profile/understand | tout le monde | non (V5) |
| Déclaré | #/profile/understand | 0 🗣️ Déclaré | action « uOpen » (cible « Déclaré ») | public/views-profile.js:130 | #/profile/understand | tout le monde | non (V5) |
| limit-boulders | #/library/best | 1 🔥 Blocs limites Force des doigts, Puissance du haut du corps · niveau plus avancé | action « libInfo » (cible « limit-boulders ») | public/views-library.js:694 | #/library/best | tout le monde | non (V5) |
|  | #/library/generate | 1 h | action « gDur » | public/views-gen.js:72 | #/library/generate | tout le monde | non (V5) |
| 60 | #/library/climbplan | 1 h | action « cpMin » (cible « 60 ») | public/views-climbplan.js:1127 | #/library/climbplan | tout le monde | non (V5) |
|  | #/library/generate | 1 h 30 | action « gDur » | public/views-gen.js:72 | #/library/generate | tout le monde | non (V5) |
| 90 | #/library/climbplan | 1 h 30 | action « cpMin » (cible « 90 ») | public/views-climbplan.js:1127 | #/library/climbplan | tout le monde | non (V5) |
| 60 | #/library/stretch | 1 h après | action « stDelay » (cible « 60 ») | public/views-stretch.js:61 | #/library/stretch | tout le monde | non (V5) |
| 10 | #/library/stretch | 10 min | action « stLen » (cible « 10 ») | public/views-stretch.js:62 | #/library/stretch | tout le monde | non (V5) |
| 15 | #/library/stretch | 15 min | action « stLen » (cible « 15 ») | public/views-stretch.js:62 | #/library/stretch | tout le monde | non (V5) |
| dynos | #/library/best | 2 🦘 Lancers (dynos) contrôlés Coordination, Puissance du haut du corps · niveau plus avan | action « libInfo » (cible « dynos ») | public/views-library.js:694 | #/library/best | tout le monde | non (V5) |
| Calculé | #/profile/understand | 2 🧮 Calculé | action « uOpen » (cible « Calculé ») | public/views-profile.js:130 | #/profile/understand | tout le monde | non (V5) |
|  | #/library/generate | 2 h | action « gDur » | public/views-gen.js:72 | #/library/generate | tout le monde | non (V5) |
| 120 | #/library/climbplan | 2 h | action « cpMin » (cible « 120 ») | public/views-climbplan.js:1127 | #/library/climbplan | tout le monde | non (V5) |
| 150 | #/library/climbplan | 2 h 30 | action « cpMin » (cible « 150 ») | public/views-climbplan.js:1127 | #/library/climbplan | tout le monde | non (V5) |
| 120 | #/library/stretch | 2 h après | action « stDelay » (cible « 120 ») | public/views-stretch.js:61 | #/library/stretch | tout le monde | non (V5) |
|  | #/library/generate | 20 min | action « gDur » | public/views-gen.js:72 | #/library/generate | tout le monde | non (V5) |
| 20 | #/library/stretch | 20 min | action « stLen » (cible « 20 ») | public/views-stretch.js:62 | #/library/stretch | tout le monde | non (V5) |
|  | #/library/catalog | 20–40 min | action « catF » | public/views-catalog.js:146 | #/library/catalog | tout le monde | non (V5) |
| 2026-12-01 | #/home/cal | 2026-12-01 | action « calDay » (cible « 2026-12-01 ») | public/views-home.js:395 | #/home/cal | tout le monde | non (V5) |
| 2026-12-02 | #/home/cal | 2026-12-02 | action « calDay » (cible « 2026-12-02 ») | public/views-home.js:395 | #/home/cal | tout le monde | non (V5) |
| 2026-12-03 | #/home/cal | 2026-12-03 | action « calDay » (cible « 2026-12-03 ») | public/views-home.js:395 | #/home/cal | tout le monde | non (V5) |
| 2026-12-04 | #/home/cal | 2026-12-04 | action « calDay » (cible « 2026-12-04 ») | public/views-home.js:395 | #/home/cal | tout le monde | non (V5) |
| 2026-12-05 | #/home/cal | 2026-12-05 | action « calDay » (cible « 2026-12-05 ») | public/views-home.js:395 | #/home/cal | tout le monde | non (V5) |
| 2026-12-06 | #/home/cal | 2026-12-06 | action « calDay » (cible « 2026-12-06 ») | public/views-home.js:395 | #/home/cal | tout le monde | non (V5) |
| 2026-12-07 | #/home/cal | 2026-12-07 | action « calDay » (cible « 2026-12-07 ») | public/views-home.js:395 | #/home/cal | tout le monde | non (V5) |
| 2026-12-08 | #/home/cal | 2026-12-08 | action « calDay » (cible « 2026-12-08 ») | public/views-home.js:395 | #/home/cal | tout le monde | non (V5) |
| 2026-12-09 | #/home/cal | 2026-12-09 | action « calDay » (cible « 2026-12-09 ») | public/views-home.js:395 | #/home/cal | tout le monde | non (V5) |
| 2026-12-10 | #/home/cal | 2026-12-10 | action « calDay » (cible « 2026-12-10 ») | public/views-home.js:395 | #/home/cal | tout le monde | non (V5) |
| 2026-12-11 | #/home/cal | 2026-12-11 | action « calDay » (cible « 2026-12-11 ») | public/views-home.js:395 | #/home/cal | tout le monde | non (V5) |
| 2026-12-12 | #/home/cal | 2026-12-12 | action « calDay » (cible « 2026-12-12 ») | public/views-home.js:395 | #/home/cal | tout le monde | non (V5) |
| 2026-12-13 | #/home/cal | 2026-12-13 | action « calDay » (cible « 2026-12-13 ») | public/views-home.js:395 | #/home/cal | tout le monde | non (V5) |
| 2026-12-14 | #/home/cal | 2026-12-14 | action « calDay » (cible « 2026-12-14 ») | public/views-home.js:395 | #/home/cal | tout le monde | non (V5) |
| 2026-12-15 | #/home/cal | 2026-12-15 | action « calDay » (cible « 2026-12-15 ») | public/views-home.js:395 | #/home/cal | tout le monde | non (V5) |
| 2026-12-16 | #/home/cal | 2026-12-16 | action « calDay » (cible « 2026-12-16 ») | public/views-home.js:395 | #/home/cal | tout le monde | non (V5) |
| 2026-12-17 | #/home/cal | 2026-12-17 | action « calDay » (cible « 2026-12-17 ») | public/views-home.js:395 | #/home/cal | tout le monde | non (V5) |
| 2026-12-18 | #/home/cal | 2026-12-18 | action « calDay » (cible « 2026-12-18 ») | public/views-home.js:395 | #/home/cal | tout le monde | non (V5) |
| 2026-12-19 | #/home/cal | 2026-12-19 | action « calDay » (cible « 2026-12-19 ») | public/views-home.js:395 | #/home/cal | tout le monde | non (V5) |
| 2026-12-20 | #/home/cal | 2026-12-20 | action « calDay » (cible « 2026-12-20 ») | public/views-home.js:395 | #/home/cal | tout le monde | non (V5) |
| 2026-12-21 | #/home/cal | 2026-12-21 | action « calDay » (cible « 2026-12-21 ») | public/views-home.js:395 | #/home/cal | tout le monde | non (V5) |
| 2026-12-22 | #/home/cal | 2026-12-22 | action « calDay » (cible « 2026-12-22 ») | public/views-home.js:395 | #/home/cal | tout le monde | non (V5) |
| 2026-12-23 | #/home/cal | 2026-12-23 | action « calDay » (cible « 2026-12-23 ») | public/views-home.js:395 | #/home/cal | tout le monde | non (V5) |
| 2026-12-24 | #/home/cal | 2026-12-24 | action « calDay » (cible « 2026-12-24 ») | public/views-home.js:395 | #/home/cal | tout le monde | non (V5) |
| 2026-12-25 | #/home/cal | 2026-12-25 | action « calDay » (cible « 2026-12-25 ») | public/views-home.js:395 | #/home/cal | tout le monde | non (V5) |
| 2026-12-26 | #/home/cal | 2026-12-26 | action « calDay » (cible « 2026-12-26 ») | public/views-home.js:395 | #/home/cal | tout le monde | non (V5) |
| 2026-12-27 | #/home/cal | 2026-12-27 | action « calDay » (cible « 2026-12-27 ») | public/views-home.js:395 | #/home/cal | tout le monde | non (V5) |
| 2026-12-28 | #/home/cal | 2026-12-28 | action « calDay » (cible « 2026-12-28 ») | public/views-home.js:395 | #/home/cal | tout le monde | non (V5) |
| 2026-12-29 | #/home/cal | 2026-12-29 | action « calDay » (cible « 2026-12-29 ») | public/views-home.js:395 | #/home/cal | tout le monde | non (V5) |
| 2026-12-30 | #/home/cal | 2026-12-30 | action « calDay » (cible « 2026-12-30 ») | public/views-home.js:395 | #/home/cal | tout le monde | non (V5) |
| 2026-12-31 | #/home/cal | 2026-12-31 | action « calDay » (cible « 2026-12-31 ») | public/views-home.js:395 | #/home/cal | tout le monde | non (V5) |
| dev-power-blocs | #/library/best | 3 💥 Blocs de puissance en dévers Puissance du haut du corps, Force des doigts · niveau pl | action « libInfo » (cible « dev-power-blocs ») | public/views-library.js:694 | #/library/best | tout le monde | non (V5) |
|  | #/library/generate | 3 h | action « gDur » | public/views-gen.js:72 | #/library/generate | tout le monde | non (V5) |
| 180 | #/library/climbplan | 3 h | action « cpMin » (cible « 180 ») | public/views-climbplan.js:1127 | #/library/climbplan | tout le monde | non (V5) |
|  | #/library/generate | 30 min | action « gDur » | public/views-gen.js:72 | #/library/generate | tout le monde | non (V5) |
| 30 | #/library/climbplan | 30 min | action « cpMin » (cible « 30 ») | public/views-climbplan.js:1127 | #/library/climbplan | tout le monde | non (V5) |
| 30 | #/library/stretch | 30 min | action « stLen » (cible « 30 ») | public/views-stretch.js:62 | #/library/stretch | tout le monde | non (V5) |
| 30 | #/library/stretch | 30 min après | action « stDelay » (cible « 30 ») | public/views-stretch.js:61 | #/library/stretch | tout le monde | non (V5) |
| negative-pullup | #/library/best | 4 ⬇️ Tractions négatives (descente lente) Tirage vertical, Blocage · matériel : Barre de t | action « libInfo » (cible « negative-pullup ») | public/views-library.js:694 | #/library/best | tout le monde | non (V5) |
| 240 | #/library/climbplan | 4 h | action « cpMin » (cible « 240 ») | public/views-climbplan.js:1127 | #/library/climbplan | tout le monde | non (V5) |
|  | #/library/generate | 45 min | action « gDur » | public/views-gen.js:72 | #/library/generate | tout le monde | non (V5) |
| 45 | #/library/climbplan | 45 min | action « cpMin » (cible « 45 ») | public/views-climbplan.js:1127 | #/library/climbplan | tout le monde | non (V5) |
| pullup | #/library/best | 5 💪 Tractions Tirage vertical, Blocage · matériel : Barre de traction | action « libInfo » (cible « pullup ») | public/views-library.js:694 | #/library/best | tout le monde | non (V5) |
| 300 | #/library/climbplan | 5 h | action « cpMin » (cible « 300 ») | public/views-climbplan.js:1127 | #/library/climbplan | tout le monde | non (V5) |
| 5 | #/library/stretch | 5 min | action « stLen » (cible « 5 ») | public/views-stretch.js:62 | #/library/stretch | tout le monde | non (V5) |
| ring-row | #/library/best | 6 🚣 Rowing aux anneaux Tirage horizontal, Stabilité des épaules · matériel : Anneaux | action « libInfo » (cible « ring-row ») | public/views-library.js:694 | #/library/best | tout le monde | non (V5) |
|  | #/settings/lab | À quoi sert le bouton ✏️ en haut des pages ? | action « asEx » | public/views-assistant.js:186 | #/settings/lab, #/settings/assistant, #/settings/aAI (3 pages) | administrateur | non (V5) |
| morton2018 | #/settings/help | A systematic review, meta-analysis and meta-regression of the effect of protein supplement | action « srcOpen » (cible « morton2018 ») | public/srcui.js:70 | #/settings/help | tout le monde | non (V5) |
| open | #/settings/members | À traiter | action « propF » (cible « open ») | public/views-settings.js:630 | #/settings/members, #/settings/bugs, #/settings/aInbox (3 pages) | administrateur | non (V5) |
|  | #/library/generate | Abdos | action « gPick » | public/views-gen.js:142 | #/library/generate | tout le monde | non (V5) |
|  | #/profile/body | Abdos | action « bodySet » | public/views-profile.js:468 | #/profile/body | tout le monde | non (V5) |
|  | #/settings/display | Accueil | action « layEditAt » vers home/dash | public/layout.js:192 | #/settings/display | tout le monde | non (V5) |
| active | #/library/seances | Actives | action « seanceFilter » (cible « active ») | public/views-library.js:274 | #/library/seances | tout le monde | non (V5) |
|  | #/settings/audit | Actualiser | action « healthReload » | public/views-studio.js:282 | #/settings/audit, #/settings/health, #/settings/maint, #/settings/code, #/settings/push, #/settings/aTech (6 pages) | administrateur | non (V5) |
|  | #/settings/audit | Actualiser | action « auditReload » | public/views-studio.js:212 | #/settings/audit, #/settings/health, #/settings/maint, #/settings/code, #/settings/push, #/settings/aTech (6 pages) | administrateur | non (V5) |
|  | #/settings/audit | Actualiser | action « adminPushReload » | public/views-settings.js:569 | #/settings/audit, #/settings/health, #/settings/maint, #/settings/code, #/settings/push, #/settings/aTech (6 pages) | administrateur | non (V5) |
|  | #/settings/maintMode | Actualiser | action « usersReload » | public/views-settings.js:732 | #/settings/maintMode, #/settings/users, #/settings/aPeople (3 pages) | administrateur | non (V5) |
|  | #/settings/members | Actualiser | action « bugsReload » | public/views-settings.js:742 | #/settings/members, #/settings/bugs, #/settings/aInbox (3 pages) | administrateur | non (V5) |
|  | #/settings/members | Actualiser | action « propsReload » | public/views-settings.js:629 | #/settings/members, #/settings/bugs, #/settings/aInbox (3 pages) | administrateur | non (V5) |
|  | #/settings/lab | Actualiser l’état | action « asAIRefresh » | public/views-assistant.js:94 | #/settings/lab, #/settings/assistant, #/settings/aAI (3 pages) | administrateur | non (V5) |
|  | #/settings/studio | Actualiser les modifications | action « studioReload » | public/views-studio.js:97 | #/settings/studio, #/settings/look, #/settings/changes, #/settings/aEdit (4 pages) | administrateur | non (V5) |
|  | #/settings/icons | Actualiser mes créations | action « iconLibraryRefresh » | public/app-icons.js:181 | #/settings/icons | administrateur | non (V5) |
| behm2016 | #/settings/help | Acute effects of muscle stretching on physical performance, range of motion, and injury in | action « srcOpen » (cible « behm2016 ») | public/srcui.js:70 | #/settings/help | tout le monde | non (V5) |
| admin | #/settings | Administration Membres et accès, messages des membres, contenu, modifier le site, IA, tech | action « setSub » (cible « admin ») | public/views-settings.js:104 | #/settings, #/settings/main (2 pages) | tout le monde | non (V5) |
|  | #/settings/display | Aéré | action « appear » | public/views-settings.js:244 | #/settings/display | tout le monde | non (V5) |
| helgerud2007 | #/settings/help | Aerobic high-intensity intervals improve VO2max more than moderate training Helgerud J et  | action « srcOpen » (cible « helgerud2007 ») | public/srcui.js:70 | #/settings/help | tout le monde | non (V5) |
| display | #/settings | Affichage Clair ou sombre, taille du texte, couleurs, icônes, puis pendant la séance (voix | action « setSub » (cible « display ») | public/views-settings.js:104 | #/settings, #/settings/main (2 pages) | tout le monde | non (V5) |
|  | #/profile/goals | Aide : cette partie | action « tipToggle » | public/tips.js:31 | #/profile/goals | tout le monde | non (V5) |
|  | #/home | Aide : créer ma séance | action « tipToggle » | public/tips.js:31 | #/home, #/home/dash (2 pages) | tout le monde | non (V5) |
|  | #/home | Aide : la séance express | action « tipToggle » | public/tips.js:31 | #/home, #/home/dash (2 pages) | tout le monde | non (V5) |
|  | #/library/climbplan | Aide : le but du jour | action « tipToggle » | public/tips.js:31 | #/library/climbplan | tout le monde | non (V5) |
|  | #/library/climbplan | Aide : le temps disponible | action « tipToggle » | public/tips.js:31 | #/library/climbplan | tout le monde | non (V5) |
|  | #/library | Aide : les séances prêtes | action « tipToggle » | public/tips.js:31 | #/library, #/library/home, #/library/shared-edit (3 pages) | tout le monde | non (V5) |
|  | #/library/climbplan | Aide : ma forme | action « tipToggle » | public/tips.js:31 | #/library/climbplan | tout le monde | non (V5) |
|  | #/profile/goals | Aide : mes envies | action « tipToggle » | public/tips.js:31 | #/profile/goals | tout le monde | non (V5) |
|  | #/library | Aide : mes séances | action « tipToggle » | public/tips.js:31 | #/library, #/library/home, #/library/shared-edit (3 pages) | tout le monde | non (V5) |
|  | #/progress | Aide : mon parcours | action « tipToggle » | public/tips.js:31 | #/progress, #/progress/summary (2 pages) | tout le monde | non (V5) |
|  | #/home/cal | Aide : organiser ma semaine | action « tipToggle » | public/tips.js:31 | #/home/cal | tout le monde | non (V5) |
| help | #/settings/news | Aide Visite guidée, questions fréquentes, sources › | action « setSub » (cible « help ») | public/views-settings.js:104 | #/settings/news | tout le monde | non (V5) |
|  | #/settings/lab | Ajoute un raccourci sur l’accueil vers Profil › Mon bilan physique | action « asEx » | public/views-assistant.js:186 | #/settings/lab, #/settings/assistant, #/settings/aAI (3 pages) | administrateur | non (V5) |
|  | #/settings/lab | Ajoute une question fréquente : « Que faire si j’ai mal aux doigts ? » | action « asEx » | public/views-assistant.js:186 | #/settings/lab, #/settings/assistant, #/settings/aAI (3 pages) | administrateur | non (V5) |
| vickers2016 | #/settings/help | An empirical study of race times in recreational endurance runners Vickers AJ, Vertosick E | action « srcOpen » (cible « vickers2016 ») | public/srcui.js:70 | #/settings/help | tout le monde | non (V5) |
|  | #/library/import | Analyser | action « impParse » | public/views-library.js:581 | #/library/import | tout le monde | non (V5) |
|  | #/settings/lab | Analyser avec l’assistant | action « labGo » | public/views-studio.js:249 | #/settings/lab, #/settings/assistant, #/settings/aAI (3 pages) | administrateur | non (V5) |
|  | #/settings/audit | Analyser les signalements | action « maintRun » | public/views-studio.js:301 | #/settings/audit, #/settings/health, #/settings/maint, #/settings/code, #/settings/push, #/settings/aTech (6 pages) | administrateur | non (V5) |
|  | #/library/import | Annuler | action « backSeances » | public/views-library.js:347 | #/library/import | tout le monde | non (V5) |
| rolled_back | #/settings/studio | Annulés | action « studioFilter » (cible « rolled_back ») | public/views-studio.js:98 | #/settings/studio, #/settings/look, #/settings/changes, #/settings/aEdit (4 pages) | administrateur | non (V5) |
| donnelly2009 | #/settings/help | Appropriate physical activity intervention strategies for weight loss and prevention of we | action « srcOpen » (cible « donnelly2009 ») | public/srcui.js:70 | #/settings/help | tout le monde | non (V5) |
| archived | #/library/seances | Archivées | action « seanceFilter » (cible « archived ») | public/views-library.js:274 | #/library/seances | tout le monde | non (V5) |
|  | #/settings/display | Ardoise | action « appear » | public/views-settings.js:244 | #/settings/display | tout le monde | non (V5) |
| slate | #/settings/studio | Ardoise | action « siteIconSet » (cible « slate ») | public/app-icons.js:263 | #/settings/studio, #/settings/look, #/settings/changes, #/settings/aEdit (4 pages) | administrateur | non (V5) |
| slate | #/settings/icons | Ardoise Choisir | action « appIconSet » (cible « slate ») | public/app-icons.js:234 | #/settings/icons | administrateur | non (V5) |
| slate | #/settings/icons | ArdoiseChoisir | action « notificationIconSet » (cible « slate ») | public/app-icons.js:159 | #/settings/icons | administrateur | non (V5) |
|  | #/profile/body | Athlétique | action « bodySet » | public/views-profile.js:468 | #/profile/body | tout le monde | non (V5) |
|  | #/library/generate | Automatique | action « gFmt » | public/views-gen.js:75 | #/library/generate | tout le monde | non (V5) |
|  | #/settings/display | Automatique | action « appear » | public/views-settings.js:244 | #/settings/display | tout le monde | non (V5) |
|  | #/profile/body | Autre / je préfère ne pas dire | action « bodySet » | public/views-profile.js:468 | #/profile/body | tout le monde | non (V5) |
|  | #/library/generate | Autre durée | action « gDurOther » | public/views-gen.js:73 | #/library/generate | tout le monde | non (V5) |
|  | #/library/common | Avancé | action « cFilter » | public/views-library.js:751 | #/library/common | tout le monde | non (V5) |
|  | #/profile/body | Avant-bras | action « bodySet » | public/views-profile.js:468 | #/profile/body | tout le monde | non (V5) |
|  | #/library/generate | Avant-bras et doigts | action « gPick » | public/views-gen.js:142 | #/library/generate | tout le monde | non (V5) |
|  | #/library/generate | Avec étirements | action « gFmt » | public/views-gen.js:75 | #/library/generate | tout le monde | non (V5) |
| bench | #/library/stretch | Banc | action « stGear » (cible « bench ») | public/views-stretch.js:57 | #/library/stretch | tout le monde | non (V5) |
| bar | #/library/stretch | Barre de traction | action « stGear » (cible « bar ») | public/views-stretch.js:57 | #/library/stretch | tout le monde | non (V5) |
| granit | #/settings/display | Bleu | action « appearColor » (cible « granit ») | public/views-settings.js:233 | #/settings/display | tout le monde | non (V5) |
| ocean | #/settings/studio | Bleu profond | action « siteIconSet » (cible « ocean ») | public/app-icons.js:263 | #/settings/studio, #/settings/look, #/settings/changes, #/settings/aEdit (4 pages) | administrateur | non (V5) |
| ocean | #/settings/icons | Bleu profond Choisir | action « appIconSet » (cible « ocean ») | public/app-icons.js:234 | #/settings/icons | administrateur | non (V5) |
| ocean | #/settings/icons | Bleu profondChoisir | action « notificationIconSet » (cible « ocean ») | public/app-icons.js:159 | #/settings/icons | administrateur | non (V5) |
|  | #/settings/lab | Bloc → pause → voie (perf) | action « labEx » | public/views-studio.js:248 | #/settings/lab, #/settings/assistant, #/settings/aAI (3 pages) | administrateur | non (V5) |
|  | #/library/generate | Bras | action « gPick » | public/views-gen.js:142 | #/library/generate | tout le monde | non (V5) |
|  | #/profile/body | Bras | action « bodySet » | public/views-profile.js:468 | #/profile/body | tout le monde | non (V5) |
| draft | #/settings/studio | Brouillons | action « studioFilter » (cible « draft ») | public/views-studio.js:98 | #/settings/studio, #/settings/look, #/settings/changes, #/settings/aEdit (4 pages) | administrateur | non (V5) |
|  | #/library/generate | Cardio + renfo | action « gFmt » | public/views-gen.js:75 | #/library/generate | tout le monde | non (V5) |
|  | #/library/generate | Chaîne postérieure · à évaluer | action « gPick » | public/views-gen.js:142 | #/library/generate | tout le monde | non (V5) |
|  | #/settings/display | Chaleureux Tons chauds, tout en douceur | action « appear » | public/views-settings.js:244 | #/settings/display | tout le monde | non (V5) |
|  | #/settings/account | Changer le mot de passe | action « chpass » | public/views-settings.js:250 | #/settings/account | tout le monde | non (V5) |
|  | #/settings/display | Clair | action « appear » | public/views-settings.js:244 | #/settings/display | tout le monde | non (V5) |
| white | #/settings/studio | Clair | action « siteIconSet » (cible « white ») | public/app-icons.js:263 | #/settings/studio, #/settings/look, #/settings/changes, #/settings/aEdit (4 pages) | administrateur | non (V5) |
| white | #/settings/icons | Clair Choisir | action « appIconSet » (cible « white ») | public/app-icons.js:234 | #/settings/icons | administrateur | non (V5) |
| white | #/settings/icons | ClairChoisir | action « notificationIconSet » (cible « white ») | public/app-icons.js:159 | #/settings/icons | administrateur | non (V5) |
|  | #/library/generate | Classique | action « gFmt » | public/views-gen.js:75 | #/library/generate | tout le monde | non (V5) |
|  | #/settings/display | Classique Sobre et lisible | action « appear » | public/views-settings.js:244 | #/settings/display | tout le monde | non (V5) |
| quiz | #/home | Compléter | action « setupStart » (cible « quiz ») | public/views-setup.js:122 | #/home, #/home/dash (2 pages) | tout le monde | non (V5) |
| soligard2008 | #/settings/help | Comprehensive warm-up programme to prevent injuries in young female footballers: cluster r | action « srcOpen » (cible « soligard2008 ») | public/srcui.js:70 | #/settings/help | tout le monde | non (V5) |
| contraste | #/settings/display | Contraste élevé (jaune) | action « appearColor » (cible « contraste ») | public/views-settings.js:233 | #/settings/display | tout le monde | non (V5) |
|  | #/settings/display | Contraste renforcé Textes et bordures bien marqués | action « a11ySet » | public/views-settings.js:192 | #/settings/display | tout le monde | non (V5) |
|  | #/library/generate | Contrôle des omoplates · à évaluer | action « gPick » | public/views-gen.js:142 | #/library/generate | tout le monde | non (V5) |
|  | #/profile/body | Costaud | action « bodySet » | public/views-profile.js:468 | #/profile/body | tout le monde | non (V5) |
|  | #/settings/display | Couleurs pour daltonisme Bleu / orange au lieu de vert / rouge | action « a11ySet » | public/views-settings.js:192 | #/settings/display | tout le monde | non (V5) |
|  | #/settings/lab | Courte et douce | action « labEx » | public/views-studio.js:248 | #/settings/lab, #/settings/assistant, #/settings/aAI (3 pages) | administrateur | non (V5) |
|  | #/settings/icons | Créer mon icône | action « iconCreatorOpen » | public/app-icons.js:149 | #/settings/icons | administrateur | non (V5) |
|  | #/home/cal | Créer un programme | action « progNew » | public/views-program.js:59 | #/home/cal | tout le monde | non (V5) |
|  | #/settings/icons | Créer une icône de notification | action « iconCreatorOpen » | public/app-icons.js:149 | #/settings/icons | administrateur | non (V5) |
|  | #/home | Créer une séance | action « cpResume » | public/views-climbplan.js:1091 | #/home, #/progress/history, #/home/dash (3 pages) | tout le monde | non (V5) |
|  | #/library/generate | Cuisses | action « gPick » | public/views-gen.js:142 | #/library/generate | tout le monde | non (V5) |
|  | #/profile/body | Dans la moyenne | action « bodySet » | public/views-profile.js:468 | #/profile/body | tout le monde | non (V5) |
|  | #/profile/body | Dans les escaliers | action « bodySet » | public/views-profile.js:468 | #/profile/body | tout le monde | non (V5) |
|  | #/library/common | Débutant | action « cFilter » | public/views-library.js:751 | #/library/common | tout le monde | non (V5) |
| seen | #/settings/maintMode | Dernière visite d’abord | action « userSort » (cible « seen ») | public/views-settings.js:733 | #/settings/maintMode, #/settings/users, #/settings/aPeople (3 pages) | administrateur | non (V5) |
| saul2019 | #/settings/help | Determinants for success in climbing: a systematic review Saul D, Steinmetz G, Lehmann W,  | action « srcOpen » (cible « saul2019 ») | public/srcui.js:70 | #/settings/help | tout le monde | non (V5) |
| data | #/settings | Données Ce que le site sait de moi, sauvegarde, importer et exporter, synchronisation, app | action « setSub » (cible « data ») | public/views-settings.js:104 | #/settings, #/settings/main (2 pages) | tout le monde | non (V5) |
|  | #/library/generate | Dos | action « gPick » | public/views-gen.js:142 | #/library/generate | tout le monde | non (V5) |
|  | #/profile/body | Dos | action « bodySet » | public/views-profile.js:468 | #/profile/body | tout le monde | non (V5) |
| schoenfeld2017 | #/settings/help | Dose-response relationship between weekly resistance training volume and increases in musc | action « srcOpen » (cible « schoenfeld2017 ») | public/srcui.js:70 | #/settings/help | tout le monde | non (V5) |
| font | #/profile/activities | Dupliquer | action « sysDup » (cible « font ») | public/views-profile.js:321 | #/profile/activities | tout le monde | non (V5) |
| vscale | #/profile/activities | Dupliquer | action « sysDup » (cible « vscale ») | public/views-profile.js:321 | #/profile/activities | tout le monde | non (V5) |
| french | #/profile/activities | Dupliquer | action « sysDup » (cible « french ») | public/views-profile.js:321 | #/profile/activities | tout le monde | non (V5) |
|  | #/settings/notifs | Écouter | action « notifSoundTest » | public/views-settings.js:231 | #/settings/notifs | tout le monde | non (V5) |
|  | #/settings/lab | Écris une annonce pour présenter le bilan physique | action « asEx » | public/views-assistant.js:186 | #/settings/lab, #/settings/assistant, #/settings/aAI (3 pages) | administrateur | non (V5) |
| grgic2018 | #/settings/help | Effect of resistance training frequency on gains in muscular strength: a systematic review | action « srcOpen » (cible « grgic2018 ») | public/srcui.js:70 | #/settings/help | tout le monde | non (V5) |
| milanovic2015 | #/settings/help | Effectiveness of high-intensity interval training (HIT) and continuous endurance training  | action « srcOpen » (cible « milanovic2015 ») | public/srcui.js:70 | #/settings/help | tout le monde | non (V5) |
| tabata1996 | #/settings/help | Effects of moderate-intensity endurance and high-intensity intermittent training on anaero | action « srcOpen » (cible « tabata1996 ») | public/srcui.js:70 | #/settings/help | tout le monde | non (V5) |
| bosquet2007 | #/settings/help | Effects of tapering on performance: a meta-analysis Bosquet L, Montpetit J, Arvisais D, Mu | action « srcOpen » (cible « bosquet2007 ») | public/srcui.js:70 | #/settings/help | tout le monde | non (V5) |
| band | #/library/stretch | Élastique | action « stGear » (cible « band ») | public/views-stretch.js:57 | #/library/stretch | tout le monde | non (V5) |
|  | #/library/generate | En ajouter | action « allGo » vers profile/goals | public/views-home.js:163 | #/library/generate | tout le monde | non (V5) |
| in_progress | #/settings/members | En cours | action « bugFilter » (cible « in_progress ») | public/views-settings.js:743 | #/settings/members, #/settings/bugs, #/settings/aInbox (3 pages) | administrateur | non (V5) |
|  | #/profile/body | En rondeurs | action « bodySet » | public/views-profile.js:468 | #/profile/body | tout le monde | non (V5) |
|  | #/library/catalog | Endurance | action « catF » | public/views-catalog.js:146 | #/library/catalog | tout le monde | non (V5) |
|  | #/library/generate | Épaules | action « gPick » | public/views-gen.js:142 | #/library/generate | tout le monde | non (V5) |
|  | #/profile/body | Épaules | action « bodySet » | public/views-profile.js:468 | #/profile/body | tout le monde | non (V5) |
|  | #/library/generate | Équilibre · à évaluer | action « gPick » | public/views-gen.js:142 | #/library/generate | tout le monde | non (V5) |
|  | #/library/catalog | Escalade | action « catF » | public/views-catalog.js:146 | #/library/catalog | tout le monde | non (V5) |
| pole | #/library/stretch | Espalier / poteau | action « stGear » (cible « pole ») | public/views-stretch.js:57 | #/library/stretch | tout le monde | non (V5) |
| sawka2007 | #/settings/help | Exercise and fluid replacement (position stand) Sawka MN et al. (American College of Sport | action « srcOpen » (cible « sawka2007 ») | public/srcui.js:70 | #/settings/help | tout le monde | non (V5) |
| sherrington2019 | #/settings/help | Exercise for preventing falls in older people living in the community Sherrington C et al. | action « srcOpen » (cible « sherrington2019 ») | public/srcui.js:70 | #/settings/help | tout le monde | non (V5) |
|  | #/profile/body | Femme | action « bodySet » | public/views-profile.js:468 | #/profile/body | tout le monde | non (V5) |
|  | #/library/generate | Fessiers | action « gPick » | public/views-gen.js:142 | #/library/generate | tout le monde | non (V5) |
|  | #/profile/body | Fessiers | action « bodySet » | public/views-profile.js:468 | #/profile/body | tout le monde | non (V5) |
| medernach2015 | #/settings/help | Fingerboard in competitive bouldering: training effects on grip strength and endurance Med | action « srcOpen » (cible « medernach2015 ») | public/srcui.js:70 | #/settings/help | tout le monde | non (V5) |
|  | #/home/setup | Finir plus tard | action « setupLater » | public/views-setup.js:165 | #/home/setup | tout le monde | non (V5) |
|  | #/library/catalog | Force | action « catF » | public/views-catalog.js:146 | #/library/catalog | tout le monde | non (V5) |
|  | #/library/generate | Force des jambes · à évaluer | action « gPick » | public/views-gen.js:142 | #/library/generate | tout le monde | non (V5) |
|  | #/settings/lab | Force sans échauffement | action « labEx » | public/views-studio.js:248 | #/settings/lab, #/settings/assistant, #/settings/aAI (3 pages) | administrateur | non (V5) |
| forest | #/settings/studio | Forêt | action « siteIconSet » (cible « forest ») | public/app-icons.js:263 | #/settings/studio, #/settings/look, #/settings/changes, #/settings/aEdit (4 pages) | administrateur | non (V5) |
| forest | #/settings/icons | Forêt Choisir | action « appIconSet » (cible « forest ») | public/app-icons.js:234 | #/settings/icons | administrateur | non (V5) |
| forest | #/settings/icons | ForêtChoisir | action « notificationIconSet » (cible « forest ») | public/app-icons.js:159 | #/settings/icons | administrateur | non (V5) |
|  | #/library/catalog | Forme | action « catF » | public/views-catalog.js:146 | #/library/catalog | tout le monde | non (V5) |
|  | #/library/generate | Gainage antérieur · à évaluer | action « gPick » | public/views-gen.js:142 | #/library/generate | tout le monde | non (V5) |
|  | #/library/generate | Gainage latéral · à évaluer | action « gPick » | public/views-gen.js:142 | #/library/generate | tout le monde | non (V5) |
|  | #/settings/integrations | GPX / TCX | action « importOpen » | public/views-sports.js:234 | #/settings/integrations | tout le monde | non (V5) |
|  | #/settings/display | Grand | action « a11ySize » | public/views-settings.js:193 | #/settings/display | tout le monde | non (V5) |
|  | #/settings/display | Grand air Vert forêt, esprit falaise | action « appear » | public/views-settings.js:244 | #/settings/display | tout le monde | non (V5) |
| climb | #/settings/studio | Grimpeur | action « siteIconSet » (cible « climb ») | public/app-icons.js:263 | #/settings/studio, #/settings/look, #/settings/changes, #/settings/aEdit (4 pages) | administrateur | non (V5) |
| climb | #/settings/icons | Grimpeur Choisir | action « appIconSet » (cible « climb ») | public/app-icons.js:234 | #/settings/icons | administrateur | non (V5) |
| climb | #/settings/icons | GrimpeurChoisir | action « notificationIconSet » (cible « climb ») | public/app-icons.js:159 | #/settings/icons | administrateur | non (V5) |
|  | #/settings/display | Gros boutons Boutons et cases plus grands, plus faciles à toucher | action « a11ySet » | public/views-settings.js:192 | #/settings/display | tout le monde | non (V5) |
|  | #/profile/body | Homme | action « bodySet » | public/views-profile.js:468 | #/profile/body | tout le monde | non (V5) |
| ignored | #/settings/members | Ignorés / doublons | action « bugFilter » (cible « ignored ») | public/views-settings.js:743 | #/settings/members, #/settings/bugs, #/settings/aInbox (3 pages) | administrateur | non (V5) |
|  | #/settings/integrations | Importer un export Strava GPX / TCX | action « importOpen » | public/views-sports.js:234 | #/settings/integrations | tout le monde | non (V5) |
| schoffl2006 | #/settings/help | Injuries to the finger flexor pulley system in rock climbers: current concepts Schöffl VR, | action « srcOpen » (cible « schoffl2006 ») | public/srcui.js:70 | #/settings/help | tout le monde | non (V5) |
| created | #/settings/maintMode | Inscription la plus récente | action « userSort » (cible « created ») | public/views-settings.js:733 | #/settings/maintMode, #/settings/users, #/settings/aPeople (3 pages) | administrateur | non (V5) |
|  | #/library/common | Intermédiaire | action « cFilter » | public/views-library.js:751 | #/library/common | tout le monde | non (V5) |
|  | #/profile/body | Jambes | action « bodySet » | public/views-profile.js:468 | #/profile/body | tout le monde | non (V5) |
|  | #/settings/lab | Je veux un nouvel écran pour comparer deux séances | action « asEx » | public/views-assistant.js:186 | #/settings/lab, #/settings/assistant, #/settings/aAI (3 pages) | administrateur | non (V5) |
| 0 | #/library/stretch | Juste après | action « stDelay » (cible « 0 ») | public/views-stretch.js:61 | #/library/stretch | tout le monde | non (V5) |
|  | #/settings/help | Lancer la visite | action « helpTour » | public/views-settings.js:220 | #/settings/help | tout le monde | non (V5) |
| 240 | #/library/stretch | Le soir (4 h après) | action « stDelay » (cible « 240 ») | public/views-stretch.js:61 | #/library/stretch | tout le monde | non (V5) |
|  | #/settings/display | Lecture facile Police plus lisible, lignes plus espacées, pas d’italique | action « a11ySet » | public/views-settings.js:192 | #/settings/display | tout le monde | non (V5) |
|  | #/library/generate | Lombaires | action « gPick » | public/views-gen.js:142 | #/library/generate | tout le monde | non (V5) |
| schoenfeld2016 | #/settings/help | Longer interset rest periods enhance muscle strength and hypertrophy in resistance-trained | action « srcOpen » (cible « schoenfeld2016 ») | public/srcui.js:70 | #/settings/help | tout le monde | non (V5) |
| memory | #/profile | Ma mémoire d’entraînement | action « profSub » (cible « memory ») | public/views-profile.js:108 | #/profile, #/profile/goal (2 pages) | tout le monde | non (V5) |
|  | #/settings/display | Marron | action « appear » | public/views-settings.js:244 | #/settings/display | tout le monde | non (V5) |
| doigts | #/settings/content | Masquer | action « intHide » (cible « doigts ») | public/content.js:254 | #/settings/content | administrateur | non (V5) |
| pieds | #/settings/content | Masquer | action « intHide » (cible « pieds ») | public/content.js:254 | #/settings/content | administrateur | non (V5) |
| placement | #/settings/content | Masquer | action « intHide » (cible « placement ») | public/content.js:254 | #/settings/content | administrateur | non (V5) |
| lecture | #/settings/content | Masquer | action « intHide » (cible « lecture ») | public/content.js:254 | #/settings/content | administrateur | non (V5) |
| dynamique | #/settings/content | Masquer | action « intHide » (cible « dynamique ») | public/content.js:254 | #/settings/content | administrateur | non (V5) |
| devers | #/settings/content | Masquer | action « intHide » (cible « devers ») | public/content.js:254 | #/settings/content | administrateur | non (V5) |
| dalle | #/settings/content | Masquer | action « intHide » (cible « dalle ») | public/content.js:254 | #/settings/content | administrateur | non (V5) |
| reglettes | #/settings/content | Masquer | action « intHide » (cible « reglettes ») | public/content.js:254 | #/settings/content | administrateur | non (V5) |
| pinces | #/settings/content | Masquer | action « intHide » (cible « pinces ») | public/content.js:254 | #/settings/content | administrateur | non (V5) |
| blocages | #/settings/content | Masquer | action « intHide » (cible « blocages ») | public/content.js:254 | #/settings/content | administrateur | non (V5) |
| gainage | #/settings/content | Masquer | action « intHide » (cible « gainage ») | public/content.js:254 | #/settings/content | administrateur | non (V5) |
| epaules | #/settings/content | Masquer | action « intHide » (cible « epaules ») | public/content.js:254 | #/settings/content | administrateur | non (V5) |
| souplesse | #/settings/content | Masquer | action « intHide » (cible « souplesse ») | public/content.js:254 | #/settings/content | administrateur | non (V5) |
|  | #/home | Masquer ce rappel | action « setupHide » | public/views-setup.js:284 | #/home, #/home/dash (2 pages) | tout le monde | non (V5) |
|  | #/profile/goals | Me faire guider (2 min) | action « goalFinder » | public/views-goalfinder.js:49 | #/profile/goals | tout le monde | non (V5) |
| body | #/profile/memory | Mes préférences détaillées | action « profSub » (cible « body ») | public/views-profile.js:108 | #/profile/memory | tout le monde | non (V5) |
|  | #/settings/lab | Mets 4 séries de 6 à 8 répétitions aux tractions strictes | action « asEx » | public/views-assistant.js:186 | #/settings/lab, #/settings/assistant, #/settings/aAI (3 pages) | administrateur | non (V5) |
|  | #/profile/body | Mince | action « bodySet » | public/views-profile.js:468 | #/profile/body | tout le monde | non (V5) |
|  | #/settings/display | Minimal Épuré, sans effets | action « appear » | public/views-settings.js:244 | #/settings/display | tout le monde | non (V5) |
|  | #/library/catalog | Mobilité | action « catF » | public/views-catalog.js:146 | #/library/catalog | tout le monde | non (V5) |
|  | #/library/generate | Mobilité des hanches · à évaluer | action « gPick » | public/views-gen.js:142 | #/library/generate | tout le monde | non (V5) |
| templates | #/library/seances | Modèles | action « seanceFilter » (cible « templates ») | public/views-library.js:274 | #/library/seances | tout le monde | non (V5) |
|  | #/library/climbplan | modifier | action « allGo » vers profile/equipment | public/views-home.js:163 | #/library/climbplan | tout le monde | non (V5) |
| f0 | #/settings/help | Modifier | action « faqEdit » (cible « f0 ») | public/content.js:459 | #/settings/help | administrateur | non (V5) |
| f1 | #/settings/help | Modifier | action « faqEdit » (cible « f1 ») | public/content.js:459 | #/settings/help | administrateur | non (V5) |
| f2 | #/settings/help | Modifier | action « faqEdit » (cible « f2 ») | public/content.js:459 | #/settings/help | administrateur | non (V5) |
| f3 | #/settings/help | Modifier | action « faqEdit » (cible « f3 ») | public/content.js:459 | #/settings/help | administrateur | non (V5) |
| f4 | #/settings/help | Modifier | action « faqEdit » (cible « f4 ») | public/content.js:459 | #/settings/help | administrateur | non (V5) |
| f5 | #/settings/help | Modifier | action « faqEdit » (cible « f5 ») | public/content.js:459 | #/settings/help | administrateur | non (V5) |
| f6 | #/settings/help | Modifier | action « faqEdit » (cible « f6 ») | public/content.js:459 | #/settings/help | administrateur | non (V5) |
| f7 | #/settings/help | Modifier | action « faqEdit » (cible « f7 ») | public/content.js:459 | #/settings/help | administrateur | non (V5) |
| f8 | #/settings/help | Modifier | action « faqEdit » (cible « f8 ») | public/content.js:459 | #/settings/help | administrateur | non (V5) |
| f9 | #/settings/help | Modifier | action « faqEdit » (cible « f9 ») | public/content.js:459 | #/settings/help | administrateur | non (V5) |
| f10 | #/settings/help | Modifier | action « faqEdit » (cible « f10 ») | public/content.js:459 | #/settings/help | administrateur | non (V5) |
| f11 | #/settings/help | Modifier | action « faqEdit » (cible « f11 ») | public/content.js:459 | #/settings/help | administrateur | non (V5) |
| f12 | #/settings/help | Modifier | action « faqEdit » (cible « f12 ») | public/content.js:459 | #/settings/help | administrateur | non (V5) |
| f13 | #/settings/help | Modifier | action « faqEdit » (cible « f13 ») | public/content.js:459 | #/settings/help | administrateur | non (V5) |
| f14 | #/settings/help | Modifier | action « faqEdit » (cible « f14 ») | public/content.js:459 | #/settings/help | administrateur | non (V5) |
| f15 | #/settings/help | Modifier | action « faqEdit » (cible « f15 ») | public/content.js:459 | #/settings/help | administrateur | non (V5) |
| f16 | #/settings/help | Modifier | action « faqEdit » (cible « f16 ») | public/content.js:459 | #/settings/help | administrateur | non (V5) |
| f17 | #/settings/help | Modifier | action « faqEdit » (cible « f17 ») | public/content.js:459 | #/settings/help | administrateur | non (V5) |
| f18 | #/settings/help | Modifier | action « faqEdit » (cible « f18 ») | public/content.js:459 | #/settings/help | administrateur | non (V5) |
| f19 | #/settings/help | Modifier | action « faqEdit » (cible « f19 ») | public/content.js:459 | #/settings/help | administrateur | non (V5) |
| f20 | #/settings/help | Modifier | action « faqEdit » (cible « f20 ») | public/content.js:459 | #/settings/help | administrateur | non (V5) |
| f21 | #/settings/help | Modifier | action « faqEdit » (cible « f21 ») | public/content.js:459 | #/settings/help | administrateur | non (V5) |
| f22 | #/settings/help | Modifier | action « faqEdit » (cible « f22 ») | public/content.js:459 | #/settings/help | administrateur | non (V5) |
| f23 | #/settings/help | Modifier | action « faqEdit » (cible « f23 ») | public/content.js:459 | #/settings/help | administrateur | non (V5) |
| f24 | #/settings/help | Modifier | action « faqEdit » (cible « f24 ») | public/content.js:459 | #/settings/help | administrateur | non (V5) |
| f25 | #/settings/help | Modifier | action « faqEdit » (cible « f25 ») | public/content.js:459 | #/settings/help | administrateur | non (V5) |
| f26 | #/settings/help | Modifier | action « faqEdit » (cible « f26 ») | public/content.js:459 | #/settings/help | administrateur | non (V5) |
| f27 | #/settings/help | Modifier | action « faqEdit » (cible « f27 ») | public/content.js:459 | #/settings/help | administrateur | non (V5) |
| f28 | #/settings/help | Modifier | action « faqEdit » (cible « f28 ») | public/content.js:459 | #/settings/help | administrateur | non (V5) |
| f29 | #/settings/help | Modifier | action « faqEdit » (cible « f29 ») | public/content.js:459 | #/settings/help | administrateur | non (V5) |
| f30 | #/settings/help | Modifier | action « faqEdit » (cible « f30 ») | public/content.js:459 | #/settings/help | administrateur | non (V5) |
| f31 | #/settings/help | Modifier | action « faqEdit » (cible « f31 ») | public/content.js:459 | #/settings/help | administrateur | non (V5) |
| f32 | #/settings/help | Modifier | action « faqEdit » (cible « f32 ») | public/content.js:459 | #/settings/help | administrateur | non (V5) |
| f33 | #/settings/help | Modifier | action « faqEdit » (cible « f33 ») | public/content.js:459 | #/settings/help | administrateur | non (V5) |
| f34 | #/settings/help | Modifier | action « faqEdit » (cible « f34 ») | public/content.js:459 | #/settings/help | administrateur | non (V5) |
| f35 | #/settings/help | Modifier | action « faqEdit » (cible « f35 ») | public/content.js:459 | #/settings/help | administrateur | non (V5) |
| f36 | #/settings/help | Modifier | action « faqEdit » (cible « f36 ») | public/content.js:459 | #/settings/help | administrateur | non (V5) |
| f37 | #/settings/help | Modifier | action « faqEdit » (cible « f37 ») | public/content.js:459 | #/settings/help | administrateur | non (V5) |
| f38 | #/settings/help | Modifier | action « faqEdit » (cible « f38 ») | public/content.js:459 | #/settings/help | administrateur | non (V5) |
| f39 | #/settings/help | Modifier | action « faqEdit » (cible « f39 ») | public/content.js:459 | #/settings/help | administrateur | non (V5) |
| f40 | #/settings/help | Modifier | action « faqEdit » (cible « f40 ») | public/content.js:459 | #/settings/help | administrateur | non (V5) |
| f41 | #/settings/help | Modifier | action « faqEdit » (cible « f41 ») | public/content.js:459 | #/settings/help | administrateur | non (V5) |
| f42 | #/settings/help | Modifier | action « faqEdit » (cible « f42 ») | public/content.js:459 | #/settings/help | administrateur | non (V5) |
| f43 | #/settings/help | Modifier | action « faqEdit » (cible « f43 ») | public/content.js:459 | #/settings/help | administrateur | non (V5) |
| f44 | #/settings/help | Modifier | action « faqEdit » (cible « f44 ») | public/content.js:459 | #/settings/help | administrateur | non (V5) |
| f45 | #/settings/help | Modifier | action « faqEdit » (cible « f45 ») | public/content.js:459 | #/settings/help | administrateur | non (V5) |
| f46 | #/settings/help | Modifier | action « faqEdit » (cible « f46 ») | public/content.js:459 | #/settings/help | administrateur | non (V5) |
| f47 | #/settings/help | Modifier | action « faqEdit » (cible « f47 ») | public/content.js:459 | #/settings/help | administrateur | non (V5) |
| f48 | #/settings/help | Modifier | action « faqEdit » (cible « f48 ») | public/content.js:459 | #/settings/help | administrateur | non (V5) |
| f49 | #/settings/help | Modifier | action « faqEdit » (cible « f49 ») | public/content.js:459 | #/settings/help | administrateur | non (V5) |
| f50 | #/settings/help | Modifier | action « faqEdit » (cible « f50 ») | public/content.js:459 | #/settings/help | administrateur | non (V5) |
| f51 | #/settings/help | Modifier | action « faqEdit » (cible « f51 ») | public/content.js:459 | #/settings/help | administrateur | non (V5) |
| doigts | #/settings/content | Modifier | action « intEdit » (cible « doigts ») | public/content.js:242 | #/settings/content | administrateur | non (V5) |
| pieds | #/settings/content | Modifier | action « intEdit » (cible « pieds ») | public/content.js:242 | #/settings/content | administrateur | non (V5) |
| placement | #/settings/content | Modifier | action « intEdit » (cible « placement ») | public/content.js:242 | #/settings/content | administrateur | non (V5) |
| lecture | #/settings/content | Modifier | action « intEdit » (cible « lecture ») | public/content.js:242 | #/settings/content | administrateur | non (V5) |
| dynamique | #/settings/content | Modifier | action « intEdit » (cible « dynamique ») | public/content.js:242 | #/settings/content | administrateur | non (V5) |
| devers | #/settings/content | Modifier | action « intEdit » (cible « devers ») | public/content.js:242 | #/settings/content | administrateur | non (V5) |
| dalle | #/settings/content | Modifier | action « intEdit » (cible « dalle ») | public/content.js:242 | #/settings/content | administrateur | non (V5) |
| reglettes | #/settings/content | Modifier | action « intEdit » (cible « reglettes ») | public/content.js:242 | #/settings/content | administrateur | non (V5) |
| pinces | #/settings/content | Modifier | action « intEdit » (cible « pinces ») | public/content.js:242 | #/settings/content | administrateur | non (V5) |
| blocages | #/settings/content | Modifier | action « intEdit » (cible « blocages ») | public/content.js:242 | #/settings/content | administrateur | non (V5) |
| gainage | #/settings/content | Modifier | action « intEdit » (cible « gainage ») | public/content.js:242 | #/settings/content | administrateur | non (V5) |
| epaules | #/settings/content | Modifier | action « intEdit » (cible « epaules ») | public/content.js:242 | #/settings/content | administrateur | non (V5) |
| souplesse | #/settings/content | Modifier | action « intEdit » (cible « souplesse ») | public/content.js:242 | #/settings/content | administrateur | non (V5) |
| who2020 | #/settings/help | Modifier la source | action « srcEdit » (cible « who2020 ») | public/content.js:474 | #/settings/help | administrateur | non (V5) |
| saul2019 | #/settings/help | Modifier la source | action « srcEdit » (cible « saul2019 ») | public/content.js:474 | #/settings/help | administrateur | non (V5) |
| sherrington2019 | #/settings/help | Modifier la source | action « srcEdit » (cible « sherrington2019 ») | public/content.js:474 | #/settings/help | administrateur | non (V5) |
| grgic2018 | #/settings/help | Modifier la source | action « srcEdit » (cible « grgic2018 ») | public/content.js:474 | #/settings/help | administrateur | non (V5) |
| morton2018 | #/settings/help | Modifier la source | action « srcEdit » (cible « morton2018 ») | public/content.js:474 | #/settings/help | administrateur | non (V5) |
| schoenfeld2017 | #/settings/help | Modifier la source | action « srcEdit » (cible « schoenfeld2017 ») | public/content.js:474 | #/settings/help | administrateur | non (V5) |
| schoenfeld2016 | #/settings/help | Modifier la source | action « srcEdit » (cible « schoenfeld2016 ») | public/content.js:474 | #/settings/help | administrateur | non (V5) |
| behm2016 | #/settings/help | Modifier la source | action « srcEdit » (cible « behm2016 ») | public/content.js:474 | #/settings/help | administrateur | non (V5) |
| vickers2016 | #/settings/help | Modifier la source | action « srcEdit » (cible « vickers2016 ») | public/content.js:474 | #/settings/help | administrateur | non (V5) |
| gabbett2016 | #/settings/help | Modifier la source | action « srcEdit » (cible « gabbett2016 ») | public/content.js:474 | #/settings/help | administrateur | non (V5) |
| milanovic2015 | #/settings/help | Modifier la source | action « srcEdit » (cible « milanovic2015 ») | public/content.js:474 | #/settings/help | administrateur | non (V5) |
| medernach2015 | #/settings/help | Modifier la source | action « srcEdit » (cible « medernach2015 ») | public/content.js:474 | #/settings/help | administrateur | non (V5) |
| watson2015 | #/settings/help | Modifier la source | action « srcEdit » (cible « watson2015 ») | public/content.js:474 | #/settings/help | administrateur | non (V5) |
| stoggl2014 | #/settings/help | Modifier la source | action « srcEdit » (cible « stoggl2014 ») | public/content.js:474 | #/settings/help | administrateur | non (V5) |
| lauersen2014 | #/settings/help | Modifier la source | action « srcEdit » (cible « lauersen2014 ») | public/content.js:474 | #/settings/help | administrateur | non (V5) |
| halson2014 | #/settings/help | Modifier la source | action « srcEdit » (cible « halson2014 ») | public/content.js:474 | #/settings/help | administrateur | non (V5) |
| lopez2012 | #/settings/help | Modifier la source | action « srcEdit » (cible « lopez2012 ») | public/content.js:474 | #/settings/help | administrateur | non (V5) |
| vispute2011 | #/settings/help | Modifier la source | action « srcEdit » (cible « vispute2011 ») | public/content.js:474 | #/settings/help | administrateur | non (V5) |
| seiler2010 | #/settings/help | Modifier la source | action « srcEdit » (cible « seiler2010 ») | public/content.js:474 | #/settings/help | administrateur | non (V5) |
| issurin2010 | #/settings/help | Modifier la source | action « srcEdit » (cible « issurin2010 ») | public/content.js:474 | #/settings/help | administrateur | non (V5) |
| acsm2009 | #/settings/help | Modifier la source | action « srcEdit » (cible « acsm2009 ») | public/content.js:474 | #/settings/help | administrateur | non (V5) |
| donnelly2009 | #/settings/help | Modifier la source | action « srcEdit » (cible « donnelly2009 ») | public/content.js:474 | #/settings/help | administrateur | non (V5) |
| soligard2008 | #/settings/help | Modifier la source | action « srcEdit » (cible « soligard2008 ») | public/content.js:474 | #/settings/help | administrateur | non (V5) |
| helgerud2007 | #/settings/help | Modifier la source | action « srcEdit » (cible « helgerud2007 ») | public/content.js:474 | #/settings/help | administrateur | non (V5) |
| bosquet2007 | #/settings/help | Modifier la source | action « srcEdit » (cible « bosquet2007 ») | public/content.js:474 | #/settings/help | administrateur | non (V5) |
| sawka2007 | #/settings/help | Modifier la source | action « srcEdit » (cible « sawka2007 ») | public/content.js:474 | #/settings/help | administrateur | non (V5) |
| schoffl2006 | #/settings/help | Modifier la source | action « srcEdit » (cible « schoffl2006 ») | public/content.js:474 | #/settings/help | administrateur | non (V5) |
| lesuer1997 | #/settings/help | Modifier la source | action « srcEdit » (cible « lesuer1997 ») | public/content.js:474 | #/settings/help | administrateur | non (V5) |
| tabata1996 | #/settings/help | Modifier la source | action « srcEdit » (cible « tabata1996 ») | public/content.js:474 | #/settings/help | administrateur | non (V5) |
| -1 | #/home/cal | Mois précédent | action « calMove » (cible « -1 ») | public/views-home.js:381 | #/home/cal | tout le monde | non (V5) |
| 1 | #/home/cal | Mois suivant | action « calMove » (cible « 1 ») | public/views-home.js:381 | #/home/cal | tout le monde | non (V5) |
|  | #/library/generate | Mollets | action « gPick » | public/views-gen.js:142 | #/library/generate | tout le monde | non (V5) |
| halson2014 | #/settings/help | Monitoring training load to understand fatigue in athletes Halson SL · 2014 · Sports Medic | action « srcOpen » (cible « halson2014 ») | public/srcui.js:70 | #/settings/help | tout le monde | non (V5) |
| mono | #/settings/studio | Monogramme | action « siteIconSet » (cible « mono ») | public/app-icons.js:263 | #/settings/studio, #/settings/look, #/settings/changes, #/settings/aEdit (4 pages) | administrateur | non (V5) |
| mono | #/settings/icons | Monogramme Choisir | action « appIconSet » (cible « mono ») | public/app-icons.js:234 | #/settings/icons | administrateur | non (V5) |
| mono | #/settings/icons | MonogrammeChoisir | action « notificationIconSet » (cible « mono ») | public/app-icons.js:159 | #/settings/icons | administrateur | non (V5) |
| rope | #/settings/studio | Mousqueton | action « siteIconSet » (cible « rope ») | public/app-icons.js:263 | #/settings/studio, #/settings/look, #/settings/changes, #/settings/aEdit (4 pages) | administrateur | non (V5) |
| rope | #/settings/icons | Mousqueton Choisir | action « appIconSet » (cible « rope ») | public/app-icons.js:234 | #/settings/icons | administrateur | non (V5) |
| rope | #/settings/icons | MousquetonChoisir | action « notificationIconSet » (cible « rope ») | public/app-icons.js:159 | #/settings/icons | administrateur | non (V5) |
|  | #/settings/display | Néon Sombre et lumineux | action « appear » | public/views-settings.js:244 | #/settings/display | tout le monde | non (V5) |
| issurin2010 | #/settings/help | New horizons for the methodology and physiology of training periodization Issurin VB · 201 | action « srcOpen » (cible « issurin2010 ») | public/srcui.js:70 | #/settings/help | tout le monde | non (V5) |
|  | #/library/catalog | 🆕 Jamais essayées | action « catF » | public/views-catalog.js:146 | #/library/catalog | tout le monde | non (V5) |
| news | #/settings | 🆕 Nouveautés et aide Mises à jour, aide et visite guidée, signaler un bug, proposer une i | action « setSub » (cible « news ») | public/views-settings.js:104 | #/settings, #/settings/main (2 pages) | tout le monde | non (V5) |
| defaults | #/settings/maintMode | 🆕 Nouveaux comptes | action « admJump » (cible « defaults ») | public/views-settings.js:503 | #/settings/maintMode, #/settings/users, #/settings/aPeople (3 pages) | administrateur | non (V5) |
|  | #/settings/help | 🆕 Revoir les nouveautés | action « newsTour » | public/app.js:389 | #/settings/help | tout le monde | non (V5) |
| updates | #/settings/news | 🆕 Toutes les mises à jour L’évolution de l’app depuis le début, avec une visite pour chac | action « setSub » (cible « updates ») | public/views-settings.js:104 | #/settings/news | tout le monde | non (V5) |
|  | #/settings/display | Noir | action « appear » | public/views-settings.js:244 | #/settings/display | tout le monde | non (V5) |
|  | #/settings/display | Non | action « appear » | public/views-settings.js:244 | #/settings/display | tout le monde | non (V5) |
|  | #/settings/display | Normal | action « a11ySize » | public/views-settings.js:193 | #/settings/display | tout le monde | non (V5) |
|  | #/settings/display | Normal | action « appear » | public/views-settings.js:244 | #/settings/display | tout le monde | non (V5) |
| notifs | #/settings | Notifications Rappels de séance, mises à jour, appareils qui reçoivent › | action « setSub » (cible « notifs ») | public/views-settings.js:104 | #/settings, #/settings/main (2 pages) | tout le monde | non (V5) |
| gres | #/settings/display | Or | action « appearColor » (cible « gres ») | public/views-settings.js:233 | #/settings/display | tout le monde | non (V5) |
|  | #/settings/display | Oui | action « appear » | public/views-settings.js:244 | #/settings/display | tout le monde | non (V5) |
| open | #/settings/members | Ouverts | action « bugFilter » (cible « open ») | public/views-settings.js:743 | #/settings/members, #/settings/bugs, #/settings/aInbox (3 pages) | administrateur | non (V5) |
|  | #/settings/integrations | Ouvrir l’import CSV | action « integrationCSV » | public/views-integrations.js:160 | #/settings/integrations | tout le monde | non (V5) |
|  | #/settings/maintMode | Paramètres › Administration | action « goPath » vers settings/admin | public/app.js:133 | #/settings/maintMode, #/settings/users, #/settings/aPeople (3 pages) | administrateur | non (V5) |
|  | #/settings/help | Paramètres › Affichage | action « goPath » vers settings/display | public/app.js:133 | #/settings/help | tout le monde | non (V5) |
|  | #/settings/help | Paramètres › Données | action « goPath » vers settings/data | public/app.js:133 | #/settings/help, #/settings/updates (2 pages) | tout le monde | non (V5) |
|  | #/settings/maintMode | Paramètres › Mon compte | action « goPath » vers settings/account | public/app.js:133 | #/settings/maintMode, #/settings/users, #/settings/aPeople (3 pages) | administrateur | non (V5) |
|  | #/settings/audit | Paramètres › Notifications | action « goPath » vers settings/notifs | public/app.js:133 | #/settings/audit, #/settings/health, #/settings/maint, #/settings/code, #/settings/push, #/settings/aTech (6 pages) | administrateur | non (V5) |
|  | #/home/setup | Passer | action « setupNext » | public/views-setup.js:163 | #/home/setup | tout le monde | non (V5) |
|  | #/library/generate | Pectoraux | action « gPick » | public/views-gen.js:142 | #/library/generate | tout le monde | non (V5) |
|  | #/profile/body | Pectoraux | action « bodySet » | public/views-profile.js:468 | #/profile/body | tout le monde | non (V5) |
| session | #/settings/display | Pendant la séance Voix, sons, vibration, repos et durée › | action « setSub » (cible « session ») | public/views-settings.js:104 | #/settings/display | tout le monde | non (V5) |
| perf | #/settings/data | Performances | action « csvKind » (cible « perf ») | public/views-settings.js:329 | #/settings/data | tout le monde | non (V5) |
|  | #/library/catalog | Perte de poids | action « catF » | public/views-catalog.js:146 | #/library/catalog | tout le monde | non (V5) |
|  | #/settings/display | Petit | action « a11ySize » | public/views-settings.js:193 | #/settings/display | tout le monde | non (V5) |
|  | #/home | Plus tard | action « installLater » | public/views-setup.js:321 | #/home, #/home/dash (2 pages) | tout le monde | non (V5) |
| stoggl2014 | #/settings/help | Polarized training has greater impact on key endurance variables than threshold, high inte | action « srcOpen » (cible « stoggl2014 ») | public/srcui.js:70 | #/settings/help | tout le monde | non (V5) |
|  | #/library/generate | Préparer ma séance | action « genPlan » | public/views-library.js:607 | #/library/generate | tout le monde | non (V5) |
|  | #/library/catalog | Prise de muscle | action « catF » | public/views-catalog.js:146 | #/library/catalog | tout le monde | non (V5) |
|  | #/settings/display | Profil | action « layEditAt » vers profile/home | public/layout.js:192 | #/settings/display | tout le monde | non (V5) |
|  | #/settings/help | Profil › Mes ajouts | action « goPath » vers profile/mine | public/app.js:133 | #/settings/help | tout le monde | non (V5) |
|  | #/library/climbplan | Profil › Mes lieux | action « pathGo » vers profile/equipment | public/nav.js:44 | #/library/climbplan | tout le monde | non (V5) |
|  | #/settings/help | Profil › Mes lieux | action « goPath » vers profile/equipment | public/app.js:133 | #/settings/help | tout le monde | non (V5) |
|  | #/library | Profil › Mes phases | action « pathGo » vers profile/phases | public/nav.js:44 | #/library, #/library/home, #/library/shared-edit (3 pages) | tout le monde | non (V5) |
|  | #/profile/mine | Profil › Mes phases | action « goPath » vers profile/phases | public/app.js:133 | #/profile/mine, #/settings/help (2 pages) | tout le monde | non (V5) |
|  | #/settings/help | Profil › Mes sports | action « goPath » vers profile/activities | public/app.js:133 | #/settings/help, #/settings/updates (2 pages) | tout le monde | non (V5) |
|  | #/progress | Profil › Mon analyse | action « pathGo » vers profile/analyse | public/nav.js:44 | #/progress, #/progress/summary (2 pages) | tout le monde | non (V5) |
|  | #/library/generate | Profil › Mon corps et mes préférences | action « pathGo » vers profile/body | public/nav.js:44 | #/library/generate | tout le monde | non (V5) |
|  | #/settings/help | Profil › Mon corps et mes préférences | action « goPath » vers profile/body | public/app.js:133 | #/settings/help | tout le monde | non (V5) |
|  | #/settings/help | Profil › Partage | action « goPath » vers profile/public | public/app.js:133 | #/settings/help | tout le monde | non (V5) |
|  | #/progress | Profil › Records et mesures | action « pathGo » vers profile/perfs | public/nav.js:44 | #/progress, #/progress/summary, #/profile/activities (3 pages) | tout le monde | non (V5) |
|  | #/settings/help | Profil › Records et mesures | action « goPath » vers profile/perfs | public/app.js:133 | #/settings/help | tout le monde | non (V5) |
|  | #/settings/display | Progrès | action « layEditAt » vers progress/summary | public/layout.js:192 | #/settings/display | tout le monde | non (V5) |
|  | #/settings/help | Progrès › Journal | action « goPath » vers progress/journal | public/app.js:133 | #/settings/help | tout le monde | non (V5) |
| acsm2009 | #/settings/help | Progression models in resistance training for healthy adults (position stand) American Col | action « srcOpen » (cible « acsm2009 ») | public/srcui.js:70 | #/settings/help | tout le monde | non (V5) |
| published | #/settings/studio | Publiés | action « studioFilter » (cible « published ») | public/views-studio.js:98 | #/settings/studio, #/settings/look, #/settings/changes, #/settings/aEdit (4 pages) | administrateur | non (V5) |
|  | #/settings/admin | Quitter ce rôle | action « adminOff » | public/views-settings.js:741 | #/settings/admin | administrateur | non (V5) |
|  | #/profile/body | Rarement essoufflé | action « bodySet » | public/views-profile.js:468 | #/profile/body | tout le monde | non (V5) |
| watson2015 | #/settings/help | Recommended amount of sleep for a healthy adult: a joint consensus statement Watson NF et  | action « srcOpen » (cible « watson2015 ») | public/srcui.js:70 | #/settings/help | tout le monde | non (V5) |
|  | #/library/import | Retour | action « backSeances » | public/views-library.js:347 | #/library/import | tout le monde | non (V5) |
|  | #/settings/display | Revenir à la mise en page de base partout | action « layReset » | public/layout.js:219 | #/settings/display | tout le monde | non (V5) |
| rose | #/settings/display | Rose | action « appearColor » (cible « rose ») | public/views-settings.js:233 | #/settings/display | tout le monde | non (V5) |
| corail | #/settings/display | Rouge | action « appearColor » (cible « corail ») | public/views-settings.js:233 | #/settings/display | tout le monde | non (V5) |
| max_pompes | #/profile/bilan | Saisir | action « perfAdd » (cible « max_pompes ») | public/views-profile.js:281 | #/profile/bilan | tout le monde | non (V5) |
| planche_avant_bras | #/profile/bilan | Saisir | action « perfAdd » (cible « planche_avant_bras ») | public/views-profile.js:281 | #/profile/bilan | tout le monde | non (V5) |
| cooper_12 | #/profile/bilan | Saisir | action « perfAdd » (cible « cooper_12 ») | public/views-profile.js:281 | #/profile/bilan | tout le monde | non (V5) |
| souplesse_avant | #/profile/bilan | Saisir | action « perfAdd » (cible « souplesse_avant ») | public/views-profile.js:281 | #/profile/bilan | tout le monde | non (V5) |
| fc_repos | #/profile/bilan | Saisir | action « perfAdd » (cible « fc_repos ») | public/views-profile.js:281 | #/profile/bilan | tout le monde | non (V5) |
|  | #/settings/display | Salle de muscu Noir, rouge, énergique | action « appear » | public/views-settings.js:244 | #/settings/display | tout le monde | non (V5) |
|  | #/library/common | Sans matériel | action « cFilter » | public/views-library.js:751 | #/library/common | tout le monde | non (V5) |
|  | #/library/catalog | Santé | action « catF » | public/views-catalog.js:146 | #/library/catalog | tout le monde | non (V5) |
|  | #/settings/account | Se déconnecter | action « logout » | public/views-settings.js:252 | #/settings/account | tout le monde | non (V5) |
|  | #/settings/display | Séances | action « layEditAt » vers library/home | public/layout.js:192 | #/settings/display | tout le monde | non (V5) |
| seances | #/settings/studio | Séances | action « siteIconSet » (cible « seances ») | public/app-icons.js:263 | #/settings/studio, #/settings/look, #/settings/changes, #/settings/aEdit (4 pages) | administrateur | non (V5) |
|  | #/settings/help | Séances › Carnet de séances | action « goPath » vers library/catalog | public/app.js:133 | #/settings/help | tout le monde | non (V5) |
|  | #/library/moments | Séances › Créer une séance | action « pathGo » vers library/climbplan | public/nav.js:44 | #/library/moments, #/profile/phases, #/profile/equipment (3 pages) | tout le monde | non (V5) |
|  | #/library/stretch | Séances › Mes séances | action « pathGo » vers library/seances | public/nav.js:44 | #/library/stretch | tout le monde | non (V5) |
| seances | #/settings/icons | Séances Par défaut | action « appIconSet » (cible « seances ») | public/app-icons.js:234 | #/settings/icons | administrateur | non (V5) |
| history | #/settings/data | Séances réalisées | action « csvKind » (cible « history ») | public/views-settings.js:329 | #/settings/data | tout le monde | non (V5) |
| seances | #/settings/icons | SéancesPar défaut | action « notificationIconSet » (cible « seances ») | public/app-icons.js:159 | #/settings/icons | administrateur | non (V5) |
|  | #/settings/display | Serré | action « appear » | public/views-settings.js:244 | #/settings/display | tout le monde | non (V5) |
|  | #/profile/body | Seulement à l’effort intense | action « bodySet » | public/views-profile.js:468 | #/profile/body | tout le monde | non (V5) |
|  | #/settings/display | Sombre | action « appear » | public/views-settings.js:244 | #/settings/display | tout le monde | non (V5) |
| gold | #/settings/studio | Sommet doré ✓ Choisie | action « siteIconSet » (cible « gold ») | public/app-icons.js:263 | #/settings/studio, #/settings/look, #/settings/changes, #/settings/aEdit (4 pages) | administrateur | non (V5) |
| gold | #/settings/icons | Sommet doré ✓ Choisie | action « appIconSet » (cible « gold ») | public/app-icons.js:234 | #/settings/icons | administrateur | non (V5) |
| gold | #/settings/icons | Sommet doréChoisir | action « notificationIconSet » (cible « gold ») | public/app-icons.js:159 | #/settings/icons | administrateur | non (V5) |
|  | #/profile/body | Souvent debout / à pied | action « bodySet » | public/views-profile.js:468 | #/profile/body | tout le monde | non (V5) |
|  | #/profile/body | Souvent, même à l’effort léger | action « bodySet » | public/views-profile.js:468 | #/profile/body | tout le monde | non (V5) |
|  | #/library/generate | Stabilité des épaules · à évaluer | action « gPick » | public/views-gen.js:142 | #/library/generate | tout le monde | non (V5) |
|  | #/library/climbplan | Structure finale › | action « cpStep » | public/views-climbplan.js:797 | #/library/climbplan | tout le monde | non (V5) |
|  | #/home/setup | Suivant › | action « setupNext » | public/views-setup.js:163 | #/home/setup | tout le monde | non (V5) |
| app | #/settings/icons | Suivre l’app✓ Choisie | action « notificationIconSet » (cible « app ») | public/app-icons.js:159 | #/settings/icons | administrateur | non (V5) |
| f0 | #/settings/help | Supprimer | action « faqHide » (cible « f0 ») | public/content.js:469 | #/settings/help | administrateur | non (V5) |
| f1 | #/settings/help | Supprimer | action « faqHide » (cible « f1 ») | public/content.js:469 | #/settings/help | administrateur | non (V5) |
| f2 | #/settings/help | Supprimer | action « faqHide » (cible « f2 ») | public/content.js:469 | #/settings/help | administrateur | non (V5) |
| f3 | #/settings/help | Supprimer | action « faqHide » (cible « f3 ») | public/content.js:469 | #/settings/help | administrateur | non (V5) |
| f4 | #/settings/help | Supprimer | action « faqHide » (cible « f4 ») | public/content.js:469 | #/settings/help | administrateur | non (V5) |
| f5 | #/settings/help | Supprimer | action « faqHide » (cible « f5 ») | public/content.js:469 | #/settings/help | administrateur | non (V5) |
| f6 | #/settings/help | Supprimer | action « faqHide » (cible « f6 ») | public/content.js:469 | #/settings/help | administrateur | non (V5) |
| f7 | #/settings/help | Supprimer | action « faqHide » (cible « f7 ») | public/content.js:469 | #/settings/help | administrateur | non (V5) |
| f8 | #/settings/help | Supprimer | action « faqHide » (cible « f8 ») | public/content.js:469 | #/settings/help | administrateur | non (V5) |
| f9 | #/settings/help | Supprimer | action « faqHide » (cible « f9 ») | public/content.js:469 | #/settings/help | administrateur | non (V5) |
| f10 | #/settings/help | Supprimer | action « faqHide » (cible « f10 ») | public/content.js:469 | #/settings/help | administrateur | non (V5) |
| f11 | #/settings/help | Supprimer | action « faqHide » (cible « f11 ») | public/content.js:469 | #/settings/help | administrateur | non (V5) |
| f12 | #/settings/help | Supprimer | action « faqHide » (cible « f12 ») | public/content.js:469 | #/settings/help | administrateur | non (V5) |
| f13 | #/settings/help | Supprimer | action « faqHide » (cible « f13 ») | public/content.js:469 | #/settings/help | administrateur | non (V5) |
| f14 | #/settings/help | Supprimer | action « faqHide » (cible « f14 ») | public/content.js:469 | #/settings/help | administrateur | non (V5) |
| f15 | #/settings/help | Supprimer | action « faqHide » (cible « f15 ») | public/content.js:469 | #/settings/help | administrateur | non (V5) |
| f16 | #/settings/help | Supprimer | action « faqHide » (cible « f16 ») | public/content.js:469 | #/settings/help | administrateur | non (V5) |
| f17 | #/settings/help | Supprimer | action « faqHide » (cible « f17 ») | public/content.js:469 | #/settings/help | administrateur | non (V5) |
| f18 | #/settings/help | Supprimer | action « faqHide » (cible « f18 ») | public/content.js:469 | #/settings/help | administrateur | non (V5) |
| f19 | #/settings/help | Supprimer | action « faqHide » (cible « f19 ») | public/content.js:469 | #/settings/help | administrateur | non (V5) |
| f20 | #/settings/help | Supprimer | action « faqHide » (cible « f20 ») | public/content.js:469 | #/settings/help | administrateur | non (V5) |
| f21 | #/settings/help | Supprimer | action « faqHide » (cible « f21 ») | public/content.js:469 | #/settings/help | administrateur | non (V5) |
| f22 | #/settings/help | Supprimer | action « faqHide » (cible « f22 ») | public/content.js:469 | #/settings/help | administrateur | non (V5) |
| f23 | #/settings/help | Supprimer | action « faqHide » (cible « f23 ») | public/content.js:469 | #/settings/help | administrateur | non (V5) |
| f24 | #/settings/help | Supprimer | action « faqHide » (cible « f24 ») | public/content.js:469 | #/settings/help | administrateur | non (V5) |
| f25 | #/settings/help | Supprimer | action « faqHide » (cible « f25 ») | public/content.js:469 | #/settings/help | administrateur | non (V5) |
| f26 | #/settings/help | Supprimer | action « faqHide » (cible « f26 ») | public/content.js:469 | #/settings/help | administrateur | non (V5) |
| f27 | #/settings/help | Supprimer | action « faqHide » (cible « f27 ») | public/content.js:469 | #/settings/help | administrateur | non (V5) |
| f28 | #/settings/help | Supprimer | action « faqHide » (cible « f28 ») | public/content.js:469 | #/settings/help | administrateur | non (V5) |
| f29 | #/settings/help | Supprimer | action « faqHide » (cible « f29 ») | public/content.js:469 | #/settings/help | administrateur | non (V5) |
| f30 | #/settings/help | Supprimer | action « faqHide » (cible « f30 ») | public/content.js:469 | #/settings/help | administrateur | non (V5) |
| f31 | #/settings/help | Supprimer | action « faqHide » (cible « f31 ») | public/content.js:469 | #/settings/help | administrateur | non (V5) |
| f32 | #/settings/help | Supprimer | action « faqHide » (cible « f32 ») | public/content.js:469 | #/settings/help | administrateur | non (V5) |
| f33 | #/settings/help | Supprimer | action « faqHide » (cible « f33 ») | public/content.js:469 | #/settings/help | administrateur | non (V5) |
| f34 | #/settings/help | Supprimer | action « faqHide » (cible « f34 ») | public/content.js:469 | #/settings/help | administrateur | non (V5) |
| f35 | #/settings/help | Supprimer | action « faqHide » (cible « f35 ») | public/content.js:469 | #/settings/help | administrateur | non (V5) |
| f36 | #/settings/help | Supprimer | action « faqHide » (cible « f36 ») | public/content.js:469 | #/settings/help | administrateur | non (V5) |
| f37 | #/settings/help | Supprimer | action « faqHide » (cible « f37 ») | public/content.js:469 | #/settings/help | administrateur | non (V5) |
| f38 | #/settings/help | Supprimer | action « faqHide » (cible « f38 ») | public/content.js:469 | #/settings/help | administrateur | non (V5) |
| f39 | #/settings/help | Supprimer | action « faqHide » (cible « f39 ») | public/content.js:469 | #/settings/help | administrateur | non (V5) |
| f40 | #/settings/help | Supprimer | action « faqHide » (cible « f40 ») | public/content.js:469 | #/settings/help | administrateur | non (V5) |
| f41 | #/settings/help | Supprimer | action « faqHide » (cible « f41 ») | public/content.js:469 | #/settings/help | administrateur | non (V5) |
| f42 | #/settings/help | Supprimer | action « faqHide » (cible « f42 ») | public/content.js:469 | #/settings/help | administrateur | non (V5) |
| f43 | #/settings/help | Supprimer | action « faqHide » (cible « f43 ») | public/content.js:469 | #/settings/help | administrateur | non (V5) |
| f44 | #/settings/help | Supprimer | action « faqHide » (cible « f44 ») | public/content.js:469 | #/settings/help | administrateur | non (V5) |
| f45 | #/settings/help | Supprimer | action « faqHide » (cible « f45 ») | public/content.js:469 | #/settings/help | administrateur | non (V5) |
| f46 | #/settings/help | Supprimer | action « faqHide » (cible « f46 ») | public/content.js:469 | #/settings/help | administrateur | non (V5) |
| f47 | #/settings/help | Supprimer | action « faqHide » (cible « f47 ») | public/content.js:469 | #/settings/help | administrateur | non (V5) |
| f48 | #/settings/help | Supprimer | action « faqHide » (cible « f48 ») | public/content.js:469 | #/settings/help | administrateur | non (V5) |
| f49 | #/settings/help | Supprimer | action « faqHide » (cible « f49 ») | public/content.js:469 | #/settings/help | administrateur | non (V5) |
| f50 | #/settings/help | Supprimer | action « faqHide » (cible « f50 ») | public/content.js:469 | #/settings/help | administrateur | non (V5) |
| f51 | #/settings/help | Supprimer | action « faqHide » (cible « f51 ») | public/content.js:469 | #/settings/help | administrateur | non (V5) |
|  | #/settings/account | Supprimer mon compte | action « delAccount » | public/views-settings.js:260 | #/settings/account | tout le monde | non (V5) |
|  | #/profile/body | Surtout assis | action « bodySet » | public/views-profile.js:468 | #/profile/body | tout le monde | non (V5) |
| mat | #/library/stretch | Tapis de sol | action « stGear » (cible « mat ») | public/views-stretch.js:57 | #/library/stretch | tout le monde | non (V5) |
|  | #/library/generate | Technique + physique | action « gFmt » | public/views-gen.js:75 | #/library/generate | tout le monde | non (V5) |
| terra | #/settings/studio | Terre | action « siteIconSet » (cible « terra ») | public/app-icons.js:263 | #/settings/studio, #/settings/look, #/settings/changes, #/settings/aEdit (4 pages) | administrateur | non (V5) |
| terra | #/settings/icons | Terre Choisir | action « appIconSet » (cible « terra ») | public/app-icons.js:234 | #/settings/icons | administrateur | non (V5) |
| terra | #/settings/icons | TerreChoisir | action « notificationIconSet » (cible « terra ») | public/app-icons.js:159 | #/settings/icons | administrateur | non (V5) |
|  | #/settings/lab | Tester une réponse | action « asAITest » | public/views-assistant.js:97 | #/settings/lab, #/settings/assistant, #/settings/aAI (3 pages) | administrateur | non (V5) |
| lesuer1997 | #/settings/help | The accuracy of prediction equations for estimating 1-RM performance in the bench press, s | action « srcOpen » (cible « lesuer1997 ») | public/srcui.js:70 | #/settings/help | tout le monde | non (V5) |
| vispute2011 | #/settings/help | The effect of abdominal exercise on abdominal fat Vispute SS, Smith JD, LeCheminant JD, Hu | action « srcOpen » (cible « vispute2011 ») | public/srcui.js:70 | #/settings/help | tout le monde | non (V5) |
| lauersen2014 | #/settings/help | The effectiveness of exercise interventions to prevent sports injuries: a systematic revie | action « srcOpen » (cible « lauersen2014 ») | public/srcui.js:70 | #/settings/help | tout le monde | non (V5) |
| lopez2012 | #/settings/help | The effects of two maximum grip strength training methods using the same effort duration a | action « srcOpen » (cible « lopez2012 ») | public/srcui.js:70 | #/settings/help | tout le monde | non (V5) |
| gabbett2016 | #/settings/help | The training—injury prevention paradox: should athletes be training smarter and harder? Ga | action « srcOpen » (cible « gabbett2016 ») | public/srcui.js:70 | #/settings/help | tout le monde | non (V5) |
|  | #/library/catalog | Tous | action « catF » | public/views-catalog.js:146 | #/library/catalog | tout le monde | non (V5) |
| all | #/settings/studio | Tous | action « studioFilter » (cible « all ») | public/views-studio.js:98 | #/settings/studio, #/settings/look, #/settings/changes, #/settings/aEdit (4 pages) | administrateur | non (V5) |
| all | #/settings/members | Tous | action « bugFilter » (cible « all ») | public/views-settings.js:743 | #/settings/members, #/settings/bugs, #/settings/aInbox (3 pages) | administrateur | non (V5) |
|  | #/library/common | Tous niveaux | action « cFilter » | public/views-library.js:751 | #/library/common | tout le monde | non (V5) |
|  | #/library/catalog | Tous niveaux | action « catF » | public/views-catalog.js:146 | #/library/catalog | tout le monde | non (V5) |
|  | #/library/catalog | Tous objectifs | action « catF » | public/views-catalog.js:146 | #/library/catalog | tout le monde | non (V5) |
| all | #/progress/history | Tout | action « jFilter » (cible « all ») | public/views-progress.js:165 | #/progress/history, #/progress/timeline, #/progress/journal (3 pages) | tout le monde | non (V5) |
|  | #/library/catalog | Tout effacer | action « catClear » | public/views-catalog.js:114 | #/library/catalog | tout le monde | non (V5) |
|  | #/home | Tout l’accueil : conseils, progression, commandes | action « homeDetails » | public/views-home.js:72 | #/home, #/home/dash (2 pages) | tout le monde | non (V5) |
|  | #/profile/climbing | Tout le journal › | action « jOpenClimb » | public/views-climb.js:81 | #/profile/climbing | tout le monde | non (V5) |
| form | #/home/setup | Tout sur une page | action « setupMode » (cible « form ») | public/views-setup.js:123 | #/home/setup | tout le monde | non (V5) |
|  | #/library/catalog | Toutes | action « catF » | public/views-catalog.js:146 | #/library/catalog | tout le monde | non (V5) |
|  | #/library/catalog | Toutes durées | action « catF » | public/views-catalog.js:146 | #/library/catalog | tout le monde | non (V5) |
| done | #/settings/members | Traitées | action « propF » (cible « done ») | public/views-settings.js:630 | #/settings/members, #/settings/bugs, #/settings/aInbox (3 pages) | administrateur | non (V5) |
| done | #/settings/members | Traités | action « bugFilter » (cible « done ») | public/views-settings.js:743 | #/settings/members, #/settings/bugs, #/settings/aInbox (3 pages) | administrateur | non (V5) |
|  | #/profile/body | Travail physique | action « bodySet » | public/views-profile.js:468 | #/profile/body | tout le monde | non (V5) |
|  | #/settings/display | Très grand | action « a11ySize » | public/views-settings.js:193 | #/settings/display | tout le monde | non (V5) |
|  | #/settings/integrations | Vérifier la connexion | action « stravaStatus » | public/views-integrations.js:100 | #/settings/integrations | tout le monde | non (V5) |
| foret | #/settings/display | Vert | action « appearColor » (cible « foret ») | public/views-settings.js:233 | #/settings/display | tout le monde | non (V5) |
| encre | #/settings/display | Violet | action « appearColor » (cible « encre ») | public/views-settings.js:233 | #/settings/display | tout le monde | non (V5) |
|  | #/home | Visite guidée de cette page : ce qu’il y a et à quoi ça sert | action « pageTour » | public/pagetour.js:114 | presque toutes les pages (78 pages) | tout le monde | non (V5) |
| route | #/settings/studio | Voie | action « siteIconSet » (cible « route ») | public/app-icons.js:263 | #/settings/studio, #/settings/look, #/settings/changes, #/settings/aEdit (4 pages) | administrateur | non (V5) |
| route | #/settings/icons | Voie Choisir | action « appIconSet » (cible « route ») | public/app-icons.js:234 | #/settings/icons | administrateur | non (V5) |
| route | #/settings/icons | VoieChoisir | action « notificationIconSet » (cible « route ») | public/app-icons.js:159 | #/settings/icons | administrateur | non (V5) |
|  | #/library/catalog | Voir les 132 séances | action « catFToggle » | public/views-catalog.js:112 | #/library/catalog | tout le monde | non (V5) |
|  | #/library/best | Voir les 2 sources | action « srcList » | public/srcui.js:69 | #/library/best | tout le monde | non (V5) |
| bilan | #/progress/records | Voir mon bilan physique › | action « profSub » (cible « bilan ») | public/views-profile.js:108 | #/progress/records, #/profile/perfs (2 pages) | tout le monde | non (V5) |
| seiler2010 | #/settings/help | What is best practice for training intensity and duration distribution in endurance athlet | action « srcOpen » (cible « seiler2010 ») | public/srcui.js:70 | #/settings/help | tout le monde | non (V5) |
| who2020 | #/settings/help | World Health Organization 2020 guidelines on physical activity and sedentary behaviour Bul | action « srcOpen » (cible « who2020 ») | public/srcui.js:70 | #/settings/help | tout le monde | non (V5) |

## Boutons sans action nommée (résumés de rubriques et autres)

| ID | Chemin actuel | Nom affiché | Ce qu'il fait | Source | Autres endroits qui y mènent / où il apparaît | Qui le voit | Capture |
|---|---|---|---|---|---|---|---|
|  | #/progress/history | ＋ Ajouter au journal | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/progress/history, #/progress/timeline, #/progress/journal (3 pages) | tout le monde | non (V5) |
|  | #/profile/understand | ≈ Estimé 0 | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/profile/understand | tout le monde | non (V5) |
|  | #/profile/mine | ⏱️ Mes durées | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/profile/mine | tout le monde | non (V5) |
|  | #/profile/mine | ✨ Mes envies de séance | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/profile/mine | tout le monde | non (V5) |
|  | #/profile/understand | ❔ Ce qui manque 2 | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/profile/understand | tout le monde | non (V5) |
|  | #/profile/map | 🏆 Progression récente 0 | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/profile/map | tout le monde | non (V5) |
|  | #/profile/understand | 💡 Comment l’app décide | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/profile/understand | tout le monde | non (V5) |
|  | #/profile/mine | 💪 Zones musclées | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/profile/mine | tout le monde | non (V5) |
|  | #/profile/understand | 📏 Mesuré 0 | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/profile/understand | tout le monde | non (V5) |
|  | #/profile/map | 🔁 Habitudes 0 | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/profile/map | tout le monde | non (V5) |
|  | #/library/search | 🔎 | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/library/search | tout le monde | non (V5) |
|  | #/profile/understand | 🗣️ Déclaré 0 | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/profile/understand | tout le monde | non (V5) |
|  | #/profile/activities | 🧗 Escalade : cotations et styles | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/profile/activities | tout le monde | non (V5) |
|  | #/profile/understand | 🧮 Calculé 2 | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/profile/understand | tout le monde | non (V5) |
|  | #/profile/map | 🧰 Matériel 1 | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/profile/map | tout le monde | non (V5) |
|  | #/profile/mine | 🧰 Mon matériel | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/profile/mine | tout le monde | non (V5) |
|  | #/profile/mine | 🩹 Zones à ménager | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/profile/mine | tout le monde | non (V5) |
|  | #/profile/mine | 🪂 Raisons de chute | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/profile/mine | tout le monde | non (V5) |
|  | #/profile/mine | 🪞 Ce que j’aimerais changer | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/profile/mine | tout le monde | non (V5) |
|  | #/settings/help | À quoi sert « Facile / Bien / Dur / Échec » pendant le repos ? | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/help | tout le monde | non (V5) |
|  | #/settings/help | À quoi sert le check-in du matin ? | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/help | tout le monde | non (V5) |
|  | #/settings/admin | Activer | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/admin | tout le monde | non (V5) |
|  | #/profile/public | Activités partagées | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/profile/public | tout le monde | non (V5) |
|  | #/settings/help | Ajouter mes propres phases (élastiques, no foot, spray wall…) ? | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/help | tout le monde | non (V5) |
|  | #/settings/integrations | Applications d’escalade et de sport | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/integrations | tout le monde | non (V5) |
|  | #/settings/help | C’est quoi une saison ? | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/help | tout le monde | non (V5) |
|  | #/settings/help | Ça marche sans internet ? | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/help | tout le monde | non (V5) |
|  | #/settings/help | Calculer ma charge max, les disques ou mes allures de course ? | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/help | tout le monde | non (V5) |
|  | #/profile/public | Capacités partagées | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/profile/public | tout le monde | non (V5) |
|  | #/settings/updates | Ce qui a changé | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/updates | tout le monde | non (V5) |
|  | #/settings/icons | Changer l’icône sur mon téléphone | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/icons | administrateur | non (V5) |
|  | #/profile/bilan | Comment faire le test ? | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/profile/bilan | tout le monde | non (V5) |
|  | #/settings/help | Comment faire ma première séance ? | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/help | tout le monde | non (V5) |
|  | #/settings/help | Comment faire une séance à plusieurs ? | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/help | tout le monde | non (V5) |
|  | #/settings/help | Comment installer l’application ? | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/help | tout le monde | non (V5) |
|  | #/settings/help | Comment l’app choisit mes exercices ? | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/help | tout le monde | non (V5) |
|  | #/settings/help | Comment l’app fait-elle progresser les charges ? | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/help | tout le monde | non (V5) |
|  | #/settings/help | Comment préparer une compétition, une course ou une sortie à une date précise ? | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/help | tout le monde | non (V5) |
|  | #/settings/help | Comparer mes mesures ou mes photos dans le temps ? | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/help | tout le monde | non (V5) |
|  | #/settings/display | Couleurs et ambiance · ambiance, couleur principale, décor de saison | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/display | tout le monde | non (V5) |
|  | #/settings/maintMode | Démarrer la maintenance | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/maintMode, #/settings/users, #/settings/aPeople (3 pages) | administrateur | non (V5) |
|  | #/settings/help | Des conseils pour mon spray wall ? | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/help | tout le monde | non (V5) |
|  | #/settings/help | Écrire une lettre à moi-même ? | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/help | tout le monde | non (V5) |
|  | #/settings/help | Encourager un ami ? | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/help | tout le monde | non (V5) |
|  | #/profile/body | Enregistrer | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/profile/body, #/settings/lab, #/settings/assistant, #/settings/aAI (4 pages) | tout le monde | non (V5) |
|  | #/profile/public | Enregistrer mes choix de partage | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/profile/public | tout le monde | non (V5) |
|  | #/settings/maintMode | Enregistrer pour les nouveaux comptes | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/maintMode, #/settings/users, #/settings/aPeople (3 pages) | administrateur | non (V5) |
|  | #/settings/bug | Envoyer | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/bug, #/settings/lab, #/settings/assistant, #/settings/aAI (4 pages) | tout le monde | non (V5) |
|  | #/settings/display | Espacement, animations et langue · boutons serrés ou aérés, mouvements, français ou anglai | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/display | tout le monde | non (V5) |
|  | #/settings/help | Essayer l’app avant de créer un compte ? | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/help | tout le monde | non (V5) |
|  | #/settings/help | Faire une séance à la salle de sport avec mes machines ? | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/help | tout le monde | non (V5) |
|  | #/settings/icons | Icône de l’application · Sommet doré | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/icons | administrateur | non (V5) |
|  | #/settings/icons | Icône des notifications · Sommet doré | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/icons | administrateur | non (V5) |
|  | #/settings/help | Il manque un choix dans une liste (zone, matériel, envie, durée…), comment l’ajouter ? | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/help | tout le monde | non (V5) |
|  | #/settings/help | Imprimer un bilan ou l’enregistrer en PDF ? | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/help | tout le monde | non (V5) |
|  | #/settings/help | J’ai mal quelque part : que faire dans l’app ? | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/help | tout le monde | non (V5) |
|  | #/settings/help | Je fais du street workout, c’est prévu ? | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/help | tout le monde | non (V5) |
|  | #/settings/help | Je n’ai pas le temps de créer une séance, que faire ? | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/help | tout le monde | non (V5) |
|  | #/settings/help | Je ne comprends pas une page, comment savoir à quoi elle sert ? | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/help | tout le monde | non (V5) |
|  | #/settings/help | Je ne connais pas mon niveau, c’est grave ? | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/help | tout le monde | non (V5) |
|  | #/settings/help | Je pars en vacances ou je suis blessé : que faire ? | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/help | tout le monde | non (V5) |
|  | #/settings/help | Je refais souvent le même chrono : je dois tout régler à chaque fois ? | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/help | tout le monde | non (V5) |
|  | #/settings/help | Je vais dans deux salles (voie puis bloc), comment faire une seule séance ? | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/help | tout le monde | non (V5) |
|  | #/settings/help | Je veux travailler un muscle précis (pecs, dos, fessiers…) ou une compétence (mobilité, ex | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/help | tout le monde | non (V5) |
|  | #/settings/help | Je veux une forme en V, des abdos visibles ou plus de muscle : que fait l’app ? | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/help | tout le monde | non (V5) |
|  | #/settings/help | L’app croit que j’ai fait une séance alors que non, comment corriger ? | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/help | tout le monde | non (V5) |
|  | #/settings/help | L’app peut-elle organiser ma semaine ? | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/help | tout le monde | non (V5) |
|  | #/settings/help | L’app s’est fermée en pleine séance : j’ai tout perdu ? | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/help | tout le monde | non (V5) |
|  | #/settings/help | Le dynamomètre Bluetooth marche-t-il partout ? | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/help | tout le monde | non (V5) |
|  | #/settings/icons | Mes créations | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/icons | administrateur | non (V5) |
|  | #/settings/help | Mes données sont-elles privées ? | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/help | tout le monde | non (V5) |
|  | #/settings/help | Mes objectifs ont tous la même importance, je dois quand même les classer ? | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/help | tout le monde | non (V5) |
|  | #/settings/help | Mettre autant d’objectifs que je veux dans « Créer une séance » ? | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/help | tout le monde | non (V5) |
|  | #/settings/help | Ne jamais perdre mes données ? | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/help | tout le monde | non (V5) |
|  | #/settings/help | Noter où je tombe sur un projet ? | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/help | tout le monde | non (V5) |
|  | #/profile/public | Objectifs partagés | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/profile/public | tout le monde | non (V5) |
|  | #/settings/session | Options avancées | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/session | tout le monde | non (V5) |
|  | #/settings/display | Organiser mes écrans · ordre et contenu de l’accueil, de Progrès, Séances et Profil | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/display | tout le monde | non (V5) |
|  | #/settings/help | Où sont les outils d’escalade (styles, envies, compétition, pan, météo) ? | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/help | tout le monde | non (V5) |
|  | #/settings/help | Où sont mes séances enregistrées ? | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/help | tout le monde | non (V5) |
|  | #/settings/bug | Page d’origine : settings/news ▾ | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/bug | tout le monde | non (V5) |
|  | #/settings/help | Partager l’app avec quelqu’un ? | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/help | tout le monde | non (V5) |
|  | #/settings/help | Pendant une séance, j’ai mal ou je n’ai plus le temps : que faire ? | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/help | tout le monde | non (V5) |
|  | #/profile/public | Performances partagées | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/profile/public | tout le monde | non (V5) |
|  | #/settings/audit | Préparer l’envoi à tous | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/audit, #/settings/health, #/settings/maint, #/settings/code, #/settings/push, #/settings/aTech (6 pages) | administrateur | non (V5) |
|  | #/settings/help | Que sait l’app de moi, et comment ? | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/help | tout le monde | non (V5) |
|  | #/settings/studio | Rechercher | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/studio, #/settings/look, #/settings/changes, #/settings/aEdit (4 pages) | administrateur | non (V5) |
|  | #/settings/help | Refaire exactement une séance passée ? | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/help | tout le monde | non (V5) |
|  | #/settings/help | Retrouver mes séances préférées du carnet ? | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/help | tout le monde | non (V5) |
|  | #/settings/help | Texte plus grand, contraste, lecture facile ? | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/help | tout le monde | non (V5) |
|  | #/settings/help | Trouver une séance qui travaille une chose précise ? | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/help | tout le monde | non (V5) |
|  | #/settings/help | Un problème ? | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/help | tout le monde | non (V5) |
|  | #/settings/help | Une séance avec plusieurs sports, ou très longue ? | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/help | tout le monde | non (V5) |
|  | #/library/catalog | Voir les 1 autres séances | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/library/catalog | tout le monde | non (V5) |
|  | #/library/catalog | Voir les 12 autres séances | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/library/catalog | tout le monde | non (V5) |
|  | #/settings/help | Voir les 29 sources | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/help | tout le monde | non (V5) |
|  | #/library/catalog | Voir les 3 autres séances | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/library/catalog | tout le monde | non (V5) |
|  | #/library/catalog | Voir les 4 autres séances | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/library/catalog | tout le monde | non (V5) |
|  | #/library/catalog | Voir les 6 autres séances | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/library/catalog | tout le monde | non (V5) |
|  | #/library/catalog | Voir les 7 autres séances | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/library/catalog | tout le monde | non (V5) |
|  | #/library/catalog | Voir les 9 autres séances | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/library/catalog | tout le monde | non (V5) |
|  | #/settings/help | Voir mes séances dans Google Agenda ou sur iPhone ? | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/help | tout le monde | non (V5) |
|  | #/settings/help | Voter pour une idée d’amélioration ? | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/help | tout le monde | non (V5) |

## Liens

| ID | Chemin actuel | Nom affiché | Ce qu'il fait | Source | Autres endroits qui y mènent / où il apparaît | Qui le voit | Capture |
|---|---|---|---|---|---|---|---|
|  | #/settings/icons | Ouvrir la page d’installation avec ce choix | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/icons | administrateur | non (V5) |
|  | #/settings/integrations | Site officiel | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/integrations | tout le monde | non (V5) |
|  | #/settings/integrations | Site officiel | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/integrations | tout le monde | non (V5) |
|  | #/settings/integrations | Site officiel | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/integrations | tout le monde | non (V5) |
|  | #/settings/integrations | Site officiel | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/integrations | tout le monde | non (V5) |
|  | #/settings/integrations | Site officiel | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/integrations | tout le monde | non (V5) |
|  | #/settings/integrations | Site officiel | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/integrations | tout le monde | non (V5) |
|  | #/settings/integrations | Site officiel | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/integrations | tout le monde | non (V5) |
|  | #/settings/integrations | Site officiel | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/integrations | tout le monde | non (V5) |
|  | #/settings/integrations | Site officiel | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/integrations | tout le monde | non (V5) |
|  | #/settings/integrations | Site officiel | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/integrations | tout le monde | non (V5) |
|  | #/settings/integrations | Site officiel | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/integrations | tout le monde | non (V5) |
|  | #/settings/integrations | Site officiel | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/integrations | tout le monde | non (V5) |
|  | #/settings/integrations | Site officiel | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/integrations | tout le monde | non (V5) |
|  | #/settings/integrations | Site officiel | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/integrations | tout le monde | non (V5) |
|  | #/settings/integrations | Site officiel | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/integrations | tout le monde | non (V5) |
|  | #/settings/integrations | Site officiel | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/integrations | tout le monde | non (V5) |
|  | #/settings/integrations | Site officiel | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/integrations | tout le monde | non (V5) |
|  | #/settings/integrations | Site officiel | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/integrations | tout le monde | non (V5) |
|  | #/settings/integrations | Site officiel | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/integrations | tout le monde | non (V5) |
|  | #/settings/integrations | Site officiel | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/integrations | tout le monde | non (V5) |
|  | #/settings/integrations | Site officiel | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/integrations | tout le monde | non (V5) |
|  | #/settings/integrations | Site officiel | aucune action nommée (résumé ou lien) | (gestionnaire non trouvé par le script) | #/settings/integrations | tout le monde | non (V5) |

## Champs et réglages

| ID | Chemin actuel | Nom affiché | Ce qu'il fait | Source | Autres endroits qui y mènent / où il apparaît | Qui le voit | Capture |
|---|---|---|---|---|---|---|---|
| S-1227 | #/home/setup | ＋ Un autre sport | champ text | public/views-home.js |  | tout le monde | non (V5) |
| S-1228 | #/library/climbplan | min | champ number | public/views-library.js |  | tout le monde | non (V5) |
| S-1229 | #/library/climbplan | Lieu Aucun lieu décrit 🧍 Sans matériel ＋ Ajouter un lieu… | champ select-one | public/views-library.js |  | tout le monde | non (V5) |
| S-1230 | #/library/climbplan | 🎯 Mes objectifs Tu les choisis et les classes. Sinon : ceux de ton pr | champ checkbox | public/views-library.js |  | tout le monde | non (V5) |
| S-1231 | #/library/climbplan | 🧱 Les phases Lesquelles, dans quel ordre, à quel endroit. Sinon : l’a | champ checkbox | public/views-library.js |  | tout le monde | non (V5) |
| S-1232 | #/library/climbplan | ⏱ La durée des phases Sinon : réparties selon tes objectifs et ton tem | champ checkbox | public/views-library.js |  | tout le monde | non (V5) |
| S-1233 | #/library/climbplan | 💪 Les exercices Tu choisis parmi des propositions expliquées. Sinon : | champ checkbox | public/views-library.js |  | tout le monde | non (V5) |
| S-1234 | #/library/climbplan | ✨ Les améliorations L’app relit la séance et propose des changements,  | champ checkbox | public/views-library.js |  | tout le monde | non (V5) |
| S-1235 | #/library/common | Activité | champ select-one | public/views-library.js |  | tout le monde | non (V5) |
| S-1236 | #/library/generate | Lieu Aucun décrit | champ select-one | public/views-library.js |  | tout le monde | non (V5) |
| S-1237 | #/library/import | Texte de la séance | champ textarea « impText » | public/views-library.js |  | tout le monde | non (V5) |
| S-1238 | #/library/seances | Chercher dans mes séances | champ search « sfQ » | public/views-library.js |  | tout le monde | non (V5) |
| S-1239 | #/library/search | Rechercher | champ search « q » | public/views-library.js |  | tout le monde | non (V5) |
| S-1240 | #/library/search | Recherche intelligente (capacités, figures, muscles, matériel, styles) | champ checkbox | public/views-library.js |  | tout le monde | non (V5) |
| S-1241 | #/library/stretch | 1. Pour quelle séance ? Aucune : je choisis les zones | champ select-one | public/views-library.js |  | tout le monde | non (V5) |
| S-1242 | #/library/stretch | 3. Où vas-tu t’étirer ? Ailleurs (sans matériel) | champ select-one | public/views-library.js |  | tout le monde | non (V5) |
| S-1243 | #/library/stretch | Je peux m’allonger au sol | champ checkbox | public/views-library.js |  | tout le monde | non (V5) |
| S-1244 | #/profile/activities | Afficher aussi la natation et les sports libres (masqués dans cette ve | champ checkbox | public/views-profile.js |  | tout le monde | non (V5) |
| S-1245 | #/profile/body | Âge ans | champ number | public/views-profile.js |  | tout le monde | non (V5) |
| S-1246 | #/profile/body | Taille cm | champ number | public/views-profile.js |  | tout le monde | non (V5) |
| S-1247 | #/profile/body | Poids kg | champ number | public/views-profile.js |  | tout le monde | non (V5) |
| S-1248 | #/profile/body | Ajouter une zone musclée | champ text | public/views-profile.js |  | tout le monde | non (V5) |
| S-1249 | #/profile/body | Écrire ce que j’aimerais changer | champ text | public/views-profile.js |  | tout le monde | non (V5) |
| S-1250 | #/profile/body | ✋ Doigts | champ checkbox « fingers » | public/views-profile.js |  | tout le monde | non (V5) |
| S-1251 | #/profile/body | 🦾 Épaules | champ checkbox « shoulders » | public/views-profile.js |  | tout le monde | non (V5) |
| S-1252 | #/profile/body | 💪 Coudes | champ checkbox « elbows » | public/views-profile.js |  | tout le monde | non (V5) |
| S-1253 | #/profile/body | 🤚 Poignets | champ checkbox « wrists » | public/views-profile.js |  | tout le monde | non (V5) |
| S-1254 | #/profile/body | 🔙 Dos, lombaires | champ checkbox « back » | public/views-profile.js |  | tout le monde | non (V5) |
| S-1255 | #/profile/body | 🦵 Genoux | champ checkbox « knees » | public/views-profile.js |  | tout le monde | non (V5) |
| S-1256 | #/profile/body | 🦶 Chevilles | champ checkbox « ankles » | public/views-profile.js |  | tout le monde | non (V5) |
| S-1257 | #/profile/body | Ajouter une zone à ménager | champ text | public/views-profile.js |  | tout le monde | non (V5) |
| S-1258 | #/profile/body | Années de pratique de l’escalade (facultatif) | champ number « years » | public/views-profile.js |  | tout le monde | non (V5) |
| S-1259 | #/profile/mine | Ajouter une zone à ménager | champ text | public/views-profile.js |  | tout le monde | non (V5) |
| S-1260 | #/profile/mine | Ajouter du matériel | champ text | public/views-profile.js |  | tout le monde | non (V5) |
| S-1261 | #/profile/mine | Écrire mon envie de séance | champ text | public/views-profile.js |  | tout le monde | non (V5) |
| S-1262 | #/profile/mine | Ajouter une durée, en minutes | champ text | public/views-profile.js |  | tout le monde | non (V5) |
| S-1263 | #/profile/mine | Écrire ce que j’aimerais changer | champ text | public/views-profile.js |  | tout le monde | non (V5) |
| S-1264 | #/profile/mine | Ajouter une zone musclée | champ text | public/views-profile.js |  | tout le monde | non (V5) |
| S-1265 | #/profile/mine | Ajouter une raison de chute | champ text | public/views-profile.js |  | tout le monde | non (V5) |
| S-1266 | #/profile/public | Visibilité Privé (personne) Abonnés acceptés Public | champ select-one « visibility » | public/views-profile.js |  | tout le monde | non (V5) |
| S-1267 | #/profile/public | Présentation | champ textarea « bio » | public/views-profile.js |  | tout le monde | non (V5) |
| S-1268 | #/profile/public | Statistiques (séances, régularité) | champ checkbox « shareStats » | public/views-profile.js |  | tout le monde | non (V5) |
| S-1269 | #/profile/public | Records des séances | champ checkbox « shareRecords » | public/views-profile.js |  | tout le monde | non (V5) |
| S-1270 | #/profile/public | Dernières séances réalisées | champ checkbox « shareSessions » | public/views-profile.js |  | tout le monde | non (V5) |
| S-1271 | #/profile/public | Chercher un pseudo | champ search « socSearch » | public/views-profile.js |  | tout le monde | non (V5) |
| S-1272 | #/progress/history | Ajouter une note au journal | champ textarea « text » | public/views-progress.js |  | tout le monde | non (V5) |
| S-1273 | #/progress/journal | Ajouter une note au journal | champ textarea « text » | public/views-progress.js |  | tout le monde | non (V5) |
| S-1274 | #/progress/timeline | Ajouter une note au journal | champ textarea « text » | public/views-progress.js |  | tout le monde | non (V5) |
| S-1275 | #/settings | 🔍 | champ search « setFind » | public/views-settings.js |  | tout le monde | non (V5) |
| S-1276 | #/settings/aAI | Modèle Gemini 3.8 Flash · recommandé · à relier Gemini Flash · toujour | champ select-one « model » | public/views-settings.js |  | administrateur | non (V5) |
| S-1277 | #/settings/aAI | Réserve quotidienne du site (neurones) | champ number « budget » | public/views-settings.js |  | administrateur | non (V5) |
| S-1278 | #/settings/aAI | Ton Direct Pédagogique | champ select-one « answerStyle » | public/views-settings.js |  | administrateur | non (V5) |
| S-1279 | #/settings/aAI | Longueur Courte Standard Détaillée | champ select-one « detail » | public/views-settings.js |  | administrateur | non (V5) |
| S-1280 | #/settings/aAI | Réflexion de Gemini Rapide Approfondie | champ select-one « reasoning » | public/views-settings.js |  | administrateur | non (V5) |
| S-1281 | #/settings/aAI | Créativité Discrète Faible Modérée | champ select-one « creativity » | public/views-settings.js |  | administrateur | non (V5) |
| S-1282 | #/settings/aAI | Ta demande | champ textarea « t » | public/views-settings.js |  | administrateur | non (V5) |
| S-1283 | #/settings/aAI | Décris-le | champ textarea « labText » | public/views-settings.js |  | administrateur | non (V5) |
| S-1284 | #/settings/admin | Mot de passe administrateur | champ password « password » | public/views-settings.js |  | tout le monde | non (V5) |
| S-1285 | #/settings/admin | Rechercher dans l’administration | champ search « adminSearch » | public/views-settings.js |  | administrateur | non (V5) |
| S-1286 | #/settings/aEdit | Rechercher une modification | champ text « query » | public/views-settings.js |  | administrateur | non (V5) |
| S-1287 | #/settings/aEdit | 💪 Exercices (0) | champ checkbox | public/views-settings.js |  | administrateur | non (V5) |
| S-1288 | #/settings/aEdit | 🗂 Séances prêtes (0) | champ checkbox | public/views-settings.js |  | administrateur | non (V5) |
| S-1289 | #/settings/aEdit | 🧭 Intentions et formats (0) | champ checkbox | public/views-settings.js |  | administrateur | non (V5) |
| S-1290 | #/settings/aEdit | ✏️ Textes, aide et annonces (0) | champ checkbox | public/views-settings.js |  | administrateur | non (V5) |
| S-1291 | #/settings/aEdit | 🎨 Apparence (0) | champ checkbox | public/views-settings.js |  | administrateur | non (V5) |
| S-1292 | #/settings/aEdit | 🚫 Fonctions coupées (0) | champ checkbox | public/views-settings.js |  | administrateur | non (V5) |
| S-1293 | #/settings/aInbox | Rechercher un signalement | champ search « bugQ » | public/views-settings.js |  | administrateur | non (V5) |
| S-1294 | #/settings/aPeople | Chercher un compte | champ search « userQ » | public/views-settings.js |  | administrateur | non (V5) |
| S-1295 | #/settings/aPeople | Message montré aux membres | champ textarea « message » | public/views-settings.js |  | administrateur | non (V5) |
| S-1296 | #/settings/aPeople | Niveau d’aide Complet Léger Aucun | champ select-one « helpLevel » | public/views-settings.js |  | administrateur | non (V5) |
| S-1297 | #/settings/aPeople | Unités kg et km lb et miles | champ select-one « units » | public/views-settings.js |  | administrateur | non (V5) |
| S-1298 | #/settings/aPeople | Course Allure Vitesse | champ select-one « pace » | public/views-settings.js |  | administrateur | non (V5) |
| S-1299 | #/settings/aPeople | Durée proposée d’une séance (min) | champ number « defaultMinutes » | public/views-settings.js |  | administrateur | non (V5) |
| S-1300 | #/settings/aPeople | Décor de saison sur l’accueil | champ checkbox « season » | public/views-settings.js |  | administrateur | non (V5) |
| S-1301 | #/settings/aPeople | Écran toujours allumé pendant la séance | champ checkbox « keepAwake » | public/views-settings.js |  | administrateur | non (V5) |
| S-1302 | #/settings/assistant | Modèle Gemini 3.8 Flash · recommandé · à relier Gemini Flash · toujour | champ select-one « model » | public/views-settings.js |  | administrateur | non (V5) |
| S-1303 | #/settings/assistant | Réserve quotidienne du site (neurones) | champ number « budget » | public/views-settings.js |  | administrateur | non (V5) |
| S-1304 | #/settings/assistant | Ton Direct Pédagogique | champ select-one « answerStyle » | public/views-settings.js |  | administrateur | non (V5) |
| S-1305 | #/settings/assistant | Longueur Courte Standard Détaillée | champ select-one « detail » | public/views-settings.js |  | administrateur | non (V5) |
| S-1306 | #/settings/assistant | Réflexion de Gemini Rapide Approfondie | champ select-one « reasoning » | public/views-settings.js |  | administrateur | non (V5) |
| S-1307 | #/settings/assistant | Créativité Discrète Faible Modérée | champ select-one « creativity » | public/views-settings.js |  | administrateur | non (V5) |
| S-1308 | #/settings/assistant | Ta demande | champ textarea « t » | public/views-settings.js |  | administrateur | non (V5) |
| S-1309 | #/settings/assistant | Décris-le | champ textarea « labText » | public/views-settings.js |  | administrateur | non (V5) |
| S-1310 | #/settings/aTech | Titre | champ text « title » | public/views-settings.js |  | administrateur | non (V5) |
| S-1311 | #/settings/aTech | Message | champ textarea « body » | public/views-settings.js |  | administrateur | non (V5) |
| S-1312 | #/settings/aTech | Afficher aussi un bandeau en haut du site pendant 7 jours | champ checkbox « banner » | public/views-settings.js |  | administrateur | non (V5) |
| S-1313 | #/settings/audit | Titre | champ text « title » | public/views-settings.js |  | administrateur | non (V5) |
| S-1314 | #/settings/audit | Message | champ textarea « body » | public/views-settings.js |  | administrateur | non (V5) |
| S-1315 | #/settings/audit | Afficher aussi un bandeau en haut du site pendant 7 jours | champ checkbox « banner » | public/views-settings.js |  | administrateur | non (V5) |
| S-1316 | #/settings/bug | Titre court (facultatif) | champ text « title » | public/views-settings.js |  | tout le monde | non (V5) |
| S-1317 | #/settings/bug | Description détaillée | champ textarea « description » | public/views-settings.js |  | tout le monde | non (V5) |
| S-1318 | #/settings/bug | Joindre les informations techniques de l’appareil (navigateur, version | champ checkbox « device » | public/views-settings.js |  | tout le monde | non (V5) |
| S-1319 | #/settings/bug | Joindre l’état de la page (pages visitées juste avant, taille d’écran, | champ checkbox « state » | public/views-settings.js |  | tout le monde | non (V5) |
| S-1320 | #/settings/bugs | Rechercher un signalement | champ search « bugQ » | public/views-settings.js |  | administrateur | non (V5) |
| S-1321 | #/settings/changes | Rechercher une modification | champ text « query » | public/views-settings.js |  | administrateur | non (V5) |
| S-1322 | #/settings/changes | 💪 Exercices (0) | champ checkbox | public/views-settings.js |  | administrateur | non (V5) |
| S-1323 | #/settings/changes | 🗂 Séances prêtes (0) | champ checkbox | public/views-settings.js |  | administrateur | non (V5) |
| S-1324 | #/settings/changes | 🧭 Intentions et formats (0) | champ checkbox | public/views-settings.js |  | administrateur | non (V5) |
| S-1325 | #/settings/changes | ✏️ Textes, aide et annonces (0) | champ checkbox | public/views-settings.js |  | administrateur | non (V5) |
| S-1326 | #/settings/changes | 🎨 Apparence (0) | champ checkbox | public/views-settings.js |  | administrateur | non (V5) |
| S-1327 | #/settings/changes | 🚫 Fonctions coupées (0) | champ checkbox | public/views-settings.js |  | administrateur | non (V5) |
| S-1328 | #/settings/code | Titre | champ text « title » | public/views-settings.js |  | administrateur | non (V5) |
| S-1329 | #/settings/code | Message | champ textarea « body » | public/views-settings.js |  | administrateur | non (V5) |
| S-1330 | #/settings/code | Afficher aussi un bandeau en haut du site pendant 7 jours | champ checkbox « banner » | public/views-settings.js |  | administrateur | non (V5) |
| S-1331 | #/settings/data | 🗓️ Me rappeler chaque semaine de faire une sauvegarde (une carte sur  | champ checkbox | public/views-settings.js |  | tout le monde | non (V5) |
| S-1332 | #/settings/display | 🍂 Décor de saison sur l’accueil (neige, fleurs, feuilles…) | champ checkbox « season » | public/views-settings.js |  | tout le monde | non (V5) |
| S-1333 | #/settings/display | Niveau d’aide Complet Léger Aucun | champ select-one « helpLevel » | public/views-settings.js |  | tout le monde | non (V5) |
| S-1334 | #/settings/display | Unités Kilos et kilomètres (kg, km) Livres et miles (lb, mi) | champ select-one « units » | public/views-settings.js |  | tout le monde | non (V5) |
| S-1335 | #/settings/display | Course : allure ou vitesse Allure (min/km ou min/mi) Vitesse (km/h ou  | champ select-one « pace » | public/views-settings.js |  | tout le monde | non (V5) |
| S-1336 | #/settings/display | Langue Français English (bêta : traduction partielle) | champ select-one « lang » | public/views-settings.js |  | tout le monde | non (V5) |
| S-1337 | #/settings/display | Afficher aussi le bouton ✏️ « Organiser » en haut des pages | champ checkbox « showLayEdit » | public/views-settings.js |  | tout le monde | non (V5) |
| S-1338 | #/settings/health | Titre | champ text « title » | public/views-settings.js |  | administrateur | non (V5) |
| S-1339 | #/settings/health | Message | champ textarea « body » | public/views-settings.js |  | administrateur | non (V5) |
| S-1340 | #/settings/health | Afficher aussi un bandeau en haut du site pendant 7 jours | champ checkbox « banner » | public/views-settings.js |  | administrateur | non (V5) |
| S-1341 | #/settings/lab | Modèle Gemini 3.8 Flash · recommandé · à relier Gemini Flash · toujour | champ select-one « model » | public/views-settings.js |  | administrateur | non (V5) |
| S-1342 | #/settings/lab | Réserve quotidienne du site (neurones) | champ number « budget » | public/views-settings.js |  | administrateur | non (V5) |
| S-1343 | #/settings/lab | Ton Direct Pédagogique | champ select-one « answerStyle » | public/views-settings.js |  | administrateur | non (V5) |
| S-1344 | #/settings/lab | Longueur Courte Standard Détaillée | champ select-one « detail » | public/views-settings.js |  | administrateur | non (V5) |
| S-1345 | #/settings/lab | Réflexion de Gemini Rapide Approfondie | champ select-one « reasoning » | public/views-settings.js |  | administrateur | non (V5) |
| S-1346 | #/settings/lab | Créativité Discrète Faible Modérée | champ select-one « creativity » | public/views-settings.js |  | administrateur | non (V5) |
| S-1347 | #/settings/lab | Ta demande | champ textarea « t » | public/views-settings.js |  | administrateur | non (V5) |
| S-1348 | #/settings/lab | Décris-le | champ textarea « labText » | public/views-settings.js |  | administrateur | non (V5) |
| S-1349 | #/settings/look | Rechercher une modification | champ text « query » | public/views-settings.js |  | administrateur | non (V5) |
| S-1350 | #/settings/look | 💪 Exercices (0) | champ checkbox | public/views-settings.js |  | administrateur | non (V5) |
| S-1351 | #/settings/look | 🗂 Séances prêtes (0) | champ checkbox | public/views-settings.js |  | administrateur | non (V5) |
| S-1352 | #/settings/look | 🧭 Intentions et formats (0) | champ checkbox | public/views-settings.js |  | administrateur | non (V5) |
| S-1353 | #/settings/look | ✏️ Textes, aide et annonces (0) | champ checkbox | public/views-settings.js |  | administrateur | non (V5) |
| S-1354 | #/settings/look | 🎨 Apparence (0) | champ checkbox | public/views-settings.js |  | administrateur | non (V5) |
| S-1355 | #/settings/look | 🚫 Fonctions coupées (0) | champ checkbox | public/views-settings.js |  | administrateur | non (V5) |
| S-1356 | #/settings/main | 🔍 | champ search « setFind » | public/views-settings.js |  | tout le monde | non (V5) |
| S-1357 | #/settings/maint | Titre | champ text « title » | public/views-settings.js |  | administrateur | non (V5) |
| S-1358 | #/settings/maint | Message | champ textarea « body » | public/views-settings.js |  | administrateur | non (V5) |
| S-1359 | #/settings/maint | Afficher aussi un bandeau en haut du site pendant 7 jours | champ checkbox « banner » | public/views-settings.js |  | administrateur | non (V5) |
| S-1360 | #/settings/maintMode | Chercher un compte | champ search « userQ » | public/views-settings.js |  | administrateur | non (V5) |
| S-1361 | #/settings/maintMode | Message montré aux membres | champ textarea « message » | public/views-settings.js |  | administrateur | non (V5) |
| S-1362 | #/settings/maintMode | Niveau d’aide Complet Léger Aucun | champ select-one « helpLevel » | public/views-settings.js |  | administrateur | non (V5) |
| S-1363 | #/settings/maintMode | Unités kg et km lb et miles | champ select-one « units » | public/views-settings.js |  | administrateur | non (V5) |
| S-1364 | #/settings/maintMode | Course Allure Vitesse | champ select-one « pace » | public/views-settings.js |  | administrateur | non (V5) |
| S-1365 | #/settings/maintMode | Durée proposée d’une séance (min) | champ number « defaultMinutes » | public/views-settings.js |  | administrateur | non (V5) |
| S-1366 | #/settings/maintMode | Décor de saison sur l’accueil | champ checkbox « season » | public/views-settings.js |  | administrateur | non (V5) |
| S-1367 | #/settings/maintMode | Écran toujours allumé pendant la séance | champ checkbox « keepAwake » | public/views-settings.js |  | administrateur | non (V5) |
| S-1368 | #/settings/members | Rechercher un signalement | champ search « bugQ » | public/views-settings.js |  | administrateur | non (V5) |
| S-1369 | #/settings/notifs | Son des notifications dans l’app | champ select-one « notifSound » | public/views-settings.js |  | tout le monde | non (V5) |
| S-1370 | #/settings/push | Titre | champ text « title » | public/views-settings.js |  | administrateur | non (V5) |
| S-1371 | #/settings/push | Message | champ textarea « body » | public/views-settings.js |  | administrateur | non (V5) |
| S-1372 | #/settings/push | Afficher aussi un bandeau en haut du site pendant 7 jours | champ checkbox « banner » | public/views-settings.js |  | administrateur | non (V5) |
| S-1373 | #/settings/session | 🗣️ Coach vocal : il annonce les séries, le repos et le décompte | champ checkbox « voice » | public/views-settings.js |  | tout le monde | non (V5) |
| S-1374 | #/settings/session | 🔔 Bips pour les chronos | champ checkbox « sound » | public/views-settings.js |  | tout le monde | non (V5) |
| S-1375 | #/settings/session | 📳 Vibration à la fin du repos | champ checkbox « vibration » | public/views-settings.js |  | tout le monde | non (V5) |
| S-1376 | #/settings/session | 💡 Garder l’écran allumé | champ checkbox « keepAwake » | public/views-settings.js |  | tout le monde | non (V5) |
| S-1377 | #/settings/session | 🔥 Ajouter un échauffement de 5 min à mes séances | champ checkbox « autoWarm » | public/views-settings.js |  | tout le monde | non (V5) |
| S-1378 | #/settings/session | 🔠 Grand affichage (touche l’écran pour valider) | champ checkbox « bigMode » | public/views-settings.js |  | tout le monde | non (V5) |
| S-1379 | #/settings/session | Son des bips Bip Cloche Bois Doux | champ select-one « soundStyle » | public/views-settings.js |  | tout le monde | non (V5) |
| S-1380 | #/settings/session | Volume | champ range « volume » | public/views-settings.js |  | tout le monde | non (V5) |
| S-1381 | #/settings/session | Repos par défaut secondes | champ number « defaultRest » | public/views-settings.js |  | tout le monde | non (V5) |
| S-1382 | #/settings/session | Durée de séance habituelle min | champ number « defaultMinutes » | public/views-settings.js |  | tout le monde | non (V5) |
| S-1383 | #/settings/session | Mode mains libres (commandes vocales) | champ checkbox « handsFree » | public/views-settings.js |  | tout le monde | non (V5) |
| S-1384 | #/settings/session | Proposer d’utiliser mes valeurs réalisées comme nouvelle base | champ checkbox « autoBase » | public/views-settings.js |  | tout le monde | non (V5) |
| S-1385 | #/settings/studio | Rechercher une modification | champ text « query » | public/views-settings.js |  | administrateur | non (V5) |
| S-1386 | #/settings/studio | 💪 Exercices (0) | champ checkbox | public/views-settings.js |  | administrateur | non (V5) |
| S-1387 | #/settings/studio | 🗂 Séances prêtes (0) | champ checkbox | public/views-settings.js |  | administrateur | non (V5) |
| S-1388 | #/settings/studio | 🧭 Intentions et formats (0) | champ checkbox | public/views-settings.js |  | administrateur | non (V5) |
| S-1389 | #/settings/studio | ✏️ Textes, aide et annonces (0) | champ checkbox | public/views-settings.js |  | administrateur | non (V5) |
| S-1390 | #/settings/studio | 🎨 Apparence (0) | champ checkbox | public/views-settings.js |  | administrateur | non (V5) |
| S-1391 | #/settings/studio | 🚫 Fonctions coupées (0) | champ checkbox | public/views-settings.js |  | administrateur | non (V5) |
| S-1392 | #/settings/users | Chercher un compte | champ search « userQ » | public/views-settings.js |  | administrateur | non (V5) |
| S-1393 | #/settings/users | Message montré aux membres | champ textarea « message » | public/views-settings.js |  | administrateur | non (V5) |
| S-1394 | #/settings/users | Niveau d’aide Complet Léger Aucun | champ select-one « helpLevel » | public/views-settings.js |  | administrateur | non (V5) |
| S-1395 | #/settings/users | Unités kg et km lb et miles | champ select-one « units » | public/views-settings.js |  | administrateur | non (V5) |
| S-1396 | #/settings/users | Course Allure Vitesse | champ select-one « pace » | public/views-settings.js |  | administrateur | non (V5) |
| S-1397 | #/settings/users | Durée proposée d’une séance (min) | champ number « defaultMinutes » | public/views-settings.js |  | administrateur | non (V5) |
| S-1398 | #/settings/users | Décor de saison sur l’accueil | champ checkbox « season » | public/views-settings.js |  | administrateur | non (V5) |
| S-1399 | #/settings/users | Écran toujours allumé pendant la séance | champ checkbox « keepAwake » | public/views-settings.js |  | administrateur | non (V5) |

## Routes de l’API

| ID | Chemin actuel | Nom affiché | Ce qu'il fait | Source | Autres endroits qui y mènent / où il apparaît | Qui le voit | Capture |
|---|---|---|---|---|---|---|---|
| S-1400 | ? /api/version | /api/version | route exacte (principal) | worker.js:414 |  | sans connexion | non (V5) |
| S-1401 | GET /api/changes | /api/changes | route exacte (principal) | worker.js:425 |  | sans connexion | non (V5) |
| S-1402 | GET /api/move | /api/move | route exacte (principal) | worker.js:426 |  | sans connexion | non (V5) |
| S-1403 | ? /api/health | /api/health | route exacte (principal) | worker.js:427 |  | sans connexion | non (V5) |
| S-1404 | GET /api/maintenance/status | /api/maintenance/status | route exacte (principal) | worker.js:442 |  | sans connexion | non (V5) |
| S-1405 | POST /api/maintenance/notify | /api/maintenance/notify | route exacte (principal) | worker.js:446 |  | sans connexion | non (V5) |
| S-1406 | POST /api/maintenance/unlock | /api/maintenance/unlock | route exacte (principal) | worker.js:453 |  | sans connexion | non (V5) |
| S-1407 | GET /api/global | /api/global | route exacte (principal) | worker.js:464 |  | sans connexion | non (V5) |
| S-1408 | GET /api/sources/passages | /api/sources/passages | route exacte (principal) | worker.js:467 |  | sans connexion | non (V5) |
| S-1409 | POST /api/auth/register | /api/auth/register | route exacte (principal) | worker.js:483 |  | sans connexion | non (V5) |
| S-1410 | POST /api/auth/login | /api/auth/login | route exacte (principal) | worker.js:487 |  | sans connexion | non (V5) |
| S-1411 | POST /api/auth/logout | /api/auth/logout | route exacte (principal) | worker.js:488 |  | compte connecté | non (V5) |
| S-1412 | POST /api/handoff | /api/handoff | route exacte (principal) | worker.js:489 |  | sans connexion | non (V5) |
| S-1413 | POST /api/handoff/peek | /api/handoff/peek | route exacte (principal) | worker.js:490 |  | sans connexion | non (V5) |
| S-1414 | POST /api/handoff/claim | /api/handoff/claim | route exacte (principal) | worker.js:491 |  | sans connexion | non (V5) |
| S-1415 | GET /api/push/key | /api/push/key | route exacte (principal) | worker.js:492 |  | sans connexion | non (V5) |
| S-1416 | GET /api/push/message | /api/push/message | route exacte (principal) | worker.js:493 |  | sans connexion | non (V5) |
| S-1417 | GET /api/public/… | /api/public/… | route préfixe (principal) | worker.js:499 |  | sans connexion | non (V5) |
| S-1418 | GET /api/auth/me | /api/auth/me | route exacte (principal) | worker.js:548 |  | compte connecté | non (V5) |
| S-1419 | POST /api/auth/password | /api/auth/password | route exacte (principal) | worker.js:549 |  | compte connecté | non (V5) |
| S-1420 | POST /api/auth/delete | /api/auth/delete | route exacte (principal) | worker.js:550 |  | compte connecté | non (V5) |
| S-1421 | POST /api/integrations/strava | /api/integrations/strava | route exacte (principal) | worker.js:552 |  | compte connecté | non (V5) |
| S-1422 | POST /api/integrations/strava/… | /api/integrations/strava/… | route préfixe (principal) | worker.js:552 |  | compte connecté | non (V5) |
| S-1423 | ? /api/app-icons/<id>/(icon192\|icon512\|apple180\|maskable512\|badge96) | /api/app-icons/<id>/(icon192\|icon512\|apple180\|maskable512\|badge96) | route motif (principal) | worker.js:566 |  | compte connecté | non (V5) |
| S-1424 | ? /api/app-icons/<id>/complete | /api/app-icons/<id>/complete | route motif (principal) | worker.js:570 |  | compte connecté | non (V5) |
| S-1425 | ? /api/app-icons/uploads/<id> | /api/app-icons/uploads/<id> | route motif (principal) | worker.js:574 |  | compte connecté | non (V5) |
| S-1426 | ? /api/app-icons/<id> | /api/app-icons/<id> | route motif (principal) | worker.js:577 |  | compte connecté | non (V5) |
| S-1427 | GET /api/sync | /api/sync | route exacte (principal) | worker.js:581 |  | compte connecté | non (V5) |
| S-1428 | POST /api/sync | /api/sync | route exacte (principal) | worker.js:582 |  | compte connecté | non (V5) |
| S-1429 | GET /api/settings | /api/settings | route exacte (principal) | worker.js:583 |  | compte connecté | non (V5) |
| S-1430 | POST /api/settings | /api/settings | route exacte (principal) | worker.js:584 |  | compte connecté | non (V5) |
| S-1431 | GET /api/items | /api/items | route exacte (principal) | worker.js:585 |  | compte connecté | non (V5) |
| S-1432 | POST /api/items | /api/items | route exacte (principal) | worker.js:586 |  | compte connecté | non (V5) |
| S-1433 | GET /api/calendar | /api/calendar | route exacte (principal) | worker.js:588 |  | compte connecté | non (V5) |
| S-1434 | POST /api/calendar | /api/calendar | route exacte (principal) | worker.js:589 |  | compte connecté | non (V5) |
| S-1435 | DELETE /api/calendar/<id> | /api/calendar/<id> | route motif (principal) | worker.js:590 |  | compte connecté | non (V5) |
| S-1436 | GET /api/weather | /api/weather | route exacte (principal) | worker.js:592 |  | compte connecté | non (V5) |
| S-1437 | GET /api/ical | /api/ical | route exacte (principal) | worker.js:593 |  | compte connecté | non (V5) |
| S-1438 | POST /api/ical | /api/ical | route exacte (principal) | worker.js:594 |  | compte connecté | non (V5) |
| S-1439 | DELETE /api/ical | /api/ical | route exacte (principal) | worker.js:595 |  | compte connecté | non (V5) |
| S-1440 | GET /api/history | /api/history | route exacte (principal) | worker.js:597 |  | compte connecté | non (V5) |
| S-1441 | POST /api/history | /api/history | route exacte (principal) | worker.js:598 |  | compte connecté | non (V5) |
| S-1442 | DELETE /api/history/<id> | /api/history/<id> | route motif (principal) | worker.js:599 |  | compte connecté | non (V5) |
| S-1443 | GET /api/exercises | /api/exercises | route exacte (principal) | worker.js:601 |  | compte connecté | non (V5) |
| S-1444 | POST /api/exercises/common | /api/exercises/common | route exacte (principal) | worker.js:602 |  | compte connecté | non (V5) |
| S-1445 | PUT/DELETE /api/exercises/common/<id> | /api/exercises/common/<id> | route motif (principal) | worker.js:603 |  | compte connecté | non (V5) |
| S-1446 | POST /api/exercises/personal | /api/exercises/personal | route exacte (principal) | worker.js:607 |  | compte connecté | non (V5) |
| S-1447 | PUT/DELETE /api/exercises/personal/<id> | /api/exercises/personal/<id> | route motif (principal) | worker.js:608 |  | compte connecté | non (V5) |
| S-1448 | POST /api/shared | /api/shared | route exacte (principal) | worker.js:614 |  | compte connecté | non (V5) |
| S-1449 | POST /api/proposals | /api/proposals | route exacte (principal) | worker.js:614 |  | compte connecté | non (V5) |
| S-1450 | POST /api/ai/… | /api/ai/… | route préfixe (principal) | worker.js:614 |  | compte connecté | non (V5) |
| S-1451 | ? /api/ai/… | /api/ai/… | route préfixe (principal) | worker.js:617 |  | compte connecté | non (V5) |
| S-1452 | GET /api/shared | /api/shared | route exacte (principal) | worker.js:621 |  | compte connecté | non (V5) |
| S-1453 | GET/PUT /api/shared/<id> | /api/shared/<id> | route motif (principal) | worker.js:623 |  | compte connecté | non (V5) |
| S-1454 | POST /api/bugs | /api/bugs | route exacte (principal) | worker.js:630 |  | compte connecté | non (V5) |
| S-1455 | GET /api/ai/status | /api/ai/status | route exacte (principal) | worker.js:631 |  | compte connecté | non (V5) |
| S-1456 | POST /api/ai/agenda | /api/ai/agenda | route exacte (principal) | worker.js:635 |  | compte connecté | non (V5) |
| S-1457 | POST /api/ai/draft | /api/ai/draft | route exacte (principal) | worker.js:643 |  | compte connecté | non (V5) |
| S-1458 | POST /api/ai/chat | /api/ai/chat | route exacte (principal) | worker.js:644 |  | compte connecté | non (V5) |
| S-1459 | POST /api/ai/session-edit | /api/ai/session-edit | route exacte (principal) | worker.js:645 |  | compte connecté | non (V5) |
| S-1460 | POST /api/ai/goal | /api/ai/goal | route exacte (principal) | worker.js:662 |  | compte connecté | non (V5) |
| S-1461 | POST /api/push/subscribe | /api/push/subscribe | route exacte (principal) | worker.js:674 |  | compte connecté | non (V5) |
| S-1462 | POST /api/ai/intent | /api/ai/intent | route exacte (principal) | worker.js:675 |  | compte connecté | non (V5) |
| S-1463 | GET /api/community/intents | /api/community/intents | route exacte (principal) | worker.js:684 |  | compte connecté | non (V5) |
| S-1464 | POST /api/group | /api/group | route exacte (principal) | worker.js:686 |  | compte connecté | non (V5) |
| S-1465 | POST /api/group/<id>(/join)? | /api/group/<id>(/join)? | route motif (principal) | worker.js:687 |  | compte connecté | non (V5) |
| S-1466 | POST /api/duo | /api/duo | route exacte (principal) | worker.js:688 |  | compte connecté | non (V5) |
| S-1467 | POST/GET /api/duo/<id>(/join)? | /api/duo/<id>(/join)? | route motif (principal) | worker.js:689 |  | compte connecté | non (V5) |
| S-1468 | GET /api/proposals/mine | /api/proposals/mine | route exacte (principal) | worker.js:691 |  | compte connecté | non (V5) |
| S-1469 | DELETE /api/push/subscribe | /api/push/subscribe | route exacte (principal) | worker.js:692 |  | compte connecté | non (V5) |
| S-1470 | GET /api/push/status | /api/push/status | route exacte (principal) | worker.js:694 |  | compte connecté | non (V5) |
| S-1471 | POST /api/push/test | /api/push/test | route exacte (principal) | worker.js:699 |  | compte connecté | non (V5) |
| S-1472 | GET /api/bugs/mine | /api/bugs/mine | route exacte (principal) | worker.js:705 |  | compte connecté | non (V5) |
| S-1473 | POST /api/admin/activate | /api/admin/activate | route exacte (principal) | worker.js:708 |  | administrateur | non (V5) |
| S-1474 | POST /api/admin/deactivate | /api/admin/deactivate | route exacte (principal) | worker.js:709 |  | administrateur | non (V5) |
| S-1475 | ? /api/admin/… | /api/admin/… | route préfixe (principal) | worker.js:710 |  | administrateur | non (V5) |
| S-1476 | GET /api/admin/search | /api/admin/search | route exacte (principal) | worker.js:714 |  | administrateur | non (V5) |
| S-1477 | GET /api/admin/ai | /api/admin/ai | route exacte (principal) | worker.js:718 |  | administrateur | non (V5) |
| S-1478 | POST /api/admin/ai | /api/admin/ai | route exacte (principal) | worker.js:719 |  | administrateur | non (V5) |
| S-1479 | POST /api/admin/ai/test | /api/admin/ai/test | route exacte (principal) | worker.js:724 |  | administrateur | non (V5) |
| S-1480 | POST /api/admin/push-broadcast | /api/admin/push-broadcast | route exacte (principal) | worker.js:734 |  | administrateur | non (V5) |
| S-1481 | POST /api/admin/users/<id>/roles | /api/admin/users/<id>/roles | route motif (principal) | worker.js:741 |  | administrateur | non (V5) |
| S-1482 | ? /api/admin/maintenance-mode | /api/admin/maintenance-mode | route exacte (principal) | worker.js:750 |  | administrateur | non (V5) |
| S-1483 | GET /api/admin/health | /api/admin/health | route exacte (principal) | worker.js:771 |  | administrateur | non (V5) |
| S-1484 | POST /api/admin/maintenance | /api/admin/maintenance | route exacte (principal) | worker.js:775 |  | administrateur | non (V5) |
| S-1485 | GET /api/admin/code | /api/admin/code | route exacte (principal) | worker.js:789 |  | administrateur | non (V5) |
| S-1486 | POST /api/admin/code | /api/admin/code | route exacte (principal) | worker.js:793 |  | administrateur | non (V5) |
| S-1487 | GET /api/admin/code/<id>(\.patch)? | /api/admin/code/<id>(\.patch)? | route motif (principal) | worker.js:809 |  | administrateur | non (V5) |
| S-1488 | POST /api/admin/code/<id>/review | /api/admin/code/<id>/review | route motif (principal) | worker.js:815 |  | administrateur | non (V5) |
| S-1489 | POST /api/admin/code/<id>/pr | /api/admin/code/<id>/pr | route motif (principal) | worker.js:831 |  | administrateur | non (V5) |
| S-1490 | POST /api/admin/assistant/code | /api/admin/assistant/code | route exacte (principal) | worker.js:846 |  | administrateur | non (V5) |
| S-1491 | GET /api/admin/bugs | /api/admin/bugs | route exacte (principal) | worker.js:860 |  | administrateur | non (V5) |
| S-1492 | GET /api/admin/push-status | /api/admin/push-status | route exacte (principal) | worker.js:861 |  | administrateur | non (V5) |
| S-1493 | GET /api/admin/users | /api/admin/users | route exacte (principal) | worker.js:867 |  | administrateur | non (V5) |
| S-1494 | POST /api/admin/users/<id>/role | /api/admin/users/<id>/role | route motif (principal) | worker.js:868 |  | administrateur | non (V5) |
| S-1495 | POST /api/admin/users/<id>/(access\|password\|rename) | /api/admin/users/<id>/(access\|password\|rename) | route motif (principal) | worker.js:877 |  | administrateur | non (V5) |
| S-1496 | GET /api/admin/proposals | /api/admin/proposals | route exacte (principal) | worker.js:878 |  | administrateur | non (V5) |
| S-1497 | GET /api/admin/attachments/… | /api/admin/attachments/… | route préfixe (principal) | worker.js:884 |  | administrateur | non (V5) |
| S-1498 | POST /api/admin/proposals/<id> | /api/admin/proposals/<id> | route motif (principal) | worker.js:888 |  | administrateur | non (V5) |
| S-1499 | ? /api/admin/audit | /api/admin/audit | route exacte (principal) | worker.js:889 |  | administrateur | non (V5) |
| S-1500 | ? /api/admin/lab | /api/admin/lab | route exacte (principal) | worker.js:889 |  | administrateur | non (V5) |
| S-1501 | ? /api/admin/assistant | /api/admin/assistant | route exacte (principal) | worker.js:889 |  | administrateur | non (V5) |
| S-1502 | ? /api/admin/studio… | /api/admin/studio… | route préfixe (principal) | worker.js:889 |  | administrateur | non (V5) |
| S-1503 | ? /api/admin/versions/… | /api/admin/versions/… | route préfixe (principal) | worker.js:889 |  | administrateur | non (V5) |
| S-1504 | PUT /api/admin/global/(\w{1,20})/<id> | /api/admin/global/(\w{1,20})/<id> | route motif (principal) | worker.js:890 |  | administrateur | non (V5) |
| S-1505 | POST /api/admin/intents | /api/admin/intents | route exacte (principal) | worker.js:900 |  | administrateur | non (V5) |
| S-1506 | DELETE /api/admin/intents/<id> | /api/admin/intents/<id> | route motif (principal) | worker.js:901 |  | administrateur | non (V5) |
| S-1507 | POST /api/admin/bugs/<id> | /api/admin/bugs/<id> | route motif (principal) | worker.js:902 |  | administrateur | non (V5) |
| S-1508 | GET /api/admin/stats | /api/admin/stats | route exacte (principal) | worker.js:903 |  | administrateur | non (V5) |
| S-1509 | POST /api/admin/ideas | /api/admin/ideas | route exacte (principal) | worker.js:904 |  | administrateur | non (V5) |
| S-1510 | DELETE /api/admin/ideas/<id> | /api/admin/ideas/<id> | route motif (principal) | worker.js:905 |  | administrateur | non (V5) |
| S-1511 | GET /api/ideas | /api/ideas | route exacte (principal) | worker.js:913 |  | compte connecté | non (V5) |
| S-1512 | POST /api/ideas/<id>/vote | /api/ideas/<id>/vote | route motif (principal) | worker.js:914 |  | compte connecté | non (V5) |
| S-1513 | ? /api/social/… | /api/social/… | route préfixe (principal) | worker.js:915 |  | compte connecté | non (V5) |
| S-1514 | GET /api/admin/studio | /api/admin/studio | route exacte (studio) | worker.js:1700 |  | administrateur | non (V5) |
| S-1515 | POST /api/admin/studio | /api/admin/studio | route exacte (studio) | worker.js:1707 |  | administrateur | non (V5) |
| S-1516 | GET /api/admin/audit | /api/admin/audit | route exacte (studio) | worker.js:1716 |  | administrateur | non (V5) |
| S-1517 | GET /api/admin/versions/(\w{1,20})/<id> | /api/admin/versions/(\w{1,20})/<id> | route motif (studio) | worker.js:1720 |  | administrateur | non (V5) |
| S-1518 | ? /api/admin/versions/(\w{1,20})/<id>/(diff\|restore) | /api/admin/versions/(\w{1,20})/<id>/(diff\|restore) | route motif (studio) | worker.js:1724 |  | administrateur | non (V5) |
| S-1519 | POST /api/admin/studio/ai | /api/admin/studio/ai | route exacte (studio) | worker.js:1741 |  | administrateur | non (V5) |
| S-1520 | POST /api/admin/assistant | /api/admin/assistant | route exacte (studio) | worker.js:1760 |  | administrateur | non (V5) |
| S-1521 | POST /api/admin/lab | /api/admin/lab | route exacte (studio) | worker.js:1817 |  | administrateur | non (V5) |
| S-1522 | GET /api/social/me | /api/social/me | route exacte (social) | worker.js:2063 |  | compte connecté | non (V5) |
| S-1523 | POST /api/social/profile | /api/social/profile | route exacte (social) | worker.js:2070 |  | compte connecté | non (V5) |
| S-1524 | GET /api/social/search | /api/social/search | route exacte (social) | worker.js:2079 |  | compte connecté | non (V5) |
| S-1525 | POST /api/social/follow | /api/social/follow | route exacte (social) | worker.js:2088 |  | compte connecté | non (V5) |
| S-1526 | POST /api/social/respond | /api/social/respond | route exacte (social) | worker.js:2100 |  | compte connecté | non (V5) |
| S-1527 | POST /api/social/unfollow | /api/social/unfollow | route exacte (social) | worker.js:2107 |  | compte connecté | non (V5) |
| S-1528 | POST /api/social/remove-follower | /api/social/remove-follower | route exacte (social) | worker.js:2107 |  | compte connecté | non (V5) |
| S-1529 | ? /api/social/unfollow | /api/social/unfollow | route exacte (social) | worker.js:2111 |  | compte connecté | non (V5) |
| S-1530 | POST /api/social/cheer | /api/social/cheer | route exacte (social) | worker.js:2114 |  | compte connecté | non (V5) |
| S-1531 | GET /api/social/cheers | /api/social/cheers | route exacte (social) | worker.js:2123 |  | compte connecté | non (V5) |
| S-1532 | GET /api/social/feed | /api/social/feed | route exacte (social) | worker.js:2130 |  | compte connecté | non (V5) |
| S-1533 | GET /api/social/user/<id> | /api/social/user/<id> | route motif (social) | worker.js:2136 |  | compte connecté | non (V5) |
| S-1534 | ? /api/public/u/<id> | /api/public/u/<id> | route motif (public) | worker.js:2234 |  | sans connexion | non (V5) |
| S-1535 | ? /api/public/s/<id> | /api/public/s/<id> | route motif (public) | worker.js:2239 |  | sans connexion | non (V5) |
| S-1536 | GET /api/integrations/strava/status | /api/integrations/strava/status | route exacte (strava) | server/strava.js:220 |  | compte connecté | non (V5) |
| S-1537 | POST /api/integrations/strava/start | /api/integrations/strava/start | route exacte (strava) | server/strava.js:221 |  | compte connecté | non (V5) |
| S-1538 | GET /api/integrations/strava/callback | /api/integrations/strava/callback | route exacte (strava) | server/strava.js:222 |  | compte connecté | non (V5) |
| S-1539 | POST /api/integrations/strava/preview | /api/integrations/strava/preview | route exacte (strava) | server/strava.js:223 |  | compte connecté | non (V5) |
| S-1540 | POST /api/integrations/strava/import | /api/integrations/strava/import | route exacte (strava) | server/strava.js:224 |  | compte connecté | non (V5) |
| S-1541 | POST /api/integrations/strava/refresh | /api/integrations/strava/refresh | route exacte (strava) | server/strava.js:225 |  | compte connecté | non (V5) |

## Actions non vues à l’écran (état ou données requis)

| ID | Chemin actuel | Nom affiché | Ce qu'il fait | Source | Autres endroits qui y mènent / où il apparaît | Qui le voit | Capture |
|---|---|---|---|---|---|---|---|
| S-1542 | (nécessite des données ou un état particulier) | ACT.a11yOpen | utilisée dans les modèles : Aa Texte plus grand, contraste, lecture facile… | public/views-settings.js:194 | public/app.js:167 | à voir | non (V5) |
| S-1543 | (nécessite des données ou un état particulier) | ACT.actArchive | utilisée dans les modèles : Archiver | public/views-profile.js:203 | public/views-profile.js:201 | à voir | non (V5) |
| S-1544 | (nécessite des données ou un état particulier) | ACT.actEdit | utilisée dans les modèles : ✎ | public/views-profile.js:201 | public/views-profile.js:174 | à voir | non (V5) |
| S-1545 | (nécessite des données ou un état particulier) | ACT.actNew | utilisée dans les modèles : ＋ Activité | public/views-profile.js:200 | public/views-profile.js:173 | à voir | non (V5) |
| S-1546 | (nécessite des données ou un état particulier) | ACT.actNewAndBack | aucun modèle trouvé par le script (appelée autrement ?) | public/views-library.js:346 |  | à voir | non (V5) |
| S-1547 | (nécessite des données ou un état particulier) | ACT.adBack | utilisée dans les modèles : ‹ Changer les réglages | public/views-adapt.js:47 | public/views-adapt.js:58 | à voir | non (V5) |
| S-1548 | (nécessite des données ou un état particulier) | ACT.adPlay | utilisée dans les modèles : ▶ Lancer cette version | public/views-adapt.js:60 | public/views-adapt.js:57 | à voir | non (V5) |
| S-1549 | (nécessite des données ou un état particulier) | ACT.adPreview | utilisée dans les modèles : Voir la version adaptée | public/views-adapt.js:46 | public/views-adapt.js:34 | à voir | non (V5) |
| S-1550 | (nécessite des données ou un état particulier) | ACT.adSave | utilisée dans les modèles : 💾 Garder comme nouvelle séance | public/views-adapt.js:61 | public/views-adapt.js:57 | à voir | non (V5) |
| S-1551 | (nécessite des données ou un état particulier) | ACT.adSeg | aucun modèle trouvé par le script (appelée autrement ?) | public/views-adapt.js:40 |  | à voir | non (V5) |
| S-1552 | (nécessite des données ou un état particulier) | ACT.adSet | utilisée dans les modèles : (texte construit par le code) | public/views-adapt.js:36 | public/views-adapt.js:26 | à voir | non (V5) |
| S-1553 | (nécessite des données ou un état particulier) | ACT.adTog | utilisée dans les modèles : (texte construit par le code) / (texte construit par le code) | public/views-adapt.js:39 | public/views-adapt.js:27, public/views-adapt.js:28 | à voir | non (V5) |
| S-1554 | (nécessite des données ou un état particulier) | ACT.adaptOpen | utilisée dans les modèles : 🔁 Adapter | public/views-adapt.js:18 | public/views-adapt.js:16 | à voir | non (V5) |
| S-1555 | (nécessite des données ou un état particulier) | ACT.addToSeance | utilisée dans les modèles : ＋ Ajouter / ＋ Ajouter | public/views-library.js:695 | public/views-library.js:694, public/views-library.js:703 | à voir | non (V5) |
| S-1556 | (nécessite des données ou un état particulier) | ACT.adminAdvanced | aucun modèle trouvé par le script (appelée autrement ?) | public/views-settings.js:539 |  | à voir | non (V5) |
| S-1557 | (nécessite des données ou un état particulier) | ACT.adminIdeaDel | utilisée dans les modèles : ✕ | public/views-community.js:58 | public/views-community.js:49 | à voir | non (V5) |
| S-1558 | (nécessite des données ou un état particulier) | ACT.adminSearchGo | utilisée dans les modèles : (texte construit par le code) | public/admin-search.js:62 | public/admin-search.js:17 | à voir | non (V5) |
| S-1559 | (nécessite des données ou un état particulier) | ACT.agendaCancel | utilisée dans les modèles : Annuler cette occurrence | public/views-agenda.js:156 | public/views-agenda.js:131 | à voir | non (V5) |
| S-1560 | (nécessite des données ou un état particulier) | ACT.agendaDelete | utilisée dans les modèles : (texte construit par le code) | public/views-agenda.js:149 | public/views-agenda.js:131 | à voir | non (V5) |
| S-1561 | (nécessite des données ou un état particulier) | ACT.agendaEdit | utilisée dans les modèles : Modifier / déplacer / Voir / modifier | public/views-agenda.js:126 | public/views-agenda.js:39, public/views-home.js:174, public/views-home.js:187 | à voir | non (V5) |
| S-1562 | (nécessite des données ou un état particulier) | ACT.agendaGenerate | utilisée dans les modèles : Préparer une séance | public/views-agenda.js:60 | public/views-agenda.js:38 | à voir | non (V5) |
| S-1563 | (nécessite des données ou un état particulier) | ACT.agendaMiss | utilisée dans les modèles : Pas faite | public/views-agenda.js:119 | public/views-agenda.js:40 | à voir | non (V5) |
| S-1564 | (nécessite des données ou un état particulier) | ACT.agendaStop | utilisée dans les modèles : Arrêter la répétition à partir de cette occurrence | public/views-agenda.js:147 | public/views-agenda.js:131 | à voir | non (V5) |
| S-1565 | (nécessite des données ou un état particulier) | ACT.aiAgain | utilisée dans les modèles : ↺ Recommencer | public/views-ai.js:52 | public/views-ai.js:84 | à voir | non (V5) |
| S-1566 | (nécessite des données ou un état particulier) | ACT.aiCap | utilisée dans les modèles : 🤖 Avec l’assistant | public/views-profile.js:213 | public/views-profile.js:184 | à voir | non (V5) |
| S-1567 | (nécessite des données ou un état particulier) | ACT.aiExample | utilisée dans les modèles : … | public/views-ai.js:34 | public/views-ai.js:25 | à voir | non (V5) |
| S-1568 | (nécessite des données ou un état particulier) | ACT.aiKind | utilisée dans les modèles : (texte construit par le code) | public/views-ai.js:33 | public/views-ai.js:23 | à voir | non (V5) |
| S-1569 | (nécessite des données ou un état particulier) | ACT.aiManual | utilisée dans les modèles : Remplir moi-même | public/views-ai.js:51 | public/views-ai.js:29 | à voir | non (V5) |
| S-1570 | (nécessite des données ou un état particulier) | ACT.aiOpen | utilisée dans les modèles : ✍️ Créer un exercice avec mes mots / (texte construit par le code) | public/views-ai.js:32 | public/views-coach.js:70, public/views-library.js:661 | à voir | non (V5) |
| S-1571 | (nécessite des données ou un état particulier) | ACT.allOpen | aucun modèle trouvé par le script (appelée autrement ?) | public/layout.js:238 |  | à voir | non (V5) |
| S-1572 | (nécessite des données ou un état particulier) | ACT.aqAtt | utilisée dans les modèles : (texte construit par le code) / + | public/views-climb.js:151 | public/views-climb.js:104, public/views-climb.js:104 | à voir | non (V5) |
| S-1573 | (nécessite des données ou un état particulier) | ACT.aqEnv | utilisée dans les modèles : ＋ … | public/views-climb.js:134 | public/views-climb.js:97 | à voir | non (V5) |
| S-1574 | (nécessite des données ou un état particulier) | ACT.aqGrade | aucun modèle trouvé par le script (appelée autrement ?) | public/views-climb.js:149 |  | à voir | non (V5) |
| S-1575 | (nécessite des données ou un état particulier) | ACT.aqKind | aucun modèle trouvé par le script (appelée autrement ?) | public/views-climb.js:148 |  | à voir | non (V5) |
| S-1576 | (nécessite des données ou un état particulier) | ACT.aqNewPlace | aucun modèle trouvé par le script (appelée autrement ?) | public/views-climb.js:133 |  | à voir | non (V5) |
| S-1577 | (nécessite des données ou un état particulier) | ACT.aqNuance | utilisée dans les modèles : (texte construit par le code) | public/views-climb.js:146 | public/views-climb.js:100 | à voir | non (V5) |
| S-1578 | (nécessite des données ou un état particulier) | ACT.aqResult | utilisée dans les modèles : … | public/views-climb.js:150 | public/views-climb.js:102 | à voir | non (V5) |
| S-1579 | (nécessite des données ou un état particulier) | ACT.aqSave | utilisée dans les modèles : Enregistrer | public/views-climb.js:153 | public/views-climb.js:110 | à voir | non (V5) |
| S-1580 | (nécessite des données ou un état particulier) | ACT.aqSector | utilisée dans les modèles : (texte construit par le code) | public/views-climb.js:132 | public/views-climb.js:98 | à voir | non (V5) |
| S-1581 | (nécessite des données ou un état particulier) | ACT.aqStyle | utilisée dans les modèles : (texte construit par le code) | public/views-climb.js:147 | public/views-climb.js:101 | à voir | non (V5) |
| S-1582 | (nécessite des données ou un état particulier) | ACT.aqWhere | utilisée dans les modèles : (texte construit par le code) | public/views-climb.js:131 | public/views-climb.js:95 | à voir | non (V5) |
| S-1583 | (nécessite des données ou un état particulier) | ACT.asAIPanel | aucun modèle trouvé par le script (appelée autrement ?) | public/views-assistant.js:95 |  | à voir | non (V5) |
| S-1584 | (nécessite des données ou un état particulier) | ACT.asAttachDrop | utilisée dans les modèles : ✕ | public/views-assistant.js:194 | public/views-assistant.js:134 | à voir | non (V5) |
| S-1585 | (nécessite des données ou un état particulier) | ACT.asCode | utilisée dans les modèles : 💻 Proposer dans le code | public/views-assistant.js:162 | public/views-assistant.js:118 | à voir | non (V5) |
| S-1586 | (nécessite des données ou un état particulier) | ACT.asCodeSave | utilisée dans les modèles : 💾 Enregistrer comme proposition de code | public/views-assistant.js:164 | public/views-assistant.js:147 | à voir | non (V5) |
| S-1587 | (nécessite des données ou un état particulier) | ACT.asCopy | utilisée dans les modèles : 📋 Copier la demande | public/views-assistant.js:189 | public/views-assistant.js:118 | à voir | non (V5) |
| S-1588 | (nécessite des données ou un état particulier) | ACT.asQuote | utilisée dans les modèles : (texte construit par le code) | public/views-assistant.js:187 | public/views-assistant.js:115 | à voir | non (V5) |
| S-1589 | (nécessite des données ou un état particulier) | ACT.asReset | utilisée dans les modèles : Nouvelle conversation | public/views-assistant.js:188 | public/views-assistant.js:136 | à voir | non (V5) |
| S-1590 | (nécessite des données ou un état particulier) | ACT.ascDel | utilisée dans les modèles : ✕ / Supprimer cette entrée | public/views-profile.js:357 | public/views-climb.js:47, public/views-climb.js:110 | à voir | non (V5) |
| S-1591 | (nécessite des données ou un état particulier) | ACT.ascEdit | utilisée dans les modèles : (texte construit par le code) / (texte construit par le code) | public/views-climb.js:124 | public/views-climb.js:47, public/views-profile.js:781, public/views-progress.js:160 | à voir | non (V5) |
| S-1592 | (nécessite des données ou un état particulier) | ACT.ascNew | aucun modèle trouvé par le script (appelée autrement ?) | public/views-profile.js:347 |  | à voir | non (V5) |
| S-1593 | (nécessite des données ou un état particulier) | ACT.auditShow | utilisée dans les modèles : Avant / après | public/views-studio.js:214 | public/views-studio.js:210 | à voir | non (V5) |
| S-1594 | (nécessite des données ou un état particulier) | ACT.authMode | utilisée dans les modèles : … | public/app.js:172 | public/app.js:165 | à voir | non (V5) |
| S-1595 | (nécessite des données ou un état particulier) | ACT.authPick | utilisée dans les modèles : Créer mon compte gratuit / J’ai déjà un compte | public/app.js:171 | public/app.js:156, public/app.js:156, public/app.js:166 | à voir | non (V5) |
| S-1596 | (nécessite des données ou un état particulier) | ACT.autoWeekSave | utilisée dans les modèles : ✓ Ajouter au calendrier | public/views-planning.js:103 | public/views-planning.js:100 | à voir | non (V5) |
| S-1597 | (nécessite des données ou un état particulier) | ACT.backupNow | aucun modèle trouvé par le script (appelée autrement ?) | public/views-story.js:45 |  | à voir | non (V5) |
| S-1598 | (nécessite des données ou un état particulier) | ACT.bannerOk | utilisée dans les modèles : Compris | public/app.js:120 | public/app.js:118 | à voir | non (V5) |
| S-1599 | (nécessite des données ou un état particulier) | ACT.benchDays | utilisée dans les modèles : (texte construit par le code) | public/views-progress.js:87 | public/views-progress.js:230 | à voir | non (V5) |
| S-1600 | (nécessite des données ou un état particulier) | ACT.bilanGoal | utilisée dans les modèles : ＋ Ajouter | public/views-profile.js:989 | public/views-profile.js:987 | à voir | non (V5) |
| S-1601 | (nécessite des données ou un état particulier) | ACT.bilanSave | utilisée dans les modèles : Enregistrer et continuer | public/views-profile.js:1011 | public/views-profile.js:1007 | à voir | non (V5) |
| S-1602 | (nécessite des données ou un état particulier) | ACT.bilanSkip | utilisée dans les modèles : 🤷 Je ne sais pas / Passer | public/views-profile.js:1018 | public/views-profile.js:1008, public/views-profile.js:1008 | à voir | non (V5) |
| S-1603 | (nécessite des données ou un état particulier) | ACT.bilanStop | utilisée dans les modèles : Arrêter | public/views-profile.js:1023 | public/views-profile.js:1008 | à voir | non (V5) |
| S-1604 | (nécessite des données ou un état particulier) | ACT.boardEdit | utilisée dans les modèles : … | public/views-sports.js:98 | public/views-sports.js:87 | à voir | non (V5) |
| S-1605 | (nécessite des données ou un état particulier) | ACT.boardGen | utilisée dans les modèles : 🎲 … | public/views-sports.js:102 | public/views-sports.js:89 | à voir | non (V5) |
| S-1606 | (nécessite des données ou un état particulier) | ACT.boardHold | aucun modèle trouvé par le script (appelée autrement ?) | public/views-sports.js:99 |  | à voir | non (V5) |
| S-1607 | (nécessite des données ou un état particulier) | ACT.boardKeep | utilisée dans les modèles : 💾 Garder | public/views-sports.js:103 | public/views-sports.js:89 | à voir | non (V5) |
| S-1608 | (nécessite des données ou un état particulier) | ACT.boardLvl | utilisée dans les modèles : (texte construit par le code) | public/views-sports.js:101 | public/views-sports.js:88 | à voir | non (V5) |
| S-1609 | (nécessite des données ou un état particulier) | ACT.boardShow | utilisée dans les modèles : (texte construit par le code) | public/views-sports.js:104 | public/views-sports.js:91 | à voir | non (V5) |
| S-1610 | (nécessite des données ou un état particulier) | ACT.boardUndo | utilisée dans les modèles : ↶ Annuler la dernière | public/views-sports.js:100 | public/views-sports.js:87 | à voir | non (V5) |
| S-1611 | (nécessite des données ou un état particulier) | ACT.bugStatus | utilisée dans les modèles : (texte construit par le code) | public/views-settings.js:744 | public/views-settings.js:606 | à voir | non (V5) |
| S-1612 | (nécessite des données ou un état particulier) | ACT.capDecl | utilisée dans les modèles : (texte construit par le code) | public/views-profile.js:162 | public/views-profile.js:159 | à voir | non (V5) |
| S-1613 | (nécessite des données ou un état particulier) | ACT.capOpen | utilisée dans les modèles : … / (texte construit par le code) | public/views-profile.js:148 | public/views-profile.js:91, public/views-profile.js:140, public/views-profile.js:186 | à voir | non (V5) |
| S-1614 | (nécessite des données ou un état particulier) | ACT.capTrain | utilisée dans les modèles : 🎯 Séance ciblée | public/views-profile.js:163 | public/views-profile.js:160 | à voir | non (V5) |
| S-1615 | (nécessite des données ou un état particulier) | ACT.carnetKind | aucun modèle trouvé par le script (appelée autrement ?) | public/views-climb.js:83 |  | à voir | non (V5) |
| S-1616 | (nécessite des données ou un état particulier) | ACT.carnetPeriod | aucun modèle trouvé par le script (appelée autrement ?) | public/views-climb.js:84 |  | à voir | non (V5) |
| S-1617 | (nécessite des données ou un état particulier) | ACT.catDel | utilisée dans les modèles : Supprimer | public/views-profile.js:217 | public/views-profile.js:211 | à voir | non (V5) |
| S-1618 | (nécessite des données ou un état particulier) | ACT.catDrop | utilisée dans les modèles : (texte construit par le code) / … ✕ | public/views-catalog.js:113 | public/views-catalog.js:79, public/views-catalog.js:92 | à voir | non (V5) |
| S-1619 | (nécessite des données ou un état particulier) | ACT.catEdit | utilisée dans les modèles : (texte construit par le code) | public/views-profile.js:215 | public/views-profile.js:185 | à voir | non (V5) |
| S-1620 | (nécessite des données ou un état particulier) | ACT.catExInfo | utilisée dans les modèles : (texte construit par le code) | public/views-catalog.js:175 | public/views-catalog.js:171 | à voir | non (V5) |
| S-1621 | (nécessite des données ou un état particulier) | ACT.catFav | utilisée dans les modèles : … | public/views-catalog.js:156 | public/views-catalog.js:166 | à voir | non (V5) |
| S-1622 | (nécessite des données ou un état particulier) | ACT.catFocus | utilisée dans les modèles : (texte construit par le code) | public/views-catalog.js:144 | public/views-catalog.js:134 | à voir | non (V5) |
| S-1623 | (nécessite des données ou un état particulier) | ACT.catGlobalReset | utilisée dans les modèles : (texte construit par le code) | public/content.js:161 | public/content.js:133 | à voir | non (V5) |
| S-1624 | (nécessite des données ou un état particulier) | ACT.catHide | utilisée dans les modèles : 🙈 Masquer | public/content.js:162 | public/content.js:134 | à voir | non (V5) |
| S-1625 | (nécessite des données ou un état particulier) | ACT.catMineReset | utilisée dans les modèles : ↺ Retirer ma modification | public/content.js:160 | public/content.js:132 | à voir | non (V5) |
| S-1626 | (nécessite des données ou un état particulier) | ACT.catMore | utilisée dans les modèles : (texte construit par le code) | public/views-catalog.js:110 | public/views-catalog.js:108 | à voir | non (V5) |
| S-1627 | (nécessite des données ou un état particulier) | ACT.catNew | utilisée dans les modèles : ＋ Catégorie | public/views-profile.js:214 | public/views-profile.js:184 | à voir | non (V5) |
| S-1628 | (nécessite des données ou un état particulier) | ACT.catPlay | utilisée dans les modèles : ▶ Lancer | public/views-catalog.js:204 | public/views-catalog.js:173 | à voir | non (V5) |
| S-1629 | (nécessite des données ou un état particulier) | ACT.catProgram | utilisée dans les modèles : 📆 En faire un programme | public/views-catalog.js:177 | public/views-catalog.js:173 | à voir | non (V5) |
| S-1630 | (nécessite des données ou un état particulier) | ACT.catSave | utilisée dans les modèles : 💾 Garder | public/views-catalog.js:205 | public/views-catalog.js:173 | à voir | non (V5) |
| S-1631 | (nécessite des données ou un état particulier) | ACT.cexDel | utilisée dans les modèles : Supprimer | public/views-library.js:716 | public/views-library.js:712 | à voir | non (V5) |
| S-1632 | (nécessite des données ou un état particulier) | ACT.cexEdit | utilisée dans les modèles : ✎ Modifier | public/views-library.js:715 | public/views-library.js:712 | à voir | non (V5) |
| S-1633 | (nécessite des données ou un état particulier) | ACT.cexInfo | utilisée dans les modèles : Voir | public/views-library.js:708 | public/views-library.js:668 | à voir | non (V5) |
| S-1634 | (nécessite des données ou un état particulier) | ACT.cexKeep | utilisée dans les modèles : Copier dans mes exercices | public/views-library.js:714 | public/views-library.js:712 | à voir | non (V5) |
| S-1635 | (nécessite des données ou un état particulier) | ACT.cexNew | utilisée dans les modèles : ＋ Proposer | public/views-library.js:707 | public/views-library.js:668 | à voir | non (V5) |
| S-1636 | (nécessite des données ou un état particulier) | ACT.chatAction | utilisée dans les modèles : … | public/views-coach.js:82 | public/views-coach.js:67 | à voir | non (V5) |
| S-1637 | (nécessite des données ou un état particulier) | ACT.chatClear | utilisée dans les modèles : Effacer | public/views-coach.js:81 | public/views-coach.js:65 | à voir | non (V5) |
| S-1638 | (nécessite des données ou un état particulier) | ACT.chatIdea | utilisée dans les modèles : … | public/views-coach.js:86 | public/views-coach.js:67 | à voir | non (V5) |
| S-1639 | (nécessite des données ou un état particulier) | ACT.checkFix | utilisée dans les modèles : 🔧 … | public/views-check.js:41 | public/views-check.js:20 | à voir | non (V5) |
| S-1640 | (nécessite des données ou un état particulier) | ACT.checkin | utilisée dans les modèles : … / ☀️ Check-in | public/views-forme.js:52 | public/views-forme.js:35, public/views-forme.js:91 | à voir | non (V5) |
| S-1641 | (nécessite des données ou un état particulier) | ACT.cheerOpen | utilisée dans les modèles : 💌 Encourager | public/views-community.js:18 | public/views-profile.js:925 | à voir | non (V5) |
| S-1642 | (nécessite des données ou un état particulier) | ACT.cheerSend | utilisée dans les modèles : (texte construit par le code) | public/views-community.js:23 | public/views-community.js:21 | à voir | non (V5) |
| S-1643 | (nécessite des données ou un état particulier) | ACT.choiceDel | utilisée dans les modèles : ✕ | public/views-choices.js:75 | public/views-choices.js:57 | à voir | non (V5) |
| S-1644 | (nécessite des données ou un état particulier) | ACT.choiceOn | utilisée dans les modèles : … | public/views-choices.js:73 | public/views-choices.js:56 | à voir | non (V5) |
| S-1645 | (nécessite des données ou un état particulier) | ACT.ciPick | utilisée dans les modèles : … | public/views-forme.js:47 | public/views-forme.js:46 | à voir | non (V5) |
| S-1646 | (nécessite des données ou un état particulier) | ACT.cintentDel | utilisée dans les modèles : ✕ | public/views-settings.js:637 | public/views-settings.js:626 | à voir | non (V5) |
| S-1647 | (nécessite des données ou un état particulier) | ACT.closeSheet | utilisée dans les modèles : Fermer / Annuler | public/app.js:146 | public/app.js:415, public/content.js:409, public/duo.js:78 | à voir | non (V5) |
| S-1648 | (nécessite des données ou un état particulier) | ACT.cmdPick | utilisée dans les modèles : (texte construit par le code) | public/views-home.js:341 | public/views-home.js:278 | à voir | non (V5) |
| S-1649 | (nécessite des données ou un état particulier) | ACT.coachBalGo | utilisée dans les modèles : (texte construit par le code) | public/views-forme.js:181 | public/views-forme.js:188 | à voir | non (V5) |
| S-1650 | (nécessite des données ou un état particulier) | ACT.coachBalance | aucun modèle trouvé par le script (appelée autrement ?) | public/views-forme.js:182 |  | à voir | non (V5) |
| S-1651 | (nécessite des données ou un état particulier) | ACT.coachFocus | utilisée dans les modèles : ✨ Créer une séance pour ça | public/views-forme.js:179 | public/views-forme.js:176 | à voir | non (V5) |
| S-1652 | (nécessite des données ou un état particulier) | ACT.coachForecast | aucun modèle trouvé par le script (appelée autrement ?) | public/views-forme.js:206 |  | à voir | non (V5) |
| S-1653 | (nécessite des données ou un état particulier) | ACT.coachPlateaus | aucun modèle trouvé par le script (appelée autrement ?) | public/views-forme.js:170 |  | à voir | non (V5) |
| S-1654 | (nécessite des données ou un état particulier) | ACT.coachRecovery | utilisée dans les modèles : 😴 Récupération | public/views-forme.js:215 | public/views-forme.js:91 | à voir | non (V5) |
| S-1655 | (nécessite des données ou un état particulier) | ACT.coachRules | aucun modèle trouvé par le script (appelée autrement ?) | public/views-forme.js:190 |  | à voir | non (V5) |
| S-1656 | (nécessite des données ou un état particulier) | ACT.coachZones | aucun modèle trouvé par le script (appelée autrement ?) | public/views-forme.js:200 |  | à voir | non (V5) |
| S-1657 | (nécessite des données ou un état particulier) | ACT.codeOpen | utilisée dans les modèles : Ouvrir la proposition › / (texte construit par le code) | public/views-studio.js:326 | public/views-assistant.js:146, public/views-studio.js:315 | à voir | non (V5) |
| S-1658 | (nécessite des données ou un état particulier) | ACT.codePr | utilisée dans les modèles : 🔀 Créer la Pull Request sur GitHub | public/views-studio.js:362 | public/views-studio.js:340 | à voir | non (V5) |
| S-1659 | (nécessite des données ou un état particulier) | ACT.codeReview | utilisée dans les modèles : ✅ Valider / Refuser | public/views-studio.js:345 | public/views-studio.js:338, public/views-studio.js:338 | à voir | non (V5) |
| S-1660 | (nécessite des données ou un état particulier) | ACT.commonCopy | utilisée dans les modèles : Enregistrer dans mes séances / 📥 Enregistrer dans mes séances | public/views-library.js:768 | public/views-library.js:747, public/views-library.js:765 | à voir | non (V5) |
| S-1661 | (nécessite des données ou un état particulier) | ACT.commonDelete | utilisée dans les modèles : 🗑 Supprimer | public/views-library.js:790 | public/views-library.js:765 | à voir | non (V5) |
| S-1662 | (nécessite des données ou un état particulier) | ACT.commonEdit | utilisée dans les modèles : ✎ Modifier l’original | public/views-library.js:777 | public/views-library.js:765 | à voir | non (V5) |
| S-1663 | (nécessite des données ou un état particulier) | ACT.commonOpen | utilisée dans les modèles : Voir | public/views-library.js:754 | public/views-library.js:747 | à voir | non (V5) |
| S-1664 | (nécessite des données ou un état particulier) | ACT.compAdj | utilisée dans les modèles : − / + | public/views-sports.js:67 | public/views-sports.js:57, public/views-sports.js:57 | à voir | non (V5) |
| S-1665 | (nécessite des données ou un état particulier) | ACT.compN | utilisée dans les modèles : (texte construit par le code) | public/views-sports.js:66 | public/views-sports.js:60 | à voir | non (V5) |
| S-1666 | (nécessite des données ou un état particulier) | ACT.compReset | utilisée dans les modèles : Tout effacer | public/views-sports.js:68 | public/views-sports.js:64 | à voir | non (V5) |
| S-1667 | (nécessite des données ou un état particulier) | ACT.compSave | utilisée dans les modèles : 💾 Garder dans le carnet | public/views-sports.js:70 | public/views-sports.js:63 | à voir | non (V5) |
| S-1668 | (nécessite des données ou un état particulier) | ACT.compTimer | utilisée dans les modèles : ⏱ Chrono 4 / 4 min | public/views-sports.js:69 | public/views-sports.js:63 | à voir | non (V5) |
| S-1669 | (nécessite des données ou un état particulier) | ACT.confFix | utilisée dans les modèles : … | public/views-planning.js:72 | public/views-planning.js:68 | à voir | non (V5) |
| S-1670 | (nécessite des données ou un état particulier) | ACT.conflictRestore | utilisée dans les modèles : Restaurer ma version | public/views-settings.js:391 | public/views-settings.js:386 | à voir | non (V5) |
| S-1671 | (nécessite des données ou un état particulier) | ACT.cpAdd | utilisée dans les modèles : (texte construit par le code) / (texte construit par le code) | public/views-climbplan.js:1145 | public/views-climbplan.js:891, public/views-climbplan.js:891 | à voir | non (V5) |
| S-1672 | (nécessite des données ou un état particulier) | ACT.cpAddFor | utilisée dans les modèles : (texte construit par le code) | public/views-climbplan.js:452 | public/views-climbplan.js:415 | à voir | non (V5) |
| S-1673 | (nécessite des données ou un état particulier) | ACT.cpAgain | utilisée dans les modèles : 🔁 Une autre surprise | public/views-climbplan.js:1121 | public/views-climbplan.js:1029 | à voir | non (V5) |
| S-1674 | (nécessite des données ou un état particulier) | ACT.cpAiAdd | utilisée dans les modèles : ＋ Ajouter à mes objectifs | public/views-climbplan.js:490 | public/views-climbplan.js:443 | à voir | non (V5) |
| S-1675 | (nécessite des données ou un état particulier) | ACT.cpAiAim | utilisée dans les modèles : … | public/views-climbplan.js:470 | public/views-climbplan.js:431 | à voir | non (V5) |
| S-1676 | (nécessite des données ou un état particulier) | ACT.cpAiCancel | utilisée dans les modèles : Fermer / Annuler | public/views-climbplan.js:489 | public/views-climbplan.js:437, public/views-climbplan.js:443 | à voir | non (V5) |
| S-1677 | (nécessite des données ou un état particulier) | ACT.cpAiFam | utilisée dans les modèles : (texte construit par le code) | public/views-climbplan.js:488 | public/views-climbplan.js:442 | à voir | non (V5) |
| S-1678 | (nécessite des données ou un état particulier) | ACT.cpAiLocal | utilisée dans les modèles : Préparer sur mon appareil | public/views-climbplan.js:487 | public/views-climbplan.js:437 | à voir | non (V5) |
| S-1679 | (nécessite des données ou un état particulier) | ACT.cpAim | utilisée dans les modèles : ‹ Mes objectifs classés / (texte construit par le code) | public/views-climbplan.js:866 | public/views-climbplan.js:386, public/views-climbplan.js:388 | à voir | non (V5) |
| S-1680 | (nécessite des données ou un état particulier) | ACT.cpAimDel | utilisée dans les modèles : ✕ | public/views-climbplan.js:451 | public/views-climbplan.js:399 | à voir | non (V5) |
| S-1681 | (nécessite des données ou un état particulier) | ACT.cpAimDown | utilisée dans les modèles : ↓ | public/views-climbplan.js:450 | public/views-climbplan.js:399 | à voir | non (V5) |
| S-1682 | (nécessite des données ou un état particulier) | ACT.cpAimGoal | utilisée dans les modèles : (texte construit par le code) | public/views-climbplan.js:460 | public/views-climbplan.js:420 | à voir | non (V5) |
| S-1683 | (nécessite des données ou un état particulier) | ACT.cpAimTie | utilisée dans les modèles : = | public/views-climbplan.js:577 | public/views-climbplan.js:399 | à voir | non (V5) |
| S-1684 | (nécessite des données ou un état particulier) | ACT.cpAimUp | utilisée dans les modèles : ↑ | public/views-climbplan.js:449 | public/views-climbplan.js:399 | à voir | non (V5) |
| S-1685 | (nécessite des données ou un état particulier) | ACT.cpAlt | utilisée dans les modèles : ↔ Alternatives | public/views-climbplan.js:1075 | public/views-climbplan.js:1014 | à voir | non (V5) |
| S-1686 | (nécessite des données ou un état particulier) | ACT.cpAltPick | utilisée dans les modèles : Choisir | public/views-climbplan.js:1083 | public/views-climbplan.js:1080 | à voir | non (V5) |
| S-1687 | (nécessite des données ou un état particulier) | ACT.cpChooseChip | utilisée dans les modèles : (texte construit par le code) | public/views-climbplan.js:237 | public/views-climbplan.js:226 | à voir | non (V5) |
| S-1688 | (nécessite des données ou un état particulier) | ACT.cpControls | aucun modèle trouvé par le script (appelée autrement ?) | public/views-climbplan.js:268 |  | à voir | non (V5) |
| S-1689 | (nécessite des données ou un état particulier) | ACT.cpDel | utilisée dans les modèles : ✕ | public/views-climbplan.js:1144 | public/views-climbplan.js:889 | à voir | non (V5) |
| S-1690 | (nécessite des données ou un état particulier) | ACT.cpDnaDel | utilisée dans les modèles : 🗑 | public/views-climbplan.js:1395 | public/views-climbplan.js:1372 | à voir | non (V5) |
| S-1691 | (nécessite des données ou un état particulier) | ACT.cpDnaOpen | utilisée dans les modèles : 📂 Mes structures | public/views-climbplan.js:1369 | public/views-climbplan.js:892 | à voir | non (V5) |
| S-1692 | (nécessite des données ou un état particulier) | ACT.cpDnaSave | utilisée dans les modèles : 💾 Enregistrer la structure | public/views-climbplan.js:1365 | public/views-climbplan.js:892 | à voir | non (V5) |
| S-1693 | (nécessite des données ou un état particulier) | ACT.cpDnaUse | utilisée dans les modèles : (texte construit par le code) | public/views-climbplan.js:1375 | public/views-climbplan.js:1372 | à voir | non (V5) |
| S-1694 | (nécessite des données ou un état particulier) | ACT.cpDown | utilisée dans les modèles : ↓ | public/views-climbplan.js:1143 | public/views-climbplan.js:889 | à voir | non (V5) |
| S-1695 | (nécessite des données ou un état particulier) | ACT.cpEdit | utilisée dans les modèles : Régler | public/views-climbplan.js:1303 | public/views-climbplan.js:889 | à voir | non (V5) |
| S-1696 | (nécessite des données ou un état particulier) | ACT.cpEditAi | utilisée dans les modèles : ✍️ Modifier en l’écrivant / ✍️ Modifier en l’écrivant | public/views-climbplan.js:1434 | public/views-climbplan.js:615, public/views-climbplan.js:690 | à voir | non (V5) |
| S-1697 | (nécessite des données ou un état particulier) | ACT.cpEditApply | utilisée dans les modèles : Appliquer | public/views-climbplan.js:1476 | public/views-climbplan.js:1450 | à voir | non (V5) |
| S-1698 | (nécessite des données ou un état particulier) | ACT.cpEditPlan | utilisée dans les modèles : … | public/views-climbplan.js:1454 | public/views-climbplan.js:1440 | à voir | non (V5) |
| S-1699 | (nécessite des données ou un état particulier) | ACT.cpEditStruct | utilisée dans les modèles : ✏️ Construire la structure moi-même / ✏️ Modifier la structure | public/views-climbplan.js:586 | public/views-climbplan.js:549, public/views-climbplan.js:564 | à voir | non (V5) |
| S-1700 | (nécessite des données ou un état particulier) | ACT.cpEnvNew | utilisée dans les modèles : ＋ Ajouter ma salle | public/views-climbplan.js:833 | public/views-climbplan.js:315 | à voir | non (V5) |
| S-1701 | (nécessite des données ou un état particulier) | ACT.cpEnvPick | utilisée dans les modèles : 📍 … | public/views-climbplan.js:832 | public/views-climbplan.js:315 | à voir | non (V5) |
| S-1702 | (nécessite des données ou un état particulier) | ACT.cpEqual | aucun modèle trouvé par le script (appelée autrement ?) | public/views-climbplan.js:578 |  | à voir | non (V5) |
| S-1703 | (nécessite des données ou un état particulier) | ACT.cpExDrop | utilisée dans les modèles : ✕ | public/views-climbplan.js:1036 | public/views-climbplan.js:1014 | à voir | non (V5) |
| S-1704 | (nécessite des données ou un état particulier) | ACT.cpExInfo | utilisée dans les modèles : (texte construit par le code) | public/views-climbplan.js:975 | public/views-climbplan.js:1014 | à voir | non (V5) |
| S-1705 | (nécessite des données ou un état particulier) | ACT.cpExMode | utilisée dans les modèles : (texte construit par le code) | public/views-climbplan.js:222 | public/views-climbplan.js:219 | à voir | non (V5) |
| S-1706 | (nécessite des données ou un état particulier) | ACT.cpExample | utilisée dans les modèles : ↺ Structure proposée | public/views-climbplan.js:1150 | public/views-climbplan.js:892 | à voir | non (V5) |
| S-1707 | (nécessite des données ou un état particulier) | ACT.cpFilters | utilisée dans les modèles : (texte construit par le code) | public/views-climbplan.js:531 | public/views-climbplan.js:559 | à voir | non (V5) |
| S-1708 | (nécessite des données ou un état particulier) | ACT.cpFineAims | utilisée dans les modèles : Importance de chaque but | public/views-climbplan.js:1495 | public/views-climbplan.js:401 | à voir | non (V5) |
| S-1709 | (nécessite des données ou un état particulier) | ACT.cpFit | utilisée dans les modèles : (texte construit par le code) | public/views-climbplan.js:597 | public/views-climbplan.js:557 | à voir | non (V5) |
| S-1710 | (nécessite des données ou un état particulier) | ACT.cpFlt | utilisée dans les modèles : (texte construit par le code) / (texte construit par le code) | public/views-climbplan.js:521 | public/views-climbplan.js:506, public/views-climbplan.js:507 | à voir | non (V5) |
| S-1711 | (nécessite des données ou un état particulier) | ACT.cpFltClear | utilisée dans les modèles : ✕ | public/views-climbplan.js:525 | public/views-climbplan.js:511 | à voir | non (V5) |
| S-1712 | (nécessite des données ou un état particulier) | ACT.cpFltMode | utilisée dans les modèles : (texte construit par le code) | public/views-climbplan.js:524 | public/views-climbplan.js:511 | à voir | non (V5) |
| S-1713 | (nécessite des données ou un état particulier) | ACT.cpGenerate | utilisée dans les modèles : ✅ Générer la séance | public/views-climbplan.js:695 | public/views-climbplan.js:691 | à voir | non (V5) |
| S-1714 | (nécessite des données ou un état particulier) | ACT.cpHelp | utilisée dans les modèles : (texte construit par le code) | public/views-climbplan.js:968 | public/views-climbplan.js:261 | à voir | non (V5) |
| S-1715 | (nécessite des données ou un état particulier) | ACT.cpIntentGoal | utilisée dans les modèles : 🎯 Enregistrer dans mon profil | public/views-climbplan.js:492 | public/views-climbplan.js:432 | à voir | non (V5) |
| S-1716 | (nécessite des données ou un état particulier) | ACT.cpKeepTotal | utilisée dans les modèles : Garder … / (texte construit par le code) | public/views-climbplan.js:596 | public/views-climbplan.js:557, public/views-climbplan.js:557, public/views-climbplan.js:680 | à voir | non (V5) |
| S-1717 | (nécessite des données ou un état particulier) | ACT.cpLevel | utilisée dans les modèles : (texte construit par le code) | public/views-climbplan.js:266 | public/views-climbplan.js:263 | à voir | non (V5) |
| S-1718 | (nécessite des données ou un état particulier) | ACT.cpLock | aucun modèle trouvé par le script (appelée autrement ?) | public/views-climbplan.js:1151 |  | à voir | non (V5) |
| S-1719 | (nécessite des données ou un état particulier) | ACT.cpModDel | utilisée dans les modèles : 🗑 | public/views-climbplan.js:1396 | public/views-climbplan.js:1389 | à voir | non (V5) |
| S-1720 | (nécessite des données ou un état particulier) | ACT.cpModOpen | utilisée dans les modèles : 🧩 Insérer un module | public/views-climbplan.js:1385 | public/views-climbplan.js:892 | à voir | non (V5) |
| S-1721 | (nécessite des données ou un état particulier) | ACT.cpModSave | utilisée dans les modèles : 💾 Enregistrer comme module | public/views-climbplan.js:1380 | public/views-climbplan.js:1283 | à voir | non (V5) |
| S-1722 | (nécessite des données ou un état particulier) | ACT.cpModUse | utilisée dans les modèles : (texte construit par le code) | public/views-climbplan.js:1397 | public/views-climbplan.js:1389 | à voir | non (V5) |
| S-1723 | (nécessite des données ou un état particulier) | ACT.cpNoEx | utilisée dans les modèles : (texte construit par le code) | public/views-climbplan.js:1064 | public/views-climbplan.js:1072 | à voir | non (V5) |
| S-1724 | (nécessite des données ou un état particulier) | ACT.cpOptInfo | utilisée dans les modèles : ⓘ | public/views-climbplan.js:976 | public/views-climbplan.js:931 | à voir | non (V5) |
| S-1725 | (nécessite des données ou un état particulier) | ACT.cpOpts | utilisée dans les modèles : (texte construit par le code) / ‹ Retour aux options | public/views-climbplan.js:954 | public/views-climbplan.js:934, public/views-climbplan.js:976, public/views-climbplan.js:1025 | à voir | non (V5) |
| S-1726 | (nécessite des données ou un état particulier) | ACT.cpOptsDone | utilisée dans les modèles : OK | public/views-climbplan.js:955 | public/views-climbplan.js:952 | à voir | non (V5) |
| S-1727 | (nécessite des données ou un état particulier) | ACT.cpPart | utilisée dans les modèles : (texte construit par le code) / (texte construit par le code) | public/views-climbplan.js:1305 | public/views-climbplan.js:1188, public/views-climbplan.js:1221, public/views-climbplan.js:1242 | à voir | non (V5) |
| S-1728 | (nécessite des données ou un état particulier) | ACT.cpPartAuto | utilisée dans les modèles : ↺ … | public/views-climbplan.js:1317 | public/views-climbplan.js:1232 | à voir | non (V5) |
| S-1729 | (nécessite des données ou un état particulier) | ACT.cpPartStyle | utilisée dans les modèles : (texte construit par le code) | public/views-climbplan.js:1318 | public/views-climbplan.js:1234 | à voir | non (V5) |
| S-1730 | (nécessite des données ou un état particulier) | ACT.cpPhAim | utilisée dans les modèles : (texte construit par le code) | public/views-climbplan.js:1154 | public/views-climbplan.js:1190 | à voir | non (V5) |
| S-1731 | (nécessite des données ou un état particulier) | ACT.cpPhAvoid | utilisée dans les modèles : (texte construit par le code) | public/views-climbplan.js:1163 | public/views-climbplan.js:1267 | à voir | non (V5) |
| S-1732 | (nécessite des données ou un état particulier) | ACT.cpPhFat | utilisée dans les modèles : (texte construit par le code) | public/views-climbplan.js:1161 | public/views-climbplan.js:1250 | à voir | non (V5) |
| S-1733 | (nécessite des données ou un état particulier) | ACT.cpPhForbidEq | utilisée dans les modèles : (texte construit par le code) | public/views-climbplan.js:1302 | public/views-climbplan.js:1268 | à voir | non (V5) |
| S-1734 | (nécessite des données ou un état particulier) | ACT.cpPhMaxVol | utilisée dans les modèles : (texte construit par le code) | public/views-climbplan.js:1301 | public/views-climbplan.js:1266 | à voir | non (V5) |
| S-1735 | (nécessite des données ou un état particulier) | ACT.cpPhPlace | utilisée dans les modèles : (texte construit par le code) | public/views-climbplan.js:1297 | public/views-climbplan.js:1258 | à voir | non (V5) |
| S-1736 | (nécessite des données ou un état particulier) | ACT.cpPhPrio | utilisée dans les modèles : (texte construit par le code) | public/views-climbplan.js:1162 | public/views-climbplan.js:1209 | à voir | non (V5) |
| S-1737 | (nécessite des données ou un état particulier) | ACT.cpPhRole | utilisée dans les modèles : (texte construit par le code) | public/views-climbplan.js:1152 | public/views-climbplan.js:1192 | à voir | non (V5) |
| S-1738 | (nécessite des données ou un état particulier) | ACT.cpPhRuleAdd | utilisée dans les modèles : ＋ Règle | public/views-climbplan.js:1290 | public/views-climbplan.js:1208 | à voir | non (V5) |
| S-1739 | (nécessite des données ou un état particulier) | ACT.cpPhRuleDel | utilisée dans les modèles : ✕ | public/views-climbplan.js:1295 | public/views-climbplan.js:1207 | à voir | non (V5) |
| S-1740 | (nécessite des données ou un état particulier) | ACT.cpPhSet | utilisée dans les modèles : (texte construit par le code) / (texte construit par le code) | public/views-climbplan.js:1306 | public/views-climbplan.js:1237, public/views-climbplan.js:1238, public/views-climbplan.js:1239 | à voir | non (V5) |
| S-1741 | (nécessite des données ou un état particulier) | ACT.cpPhStyleOut | utilisée dans les modèles : (texte construit par le code) | public/views-climbplan.js:1308 | public/views-climbplan.js:1236 | à voir | non (V5) |
| S-1742 | (nécessite des données ou un état particulier) | ACT.cpPhSub | utilisée dans les modèles : (texte construit par le code) | public/views-climbplan.js:1286 | public/views-climbplan.js:1200 | à voir | non (V5) |
| S-1743 | (nécessite des données ou un état particulier) | ACT.cpPhSubPrio | aucun modèle trouvé par le script (appelée autrement ?) | public/views-climbplan.js:1287 |  | à voir | non (V5) |
| S-1744 | (nécessite des données ou un état particulier) | ACT.cpPhaseDrop | utilisée dans les modèles : ✕ Retirer la phase | public/views-climbplan.js:1047 | public/views-climbplan.js:1072 | à voir | non (V5) |
| S-1745 | (nécessite des données ou un état particulier) | ACT.cpPick | utilisée dans les modèles : … / (texte construit par le code) | public/views-climbplan.js:957 | public/views-climbplan.js:929, public/views-climbplan.js:930 | à voir | non (V5) |
| S-1746 | (nécessite des données ou un état particulier) | ACT.cpPlay | utilisée dans les modèles : ▶ Lancer maintenant / ▶ Lancer | public/views-climbplan.js:1139 | public/views-climbplan.js:1017, public/views-climbplan.js:1027 | à voir | non (V5) |
| S-1747 | (nécessite des données ou un état particulier) | ACT.cpQuickGo | utilisée dans les modèles : ✅ C’est bon, générer | public/views-climbplan.js:831 | public/views-climbplan.js:601 | à voir | non (V5) |
| S-1748 | (nécessite des données ou un état particulier) | ACT.cpRestart | utilisée dans les modèles : Recommencer | public/views-climbplan.js:835 | public/views-climbplan.js:251 | à voir | non (V5) |
| S-1749 | (nécessite des données ou un état particulier) | ACT.cpRoAdd | utilisée dans les modèles : ＋ | public/views-climbplan.js:792 | public/views-climbplan.js:788 | à voir | non (V5) |
| S-1750 | (nécessite des données ou un état particulier) | ACT.cpRoManage | utilisée dans les modèles : Gérer | public/views-climbplan.js:791 | public/views-climbplan.js:785 | à voir | non (V5) |
| S-1751 | (nécessite des données ou un état particulier) | ACT.cpSacrifice | utilisée dans les modèles : Appliquer | public/views-climbplan.js:588 | public/views-climbplan.js:556 | à voir | non (V5) |
| S-1752 | (nécessite des données ou un état particulier) | ACT.cpSave | utilisée dans les modèles : 💾 Enregistrer | public/views-climbplan.js:1140 | public/views-climbplan.js:1027 | à voir | non (V5) |
| S-1753 | (nécessite des données ou un état particulier) | ACT.cpStrat | utilisée dans les modèles : 🧭 Plusieurs chemins pour ton n°1 | public/views-climbplan.js:1403 | public/views-climbplan.js:404 | à voir | non (V5) |
| S-1754 | (nécessite des données ou un état particulier) | ACT.cpStratUse | utilisée dans les modèles : Choisir ce chemin | public/views-climbplan.js:1414 | public/views-climbplan.js:1411 | à voir | non (V5) |
| S-1755 | (nécessite des données ou un état particulier) | ACT.cpStyle | utilisée dans les modèles : (texte construit par le code) | public/views-climbplan.js:1126 | public/views-climbplan.js:373 | à voir | non (V5) |
| S-1756 | (nécessite des données ou un état particulier) | ACT.cpSugApply | utilisée dans les modèles : Appliquer | public/views-climbplan.js:627 | public/views-climbplan.js:621 | à voir | non (V5) |
| S-1757 | (nécessite des données ou un état particulier) | ACT.cpSugEdit | utilisée dans les modèles : Modifier | public/views-climbplan.js:637 | public/views-climbplan.js:621 | à voir | non (V5) |
| S-1758 | (nécessite des données ou un état particulier) | ACT.cpSugIgnore | utilisée dans les modèles : Ignorer | public/views-climbplan.js:635 | public/views-climbplan.js:621 | à voir | non (V5) |
| S-1759 | (nécessite des données ou un état particulier) | ACT.cpSugReset | utilisée dans les modèles : (texte construit par le code) | public/views-climbplan.js:636 | public/views-climbplan.js:624 | à voir | non (V5) |
| S-1760 | (nécessite des données ou un état particulier) | ACT.cpSurAim | utilisée dans les modèles : (texte construit par le code) | public/views-climbplan.js:867 | public/views-climbplan.js:383 | à voir | non (V5) |
| S-1761 | (nécessite des données ou un état particulier) | ACT.cpSurprise | aucun modèle trouvé par le script (appelée autrement ?) | public/views-climbplan.js:1089 |  | à voir | non (V5) |
| S-1762 | (nécessite des données ou un état particulier) | ACT.cpTarget | utilisée dans les modèles : (texte construit par le code) | public/views-climbplan.js:1124 | public/views-climbplan.js:371 | à voir | non (V5) |
| S-1763 | (nécessite des données ou un état particulier) | ACT.cpTransPause | utilisée dans les modèles : ＋ … min de récupération | public/views-climbplan.js:595 | public/views-climbplan.js:561 | à voir | non (V5) |
| S-1764 | (nécessite des données ou un état particulier) | ACT.cpUndo | utilisée dans les modèles : ↶ Revenir à la structure précédente | public/views-climbplan.js:643 | public/views-climbplan.js:616 | à voir | non (V5) |
| S-1765 | (nécessite des données ou un état particulier) | ACT.cpUngen | utilisée dans les modèles : ✏️ Modifier encore | public/views-climbplan.js:1032 | public/views-climbplan.js:1028 | à voir | non (V5) |
| S-1766 | (nécessite des données ou un état particulier) | ACT.cpUnmine | utilisée dans les modèles : ↺ | public/views-climbplan.js:1182 | public/views-climbplan.js:1181 | à voir | non (V5) |
| S-1767 | (nécessite des données ou un état particulier) | ACT.cpUnusual | utilisée dans les modèles : (texte construit par le code) | public/views-climbplan.js:1431 | public/views-climbplan.js:1429 | à voir | non (V5) |
| S-1768 | (nécessite des données ou un état particulier) | ACT.cpUp | utilisée dans les modèles : ↑ | public/views-climbplan.js:1142 | public/views-climbplan.js:889 | à voir | non (V5) |
| S-1769 | (nécessite des données ou un état particulier) | ACT.cpWant | utilisée dans les modèles : (texte construit par le code) | public/views-climbplan.js:962 | public/views-climbplan.js:938 | à voir | non (V5) |
| S-1770 | (nécessite des données ou un état particulier) | ACT.cpWi | utilisée dans les modèles : (texte construit par le code) | public/views-climbplan.js:1347 | public/views-climbplan.js:1333 | à voir | non (V5) |
| S-1771 | (nécessite des données ou un état particulier) | ACT.cpWiApply | utilisée dans les modèles : Appliquer ce changement | public/views-climbplan.js:1349 | public/views-climbplan.js:1336 | à voir | non (V5) |
| S-1772 | (nécessite des données ou un état particulier) | ACT.cpZone | utilisée dans les modèles : (texte construit par le code) | public/views-climbplan.js:869 | public/views-climbplan.js:390 | à voir | non (V5) |
| S-1773 | (nécessite des données ou un état particulier) | ACT.cprogDay | utilisée dans les modèles : (texte construit par le code) | public/views-catalog.js:194 | public/views-catalog.js:189 | à voir | non (V5) |
| S-1774 | (nécessite des données ou un état particulier) | ACT.cprogSave | utilisée dans les modèles : Créer le programme | public/views-catalog.js:195 | public/views-catalog.js:191 | à voir | non (V5) |
| S-1775 | (nécessite des données ou un état particulier) | ACT.cprogSet | utilisée dans les modèles : (texte construit par le code) | public/views-catalog.js:193 | public/views-catalog.js:188 | à voir | non (V5) |
| S-1776 | (nécessite des données ou un état particulier) | ACT.csvCancel | utilisée dans les modèles : Annuler | public/views-settings.js:366 | public/views-settings.js:362 | à voir | non (V5) |
| S-1777 | (nécessite des données ou un état particulier) | ACT.csvImport | utilisée dans les modèles : Importer après vérification | public/views-settings.js:367 | public/views-settings.js:361 | à voir | non (V5) |
| S-1778 | (nécessite des données ou un état particulier) | ACT.cycleOff | utilisée dans les modèles : Ne plus suivre mon cycle | public/views-forme.js:199 | public/views-forme.js:196 | à voir | non (V5) |
| S-1779 | (nécessite des données ou un état particulier) | ACT.cycleOn | utilisée dans les modèles : Activer | public/views-forme.js:198 | public/views-forme.js:195 | à voir | non (V5) |
| S-1780 | (nécessite des données ou un état particulier) | ACT.dashEdit | aucun modèle trouvé par le script (appelée autrement ?) | public/views-home.js:252 |  | à voir | non (V5) |
| S-1781 | (nécessite des données ou un état particulier) | ACT.dashMove | utilisée dans les modèles : ↑ / ↓ | public/views-home.js:261 | public/views-home.js:255, public/views-home.js:255 | à voir | non (V5) |
| S-1782 | (nécessite des données ou un état particulier) | ACT.dashReset | utilisée dans les modèles : Par défaut | public/views-home.js:262 | public/views-home.js:257 | à voir | non (V5) |
| S-1783 | (nécessite des données ou un état particulier) | ACT.dashToggle | utilisée dans les modèles : ✕ / (texte construit par le code) | public/views-home.js:260 | public/views-home.js:255, public/views-home.js:256 | à voir | non (V5) |
| S-1784 | (nécessite des données ou un état particulier) | ACT.dayPlanForm | utilisée dans les modèles : 📋 Planifier une de mes séances | public/views-home.js:391 | public/views-home.js:406 | à voir | non (V5) |
| S-1785 | (nécessite des données ou un état particulier) | ACT.dayRaceForm | utilisée dans les modèles : 🏁 Événement important | public/views-home.js:392 | public/views-home.js:406 | à voir | non (V5) |
| S-1786 | (nécessite des données ou un état particulier) | ACT.demoExit | utilisée dans les modèles : Quitter la démo | public/demo.js:40 | public/demo.js:44 | à voir | non (V5) |
| S-1787 | (nécessite des données ou un état particulier) | ACT.demoStart | utilisée dans les modèles : (texte construit par le code) | public/demo.js:32 | public/app.js:157 | à voir | non (V5) |
| S-1788 | (nécessite des données ou un état particulier) | ACT.duoJoinAsk | aucun modèle trouvé par le script (appelée autrement ?) | public/duo.js:97 |  | à voir | non (V5) |
| S-1789 | (nécessite des données ou un état particulier) | ACT.duoJoinLink | utilisée dans les modèles : Rejoindre la séance | public/duo.js:102 | public/app.js:255 | à voir | non (V5) |
| S-1790 | (nécessite des données ou un état particulier) | ACT.duoOpen | utilisée dans les modèles : (texte construit par le code) | public/duo.js:64 | public/player.js:172 | à voir | non (V5) |
| S-1791 | (nécessite des données ou un état particulier) | ACT.duoStop | utilisée dans les modèles : Arrêter le mode à deux | public/duo.js:80 | public/duo.js:78 | à voir | non (V5) |
| S-1792 | (nécessite des données ou un état particulier) | ACT.dynoConnect | utilisée dans les modèles : 🔗 Connecter | public/views-sports.js:143 | public/views-sports.js:136 | à voir | non (V5) |
| S-1793 | (nécessite des données ou un état particulier) | ACT.dynoGo | utilisée dans les modèles : ▶ Mesurer 7 s | public/views-sports.js:155 | public/views-sports.js:138 | à voir | non (V5) |
| S-1794 | (nécessite des données ou un état particulier) | ACT.dynoSave | utilisée dans les modèles : (texte construit par le code) | public/views-sports.js:160 | public/views-sports.js:139 | à voir | non (V5) |
| S-1795 | (nécessite des données ou un état particulier) | ACT.dynoTare | utilisée dans les modèles : ⚖️ Remettre à zéro | public/views-sports.js:154 | public/views-sports.js:138 | à voir | non (V5) |
| S-1796 | (nécessite des données ou un état particulier) | ACT.egDay | utilisée dans les modèles : (texte construit par le code) | public/views-planning.js:240 | public/views-planning.js:225 | à voir | non (V5) |
| S-1797 | (nécessite des données ou un état particulier) | ACT.egRace | utilisée dans les modèles : (texte construit par le code) | public/views-planning.js:231 | public/views-planning.js:222 | à voir | non (V5) |
| S-1798 | (nécessite des données ou un état particulier) | ACT.egSet | utilisée dans les modèles : (texte construit par le code) / (texte construit par le code) | public/views-planning.js:239 | public/views-planning.js:224, public/views-planning.js:226 | à voir | non (V5) |
| S-1799 | (nécessite des données ou un état particulier) | ACT.envDefault | utilisée dans les modèles : (texte construit par le code) / Par défaut | public/views-profile.js:859 | public/views-home.js:161, public/views-profile.js:791 | à voir | non (V5) |
| S-1800 | (nécessite des données ou un état particulier) | ACT.envDel | utilisée dans les modèles : Supprimer | public/views-profile.js:858 | public/views-profile.js:832 | à voir | non (V5) |
| S-1801 | (nécessite des données ou un état particulier) | ACT.envEdit | utilisée dans les modèles : ✎ Modifier | public/views-profile.js:837 | public/views-profile.js:791 | à voir | non (V5) |
| S-1802 | (nécessite des données ou un état particulier) | ACT.eqReset | utilisée dans les modèles : Tout est disponible | public/views-profile.js:861 | public/views-profile.js:773 | à voir | non (V5) |
| S-1803 | (nécessite des données ou un état particulier) | ACT.eqToggle | utilisée dans les modèles : (texte construit par le code) | public/views-profile.js:860 | public/views-profile.js:773 | à voir | non (V5) |
| S-1804 | (nécessite des données ou un état particulier) | ACT.exAdd | utilisée dans les modèles : ＋ Ajouter un exercice | public/views-library.js:473 | public/views-library.js:338 | à voir | non (V5) |
| S-1805 | (nécessite des données ou un état particulier) | ACT.exDel | utilisée dans les modèles : ✕ | public/views-library.js:372 | public/views-library.js:285 | à voir | non (V5) |
| S-1806 | (nécessite des données ou un état particulier) | ACT.exDown | utilisée dans les modèles : ↓ | public/views-library.js:371 | public/views-library.js:285 | à voir | non (V5) |
| S-1807 | (nécessite des données ou un état particulier) | ACT.exEdit | utilisée dans les modèles : ✎ | public/views-library.js:450 | public/views-library.js:285 | à voir | non (V5) |
| S-1808 | (nécessite des données ou un état particulier) | ACT.exGlobalReset | utilisée dans les modèles : (texte construit par le code) | public/content.js:120 | public/content.js:76 | à voir | non (V5) |
| S-1809 | (nécessite des données ou un état particulier) | ACT.exHide | utilisée dans les modèles : 🙈 Masquer | public/content.js:121 | public/content.js:77 | à voir | non (V5) |
| S-1810 | (nécessite des données ou un état particulier) | ACT.exInfo | utilisée dans les modèles : (texte construit par le code) / ⓘ | public/views-library.js:400 | public/views-library.js:284, public/views-library.js:285 | à voir | non (V5) |
| S-1811 | (nécessite des données ou un état particulier) | ACT.exMineReset | utilisée dans les modèles : ↺ Retirer ma modification | public/content.js:119 | public/content.js:75 | à voir | non (V5) |
| S-1812 | (nécessite des données ou un état particulier) | ACT.exMore | utilisée dans les modèles : Voir les … autres exercices | public/views-library.js:227 | public/views-library.js:667 | à voir | non (V5) |
| S-1813 | (nécessite des données ou un état particulier) | ACT.exNew | utilisée dans les modèles : ✎ Fiche détaillée | public/views-library.js:509 | public/views-library.js:474 | à voir | non (V5) |
| S-1814 | (nécessite des données ou un état particulier) | ACT.exPick | utilisée dans les modèles : (texte construit par le code) / (texte construit par le code) | public/views-library.js:510 | public/views-library.js:505, public/views-library.js:506 | à voir | non (V5) |
| S-1815 | (nécessite des données ou un état particulier) | ACT.exSwap | utilisée dans les modèles : 🔄 / 🔄 | public/views-library.js:517 | public/views-library.js:285, public/views-library.js:285 | à voir | non (V5) |
| S-1816 | (nécessite des données ou un état particulier) | ACT.exSwapDo | utilisée dans les modèles : … | public/views-library.js:525 | public/views-library.js:522 | à voir | non (V5) |
| S-1817 | (nécessite des données ou un état particulier) | ACT.exUp | utilisée dans les modèles : ↑ | public/views-library.js:371 | public/views-library.js:285 | à voir | non (V5) |
| S-1818 | (nécessite des données ou un état particulier) | ACT.exWrite | utilisée dans les modèles : ✍️ Écrire des exercices / ✍️ L’écrire moi-même | public/views-library.js:486 | public/views-library.js:338, public/views-library.js:474 | à voir | non (V5) |
| S-1819 | (nécessite des données ou un état particulier) | ACT.failDrop | utilisée dans les modèles : Abandonner | public/views-settings.js:390 | public/views-settings.js:385 | à voir | non (V5) |
| S-1820 | (nécessite des données ou un état particulier) | ACT.failRetry | utilisée dans les modèles : Réessayer | public/views-settings.js:389 | public/views-settings.js:385 | à voir | non (V5) |
| S-1821 | (nécessite des données ou un état particulier) | ACT.findGo | utilisée dans les modèles : (texte construit par le code) | public/find-ui.js:46 | public/find-ui.js:29 | à voir | non (V5) |
| S-1822 | (nécessite des données ou un état particulier) | ACT.findTry | utilisée dans les modèles : … | public/find-ui.js:38 | public/find-ui.js:26 | à voir | non (V5) |
| S-1823 | (nécessite des données ou un état particulier) | ACT.fingerCancel | utilisée dans les modèles : ✕ Annuler | public/views-climb.js:288 | public/views-climb.js:281 | à voir | non (V5) |
| S-1824 | (nécessite des données ou un état particulier) | ACT.fingerEasy | utilisée dans les modèles : Séance douce | public/views-program.js:41 | public/views-program.js:37 | à voir | non (V5) |
| S-1825 | (nécessite des données ou un état particulier) | ACT.fingerGo | utilisée dans les modèles : Je suis prêt | public/views-climb.js:275 | public/views-climb.js:272 | à voir | non (V5) |
| S-1826 | (nécessite des données ou un état particulier) | ACT.fingerHide | utilisée dans les modèles : Ça va, merci | public/views-program.js:40 | public/views-program.js:37 | à voir | non (V5) |
| S-1827 | (nécessite des données ou un état particulier) | ACT.fingerLoad | utilisée dans les modèles : 🏋️ 10 s avec lest | public/views-climb.js:293 | public/views-climb.js:79 | à voir | non (V5) |
| S-1828 | (nécessite des données ou un état particulier) | ACT.fingerLoadGo | utilisée dans les modèles : ▶ Lancer 10 s | public/views-climb.js:297 | public/views-climb.js:295 | à voir | non (V5) |
| S-1829 | (nécessite des données ou un état particulier) | ACT.fingerStop | utilisée dans les modèles : J’ai lâché | public/views-climb.js:289 | public/views-climb.js:283 | à voir | non (V5) |
| S-1830 | (nécessite des données ou un état particulier) | ACT.fingerTime | utilisée dans les modèles : ⏱ Temps max sur 20 mm | public/views-climb.js:270 | public/views-climb.js:79 | à voir | non (V5) |
| S-1831 | (nécessite des données ou un état particulier) | ACT.formeLight | utilisée dans les modèles : 🧘 Préparer une séance légère | public/views-forme.js:73 | public/views-forme.js:37 | à voir | non (V5) |
| S-1832 | (nécessite des données ou un état particulier) | ACT.formeWhy | utilisée dans les modèles : 🔎 Pourquoi ? | public/views-forme.js:83 | public/views-forme.js:36 | à voir | non (V5) |
| S-1833 | (nécessite des données ou un état particulier) | ACT.gDraftPropose | utilisée dans les modèles : 👥 Proposer à tout le monde | public/views-gen.js:207 | public/views-gen.js:195 | à voir | non (V5) |
| S-1834 | (nécessite des données ou un état particulier) | ACT.gDraftSave | utilisée dans les modèles : Ajouter et sélectionner | public/views-gen.js:197 | public/views-gen.js:194 | à voir | non (V5) |
| S-1835 | (nécessite des données ou un état particulier) | ACT.gFmtDel | utilisée dans les modèles : Supprimer ce format | public/views-gen.js:109 | public/views-gen.js:62 | à voir | non (V5) |
| S-1836 | (nécessite des données ou un état particulier) | ACT.gFmtSave | utilisée dans les modèles : 💾 Garder ce format | public/views-gen.js:92 | public/views-gen.js:62 | à voir | non (V5) |
| S-1837 | (nécessite des données ou un état particulier) | ACT.gPartAdd | utilisée dans les modèles : (texte construit par le code) | public/views-gen.js:88 | public/views-gen.js:60 | à voir | non (V5) |
| S-1838 | (nécessite des données ou un état particulier) | ACT.gPartDel | utilisée dans les modèles : ✕ | public/views-gen.js:87 | public/views-gen.js:58 | à voir | non (V5) |
| S-1839 | (nécessite des données ou un état particulier) | ACT.gPartMin | utilisée dans les modèles : − / + | public/views-gen.js:85 | public/views-gen.js:57, public/views-gen.js:57 | à voir | non (V5) |
| S-1840 | (nécessite des données ou un état particulier) | ACT.gPartUp | utilisée dans les modèles : ↑ | public/views-gen.js:86 | public/views-gen.js:58 | à voir | non (V5) |
| S-1841 | (nécessite des données ou un état particulier) | ACT.gWriteLocal | utilisée dans les modèles : Préparer avec les mots-clés, sur mon appareil | public/views-gen.js:184 | public/views-gen.js:181 | à voir | non (V5) |
| S-1842 | (nécessite des données ou un état particulier) | ACT.gcEdit | utilisée dans les modèles : ✏️ Modifier | public/content.js:137 | public/content.js:131 | à voir | non (V5) |
| S-1843 | (nécessite des données ou un état particulier) | ACT.genAgain | utilisée dans les modèles : 🔁 Autre proposition | public/views-library.js:651 | public/views-library.js:648 | à voir | non (V5) |
| S-1844 | (nécessite des données ou un état particulier) | ACT.genDo | utilisée dans les modèles : Générer la séance | public/views-library.js:641 | public/views-library.js:632 | à voir | non (V5) |
| S-1845 | (nécessite des données ou un état particulier) | ACT.genSave | utilisée dans les modèles : … | public/views-library.js:650 | public/views-library.js:648 | à voir | non (V5) |
| S-1846 | (nécessite des données ou un état particulier) | ACT.gfAdd | utilisée dans les modèles : ＋ Ajouter | public/views-goalfinder.js:59 | public/views-goalfinder.js:42 | à voir | non (V5) |
| S-1847 | (nécessite des données ou un état particulier) | ACT.gfDone | utilisée dans les modèles : ✓ Terminé | public/views-goalfinder.js:65 | public/views-goalfinder.js:46 | à voir | non (V5) |
| S-1848 | (nécessite des données ou un état particulier) | ACT.gfStep | utilisée dans les modèles : Continuer › / Plus tard : voir les objectifs possibles › | public/views-goalfinder.js:50 | public/views-goalfinder.js:26, public/views-goalfinder.js:34, public/views-goalfinder.js:35 | à voir | non (V5) |
| S-1849 | (nécessite des données ou un état particulier) | ACT.gfTests | utilisée dans les modèles : (texte construit par le code) | public/views-goalfinder.js:58 | public/views-goalfinder.js:33 | à voir | non (V5) |
| S-1850 | (nécessite des données ou un état particulier) | ACT.gfToggle | utilisée dans les modèles : (texte construit par le code) | public/views-goalfinder.js:51 | public/views-goalfinder.js:25 | à voir | non (V5) |
| S-1851 | (nécessite des données ou un état particulier) | ACT.glReset | utilisée dans les modèles : ↺ Annuler / ↺ Retirer pour tous | public/content.js:262 | public/content.js:230, public/views-profile.js:312 | à voir | non (V5) |
| S-1852 | (nécessite des données ou un état particulier) | ACT.goAccount | utilisée dans les modèles : 👀 Invité | public/app.js:145 | public/app.js:62 | à voir | non (V5) |
| S-1853 | (nécessite des données ou un état particulier) | ACT.goCarnet | aucun modèle trouvé par le script (appelée autrement ?) | public/views-home.js:153 |  | à voir | non (V5) |
| S-1854 | (nécessite des données ou un état particulier) | ACT.goLib | aucun modèle trouvé par le script (appelée autrement ?) | public/views-home.js:152 |  | à voir | non (V5) |
| S-1855 | (nécessite des données ou un état particulier) | ACT.goProfile | utilisée dans les modèles : ＋ Objectif / Carte | public/views-home.js:91 | public/views-home.js:196, public/views-home.js:209 | à voir | non (V5) |
| S-1856 | (nécessite des données ou un état particulier) | ACT.goProgress | utilisée dans les modèles : Détails / Mois | public/views-home.js:234 | public/views-home.js:192, public/views-home.js:226 | à voir | non (V5) |
| S-1857 | (nécessite des données ou un état particulier) | ACT.goProgressTop | aucun modèle trouvé par le script (appelée autrement ?) | public/views-home.js:155 |  | à voir | non (V5) |
| S-1858 | (nécessite des données ou un état particulier) | ACT.goSync | utilisée dans les modèles : (texte construit par le code) | public/app.js:144 | public/app.js:65 | à voir | non (V5) |
| S-1859 | (nécessite des données ou un état particulier) | ACT.goalBack | utilisée dans les modèles : ‹ Objectifs | public/views-profile.js:636 | public/views-profile.js:626 | à voir | non (V5) |
| S-1860 | (nécessite des données ou un état particulier) | ACT.goalDel | utilisée dans les modèles : 🗑 Supprimer | public/views-profile.js:673 | public/views-profile.js:632 | à voir | non (V5) |
| S-1861 | (nécessite des données ou un état particulier) | ACT.goalDone | utilisée dans les modèles : 🏆 Oui ! / 🏆 J’ai réussi | public/views-profile.js:648 | public/views-profile.js:630, public/views-profile.js:631 | à voir | non (V5) |
| S-1862 | (nécessite des données ou un état particulier) | ACT.goalEdit | utilisée dans les modèles : ✎ Modifier | public/views-profile.js:640 | public/views-profile.js:632 | à voir | non (V5) |
| S-1863 | (nécessite des données ou un état particulier) | ACT.goalFilter | utilisée dans les modèles : ‹ Objectifs en cours / ‹ Objectifs en cours | public/views-profile.js:592 | public/views-profile.js:366, public/views-profile.js:367 | à voir | non (V5) |
| S-1864 | (nécessite des données ou un état particulier) | ACT.goalFromText | aucun modèle trouvé par le script (appelée autrement ?) | public/views-profile.js:500 |  | à voir | non (V5) |
| S-1865 | (nécessite des données ou un état particulier) | ACT.goalLocal | utilisée dans les modèles : Préparer la fiche sur mon appareil | public/views-profile.js:529 | public/views-profile.js:497 | à voir | non (V5) |
| S-1866 | (nécessite des données ou un état particulier) | ACT.goalNewFrom | utilisée dans les modèles : ＋ Un autre objectif | public/views-profile.js:671 | public/views-profile.js:668 | à voir | non (V5) |
| S-1867 | (nécessite des données ou un état particulier) | ACT.goalNewFull | aucun modèle trouvé par le script (appelée autrement ?) | public/views-profile.js:595 |  | à voir | non (V5) |
| S-1868 | (nécessite des données ou un état particulier) | ACT.goalNext | utilisée dans les modèles : ➡️ Objectif suivant | public/views-profile.js:664 | public/views-profile.js:631 | à voir | non (V5) |
| S-1869 | (nécessite des données ou un état particulier) | ACT.goalNextAdd | utilisée dans les modèles : (texte construit par le code) | public/views-profile.js:670 | public/views-profile.js:667 | à voir | non (V5) |
| S-1870 | (nécessite des données ou un état particulier) | ACT.goalOpen | utilisée dans les modèles : (texte construit par le code) / (texte construit par le code) | public/views-profile.js:639 | public/views-home.js:196, public/views-profile.js:143, public/views-profile.js:368 | à voir | non (V5) |
| S-1871 | (nécessite des données ou un état particulier) | ACT.goalStatus | utilisée dans les modèles : 📦 Archiver / ↩️ Réactiver | public/views-profile.js:672 | public/views-profile.js:632, public/views-profile.js:632 | à voir | non (V5) |
| S-1872 | (nécessite des données ou un état particulier) | ACT.goalStratGo | utilisée dans les modèles : Créer une séance avec ce chemin | public/views-profile.js:711 | public/views-profile.js:709 | à voir | non (V5) |
| S-1873 | (nécessite des données ou un état particulier) | ACT.goalTrain | utilisée dans les modèles : 🎯 Séance pour cet objectif | public/views-profile.js:642 | public/views-profile.js:631 | à voir | non (V5) |
| S-1874 | (nécessite des données ou un état particulier) | ACT.goalsDoneAll | utilisée dans les modèles : Voir les … | public/views-profile.js:390 | public/views-profile.js:388 | à voir | non (V5) |
| S-1875 | (nécessite des données ou un état particulier) | ACT.groupJoinAsk | aucun modèle trouvé par le script (appelée autrement ?) | public/views-group.js:70 |  | à voir | non (V5) |
| S-1876 | (nécessite des données ou un état particulier) | ACT.groupJoinLink | utilisée dans les modèles : Rejoindre la séance | public/views-group.js:75 | public/app.js:250 | à voir | non (V5) |
| S-1877 | (nécessite des données ou un état particulier) | ACT.groupMenu | aucun modèle trouvé par le script (appelée autrement ?) | public/views-group.js:77 |  | à voir | non (V5) |
| S-1878 | (nécessite des données ou un état particulier) | ACT.groupNew | utilisée dans les modèles : (texte construit par le code) / 👥 À plusieurs | public/views-group.js:41 | public/views-group.js:83, public/views-group.js:84 | à voir | non (V5) |
| S-1879 | (nécessite des données ou un état particulier) | ACT.groupPick | aucun modèle trouvé par le script (appelée autrement ?) | public/views-group.js:82 |  | à voir | non (V5) |
| S-1880 | (nécessite des données ou un état particulier) | ACT.groupTimer | aucun modèle trouvé par le script (appelée autrement ?) | public/views-group.js:48 |  | à voir | non (V5) |
| S-1881 | (nécessite des données ou un état particulier) | ACT.grpClose | aucun modèle trouvé par le script (appelée autrement ?) | public/views-group.js:149 |  | à voir | non (V5) |
| S-1882 | (nécessite des données ou un état particulier) | ACT.grpEq | utilisée dans les modèles : − / ＋ | public/views-group.js:127 | public/views-group.js:170, public/views-group.js:170 | à voir | non (V5) |
| S-1883 | (nécessite des données ou un état particulier) | ACT.grpFormat | aucun modèle trouvé par le script (appelée autrement ?) | public/views-group.js:126 |  | à voir | non (V5) |
| S-1884 | (nécessite des données ou un état particulier) | ACT.grpIvOn | utilisée dans les modèles : En intervalles | public/views-group.js:178 | public/views-group.js:172 | à voir | non (V5) |
| S-1885 | (nécessite des données ou un état particulier) | ACT.grpNext | utilisée dans les modèles : ⏭ Étape suivante | public/views-group.js:139 | public/views-group.js:193 | à voir | non (V5) |
| S-1886 | (nécessite des données ou un état particulier) | ACT.grpPause | utilisée dans les modèles : … | public/views-group.js:137 | public/views-group.js:193 | à voir | non (V5) |
| S-1887 | (nécessite des données ou un état particulier) | ACT.grpSave | utilisée dans les modèles : 💾 Enregistrer dans mon historique | public/views-group.js:143 | public/views-group.js:199 | à voir | non (V5) |
| S-1888 | (nécessite des données ou un état particulier) | ACT.grpShare | utilisée dans les modèles : 📤 Envoyer le lien | public/views-group.js:150 | public/views-group.js:164 | à voir | non (V5) |
| S-1889 | (nécessite des données ou un état particulier) | ACT.grpStart | utilisée dans les modèles : ▶ Lancer pour tout le monde | public/views-group.js:130 | public/views-group.js:176 | à voir | non (V5) |
| S-1890 | (nécessite des données ou un état particulier) | ACT.grpStop | utilisée dans les modèles : … / … | public/views-group.js:141 | public/views-group.js:162, public/views-group.js:185 | à voir | non (V5) |
| S-1891 | (nécessite des données ou un état particulier) | ACT.guestBack | utilisée dans les modèles : ‹ Revenir au mode invité | public/app.js:180 | public/app.js:166 | à voir | non (V5) |
| S-1892 | (nécessite des données ou un état particulier) | ACT.guestLogin | utilisée dans les modèles : J’ai déjà un compte / J’ai déjà un compte | public/app.js:181 | public/views-settings.js:110, public/views-settings.js:122 | à voir | non (V5) |
| S-1893 | (nécessite des données ou un état particulier) | ACT.guestQuit | utilisée dans les modèles : Quitter le mode invité / Quitter le mode invité | public/views-settings.js:210 | public/views-settings.js:110, public/views-settings.js:122 | à voir | non (V5) |
| S-1894 | (nécessite des données ou un état particulier) | ACT.guestStart | utilisée dans les modèles : 👀 Essayer sans compte / Essayer sans compte | public/app.js:174 | public/app.js:157, public/app.js:271 | à voir | non (V5) |
| S-1895 | (nécessite des données ou un état particulier) | ACT.guestUpgrade | utilisée dans les modèles : Créer mon compte / Créer mon compte | public/app.js:179 | public/views-library.js:735, public/views-profile.js:899, public/views-settings.js:79 | à voir | non (V5) |
| S-1896 | (nécessite des données ou un état particulier) | ACT.gwKind | utilisée dans les modèles : (texte construit par le code) / ‹ Autre type d’objectif | public/views-goalwizard.js:80 | public/views-goalwizard.js:70, public/views-goalwizard.js:74 | à voir | non (V5) |
| S-1897 | (nécessite des données ou un état particulier) | ACT.gwMetric | utilisée dans les modèles : (texte construit par le code) | public/views-goalwizard.js:87 | public/views-goalwizard.js:56 | à voir | non (V5) |
| S-1898 | (nécessite des données ou un état particulier) | ACT.gwSave | utilisée dans les modèles : ✓ Enregistrer l’objectif | public/views-goalwizard.js:97 | public/views-goalwizard.js:77 | à voir | non (V5) |
| S-1899 | (nécessite des données ou un état particulier) | ACT.gwSet | utilisée dans les modèles : (texte construit par le code) / (texte construit par le code) | public/views-goalwizard.js:86 | public/views-goalwizard.js:42, public/views-goalwizard.js:48, public/views-goalwizard.js:51 | à voir | non (V5) |
| S-1900 | (nécessite des données ou un état particulier) | ACT.gxEdit | utilisée dans les modèles : ✏️ Modifier | public/content.js:100 | public/content.js:74 | à voir | non (V5) |
| S-1901 | (nécessite des données ou un état particulier) | ACT.gymBookAll | utilisée dans les modèles : Voir les … exercices | public/views-gym.js:92 | public/views-gym.js:48 | à voir | non (V5) |
| S-1902 | (nécessite des données ou un état particulier) | ACT.gymCreate | utilisée dans les modèles : (texte construit par le code) | public/views-gym.js:62 | public/views-gym.js:22 | à voir | non (V5) |
| S-1903 | (nécessite des données ou un état particulier) | ACT.gymEq | utilisée dans les modèles : (texte construit par le code) | public/views-gym.js:78 | public/views-gym.js:75 | à voir | non (V5) |
| S-1904 | (nécessite des données ou un état particulier) | ACT.gymGo | utilisée dans les modèles : ▶ Lancer | public/views-gym.js:90 | public/views-gym.js:42 | à voir | non (V5) |
| S-1905 | (nécessite des données ou un état particulier) | ACT.gymKeep | utilisée dans les modèles : 💾 Garder | public/views-gym.js:91 | public/views-gym.js:42 | à voir | non (V5) |
| S-1906 | (nécessite des données ou un état particulier) | ACT.gymMachines | utilisée dans les modèles : (texte construit par le code) | public/views-gym.js:69 | public/views-gym.js:30 | à voir | non (V5) |
| S-1907 | (nécessite des données ou un état particulier) | ACT.gymMf | utilisée dans les modèles : (texte construit par le code) | public/views-gym.js:86 | public/views-gym.js:36 | à voir | non (V5) |
| S-1908 | (nécessite des données ou un état particulier) | ACT.gymPick | utilisée dans les modèles : (texte construit par le code) | public/views-gym.js:68 | public/views-gym.js:28 | à voir | non (V5) |
| S-1909 | (nécessite des données ou un état particulier) | ACT.gymPreset | utilisée dans les modèles : … | public/views-gym.js:79 | public/views-gym.js:74 | à voir | non (V5) |
| S-1910 | (nécessite des données ou un état particulier) | ACT.gymReset | utilisée dans les modèles : ↺ Exercices du départ | public/views-gym.js:88 | public/views-gym.js:41 | à voir | non (V5) |
| S-1911 | (nécessite des données ou un état particulier) | ACT.gymSet | utilisée dans les modèles : (texte construit par le code) / (texte construit par le code) | public/views-gym.js:81 | public/views-gym.js:32, public/views-gym.js:33, public/views-gym.js:34 | à voir | non (V5) |
| S-1912 | (nécessite des données ou un état particulier) | ACT.gymSetup | utilisée dans les modèles : ⚙️ | public/views-gym.js:93 | public/views-gym.js:47 | à voir | non (V5) |
| S-1913 | (nécessite des données ou un état particulier) | ACT.gymSwap | utilisée dans les modèles : 🔄 | public/views-gym.js:87 | public/views-gym.js:39 | à voir | non (V5) |
| S-1914 | (nécessite des données ou un état particulier) | ACT.habitNo | utilisée dans les modèles : Non / Non | public/views-home.js:251 | public/views-home.js:216, public/views-profile.js:870 | à voir | non (V5) |
| S-1915 | (nécessite des données ou un état particulier) | ACT.habitYes | utilisée dans les modèles : Oui / Oui | public/views-home.js:242 | public/views-home.js:216, public/views-profile.js:870 | à voir | non (V5) |
| S-1916 | (nécessite des données ou un état particulier) | ACT.healthFix | utilisée dans les modèles : (texte construit par le code) | public/views-studio.js:283 | public/views-studio.js:280 | à voir | non (V5) |
| S-1917 | (nécessite des données ou un état particulier) | ACT.hintGo | utilisée dans les modèles : (texte construit par le code) | public/nav.js:36 | public/nav.js:34 | à voir | non (V5) |
| S-1918 | (nécessite des données ou un état particulier) | ACT.hintOff | utilisée dans les modèles : ✕ | public/nav.js:53 | public/nav.js:34 | à voir | non (V5) |
| S-1919 | (nécessite des données ou un état particulier) | ACT.histDel | utilisée dans les modèles : 🗑 Supprimer | public/views-progress.js:129 | public/views-progress.js:111 | à voir | non (V5) |
| S-1920 | (nécessite des données ou un état particulier) | ACT.histEdit | utilisée dans les modèles : ✎ Ressenti / note | public/views-progress.js:127 | public/views-progress.js:111 | à voir | non (V5) |
| S-1921 | (nécessite des données ou un état particulier) | ACT.histOpen | utilisée dans les modèles : (texte construit par le code) / Séance | public/views-progress.js:96 | public/views-profile.js:794, public/views-progress.js:156, public/views-progress.js:161 | à voir | non (V5) |
| S-1922 | (nécessite des données ou un état particulier) | ACT.histRedo | utilisée dans les modèles : (texte construit par le code) | public/views-progress.js:98 | public/views-progress.js:111 | à voir | non (V5) |
| S-1923 | (nécessite des données ou un état particulier) | ACT.holdAdd | utilisée dans les modèles : (texte construit par le code) | public/views-climb.js:236 | public/views-climb.js:210 | à voir | non (V5) |
| S-1924 | (nécessite des données ou un état particulier) | ACT.holdType | utilisée dans les modèles : (texte construit par le code) | public/views-climb.js:228 | public/views-climb.js:211 | à voir | non (V5) |
| S-1925 | (nécessite des données ou un état particulier) | ACT.holdUndo | utilisée dans les modèles : ↶ Annuler la dernière | public/views-climb.js:243 | public/views-climb.js:213 | à voir | non (V5) |
| S-1926 | (nécessite des données ou un état particulier) | ACT.homeSimple | utilisée dans les modèles : ‹ Revenir à l’accueil simple | public/views-home.js:71 | public/views-home.js:100 | à voir | non (V5) |
| S-1927 | (nécessite des données ou un état particulier) | ACT.hoursCopy | utilisée dans les modèles : Copier lundi sur tous les jours | public/views-profile.js:839 | public/views-profile.js:829 | à voir | non (V5) |
| S-1928 | (nécessite des données ou un état particulier) | ACT.icalCopy | utilisée dans les modèles : 📋 Copier le lien | public/views-planning.js:292 | public/views-planning.js:287 | à voir | non (V5) |
| S-1929 | (nécessite des données ou un état particulier) | ACT.icalNew | utilisée dans les modèles : … | public/views-planning.js:291 | public/views-planning.js:288 | à voir | non (V5) |
| S-1930 | (nécessite des données ou un état particulier) | ACT.icalOff | utilisée dans les modèles : Couper l’abonnement | public/views-planning.js:293 | public/views-planning.js:288 | à voir | non (V5) |
| S-1931 | (nécessite des données ou un état particulier) | ACT.icalSelect | utilisée dans les modèles : (texte construit par le code) | public/views-planning.js:294 | public/views-planning.js:287 | à voir | non (V5) |
| S-1932 | (nécessite des données ou un état particulier) | ACT.iconCreateSave | utilisée dans les modèles : (texte construit par le code) | public/app-icons.js:200 | public/app-icons.js:140 | à voir | non (V5) |
| S-1933 | (nécessite des données ou un état particulier) | ACT.iconCreatorClose | utilisée dans les modèles : Fermer | public/app-icons.js:150 | public/app-icons.js:129 | à voir | non (V5) |
| S-1934 | (nécessite des données ou un état particulier) | ACT.iconCreatorStep | utilisée dans les modèles : Précédent / Suivant | public/app-icons.js:151 | public/app-icons.js:141, public/app-icons.js:141 | à voir | non (V5) |
| S-1935 | (nécessite des données ou un état particulier) | ACT.iconPreset | utilisée dans les modèles : (texte construit par le code) | public/app-icons.js:152 | public/app-icons.js:134 | à voir | non (V5) |
| S-1936 | (nécessite des données ou un état particulier) | ACT.iconSavedDelete | utilisée dans les modèles : … | public/app-icons.js:188 | public/app-icons.js:177 | à voir | non (V5) |
| S-1937 | (nécessite des données ou un état particulier) | ACT.iconSavedUse | utilisée dans les modèles : Utiliser | public/app-icons.js:182 | public/app-icons.js:177 | à voir | non (V5) |
| S-1938 | (nécessite des données ou un état particulier) | ACT.iconUploadAbort | utilisée dans les modèles : Abandonner cet envoi | public/app-icons.js:196 | public/app-icons.js:178 | à voir | non (V5) |
| S-1939 | (nécessite des données ou un état particulier) | ACT.ideaPick | utilisée dans les modèles : 📍 Choisir l’endroit à changer | public/content.js:551 | public/content.js:510 | à voir | non (V5) |
| S-1940 | (nécessite des données ou un état particulier) | ACT.ideaPlaceDel | utilisée dans les modèles : ✕ | public/content.js:519 | public/content.js:509 | à voir | non (V5) |
| S-1941 | (nécessite des données ou un état particulier) | ACT.ideaVote | utilisée dans les modèles : … | public/views-community.js:39 | public/views-community.js:35 | à voir | non (V5) |
| S-1942 | (nécessite des données ou un état particulier) | ACT.impSave | utilisée dans les modèles : Enregistrer cette séance | public/views-library.js:582 | public/views-library.js:577 | à voir | non (V5) |
| S-1943 | (nécessite des données ou un état particulier) | ACT.impactHide | utilisée dans les modèles : Masquer | public/views-home.js:151 | public/views-home.js:121 | à voir | non (V5) |
| S-1944 | (nécessite des données ou un état particulier) | ACT.importSave | utilisée dans les modèles : Ajouter à mon historique | public/views-sports.js:264 | public/views-sports.js:242 | à voir | non (V5) |
| S-1945 | (nécessite des données ou un état particulier) | ACT.installCopy | utilisée dans les modèles : 🔗 Copier le lien | public/views-setup.js:344 | public/views-setup.js:337 | à voir | non (V5) |
| S-1946 | (nécessite des données ou un état particulier) | ACT.installHelp | utilisée dans les modèles : ‹ Retour | public/views-setup.js:343 | public/views-setup.js:346 | à voir | non (V5) |
| S-1947 | (nécessite des données ou un état particulier) | ACT.installShare | utilisée dans les modèles : ⬆️ Envoyer le lien | public/views-setup.js:348 | public/views-setup.js:337 | à voir | non (V5) |
| S-1948 | (nécessite des données ou un état particulier) | ACT.interfaceSet | aucun modèle trouvé par le script (appelée autrement ?) | public/views-experience.js:14 |  | à voir | non (V5) |
| S-1949 | (nécessite des données ou un état particulier) | ACT.jMore | utilisée dans les modèles : (texte construit par le code) | public/views-progress.js:166 | public/views-progress.js:163 | à voir | non (V5) |
| S-1950 | (nécessite des données ou un état particulier) | ACT.jnoteDel | utilisée dans les modèles : Supprimer la note | public/views-progress.js:174 | public/views-progress.js:171 | à voir | non (V5) |
| S-1951 | (nécessite des données ou un état particulier) | ACT.jnoteEdit | utilisée dans les modèles : ✎ | public/views-progress.js:167 | public/views-progress.js:157 | à voir | non (V5) |
| S-1952 | (nécessite des données ou un état particulier) | ACT.labDel | utilisée dans les modèles : Supprimer | public/views-progress.js:226 | public/views-progress.js:198 | à voir | non (V5) |
| S-1953 | (nécessite des données ou un état particulier) | ACT.labDraft | utilisée dans les modèles : (texte construit par le code) | public/views-studio.js:257 | public/views-studio.js:241 | à voir | non (V5) |
| S-1954 | (nécessite des données ou un état particulier) | ACT.labEdit | utilisée dans les modèles : ✎ Mettre à jour | public/views-progress.js:219 | public/views-progress.js:198 | à voir | non (V5) |
| S-1955 | (nécessite des données ou un état particulier) | ACT.layAs | utilisée dans les modèles : … | public/layout.js:159 | public/layout.js:148 | à voir | non (V5) |
| S-1956 | (nécessite des données ou un état particulier) | ACT.layBack | utilisée dans les modèles : Continuer | public/layout.js:200 | public/layout.js:96 | à voir | non (V5) |
| S-1957 | (nécessite des données ou un état particulier) | ACT.layColor | utilisée dans les modèles : … | public/layout.js:160 | public/layout.js:151 | à voir | non (V5) |
| S-1958 | (nécessite des données ou un état particulier) | ACT.layEdit | utilisée dans les modèles : (texte construit par le code) | public/layout.js:156 | public/layout.js:103 | à voir | non (V5) |
| S-1959 | (nécessite des données ou un état particulier) | ACT.layEditHome | aucun modèle trouvé par le script (appelée autrement ?) | public/views-home.js:164 |  | à voir | non (V5) |
| S-1960 | (nécessite des données ou un état particulier) | ACT.layMove | utilisée dans les modèles : ↑ / ↓ | public/layout.js:158 | public/layout.js:147, public/layout.js:147 | à voir | non (V5) |
| S-1961 | (nécessite des données ou un état particulier) | ACT.layPick | utilisée dans les modèles : … | public/layout.js:191 | public/layout.js:149 | à voir | non (V5) |
| S-1962 | (nécessite des données ou un état particulier) | ACT.layPreview | utilisée dans les modèles : 👁 Aperçu | public/layout.js:199 | public/layout.js:152 | à voir | non (V5) |
| S-1963 | (nécessite des données ou un état particulier) | ACT.layQuit | utilisée dans les modèles : ✕ Quitter / ✕ Quitter | public/layout.js:195 | public/layout.js:98, public/layout.js:152 | à voir | non (V5) |
| S-1964 | (nécessite des données ou un état particulier) | ACT.laySave | utilisée dans les modèles : Enregistrer / ✓ Enregistrer | public/layout.js:201 | public/layout.js:96, public/layout.js:152 | à voir | non (V5) |
| S-1965 | (nécessite des données ou un état particulier) | ACT.laySel | utilisée dans les modèles : (texte construit par le code) | public/layout.js:161 | public/layout.js:145 | à voir | non (V5) |
| S-1966 | (nécessite des données ou un état particulier) | ACT.letterDel | utilisée dans les modèles : Supprimer / Supprimer | public/views-story.js:115 | public/views-story.js:106, public/views-story.js:113 | à voir | non (V5) |
| S-1967 | (nécessite des données ou un état particulier) | ACT.letterRead | utilisée dans les modèles : (texte construit par le code) | public/views-story.js:101 | public/views-story.js:87 | à voir | non (V5) |
| S-1968 | (nécessite des données ou un état particulier) | ACT.libInfoOpt | utilisée dans les modèles : ⓘ | public/views-library.js:399 | public/views-library.js:382 | à voir | non (V5) |
| S-1969 | (nécessite des données ou un état particulier) | ACT.libKeep | utilisée dans les modèles : Copier dans mes exercices | public/views-library.js:701 | public/views-library.js:694 | à voir | non (V5) |
| S-1970 | (nécessite des données ou un état particulier) | ACT.linkAdapt | utilisée dans les modèles : (texte construit par le code) | public/app.js:282 | public/app.js:270 | à voir | non (V5) |
| S-1971 | (nécessite des données ou un état particulier) | ACT.linkClose | utilisée dans les modèles : … | public/app.js:275 | public/app.js:247 | à voir | non (V5) |
| S-1972 | (nécessite des données ou un état particulier) | ACT.linkLogin | utilisée dans les modèles : … / … | public/app.js:274 | public/app.js:251, public/app.js:256, public/app.js:256 | à voir | non (V5) |
| S-1973 | (nécessite des données ou un état particulier) | ACT.linkPlay | utilisée dans les modèles : ▶ Faire maintenant | public/app.js:288 | public/app.js:270 | à voir | non (V5) |
| S-1974 | (nécessite des données ou un état particulier) | ACT.linkSave | utilisée dans les modèles : 💾 Garder | public/app.js:276 | public/app.js:270 | à voir | non (V5) |
| S-1975 | (nécessite des données ou un état particulier) | ACT.loopClose | utilisée dans les modèles : OK | public/views-home.js:165 | public/views-home.js:62 | à voir | non (V5) |
| S-1976 | (nécessite des données ou un état particulier) | ACT.lpPool | utilisée dans les modèles : (texte construit par le code) | public/views-sports.js:218 | public/views-sports.js:212 | à voir | non (V5) |
| S-1977 | (nécessite des données ou un état particulier) | ACT.lpReset | utilisée dans les modèles : Recommencer | public/views-sports.js:221 | public/views-sports.js:215 | à voir | non (V5) |
| S-1978 | (nécessite des données ou un état particulier) | ACT.lpSave | utilisée dans les modèles : 💾 Enregistrer la séance | public/views-sports.js:222 | public/views-sports.js:215 | à voir | non (V5) |
| S-1979 | (nécessite des données ou un état particulier) | ACT.lpTap | utilisée dans les modèles : (texte construit par le code) | public/views-sports.js:219 | public/views-sports.js:213 | à voir | non (V5) |
| S-1980 | (nécessite des données ou un état particulier) | ACT.lpUndo | utilisée dans les modèles : ↶ Annuler | public/views-sports.js:220 | public/views-sports.js:215 | à voir | non (V5) |
| S-1981 | (nécessite des données ou un état particulier) | ACT.lvlDel | utilisée dans les modèles : ✕ | public/views-profile.js:340 | public/views-profile.js:330 | à voir | non (V5) |
| S-1982 | (nécessite des données ou un état particulier) | ACT.lvlMove | utilisée dans les modèles : ↑ / ↓ | public/views-profile.js:339 | public/views-profile.js:330, public/views-profile.js:330 | à voir | non (V5) |
| S-1983 | (nécessite des données ou un état particulier) | ACT.mHistory | utilisée dans les modèles : (texte construit par le code) | public/views-profile.js:440 | public/views-profile.js:409 | à voir | non (V5) |
| S-1984 | (nécessite des données ou un état particulier) | ACT.maintDisallow | utilisée dans les modèles : Retirer | public/views-maintenance.js:100 | public/views-maintenance.js:95 | à voir | non (V5) |
| S-1985 | (nécessite des données ou un état particulier) | ACT.maintNotify | utilisée dans les modèles : Me prévenir quand le site est disponible | public/views-maintenance.js:45 | public/views-maintenance.js:37 | à voir | non (V5) |
| S-1986 | (nécessite des données ou un état particulier) | ACT.maintNotifyCancel | utilisée dans les modèles : Annuler | public/views-maintenance.js:55 | public/views-maintenance.js:36 | à voir | non (V5) |
| S-1987 | (nécessite des données ou un état particulier) | ACT.maintNotifyNow | utilisée dans les modèles : Les prévenir maintenant | public/views-maintenance.js:99 | public/views-maintenance.js:91 | à voir | non (V5) |
| S-1988 | (nécessite des données ou un état particulier) | ACT.maintReload | utilisée dans les modèles : Réessayer | public/views-maintenance.js:97 | public/views-maintenance.js:82 | à voir | non (V5) |
| S-1989 | (nécessite des données ou un état particulier) | ACT.maintStop | utilisée dans les modèles : Arrêter la maintenance et prévenir les membres / Arrêter sans notification | public/views-maintenance.js:98 | public/views-maintenance.js:86, public/views-maintenance.js:87 | à voir | non (V5) |
| S-1990 | (nécessite des données ou un état particulier) | ACT.mediaDel | utilisée dans les modèles : ✕ | public/views-progress.js:125 | public/views-progress.js:117 | à voir | non (V5) |
| S-1991 | (nécessite des données ou un état particulier) | ACT.mediaLink | utilisée dans les modèles : 🎬 Lien vidéo | public/views-progress.js:123 | public/views-progress.js:118 | à voir | non (V5) |
| S-1992 | (nécessite des données ou un état particulier) | ACT.mediaNote | utilisée dans les modèles : 📝 Note | public/views-progress.js:124 | public/views-progress.js:118 | à voir | non (V5) |
| S-1993 | (nécessite des données ou un état particulier) | ACT.mediaView | utilisée dans les modèles : Voir | public/views-progress.js:126 | public/views-progress.js:156 | à voir | non (V5) |
| S-1994 | (nécessite des données ou un état particulier) | ACT.memorySet | utilisée dans les modèles : … | public/views-experience.js:39 | public/views-experience.js:37 | à voir | non (V5) |
| S-1995 | (nécessite des données ou un état particulier) | ACT.mergeBack | utilisée dans les modèles : ‹ | public/views-library.js:269 | public/views-library.js:264 | à voir | non (V5) |
| S-1996 | (nécessite des données ou un état particulier) | ACT.mergeBest | utilisée dans les modèles : (texte construit par le code) | public/views-library.js:262 | public/views-library.js:244 | à voir | non (V5) |
| S-1997 | (nécessite des données ou un état particulier) | ACT.mergeCoach | utilisée dans les modèles : 💬 Demander au coach | public/views-library.js:270 | public/views-library.js:267 | à voir | non (V5) |
| S-1998 | (nécessite des données ou un état particulier) | ACT.mergeGo | utilisée dans les modèles : (texte construit par le code) | public/views-library.js:257 | public/views-library.js:251 | à voir | non (V5) |
| S-1999 | (nécessite des données ou un état particulier) | ACT.mergeOpen | utilisée dans les modèles : 🔀 Fusionner des séances / (texte construit par le code) | public/views-library.js:253 | public/views-library.js:130, public/views-library.js:265 | à voir | non (V5) |
| S-2000 | (nécessite des données ou un état particulier) | ACT.mergeOrder | utilisée dans les modèles : ↕️ Mettre dans l’ordre conseillé | public/views-library.js:255 | public/views-library.js:248 | à voir | non (V5) |
| S-2001 | (nécessite des données ou un état particulier) | ACT.mergePick | utilisée dans les modèles : (texte construit par le code) | public/views-library.js:254 | public/views-library.js:245 | à voir | non (V5) |
| S-2002 | (nécessite des données ou un état particulier) | ACT.metricArchive | utilisée dans les modèles : Archiver | public/views-profile.js:232 | public/views-profile.js:225 | à voir | non (V5) |
| S-2003 | (nécessite des données ou un état particulier) | ACT.metricEdit | utilisée dans les modèles : ✎ | public/views-profile.js:228 | public/views-profile.js:253 | à voir | non (V5) |
| S-2004 | (nécessite des données ou un état particulier) | ACT.missDrop | utilisée dans les modèles : ✕ | public/views-planning.js:71 | public/views-planning.js:67 | à voir | non (V5) |
| S-2005 | (nécessite des données ou un état particulier) | ACT.missMove | utilisée dans les modèles : Décaler au … | public/views-planning.js:70 | public/views-planning.js:67 | à voir | non (V5) |
| S-2006 | (nécessite des données ou un état particulier) | ACT.muscleDays | aucun modèle trouvé par le script (appelée autrement ?) | public/views-progress.js:89 |  | à voir | non (V5) |
| S-2007 | (nécessite des données ou un état particulier) | ACT.navBack | utilisée dans les modèles : ‹ … | public/nav.js:22 | public/nav.js:20 | à voir | non (V5) |
| S-2008 | (nécessite des données ou un état particulier) | ACT.navDrop | utilisée dans les modèles : ✕ | public/nav.js:23 | public/nav.js:20 | à voir | non (V5) |
| S-2009 | (nécessite des données ou un état particulier) | ACT.notDone | utilisée dans les modèles : ✗ Pas faite | public/views-home.js:411 | public/views-home.js:401 | à voir | non (V5) |
| S-2010 | (nécessite des données ou un état particulier) | ACT.nothingPlanned | utilisée dans les modèles : ⚡ Je n’ai rien prévu : 3 questions | public/views-home.js:135 | public/views-home.js:176 | à voir | non (V5) |
| S-2011 | (nécessite des données ou un état particulier) | ACT.notifAllSeen | utilisée dans les modèles : ✓ Tout marquer comme vu | public/inbox.js:84 | public/inbox.js:69 | à voir | non (V5) |
| S-2012 | (nécessite des données ou un état particulier) | ACT.notifSeen | utilisée dans les modèles : ↺ Non vue / ✓ Vu | public/inbox.js:83 | public/inbox.js:63, public/inbox.js:63 | à voir | non (V5) |
| S-2013 | (nécessite des données ou un état particulier) | ACT.notifSettings | utilisée dans les modèles : Réglages | public/inbox.js:86 | public/inbox.js:68 | à voir | non (V5) |
| S-2014 | (nécessite des données ou un état particulier) | ACT.npGo | utilisée dans les modèles : ▶ Préparer ma séance | public/views-home.js:139 | public/views-home.js:133 | à voir | non (V5) |
| S-2015 | (nécessite des données ou un état particulier) | ACT.npSet | utilisée dans les modèles : (texte construit par le code) / (texte construit par le code) | public/views-home.js:138 | public/views-home.js:129, public/views-home.js:130, public/views-home.js:131 | à voir | non (V5) |
| S-2016 | (nécessite des données ou un état particulier) | ACT.openSeance | utilisée dans les modèles : Ouvrir | public/views-library.js:276 | public/views-library.js:146 | à voir | non (V5) |
| S-2017 | (nécessite des données ou un état particulier) | ACT.pAdj | utilisée dans les modèles : − / + | (non définie) | public/player.js:180, public/player.js:180 | à voir | non (V5) |
| S-2018 | (nécessite des données ou un état particulier) | ACT.pBig | utilisée dans les modèles : Aa Grand | (non définie) | public/player.js:172 | à voir | non (V5) |
| S-2019 | (nécessite des données ou un état particulier) | ACT.pDiscard | utilisée dans les modèles : Ne pas enregistrer | (non définie) | public/player.js:256 | à voir | non (V5) |
| S-2020 | (nécessite des données ou un état particulier) | ACT.pFeel | utilisée dans les modèles : … … | (non définie) | public/player.js:224 | à voir | non (V5) |
| S-2021 | (nécessite des données ou un état particulier) | ACT.pGo | utilisée dans les modèles : (texte construit par le code) | (non définie) | public/player.js:201 | à voir | non (V5) |
| S-2022 | (nécessite des données ou un état particulier) | ACT.pHands | utilisée dans les modèles : (texte construit par le code) | (non définie) | public/player.js:313 | à voir | non (V5) |
| S-2023 | (nécessite des données ou un état particulier) | ACT.pHr | utilisée dans les modèles : … | (non définie) | public/player.js:172 | à voir | non (V5) |
| S-2024 | (nécessite des données ou un état particulier) | ACT.pHurt | utilisée dans les modèles : (texte construit par le code) | (non définie) | public/player.js:307 | à voir | non (V5) |
| S-2025 | (nécessite des données ou un état particulier) | ACT.pHurtStop | utilisée dans les modèles : ⏹ Arrêter la séance | (non définie) | public/player.js:345 | à voir | non (V5) |
| S-2026 | (nécessite des données ou un état particulier) | ACT.pHurtZone | utilisée dans les modèles : (texte construit par le code) | (non définie) | public/player.js:344 | à voir | non (V5) |
| S-2027 | (nécessite des données ou un état particulier) | ACT.pNote | utilisée dans les modèles : (texte construit par le code) | (non définie) | public/player.js:311 | à voir | non (V5) |
| S-2028 | (nécessite des données ou un état particulier) | ACT.pPause | utilisée dans les modèles : … | (non définie) | public/player.js:177 | à voir | non (V5) |
| S-2029 | (nécessite des données ou un état particulier) | ACT.pQuit | utilisée dans les modèles : ✕ Terminer | (non définie) | public/player.js:171 | à voir | non (V5) |
| S-2030 | (nécessite des données ou un état particulier) | ACT.pRed | utilisée dans les modèles : (texte construit par le code) | (non définie) | public/player.js:312 | à voir | non (V5) |
| S-2031 | (nécessite des données ou un état particulier) | ACT.pRestAdd | utilisée dans les modèles : + 30 s | (non définie) | public/player.js:225 | à voir | non (V5) |
| S-2032 | (nécessite des données ou un état particulier) | ACT.pRestSkip | utilisée dans les modèles : Passer le repos | (non définie) | public/player.js:225 | à voir | non (V5) |
| S-2033 | (nécessite des données ou un état particulier) | ACT.pResume | utilisée dans les modèles : ▶ Reprendre | public/player.js:387 | public/player.js:385 | à voir | non (V5) |
| S-2034 | (nécessite des données ou un état particulier) | ACT.pResumeDrop | utilisée dans les modèles : Oublier | public/player.js:397 | public/player.js:385 | à voir | non (V5) |
| S-2035 | (nécessite des données ou un état particulier) | ACT.pSave | utilisée dans les modèles : 💾 Enregistrer | (non définie) | public/player.js:256 | à voir | non (V5) |
| S-2036 | (nécessite des données ou un état particulier) | ACT.pSetup | utilisée dans les modèles : (texte construit par le code) | (non définie) | public/player.js:310 | à voir | non (V5) |
| S-2037 | (nécessite des données ou un état particulier) | ACT.pSkip | utilisée dans les modèles : Passer ⏭ | (non définie) | public/player.js:171 | à voir | non (V5) |
| S-2038 | (nécessite des données ou un état particulier) | ACT.pSkipWarm | utilisée dans les modèles : Passer | (non définie) | public/player.js:174 | à voir | non (V5) |
| S-2039 | (nécessite des données ou un état particulier) | ACT.pSwap | utilisée dans les modèles : (texte construit par le code) | (non définie) | public/player.js:309 | à voir | non (V5) |
| S-2040 | (nécessite des données ou un état particulier) | ACT.pSwapTo | utilisée dans les modèles : (texte construit par le code) | (non définie) | public/player.js:324 | à voir | non (V5) |
| S-2041 | (nécessite des données ou un état particulier) | ACT.pTime | utilisée dans les modèles : (texte construit par le code) | (non définie) | public/player.js:308 | à voir | non (V5) |
| S-2042 | (nécessite des données ou un état particulier) | ACT.pTimeGo | utilisée dans les modèles : (texte construit par le code) | (non définie) | public/player.js:355 | à voir | non (V5) |
| S-2043 | (nécessite des données ou un état particulier) | ACT.pTools | utilisée dans les modèles : ⋯ Outils | (non définie) | public/player.js:172 | à voir | non (V5) |
| S-2044 | (nécessite des données ou un état particulier) | ACT.pVoice | utilisée dans les modèles : … | (non définie) | public/player.js:172 | à voir | non (V5) |
| S-2045 | (nécessite des données ou un état particulier) | ACT.pWorkDone | utilisée dans les modèles : ✓ Terminer la série | (non définie) | public/player.js:199 | à voir | non (V5) |
| S-2046 | (nécessite des données ou un état particulier) | ACT.paceRace | utilisée dans les modèles : 🎯 Préparer une course à une date | public/views-sports.js:206 | public/views-sports.js:201 | à voir | non (V5) |
| S-2047 | (nécessite des données ou un état particulier) | ACT.painDel | utilisée dans les modèles : 🗑 | public/views-forme.js:135 | public/views-forme.js:133 | à voir | non (V5) |
| S-2048 | (nécessite des données ou un état particulier) | ACT.painHealed | utilisée dans les modèles : ✓ C’est passé | public/views-forme.js:140 | public/views-forme.js:132 | à voir | non (V5) |
| S-2049 | (nécessite des données ou un état particulier) | ACT.painTap | utilisée dans les modèles : ……… | public/views-forme.js:99 | public/anatomy.js:92 | à voir | non (V5) |
| S-2050 | (nécessite des données ou un état particulier) | ACT.painZone | utilisée dans les modèles : (texte construit par le code) / (texte construit par le code) | public/views-forme.js:122 | public/views-forme.js:39, public/views-forme.js:148 | à voir | non (V5) |
| S-2051 | (nécessite des données ou un état particulier) | ACT.partAdd | utilisée dans les modèles : ＋ | public/views-library.js:386 | public/views-library.js:382 | à voir | non (V5) |
| S-2052 | (nécessite des données ou un état particulier) | ACT.partOpts | utilisée dans les modèles : 🧭 Options / 🧭 Options | public/views-library.js:385 | public/views-library.js:292, public/views-library.js:301 | à voir | non (V5) |
| S-2053 | (nécessite des données ou un état particulier) | ACT.partReorder | utilisée dans les modèles : ↕️ Mettre dans l’ordre conseillé | public/views-library.js:392 | public/views-library.js:379 | à voir | non (V5) |
| S-2054 | (nécessite des données ou un état particulier) | ACT.pathSeance | utilisée dans les modèles : Créer la séance de ce chemin | public/views-profile.js:698 | public/views-profile.js:696 | à voir | non (V5) |
| S-2055 | (nécessite des données ou un état particulier) | ACT.pauseEnd | utilisée dans les modèles : … / ▶ Reprendre | public/views-planning.js:198 | public/views-planning.js:190, public/views-planning.js:205 | à voir | non (V5) |
| S-2056 | (nécessite des données ou un état particulier) | ACT.perfDel | utilisée dans les modèles : ✕ / ✕ | public/views-profile.js:297 | public/views-profile.js:256, public/views-profile.js:306 | à voir | non (V5) |
| S-2057 | (nécessite des données ou un état particulier) | ACT.perfEdit | utilisée dans les modèles : ✎ / ✎ | public/views-profile.js:282 | public/views-profile.js:256, public/views-profile.js:306, public/views-profile.js:444 | à voir | non (V5) |
| S-2058 | (nécessite des données ou un état particulier) | ACT.persDel | utilisée dans les modèles : Supprimer | public/views-library.js:705 | public/views-library.js:703 | à voir | non (V5) |
| S-2059 | (nécessite des données ou un état particulier) | ACT.persEdit | utilisée dans les modèles : ✎ Modifier | public/views-library.js:704 | public/views-library.js:703 | à voir | non (V5) |
| S-2060 | (nécessite des données ou un état particulier) | ACT.persInfo | utilisée dans les modèles : Voir | public/views-library.js:703 | public/views-library.js:666 | à voir | non (V5) |
| S-2061 | (nécessite des données ou un état particulier) | ACT.persNew | utilisée dans les modèles : ＋ Nouveau | public/views-library.js:702 | public/views-library.js:666 | à voir | non (V5) |
| S-2062 | (nécessite des données ou un état particulier) | ACT.persShare | utilisée dans les modèles : Proposer à la commune | public/views-library.js:706 | public/views-library.js:703 | à voir | non (V5) |
| S-2063 | (nécessite des données ou un état particulier) | ACT.photoCompare | utilisée dans les modèles : ↔️ Comparer les 2 photos | public/views-story.js:230 | public/views-story.js:206 | à voir | non (V5) |
| S-2064 | (nécessite des données ou un état particulier) | ACT.photoDel | utilisée dans les modèles : Retirer la photo | public/views-climb.js:244 | public/views-climb.js:213 | à voir | non (V5) |
| S-2065 | (nécessite des données ou un état particulier) | ACT.photoFilter | utilisée dans les modèles : (texte construit par le code) | public/views-story.js:209 | public/views-story.js:202 | à voir | non (V5) |
| S-2066 | (nécessite des données ou un état particulier) | ACT.photoPick | utilisée dans les modèles : (texte construit par le code) | public/views-story.js:211 | public/views-story.js:205 | à voir | non (V5) |
| S-2067 | (nécessite des données ou un état particulier) | ACT.photoPose | utilisée dans les modèles : (texte construit par le code) | public/views-story.js:208 | public/views-story.js:200 | à voir | non (V5) |
| S-2068 | (nécessite des données ou un état particulier) | ACT.photoShow | utilisée dans les modèles : … | public/views-story.js:210 | public/views-story.js:203 | à voir | non (V5) |
| S-2069 | (nécessite des données ou un état particulier) | ACT.pickAim | utilisée dans les modèles : 🎯 Viser | public/content.js:553 | public/content.js:547 | à voir | non (V5) |
| S-2070 | (nécessite des données ou un état particulier) | ACT.pickCancel | utilisée dans les modèles : Annuler / Annuler | public/content.js:555 | public/content.js:547, public/content.js:548 | à voir | non (V5) |
| S-2071 | (nécessite des données ou un état particulier) | ACT.pickNav | utilisée dans les modèles : Changer de page | public/content.js:552 | public/content.js:548 | à voir | non (V5) |
| S-2072 | (nécessite des données ou un état particulier) | ACT.pickOk | utilisée dans les modèles : ✓ Joindre | public/content.js:556 | public/content.js:545 | à voir | non (V5) |
| S-2073 | (nécessite des données ou un état particulier) | ACT.pickOther | utilisée dans les modèles : Autre | public/content.js:554 | public/content.js:545 | à voir | non (V5) |
| S-2074 | (nécessite des données ou un état particulier) | ACT.pjGrade | aucun modèle trouvé par le script (appelée autrement ?) | public/views-climb.js:183 |  | à voir | non (V5) |
| S-2075 | (nécessite des données ou un état particulier) | ACT.pjKind | aucun modèle trouvé par le script (appelée autrement ?) | public/views-climb.js:182 |  | à voir | non (V5) |
| S-2076 | (nécessite des données ou un état particulier) | ACT.pjSave | utilisée dans les modèles : … | public/views-climb.js:185 | public/views-climb.js:176 | à voir | non (V5) |
| S-2077 | (nécessite des données ou un état particulier) | ACT.placeBack | utilisée dans les modèles : ‹ | public/views-profile.js:798 | public/views-profile.js:783 | à voir | non (V5) |
| S-2078 | (nécessite des données ou un état particulier) | ACT.placeLog | utilisée dans les modèles : 🧗 Noter un bloc / une voie ici | public/views-profile.js:800 | public/views-profile.js:790 | à voir | non (V5) |
| S-2079 | (nécessite des données ou un état particulier) | ACT.placeOpen | utilisée dans les modèles : (texte construit par le code) | public/views-profile.js:797 | public/views-profile.js:770 | à voir | non (V5) |
| S-2080 | (nécessite des données ou un état particulier) | ACT.placeTrain | utilisée dans les modèles : ✨ Créer une séance ici | public/views-profile.js:799 | public/views-profile.js:790 | à voir | non (V5) |
| S-2081 | (nécessite des données ou un état particulier) | ACT.planSeance | utilisée dans les modèles : 📅 Planifier / 📅 Planifier | public/views-home.js:419 | public/views-library.js:146, public/views-library.js:340 | à voir | non (V5) |
| S-2082 | (nécessite des données ou un état particulier) | ACT.play | utilisée dans les modèles : ▶ Lancer / ▶ … … | public/views-library.js:277 | public/views-agenda.js:37, public/views-express.js:36, public/views-home.js:174 | à voir | non (V5) |
| S-2083 | (nécessite des données ou un état particulier) | ACT.prefSet | utilisée dans les modèles : 👍 / ✗ | public/views-profile.js:877 | public/views-profile.js:869, public/views-profile.js:869, public/views-profile.js:876 | à voir | non (V5) |
| S-2084 | (nécessite des données ou un état particulier) | ACT.prio | utilisée dans les modèles : − / ＋ | public/views-library.js:634 | public/views-library.js:626, public/views-library.js:626, public/views-library.js:626 | à voir | non (V5) |
| S-2085 | (nécessite des données ou un état particulier) | ACT.progClose | utilisée dans les modèles : Archiver / Arrêter le programme | public/views-program.js:91 | public/views-program.js:23, public/views-program.js:88 | à voir | non (V5) |
| S-2086 | (nécessite des données ou un état particulier) | ACT.progDetails | utilisée dans les modèles : 📊 Voir tous mes chiffres | public/views-progress.js:233 | public/views-progress.js:230 | à voir | non (V5) |
| S-2087 | (nécessite des données ou un état particulier) | ACT.progGo | utilisée dans les modèles : (texte construit par le code) / (texte construit par le code) | public/views-program.js:105 | public/views-program.js:101, public/views-program.js:102, public/views-program.js:103 | à voir | non (V5) |
| S-2088 | (nécessite des données ou un état particulier) | ACT.progOpen | utilisée dans les modèles : Voir | public/views-program.js:80 | public/views-program.js:24 | à voir | non (V5) |
| S-2089 | (nécessite des données ou un état particulier) | ACT.progPlay | utilisée dans les modèles : ▶ / ▶ C’est parti | public/views-program.js:94 | public/views-home.js:403, public/views-program.js:29, public/views-program.js:29 | à voir | non (V5) |
| S-2090 | (nécessite des données ou un état particulier) | ACT.progRecalc | aucun modèle trouvé par le script (appelée autrement ?) | public/views-planning.js:256 |  | à voir | non (V5) |
| S-2091 | (nécessite des données ou un état particulier) | ACT.progShift | utilisée dans les modèles : … / (texte construit par le code) | public/views-program.js:90 | public/views-program.js:28, public/views-program.js:88 | à voir | non (V5) |
| S-2092 | (nécessite des données ou un état particulier) | ACT.progSimple | utilisée dans les modèles : ‹ Revenir au résumé simple | public/views-progress.js:234 | public/views-progress.js:71 | à voir | non (V5) |
| S-2093 | (nécessite des données ou un état particulier) | ACT.progressPhotoDel | utilisée dans les modèles : Supprimer | public/views-story.js:238 | public/views-story.js:235 | à voir | non (V5) |
| S-2094 | (nécessite des données ou un état particulier) | ACT.projArchive | utilisée dans les modèles : … | public/views-climb.js:250 | public/views-climb.js:226 | à voir | non (V5) |
| S-2095 | (nécessite des données ou un état particulier) | ACT.projDel | utilisée dans les modèles : Supprimer | public/views-climb.js:251 | public/views-climb.js:226 | à voir | non (V5) |
| S-2096 | (nécessite des données ou un état particulier) | ACT.projDone | utilisée dans les modèles : ✓ Réussi / ✓ Réussi ! | public/views-climb.js:195 | public/views-climb.js:52, public/views-climb.js:225 | à voir | non (V5) |
| S-2097 | (nécessite des données ou un état particulier) | ACT.projOpen | utilisée dans les modèles : (texte construit par le code) / (texte construit par le code) | public/views-climb.js:205 | public/views-climb.js:50, public/views-profile.js:383 | à voir | non (V5) |
| S-2098 | (nécessite des données ou un état particulier) | ACT.projSecAdd | utilisée dans les modèles : ＋ | public/views-climb.js:232 | public/views-climb.js:220 | à voir | non (V5) |
| S-2099 | (nécessite des données ou un état particulier) | ACT.projTrain | utilisée dans les modèles : ✨ Séance ciblée pour ce projet | public/views-climb.js:235 | public/views-climb.js:224 | à voir | non (V5) |
| S-2100 | (nécessite des données ou un état particulier) | ACT.projTry | utilisée dans les modèles : ＋1 essai / ＋1 essai | public/views-climb.js:194 | public/views-climb.js:52, public/views-climb.js:225 | à voir | non (V5) |
| S-2101 | (nécessite des données ou un état particulier) | ACT.projWhy | utilisée dans les modèles : (texte construit par le code) | public/views-climb.js:234 | public/views-climb.js:223 | à voir | non (V5) |
| S-2102 | (nécessite des données ou un état particulier) | ACT.propBack | utilisée dans les modèles : Revenir à l’idée | public/content.js:357 | public/content.js:353 | à voir | non (V5) |
| S-2103 | (nécessite des données ou un état particulier) | ACT.propDo | utilisée dans les modèles : … / Refuser | public/views-settings.js:631 | public/views-settings.js:625, public/views-settings.js:625 | à voir | non (V5) |
| S-2104 | (nécessite des données ou un état particulier) | ACT.propEditPlace | utilisée dans les modèles : ✏️ Modifier pour tout le monde / ✏️ Modifier | public/content.js:359 | public/content.js:336, public/content.js:353 | à voir | non (V5) |
| S-2105 | (nécessite des données ou un état particulier) | ACT.propOpen | utilisée dans les modèles : Voir et décider / 📍 Voir et décider | public/content.js:323 | public/inbox.js:62, public/views-settings.js:625 | à voir | non (V5) |
| S-2106 | (nécessite des données ou un état particulier) | ACT.propSee | utilisée dans les modèles : 👁 Voir l’endroit | public/content.js:356 | public/content.js:336 | à voir | non (V5) |
| S-2107 | (nécessite des données ou un état particulier) | ACT.propose | utilisée dans les modèles : 💡 Proposer à tout le monde / 💡 Proposer comme séance prête | public/content.js:294 | public/content.js:287, public/views-library.js:342 | à voir | non (V5) |
| S-2108 | (nécessite des données ou un état particulier) | ACT.pubCopy | utilisée dans les modèles : Enregistrer dans mes séances / Enregistrer | public/views-profile.js:950 | public/app.js:241, public/views-profile.js:928 | à voir | non (V5) |
| S-2109 | (nécessite des données ou un état particulier) | ACT.pubDel | utilisée dans les modèles : Retirer / Retirer | public/views-profile.js:949 | public/views-profile.js:917, public/views-profile.js:918 | à voir | non (V5) |
| S-2110 | (nécessite des données ou un état particulier) | ACT.pubGlobal | utilisée dans les modèles : 🌍 Pour tout le monde | public/content.js:289 | public/content.js:286 | à voir | non (V5) |
| S-2111 | (nécessite des données ou un état particulier) | ACT.pubLogin | utilisée dans les modèles : Se connecter / Se connecter pour l’enregistrer | public/app.js:289 | public/app.js:234, public/app.js:241 | à voir | non (V5) |
| S-2112 | (nécessite des données ou un état particulier) | ACT.pubView | utilisée dans les modèles : Voir | public/app.js:290 | public/app.js:241 | à voir | non (V5) |
| S-2113 | (nécessite des données ou un état particulier) | ACT.pwDay | utilisée dans les modèles : … | public/views-program.js:67 | public/views-program.js:52 | à voir | non (V5) |
| S-2114 | (nécessite des données ou un état particulier) | ACT.pwSave | utilisée dans les modèles : Créer le programme | public/views-program.js:68 | public/views-program.js:57 | à voir | non (V5) |
| S-2115 | (nécessite des données ou un état particulier) | ACT.pwSet | utilisée dans les modèles : … … / … | public/views-program.js:66 | public/views-program.js:49, public/views-program.js:50, public/views-program.js:51 | à voir | non (V5) |
| S-2116 | (nécessite des données ou un état particulier) | ACT.qAns | utilisée dans les modèles : … | (non définie) | public/player.js:250 | à voir | non (V5) |
| S-2117 | (nécessite des données ou un état particulier) | ACT.qAnswer | utilisée dans les modèles : … / 🤷 Je ne sais pas | public/views-setup.js:385 | public/views-setup.js:356, public/views-setup.js:356 | à voir | non (V5) |
| S-2118 | (nécessite des données ou un état particulier) | ACT.qDiff | utilisée dans les modèles : … | (non définie) | public/player.js:244 | à voir | non (V5) |
| S-2119 | (nécessite des données ou un état particulier) | ACT.qFelt | utilisée dans les modèles : … | (non définie) | public/player.js:246 | à voir | non (V5) |
| S-2120 | (nécessite des données ou un état particulier) | ACT.qLater | utilisée dans les modèles : Plus tard | public/views-setup.js:366 | public/views-setup.js:358 | à voir | non (V5) |
| S-2121 | (nécessite des données ou un état particulier) | ACT.qLike | utilisée dans les modèles : … | (non définie) | public/player.js:249 | à voir | non (V5) |
| S-2122 | (nécessite des données ou un état particulier) | ACT.qPick | utilisée dans les modèles : … / … | (non définie) | public/player.js:247, public/player.js:248 | à voir | non (V5) |
| S-2123 | (nécessite des données ou un état particulier) | ACT.quickAi | utilisée dans les modèles : Essayer avec l’assistant | public/views-agenda.js:158 | public/views-agenda.js:85 | à voir | non (V5) |
| S-2124 | (nécessite des données ou un état particulier) | ACT.quickRemove | utilisée dans les modèles : Retirer cette activité | public/views-agenda.js:91 | public/views-agenda.js:79 | à voir | non (V5) |
| S-2125 | (nécessite des données ou un état particulier) | ACT.quickRestore | utilisée dans les modèles : Annuler le retrait | public/views-agenda.js:98 | public/views-agenda.js:96 | à voir | non (V5) |
| S-2126 | (nécessite des données ou un état particulier) | ACT.recapOpen | utilisée dans les modèles : … / 📸 Mon bilan du mois en image | public/views-motiv.js:48 | public/views-motiv.js:54, public/views-progress.js:67 | à voir | non (V5) |
| S-2127 | (nécessite des données ou un état particulier) | ACT.recapSave | utilisée dans les modèles : Télécharger | public/views-motiv.js:93 | public/views-motiv.js:56 | à voir | non (V5) |
| S-2128 | (nécessite des données ou un état particulier) | ACT.recapShare | utilisée dans les modèles : Partager | public/views-motiv.js:88 | public/views-motiv.js:56 | à voir | non (V5) |
| S-2129 | (nécessite des données ou un état particulier) | ACT.reinstallDone | utilisée dans les modèles : C’est fait | public/views-setup.js:306 | public/views-setup.js:304 | à voir | non (V5) |
| S-2130 | (nécessite des données ou un état particulier) | ACT.remCheck | utilisée dans les modèles : 🩺 Vérifier cet appareil | public/reminders.js:42 | public/reminders.js:56 | à voir | non (V5) |
| S-2131 | (nécessite des données ou un état particulier) | ACT.remDay | utilisée dans les modèles : … | public/reminders.js:77 | public/reminders.js:51 | à voir | non (V5) |
| S-2132 | (nécessite des données ou un état particulier) | ACT.remTest | utilisée dans les modèles : Envoyer une notification de test | public/reminders.js:82 | public/reminders.js:56 | à voir | non (V5) |
| S-2133 | (nécessite des données ou un état particulier) | ACT.reportPrint | utilisée dans les modèles : 🖨️ Imprimer ou enregistrer en PDF | public/views-story.js:177 | public/views-story.js:166 | à voir | non (V5) |
| S-2134 | (nécessite des données ou un état particulier) | ACT.reviewHide | utilisée dans les modèles : Masquer | public/views-planning.js:277 | public/views-planning.js:275 | à voir | non (V5) |
| S-2135 | (nécessite des données ou un état particulier) | ACT.rmPick | utilisée dans les modèles : (texte construit par le code) | public/views-sports.js:179 | public/views-sports.js:175 | à voir | non (V5) |
| S-2136 | (nécessite des données ou un état particulier) | ACT.roDel | utilisée dans les modèles : Supprimer cette phase | public/views-routines.js:73 | public/views-routines.js:58 | à voir | non (V5) |
| S-2137 | (nécessite des données ou un état particulier) | ACT.roEdit | utilisée dans les modèles : (texte construit par le code) | public/views-routines.js:61 | public/views-routines.js:23 | à voir | non (V5) |
| S-2138 | (nécessite des données ou un état particulier) | ACT.roPreset | utilisée dans les modèles : … … | public/views-routines.js:62 | public/views-routines.js:34 | à voir | non (V5) |
| S-2139 | (nécessite des données ou un état particulier) | ACT.sArchive | utilisée dans les modèles : … | public/views-library.js:403 | public/views-library.js:341 | à voir | non (V5) |
| S-2140 | (nécessite des données ou un état particulier) | ACT.sDelete | utilisée dans les modèles : 🗑 Supprimer cette séance vide / 🗑 Supprimer | public/views-library.js:404 | public/views-library.js:340, public/views-library.js:342 | à voir | non (V5) |
| S-2141 | (nécessite des données ou un état particulier) | ACT.sDup | utilisée dans les modèles : ⧉ Dupliquer | public/views-library.js:401 | public/views-library.js:340 | à voir | non (V5) |
| S-2142 | (nécessite des données ou un état particulier) | ACT.sEquip | utilisée dans les modèles : 🧰 Matériel indisponible | public/views-library.js:531 | public/views-library.js:338 | à voir | non (V5) |
| S-2143 | (nécessite des données ou un état particulier) | ACT.sIntent | utilisée dans les modèles : (texte construit par le code) | public/views-library.js:359 | public/views-library.js:333 | à voir | non (V5) |
| S-2144 | (nécessite des données ou un état particulier) | ACT.sMore | utilisée dans les modèles : ⚙️ Sport, lieu, catégories, intentions, durée | public/views-library.js:345 | public/views-library.js:327 | à voir | non (V5) |
| S-2145 | (nécessite des données ou un état particulier) | ACT.sPublish | utilisée dans les modèles : 🌍 Partager / (texte construit par le code) | public/views-library.js:550 | public/views-library.js:340, public/views-library.js:798 | à voir | non (V5) |
| S-2146 | (nécessite des données ou un état particulier) | ACT.sPublishDo | utilisée dans les modèles : 📚 Bibliothèque commune / 🔗 Lien et QR code | public/views-library.js:560 | public/views-library.js:558, public/views-library.js:558, public/views-library.js:558 | à voir | non (V5) |
| S-2147 | (nécessite des données ou un état particulier) | ACT.sSport | utilisée dans les modèles : (texte construit par le code) | public/views-library.js:353 | public/views-library.js:330 | à voir | non (V5) |
| S-2148 | (nécessite des données ou un état particulier) | ACT.sTag | utilisée dans les modèles : ＋ Autre | public/views-library.js:355 | public/views-library.js:332 | à voir | non (V5) |
| S-2149 | (nécessite des données ou un état particulier) | ACT.sTagNew | aucun modèle trouvé par le script (appelée autrement ?) | public/views-library.js:356 |  | à voir | non (V5) |
| S-2150 | (nécessite des données ou un état particulier) | ACT.sTemplate | utilisée dans les modèles : … | public/views-library.js:402 | public/views-library.js:341 | à voir | non (V5) |
| S-2151 | (nécessite des données ou un état particulier) | ACT.sText | utilisée dans les modèles : 📤 Copier en texte | public/views-library.js:405 | public/views-library.js:342 | à voir | non (V5) |
| S-2152 | (nécessite des données ou un état particulier) | ACT.sWhy | utilisée dans les modèles : ✎ | public/views-library.js:162 | public/views-library.js:154 | à voir | non (V5) |
| S-2153 | (nécessite des données ou un état particulier) | ACT.scopePick | utilisée dans les modèles : Annuler | public/content.js:61 | public/content.js:58 | à voir | non (V5) |
| S-2154 | (nécessite des données ou un état particulier) | ACT.seanceToCatalog | utilisée dans les modèles : 🌍 En faire une séance prête | public/content.js:186 | public/views-library.js:342 | à voir | non (V5) |
| S-2155 | (nécessite des données ou un état particulier) | ACT.searchOpen | utilisée dans les modèles : (texte construit par le code) | public/views-library.js:816 | public/views-library.js:808 | à voir | non (V5) |
| S-2156 | (nécessite des données ou un état particulier) | ACT.seasonClose | utilisée dans les modèles : (texte construit par le code) | public/views-story.js:68 | public/views-story.js:60 | à voir | non (V5) |
| S-2157 | (nécessite des données ou un état particulier) | ACT.seasonGo | utilisée dans les modèles : (texte construit par le code) | public/views-story.js:63 | public/views-story.js:54 | à voir | non (V5) |
| S-2158 | (nécessite des données ou un état particulier) | ACT.seasonStop | utilisée dans les modèles : Arrêter cette saison | public/views-story.js:75 | public/views-story.js:61 | à voir | non (V5) |
| S-2159 | (nécessite des données ou un état particulier) | ACT.selAll | utilisée dans les modèles : Tout | public/views-library.js:192 | public/views-library.js:137 | à voir | non (V5) |
| S-2160 | (nécessite des données ou un état particulier) | ACT.selApply | utilisée dans les modèles : (texte construit par le code) | public/views-library.js:209 | public/views-library.js:206 | à voir | non (V5) |
| S-2161 | (nécessite des données ou un état particulier) | ACT.selArchive | utilisée dans les modèles : … | public/views-library.js:194 | public/views-library.js:137 | à voir | non (V5) |
| S-2162 | (nécessite des données ou un état particulier) | ACT.selBulk | utilisée dans les modèles : 📍 Lieu / 🗂 Catégorie | public/views-library.js:200 | public/views-library.js:137, public/views-library.js:137, public/views-library.js:137 | à voir | non (V5) |
| S-2163 | (nécessite des données ou un état particulier) | ACT.selEnd | utilisée dans les modèles : Terminer | public/views-library.js:190 | public/views-library.js:136 | à voir | non (V5) |
| S-2164 | (nécessite des données ou un état particulier) | ACT.selMerge | utilisée dans les modèles : = 2 && S.sel.length | public/views-library.js:193 | public/views-library.js:137 | à voir | non (V5) |
| S-2165 | (nécessite des données ou un état particulier) | ACT.selStart | utilisée dans les modèles : ☑ Sélectionner plusieurs séances | public/views-library.js:189 | public/views-library.js:138 | à voir | non (V5) |
| S-2166 | (nécessite des données ou un état particulier) | ACT.selTog | utilisée dans les modèles : … | public/views-library.js:191 | public/views-library.js:144 | à voir | non (V5) |
| S-2167 | (nécessite des données ou un état particulier) | ACT.setBloc | utilisée dans les modèles : (texte construit par le code) | public/views-setup.js:159 | public/views-setup.js:80 | à voir | non (V5) |
| S-2168 | (nécessite des données ou un état particulier) | ACT.setBody | aucun modèle trouvé par le script (appelée autrement ?) | public/views-setup.js:161 |  | à voir | non (V5) |
| S-2169 | (nécessite des données ou un état particulier) | ACT.setNsp | utilisée dans les modèles : (texte construit par le code) | public/views-setup.js:158 | public/views-setup.js:77 | à voir | non (V5) |
| S-2170 | (nécessite des données ou un état particulier) | ACT.setupBilan | utilisée dans les modèles : 🩺 Voir ce que l’app sait de ma condition | public/views-setup.js:185 | public/views-setup.js:182 | à voir | non (V5) |
| S-2171 | (nécessite des données ou un état particulier) | ACT.setupFinish | utilisée dans les modèles : ✓ Enregistrer mon profil / Terminer ✓ | public/views-setup.js:173 | public/views-setup.js:100, public/views-setup.js:112 | à voir | non (V5) |
| S-2172 | (nécessite des données ou un état particulier) | ACT.setupPrev | utilisée dans les modèles : ‹ Retour | public/views-setup.js:164 | public/views-setup.js:110 | à voir | non (V5) |
| S-2173 | (nécessite des données ou un état particulier) | ACT.setupSkip | utilisée dans les modèles : Plus tard | public/views-setup.js:283 | public/views-setup.js:279 | à voir | non (V5) |
| S-2174 | (nécessite des données ou un état particulier) | ACT.setupThanks | utilisée dans les modèles : Découvrir l’app | public/views-setup.js:184 | public/views-setup.js:182 | à voir | non (V5) |
| S-2175 | (nécessite des données ou un état particulier) | ACT.sfClear | utilisée dans les modèles : Effacer les filtres / Effacer | public/views-library.js:222 | public/views-library.js:140, public/views-library.js:183 | à voir | non (V5) |
| S-2176 | (nécessite des données ou un état particulier) | ACT.sfDone | utilisée dans les modèles : (texte construit par le code) | public/views-library.js:223 | public/views-library.js:183 | à voir | non (V5) |
| S-2177 | (nécessite des données ou un état particulier) | ACT.sfDrop | utilisée dans les modèles : … ✕ | public/views-library.js:221 | public/views-library.js:135 | à voir | non (V5) |
| S-2178 | (nécessite des données ou un état particulier) | ACT.sfForm | utilisée dans les modèles : (texte construit par le code) | public/views-library.js:219 | public/views-library.js:182 | à voir | non (V5) |
| S-2179 | (nécessite des données ou un état particulier) | ACT.sfGroup | utilisée dans les modèles : (texte construit par le code) | public/views-library.js:186 | public/views-library.js:180 | à voir | non (V5) |
| S-2180 | (nécessite des données ou un état particulier) | ACT.sfSort | utilisée dans les modèles : (texte construit par le code) | public/views-library.js:218 | public/views-library.js:182 | à voir | non (V5) |
| S-2181 | (nécessite des données ou un état particulier) | ACT.sfTog | utilisée dans les modèles : (texte construit par le code) | public/views-library.js:220 | public/views-library.js:175 | à voir | non (V5) |
| S-2182 | (nécessite des données ou un état particulier) | ACT.shCopy | utilisée dans les modèles : Copier le lien | public/share.js:27 | public/share.js:23 | à voir | non (V5) |
| S-2183 | (nécessite des données ou un état particulier) | ACT.shNative | utilisée dans les modèles : Envoyer… | public/share.js:31 | public/share.js:23 | à voir | non (V5) |
| S-2184 | (nécessite des données ou un état particulier) | ACT.shShow | utilisée dans les modèles : QR | public/share.js:26 | public/views-profile.js:918 | à voir | non (V5) |
| S-2185 | (nécessite des données ou un état particulier) | ACT.shareAppCopy | utilisée dans les modèles : 📋 Copier l’adresse / 📋 Copier le lien | public/views-settings.js:73 | public/views-community.js:83, public/views-settings.js:69 | à voir | non (V5) |
| S-2186 | (nécessite des données ou un état particulier) | ACT.shareAppNative | utilisée dans les modèles : 📤 Envoyer le lien | public/views-settings.js:72 | public/views-settings.js:69 | à voir | non (V5) |
| S-2187 | (nécessite des données ou un état particulier) | ACT.shareAppSave | utilisée dans les modèles : (texte construit par le code) | public/views-settings.js:74 | public/views-settings.js:70 | à voir | non (V5) |
| S-2188 | (nécessite des données ou un état particulier) | ACT.sharedCancel | aucun modèle trouvé par le script (appelée autrement ?) | public/views-library.js:778 |  | à voir | non (V5) |
| S-2189 | (nécessite des données ou un état particulier) | ACT.sharedSave | utilisée dans les modèles : 💾 Enregistrer la contribution | public/views-library.js:779 | public/views-library.js:317 | à voir | non (V5) |
| S-2190 | (nécessite des données ou un état particulier) | ACT.shotAsk | utilisée dans les modèles : 🔎 Analyser avec l’assistant | public/shots.js:60 | public/shots.js:57 | à voir | non (V5) |
| S-2191 | (nécessite des données ou un état particulier) | ACT.shotDrop | utilisée dans les modèles : ✕ | public/shots.js:49 | public/shots.js:36 | à voir | non (V5) |
| S-2192 | (nécessite des données ou un état particulier) | ACT.slotDel | utilisée dans les modèles : Supprimer ce créneau | public/views-planning.js:165 | public/views-planning.js:157 | à voir | non (V5) |
| S-2193 | (nécessite des données ou un état particulier) | ACT.slotEdit | utilisée dans les modèles : (texte construit par le code) | public/views-planning.js:150 | public/views-planning.js:131 | à voir | non (V5) |
| S-2194 | (nécessite des données ou un état particulier) | ACT.slotsClear | utilisée dans les modèles : Tout effacer | public/views-planning.js:179 | public/views-planning.js:137 | à voir | non (V5) |
| S-2195 | (nécessite des données ou un état particulier) | ACT.socFollow | utilisée dans les modèles : Suivre | public/views-profile.js:946 | public/views-profile.js:942 | à voir | non (V5) |
| S-2196 | (nécessite des données ou un état particulier) | ACT.socReload | utilisée dans les modèles : Réessayer | public/views-profile.js:930 | public/views-profile.js:902 | à voir | non (V5) |
| S-2197 | (nécessite des données ou un état particulier) | ACT.socRespond | utilisée dans les modèles : Accepter / Refuser | public/views-profile.js:948 | public/views-profile.js:919, public/views-profile.js:919 | à voir | non (V5) |
| S-2198 | (nécessite des données ou un état particulier) | ACT.socUnfollow | utilisée dans les modèles : Ne plus suivre | public/views-profile.js:947 | public/views-profile.js:925 | à voir | non (V5) |
| S-2199 | (nécessite des données ou un état particulier) | ACT.sportSet | utilisée dans les modèles : (texte construit par le code) | public/views-profile.js:197 | public/views-profile.js:191 | à voir | non (V5) |
| S-2200 | (nécessite des données ou un état particulier) | ACT.srcHide | utilisée dans les modèles : Retirer | public/content.js:490 | public/content.js:483 | à voir | non (V5) |
| S-2201 | (nécessite des données ou un état particulier) | ACT.stPlay | utilisée dans les modèles : ▶ / ▶ | public/views-stretch.js:80 | public/views-stretch.js:44, public/views-stretch.js:94 | à voir | non (V5) |
| S-2202 | (nécessite des données ou un état particulier) | ACT.stPlayPlan | utilisée dans les modèles : ▶ Lancer maintenant | public/views-stretch.js:72 | public/views-stretch.js:53 | à voir | non (V5) |
| S-2203 | (nécessite des données ou un état particulier) | ACT.stPrepare | utilisée dans les modèles : ＋ Préparer des étirements pour cette séance | public/views-stretch.js:82 | public/views-stretch.js:97 | à voir | non (V5) |
| S-2204 | (nécessite des données ou un état particulier) | ACT.stQuizPick | utilisée dans les modèles : (texte construit par le code) | public/views-stretch.js:112 | public/views-stretch.js:108 | à voir | non (V5) |
| S-2205 | (nécessite des données ou un état particulier) | ACT.stQuizWhen | utilisée dans les modèles : (texte construit par le code) | public/views-stretch.js:113 | public/views-stretch.js:109 | à voir | non (V5) |
| S-2206 | (nécessite des données ou un état particulier) | ACT.stSave | utilisée dans les modèles : 💾 Enregistrer / 📌 Me la proposer après « … » | public/views-stretch.js:73 | public/views-stretch.js:53, public/views-stretch.js:53 | à voir | non (V5) |
| S-2207 | (nécessite des données ou un état particulier) | ACT.stUnlink | utilisée dans les modèles : ✕ | public/views-stretch.js:83 | public/views-stretch.js:94 | à voir | non (V5) |
| S-2208 | (nécessite des données ou un état particulier) | ACT.startHide | utilisée dans les modèles : ✕ Masquer | public/start.js:20 | public/start.js:18 | à voir | non (V5) |
| S-2209 | (nécessite des données ou un état particulier) | ACT.stravaConnect | utilisée dans les modèles : … | public/views-integrations.js:102 | public/views-integrations.js:70 | à voir | non (V5) |
| S-2210 | (nécessite des données ou un état particulier) | ACT.stravaDisconnect | utilisée dans les modèles : Déconnecter et supprimer les imports Strava / Supprimer les imports Strava | public/views-integrations.js:144 | public/views-integrations.js:68, public/views-integrations.js:72 | à voir | non (V5) |
| S-2211 | (nécessite des données ou un état particulier) | ACT.stravaImport | utilisée dans les modèles : … | public/views-integrations.js:127 | public/views-integrations.js:84 | à voir | non (V5) |
| S-2212 | (nécessite des données ou un état particulier) | ACT.stravaPreview | utilisée dans les modèles : … / Page précédente | public/views-integrations.js:112 | public/views-integrations.js:68, public/views-integrations.js:85, public/views-integrations.js:85 | à voir | non (V5) |
| S-2213 | (nécessite des données ou un état particulier) | ACT.studioCheck | utilisée dans les modèles : Vérifier | public/views-studio.js:122 | public/views-studio.js:116 | à voir | non (V5) |
| S-2214 | (nécessite des données ou un état particulier) | ACT.studioDiscard | utilisée dans les modèles : Abandonner | public/views-studio.js:131 | public/views-studio.js:116 | à voir | non (V5) |
| S-2215 | (nécessite des données ou un état particulier) | ACT.studioEdit | utilisée dans les modèles : ✏️ Modifier | public/views-studio.js:167 | public/views-studio.js:114 | à voir | non (V5) |
| S-2216 | (nécessite des données ou un état particulier) | ACT.studioOpen | utilisée dans les modèles : Relire et publier le brouillon › / le relire dans le Studio | public/views-studio.js:99 | public/views-assistant.js:113, public/views-assistant.js:137, public/views-studio.js:77 | à voir | non (V5) |
| S-2217 | (nécessite des données ou un état particulier) | ACT.studioPublish | utilisée dans les modèles : 🚀 Publier pour tout le monde | public/views-studio.js:123 | public/views-studio.js:116 | à voir | non (V5) |
| S-2218 | (nécessite des données ou un état particulier) | ACT.studioRollback | utilisée dans les modèles : ↩️ Retour arrière | public/views-studio.js:132 | public/views-studio.js:117 | à voir | non (V5) |
| S-2219 | (nécessite des données ou un état particulier) | ACT.studioTools | aucun modèle trouvé par le script (appelée autrement ?) | public/views-studio.js:96 |  | à voir | non (V5) |
| S-2220 | (nécessite des données ou un état particulier) | ACT.studioVersions | utilisée dans les modèles : 🕑 Versions | public/views-studio.js:146 | public/views-studio.js:114 | à voir | non (V5) |
| S-2221 | (nécessite des données ou un état particulier) | ACT.styleArchive | utilisée dans les modèles : Archiver | public/views-profile.js:346 | public/views-profile.js:344 | à voir | non (V5) |
| S-2222 | (nécessite des données ou un état particulier) | ACT.styleEdit | utilisée dans les modèles : (texte construit par le code) | public/views-profile.js:344 | public/views-profile.js:315 | à voir | non (V5) |
| S-2223 | (nécessite des données ou un état particulier) | ACT.styleKind | utilisée dans les modèles : (texte construit par le code) | public/views-sports.js:41 | public/views-sports.js:35 | à voir | non (V5) |
| S-2224 | (nécessite des données ou un état particulier) | ACT.styleTrain | utilisée dans les modèles : Séance pour ça › | public/views-sports.js:42 | public/views-sports.js:39 | à voir | non (V5) |
| S-2225 | (nécessite des données ou un état particulier) | ACT.sumKind | utilisée dans les modèles : (texte construit par le code) | public/views-progress.js:88 | public/views-progress.js:64 | à voir | non (V5) |
| S-2226 | (nécessite des données ou un état particulier) | ACT.sysArchive | utilisée dans les modèles : … | public/views-profile.js:341 | public/views-profile.js:333 | à voir | non (V5) |
| S-2227 | (nécessite des données ou un état particulier) | ACT.sysDelete | utilisée dans les modèles : Supprimer | public/views-profile.js:342 | public/views-profile.js:333 | à voir | non (V5) |
| S-2228 | (nécessite des données ou un état particulier) | ACT.sysEdit | utilisée dans les modèles : ✎ | public/views-profile.js:322 | public/views-profile.js:313 | à voir | non (V5) |
| S-2229 | (nécessite des données ou un état particulier) | ACT.sysFromTpl | utilisée dans les modèles : (texte construit par le code) | public/views-profile.js:320 | public/views-profile.js:319 | à voir | non (V5) |
| S-2230 | (nécessite des données ou un état particulier) | ACT.tabsReset | utilisée dans les modèles : ↺ Remettre la barre d’origine | public/content.js:437 | public/content.js:429 | à voir | non (V5) |
| S-2231 | (nécessite des données ou un état particulier) | ACT.textModeOff | utilisée dans les modèles : Terminer | public/content.js:395 | public/content.js:391 | à voir | non (V5) |
| S-2232 | (nécessite des données ou un état particulier) | ACT.textReset | utilisée dans les modèles : ↺ Remettre l’original | public/content.js:416 | public/content.js:409 | à voir | non (V5) |
| S-2233 | (nécessite des données ou un état particulier) | ACT.timerEvery | utilisée dans les modèles : Toutes les … | public/timer.js:136 | public/timer.js:110 | à voir | non (V5) |
| S-2234 | (nécessite des données ou un état particulier) | ACT.timerFinish | utilisée dans les modèles : ✓ Terminé / ■ Terminé | public/timer.js:319 | public/timer.js:250, public/timer.js:250 | à voir | non (V5) |
| S-2235 | (nécessite des données ou un état particulier) | ACT.timerFmt | utilisée dans les modèles : (texte construit par le code) | public/timer.js:135 | public/timer.js:127 | à voir | non (V5) |
| S-2236 | (nécessite des données ou un état particulier) | ACT.timerLap | utilisée dans les modèles : Tour | public/timer.js:318 | public/timer.js:250 | à voir | non (V5) |
| S-2237 | (nécessite des données ou un état particulier) | ACT.timerMine | utilisée dans les modèles : ▶ | public/timer.js:169 | public/timer.js:125 | à voir | non (V5) |
| S-2238 | (nécessite des données ou un état particulier) | ACT.timerMineDel | utilisée dans les modèles : ✕ | public/timer.js:170 | public/timer.js:125 | à voir | non (V5) |
| S-2239 | (nécessite des données ou un état particulier) | ACT.timerPause | utilisée dans les modèles : … | public/timer.js:320 | public/timer.js:257 | à voir | non (V5) |
| S-2240 | (nécessite des données ou un état particulier) | ACT.timerPreset | utilisée dans les modèles : … … | public/timer.js:139 | public/timer.js:117 | à voir | non (V5) |
| S-2241 | (nécessite des données ou un état particulier) | ACT.timerRound | utilisée dans les modèles : ＋1 tour | public/timer.js:317 | public/timer.js:250 | à voir | non (V5) |
| S-2242 | (nécessite des données ou un état particulier) | ACT.timerSave | utilisée dans les modèles : Ajouter à mon historique | public/timer.js:305 | public/timer.js:303 | à voir | non (V5) |
| S-2243 | (nécessite des données ou un état particulier) | ACT.timerSkip | utilisée dans les modèles : Passer ⏭ | public/timer.js:312 | public/timer.js:252 | à voir | non (V5) |
| S-2244 | (nécessite des données ou un état particulier) | ACT.timerStop | utilisée dans les modèles : ✕ Arrêter | public/timer.js:311 | public/timer.js:252 | à voir | non (V5) |
| S-2245 | (nécessite des données ou un état particulier) | ACT.todayDo | utilisée dans les modèles : Léger / Préparer › | public/views-home.js:236 | public/views-home.js:178, public/views-home.js:178 | à voir | non (V5) |
| S-2246 | (nécessite des données ou un état particulier) | ACT.todayGoal | utilisée dans les modèles : Séance / Séance | public/views-home.js:235 | public/views-home.js:213, public/views-progress.js:184 | à voir | non (V5) |
| S-2247 | (nécessite des données ou un état particulier) | ACT.topProgram | aucun modèle trouvé par le script (appelée autrement ?) | public/views-home.js:157 |  | à voir | non (V5) |
| S-2248 | (nécessite des données ou un état particulier) | ACT.tourEnd | utilisée dans les modèles : ✕ / Terminer | public/tour.js:100 | public/tour.js:49, public/tour.js:53, public/tour.js:54 | à voir | non (V5) |
| S-2249 | (nécessite des données ou un état particulier) | ACT.tourNext | utilisée dans les modèles : Suivant › | public/tour.js:98 | public/tour.js:53 | à voir | non (V5) |
| S-2250 | (nécessite des données ou un état particulier) | ACT.tourPrev | utilisée dans les modèles : ‹ Retour | public/tour.js:99 | public/tour.js:52 | à voir | non (V5) |
| S-2251 | (nécessite des données ou un état particulier) | ACT.tourStart | utilisée dans les modèles : 🧭 Revoir la visite ici | public/views-setup.js:293 | public/views-community.js:83 | à voir | non (V5) |
| S-2252 | (nécessite des données ou un état particulier) | ACT.updLater | utilisée dans les modèles : ✕ | public/app.js:435 | public/app.js:380 | à voir | non (V5) |
| S-2253 | (nécessite des données ou un état particulier) | ACT.updNow | utilisée dans les modèles : Mettre à jour / Mettre à jour maintenant | public/app.js:421 | public/app.js:381, public/app.js:415 | à voir | non (V5) |
| S-2254 | (nécessite des données ou un état particulier) | ACT.updSeen | utilisée dans les modèles : ✕ | public/app.js:387 | public/app.js:382 | à voir | non (V5) |
| S-2255 | (nécessite des données ou un état particulier) | ACT.updWhat | utilisée dans les modèles : 👀 Nouveautés / 👀 Détails | public/app.js:397 | public/app.js:381, public/app.js:383, public/app.js:383 | à voir | non (V5) |
| S-2256 | (nécessite des données ou un état particulier) | ACT.userAccess | utilisée dans les modèles : … | public/views-settings.js:679 | public/views-settings.js:674 | à voir | non (V5) |
| S-2257 | (nécessite des données ou un état particulier) | ACT.userPw | utilisée dans les modèles : 🔑 Nouveau mot de passe | public/views-settings.js:685 | public/views-settings.js:675 | à voir | non (V5) |
| S-2258 | (nécessite des données ou un état particulier) | ACT.userRename | utilisée dans les modèles : ✏️ Renommer | public/views-settings.js:698 | public/views-settings.js:675 | à voir | non (V5) |
| S-2259 | (nécessite des données ou un état particulier) | ACT.userRole | utilisée dans les modèles : … | public/views-settings.js:791 | public/views-settings.js:670 | à voir | non (V5) |
| S-2260 | (nécessite des données ou un état particulier) | ACT.userRoleTog | utilisée dans les modèles : (texte construit par le code) | public/views-settings.js:806 | public/views-settings.js:802 | à voir | non (V5) |
| S-2261 | (nécessite des données ou un état particulier) | ACT.userRoles | utilisée dans les modèles : Rôles | public/views-settings.js:798 | public/views-settings.js:670 | à voir | non (V5) |
| S-2262 | (nécessite des données ou un état particulier) | ACT.userRolesSave | utilisée dans les modèles : Enregistrer | public/views-settings.js:807 | public/views-settings.js:803 | à voir | non (V5) |
| S-2263 | (nécessite des données ou un état particulier) | ACT.verDiff | utilisée dans les modèles : Comparer avec v… | public/views-studio.js:369 | public/views-studio.js:152 | à voir | non (V5) |
| S-2264 | (nécessite des données ou un état particulier) | ACT.verRestore | utilisée dans les modèles : (texte construit par le code) | public/views-studio.js:374 | public/views-studio.js:152 | à voir | non (V5) |
| S-2265 | (nécessite des données ou un état particulier) | ACT.whatN | utilisée dans les modèles : (texte construit par le code) | public/views-profile.js:730 | public/views-profile.js:727 | à voir | non (V5) |
| S-2266 | (nécessite des données ou un état particulier) | ACT.wishNew | utilisée dans les modèles : ＋ Ajouter une envie | public/views-sports.js:51 | public/views-sports.js:49 | à voir | non (V5) |
| S-2267 | (nécessite des données ou un état particulier) | ACT.wishStart | utilisée dans les modèles : Commencer | public/views-sports.js:52 | public/views-sports.js:48 | à voir | non (V5) |
| S-2268 | (nécessite des données ou un état particulier) | ACT.xpGo | utilisée dans les modèles : ▶ Commencer · … min | public/views-express.js:45 | public/views-express.js:32 | à voir | non (V5) |
| S-2269 | (nécessite des données ou un état particulier) | ACT.xpRedo | utilisée dans les modèles : ↻ Refaire ma dernière séance : … | public/views-express.js:53 | public/views-express.js:35 | à voir | non (V5) |
| S-2270 | (nécessite des données ou un état particulier) | ACT.xpSet | utilisée dans les modèles : (texte construit par le code) / (texte construit par le code) | public/views-express.js:44 | public/views-express.js:33, public/views-express.js:34 | à voir | non (V5) |
| S-2271 | (nécessite des données ou un état particulier) | ACT.yearPrint | utilisée dans les modèles : 🖨️ Imprimer ou enregistrer en PDF | public/views-story.js:142 | public/views-story.js:140 | à voir | non (V5) |

## Textes importants

| ID | Chemin actuel | Nom affiché | Ce qu'il fait | Source | Autres endroits qui y mènent / où il apparaît | Qui le voit | Capture |
|---|---|---|---|---|---|---|---|
| S-2272 | #/home | Salut InventaireV1 | Titre | public/views-home.js |  | selon la page | non (V5) |
| S-2273 | #/home | ⚡ Séance express? | Titre | public/views-home.js |  | selon la page | non (V5) |
| S-2274 | #/home | Créer ma séance? | Titre | public/views-home.js |  | selon la page | non (V5) |
| S-2275 | #/progress | Progrès | Titre | public/views-progress.js |  | selon la page | non (V5) |
| S-2276 | #/progress | Ta progression commence ici | Titre | public/views-progress.js |  | selon la page | non (V5) |
| S-2277 | #/progress | 🌟 Mon parcours? | Titre | public/views-progress.js |  | selon la page | non (V5) |
| S-2278 | #/progress | Ce que tes séances ont changé : régularité, volume, records et ce qui progresse (ou pas). | Texte d'aide | public/views-progress.js |  | selon la page | non (V5) |
| S-2279 | #/library | Séances | Titre | public/views-library.js |  | selon la page | non (V5) |
| S-2280 | #/library | Créer une séance, retrouver les tiennes, ou en prendre une toute prête. | Texte d'aide | public/views-library.js |  | selon la page | non (V5) |
| S-2281 | #/profile | Profil | Titre | public/views-profile.js |  | selon la page | non (V5) |
| S-2282 | #/profile | 🧠 Ce que l’app a compris | Titre | public/views-profile.js |  | selon la page | non (V5) |
| S-2283 | #/settings | Paramètres | Titre | public/views-settings.js |  | selon la page | non (V5) |
| S-2284 | #/settings | InventaireV1 · administrateur | Texte d'aide | public/views-settings.js |  | selon la page | non (V5) |
| S-2285 | #/progress/history | 📝 Journal | Titre | public/views-progress.js |  | selon la page | non (V5) |
| S-2286 | #/progress/records | 🏆 Records et mesures | Titre | public/views-progress.js |  | selon la page | non (V5) |
| S-2287 | #/progress/records | Tes chiffres : records, résultats de tests et mesures. Note un résultat quand tu veux : l’ | Texte d'aide | public/views-progress.js |  | selon la page | non (V5) |
| S-2288 | #/progress/analyses | 🔍 Tendances et diagnostics | Titre | public/views-progress.js |  | selon la page | non (V5) |
| S-2289 | #/progress/analyses | 🔍 Diagnostics | Titre | public/views-progress.js |  | selon la page | non (V5) |
| S-2290 | #/progress/analyses | 🧩 Peu travaillé ces 30 jours | Titre | public/views-progress.js |  | selon la page | non (V5) |
| S-2291 | #/progress/lab | 🧪 Lab | Titre | public/views-progress.js |  | selon la page | non (V5) |
| S-2292 | #/home/cal | 📅 Planning | Titre | public/views-home.js |  | selon la page | non (V5) |
| S-2293 | #/home/cal | Ce mois-ci | Titre | public/views-home.js |  | selon la page | non (V5) |
| S-2294 | #/home/cal | Touche un jour pour planifier une séance (avec son heure) ou un événement important. En de | Texte d'aide | public/views-home.js |  | selon la page | non (V5) |
| S-2295 | #/home/setup | Quels sports pratiques-tu ? | Titre | public/views-home.js |  | selon la page | non (V5) |
| S-2296 | #/library/seances | 📋 Mes séances | Titre | public/views-library.js |  | selon la page | non (V5) |
| S-2297 | #/library/common | 🌍 Bibliothèque commune | Titre | public/views-library.js |  | selon la page | non (V5) |
| S-2298 | #/library/import | Coller un texte | Titre | public/views-library.js |  | selon la page | non (V5) |
| S-2299 | #/library/generate | 🎯 Séance sur mesure | Titre | public/views-library.js |  | selon la page | non (V5) |
| S-2300 | #/library/climbplan | ✨ Créer une séance | Titre | public/views-library.js |  | selon la page | non (V5) |
| S-2301 | #/library/stretch | 🧘 Étirements | Titre | public/views-library.js |  | selon la page | non (V5) |
| S-2302 | #/library/search | 🔍 Rechercher | Titre | public/views-library.js |  | selon la page | non (V5) |
| S-2303 | #/library/best | 🏆 Top exercices pour toi | Titre | public/views-library.js |  | selon la page | non (V5) |
| S-2304 | #/library/catalog | 📖 Carnet de séances | Titre | public/views-library.js |  | selon la page | non (V5) |
| S-2305 | #/library/catalog | 🧗 Escalade — bloc | Titre | public/views-library.js |  | selon la page | non (V5) |
| S-2306 | #/library/catalog | 🧗‍♂️ Escalade — voie | Titre | public/views-library.js |  | selon la page | non (V5) |
| S-2307 | #/library/moments | 🧩 Mes phases | Titre | public/views-library.js |  | selon la page | non (V5) |
| S-2308 | #/profile/memory | 🧠 Mémoire d’entraînement | Titre | public/views-profile.js |  | selon la page | non (V5) |
| S-2309 | #/profile/memory | Ce que l’app a compris | Titre | public/views-profile.js |  | selon la page | non (V5) |
| S-2310 | #/profile/bilan | 🩺 Mon bilan physique | Titre | public/views-profile.js |  | selon la page | non (V5) |
| S-2311 | #/profile/bilan | Ce que l’app sait de toi | Titre | public/views-profile.js |  | selon la page | non (V5) |
| S-2312 | #/profile/bilan | 🙂 Rester en forme | Titre | public/views-profile.js |  | selon la page | non (V5) |
| S-2313 | #/profile/analyse | 🔎 Mon analyse | Titre | public/views-profile.js |  | selon la page | non (V5) |
| S-2314 | #/profile/body | 🫀 Mon corps et mes préférences | Titre | public/views-profile.js |  | selon la page | non (V5) |
| S-2315 | #/profile/body | ⚖️ Mon poids | Titre | public/views-profile.js |  | selon la page | non (V5) |
| S-2316 | #/profile/body | 📊 Composition et mensurations | Titre | public/views-profile.js |  | selon la page | non (V5) |
| S-2317 | #/profile/understand | 🔎 Pourquoi ces conseils | Titre | public/views-profile.js |  | selon la page | non (V5) |
| S-2318 | #/profile/map | 🗺️ Mes capacités | Titre | public/views-profile.js |  | selon la page | non (V5) |
| S-2319 | #/profile/map | Activités | Titre | public/views-profile.js |  | selon la page | non (V5) |
| S-2320 | #/profile/map | Carte des capacités | Titre | public/views-profile.js |  | selon la page | non (V5) |
| S-2321 | #/profile/activities | 🏅 Mes sports | Titre | public/views-profile.js |  | selon la page | non (V5) |
| S-2322 | #/profile/activities | Systèmes de cotation | Titre | public/views-profile.js |  | selon la page | non (V5) |
| S-2323 | #/profile/activities | Styles | Titre | public/views-profile.js |  | selon la page | non (V5) |
| S-2324 | #/profile/climbing | 🧗 Carnet | Titre | public/views-profile.js |  | selon la page | non (V5) |
| S-2325 | #/profile/climbing | 🧗 Mon carnet | Titre | public/views-profile.js |  | selon la page | non (V5) |
| S-2326 | #/profile/climbing | Mes blocs et voies | Titre | public/views-profile.js |  | selon la page | non (V5) |
| S-2327 | #/profile/goals | 🎯 Objectifs | Titre | public/views-profile.js |  | selon la page | non (V5) |
| S-2328 | #/profile/goals | 🧭 Trouver mon objectif ? | Titre | public/views-profile.js |  | selon la page | non (V5) |
| S-2329 | #/profile/goals | Ce que je veux en ce moment? | Titre | public/views-profile.js |  | selon la page | non (V5) |
| S-2330 | #/profile/equipment | 📍 Mes lieux | Titre | public/views-profile.js |  | selon la page | non (V5) |
| S-2331 | #/profile/equipment | Indisponible aujourd’hui | Titre | public/views-profile.js |  | selon la page | non (V5) |
| S-2332 | #/profile/public | 🌍 Partage | Titre | public/views-profile.js |  | selon la page | non (V5) |
| S-2333 | #/profile/public | Mon profil public | Titre | public/views-profile.js |  | selon la page | non (V5) |
| S-2334 | #/profile/public | Mes séances publiques | Titre | public/views-profile.js |  | selon la page | non (V5) |
| S-2335 | #/profile/mine | ✍️ Mes ajouts | Titre | public/views-profile.js |  | selon la page | non (V5) |
| S-2336 | #/settings/account | Mon compte | Titre | public/views-settings.js |  | selon la page | non (V5) |
| S-2337 | #/settings/account | 👤 InventaireV1 administrateur | Titre | public/views-settings.js |  | selon la page | non (V5) |
| S-2338 | #/settings/news | Nouveautés et aide | Titre | public/views-settings.js |  | selon la page | non (V5) |
| S-2339 | #/settings/display | Affichage | Titre | public/views-settings.js |  | selon la page | non (V5) |
| S-2340 | #/settings/display | Clair ou sombre | Titre | public/views-settings.js |  | selon la page | non (V5) |
| S-2341 | #/settings/display | Texte et accessibilité | Titre | public/views-settings.js |  | selon la page | non (V5) |
| S-2342 | #/settings/session | Pendant la séance | Titre | public/views-settings.js |  | selon la page | non (V5) |
| S-2343 | #/settings/session | ▶ Pendant la séance | Titre | public/views-settings.js |  | selon la page | non (V5) |
| S-2344 | #/settings/notifs | Notifications | Titre | public/views-settings.js |  | selon la page | non (V5) |
| S-2345 | #/settings/notifs | 🔔 Notifications | Titre | public/views-settings.js |  | selon la page | non (V5) |
| S-2346 | #/settings/notifs | 🎵 Son dans l’app | Titre | public/views-settings.js |  | selon la page | non (V5) |
| S-2347 | #/settings/help | Aide | Titre | public/views-settings.js |  | selon la page | non (V5) |
| S-2348 | #/settings/help | 🧭 Visite guidée | Titre | public/views-settings.js |  | selon la page | non (V5) |
| S-2349 | #/settings/help | ❓ Questions fréquentes | Titre | public/views-settings.js |  | selon la page | non (V5) |
| S-2350 | #/settings/data | Données | Titre | public/views-settings.js |  | selon la page | non (V5) |
| S-2351 | #/settings/data | 🔎 Ce que le site sait de moi | Titre | public/views-settings.js |  | selon la page | non (V5) |
| S-2352 | #/settings/data | 📦 Sauvegarde complète | Titre | public/views-settings.js |  | selon la page | non (V5) |
| S-2353 | #/settings/integrations | Applications connectées | Titre | public/views-settings.js |  | selon la page | non (V5) |
| S-2354 | #/settings/integrations | Strava | Titre | public/views-settings.js |  | selon la page | non (V5) |
| S-2355 | #/settings/integrations | Importer un fichier | Titre | public/views-settings.js |  | selon la page | non (V5) |
| S-2356 | #/settings/sync | Synchronisation | Titre | public/views-settings.js |  | selon la page | non (V5) |
| S-2357 | #/settings/sync | État | Titre | public/views-settings.js |  | selon la page | non (V5) |
| S-2358 | #/settings/updates | Toutes les mises à jour | Titre | public/views-settings.js |  | selon la page | non (V5) |
| S-2359 | #/settings/updates | Organiser une page en la touchant | Titre | public/views-settings.js |  | selon la page | non (V5) |
| S-2360 | #/settings/updates | Un site mieux rangé, qui te guide | Titre | public/views-settings.js |  | selon la page | non (V5) |
| S-2361 | #/settings/bug | Signaler un bug | Titre | public/views-settings.js |  | selon la page | non (V5) |
| S-2362 | #/settings/bug | 🐞 Signaler un bug | Titre | public/views-settings.js |  | selon la page | non (V5) |
| S-2363 | #/settings/bug | Mes signalements | Titre | public/views-settings.js |  | selon la page | non (V5) |
| S-2364 | #/settings/admin | Administration | Titre | public/views-settings.js |  | selon la page | non (V5) |
| S-2365 | #/settings/admin | Tu es administrateur | Titre | public/views-settings.js |  | selon la page | non (V5) |
| S-2366 | #/settings/studio | ✏️ Modifier le site | Titre | public/views-settings.js |  | selon la page | non (V5) |
| S-2367 | #/settings/studio | 🧰 Outils | Titre | public/views-settings.js |  | selon la page | non (V5) |
| S-2368 | #/settings/studio | 🖼️ Icône de l’appli | Titre | public/views-settings.js |  | selon la page | non (V5) |
| S-2369 | #/settings/studio | Tout se modifie directement sur le site, pour tout le monde. Chaque changement reste annul | Texte d'aide | public/views-settings.js |  | selon la page | non (V5) |
| S-2370 | #/settings/studioSet | 📝 Brouillon et modifications | Titre | public/views-settings.js |  | selon la page | non (V5) |
| S-2371 | #/settings/audit | 🗄️ Données et sauvegardes | Titre | public/views-settings.js |  | selon la page | non (V5) |
| S-2372 | #/settings/audit | 🩺 Santé des données | Titre | public/views-settings.js |  | selon la page | non (V5) |
| S-2373 | #/settings/audit | Sauvegarde, santé des données, journal et outils techniques. | Texte d'aide | public/views-settings.js |  | selon la page | non (V5) |
| S-2374 | #/settings/lab | 💬 IA du site | Titre | public/views-settings.js |  | selon la page | non (V5) |
| S-2375 | #/settings/lab | 💬 Assistant du site | Titre | public/views-settings.js |  | selon la page | non (V5) |
| S-2376 | #/settings/lab | 🧠 Laboratoire | Titre | public/views-settings.js |  | selon la page | non (V5) |
| S-2377 | #/settings/lab | Facultative : tout le site marche sans elle. | Texte d'aide | public/views-settings.js |  | selon la page | non (V5) |
| S-2378 | #/settings/maintMode | 👥 Personnes et accès | Titre | public/views-settings.js |  | selon la page | non (V5) |
| S-2379 | #/settings/maintMode | 👥 Comptes | Titre | public/views-settings.js |  | selon la page | non (V5) |
| S-2380 | #/settings/maintMode | Qui peut entrer, avec quels droits : tout ce qui concerne une personne est sur sa carte. | Texte d'aide | public/views-settings.js |  | selon la page | non (V5) |
| S-2381 | #/settings/codeItem | 💻 Proposition | Titre | public/views-settings.js |  | selon la page | non (V5) |
| S-2382 | #/settings/content | 🧩 Séances, exercices et objectifs | Titre | public/views-settings.js |  | selon la page | non (V5) |
| S-2383 | #/settings/content | 🧭 Intentions par sport | Titre | public/views-settings.js |  | selon la page | non (V5) |
| S-2384 | #/settings/members | 📬 Signalements et demandes | Titre | public/views-settings.js |  | selon la page | non (V5) |
| S-2385 | #/settings/members | 🐞 Signalements | Titre | public/views-settings.js |  | selon la page | non (V5) |
| S-2386 | #/settings/members | Ce que les membres t’envoient : problèmes signalés et demandes, au même endroit. | Texte d'aide | public/views-settings.js |  | selon la page | non (V5) |
| S-2387 | #/settings/icons | 🖼️ Essais d’icônes sur mon compte | Titre | public/views-settings.js |  | selon la page | non (V5) |
| S-2388 | #/settings/icons | Pour toi seul. L’icône de tout le monde se choisit dans Administration › Modifier le site. | Texte d'aide | public/views-settings.js |  | selon la page | non (V5) |

## Autres points d’entrée

| ID | Chemin actuel | Nom affiché | Ce qu'il fait | Source | Autres endroits qui y mènent / où il apparaît | Qui le voit | Capture |
|---|---|---|---|---|---|---|---|
| S-2389 | /sw.js | /sw.js | service worker (hors ligne, liste SHELL) | public/sw.js |  | selon le cas | non (V5) |
| S-2390 | /manifest.json | /manifest.json | installation PWA | public/manifest.json |  | selon le cas | non (V5) |
| S-2391 | /ical/<clé>.ics | /ical/<clé>.ics | calendrier abonnable | worker.js:1219 |  | selon le cas | non (V5) |
| S-2392 | /app-icons-custom/… | /app-icons-custom/… | icônes d’appli personnalisées | worker.js:80 |  | selon le cas | non (V5) |
| S-2393 | / (index.html) | / (index.html) | page de démarrage | public/index.html |  | selon le cas | non (V5) |
| S-2394 | tâche planifiée / rappels push | tâche planifiée / rappels push | envoi des rappels | server/push.js |  | selon le cas | non (V5) |

## Fichiers (état de lecture)

| ID | Fichier | Taille (octets) | État de lecture | Détail |
|---|---|---|---|---|
| F-001 | .github/workflows/notify-deployment.yml | 1492 | non lu |  |
| F-002 | .github/workflows/tests.yml | 2243 | non lu |  |
| F-003 | .gitignore | 62 | non lu |  |
| F-004 | CHANGELOG.md | 61069 | non lu |  |
| F-005 | CLOUDFLARE_GUIDE.md | 12991 | non lu |  |
| F-006 | DELIVERY_8_32.md | 18793 | non lu |  |
| F-007 | DELIVERY_8_32_1.md | 3656 | non lu |  |
| F-008 | DELIVERY_8_32_2.md | 16078 | non lu |  |
| F-009 | DELIVERY_8_32_3.md | 3143 | non lu |  |
| F-010 | DELIVERY_8_32_4.md | 2011 | non lu |  |
| F-011 | DELIVERY_8_33.md | 13992 | non lu |  |
| F-012 | DELIVERY_8_34.md | 9693 | non lu |  |
| F-013 | DELIVERY_8_34_1.md | 9452 | non lu |  |
| F-014 | DELIVERY_8_34_2.md | 5875 | non lu |  |
| F-015 | DELIVERY_8_35.md | 9610 | non lu |  |
| F-016 | FINAL_AUDIT.md | 95563 | non lu |  |
| F-017 | GUIDE_MARTIN.md | 1632 | non lu |  |
| F-018 | LIRE_EN_PREMIER.md | 4894 | non lu |  |
| F-019 | README.md | 25262 | non lu |  |
| F-020 | REPRISE.md | 21098 | lu en partie | lignes 1-68 et fin du journal |
| F-021 | SPORTS_INTEGRATIONS_RESEARCH.md | 15792 | non lu |  |
| F-022 | VERIFICATION_8_33.json | 178942 | non lu |  |
| F-023 | assets/app-icons/climb.svg | 512 | non lu |  |
| F-024 | assets/app-icons/forest.svg | 325 | non lu |  |
| F-025 | assets/app-icons/mono.svg | 304 | non lu |  |
| F-026 | assets/app-icons/ocean.svg | 309 | non lu |  |
| F-027 | assets/app-icons/rope.svg | 445 | non lu |  |
| F-028 | assets/app-icons/route.svg | 495 | non lu |  |
| F-029 | assets/app-icons/seances.svg | 437 | non lu |  |
| F-030 | assets/app-icons/slate.svg | 304 | non lu |  |
| F-031 | assets/app-icons/terra.svg | 338 | non lu |  |
| F-032 | assets/app-icons/white.svg | 301 | non lu |  |
| F-033 | docs/ANALYSE_8_30.md | 9168 | non lu |  |
| F-034 | docs/AUDIT_8_28.md | 4469 | non lu |  |
| F-035 | docs/AUDIT_PLAYWRIGHT_2026-10-09.md | 47409 | non lu |  |
| F-036 | docs/DEMANDES_8_35.md | 9635 | non lu |  |
| F-037 | docs/PLAN_NIVEAU_SEANCE.md | 3402 | non lu |  |
| F-038 | docs/PROMPTS_IA_GRATUITES.md | 5875 | non lu |  |
| F-039 | docs/V1_AUDIT.md | 4385 | non lu |  |
| F-040 | docs/V2_AUDIT.md | 6857 | non lu |  |
| F-041 | docs/assets/app-icon-source.jpg | 83626 | non lu |  |
| F-042 | docs/assets/audit-playwright/apres-accueil-nouveau-compte.png | 208199 | non lu |  |
| F-043 | docs/assets/audit-playwright/avant-accueil-nouveau-compte.png | 210565 | non lu |  |
| F-044 | docs/assets/audit-playwright/avant-suggestion-ouvre-createur.png | 284383 | non lu |  |
| F-045 | docs/passation/CHECKLIST_RECETTES_VERS_SPORT.md | 2633 | lu en entier |  |
| F-046 | docs/passation/CORRESPONDANCE_RECETTES_SPORT.md | 23721 | non lu |  |
| F-047 | docs/passation/DECISIONS.md | 4290 | lu en entier |  |
| F-048 | docs/passation/ERGONOMIE_2026-12-11.md | 8185 | non lu |  |
| F-049 | docs/passation/ETAT.md | 2708 | lu en entier |  |
| F-050 | docs/passation/GRANDE_ANALYSE_2026-12-11.md | 19050 | non lu |  |
| F-051 | docs/passation/GUIDE_ESSAI_A05S.md | 3073 | non lu |  |
| F-052 | docs/passation/LISEZ-MOI.md | 1743 | non lu |  |
| F-053 | docs/passation/METHODE_ET_PIEGES.md | 2116 | non lu |  |
| F-054 | docs/passation/REGISTRE_EXIGENCES.md | 7602 | lu en entier |  |
| F-055 | docs/passation/SOURCES_ET_ANALYSE.md | 5860 | non lu |  |
| F-056 | package-lock.json | 1900 | non lu |  |
| F-057 | package.json | 2509 | lu en partie | début |
| F-058 | pages/_worker.js | 983 | non lu |  |
| F-059 | preuves-audit-playwright-8-35.zip | 2188416 | non lu |  |
| F-060 | public/aboutme.js | 3919 | analysé par script (motifs extraits, fichier non relu) |  |
| F-061 | public/adapt.js | 10840 | analysé par script (motifs extraits, fichier non relu) |  |
| F-062 | public/admin-pages.js | 1021 | analysé par script (motifs extraits, fichier non relu) |  |
| F-063 | public/admin-search.js | 5816 | analysé par script (motifs extraits, fichier non relu) |  |
| F-064 | public/adminlist.js | 990 | analysé par script (motifs extraits, fichier non relu) |  |
| F-065 | public/agenda.js | 10124 | analysé par script (motifs extraits, fichier non relu) |  |
| F-066 | public/aimplan.js | 55161 | analysé par script (motifs extraits, fichier non relu) |  |
| F-067 | public/anatomy.js | 7451 | analysé par script (motifs extraits, fichier non relu) |  |
| F-068 | public/anim.js | 6228 | analysé par script (motifs extraits, fichier non relu) |  |
| F-069 | public/app-icon-climb-v1-180.png | 5893 | non lu |  |
| F-070 | public/app-icon-climb-v1-192.png | 6300 | non lu |  |
| F-071 | public/app-icon-climb-v1-512.png | 9827 | non lu |  |
| F-072 | public/app-icon-climb-v1-badge-96.png | 1700 | non lu |  |
| F-073 | public/app-icon-climb-v1-maskable-512.png | 9827 | non lu |  |
| F-074 | public/app-icon-forest-v1-180.png | 5919 | non lu |  |
| F-075 | public/app-icon-forest-v1-192.png | 6275 | non lu |  |
| F-076 | public/app-icon-forest-v1-512.png | 9917 | non lu |  |
| F-077 | public/app-icon-forest-v1-badge-96.png | 1852 | non lu |  |
| F-078 | public/app-icon-forest-v1-maskable-512.png | 9917 | non lu |  |
| F-079 | public/app-icon-gold-v1-180.png | 33974 | non lu |  |
| F-080 | public/app-icon-gold-v1-192.png | 37410 | non lu |  |
| F-081 | public/app-icon-gold-v1-512.png | 176985 | non lu |  |
| F-082 | public/app-icon-gold-v1-badge-96.png | 1378 | non lu |  |
| F-083 | public/app-icon-gold-v1-maskable-512.png | 121722 | non lu |  |
| F-084 | public/app-icon-mono-v1-180.png | 3775 | non lu |  |
| F-085 | public/app-icon-mono-v1-192.png | 4022 | non lu |  |
| F-086 | public/app-icon-mono-v1-512.png | 6115 | non lu |  |
| F-087 | public/app-icon-mono-v1-badge-96.png | 1337 | non lu |  |
| F-088 | public/app-icon-mono-v1-maskable-512.png | 6115 | non lu |  |
| F-089 | public/app-icon-ocean-v1-180.png | 4840 | non lu |  |
| F-090 | public/app-icon-ocean-v1-192.png | 5191 | non lu |  |
| F-091 | public/app-icon-ocean-v1-512.png | 8495 | non lu |  |
| F-092 | public/app-icon-ocean-v1-badge-96.png | 1616 | non lu |  |
| F-093 | public/app-icon-ocean-v1-maskable-512.png | 8495 | non lu |  |
| F-094 | public/app-icon-rope-v1-180.png | 5741 | non lu |  |
| F-095 | public/app-icon-rope-v1-192.png | 6096 | non lu |  |
| F-096 | public/app-icon-rope-v1-512.png | 9471 | non lu |  |
| F-097 | public/app-icon-rope-v1-badge-96.png | 1765 | non lu |  |
| F-098 | public/app-icon-rope-v1-maskable-512.png | 9471 | non lu |  |
| F-099 | public/app-icon-route-v1-180.png | 3906 | non lu |  |
| F-100 | public/app-icon-route-v1-192.png | 4098 | non lu |  |
| F-101 | public/app-icon-route-v1-512.png | 6824 | non lu |  |
| F-102 | public/app-icon-route-v1-badge-96.png | 1359 | non lu |  |
| F-103 | public/app-icon-route-v1-maskable-512.png | 6824 | non lu |  |
| F-104 | public/app-icon-seances-v1-180.png | 5110 | non lu |  |
| F-105 | public/app-icon-seances-v1-192.png | 5404 | non lu |  |
| F-106 | public/app-icon-seances-v1-512.png | 7339 | non lu |  |
| F-107 | public/app-icon-seances-v1-badge-96.png | 1726 | non lu |  |
| F-108 | public/app-icon-seances-v1-maskable-512.png | 7339 | non lu |  |
| F-109 | public/app-icon-slate-v1-180.png | 4918 | non lu |  |
| F-110 | public/app-icon-slate-v1-192.png | 5269 | non lu |  |
| F-111 | public/app-icon-slate-v1-512.png | 8809 | non lu |  |
| F-112 | public/app-icon-slate-v1-badge-96.png | 1601 | non lu |  |
| F-113 | public/app-icon-slate-v1-maskable-512.png | 8809 | non lu |  |
| F-114 | public/app-icon-terra-v1-180.png | 5726 | non lu |  |
| F-115 | public/app-icon-terra-v1-192.png | 6174 | non lu |  |
| F-116 | public/app-icon-terra-v1-512.png | 10291 | non lu |  |
| F-117 | public/app-icon-terra-v1-badge-96.png | 1780 | non lu |  |
| F-118 | public/app-icon-terra-v1-maskable-512.png | 10291 | non lu |  |
| F-119 | public/app-icon-white-v1-180.png | 4900 | non lu |  |
| F-120 | public/app-icon-white-v1-192.png | 5185 | non lu |  |
| F-121 | public/app-icon-white-v1-512.png | 8197 | non lu |  |
| F-122 | public/app-icon-white-v1-badge-96.png | 1598 | non lu |  |
| F-123 | public/app-icon-white-v1-maskable-512.png | 8197 | non lu |  |
| F-124 | public/app-icons.css | 3096 | non lu |  |
| F-125 | public/app-icons.js | 30366 | analysé par script (motifs extraits, fichier non relu) |  |
| F-126 | public/app.js | 46010 | lu en partie | lignes 1-140 |
| F-127 | public/assess.js | 15893 | analysé par script (motifs extraits, fichier non relu) |  |
| F-128 | public/backup.js | 6086 | analysé par script (motifs extraits, fichier non relu) |  |
| F-129 | public/badge-96.png | 1378 | non lu |  |
| F-130 | public/body-rules.js | 4094 | analysé par script (motifs extraits, fichier non relu) |  |
| F-131 | public/body.js | 3316 | analysé par script (motifs extraits, fichier non relu) |  |
| F-132 | public/bodycomp.js | 6301 | analysé par script (motifs extraits, fichier non relu) |  |
| F-133 | public/boot.js | 5361 | analysé par script (motifs extraits, fichier non relu) |  |
| F-134 | public/brain.js | 77853 | analysé par script (motifs extraits, fichier non relu) |  |
| F-135 | public/budget.js | 11731 | analysé par script (motifs extraits, fichier non relu) |  |
| F-136 | public/catalog.js | 64226 | analysé par script (motifs extraits, fichier non relu) |  |
| F-137 | public/catchup.js | 2465 | analysé par script (motifs extraits, fichier non relu) |  |
| F-138 | public/catgen.js | 8794 | analysé par script (motifs extraits, fichier non relu) |  |
| F-139 | public/checksession.js | 12917 | analysé par script (motifs extraits, fichier non relu) |  |
| F-140 | public/choices.js | 9688 | analysé par script (motifs extraits, fichier non relu) |  |
| F-141 | public/climb.js | 3561 | analysé par script (motifs extraits, fichier non relu) |  |
| F-142 | public/climbplan.js | 35329 | analysé par script (motifs extraits, fichier non relu) |  |
| F-143 | public/coachbrain.js | 22070 | analysé par script (motifs extraits, fichier non relu) |  |
| F-144 | public/commands.js | 13349 | analysé par script (motifs extraits, fichier non relu) |  |
| F-145 | public/content.js | 58222 | analysé par script (motifs extraits, fichier non relu) |  |
| F-146 | public/csv.js | 13994 | analysé par script (motifs extraits, fichier non relu) |  |
| F-147 | public/demo.js | 4927 | analysé par script (motifs extraits, fichier non relu) |  |
| F-148 | public/dna.js | 3537 | analysé par script (motifs extraits, fichier non relu) |  |
| F-149 | public/duo.js | 6378 | analysé par script (motifs extraits, fichier non relu) |  |
| F-150 | public/engine.js | 54624 | analysé par script (motifs extraits, fichier non relu) |  |
| F-151 | public/estimate.js | 9414 | analysé par script (motifs extraits, fichier non relu) |  |
| F-152 | public/experience.js | 7555 | analysé par script (motifs extraits, fichier non relu) |  |
| F-153 | public/explain.js | 7701 | analysé par script (motifs extraits, fichier non relu) |  |
| F-154 | public/express-core.js | 2600 | analysé par script (motifs extraits, fichier non relu) |  |
| F-155 | public/external.js | 1025 | analysé par script (motifs extraits, fichier non relu) |  |
| F-156 | public/filters.js | 11441 | analysé par script (motifs extraits, fichier non relu) |  |
| F-157 | public/find-ui.js | 5613 | analysé par script (motifs extraits, fichier non relu) |  |
| F-158 | public/finder.js | 13919 | analysé par script (motifs extraits, fichier non relu) |  |
| F-159 | public/fit.js | 3312 | analysé par script (motifs extraits, fichier non relu) |  |
| F-160 | public/format.js | 5969 | analysé par script (motifs extraits, fichier non relu) |  |
| F-161 | public/fuel.js | 3022 | analysé par script (motifs extraits, fichier non relu) |  |
| F-162 | public/fx.js | 1714 | analysé par script (motifs extraits, fichier non relu) |  |
| F-163 | public/generator.js | 56440 | analysé par script (motifs extraits, fichier non relu) |  |
| F-164 | public/global.js | 8760 | analysé par script (motifs extraits, fichier non relu) |  |
| F-165 | public/goaldone.js | 3984 | analysé par script (motifs extraits, fichier non relu) |  |
| F-166 | public/goalpace.js | 2765 | analysé par script (motifs extraits, fichier non relu) |  |
| F-167 | public/grading.js | 9948 | analysé par script (motifs extraits, fichier non relu) |  |
| F-168 | public/group.js | 10990 | analysé par script (motifs extraits, fichier non relu) |  |
| F-169 | public/guidance.js | 1533 | analysé par script (motifs extraits, fichier non relu) |  |
| F-170 | public/guide.js | 9206 | analysé par script (motifs extraits, fichier non relu) |  |
| F-171 | public/gym.js | 14109 | analysé par script (motifs extraits, fichier non relu) |  |
| F-172 | public/help.js | 17739 | analysé par script (motifs extraits, fichier non relu) |  |
| F-173 | public/helplevel.js | 432 | analysé par script (motifs extraits, fichier non relu) |  |
| F-174 | public/hints.js | 5587 | analysé par script (motifs extraits, fichier non relu) |  |
| F-175 | public/hr.js | 1915 | analysé par script (motifs extraits, fichier non relu) |  |
| F-176 | public/i18n.js | 27220 | analysé par script (motifs extraits, fichier non relu) |  |
| F-177 | public/icon-192.png | 37410 | non lu |  |
| F-178 | public/icon-512.png | 176985 | non lu |  |
| F-179 | public/icon-art.js | 10441 | analysé par script (motifs extraits, fichier non relu) |  |
| F-180 | public/icon-maskable-512.png | 121722 | non lu |  |
| F-181 | public/ics.js | 3816 | analysé par script (motifs extraits, fichier non relu) |  |
| F-182 | public/inbox.js | 7817 | analysé par script (motifs extraits, fichier non relu) |  |
| F-183 | public/index.html | 1548 | non lu |  |
| F-184 | public/install.js | 10349 | analysé par script (motifs extraits, fichier non relu) |  |
| F-185 | public/integrations.js | 5509 | analysé par script (motifs extraits, fichier non relu) |  |
| F-186 | public/intentions.js | 10435 | analysé par script (motifs extraits, fichier non relu) |  |
| F-187 | public/intents.js | 7172 | analysé par script (motifs extraits, fichier non relu) |  |
| F-188 | public/items.js | 18913 | analysé par script (motifs extraits, fichier non relu) |  |
| F-189 | public/knowledge.js | 6604 | analysé par script (motifs extraits, fichier non relu) |  |
| F-190 | public/layout.js | 25255 | analysé par script (motifs extraits, fichier non relu) |  |
| F-191 | public/library-howto.js | 63581 | analysé par script (motifs extraits, fichier non relu) |  |
| F-192 | public/library-more.js | 116282 | analysé par script (motifs extraits, fichier non relu) |  |
| F-193 | public/library.js | 86784 | analysé par script (motifs extraits, fichier non relu) |  |
| F-194 | public/live.js | 8731 | analysé par script (motifs extraits, fichier non relu) |  |
| F-195 | public/loop.js | 3380 | analysé par script (motifs extraits, fichier non relu) |  |
| F-196 | public/manifest-icons-climb-v1.json | 2244 | non lu |  |
| F-197 | public/manifest-icons-forest-v1.json | 2252 | non lu |  |
| F-198 | public/manifest-icons-gold-v1.json | 2236 | non lu |  |
| F-199 | public/manifest-icons-mono-v1.json | 2236 | non lu |  |
| F-200 | public/manifest-icons-ocean-v1.json | 2244 | non lu |  |
| F-201 | public/manifest-icons-rope-v1.json | 2236 | non lu |  |
| F-202 | public/manifest-icons-route-v1.json | 2244 | non lu |  |
| F-203 | public/manifest-icons-seances-v1.json | 2260 | non lu |  |
| F-204 | public/manifest-icons-slate-v1.json | 2244 | non lu |  |
| F-205 | public/manifest-icons-terra-v1.json | 2244 | non lu |  |
| F-206 | public/manifest-icons-white-v1.json | 2244 | non lu |  |
| F-207 | public/manifest.json | 2236 | non lu |  |
| F-208 | public/merge.js | 6863 | analysé par script (motifs extraits, fichier non relu) |  |
| F-209 | public/model.js | 49733 | analysé par script (motifs extraits, fichier non relu) |  |
| F-210 | public/motivation.js | 7894 | analysé par script (motifs extraits, fichier non relu) |  |
| F-211 | public/move.js | 6095 | analysé par script (motifs extraits, fichier non relu) |  |
| F-212 | public/nav.js | 4248 | analysé par script (motifs extraits, fichier non relu) |  |
| F-213 | public/news.js | 47501 | analysé par script (motifs extraits, fichier non relu) |  |
| F-214 | public/objectivelinks.js | 4721 | analysé par script (motifs extraits, fichier non relu) |  |
| F-215 | public/outbox.js | 3647 | analysé par script (motifs extraits, fichier non relu) |  |
| F-216 | public/pagetour.js | 13250 | analysé par script (motifs extraits, fichier non relu) |  |
| F-217 | public/pathlinks.js | 2429 | lu en partie | lignes 1-60 |
| F-218 | public/phase.js | 12618 | analysé par script (motifs extraits, fichier non relu) |  |
| F-219 | public/phaseplan.js | 26821 | analysé par script (motifs extraits, fichier non relu) |  |
| F-220 | public/physique.js | 8908 | analysé par script (motifs extraits, fichier non relu) |  |
| F-221 | public/picker.js | 4873 | analysé par script (motifs extraits, fichier non relu) |  |
| F-222 | public/places.js | 2933 | analysé par script (motifs extraits, fichier non relu) |  |
| F-223 | public/planning.js | 29688 | analysé par script (motifs extraits, fichier non relu) |  |
| F-224 | public/player.js | 54063 | analysé par script (motifs extraits, fichier non relu) |  |
| F-225 | public/program.js | 6667 | analysé par script (motifs extraits, fichier non relu) |  |
| F-226 | public/qr.js | 56613 | analysé par script (motifs extraits, fichier non relu) |  |
| F-227 | public/questions.js | 5796 | analysé par script (motifs extraits, fichier non relu) |  |
| F-228 | public/reminders.js | 8162 | analysé par script (motifs extraits, fichier non relu) |  |
| F-229 | public/robots.txt | 30 | non lu |  |
| F-230 | public/routines.js | 13104 | analysé par script (motifs extraits, fichier non relu) |  |
| F-231 | public/scene.js | 5547 | analysé par script (motifs extraits, fichier non relu) |  |
| F-232 | public/search.js | 9110 | analysé par script (motifs extraits, fichier non relu) |  |
| F-233 | public/sessionchain.js | 7075 | analysé par script (motifs extraits, fichier non relu) |  |
| F-234 | public/sessionedit.js | 9620 | analysé par script (motifs extraits, fichier non relu) |  |
| F-235 | public/sessionmeta.js | 5156 | analysé par script (motifs extraits, fichier non relu) |  |
| F-236 | public/sfilter.js | 6893 | analysé par script (motifs extraits, fichier non relu) |  |
| F-237 | public/share.js | 2970 | analysé par script (motifs extraits, fichier non relu) |  |
| F-238 | public/shared.js | 18572 | analysé par script (motifs extraits, fichier non relu) |  |
| F-239 | public/shots.js | 5813 | analysé par script (motifs extraits, fichier non relu) |  |
| F-240 | public/sound.js | 1415 | analysé par script (motifs extraits, fichier non relu) |  |
| F-241 | public/sources.js | 17654 | analysé par script (motifs extraits, fichier non relu) |  |
| F-242 | public/sportplan.js | 24160 | analysé par script (motifs extraits, fichier non relu) |  |
| F-243 | public/sportprefs.js | 3637 | analysé par script (motifs extraits, fichier non relu) |  |
| F-244 | public/sports.js | 23314 | analysé par script (motifs extraits, fichier non relu) |  |
| F-245 | public/srcui.js | 7997 | analysé par script (motifs extraits, fichier non relu) |  |
| F-246 | public/start.js | 1932 | analysé par script (motifs extraits, fichier non relu) |  |
| F-247 | public/state.js | 32714 | lu en partie | extraits (go, parseHash) |
| F-248 | public/story.js | 14088 | analysé par script (motifs extraits, fichier non relu) |  |
| F-249 | public/strategy.js | 7712 | analysé par script (motifs extraits, fichier non relu) |  |
| F-250 | public/stretch.js | 12257 | analysé par script (motifs extraits, fichier non relu) |  |
| F-251 | public/style.css | 96300 | non lu |  |
| F-252 | public/surprise.js | 11077 | analysé par script (motifs extraits, fichier non relu) |  |
| F-253 | public/sw.js | 11133 | analysé par script (motifs extraits, fichier non relu) |  |
| F-254 | public/timer.js | 29170 | analysé par script (motifs extraits, fichier non relu) |  |
| F-255 | public/tips.js | 3048 | analysé par script (motifs extraits, fichier non relu) |  |
| F-256 | public/tour.js | 8285 | analysé par script (motifs extraits, fichier non relu) |  |
| F-257 | public/ui.js | 23415 | analysé par script (motifs extraits, fichier non relu) |  |
| F-258 | public/units.js | 2841 | analysé par script (motifs extraits, fichier non relu) |  |
| F-259 | public/update-gate.js | 1529 | analysé par script (motifs extraits, fichier non relu) |  |
| F-260 | public/v1.js | 1788 | analysé par script (motifs extraits, fichier non relu) |  |
| F-261 | public/views-adapt.js | 7585 | analysé par script (motifs extraits, fichier non relu) |  |
| F-262 | public/views-agenda.js | 23663 | analysé par script (motifs extraits, fichier non relu) |  |
| F-263 | public/views-ai.js | 10644 | analysé par script (motifs extraits, fichier non relu) |  |
| F-264 | public/views-assistant.js | 24793 | analysé par script (motifs extraits, fichier non relu) |  |
| F-265 | public/views-catalog.js | 27820 | analysé par script (motifs extraits, fichier non relu) |  |
| F-266 | public/views-check.js | 4764 | analysé par script (motifs extraits, fichier non relu) |  |
| F-267 | public/views-choices.js | 8733 | analysé par script (motifs extraits, fichier non relu) |  |
| F-268 | public/views-climb.js | 35903 | analysé par script (motifs extraits, fichier non relu) |  |
| F-269 | public/views-climbplan.js | 182349 | analysé par script (motifs extraits, fichier non relu) |  |
| F-270 | public/views-coach.js | 10662 | analysé par script (motifs extraits, fichier non relu) |  |
| F-271 | public/views-community.js | 10073 | analysé par script (motifs extraits, fichier non relu) |  |
| F-272 | public/views-experience.js | 6050 | analysé par script (motifs extraits, fichier non relu) |  |
| F-273 | public/views-express.js | 5118 | analysé par script (motifs extraits, fichier non relu) |  |
| F-274 | public/views-forme.js | 27136 | analysé par script (motifs extraits, fichier non relu) |  |
| F-275 | public/views-gen.js | 23296 | analysé par script (motifs extraits, fichier non relu) |  |
| F-276 | public/views-goalfinder.js | 6074 | analysé par script (motifs extraits, fichier non relu) |  |
| F-277 | public/views-goalwizard.js | 11968 | analysé par script (motifs extraits, fichier non relu) |  |
| F-278 | public/views-group.js | 23040 | analysé par script (motifs extraits, fichier non relu) |  |
| F-279 | public/views-gym.js | 11466 | analysé par script (motifs extraits, fichier non relu) |  |
| F-280 | public/views-home.js | 45989 | lu en partie | extraits (lignes 54-56) |
| F-281 | public/views-integrations.js | 17332 | analysé par script (motifs extraits, fichier non relu) |  |
| F-282 | public/views-library.js | 105737 | lu en partie | extraits (lignes 72-78) |
| F-283 | public/views-maintenance.js | 9565 | analysé par script (motifs extraits, fichier non relu) |  |
| F-284 | public/views-motiv.js | 8133 | analysé par script (motifs extraits, fichier non relu) |  |
| F-285 | public/views-planning.js | 32584 | analysé par script (motifs extraits, fichier non relu) |  |
| F-286 | public/views-profile.js | 157616 | lu en partie | extraits (SUBS) |
| F-287 | public/views-program.js | 13865 | analysé par script (motifs extraits, fichier non relu) |  |
| F-288 | public/views-progress.js | 35937 | lu en partie | extraits (SUBS) |
| F-289 | public/views-routines.js | 9500 | analysé par script (motifs extraits, fichier non relu) |  |
| F-290 | public/views-settings.js | 103493 | lu en partie | extraits (liste SUBS, lignes 95-97) |
| F-291 | public/views-setup.js | 42802 | analysé par script (motifs extraits, fichier non relu) |  |
| F-292 | public/views-sports.js | 35348 | analysé par script (motifs extraits, fichier non relu) |  |
| F-293 | public/views-story.js | 26670 | analysé par script (motifs extraits, fichier non relu) |  |
| F-294 | public/views-stretch.js | 13902 | analysé par script (motifs extraits, fichier non relu) |  |
| F-295 | public/views-studio.js | 45880 | analysé par script (motifs extraits, fichier non relu) |  |
| F-296 | public/whatif.js | 6717 | analysé par script (motifs extraits, fichier non relu) |  |
| F-297 | schema.js | 18416 | non lu |  |
| F-298 | scripts/notify-deployment.mjs | 1649 | non lu |  |
| F-299 | server/admin-search.js | 3323 | non lu |  |
| F-300 | server/agenda.js | 3112 | non lu |  |
| F-301 | server/ai-evidence.js | 13289 | non lu |  |
| F-302 | server/ai-proposal-evidence.js | 5216 | non lu |  |
| F-303 | server/ai-runtime.js | 19609 | non lu |  |
| F-304 | server/ai.js | 26718 | non lu |  |
| F-305 | server/app-icons.js | 19973 | non lu |  |
| F-306 | server/assistant.js | 34029 | non lu |  |
| F-307 | server/attachments.js | 4634 | non lu |  |
| F-308 | server/changes.js | 3248 | non lu |  |
| F-309 | server/codeedit.js | 17553 | non lu |  |
| F-310 | server/duo.js | 2436 | non lu |  |
| F-311 | server/gemini.js | 5861 | non lu |  |
| F-312 | server/global.js | 8588 | non lu |  |
| F-313 | server/health.js | 11074 | non lu |  |
| F-314 | server/maintenance.js | 4448 | non lu |  |
| F-315 | server/migrate.js | 8160 | non lu |  |
| F-316 | server/publish.js | 1365 | non lu |  |
| F-317 | server/push.js | 29228 | non lu |  |
| F-318 | server/strava.js | 24510 | analysé par script (motifs extraits, fichier non relu) |  |
| F-319 | server/studio.js | 9972 | non lu |  |
| F-320 | site sport final.zip | 3286728 | non lu |  |
| F-321 | tests/_audit_dump.mjs | 1840 | non lu |  |
| F-322 | tests/aboutme.test.mjs | 1817 | non lu |  |
| F-323 | tests/account-device-e2e.mjs | 11830 | non lu |  |
| F-324 | tests/account-local-isolation-e2e.mjs | 21487 | non lu |  |
| F-325 | tests/adapt.test.mjs | 4144 | non lu |  |
| F-326 | tests/admin-clarity-e2e.mjs | 8321 | non lu |  |
| F-327 | tests/admin-search-e2e.mjs | 8695 | non lu |  |
| F-328 | tests/admin-search.test.mjs | 3450 | non lu |  |
| F-329 | tests/admin-une-page-e2e.mjs | 15090 | non lu |  |
| F-330 | tests/adminv2.test.mjs | 8541 | non lu |  |
| F-331 | tests/agenda-ai.test.mjs | 5885 | non lu |  |
| F-332 | tests/agenda-view-e2e.mjs | 8306 | non lu |  |
| F-333 | tests/agenda.test.mjs | 11868 | non lu |  |
| F-334 | tests/ai-admin-planning-evidence.test.mjs | 5892 | non lu |  |
| F-335 | tests/ai-code-evidence.test.mjs | 8435 | non lu |  |
| F-336 | tests/ai-evidence.test.mjs | 11395 | non lu |  |
| F-337 | tests/ai-proposal-evidence.test.mjs | 9088 | non lu |  |
| F-338 | tests/ai-runtime.test.mjs | 14793 | non lu |  |
| F-339 | tests/ai-workflows.test.mjs | 10427 | non lu |  |
| F-340 | tests/ai.test.mjs | 8481 | non lu |  |
| F-341 | tests/aimplan.test.mjs | 24027 | non lu |  |
| F-342 | tests/app-icons-backend.test.mjs | 20647 | non lu |  |
| F-343 | tests/app-icons-e2e.mjs | 12154 | non lu |  |
| F-344 | tests/app-icons.test.mjs | 6172 | non lu |  |
| F-345 | tests/assets.test.mjs | 4764 | non lu |  |
| F-346 | tests/assistant-followup.test.mjs | 6707 | non lu |  |
| F-347 | tests/assistant-honesty.test.mjs | 12269 | non lu |  |
| F-348 | tests/assistant-ui-e2e.mjs | 21806 | non lu |  |
| F-349 | tests/assistant.test.mjs | 7339 | non lu |  |
| F-350 | tests/attachments.test.mjs | 8661 | non lu |  |
| F-351 | tests/audit-fixes-2.test.mjs | 3525 | non lu |  |
| F-352 | tests/audit-fixes-e2e.mjs | 11571 | non lu |  |
| F-353 | tests/audit/accessibilite.spec.mjs | 9602 | non lu |  |
| F-354 | tests/audit/admin.spec.mjs | 6294 | non lu |  |
| F-355 | tests/audit/agenda.spec.mjs | 9852 | non lu |  |
| F-356 | tests/audit/api.spec.mjs | 14241 | non lu |  |
| F-357 | tests/audit/boutons.spec.mjs | 4268 | non lu |  |
| F-358 | tests/audit/compte.spec.mjs | 8073 | non lu |  |
| F-359 | tests/audit/couverture.mjs | 3345 | non lu |  |
| F-360 | tests/audit/explorer.mjs | 15237 | non lu |  |
| F-361 | tests/audit/fiabilite.spec.mjs | 12526 | non lu |  |
| F-362 | tests/audit/fixtures.mjs | 20164 | non lu |  |
| F-363 | tests/audit/formulaires.spec.mjs | 12276 | non lu |  |
| F-364 | tests/audit/ia.spec.mjs | 5928 | non lu |  |
| F-365 | tests/audit/nouveautes.spec.mjs | 15305 | non lu |  |
| F-366 | tests/audit/pages.spec.mjs | 5331 | non lu |  |
| F-367 | tests/audit/playwright.config.mjs | 3158 | non lu |  |
| F-368 | tests/audit/profil.spec.mjs | 5522 | non lu |  |
| F-369 | tests/audit/reprise.spec.mjs | 34407 | non lu |  |
| F-370 | tests/audit/routes.mjs | 1610 | non lu |  |
| F-371 | tests/audit/seances.spec.mjs | 11911 | non lu |  |
| F-372 | tests/audit/stats.spec.mjs | 4808 | non lu |  |
| F-373 | tests/availability-e2e.mjs | 10037 | non lu |  |
| F-374 | tests/backup-e2e.mjs | 10502 | non lu |  |
| F-375 | tests/backup.test.mjs | 7140 | non lu |  |
| F-376 | tests/body.test.mjs | 9032 | non lu |  |
| F-377 | tests/bodycomp.test.mjs | 2249 | non lu |  |
| F-378 | tests/brain.test.mjs | 11738 | non lu |  |
| F-379 | tests/budget.test.mjs | 3077 | non lu |  |
| F-380 | tests/bug-status.test.mjs | 7708 | non lu |  |
| F-381 | tests/catalog.test.mjs | 4562 | non lu |  |
| F-382 | tests/catchup.test.mjs | 2097 | non lu |  |
| F-383 | tests/changes.test.mjs | 3081 | non lu |  |
| F-384 | tests/checkfix-e2e.mjs | 3259 | non lu |  |
| F-385 | tests/checksession.test.mjs | 6364 | non lu |  |
| F-386 | tests/choices-e2e.mjs | 10364 | non lu |  |
| F-387 | tests/choices.test.mjs | 6770 | non lu |  |
| F-388 | tests/chrono-e2e.mjs | 11753 | non lu |  |
| F-389 | tests/climb-grades-e2e.mjs | 6267 | non lu |  |
| F-390 | tests/climb.test.mjs | 2798 | non lu |  |
| F-391 | tests/climbplan.test.mjs | 13319 | non lu |  |
| F-392 | tests/coach-context.test.mjs | 7006 | non lu |  |
| F-393 | tests/coach-honesty.test.mjs | 10746 | non lu |  |
| F-394 | tests/coachbrain.test.mjs | 11913 | non lu |  |
| F-395 | tests/codeedit.test.mjs | 9229 | non lu |  |
| F-396 | tests/commands.test.mjs | 6561 | non lu |  |
| F-397 | tests/community.test.mjs | 5753 | non lu |  |
| F-398 | tests/creation-essais.test.mjs | 2899 | non lu |  |
| F-399 | tests/creation-ui-essais-e2e.mjs | 10372 | non lu |  |
| F-400 | tests/creator-step1-e2e.mjs | 6359 | non lu |  |
| F-401 | tests/csv.test.mjs | 8370 | non lu |  |
| F-402 | tests/d1shim.mjs | 1239 | non lu |  |
| F-403 | tests/data.test.mjs | 8553 | non lu |  |
| F-404 | tests/duo-share.test.mjs | 9689 | non lu |  |
| F-405 | tests/e2e.mjs | 156269 | non lu |  |
| F-406 | tests/engine.test.mjs | 16374 | non lu |  |
| F-407 | tests/ergonomie-e2e.mjs | 10976 | non lu |  |
| F-408 | tests/experience-e2e.mjs | 20628 | lu en partie | lignes 1-40 |
| F-409 | tests/explain.test.mjs | 3704 | non lu |  |
| F-410 | tests/express-e2e.mjs | 9504 | non lu |  |
| F-411 | tests/express.test.mjs | 2536 | non lu |  |
| F-412 | tests/external-privacy.test.mjs | 10823 | non lu |  |
| F-413 | tests/finder-targets-e2e.mjs | 3358 | non lu |  |
| F-414 | tests/finder.test.mjs | 3223 | non lu |  |
| F-415 | tests/fixtures.mjs | 1267 | non lu |  |
| F-416 | tests/format.test.mjs | 7471 | non lu |  |
| F-417 | tests/free-session-e2e.mjs | 9572 | non lu |  |
| F-418 | tests/fuel.test.mjs | 1354 | non lu |  |
| F-419 | tests/gemini-workflows.test.mjs | 24223 | non lu |  |
| F-420 | tests/gemini.test.mjs | 20164 | non lu |  |
| F-421 | tests/generator.test.mjs | 9479 | non lu |  |
| F-422 | tests/global.test.mjs | 15204 | non lu |  |
| F-423 | tests/goal-profile-e2e.mjs | 28756 | non lu |  |
| F-424 | tests/goaldone.test.mjs | 2457 | non lu |  |
| F-425 | tests/goalpace.test.mjs | 2012 | non lu |  |
| F-426 | tests/gohint.test.mjs | 2808 | non lu |  |
| F-427 | tests/gpx-import.test.mjs | 4088 | non lu |  |
| F-428 | tests/grading.test.mjs | 5615 | non lu |  |
| F-429 | tests/group.test.mjs | 5757 | non lu |  |
| F-430 | tests/guidance.test.mjs | 2928 | non lu |  |
| F-431 | tests/guide.test.mjs | 3464 | non lu |  |
| F-432 | tests/gym.test.mjs | 4827 | non lu |  |
| F-433 | tests/handlers.test.mjs | 5701 | non lu |  |
| F-434 | tests/help-units-e2e.mjs | 3938 | non lu |  |
| F-435 | tests/helpers.mjs | 2664 | non lu |  |
| F-436 | tests/hints.test.mjs | 2689 | non lu |  |
| F-437 | tests/howto.test.mjs | 3728 | non lu |  |
| F-438 | tests/icon-art.test.mjs | 2851 | non lu |  |
| F-439 | tests/icon-creator-e2e.mjs | 15988 | non lu |  |
| F-440 | tests/install-e2e.mjs | 7765 | non lu |  |
| F-441 | tests/install.test.mjs | 5781 | non lu |  |
| F-442 | tests/integrations-e2e.mjs | 23661 | non lu |  |
| F-443 | tests/live.test.mjs | 5205 | non lu |  |
| F-444 | tests/local-source.test.mjs | 471 | non lu |  |
| F-445 | tests/look.test.mjs | 2757 | non lu |  |
| F-446 | tests/loop.test.mjs | 5942 | non lu |  |
| F-447 | tests/maintenance-e2e.mjs | 3274 | non lu |  |
| F-448 | tests/maintenance.test.mjs | 6430 | non lu |  |
| F-449 | tests/merge.test.mjs | 4053 | non lu |  |
| F-450 | tests/migration.test.mjs | 11919 | non lu |  |
| F-451 | tests/model.test.mjs | 12320 | non lu |  |
| F-452 | tests/motivation.test.mjs | 3071 | non lu |  |
| F-453 | tests/move.test.mjs | 6150 | non lu |  |
| F-454 | tests/navigation-coach-e2e.mjs | 16241 | non lu |  |
| F-455 | tests/objective-context.test.mjs | 5552 | non lu |  |
| F-456 | tests/objectivelinks.test.mjs | 5033 | non lu |  |
| F-457 | tests/objectives-phases-e2e.mjs | 8626 | non lu |  |
| F-458 | tests/outbox.test.mjs | 3298 | non lu |  |
| F-459 | tests/pages.test.mjs | 1830 | non lu |  |
| F-460 | tests/paths.test.mjs | 5565 | non lu |  |
| F-461 | tests/personal-lab.test.mjs | 2579 | non lu |  |
| F-462 | tests/phase.test.mjs | 5547 | non lu |  |
| F-463 | tests/phaseplan.test.mjs | 8912 | non lu |  |
| F-464 | tests/places.test.mjs | 2812 | non lu |  |
| F-465 | tests/planning-server.test.mjs | 6199 | non lu |  |
| F-466 | tests/planning.test.mjs | 16488 | non lu |  |
| F-467 | tests/player-snapshot.test.mjs | 8006 | non lu |  |
| F-468 | tests/player.test.mjs | 1832 | non lu |  |
| F-469 | tests/profile828.test.mjs | 7471 | non lu |  |
| F-470 | tests/program.test.mjs | 3833 | non lu |  |
| F-471 | tests/push-appearance.test.mjs | 2937 | non lu |  |
| F-472 | tests/push-ics.test.mjs | 32041 | non lu |  |
| F-473 | tests/questions.test.mjs | 2479 | non lu |  |
| F-474 | tests/quickadd.test.mjs | 7425 | non lu |  |
| F-475 | tests/robustness.test.mjs | 5298 | non lu |  |
| F-476 | tests/routines.test.mjs | 7766 | non lu |  |
| F-477 | tests/s3-texte.test.mjs | 3617 | non lu |  |
| F-478 | tests/s8-admin-e2e.mjs | 3435 | non lu |  |
| F-479 | tests/s8-admin.test.mjs | 4495 | non lu |  |
| F-480 | tests/sample.txt | 3293 | non lu |  |
| F-481 | tests/server.mjs | 2800 | lu en partie | lignes 1-50 |
| F-482 | tests/session-tools.test.mjs | 11637 | non lu |  |
| F-483 | tests/sessionmeta.test.mjs | 3779 | non lu |  |
| F-484 | tests/sfilter.test.mjs | 4802 | non lu |  |
| F-485 | tests/simple-discovery-e2e.mjs | 7897 | non lu |  |
| F-486 | tests/sources-passage.test.mjs | 6408 | non lu |  |
| F-487 | tests/sportplan.test.mjs | 9604 | non lu |  |
| F-488 | tests/sports-never-e2e.mjs | 5835 | non lu |  |
| F-489 | tests/sports-server.test.mjs | 2461 | non lu |  |
| F-490 | tests/sports.test.mjs | 8520 | non lu |  |
| F-491 | tests/story.test.mjs | 7085 | non lu |  |
| F-492 | tests/strava.test.mjs | 22780 | non lu |  |
| F-493 | tests/studio.test.mjs | 12752 | non lu |  |
| F-494 | tests/surprise.test.mjs | 4882 | non lu |  |
| F-495 | tests/sync.test.mjs | 8204 | non lu |  |
| F-496 | tests/tint-e2e.mjs | 2582 | non lu |  |
| F-497 | tests/ui-template.test.mjs | 1495 | non lu |  |
| F-498 | tests/units.test.mjs | 2643 | non lu |  |
| F-499 | tests/update-activation-e2e.mjs | 10027 | non lu |  |
| F-500 | tests/update-gate.test.mjs | 1509 | non lu |  |
| F-501 | tests/v1-sports-e2e.mjs | 4852 | non lu |  |
| F-502 | tests/v1-sports.test.mjs | 3574 | non lu |  |
| F-503 | tests/v2chain.test.mjs | 9819 | non lu |  |
| F-504 | tests/v2engine.test.mjs | 9878 | non lu |  |
| F-505 | tests/worker.test.mjs | 33402 | non lu |  |
| F-506 | worker.js | 199672 | lu en partie | extraits de routage (lignes 410-920, 1695-1830, 2058-2245 par extraction) |
| F-507 | wrangler.json | 722 | non lu |  |
