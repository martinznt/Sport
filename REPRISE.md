# REPRISE — Séances entraînement (site Sport)

Ce fichier dit **où le travail s'est arrêté** et **quoi faire ensuite**. Il est tenu à jour à chaque tâche, par toute IA qui
travaille sur ce dépôt. Martin donne toujours le même prompt (section 1) ; c'est ce fichier qui change, jamais le prompt.
Dossier complet de passation : `docs/passation/` (lire `docs/passation/LISEZ-MOI.md` d'abord).

---

## 1. Le prompt unique (Martin le copie tel quel, à chaque fois, dans n'importe quelle IA)

```
Tu reprends un de mes sites web. Je ne suis pas développeur : réponds en français simple, en phrases courtes.

1. Ouvre le fichier REPRISE.md à la racine du dépôt GitHub que je t'ai donné (ou que je t'ai collé) et suis-le à la lettre.
   Il dit où le travail s'est arrêté, les règles à respecter et quoi faire ensuite.
2. Si tu ne peux pas lire le dépôt toi-même, dis-moi exactement quel fichier coller (un à la fois) et je le colle.
3. Fais la PREMIÈRE tâche non cochée de la section « Tâches » de REPRISE.md, entièrement, avec son test. Ne me pose
   aucune question : si une information manque, prends l'option la plus prudente et la plus facile à annuler, et note-la.
4. Quand une tâche est finie et testée : coche-la dans REPRISE.md, écris une ligne dans « Journal » (date, ce qui est
   fait, tests lancés et résultat), enregistre (commit) et passe à la tâche suivante. Ne dis jamais « testé » sans
   avoir lancé le test.
5. Si tu dois t'arrêter (limite, erreur, fin de conversation) : écris dans « Point d'arrêt » ce que tu faisais, ce qui
   reste et la prochaine commande exacte, puis enregistre. La prochaine IA repartira de là.
6. À la fin de ta réponse, dis-moi en 3 lignes maximum : ce qui est fait, ce qui reste, et ce que JE dois faire
   (par exemple : fusionner une demande de fusion, avec son lien).
```

---

## 2. Règles du dépôt (à ne jamais enfreindre)

1. Lire `AGENTS.md` s'il existe, puis `docs/passation/LISEZ-MOI.md`, avant de toucher au code.
2. Aucune clé d'API, aucun mot de passe ni secret dans le code, les tests, les journaux ou les messages (secrets Cloudflare
   seulement : `GEMINI_API_KEY`, `EDIT_PASSWORD`…).
3. Ne jamais changer l'identifiant de la base D1 (`96b79d1b-00a4-4471-be3d-12eeaa27e170`) ni du KV `SEANCES_KV`
   (`31069536a98340b08806589d340ae9c8`), ne supprimer aucune donnée : migrations **additives** seulement. Les 487 séances
   de Martin doivent toujours se relire sans perte (test de migration si le modèle change).
4. Tout reste gratuit : aucun service, aucune IA ni bibliothèque payante. Le plus possible **sans IA** ; l'IA est facultative.
5. Chaque nouveauté et chaque correction a son test ; vérifier que le test **échoue sans** la correction. Ne jamais
   supprimer ni affaiblir un test.
6. Textes du site en français simple. Deux unités quand il y a une mesure (kg et lb, km et miles).
7. Contrôles : `npm ci` (une fois), `npm run check`, `npm test` (unitaires, doit finir sans « FAIL »), puis seulement les
   fichiers `tests/*-e2e.mjs` liés au changement (navigateur Playwright, écran 360 × 800). Ne dis jamais « testé » sans
   avoir lancé la commande. Détails et pièges : `docs/passation/METHODE_ET_PIEGES.md`.
8. Après un changement dans `public/` : mettre à jour la liste de précache si un fichier est ajouté (`public/sw.js`
   `SHELL` ET `PUBLIC_FILES` de `worker.js`, identiques).
9. Jamais de commit dans `main`. Une branche + UNE demande de fusion intitulée « ✅ À FUSIONNER — … ». Martin fusionne
   lui-même ; la fusion met le site en ligne.
10. Ne jamais inventer un conseil d'entraînement : source lue, sinon « pratique de terrain, non prouvé, à vérifier ».
    Le site ne remplace jamais un avis médical.
11. Ne rien cocher ni choisir à la place de Martin dans le site.

---

## 3. État (voir `docs/passation/ETAT.md` pour le détail, mis à jour à chaque tâche)

- Base : site Sport **8.35.0** + mode maintenance + correctif Gemini (`main` = `c485100`). Branche de travail :
  `claude/project-thread-empmj1` (demande de fusion « ✅ À FUSIONNER — Sport v1 » ouverte en brouillon).
- Décisions validées de Martin : Sport v1 pour lui seul ; 4 sports (escalade, course, renforcement, musculation) ;
  natation et sports libres masqués sans rien supprimer ; objectif « séance en moins d'une minute » ; pas de chat IA ;
  le moins d'IA possible ; tout gratuit ; fiabilité avant nombre de fonctions.
- Registre des exigences : `docs/passation/REGISTRE_EXIGENCES.md` (SPT-001 à SPT-063, avec statut et preuve).
- « Création de recette » dit par Martin = création de **séance** dans Sport (interprétation à confirmer).
- Rien n'est « vérifié en réel » : aucun essai sur le Galaxy A05s, aucun appel réel à Gemini depuis ce dépôt.

---

## 4. Tâches (faire la première non cochée)

- [x] **S-ORG1 — Organisation comme le Livre de recettes (1/3)** : barre du bas à 4 onglets (Accueil, Séances, Progrès, Profil), ⚙ Paramètres + nom du compte en haut à droite, « ? » Nouveautés et aide en haut à gauche ; Paramètres = Mon compte, Notifications, Affichage, Données, Nouveautés et aide, Partager le site, Administration (titre + sous-titre, rien à dérouler).
- [x] **S-ORG2 — Organisation (2/3) : Administration** rangée comme Recettes (Comptes et accès · Contenu · IA du site · Apparence du site · Sauvegardes et diagnostic), tout visible sans rien dérouler.
- [x] **S-ORG3 — Organisation (3/3) : Accueil** allégé (séance express en haut, aujourd'hui, prochaines séances, le reste derrière « Voir tous les détails ») et Profil regroupé. **Fait le 11/12** : accueil simple = express, aujourd'hui, programme, créer ; le reste derrière « Tout l’accueil » ; Profil en 3 groupes visibles.
- [x] **S0 — Inventaire** de ce que Sport 8.35 fait déjà pour chaque exigence (`docs/passation/INVENTAIRE.md`) et point de départ des tests. **Remplacé** par le registre `docs/passation/REGISTRE_EXIGENCES.md` (statut et preuve par exigence) : pas de fichier INVENTAIRE séparé.
- [x] **S1 — Masquer natation et sports libres** (SPT-005, SPT-033) : rien supprimé, réversible dans Profil › Mes sports ; test des 4 sports et de la conservation de l'historique.
- [x] **S2 — Séance express** (SPT-010, 011, 013, 014) : à l'accueil, 4 sports en un toucher → durée et lieu préremplis → « ▶ Commencer » ; séances types relançables en un geste ; test de gestes (≤ 4 touchers) à 360 × 800.
- [x] **S3 — Création par texte sans IA** : coller ou dicter « 4×8 tractions, repos 2 min » (existe : « ✍️ Écrire des exercices »). Méthode Recettes : 15 à 20 textes réels variés → script qui montre ce qui est compris → corriger → un test par défaut. **Fait le 11/12** (`tests/s3-texte.test.mjs`).
- [x] **S4 — « Vérifier ma séance »** sans IA (fait le 11/12 : échauffement, ordre, repos, volume, retour au calme, pic de course, avec sources). **Fait aussi le 11/12** : « même muscle très sollicité » et réparation en un toucher (ordre, échauffement, retour au calme) ; `tests/checksession.test.mjs`, `tests/checkfix-e2e.mjs`.
- [x] **S5 — Pendant et après la séance** (SPT-020 à 023) : séries cochées, reprise après coupure, questionnaire de fin ≤ 30 s, récurrences (mardi/vendredi), phases « 2 h bloc, 30 min, 2 h voie », cotations de salle intactes. **Vérifié le 11/12** : déjà présent et couvert par les tests existants (player, player-snapshot, agenda, phaseplan, climb-grades-e2e, objectives-phases-e2e), tous verts.
- [x] **S6 — IA : bascule et diagnostic** (SPT-040) : modèle Gemini suivant puis Workers AI ; « Tester les IA » avec le message exact du service ; voie de secours sans IA partout. **Fait le 11/12** (`server/ai-runtime.js`) : 2e modèle Gemini puis Workers AI (sans images) ; clé refusée → Workers AI seulement ; tests `gemini.test.mjs`, `gemini-workflows.test.mjs`.
- [x] **S7 — Sources et avertissement** (SPT-041 à 045) : sources croisées avec lien, « pratique de terrain, non prouvé, à vérifier » sinon, avertissement médical sur chaque écran de conseil. **Vérifié le 11/12** : sources avec lien ou « pratique de terrain, non prouvé » (checksession, fuel), avertissement médical présent sur les écrans de conseil (25 fichiers). Contrôle par lecture du code, pas écran par écran.
- [x] **S8 — Administration sans IA** : rôles par cases, blocage d'une fonction par personne ou groupe, réglages par défaut des nouveaux comptes, barre du bas réglable, journal des actions. **Fait le 11/12** : rôles par cases (déjà là), couper l’assistant ou le partage pour un compte (refus serveur, réglage privé), réglages des nouveaux comptes, barre/pages réglables pour tous (déjà là : « layout » global), journal (déjà là). Tests `s8-admin.test.mjs`, `s8-admin-e2e.mjs`. **Pas fait** : blocage par groupe (pas de groupes dans Sport).
- [x] **S9 — Affichage et aide** : clair/sombre puis style, teintes Noir/Marron/Ardoise, bulles « ? » + « Niveau d'aide », bouton Retour à l'endroit exact, « ? » Nouveautés et aide. **Fait le 11/12** : Affichage réorganisé, teinte Noir/Marron/Ardoise (`tint-e2e.mjs`), Niveau d’aide (`help-units-e2e.mjs`), Retour à l’endroit exact (déjà là, app.js).
- [x] **S10 — Données** : sauvegarde zip complète + restauration, « Ce que le site sait de moi », test « le nombre de séances est le même après mise à jour ». **Fait le 11/12** : « Ce que le site sait de moi » (`aboutme.test.mjs`) ; sauvegarde/restauration déjà là (`backup.test.mjs`, `backup-e2e.mjs`).
- [x] **S11 — Unités** : kg/lb, km/miles, min/km et km/h partout. **Fait le 11/12** (`units.test.mjs`, `help-units-e2e.mjs`).
- [x] **S12 — Vérification finale** : toute la suite de tests, captures 360 px, `/api/health` après la mise en ligne, guide d'essai de 10 minutes pour Martin sur son A05s (`docs/passation/GUIDE_ESSAI_A05S.md`). **Fait le 11/12** : suites complètes vertes (121 unitaires, 34 navigateur), revue Opus corrigée, CI verte, PR #31 fusionnée (2db4e97), Workers Builds production verte ; guide `docs/passation/GUIDE_ESSAI_A05S.md`. **Non fait par l'IA** : lecture de `/api/health` en ligne (adresse bloquée ici) et essai sur le téléphone → Martin.
- [x] **S13 — Vrais essais du bouton « ⚡ Proposer ma séance »** (demande de Martin du 11/12 : « fais des vrais essais de création de séance ») : 450 séances créées dans le navigateur par le vrai parcours (6 sports × 5 buts × 5 durées × 3 lieux : tout le matériel, tapis seul, rien). Avant : 80 séances sur 150 fausses (muscu « endurance » 90 min → 24 min ; renfo 90 min avec 4 fois « Blocage bras à 90° » ; « voies modérés » ; 4×4 de 17 min pour 75 min ; séances de 20 min qui en durent 35). **Fait le 11/12 (8.38.0)** : partie « travail » remplie (exercices complémentaires, course ou nage facile), aucun exercice repris d'une phase à l'autre, structures réduites sur les parties courtes, volume de grimpe facile pour finir, accord « voies modérées/soutenues ». Tests : `tests/creation-ui-essais-e2e.mjs` (0 défaut sur 450), `climbplan.test.mjs`, `sportplan.test.mjs` (échouent sans la correction).
- [x] **S14 — Essais suivants** : deux sports dans une séance (60), forme du jour (54), séance express et « 🎲 Surprise » (144). **Fait le 11/12 (8.39.0)** : muscu « épuisé » 120 min → 89 min corrigé (séries ajoutées aux exercices complémentaires) ; surprise d'escalade de 20-30 min qui durait 37-44 min corrigée (minimum 40 min retiré). `tests/creation-ui-essais-e2e.mjs` : 708 séances, 0 défaut ; `tests/surprise.test.mjs`.
- [x] **S15 — Objectif chiffré et cotation** : toutes les mesures de chaque sport × 3 durées, et cotation d'escalade × 4 durées (501 séances). **Fait le 11/12 (8.40.0)** : test de 12 min choisi en renfo/poids du corps qui durait 66-110 min → préparé en courant ; objectif de cotation sur 20 min qui durait 40 min → séance courte sans montée séparée. `tests/creation-ui-essais-e2e.mjs` : 1 209 séances, 0 défaut ; `sportplan.test.mjs`, `climbplan.test.mjs`.
- [x] **S16 — Aucun bouton « Plus »** (demande de Martin du 11/12) : vérification des 46 pages, dossiers ouverts. **Fait le 11/12 (8.41.0)** : « Plus précis › » → « 🎯 Objectifs détaillés › », « Voir plus » du journal → « Afficher la suite (N) ». Tests `navigation-coach-e2e.mjs` (toutes les pages) et `creator-step1-e2e.mjs`.
- [x] **S17 — Ergonomie complète et aides comme Recettes** (demande de Martin du 11/12, 20 h 04) : barre du bas pleine largeur ; plus aucun bloc « à dérouler » qui cache des fonctions (Séances, Accueil, Planning, fiche du jour) ; grandes rubriques visibles avec les petites fonctions dedans ; Administration en 6 rubriques ; « Pour commencer » qui se coche tout seul ; bulles « ? » ; « 🧭 Trouver mon objectif » en 3 étapes ; analyse et sources : `docs/passation/ERGONOMIE_2026-12-11.md`. **Fait le 11/12 (8.42.0)** : + « 🧭 Barre du bas » réglable par les admins (type additif `tabs`). `tests/ergonomie-e2e.mjs` (9), `tests/guidance.test.mjs` (6), `tests/global.test.mjs` ; 122 unitaires et 36 fichiers navigateur verts.

---

- [x] **S18 — Administration comme le Livre de recettes** (demande de Martin du 12/12 : « je veux vraiment pareil dans sport ») : 6 réglages (Personnes et accès, Signalements et demandes, Séances exercices et objectifs, Modifier le site, IA du site, Données et sauvegardes), chacun UNE page avec sommaire collant ; anciennes adresses → page de la rubrique, descente à la section ; une carte par compte (rôle, fonctions coupées, bloquer / rendre l'accès, nouveau mot de passe, renommer) ; cases « Montrer » dans « Tout ce qui a été modifié » ; éditeur de page avec les vrais blocs et une poignée ⠿ à glisser au doigt. Serveur : colonne additive `users.blocked_at`, route `POST /api/admin/users/:id/(access|password|rename)` (rôle Utilisateurs ; jamais sur soi ; autre admin = super-admin seulement ; mot de passe jamais écrit dans le journal). **Fait le 12/12 (8.43.0)** : `tests/admin-une-page-e2e.mjs` (8 étapes, dont glisser au doigt en vrai tactile Chromium).
  - Non fait, volontairement : « voir comme » une personne précise (Sport garde les données des membres privées ; « Voir l’app comme un nouveau membre » reste) ; rôles créés librement avec mot de passe propre (Sport a 5 rôles fixes cochés par personne) ; « couper en deux » un élément (demande floue).

## 5. Point d'arrêt

12/12/2026 après-midi (Paris) : **S18 fait** (8.43.0), demande de fusion depuis `claude/project-thread-empmj1`. Si elle n'est pas fusionnée : vérifier la CI « test », puis fusionner et contrôler `/api/health` = 8.43.0. Ensuite : essai de 10 minutes de Martin (`docs/passation/GUIDE_ESSAI_A05S.md`).

---

## 6. Journal (une ligne par tâche finie, la plus récente en bas)

- 2026-12-10 — Départ : `npm ci` + `npm test` : 109 fichiers verts, 1 rouge (`tests/planning-server.test.mjs`, dates figées en octobre,
  corrigé en dates relatives). Dépendances (`jsqr`) installées par `npm ci`.
- 2026-12-10 — S1 : natation et sports libres masqués (`public/v1.js`, `brain.js`, `sportprefs.js`, Profil › Mes sports). Tests : `tests/v1-sports.test.mjs` 6/6 (échoue sans le code), `tests/v1-sports-e2e.mjs` 3/3 à 360 × 800, `tests/sports-never-e2e.mjs` 3/3 ; unitaires 111 fichiers verts. Sources : `docs/passation/SOURCES_ET_ANALYSE.md`.
- 2026-12-10 — S-ORG1 : organisation de Recettes appliquée (barre, en-tête, Paramètres). Tests : unitaires 111 fichiers verts ; navigateur `experience-e2e` 17/17, `admin-clarity-e2e`, `app-icons-e2e`, `icon-creator-e2e`, `install-e2e` verts (tests adaptés : déconnexion dans Mon compte, 4 onglets, 7 rubriques ; `admin-clarity` comptait 19 lignes alors que `main` en a 20 depuis le mode maintenance : déjà rouge sur `main`).
- 2026-12-10 — S-ORG2 : Administration en 5 groupes visibles (aucun bloc à dérouler). `admin-clarity-e2e` vert.
- 2026-12-10 — S2 : « ⚡ Séance express » en haut de l'accueil (`express-core.js`, `views-express.js`, `expressSession` dans `views-climbplan.js`) : sport → « ▶ Commencer » = 2 touchers ; durée/lieu retenus par sport ; « Refaire ma dernière séance » ; séances types. Tests : `tests/express.test.mjs` 4/4, `tests/express-e2e.mjs` 4/4 à 360 × 800 ; unitaires 112 fichiers verts ; `tests/e2e.mjs` 83/83 (adapté : Paramètres en haut à droite, idée via « ? », déconnexion via Mon compte), `experience`, `free-session`, `simple-discovery` verts.
- 2026-12-11 — Création allégée : étape 1 = sport, but du jour, temps, forme, lieu (« Sans matériel » ajouté), puis « ⚡ Proposer ma séance » ; le reste dans « Plus de réglages ». Test `tests/creator-step1-e2e.mjs` 5/5.
- 2026-12-11 — S4 « Vérifier ma séance » (`public/checksession.js`, `views-check.js`) : 0 alerte sur les 513 séances du catalogue ; `tests/checksession.test.mjs` 8/8.
- 2026-12-11 — Carte « Manger autour de la séance » (`public/fuel.js`) avant et après la séance, chiffres seulement si le poids est connu (ISSN 2017, ACSM 2016) ; `tests/fuel.test.mjs` 4/4.
- 2026-12-11 — Objectifs : date visée et rythme (avance / dans les temps / retard) pour les objectifs en nombre de séances ou de voies (`public/goalpace.js`) ; `tests/goalpace.test.mjs` 4/4.
- 2026-12-11 — Correction de l'en-tête qui débordait de 3 px à 390 px (cause des échecs de la vérification GitHub « test ») ; test qui échoue sans la correction (`tests/express-e2e.mjs`).
- 2026-12-11 — Version 8.36.0 + Nouveautés. Grande analyse : `docs/passation/GRANDE_ANALYSE_2026-12-11.md`.
- 2026-12-11 — Revue Opus complète (10 points : rythme des objectifs faux, décalage d'un jour, brouillon effacé par la séance express, « Sans matériel » ignoré, mémoire partagée entre comptes, alerte course sur d'autres sports, natation cachée après l'avoir choisie, masquage pour tous les membres, carte de l'assistant périmée, condition du sport écrit) : tous corrigés, unitaires 115/115.

- 2026-12-11 — Test ajouté pour 3 corrections de la revue (brouillon gardé, mémoire par compte, « Sans matériel ») : il échoue sans chacune d'elles (`tests/express-e2e.mjs`, 8 étapes).
- 2026-12-11 — Écran de maintenance : le bloc « Je suis administrateur » s'ouvrait tout seul avec le message en rouge (défaut déjà présent sur `main`, `tests/maintenance-e2e.mjs` rouge sur `main`) ; corrigé, test qui échoue sans la correction. `admin-search-e2e` adapté (déconnexion dans Mon compte).
- 2026-12-11 — Demandes de Martin (7 h 33) : mises à jour automatiques comme Recettes (`public/update-gate.js`, jamais pendant une séance ou une saisie) ; icône « Sommet doré » pour tous, choix réservé aux admins (Administration › Apparence › Icône) ; plus de menu ☰ ni de « Plus … » ; Compte = nom, mot de passe, déconnexion, suppression ; Profil en 3 groupes ; Affichage réorganisé.
- 2026-12-11 — Vrais essais de création : 3 456 séances générées (`tests/creation-essais.test.mjs`) → 3 défauts corrigés (90 min rendues en 65 min, escalade sans mur trop courte, exercice répété dans l’échauffement).
- 2026-12-11 — Recherche : `tests/finder-targets-e2e.mjs` vérifie que les 37 résultats mènent à leur réglage (2 défauts corrigés : profil sportif, langue).
- 2026-12-11 — Sources comparées règle par règle au générateur : `docs/passation/GRANDE_ANALYSE_2026-12-11.md` §9 (ACSM 2026 lu en résumé seulement, non ajouté à sources.js).
- 2026-12-11 — S6, S8, S9 (teinte), S4 (réparations) ; version 8.37.0 + Nouveautés.
- 2026-12-11 — S12 : PR #31 fusionnée (2db4e97) après revue Opus (mise à jour jamais pendant une saisie, session non prolongée par /api/global, « Tester l'IA » sans relais) et CI verte.
- 2026-12-11 — S13 : 450 vraies créations par « ⚡ Proposer ma séance » ; 80/150 fausses avant, 0/450 après (8.38.0).
- 2026-12-11 — S14 : 708 vraies créations (deux sports, forme, express, surprise), 10 défauts corrigés (8.39.0).
- 2026-12-11 — S15 : objectifs chiffrés et cotations, 11 défauts corrigés, 1 209 essais au total (8.40.0).
- 2026-12-11 — S16 : plus aucun bouton « Plus », contrôlé sur toutes les pages (8.41.0).
- 2026-12-12 — S18 : Administration comme le Livre de recettes (6 réglages = 6 pages avec sommaire, carte par compte avec blocage d’accès, nouveau mot de passe et renommage, signalements et demandes ensemble, « Montrer », éditeur de page à glisser au doigt) (8.43.0).
- 2026-12-11 — S17 : ergonomie complète (barre du bas pleine largeur, plus de blocs à dérouler, Administration en 6 rubriques, « Pour commencer », bulles « ? », « Trouver mon objectif », barre du bas réglable par les admins) ; analyse et sources : `docs/passation/ERGONOMIE_2026-12-11.md` (8.42.0).
- 2026-12-24 — 8.67.0 (PR #69) : « Qui a accès à quoi », bouton ajouté par l'admin, mots expliqués, fonctions reprises de Recettes, dessins au trait, analyse (`docs/verification/ANALYSE_24_12.md`), « Propositions » (34 idées, 20 pour Sport). Tests : unitaires sans échec ; navigateur 62 fichiers, 59 verts du premier coup, 3 relancés verts après réparation.
- 2026-12-25 — 8.67.1 : liens vers les tests dans « Mises en ligne », questionnaire à plusieurs réponses, défauts trouvés par l'audit de nuit réparés (boutons d'un seul signe sans nom, fenêtre d'un mot qui restait par-dessus la page suivante, jour du plan caché sous le panneau). Les deux audits de nuit deviennent rouges quand un essai échoue (avant, ils restaient verts).
- 2026-12-25 — 8.70.0 : idées communes C01 à C08 (mêmes fichiers que dans Recettes : `mien*.js`, `photo-cadre.js`, `accueil.js`, `journee*.js`, `repas.js`, `affiche.js`) : À ma façon, Ma journée, repas autour de la séance, Mon année en affiche, accueil selon le moment. Routes `/api/mien` et `/api/mien/agenda`.

## Vérification indépendante

Méthode et règles : [docs/verification/LISEZ-MOI.md](docs/verification/LISEZ-MOI.md) ; plan complet : [docs/verification/PLAN.md](docs/verification/PLAN.md) ; point d'arrêt : [docs/verification/POINT_ARRET.md](docs/verification/POINT_ARRET.md).
Chaque étape est une conversation courte qui se termine par un fichier dans `docs/verification/`. Aucune correction avant V3 validée et V6 écrit.

- [x] **V0 — Installer la méthode dans le dépôt** (cette demande de fusion).
- [x] **V1 — Inventaire complet** (fait le 16/12, 2 789 éléments) : `docs/verification/INVENTAIRE.md` (tous les fichiers, écrans, réglages, boutons, routes ; numéros S-001…).
- [x] **V2 — Exigences et questions groupées** (16/12 ; réponses de Martin reçues le 16/12) : `docs/verification/EXIGENCES_VERIF.md` + un seul message de questions à Martin.
- [x] **V3 — Rangement (grosses entrées, doublons, fonctions mal placées)** (16/12 ; validé par Martin avec ses changements, à confirmer en Q8 de CONSTATS.md) : `docs/verification/RANGEMENT_AVANT_APRES.md`, à valider par Martin avant tout code.
- [x] **V4 — Contenu métier** (séances ; fait le 16/12, 513 séances contrôlées) : `docs/verification/CONTENU_METIER.md`.
- [x] **V5 — Affichage, aperçus et accessibilité** (fait le 16/12, 2 thèmes, 360 px) : `docs/verification/AFFICHAGE_ACCESSIBILITE.md`.
- [x] **V6 — Tableau des constats** (écrit le 16/12 : 0 P0, 27 P1, 26 P2 ; décisions de Martin attendues) : `docs/verification/CONSTATS.md`. (livré : fichier présent, vérifié le 26/12)
- [x] **V7 — Corrections par petits lots** (une branche `claude/verif-sport-<lot>` et une demande « ✅ À FUSIONNER » par lot). (livré : lots 1 à 7 fusionnés les 17 et 18/12, vérifié dans l’historique git)
- [ ] **V8 — Re-contrôle indépendant** : `docs/verification/RECONTROLE.md` (conversation neuve).
