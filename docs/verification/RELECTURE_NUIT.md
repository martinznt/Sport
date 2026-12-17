# Relecture indépendante des corrections de la nuit (16 → 17 décembre 2026)

Relecteur : une session Claude Code dans le cloud (pas l'ordinateur de Martin). Je ne corrige rien : je relis et je note.
Branche : `claude/verif-relecture-nuit` (dépôt `martinznt/Sport`), partie de `main` = `6b74935e08abe090d322784d216e8e2698a19afd`.

Repères : **V** = vérifié (commande lancée ou code lu) ; **R** = rapporté (écrit par une autre session, pas refait) ;
**H** = hypothèse. Gravité : **P0** bloquant, **P1** important, **P2** détail.

## Méthode (pour chaque lot qui a une demande « ✅ À FUSIONNER »)

1. Épingler la branche et le SHA complet relus.
2. Lire tout le changement ligne par ligne (`git diff main...branche`).
3. Pour chaque correction : lancer son test sur le commit d'avant la correction (il doit échouer), puis après (il doit passer).
4. Aucun test supprimé, désactivé (`skip`, `todo`, `only`) ou affaibli ; aucun secret ; identifiants D1 et KV inchangés.
5. Textes du site en français simple ; deux unités quand il y a une mesure ; version changée partout.
6. `npm run check`, `npm test`, tests navigateur liés.

## Décisions prises sans Martin (option la plus prudente)

- Un lot dont la demande de fusion n'a pas le titre « ✅ À FUSIONNER » (brouillon ou « en cours ») n'est **pas prêt** : je ne le relis pas, la reprise suivante le regardera.
- Une branche sans demande de fusion n'est **pas prête**, même si son point d'arrêt dit que le travail est fini.
- 21 h 53 : un autre fil (« Vérifier le site Sport ») m'a demandé de fusionner moi-même et de commenter les demandes. **Refusé** : ta consigne à cette session dit « Ne fusionne rien », et une fusion met le site en ligne. Si tu veux ces fusions automatiques, dis-le directement à une session.
- `docs/verification/POINT_ARRET.md` : j'ajoute ma section en haut, sans effacer celle des autres étapes.

## État des lots

| Lot | Branche | État au 16/12, 21 h 25 (Paris) | Relu ? |
|---|---|---|---|
| Sport lot 1 | `claude/verif-sport-lot1` (`89fea967271c87260503b27b8b639cc632d36e5c`) | Demande n° 43 « ✅ À FUSIONNER » depuis 21 h 47 | **Oui, 22 h 02 : 0 P0, 0 P1, 4 P2** |
| Sport lot 2 | `claude/verif-sport-lot2` (`c8883063e23fbaae513b37ba1ee3df21da51f310`) | n° 44 « ✅ À FUSIONNER » | **Oui, 17/12 2 h 00 : 0 P0, 0 P1, 4 P2** |
| Sport lot 3 | `claude/verif-sport-lot3` (`d43a2518c7c200c7e9d8aaf3d375930a017ba1af`) | n° 45 « ✅ À FUSIONNER » | **Oui, 17/12 2 h 11 : 0 P0, 1 P1, 3 P2** |
| Sport lot 4 | `claude/verif-sport-lot4` (`f87a0ff37a8cfc59a4dd0a7980cea2cff9352586`) | n° 46 « ✅ À FUSIONNER » | **Oui, 17/12 3 h 16 : 0 P0, 3 P1, 2 P2** |
| Sport lot 5 | `claude/verif-sport-lot5` (`1e30ad34392860afc2ce727b65f2301bb3862917`) | n° 47 « ✅ À FUSIONNER » | **Oui, 17/12 3 h 46 : 0 P0, 0 P1 propre, 3 P2** (hérite des P1 des lots 3 et 4) |
| Recettes partie 1 | `claude/verif-recettes-corr-creation` (`5c233041…`, relu d'abord à `120a575`) | Demande n° 264 (livre-de-recettes), 4.61.5 | **Oui, 17/12 7 h 10, ajout relu 7 h 20 : 0 P0, 0 P1, 6 P2** |
| Recettes partie 2 | `claude/verif-recettes-rangement` (`c8a7f29a…`) | Demande n° 265, 4.62.0 | **Oui, 17/12 7 h 30 : 0 P0, 2 P1, 2 P2** |
| Recettes partie 3 | `claude/verif-recettes-nouveautes` (`9354ad7c…`) | Demande n° 266, 4.63.0 | **Oui, 17/12 7 h 30 : 0 P0, 1 P1 propre (+ 2 hérités), 3 P2** |

## Mise à jour du 17/12, 9 h 13 – 9 h 20 (corrections après la relecture)

Fusionnées par le compte `martinznt` à 7 h 41 (V : API GitHub, `merged_by`) : Sport n° 43 (lot 1), n° 44 (lot 2),
Recettes n° 264 (partie 1). Les autres lots ont reçu des corrections de mes constats ; relues :

| Constat | Correction | Preuve | État |
|---|---|---|---|
| R3-01 (P1) APP_MAP | `server/assistant.js` décrit le nouveau rangement ; nouveau test `tests/verif-lot3-appmap.test.mjs` (lot 3, `9937cb6`) | Test rouge sur l'ancien lot 3 (`d43a251`), vert sur `f2e14f0` (V) | **Corrigé** |
| R3-02, R3-03 (P2) | `finder.js` et `views-settings.js` : onglets et noms à jour (testés par le même fichier) | V, diff lu | Corrigé |
| R4-01 (P1) lien `node_modules` | Lien retiré (`59ee549`) ; `.gitignore` : `node_modules` (couvre aussi un lien) | `git ls-tree` lots 4 et 5 : plus de `node_modules` (V) | **Corrigé** |
| R4-02 (P1) test GitHub rouge | Cause trouvée : `public/state.js` retirait des clés de `localStorage` en le parcourant (l'ordre des clés peut changer). Maintenant : liste des clés lue d'abord (`lsKeys`). Test `tests/verif-lot4-movelocal.test.mjs` | Test rouge sur l'ancien lot 4 (`f87a0ff`, « tour 0 »), vert après (V). `account-device-e2e` 3 fois sur 3 vert sur le lot 5 (V). GitHub `test` vert sur le lot 4 `38839f3` (V : API) | **Corrigé** |
| R4-03 (P1) admin sans mot de passe en maintenance | `CONSTATS.md` l. 140 cite maintenant la réponse de Martin du 16/12 à 21 h 36 : « un compte admin y entrera directement, sur tous ses appareils » | Citation **rapportée** par le fil « Vérifier le site Sport » (R) ; je ne peux pas la lire à la source | **Passé en P2 (R)** : à confirmer par Martin d'un mot |
| R-REC2-01 (P1) `a04` rouge | Le test lit « 300 g (≈ 10,6 oz) beurre » ; il vérifie toujours « cuisine = fiche » et « courses = fiche » (`d0c35356`) | `a04-calculateurs` 11/11 ici sur `b613787` ; GitHub `tests` et `browser` verts sur #265 `b613787` et #266 `ea897e9` (V) | **Corrigé** |
| R-REC2-02 (P1) lien `node_modules` | Retiré (`b6137874`) ; `.gitignore` : `node_modules` | Un lien local n'apparaît plus dans `git status` (V) | **Corrigé** |
| **R-REC3-01 (P1) « voir comme » écrit au nom du membre** | **Rien** : `worker.js` de #266 identique entre `9354ad7` et `ea897e9` (0 ligne de différence) | V : diff | **Toujours ouvert** |

Contrôles sur le lot 5 à jour (`8df7656`, contient les lots 3 et 4) : `npm run check` OK ; `npm test` OK (133 fichiers,
dont « 52 tests Worker / D1 / sécurité OK ») ; `verif-lot3-e2e` 12, `verif-lot4-e2e` 13, `verif-lot5-e2e` 10,
`maintenance-e2e` 5 : tous verts (V). GitHub sur le lot 5 : `test` encore en cours à 9 h 15.

**Nouveaux verdicts** : lot 3 : 0 P1 ; lot 4 : 0 P1 (R4-03 devient P2, à confirmer) ; lot 5 : 0 P1 ;
Recettes #265 : 0 P1 ; Recettes #266 : **1 P1 (R-REC3-01)**.

## Sport, lot 1

**Relu le 16/12 entre 21 h 53 et 22 h 02 (Paris).** Demande n° 43 (https://github.com/martinznt/Sport/pull/43),
titre « ✅ À FUSIONNER — Lot 1 … (8.44.0) », branche `claude/verif-sport-lot1`, SHA relu
`89fea967271c87260503b27b8b639cc632d36e5c`, comparé à son point de départ dans `main` (`4b2197cab57f7cc547bcf7ed7fd882a2ff22e276`, `git diff main...branche`).
27 fichiers, 3 commits (006afa9, 0a41475, 89fea96). Tout le changement du site et des tests lu ligne par ligne (V).

**Verdict : aucun P0, aucun P1. 4 détails (P2) ci-dessous.** Je n'ai rien fusionné (voir « Décisions »).

### Chaque correction : rouge avant, vert après

« Avant » = `main` = `2adfd96543b29d1f3da98d2bbd229631d7a499e3` (au moment du test ; il ne diffère de 6b74935 que par `docs/verification/SOURCES_TROUVEES.md`, aucun fichier du site) avec seulement le nouveau test copié dedans. « Après » = 89fea96.

| Constat | Test | Avant | Après | Repère |
|---|---|---|---|---|
| C-01 couleurs des palettes et ambiances claires | `tests/verif-lot1-contraste.test.mjs` tests 1-2 | échoue (2 sur 2) | passe | V |
| C-02 couleur choisie à la main | même fichier, tests 3-4 | test 3 échoue ; test 4 passe aussi avant (il vérifie que le thème sombre ne change rien : normal) | passe | V |
| C-04 « Livres et miles » | `tests/verif-lot1-unites.test.mjs` | échoue à l'import (`fmtQty` n'existe pas) ; relancé avec une fausse `fmtQty` : 5 sur 5 échouent pour la bonne raison (« 107.5 kg » au lieu de « 237 lb ») | 5 sur 5 passent | V |
| C-05 durées des séances prêtes | `tests/verif-lot1-durees.test.mjs` | échoue | passe | V |
| C-01, C-02, C-03, C-04, C-06, C-07 (écrans réels) | `tests/verif-lot1-e2e.mjs` | 6 étapes sur 6 échouent (copie qui continue après un échec : `zz-lot1-e2e-avant.mjs`, dans mon dossier de travail, pas dans le dépôt) | 6 sur 6 passent | V |
| C-27 glisser au doigt en CI | `tests/admin-une-page-e2e.mjs` | **passe aussi avant sur ma machine** (le défaut vient de la police du serveur GitHub) ; rouge sur `main` dans le contrôle GitHub « test » (job 153760169832, `admin-une-page-e2e.mjs:140`, TimeoutError) | vert dans le contrôle GitHub de 89fea96 (job 153773569973 : « 8 étapes Administration une page E2E OK ») et sur ma machine | V (journal GitHub lu) |

### Autres contrôles

| Contrôle | Résultat | Repère |
|---|---|---|
| `npm run check` sur 89fea96 | réussi (code 0) | V |
| `npm test` sur 89fea96 | réussi, 125 fichiers, aucun échec (36 s) | V |
| Tests navigateur liés sur 89fea96 : `e2e.mjs` (83 étapes), `goal-profile-e2e.mjs` (20), `assistant-ui-e2e.mjs` (13), `climb-grades-e2e.mjs` (3), `admin-une-page-e2e.mjs` (8), `verif-lot1-e2e.mjs` (6) | tous OK | V |
| Contrôles GitHub de 89fea96 | test : succès ; Workers Builds : succès ; Cloudflare Pages : succès ; « mergeable » : oui | V (API GitHub) |
| Tests supprimés, désactivés ou affaiblis | aucun fichier de test supprimé ; aucun `skip`, `only`, `todo` ajouté ; la liste `test:e2e` garde ses 37 fichiers et ajoute `verif-lot1-e2e.mjs`. `e2e.mjs` : « 71.5 kg » → « 71,5 kg » (format, pas plus faible). `admin-une-page-e2e.mjs` : réécrit, avec 2 vérifications en plus (le doigt touche vraiment la poignée ; la page défile jusqu'en haut) et la même vérification finale | V |
| Secrets | aucun dans le changement (recherche de clé, mot de passe, secret) | V |
| D1 et KV | `wrangler.json` et `schema.js` non modifiés | V |
| Version | 8.44.0 dans `public/state.js`, `worker.js`, `public/sw.js` (cache `v8-44-0`), `public/news.js` : les mêmes fichiers que pour 8.43.0 (commit cca8a54). `package.json` n'a pas de numéro de version | V |
| Textes du site | nouveautés et avertissement en français simple (« Conseils généraux, pas un avis médical : en cas de douleur ou de doute, demande à un médecin ou un kiné. ») | V |

### Détails (P2)

| N° | Constat | Preuve | Repère |
|---|---|---|---|
| R1-01 | Avec « Livres et miles », Profil › Mon corps : le champ « Poids » du profil reste en **kg**, juste au-dessus de la carte « Mon poids » qui est maintenant en **lb**. Deux unités différentes sur la même page. Le test ne le voit pas : il lit le texte de la page, pas l'unité des champs. La saisie des records et mesures (H-13 de CONSTATS.md) n'est pas non plus traitée dans ce lot. | `public/body.js:15` (`num('weight', 'Poids', 'kg', 25, 300)`) | V (code lu, pas essayé à l'écran) |
| R1-02 | C-27 : le « rouge avant » n'est pas reproductible sur une autre machine que le serveur GitHub ; la seule preuve est le journal du contrôle GitHub de `main`. | ci-dessus | V |
| R1-03 | C-05 : la correction change la durée **annoncée** pour la mettre égale au calcul du site. 3 séances d'escalade annoncent maintenant plus longtemps (`clb-technique` 45 → 70 min, `blc-styles` 60 → 85, `voie-decouverte` 60 → 80). La session du lot dit elle-même que le calcul pour l'escalade reste approximatif. | `public/catalog.js` ; CONSTATS.md, ligne C-05 | R (dit par le lot) ; H (calcul juste ou non) |
| R1-04 | Règle « deux unités quand il y a une mesure » : le lot affiche **une** unité, celle du réglage (comme `fmtLoad` le faisait déjà). Je le lis comme « les deux unités sont possibles », pas « les deux affichées ensemble ». À confirmer par Martin. | `public/units.js` (`fmtQty`) | H (interprétation) |

## Sport, lot 2

**Relu le 17/12 entre 1 h 55 et 2 h 00 (Paris).** Demande n° 44 (https://github.com/martinznt/Sport/pull/44),
« ✅ À FUSIONNER — Lot 2 : séances prêtes et sources (après #43) », branche `claude/verif-sport-lot2`, SHA relu
`c8883063e23fbaae513b37ba1ee3df21da51f310`. Un seul commit par-dessus le lot 1 (89fea96) : 13 fichiers. Tout le
changement du site, du serveur et du test lu ligne par ligne (V). Elle contient le lot 1 : à fusionner après la n° 43.

**Verdict : aucun P0, aucun P1. 4 détails (P2).** Rien fusionné.

### Rouge avant, vert après

« Avant » = lot 1 (89fea96) avec seulement `tests/verif-lot2.test.mjs` copié dedans ; « après » = c888306.

| Constat | Avant | Après | Repère |
|---|---|---|---|
| C-36, C-37, C-38, C-40, C-41, C-42, C-44, C-45, C-46 à C-48, C-49 (10 tests de `tests/verif-lot2.test.mjs`) | 10 échecs sur 10 | 10 réussites sur 10 | V |
| Seuil de pertinence des sources du coach (`server/ai-evidence.js`, `score >= 2`) : pas de nouveau test | sur c888306, seuil remis à `score > 0` : `tests/coach-honesty.test.mjs` **échoue** (AssertionError) ; `ai-evidence`, `ai-proposal-evidence`, `sources-passage` passent | les 4 passent | V |

### Sources : vérifiées sur PubMed (API officielle `eutils.ncbi.nlm.nih.gov`, 17/12, 2 h)

| Numéro PubMed | Ce que PubMed dit | Juste ? |
|---|---|---|
| 41843416 | Currier BS, position ACSM « Resistance Training Prescription… », Med Sci Sports Exerc 2026, 58(4):851-872 ; résumé : « 137 systematic reviews (>30,000 participants) », « 2-3 sets », « higher volumes (≥10 sets/wk) » | oui (V) |
| 40623829 | Frandsen, Br J Sports Med 2025, 59(17):1203-1210, « 5200-person cohort » ; résumé : risque plus haut quand une sortie dépasse de plus de 10 % la plus longue des 30 derniers jours | oui (V) |
| 17414804 | Helgerud J, Med Sci Sports Exerc 2007, 39(4):665-71 | oui (V) |
| 8897392 | Tabata I, Med Sci Sports Exerc 1996, 28(10):1327-30 | oui (V) |
| 19127177 | Donnelly JE, position ACSM perte de poids, Med Sci Sports Exerc 2009, 41(2):459-71 | oui (V) |
| DOI 10.1080/19346182.2012.716061 (López 2012) | non ouvert (site de l'éditeur non autorisé dans cette session) | H |

### Autres contrôles

| Contrôle | Résultat | Repère |
|---|---|---|
| `npm run check` | réussi | V |
| `npm test` | réussi, 126 fichiers, aucun échec | V |
| Tests navigateur liés : `checkfix-e2e` (2 étapes), `assistant-ui-e2e` (13), `express-e2e` (8), `e2e.mjs` (83) | tous OK | V |
| Contrôles GitHub de c888306 | test, Workers Builds, Cloudflare Pages : succès ; mergeable : oui (« clean ») | V |
| Tests supprimés ou modifiés | aucun ; un fichier ajouté | V |
| Exercices des séances prêtes | tous existent dans la bibliothèque (0 introuvable sur 513 séances) | V |
| Secrets, D1, KV | rien ; `wrangler.json` et `schema.js` non modifiés | V |
| Version 8.45.0 | `state.js`, `worker.js`, `sw.js`, `news.js` | V |

### Détails (P2)

| N° | Constat | Preuve | Repère |
|---|---|---|---|
| R2-01 | La séance « **Premières** figures : front lever et drapeau » passe en niveau **avancé** : le nom dit « premières », le niveau dit « avancé ». La session du lot pose elle-même la question à Martin. | `public/catalog.js` (`cal-figures-debut`, `level: 2`) ; POINT_ARRET du lot 2, ligne 26 | V |
| R2-02 | Le texte de la demande n° 44 inverse C-41 et C-42 (« C-41 : séances complétées… », « C-42 : le générateur… ») ; CONSTATS.md et le test disent l'inverse (C-41 = générateur, C-42 = niveaux). Documents seulement. | texte de la n° 44 ; `docs/verification/CONSTATS.md` lignes 74-75 | V |
| R2-03 | Le coach ne cite plus une étude qui partage un seul mot avec la question. Effet voulu (test `coach-honesty`), mais une vraie question courte, avec un seul mot-clé et sans thème reconnu, ne recevra plus d'étude. | `server/ai-evidence.js` (`score >= 2`) | H (non essayé avec de vraies questions) |
| R2-04 | Lien DOI de López 2012 non vérifié (site bloqué ici comme pour la session du lot). | — | H |

## Sport, lot 3

**Relu le 17/12 entre 2 h 00 et 2 h 11 (Paris).** Demande n° 45 (https://github.com/martinznt/Sport/pull/45),
« ✅ À FUSIONNER — Lot 3 : rangement du site (après #43 et #44) », branche `claude/verif-sport-lot3`, SHA relu
`d43a2518c7c200c7e9d8aaf3d375930a017ba1af`. Un seul commit par-dessus le lot 2 (c888306) : 40 fichiers. Tout le
changement du site, du serveur et des tests lu ligne par ligne (V). Contient les lots 1 et 2.

**Verdict : aucun P0, 1 P1, 3 P2.** À cause du P1, à mon avis **pas prête à fusionner** tant que R3-01 n'est pas
corrigé. Rien fusionné, aucun commentaire posté dans la demande (je ne fais qu'écrire ici).

### Rouge avant, vert après

« Avant » = lot 2 (c888306) avec seulement les nouveaux tests copiés ; « après » = d43a251. Pour le test navigateur,
copie qui continue après un échec (dans mon dossier de travail, pas dans le dépôt).

| Constat | Avant | Après | Repère |
|---|---|---|---|
| C-09 serveur (`tests/verif-lot3.test.mjs`) | échoue | passe | V |
| `tests/verif-lot3-e2e.mjs` : C-10/C-23, C-24/C-13, C-25, C-11, C-15, C-19/C-20/C-18, C-22, C-17/C-21, C-09, C-30 (10 étapes) | 10 échecs | 10 réussites | V |
| C-12 et C-26 (2 étapes) | passent déjà avant | passent | V ; normal : la demande les dit « déjà en place, vérifiés par le test » |

### Autres contrôles

| Contrôle | Résultat | Repère |
|---|---|---|
| `npm run check` | réussi | V |
| `npm test` | réussi, 127 fichiers, aucun échec | V |
| Tests navigateur liés : `simple-discovery-e2e` (6), `verif-lot1-e2e` (6), `admin-une-page-e2e` (8), `navigation-coach-e2e` (9 parcours, 122 pages), `assistant-ui-e2e` (13), `e2e.mjs` (83), `verif-lot3-e2e` (12) | tous OK | V |
| Contrôles GitHub de d43a251 | test, Workers Builds, Cloudflare Pages : succès ; mergeable : « clean » | V |
| Tests modifiés | `catchup.test.mjs` (l'exemple suit le déménagement de Records, une vérification ajoutée) ; `simple-discovery-e2e.mjs` (même contrôle du bilan, mais dans Progrès) ; `verif-lot1-e2e.mjs` (nouvelles adresses). Rien supprimé ni affaibli : les contrôles suivent les pages déplacées | V |
| Secrets | seulement le faux mot de passe de test `secret-admin-de-test` (même façon de faire que `admin-une-page-e2e.mjs` et `helpers.mjs`) | V |
| D1, KV | `wrangler.json`, `schema.js` non modifiés ; « Remettre pour tout le monde » efface seulement la mise en page commune (fonction `resetGlobal` déjà existante, admin seulement, deux confirmations) | V (code lu) |
| Nom d'un bloc (C-09) | nettoyé côté serveur (`<`, `>`, caractères de contrôle retirés, 60 signes) et échappé à l'affichage (`esc`) | V (code lu) |
| Version 8.46.0 | `state.js`, `worker.js`, `sw.js`, `news.js` | V |

### Constats

| N° | Gravité | Constat | Preuve | Repère |
|---|---|---|---|---|
| R3-01 | **P1** | Le plan du site donné à l'assistant (`APP_MAP`, utilisé pour répondre à « où trouver… ») décrit encore **l'ancien rangement** : « Records et mesures et Mon analyse sont dans le Profil », « Profil : Mon bilan physique…, 🧩 Mes phases…, Records et mesures…, Mon analyse », « Mes phases (Profil › « 🧩 Mes phases »…) ». Le lot a seulement changé des noms dans ce texte. L'assistant enverra donc Martin au mauvais endroit. Aucun test ne lit ce texte. | `server/assistant.js` lignes 30, 32 et 48 au SHA d43a251 ; `grep APP_MAP tests/*.mjs` : aucun test | V (code lu ; pas essayé avec l'IA) |
| R3-02 | P2 | Recherche du site : « Records et mesures », « Mon analyse », « Mon bilan physique », « Mes mesures » mènent à Progrès mais affichent encore « Profil » comme endroit. | `public/finder.js` lignes 74, 75, 81, 86 | V (code lu) |
| R3-03 | P2 | Administration : la description du rôle « technique » dit encore « mode maintenance, notifications de mise à jour », alors que ces entrées s'appellent maintenant « Suspendre ou ouvrir le site » et « Annonces de mise à jour ». | `public/views-settings.js` ligne 508 | V |
| R3-04 | P2 | Le groupe « Comprendre mes conseils » du Profil est maintenant vide (rien ne s'affiche, mais le code le garde). | `public/views-profile.js` ligne 53 | V |

## Sport, lot 4

**Relu le 17/12 à partir de 3 h 13 (Paris).** Demande n° 46 (https://github.com/martinznt/Sport/pull/46),
« ✅ À FUSIONNER — Lot 4 : administrateur sans mot de passe, … (8.47.0) », branche `claude/verif-sport-lot4`, SHA relu
`f87a0ff37a8cfc59a4dd0a7980cea2cff9352586`. 7 commits par-dessus le lot 3 (d43a251) : 35 fichiers. Tout le changement
du site, du serveur et des tests lu ligne par ligne (V). Contient les lots 1, 2 et 3 (donc aussi R3-01, pas corrigé).

**Verdict : aucun P0, 3 P1, 2 P2. À mon avis pas prête à fusionner.** Rien fusionné, aucun commentaire posté.

### Rouge avant, vert après

« Avant » = lot 3 (d43a251) avec seulement les nouveaux tests copiés ; « après » = f87a0ff.

| Test | Avant | Après | Repère |
|---|---|---|---|
| `tests/verif-lot4.test.mjs` (A1, serveur, 4 contrôles) | échoue au 1er contrôle (« pas bloqué » : 503) | 4 sur 4 | V |
| `tests/verif-lot4-units.test.mjs` (C-32, H-13) | échoue (`bothUnits` n'existe pas) | 12 contrôles OK | V |
| `tests/verif-lot4-e2e.mjs` (13 étapes) | 11 échecs ; 2 passent déjà (« écran allumé : réglage activé par défaut » et « séance : écran allumé… ») | 13 sur 13 | V |

### Autres contrôles

| Contrôle | Résultat | Repère |
|---|---|---|
| Contrôles GitHub de f87a0ff | **test : ÉCHEC** (job 153962770311 : `tests/account-device-e2e.mjs:128`, « The input did not match /INVITÉ-EXERCICE/ », brouillon du chrono absent après création du compte) ; Workers Builds et Cloudflare Pages : succès ; mergeable_state : « unstable » | V (journal GitHub lu) |
| Le même test ici | passe 2 fois sur 2 sur le lot 4, et 2 fois sur 2 sur le lot 3 | V |
| Tests modifiés | `maintenance.test.mjs` et `maintenance-e2e.mjs` : contrôles **inversés** pour suivre A1 (avant : un autre administrateur bloqué sans mot de passe administrateur ; après : il entre). Le mauvais mot de passe reste refusé ; une étape « autre appareil » est ajoutée. `e2e.mjs`, `tint-e2e.mjs` : téléphone réglé en sombre. `help-units-e2e.mjs` : une étape ajoutée qui lit vraiment l'écran (C-50). Aucune suppression | V |
| Secrets, D1, KV | rien ; `wrangler.json`, `schema.js` non modifiés | V |
| Version 8.47.0 | `state.js`, `worker.js`, `sw.js`, `news.js` | V |
| `npm run check` | réussi | V |
| `npm test` | réussi, 129 fichiers, aucun échec | V |
| Suite navigateur complète `npm run test:e2e` (40 fichiers, chaînés : le premier échec arrête tout) | **réussie ici** (code 0, 16 min), `account-device-e2e` compris (« 6 étapes … E2E OK ») | V |

### Constats

| N° | Gravité | Constat | Preuve | Repère |
|---|---|---|---|---|
| R4-01 | **P1** | Un fichier `node_modules` est ajouté au dépôt : c'est un **raccourci** vers `/home/user/sport/node_modules`, un dossier de la machine de la session qui a fait le lot. Il n'existe nulle part ailleurs. `.gitignore` contient `node_modules/` (avec la barre), qui ignore un dossier mais pas un raccourci. Sur GitHub, `npm ci` l'a retiré tout seul (« Removing non-directory … node_modules ») ; chez Martin ou sur une autre machine, il peut gêner l'installation. | `git ls-tree f87a0ff node_modules` : `120000 … node_modules` → `/home/user/sport/node_modules` ; ajouté par le commit 85eb0a4 | V |
| R4-02 | **P1** | Le contrôle GitHub « test » est **rouge** sur le dernier commit, alors que la demande dit la suite complète verte. Je ne le reproduis pas ici (2 essais sur 2 verts, et suite complète verte). Mise à jour 3 h 46 : le lot 5, qui contient tout le code du lot 4, est **vert** sur GitHub, `account-device-e2e` compris : c'est probablement un test instable (H). Il faut quand même relancer le contrôle du lot 4 (ou fusionner directement le lot 5, qui le contient) : on ne fusionne pas avec un contrôle rouge. | job 153962770311, `account-device-e2e.mjs:128` | V (échec) ; H (cause) |
| R4-03 | **P1** | **Sécurité assouplie** (A1) : pendant une maintenance, un compte administrateur entre sans le mot de passe administrateur, sur tout appareil. La demande dit que c'est la décision de Martin du 16/12, mais je ne trouve ses mots **nulle part dans le dépôt** (CONSTATS, POINT_ARRET, JOURNAL ne font que citer « A1 »). Le code lui-même est propre : le rôle est relu en base à chaque demande, un administrateur retiré n'entre plus, le mauvais mot de passe reste refusé. À confirmer par Martin avant de fusionner. | `server/maintenance.js` (`mayEnter`), `worker.js` ligne 461 | V (code) ; R (décision) |
| R4-04 | P2 | « Écran allumé pendant une séance, activé par défaut » : les 2 étapes du test passaient déjà avant le lot ; seul le chrono était vraiment à corriger. | ci-dessus | V |
| R4-05 | P2 | Le thème par défaut devient « celui du téléphone » (demande de Martin du 16/12 selon le lot, R). Une personne qui n'avait jamais choisi de thème mais avait enregistré un autre réglage d'affichage passe aussi en « automatique ». | `public/boot.js` (`DEFAULTS.mode = 'auto'`) | V (code lu) |

## Sport, lot 5

**Relu le 17/12 entre 3 h 34 et 3 h 46 (Paris).** Demande n° 47 (https://github.com/martinznt/Sport/pull/47),
« ✅ À FUSIONNER — Lot 5 : chat d'aide… (8.48.0) », branche `claude/verif-sport-lot5`, SHA relu
`1e30ad34392860afc2ce727b65f2301bb3862917`. 9 commits par-dessus le lot 4 (f87a0ff), dont une fusion du lot 4 :
16 fichiers. Tout le changement lu ligne par ligne (V). Contient les lots 1 à 4, donc aussi R3-01 et R4-01
(le raccourci `node_modules` est toujours là : `git ls-tree 1e30ad3 node_modules` → `120000`).

**Verdict pour ce qui est propre au lot 5 : aucun P0, aucun P1, 3 P2.** Mais comme il contient les lots 3 et 4,
il hérite de leurs P1 (R3-01, R4-01, R4-03) : pas prête à fusionner tant qu'ils ne sont pas réglés. Rien fusionné.

### Rouge avant, vert après

« Avant » = lot 4 (f87a0ff) avec seulement les nouveaux tests copiés (versions qui continuent après un échec,
dans mon dossier de travail) ; « après » = 1e30ad3.

| Test | Avant | Après | Repère |
|---|---|---|---|
| `tests/verif-lot5.test.mjs` (serveur, 6) | 5 échecs ; « réservé aux comptes » passe déjà (déjà le cas avant) | 6 sur 6 | V |
| `tests/verif-lot5-help.test.mjs` (aide sans IA, 8) | échoue (`public/helpchat.js` n'existe pas) | 8 sur 8 | V |
| `tests/verif-lot5-e2e.mjs` (navigateur, 10) | 8 échecs ; 2 passent déjà : « lisible et facile à toucher » et « les messages de l'aide locale ne sont pas envoyés à l'IA » | 10 sur 10 | V |

### Autres contrôles

| Contrôle | Résultat | Repère |
|---|---|---|
| `npm run check` | réussi | V |
| `npm test` | réussi, 131 fichiers, aucun échec | V |
| Tests navigateur liés : `assistant-ui-e2e` (13), `navigation-coach-e2e` (9 parcours), `e2e.mjs` (83), `verif-lot5-e2e` (10) | tous OK | V |
| Contrôles GitHub de 1e30ad3 | test, Workers Builds, Cloudflare Pages : **succès** | V |
| Tests modifiés | `gemini-workflows.test.mjs` : le chat ne passe plus par Gemini, donc les contrôles « profil envoyé à Google avec accord », « actions proposées », « liens piégés `evil.test` », « aucune séance créée » ne peuvent plus tourner sur ce chemin ; remplacés par « aucun appel à Google, 503, aucune réserve Gemini ». Ces mêmes protections restent vérifiées sur le chemin Workers AI dans `tests/ai-workflows.test.mjs` (actions `settings/admin`, `https://evil…`, historique inchangé) et `tests/coach-context.test.mjs`. `assistant-ui-e2e.mjs` : mêmes contrôles (destinataire nommé, profil joint seulement case cochée, raisonnement caché, choix de A non imposé à B) avec Cloudflare. Rien d'affaibli à mon avis | V |
| Fichier ajouté `public/helpchat.js` | présent dans `PUBLIC_FILES` (worker.js) et le précache (`sw.js`) ; `tests/assets.test.mjs` passe | V |
| Secrets, D1, KV | rien ; `wrangler.json`, `schema.js` non modifiés | V |
| Version 8.48.0 | `state.js`, `worker.js`, `sw.js`, `news.js` | V |

### Constats (propres au lot 5)

| N° | Gravité | Constat | Preuve | Repère |
|---|---|---|---|---|
| R5-01 | P2 | L'étape « les messages de l'aide locale ne sont pas envoyés à l'IA » passe aussi avant le lot (avant, il n'y avait pas de messages locaux) : elle ne prouve rien sur l'ancien code. Les autres étapes, si. | ci-dessus | V |
| R5-02 | P2 | Le résumé du profil part à Cloudflare **par défaut** tant que la personne n'a rien refusé (`profileConsent == null`), comme dans `main` avant. La session du lot pose la question à Martin. | `worker.js`, `aiChatRoute` | V (code) |
| R5-03 | P2 | Limites 20 questions / 10 min et 80 / jour : choix de la session, question posée à Martin. | `worker.js` | R |

## Recettes, corrections de la création

Demande n° 264 du dépôt `martinznt/livre-de-recettes`, branche `claude/verif-recettes-corr-creation`, commit relu
`120a575521e7d481facbc1287d084b8930d978d6`, base `main` `f4432b5788898dcfbedb37773cd17617f56c92d2`. Version 4.61.5.
Elle contient aussi #262 (`claude/verif-recettes-contenu-suite`) et les corrections D1–D13, L1–L3 (4.61.4). Relue le
17/12 entre 6 h 56 et 7 h 10.

**Verdict : 0 P0, 0 P1, 6 P2.** Rien n'empêche la fusion de mon point de vue ; deux points demandent l'avis de Martin
(R-REC-01 et R-REC-02).

### Rouge avant, vert après (V : lancé dans cette session)

Nouveaux tests copiés sur `main` (f4432b5), puis lancés sur la branche (120a575) :

| Test | Sur `main` | Sur la branche |
|---|---|---|
| `tests/unit/zz-verif-creation-defauts` (D1 à D13) | 13 rouges sur 13 | vert |
| `tests/unit/zz-verif-contenu-defauts` (L1, L2, L3) | 3 rouges sur 3 | vert |
| `tests/unit/zz-verif-cuissons` (K1, K3, K4) | 3 rouges ; 1 vert = témoin voulu (« -18 °C » avec tiret simple) | vert |
| `tests/unit/zz-corr-recettes-p1` (moule écrit dans une étape) | 2 rouges sur 2 | vert |
| `tests/unit/zz-securite-aliments` | rouge (le fichier `food-safety.js` n'existe pas) | vert |
| `tests/e2e/zz-verif-rubriques` (K1, K2, K3, A1, A2, I1, G1, C1, P1, P2, M1, X1) | 12 rouges ; 2 verts = témoins (menu « Plus », livre sombre) | vert |
| `tests/e2e/zz-corr-recettes-p1` (rappel de sécurité, cases non cochées) | 2 rouges sur 2 | vert |
| `tests/e2e/zz-theme-systeme` | rouge | vert |
| `tests/e2e/zz-verif-creation-essais` | 3 verts déjà avant (essais sans correction, voir R-REC-05) | vert |

### Autres contrôles (V)

- `npm test` sur 120a575 : contrôles OK ; unitaires **1187 réussis, 15 « à faire », 0 échec** ; serveur **462/462**.
  Les 15 « à faire » sont d'anciens tests du moteur de l'assistant (UX04, FRA, DES, QUO, COOK, SAFE…), sans lien avec ce lot.
- Tests du navigateur liés (12 fichiers : les 4 nouveaux et les 8 modifiés) sur 120a575 : **53/53 réussis**
  (`CHROMIUM_PATH=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome`). Je n'ai pas relancé la série complète
  `npm run test:e2e` ; la demande dit 580/585 puis les 5 échecs verts relancés seuls (R).
- GitHub sur 120a575 : `tests` réussi (job 154017219152), `browser` réussi (job 154017358501) (V : API GitHub).
- Tests modifiés (11 fichiers) : lus ligne à ligne. Aucun test supprimé ni désactivé. Les changements suivent le nouveau
  thème par défaut (« système ») : les anciens tests émulent un téléphone réglé en sombre et vérifient la même chose ;
  `theme-mode.test.js` vérifie même un cas de plus (clair et sombre). `v-branding` ouvre d'abord le groupe « Modifier le
  site » (rangement de #255). `zz-integration-finale` : numéro de version.
- Version 4.61.5 partout où `CLAUDE.md` le demande : `package.json`, `package-lock.json` (2 lignes),
  `public/js/version.js`, `APP_VERSION` de `worker.js`, `public/sw.js`. `worker.js` : seule la ligne `APP_VERSION` change.
- Secrets : aucun dans le changement (recherche `api key`, `secret`, `token`, `password`, `AIza` hors fichiers construits).
- KV / D1 : `wrangler.json` inchangé ; aucun identifiant KV ou D1 dans le changement ; aucune migration.
- Textes : français simple ; températures en °C et °F sur la fiche (« 70 °C à cœur (158 °F) », « 4 °C (39 °F) »).
- Code lu : `parser.js` (D1 à D13, L1 à L3, K4), `quantity.js` (K1, K3), `render.js` (K2, rappel de sécurité),
  `food-safety.js`, `suggest.js` (I1), `pantry.js` (G1), `shopping.js` (C1), `planning.js` (P1), `meals.js` (P2),
  `cook.js` (M1), `actions.js` (X1), `create.js` / `editor.js` (A1, A2), `options.js`, `theme-mode.js`, `theme-boot.js`.

### Constats (P2)

- **R-REC-01 (P2, R)** — Thème par défaut « comme le système » : le code dit « demande de Martin du 16/12 », la demande
  dit « transmise par la session « Vérifier le site Sport » ». Je ne trouve pas les mots de Martin dans le dépôt.
  Effet (V, lu dans `theme-boot.js`) : une personne qui n'a jamais choisi et dont le téléphone est en clair verra le site
  passer du sombre au clair. Même changement que R4-05 côté Sport. À confirmer par Martin.
- **R-REC-02 (P2, R/H)** — Rappel de sécurité : « 70 °C à cœur » simplifie la FSA (« 70 °C pendant 2 min ») ; il
  s'affiche aussi sur un steak, un tartare ou des sushis, où la FSA admet une viande rosée (H : texte qui peut surprendre).
  Rien n'est bloqué (choix Q10 rapporté). Sources EFSA, FSA, ANSES non rouvertes : sites non autorisés ici (R, d'après
  `CONTENU_SUITE.md` lignes 33-40).
- **R-REC-03 (P2, V)** — Nouveautés 4.61.5 : « restes au réfrigérateur … à 4 °C » sans °F (la fiche, elle, écrit
  « 4 °C (39 °F) »).
- **R-REC-04 (P2, H)** — D7 (`parser.js`, `inferFreeText`) : une ligne qui ne « continue » pas la précédente devient une
  nouvelle étape. Une phrase coupée en deux lignes sans mot de liaison (« Ajouter la crème » / « fraîche et mélanger. »)
  donnerait deux étapes. Non essayé ; les 1187 tests unitaires passent.
- **R-REC-05 (P2, V)** — `zz-verif-creation-essais` (3 tests) passe déjà sur `main` : c'est un essai de non-régression,
  pas la preuve d'une correction. Les preuves sont dans `zz-verif-creation-defauts`.
- **R-REC-06 (P2, V)** — `meals.js` (P2) supprime le repas vide pendant l'affichage du planning (`queueMicrotask`) :
  seulement un repas créé dans cet onglet et jamais modifié ; acceptable, à garder en tête si la synchronisation change.

### Ajout relu le 17/12 à 7 h 20 (commit `5c233041`)

Seulement deux tests du navigateur changés (`zz-f2-cuisine-pages`, `zz-roles`) : ils **attendent** la fin d'un fondu ou
la fermeture d'une fenêtre avant de mesurer. Aucune vérification retirée (V, diff lu). GitHub sur 5c23304 : `tests` et
`browser` réussis (V : API). Verdict inchangé.

### Hors de ma mission (V : API GitHub, 6 h 56)

Demandes ouvertes dans livre-de-recettes que je n'ai pas relues (pas dans la liste de Martin) : #263 `verif-recettes-affichage`,
#262 `verif-recettes-contenu-suite` (contenue dans #264), #260 `verif-recettes-sources`, #259 `verif-recettes-creation`.

## Recettes, partie 2 : rangement V3 et deux unités (demande n° 265)

Branche `claude/verif-recettes-rangement`, commit relu `c8a7f29a`, version 4.62.0. Contient la partie 1 et #260
(`verif-recettes-sources`, documents). « Avant » = la partie 1 (`5c233041`). Relue le 17/12 de 7 h 14 à 7 h 30.

**Verdict : 0 P0, 2 P1, 2 P2.**

### Rouge avant, vert après (V)

| Test | Sur la partie 1 | Sur la partie 2 |
|---|---|---|
| `tests/unit/zz-deux-unites` | rouge (`foodfacts.js` n'a pas `secondMeasure`) | vert |
| `tests/e2e/zz-rangement-p2` (5 tests : « Autres actions », Mes collections, Paramètres 7 lignes, Ajouter, Q5) | 5 rouges sur 5 | vert |

- `npm test` : 1192 réussis, 15 « à faire », 0 échec ; serveur 462/462 (V).
- Tests du navigateur liés (le nouveau et les 11 modifiés) : **43/43** (V).
- Tests modifiés : lus. Ils suivent le changement voulu (« Plus » → « Autres actions », deuxième unité « (≈ … oz) »
  admise dans les quantités, Communauté rangée dans son onglet). Aucun supprimé ; `zz-f8-communaute` vérifie en plus que
  la Boîte n'est plus dans « Mon livre ».
- Version 4.62.0 aux 5 endroits ; `wrangler.json` inchangé ; aucun secret ; aucune clé KV changée (V). Nouveau champ
  d'affichage `unit2` (« Automatique » par défaut ; `display.test` le vérifie).
- Conversions lues dans `foodfacts.js` : 1 oz = 28,35 g, 1 lb = 453,6 g, 1 tasse américaine = 240 ml (valeurs justes) (V).

### Constats

- **R-REC2-01 (P1, V)** — Le test GitHub `browser` est **rouge** sur la partie 2 (job 154087306876) et sur la partie 3
  (job 154088601613) : `tests/audit/a04-calculateurs.test.js:101`, `NaN !== 300`. Reproduit ici : rouge sur `c8a7f29`, vert
  sur la partie 1. Cause (V, texte lu dans le test) : le mode cuisine affiche « 300 g (≈ 10,6 oz) beurre » et l'expression
  du test `(\d+)g?beurre` ne le lit plus. Le site affiche la bonne quantité ; **c'est le test qui n'a pas suivi Q5**.
  La demande dit « tout vert » ; ce test d'audit n'est pas dans `npm run test:e2e`.
- **R-REC2-02 (P1, V)** — Un lien `node_modules` (vers `/home/user/livre-de-recettes/node_modules`) est enregistré dans le
  dépôt (commit `6191eb54`) ; `.gitignore` a `node_modules/`, qui ne couvre pas un lien. Même défaut que R4-01 côté Sport.
  Hérité par la partie 3.
- **R-REC2-03 (P2, R)** — Le rangement V3 et Q5 sont dits « validés par Martin le 16/12 » : je ne trouve pas ses mots
  dans le dépôt, seulement les comptes rendus des sessions.
- **R-REC2-04 (P2, V)** — Question laissée à Martin dans la demande : Q2 (ouvrir l'inscription à tout le monde).

## Recettes, partie 3 : voix, import .txt et PDF, communauté (demande n° 266)

Branche `claude/verif-recettes-nouveautes`, commit relu `9354ad7c`, version 4.63.0. Contient les parties 1 et 2.
« Avant » = la partie 2 (`c8a7f29a`). Relue le 17/12 de 7 h 14 à 7 h 30. Ce lot **ajoute** des fonctions (ce ne sont pas
des corrections) : « J'aime », Membres, votes, idées, voix continue, import .txt et PDF.

**Verdict : 0 P0, 1 P1 propre (R-REC3-01), plus R-REC2-01 et R-REC2-02 hérités ; 3 P2.**

### Rouge avant, vert après (V)

| Test | Sur la partie 2 | Sur la partie 3 |
|---|---|---|
| `tests/unit/zz-import-txt-pdf` | rouge | vert |
| `tests/worker/zz-communaute-jaime` (2), `-membres` (2), `-votes` (3) | 7 rouges sur 7 | vert |
| `tests/e2e/zz-communaute-jaime`, `-membres`, `-votes`, `zz-import-txt-pdf` (2) | 5 rouges sur 5 | vert |
| `tests/e2e/zz-voix-continue` (3) | 1 rouge ; 2 verts avant (micro refusé ; mode cuisine sans Internet : défaut créé puis corrigé dans ce lot même) | vert |

- `npm test` : 1197 réussis, 15 « à faire », 0 échec ; serveur **469/469** (V).
- Tests du navigateur liés (5 nouveaux + `zz-f1-creation`, `zz-f4-voix`, `zz-integration-finale`) : **15/15** (V).
- Version 4.63.0 aux 5 endroits ; `wrangler.json` inchangé ; aucun secret ; trois nouvelles clés KV (`likes:<id>`,
  `polls:list`, `idees:list`), aucune clé existante touchée (V, code lu). Fichier PDF limité à 10 Mo, .txt à 2 Mo, lus sur
  l'appareil (`DecompressionStream`), rien envoyé ; aucun `eval` (V, lu).
- Serveur (`worker.js`, +128 lignes) lu ligne à ligne : « J'aime » vérifie `canRead` ; les noms ne vont qu'à l'auteur ;
  les noms des votants ne sont jamais renvoyés ; visiteur, compte partagé et compte créé seul n'ont rien (V, lu et tests).

### Constats

- **R-REC3-01 (P1, V : essai lancé)** — En mode « voir comme » (administrateur qui regarde le livre comme Léa), le
  serveur met `ctx.user` = Léa (`worker.js` l. 333). Les anciennes routes de la communauté refusent alors d'écrire
  (`worker.js` l. 1817 : « propose et réponds depuis ton propre compte », 409). **Les nouvelles routes `/api/polls`,
  `/api/ideas` et `/api/recipes/:id/like` ne le refusent pas.** Essai (test serveur temporaire, comptes de test, supprimé
  ensuite) : l'administrateur en « voir comme Léa » vote → **200** ; crée une idée → **200** ; puis Léa voit ce vote comme
  le sien (`myVote: "o1"`) et l'idée « proposée par Léa », `mine: true`. Aucune trace « (par admin) ». Contraire à la
  règle écrite du dépôt (« chaque modification garde son nom », l. 327) et au vote secret. À corriger avant fusion (ajouter
  le refus `ctx.viewAs` comme l. 1817, avec un test).
- **R-REC3-02 (P2, H)** — Les votes, idées et « j'aime » relisent puis réécrivent une liste entière dans KV : deux
  personnes en même temps peuvent effacer le vote de l'autre (KV n'a pas de verrou). Peu probable pour une famille.
- **R-REC3-03 (P2, R)** — Décision prise sans Martin : les noms de ceux qui aiment ne sont visibles que par l'auteur ;
  la demande pose la question à Martin. Études Q6 (IA) : documents seulement, rien changé.
- **R-REC3-04 (P2, V)** — 73 captures d'écran de `docs/audit-captures/` sont remplacées (des fichiers binaires sans
  effet sur le site, mais qui alourdissent le dépôt).

