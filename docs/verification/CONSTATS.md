# Tableau des constats : site Sport (étape V6)

Dépôt `martinznt/Sport`, site contrôlé sur `main` au SHA `a9f9dd8362536766e438648d3e26067c96e754c8`. Fait le
16 décembre 2026 par Claude (vérificateur indépendant). Ce tableau reprend V1 à V5 :
`INVENTAIRE.md`, `EXIGENCES_VERIF.md`, `RANGEMENT_AVANT_APRES.md`, `CONTENU_METIER.md`, `AFFICHAGE_ACCESSIBILITE.md`.

**Gravité** (plan §4) : **P0** bloquant (perte de données, secret, plantage) ; **P1** important (fonction qui ne
marche pas, mauvais rangement, doublon, erreur dans une séance, texte illisible ou trompeur) ; **P2** détail.
**Preuve** : V vérifié (script lancé, rendu, fichier et ligne, source ouverte) ; R rapporté ; H hypothèse (liste à part, §3).
Trié par gravité, puis par écran. Rien n'est corrigé : les corrections viennent en V7, par petits lots, après ta décision.

## 0. En bref

- **0 P0** trouvé : aucun secret, aucun paiement, identifiants D1 et KV conformes, rien ne plante (0 erreur JavaScript
  sur 79 pages × 2 comptes × 2 thèmes et 432 ouvertures de fenêtres). Limite : la perte de données n'a pas été testée
  au-delà des tests existants du site (V7 la contrôlera à chaque correction).
- **27 P1** : 10 de contenu et d'affichage, 16 de rangement (déjà validés en V3), 1 sur les tests.
- **26 P2**.
- **12 hypothèses** à part.

## 1. P1 : importants

| N° | ID inventaire | Où | Ce qui ne va pas | Preuve | Gravité | Correction proposée | Décision de Martin | État |
|---|---|---|---|---|---|---|---|---|
| C-01 | S-0148 à S-0151, S-0001… (voir `AFFICHAGE_PAR_ELEMENT.md`) | Tout le site, thème clair | Couleur « Or » trop pâle : texte blanc sur boutons principaux 4,21 pour 1, libellés de la barre du bas 3,57, petits titres 3,87 (il faut 4,5). 40 pages sur 79 (compte normal), 63 sur 79 (admin), fenêtres, lecteur. « Contraste renforcé » ne le corrige pas | V : axe-core, `donnees/contraste-clair.json` ; `public/style.css:9` | P1 | En clair, Or = `#8c5b25` (5,77 sur blanc, 4,90 sur la barre) ; test axe en thème clair sur les pages principales | | Corrigé, lot 1 (8.44.0) : Or clair #8c5b25, Chaleureux #ad502a, Muscu #c92318 ; tests `verif-lot1-contraste.test.mjs` et `verif-lot1-e2e.mjs` (axe-core, 6 pages + barre du bas) |
| C-02 | S-0047 (Affichage) | Paramètres › Affichage › Couleur principale, thème clair | Les 7 couleurs au choix gardent leur teinte du thème sombre : texte blanc sur Or 2,34, Bleu 2,61, Vert 2,44, Rouge 2,95, Violet 2,72, Rose 2,64, « Contraste élevé (jaune) » 1,41 pour 1 | V : `donnees/reglages.json` (essais 20 à 26), captures `captures/reglages/` | P1 | Une version foncée de chaque couleur en thème clair, calculée pour 4,5 pour 1 ; test | | Corrigé, lot 1 : en clair, la couleur choisie est foncée juste assez (4,6 pour 1 sur #e9e9e9), `public/boot.js` ; mêmes tests |
| C-03 | S-0049, fenêtre `notifOpen` | Fenêtre Notifications, thème sombre (celui par défaut) | Résumés « Comment… » gris `#6b6b71` sur `#121214` : 3,53 pour 1 (147 éléments) | V : `donnees/fenetres.json` | P1 | Gris `#8a8a90` (5,45 pour 1) ; test axe | | Corrigé, lot 1 : `.nitem.seen` sans opacité, texte gris normal ; test `verif-lot1-e2e.mjs` |
| C-04 | S-0008, S-0037, S-0033… | Records et mesures (Progrès et Profil), Analyses, Mon corps, Comprendre, Carte, Profil public, Données | Réglage « Livres et miles » ignoré par les mesures : poids et charges restent en kg (« 107.5 kg », « Dernière pesée : 71.5 kg ») sur 8 pages | V : `controle-unites.mjs`, `donnees/unites.json` ; `public/views-profile.js:399`, `:409`, `:442`, `public/aboutme.js:20` | P1 | Passer ces valeurs par `fmtLoad` / `units.js` ; test de rendu en « Livres et miles » | | Corrigé, lot 1 : `fmtQty` (units.js) dans perfText, bilan, Mon corps, mesures, « Ce que le site sait de moi », escalade ; la pesée se tape en lb si choisi ; en plus : « la dernière pesée » était la plus ancienne (corrigé) ; tests `verif-lot1-unites.test.mjs`, `verif-lot1-e2e.mjs`. Reste : saisie des records toujours en kg (H, lot 4) |
| C-05 | S-0026 | Séances › Carnet de séances (séances prêtes) | 24 séances annoncent une durée très différente de la somme de leurs étapes (ex. voie-perf 90 min annoncées, 61 calculées ; gym-pull 60 → 39). Liste : `CONTENU_METIER.md` §2.1 | V : `controler-catalogue.mjs` avec `sessionMinutes` du site | P1 | Durée annoncée = durée calculée par le site (sans toucher aux exercices) ; test « écart ≤ 25 % » sur les 513 séances | | Corrigé, lot 1 : 31 durées alignées sur le calcul du site (seuil du test : écart > 25 % du calcul et ≥ 5 min) ; test `verif-lot1-durees.test.mjs` sur les 513 séances. Escalade : l'estimateur reste approximatif (H) |
| C-06 | S-0152 (fenêtre Coach) | Bouton « Assistant » › fenêtre Coach | Pas d'avertissement médical à l'ouverture, alors que le coach répond aux douleurs (« Je suis courbaturé… ») (SPT-044) | V : `controle-assistant.mjs`, capture `captures/S-0152-fenetre-coach-sombre.jpg` | P1 | Ligne « Pas un avis médical… » en haut de la fenêtre ; test | | Corrigé, lot 1 : `medicalNote()` (ui.js) visible en haut de la fenêtre Coach ; test `verif-lot1-e2e.mjs` |
| C-07 | fenêtre `catOpen` | Détail d'une séance prête | Conseils (récupération, fatigue) sans avertissement médical (SPT-044) | V : `donnees/fenetres.json` | P1 | Même ligne d'avertissement ; test | | Corrigé, lot 1 : même avertissement dans le détail d'une séance prête ; aussi Carnet, Meilleures séances, Bilan (Q7) ; test `verif-lot1-e2e.mjs` |
| C-08 | S-0152 | En-tête | Chat IA voulu « joignable en 2 touches de partout » (EX-081) : le bouton « Assistant » n'est que sur 18 pages sur 79 (surtout Profil) | V : relevé V1 `donnees/crawl-user.json` | P1 | Bouton Assistant au même endroit sur toutes les pages (question Q3) ; étude CC-3 en cours | Corrigé, lot 4 (8.47.0) : bouton « 💬 Assistant » fixe dans l'en-tête, même endroit sur toutes les pages (13 pages contrôlées, 24 px au moins, rien ne dépasse) (V, `tests/verif-lot4-e2e.mjs`) |
| C-09 | S-0047, éditeur « Organiser » | Administration : retrier le site | Un admin peut réordonner et masquer les blocs de 4 pages pour tout le monde (V), mais pas déplacer une fonction vers une autre grosse entrée ni la renommer (EX-083) | V : `public/layout.js:67-92`, `:201-225` | P1 | Selon ta réponse Q4 | Corrigé, lot 3 (8.46.0) : l'éditeur « Organiser » permet aussi de renommer un bloc (bouton « ✎ Nom »), pour soi ou pour tout le monde ; le serveur garde le nom (texte simple, 60 signes) et les blocs dont l'identifiant a un tiret, qui étaient perdus avant (V, `tests/verif-lot3-e2e.mjs` et `tests/verif-lot3.test.mjs`). Déplacer une fonction d'une grosse entrée à une autre : fait par le rangement C-10 à C-25 (pages déplacées), pas par l'éditeur (choix prudent, noté) |
| C-10 | S-0008, S-0037 | Progrès et Profil | D-1 : « Records et mesures » à deux endroits, même page | V (V3) | P1 | Un seul endroit : Progrès ; l'adresse de Profil y mène | V3 validé avec tes changements (H, à confirmer) | Corrigé, lot 3 (8.46.0) : une seule page, dans Progrès ; #/profile/perfs mène à #/progress/records (V, `tests/verif-lot3-e2e.mjs`) |
| C-11 | S-0027, S-0029 | Séances et Profil | D-2 : « Mes phases » à deux endroits | V (V3) | P1 | Un seul endroit : Séances › Mes phases | idem | Corrigé, lot 3 (8.46.0) : Séances › Mes phases seulement ; l'ancienne adresse y mène (V, `tests/verif-lot3-e2e.mjs`) |
| C-12 | S-0007, S-0009, S-0010 | Progrès | D-3 : Journal à trois adresses | V (V3) | P1 | Une adresse principale, les autres y mènent | idem | Vérifié, lot 3 : déjà une seule adresse (Journal), historique et frise y mènent (V, `tests/verif-lot3-e2e.mjs` ; aucun changement de code nécessaire) |
| C-13 | S-0031, S-0008 | Profil et Progrès | D-5 : « Faire les tests guidés » à deux endroits | V (V3) | P1 | Un seul endroit : Progrès › Records, mesures et tests | idem | Corrigé, lot 3 (8.46.0) : tests guidés seulement dans Progrès › Mon bilan physique (V, `tests/verif-lot3-e2e.mjs`) |
| C-14 | S-0246, S-0428, S-0436, S-0641, S-0910, S-0190, S-0216 | Accueil, Séances, Progrès | D-6 : créer une séance par plusieurs entrées dispersées | V (V3) | P1 | Un seul bouton « Créer une séance » sur l'Accueil (ta réponse 11, EX-085), les autres deviennent des raccourcis | validé (ta réponse 11) | Pas de changement dans ce lot : un seul bouton principal « Créer une séance » sur l'Accueil depuis EX-085 (R, rapporté par la V3 ; non re-testé ici) |
| C-15 | S-0015, S-0643 | Accueil et Profil | D-11 : questionnaire des sports à deux endroits | V (V3) | P1 | Un seul endroit : Profil › Mes sports | V3 (H) | Corrigé, lot 3 (8.46.0) : questionnaire en haut de Profil › Mes sports, plus sur l'accueil du Profil ; la recherche y mène (V, `tests/verif-lot3-e2e.mjs`, `tests/finder-targets-e2e.mjs`, `tests/experience-e2e.mjs`) |
| C-16 | S-0152, S-0428, S-0427, S-0066 | Plusieurs | D-13 : quatre portes vers l'IA aux noms différents | V (boutons) | P1 | Une seule entrée « Assistant » (lié à C-08) | V3 (H) | Corrigé, lot 4 (8.47.0) : une seule entrée « Assistant » pour discuter (en-tête), même nom dans la recherche et sur l'Accueil ; les outils d'administration de l'IA gardent leurs noms d'outils (V, `tests/verif-lot4-e2e.mjs`) |
| C-17 | S-0012, S-0060 | Progrès et Administration | D-14 : « Lab » et « Laboratoire » : mêmes mots, sens différents | V (V3) | P1 | Renommer l'un des deux | V3 (H) | Corrigé, lot 3 (8.46.0) : la page admin s'appelle « Essais de l'assistant » ; « Lab » reste dans Progrès (V, `tests/verif-lot3-e2e.mjs`) |
| C-18 | S-0024, S-0158 | Séances et en-tête | D-15 : deux recherches | V (V3) | P1 | Deux noms clairs ou une seule recherche | V3 (H) | Corrigé, lot 3 (8.46.0) : la recherche de Séances s'appelle « Chercher une séance ou un exercice » ; 🔍 de l'en-tête cherche dans tout le site (V, `tests/verif-lot3-e2e.mjs`) |
| C-19 | S-0046, S-0050, S-0054 | En-tête et Paramètres | D-16 : six portes vers l'aide | V (V3) | P1 | Une entrée « Aide et nouveautés » | V3 (H) | Corrigé, lot 3 (8.46.0) : une entrée « Aide et nouveautés » dans les Paramètres (V, `tests/verif-lot3-e2e.mjs`) |
| C-20 | S-0041, S-0018, S-0467 | Profil, Séances, Paramètres | D-17 : « Partage » a trois sens | V (V3) | P1 | « Mon profil public », « Séances partagées », « Inviter quelqu'un » | V3 (H) | Corrigé, lot 3 (8.46.0) : « Mon profil public », « Séances partagées », « Inviter quelqu'un » (V, `tests/verif-lot3-e2e.mjs`) |
| C-21 | S-0049, S-0154 | En-tête et Administration | D-18 : deux « Notifications » | V (V3) | P1 | Renommer la page admin | V3 (H) | Corrigé, lot 3 (8.46.0) : la page admin s'appelle « Annonces de mise à jour » (V, `tests/verif-lot3-e2e.mjs`) |
| C-22 | S-0461, S-1023, S-1072 | Progrès, Profil, Paramètres | D-19 : « Importer une activité » à trois endroits | V (V3) | P1 | Paramètres › Données, raccourci depuis Records | V3 (H) | Corrigé, lot 3 (8.46.0) : import dans Paramètres › Données ; Records garde un raccourci (V, `tests/verif-lot3-e2e.mjs`) |
| C-23 | S-0037 | Profil | M-1 : Records et mesures devrait être dans Progrès | V (V3) | P1 | Déplacer vers Progrès | validé (ta réponse : profil → progrès) | Corrigé, lot 3 (8.46.0) : voir C-10 (V, `tests/verif-lot3-e2e.mjs`) |
| C-24 | S-0031 | Profil | M-2 : Bilan physique devrait être dans Progrès | V (V3) | P1 | Déplacer vers Progrès | validé (idem) | Corrigé, lot 3 (8.46.0) : Progrès › Mon bilan physique ; #/profile/bilan y mène (V, `tests/verif-lot3-e2e.mjs`, `tests/simple-discovery-e2e.mjs` adapté au nouvel endroit, mêmes contrôles) |
| C-25 | S-0032, S-0035 | Profil | M-5 : Mon analyse et Mes capacités : deux pages de Progrès reviennent vers Profil | V (V3) | P1 | Progrès › Analyse | validé (idem) | Corrigé, lot 3 (8.46.0) : Progrès › Mon analyse (capacités, pourquoi ces conseils) ; anciennes adresses redirigées (V, `tests/verif-lot3-e2e.mjs`) |
| C-26 | S-0074 | Paramètres | M-10 : l'icône de l'appli se règle dans « Essais d'icônes sur mon compte » | V (titre) | P1 | Administration › Modifier le site | V3 (H) | Vérifié, lot 3 : l'icône de l'appli est déjà dans Administration › Modifier le site, plus dans Affichage (V, `tests/verif-lot3-e2e.mjs`) |
| C-27 | — | Tests (CI GitHub) | La CI « Tests » de `main` est rouge depuis le 15/12 (run 49513527386) : `tests/admin-une-page-e2e.mjs:140` (glisser un bloc au doigt) dépasse 30 s en CI (Node 24) ; même échec sur la demande n° 41 (16/12). Passe 3 fois sur 3 chez moi (Node 22). Une demande peut donc passer ou échouer au hasard | V : journaux des runs 49513527386 et 49874510520 ; 3 essais locaux | P1 | Trouver la cause (évènements tactiles en CI) et rendre le test fiable **sans l'affaiblir** ; sinon corriger le code | | Corrigé, lot 1 : cause V = police DejaVu Sans du serveur GitHub, blocs plus hauts, poignée sous la barre du bas ; test réécrit plus strict (le doigt doit toucher la poignée) ; suite navigateur complète verte avec cette police |

Lignes de V3 **non reprises** : D-4 (anciennes adresses : pas un doublon visible) ; M-11 (remplacée par C-08, ta
demande de chat IA) ; M-12 (reposait sur « Martin seul », remplacée par EX-080 « site pour tout le monde ») ;
D-7 à D-10, D-12, M-3, M-4, M-6 à M-9 (preuve H : liste §3).

## 2. P2 : détails

| N° | ID inventaire | Où | Ce qui ne va pas | Preuve | Gravité | Correction proposée | Décision de Martin | État |
|---|---|---|---|---|---|---|---|---|
| C-28 | S-0031, S-0049… | Thème clair | Couleurs d'état pâles : « à renforcer » 2,19, « solide » 2,54, « en développement » 2,68 pour 1 | V : `donnees/contraste-clair.json` | P2 | `#7a5d12`, `#3f7a3a`, `#3d6b85` en clair | Corrigé, lot 4 (8.47.0) : en clair `--ok #3f7a3a`, `--warn #7a5d12`, `--info #3d6b85` ; contrôle axe « color-contrast » sans erreur en clair et en sombre (V, `tests/verif-lot4-e2e.mjs`) |
| C-29 | éditeur « Organiser mes écrans » | Paramètres › Affichage › Organiser | Texte gris 3,26 à 4,07 pour 1 en clair (39 éléments), « Masqué » 4,43 en sombre | V : `controle-complement.mjs` | P2 | Gris plus foncé en clair, plus clair en sombre | Corrigé, lot 4 (8.47.0) : un élément masqué n'est plus pâli (opacité) mais reconnu à son fond et son cadre ; contrôle axe sans erreur en clair et en sombre (V, `tests/verif-lot4-e2e.mjs`) |
| C-30 | éditeur « Organiser » | Administration | Après « Pour tout le monde », aucun bouton ne remet la mise en page d'origine pour tous (« Revenir à la base » efface seulement la sienne) | V : `public/layout.js:201-225`, `public/content.js:264` seul écrivain | P2 | Bouton admin « Remettre la mise en page d'origine pour tout le monde », avec confirmation | Corrigé, lot 3 (8.46.0) : bouton « Remettre la mise en page d'origine pour tout le monde » dans l'éditeur « Organiser » (admin seulement, deux confirmations) (V, `tests/verif-lot3-e2e.mjs`) |
| C-31 | S-0033, S-0008, S-0037 | Mon corps, Records | Point décimal au lieu de la virgule : « 71.5 kg » à côté de « +1,5 kg » | V : rendu ; `public/views-profile.js:399` | P2 | Format français partout | Corrigé, lot 4 (8.47.0) : étiquettes des courbes et barres avec virgule (« 71,5 kg ») (V, `tests/verif-lot4-e2e.mjs`) |
| C-32 | S-0050, S-0054, S-0036 | Aide, Toutes les mises à jour, Mes sports | Exemples des textes fixes en kg et km seulement (« +2,5 kg », « 10 km en 50 min ») même en « Livres et miles » | V : rendu | P2 | Exemples avec les deux unités | Corrigé, lot 4 (8.47.0) : en « Livres et miles », les exemples écrits en kg ou km donnent aussi les lb ou les miles (Aide, Toutes les mises à jour, Mes sports, consignes des exercices, petits messages, objectifs) ; en métrique, rien ne change (V, `tests/verif-lot4-e2e.mjs`, `tests/verif-lot4-units.test.mjs`). « Charges max estimées » suit aussi l'unité (trouvé au lot 3) ; le calcul des disques reste en disques en kilos, avec l'équivalence (choix prudent) |
| C-33 | S-0026 | Carnet de séances | « Voir les N autres séances » : zone de 17 px de haut (il faut 24) | V : axe `target-size` | P2 | Hauteur minimale 24 px (44 conseillé) | Corrigé, lot 4 (8.47.0) : tout résumé dépliable fait 24 px au moins (mesuré : 17 px avant) ; « Voir les 1 autres séances » devient « Voir l'autre séance » (V, `tests/verif-lot4-e2e.mjs`) |
| C-34 | S-0050, S-0074 | Paramètres › Aide et Icônes | Résumé « Comment … » trop petit | V : axe `target-size` | P2 | idem | Corrigé, lot 4 (8.47.0) : même règle (24 px au moins) ; axe ne le signalait plus (espacement suffisant), le test mesure la hauteur elle-même (V, `tests/verif-lot4-e2e.mjs`) |
| C-35 | fenêtre `quickLog` | Raconter ma séance | Résumé de 298 × 17 px | V : axe `target-size` | P2 | idem | Corrigé, lot 4 (8.47.0) : 298 × 17 px avant (mesuré), 24 px au moins après (V, `tests/verif-lot4-e2e.mjs`) |
| C-36 | S-0026 | Carnet de séances | 4 exercices d'échauffement (« Nage facile d'échauffement », footing, vélo, étirement) rangés « principal » : 16 séances affichent « Pas d'échauffement » | V : script + `checkSession` du site | P2 | Marquer ces étapes « échauffement » dans les séances concernées | | Corrigé, lot 2 (8.45.0) : nage facile, footing et vélo de départ marqués « échauffement » dans 11 séances ; footing ou étirement de fin marqués « retour au calme » (V, test `tests/verif-lot2.test.mjs`). Restent 5 séances douces sans échauffement (run-easy, abdos-express, mob-hanches, mob-epaules, recup-active) : la séance est elle-même une mise en route, remarque « repère » seulement (choix prudent, noté) |
| C-37 | S-0026 | Carnet de séances | 184 séances sans retour au calme (153 générées de 15-25 min, 31 écrites à la main dont des séances de 60 min) ; la règle est « pratique de terrain » | V : script | P2 | Selon ta réponse Q1 | | Corrigé, lot 2 (Q1) : un retour au calme ajouté aux 13 séances écrites de 40 min et plus qui n'en avaient pas, et 4 séances de course ont leur footing de fin marqué comme tel (V, test `tests/verif-lot2.test.mjs`). Les séances de moins de 40 min restent sans (Q1) |
| C-38 | S-0026 | Carnet de séances | 3 séances reçoivent « Ordre à revoir » du contrôle du site (voie-resistance, voie-perf, gen-…-endurance_doigts-2-60) | V : `checkSession` | P2 | Réordonner ou expliquer l'exception | | Corrigé, lot 2 : voie-perf (voies faciles = échauffement), voie-resistance (suspensions avant les intervalles), générateur : le travail exigeant passe avant l'endurance, seulement quand l'ordre était mauvais (3 séances générées changent, 0 disparaît) (V, test `tests/verif-lot2.test.mjs`) |
| C-39 | S-0026 | Carnet de séances | 50 séances reçoivent « Repos à allonger si c'est lourd » | V : `checkSession` | P2 | Revoir les repos ou la règle | | Sans changement, expliqué (lot 2) : la remarque est un simple « repère » qui dit « si la charge est proche de ton maximum, prends 2 à 5 min ; si c'est léger ou explosif, ce repos convient ». Ces 49 séances sont légères, explosives ou au poids du corps ; la position ACSM 2026 (PMID 41843416, résumé lu, V) ne fixe pas de durée de repos, rien ne justifie de changer la règle ni les séances |
| C-40 | S-0026 | Carnet de séances | 2 séances reçoivent « Beaucoup de séries » (str-tabata, run-cotes) | V : `checkSession` | P2 | Vérifier ; Tabata est voulu (8 × 20 s) | | Corrigé, lot 2 : la règle « beaucoup de séries » (musculation, ACSM) ne compte plus les intervalles (course, nage, cardio, ou 15 s de repos ou moins comme le Tabata) ; elle reste active pour la musculation (V, test `tests/verif-lot2.test.mjs`) |
| C-41 | S-0026 | Carnet de séances | 1 séance reçoit « Même muscle très sollicité » (gen-climbing_route-force_doigts-2-40) | V : `checkSession` | P2 | Revoir la génération | | Corrigé, lot 2 : le générateur plafonne à 12 séries le même muscle principal ; la séance passe de 45 à 40 min (V, test `tests/verif-lot2.test.mjs`) |
| C-42 | S-0026 | Carnet de séances | 6 exercices plus difficiles que le niveau annoncé (ex. dips dans « bras-maison » débutant) | V : script (`minLevel`) | P2 | Remplacer l'exercice ou monter le niveau | | Corrigé, lot 2 : pecs-maison (pompes mains surélevées et pompes avec poussée des omoplates, niveau débutant), bras-maison (dips sur chaise), gainage-grimpeur et cal-figures-debut passent en niveau avancé (figures du niveau avancé) (V, test `tests/verif-lot2.test.mjs`) |
| C-43 | S-0026 | Carnet de séances | swim-longue contient deux fois le même exercice (1 500 puis 600) | V : `public/catalog.js` | P2 | Garder (probablement voulu) : Q6 | | Fermé (Q6 : garder) |
| C-44 | « Vérifier ma séance » | Règle « sortie plus longue » | Source = article de presse (galaxus.ch) attribué à « Nielsen » ; l'étude est Frandsen et coll., Br J Sports Med 2025, PMID 40623829 ; elle mesure la distance, le site des minutes | V : `public/checksession.js:13`, résumé PubMed lu | P2 | Lien PubMed, bon auteur, phrase « adapté aux minutes » | | Corrigé, lot 2 : Frandsen et coll. 2025, lien PubMed 40623829 (V, résumé lu), phrase « l'étude compte la distance, le site compare les minutes » (V, test `tests/verif-lot2.test.mjs`) |
| C-45 | sources | Règles de repos et de séries | ACSM 2009 citée ; remplacée par la position ACSM 2026 (Currier et coll., PMID 41843416) | V : résumé PubMed lu | P2 | Citer la position 2026, relire les règles de repos et de volume | | Corrigé, lot 2 : source acsm2026 ajoutée (PMID 41843416, V), citée pour les séries et dans les fiches d'exercice ; ACSM 2009 dit qu'elle est remplacée ; la règle de repos dit que 2026 ne fixe pas de repos (V, test `tests/verif-lot2.test.mjs`) |
| C-46 | sources | `helgerud2007` | Lien vers un registre Cochrane au lieu de l'article | V | P2 | PubMed 17414804 | | Corrigé, lot 2 : PubMed 17414804 (V) ; revue complétée 39(4):665-671 |
| C-47 | sources | `tabata1996` | Lien Semantic Scholar | V | P2 | PubMed 8897392 | | Corrigé, lot 2 : PubMed 8897392 (V) |
| C-48 | sources | `donnelly2009` | Lien Semantic Scholar | V | P2 | PubMed 19127177 | | Corrigé, lot 2 : PubMed 19127177 (V). Effet de bord trouvé et corrigé : l'assistant relisait cette source pour toute question contenant « activité » ; il faut maintenant 2 mots communs ou un thème reconnu (`server/ai-evidence.js`), preuve : `tests/coach-honesty.test.mjs` échouait sans cette correction |
| C-49 | sources | `lopez2012` | Lien vers un blog en http | V | P2 | Lien de l'éditeur (Sports Technology) s'il existe, sinon le dire | | Corrigé, lot 2 : lien DOI de l'éditeur https://doi.org/10.1080/19346182.2012.716061 (R : DOI donné par la session du lot 1 ; doi.org bloqué ici, lien non ouvert : H) ; plus aucune source en http (V, test `tests/verif-lot2.test.mjs`) |
| C-50 | — | `tests/help-units-e2e.mjs:38-43` | L'étape s'appelle « le journal montre 220,5 lb » mais ne regarde pas le journal : elle appelle la fonction de calcul (c'est pour cela que C-04 n'a pas été vu) | V : lecture du test | P2 | Ajouter une étape qui lit vraiment l'écran (sans retirer l'existante) | Corrigé, lot 4 : nouvelle étape dans `tests/help-units-e2e.mjs` qui lit vraiment l'écran du journal (220,5 lb, plus de 100 kg) ; l'étape d'avant est gardée (V) |
| C-51 | S-0047 | Affichage › Langue | « English (bêta) » donne des pages moitié anglais, moitié français | V : rendu | P2 | Q2 | Corrigé, lot 4 (8.47.0, réponse de Martin) : le choix « English » est caché tant que la traduction n'est pas complète ; qui l'avait choisi garde la liste pour revenir au français (V, `tests/verif-lot4-e2e.mjs`) |
| C-52 | S-0152 | Assistant | Le bouton s'appelle « Assistant », la fenêtre « Coach » | V : rendu | P2 | Un seul nom | Corrigé, lot 4 (8.47.0) : bouton et fenêtre s'appellent « Assistant » (V, `tests/verif-lot4-e2e.mjs`) |
| C-53 | S-0001 | Accueil | Le message qui guide pour créer une séance (EX-084) est caché derrière la bulle « Aide : créer ma séance » | V : relevé V1 | P2 | Q5 | | à décider |

## 3. Hypothèses (H), à part : à prouver avant de corriger

| N° | Où | Hypothèse | Ce qui manque pour conclure |
|---|---|---|---|
| H-01 | `#/library/catalog`, `#/library/best`, `#/profile/bilan` | Parlent de blessure ou de douleur sans avertissement : écrans de conseil ? | Martin : oui (Q7). Fait au lot 1 : avertissement ajouté aux 3 pages |
| H-02 | Alerte `#toast` | Contraste mesuré pendant l'animation d'apparition | Recontrôler après C-01 |
| H-03 | Coach | « Le coach répond dès que la connexion est rétablie » s'affiche alors qu'on est connecté (serveur de test sans clé d'IA) | Essai sur le vrai site (CC-3) |
| H-04 | `public/sources.js` | `lesuer1997` (J Strength Cond Res 1997) : non trouvé dans PubMed, lien non joignable ici | Ouvrir la revue |
| H-05 | Inventaire | 32 noms d'action sans gestionnaire trouvé (la plupart gérés dans le lecteur) | Lecture de `public/player.js` |
| H-06 | Inventaire | 213 gestionnaires jamais utilisés dans les modèles : code mort ? | Lecture ciblée |
| H-07 | CI | `tests/account-device-e2e.mjs:128` a échoué une fois sur la demande n° 40 puis passé : instable ? | Plusieurs relances |
| H-08 | Durées d'escalade (C-05) | L'estimateur du site (75 s par bloc) peut être la cause plutôt que l'annonce | Ton avis de grimpeur |
| H-09 | Daltonisme | Toutes les couleurs vertes et rouges passent-elles par les 4 couleurs d'état ? | Recherche dans `style.css` |
| H-10 | V3 | D-7 à D-10, D-12, M-3, M-4, M-6 à M-9 (preuve H en V3) | Lecture du comportement |
| H-11 | `#/home/setup` | Seule page sans « Visite guidée de cette page » : voulu ? | Ta lecture |
| H-12 | V3 | Ta réponse du 16/12 vaut validation de V3 avec tes changements | Ton « OK » (Q8) |
| H-13 | Saisie d'un record ou d'une mesure (Profil › Records, « Nouvelle mesure ») | Avec « Livres et miles », la saisie reste peut-être en kg (vu dans le code : `numberField` avec l'unité de la métrique ; pas essayé) | Confirmé à la lecture (le champ prenait l'unité de la mesure) et corrigé, lot 4 (8.47.0) : saisie en lb ou miles, enregistrement en kg ou km ; une valeur non modifiée n'est pas arrondie de nouveau (V, `tests/verif-lot4-e2e.mjs`, `tests/verif-lot4-units.test.mjs`) |

## 4. Questions pour Martin (aussi dans la page « Mes étapes et mes réponses »)

Une seule fois, chacune avec une option prudente par défaut. Sans réponse, je prends le défaut.

| N° | Question | Défaut prudent |
|---|---|---|
| Q1 | Retour au calme (C-37) : en ajouter un aux séances prêtes qui n'en ont pas ? | Seulement aux séances écrites à la main de 40 min et plus (comme le fait déjà le générateur) |
| Q2 | Anglais bêta (C-51) : le garder dans les réglages ? | Le garder tel quel, avec « bêta » (rien ne change) |
| Q3 | Chat IA (C-08) : bouton « Assistant » sur toutes les pages, au même endroit ? | Oui, dans l'en-tête de toutes les pages |
| Q4 | Retri admin (C-09) : jusqu'où ? | Pour ce lot : ordre et masquage (déjà là) + remise à l'origine pour tous (C-30) ; déplacer et renommer plus tard |
| Q5 | Message guide de l'Accueil (C-53) : visible sans toucher la bulle ? | Oui, une phrase courte toujours visible au-dessus de « Créer une séance » |
| Q6 | swim-longue (C-43) : garder les deux blocs de nage ? | Garder |
| Q7 | H-01 : ces 3 pages sont-elles des écrans de conseil ? | Oui : y ajouter l'avertissement |
| Q8 | V3 : confirmes-tu que ta réponse vaut validation, avec tes changements ? | Oui |
| Q9 | Ordre des lots de correction (V7) | Lot 1 : C-01 à C-07 + C-27 (lisibilité, unités, durées, avertissements, CI) ; lot 2 : séances et sources ; lot 3 : rangement ; lot 4 : le reste |

### Réponses de Martin (16/12/2026, 20 h 50, dans le fil du projet)

| N° | Réponse | Écart avec le défaut |
|---|---|---|
| Q1 | Seulement aux séances écrites à la main de 40 min et plus | non |
| Q2 | **Cacher l'anglais jusqu'à ce qu'il soit complet** | oui : C-51 devient « retirer le choix English des réglages » (lot 4), sans supprimer les textes déjà traduits |
| Q3 | Oui, dans l'en-tête de toutes les pages | non |
| Q4 | **Tout tout de suite, y compris déplacer et renommer** | oui : C-09 complet en lot 3 |
| Q5 | **Non, garder la bulle** | oui : C-53 fermé sans changement du site |
| Q6 | Garder | non (C-43 fermé) |
| Q7 | Oui | non |
| Q8 | Oui : V3 validé | non |
| Q9 | Lot 1 lisibilité, unités, durées, avertissements, CI ; lot 2 séances et sources ; lot 3 rangement ; lot 4 le reste | non |

### Décisions de Martin pour le lot 4 (16/12/2026, dans le fil « Vérifier le site Sport »)

| N° | Décision (mots de Martin) | Où c'est fait |
|---|---|---|
| A1 | Réponse du 16/12 à 21 h 36 : « un compte admin y entrera directement, sur tous ses appareils » (pendant une maintenance, sans mot de passe administrateur). Repère : R (citée par le fil « Vérifier le site Sport », message du 17/12 7 h 45 ; demandée dans la relecture R4-03). | `server/maintenance.js` (`mayEnter`) : le rôle est relu en base à chaque demande ; un compte qui n'est plus administrateur n'entre pas ; le mauvais mot de passe reste refusé (`tests/verif-lot4.test.mjs`, `tests/maintenance.test.mjs`) |
| Écran allumé | Allumé par défaut pendant une séance, avec un réglage pour le désactiver (R, même fil, 16/12) | `public/timer.js`, `public/player.js` ; `tests/verif-lot4-e2e.mjs` |
| Thème | Thème par défaut = celui du téléphone, choix déjà fait gardé (R, même fil, 16/12 21 h 50) | `public/boot.js` ; `tests/verif-lot4-e2e.mjs` |

### Constats du recontrôle V8 et lot 7 (17/12/2026)

Source : `docs/verification/RECONTROLE.md` (V8). Décisions de Martin données le 17/12 à 13 h 12 dans le fil « Vérifier le site Sport » (R).

| N° | Constat (court) | Gravité | Décision ou correction | Preuve |
|---|---|---|---|---|
| N-01 | Trois portes vers l'aide : 🔍, « Aide et nouveautés », Assistant | P2 | Martin : « oui c pas pareil » → on garde les trois, rien ne change | RECONTROLE.md §3 |
| N-02 | Mon corps restait en kg et cm avec « Livres et miles » | P2 | Corrigé (8.50.0) : saisie en lb et pouces, enregistrement en kg et cm, autre unité rappelée | `tests/verif-lot7.test.mjs`, `tests/verif-lot7-e2e.mjs` |
| N-03 | « coach » restait à la place d'« assistant » dans la fenêtre d'aide | P2 | Corrigé (8.50.0) ; le « coach vocal » des séances garde son nom | `tests/verif-lot7.test.mjs` |
| N-04 | Bouton 💬 sans mot visible à 360 px | P2 | Martin : « oui c mieux sinon c pas très clair » → mot « Assistant » écrit sous 💬 (8.50.0) | `tests/verif-lot7-e2e.mjs` (360 px, clair et sombre, 4 pages) |
| N-05 | Sous-titre d'Affichage promettait des « icônes » | P2 | Corrigé (8.50.0) | `tests/verif-lot7.test.mjs` |
| H-14 | `#/progress` ou `#/profile` tapés à la main rouvrent la dernière sous-page vue | H | Déjà le cas avant les lots ; à confirmer par Martin | RECONTROLE.md §3 |
| H-15 | 15 pages ouvertes seulement par des actions du code, non cliquées une à une | H | À couvrir par l'audit utilisateur | RECONTROLE.md §3 |
