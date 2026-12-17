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
| Sport lot 2 | `claude/verif-sport-lot2` (`c8883063e23fbaae513b37ba1ee3df21da51f310`) | n° 44 « ✅ À FUSIONNER » | **Oui, 17/12 2 h 15 : 0 P0, 0 P1, 4 P2** |
| Sport lot 3 | `claude/verif-sport-lot3` (`d43a2518c7c200c7e9d8aaf3d375930a017ba1af`) | n° 45 « ✅ À FUSIONNER » | en cours |
| Sport lot 4 et 5 | — | branches inexistantes à 1 h 53 | Non, pas prêt |
| Recettes | `claude/verif-recettes-corr-creation` (`c4d99ffa0ce7e2b3a4a5753c6563a88a7798b584`) | Aucune demande de fusion ouverte ; son point d'arrêt dit « demande à ouvrir » | Non, pas prêt (V : API GitHub) |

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

**Relu le 17/12 entre 1 h 55 et 2 h 15 (Paris).** Demande n° 44 (https://github.com/martinznt/Sport/pull/44),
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

Pas encore relu.

## Sport, lot 4

Pas encore relu.

## Sport, lot 5

Pas encore relu.

## Recettes, corrections de la création

Pas encore relu.

## Recettes, rangement et nouveautés (branches ajoutées par le fil « Vérifier le site Sport », R)

`claude/verif-recettes-rangement` et `claude/verif-recettes-nouveautes` : à relire de la même façon quand elles auront
une demande « ✅ À FUSIONNER ». À 21 h 42 : aucune demande pour elles (V : API GitHub).
