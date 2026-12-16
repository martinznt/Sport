# Contenu métier : séances, règles, sources (étape V4)

Dépôt `martinznt/Sport`, contenu contrôlé sur `main` au SHA `a9f9dd8362536766e438648d3e26067c96e754c8`
(aucun fichier du site modifié depuis : `git diff origin/main -- public worker.js server tests` est vide).
Fait le 16 décembre 2026 par Claude (vérificateur indépendant). Niveaux : **V** vérifié (script lancé, code lu avec
fichier et ligne, source ouverte) ; **R** rapporté ; **H** hypothèse. Les numéros **C-xx** renvoient à `CONSTATS.md`.

## 0. En bref

- **513 séances du catalogue contrôlées, toutes** (82 écrites à la main, 431 générées par `public/catgen.js`) : V.
- Aucune séance sans source, aucune source inconnue, aucun exercice inconnu, aucun identifiant en double : V.
- **24 séances** annoncent une durée très différente de la somme de leurs étapes (C-05) : V.
- Le contrôle « 🔎 Vérifier ma séance » **du site lui-même** fait des remarques sur des séances que le site propose
  (184 sans retour au calme, 50 repos courts, 3 ordres à revoir…) : V (C-36 à C-41).
- Aucun secret dans le code, aucune trace de paiement, identifiants D1 et KV conformes : V.
- L'avertissement médical (SPT-044) manque dans la fenêtre du **Coach** et dans le **détail d'une séance du
  catalogue** (C-06, C-07) : V au rendu.
- Le réglage **« Livres et miles »** n'est pas appliqué aux mesures (poids, charges max, records) : V au rendu (C-04).
- Sources : 23 sur 29 conformes à PubMed ; 1 lien vers un article de presse (C-44) ; la position ACSM 2009 citée a été
  remplacée en 2026 (C-45) ; 4 liens faibles (C-46 à C-49) ; 1 non vérifiable ici.

## 1. Ce qui a été contrôlé, et comment

| Contrôle | Outil (dans `docs/verification/outils/`) | Résultat brut |
|---|---|---|
| Toutes les séances : durée, échauffement, retour au calme, doublons, niveau, séries, sources, exercices | `controler-catalogue.mjs` (utilise `buildSession` et `sessionMinutes` du site) | `donnees/catalogue.json` |
| Toutes les séances passées dans « Vérifier ma séance » du site | `verifier-catalogue-par-le-site.mjs` (utilise `checkSession`) | sortie console, reproduite §3 |
| Sources de `public/sources.js` comparées à PubMed | `verifier-sources.mjs` (eutils de PubMed) | §5 |
| Unités au rendu, réglage « Livres et miles », 79 pages | `controle-unites.mjs` | `donnees/unites.json` |
| Avertissement médical au rendu, 79 pages + 218 fenêtres + Coach | `controle-avertissement.mjs`, `controle-fenetres.mjs`, `controle-assistant.mjs` | §4 |
| Tests du site liés au contenu | `node --no-warnings tests/<nom>.test.mjs` | §6 |
| Secrets, paiement, identifiants D1 / KV | `grep` sur les fichiers suivis (commandes §7) | §7 |

## 2. Les séances du catalogue (plan §8.1)

### 2.1 Durée annoncée et somme des étapes (C-05)

Méthode (V) : pour chaque séance, la durée affichée sur sa carte (`entry.minutes`, `public/views-catalog.js:107`)
est comparée à la durée que le site calcule lui-même une fois la séance construite (`sessionMinutes`,
`public/engine.js:81-95`), celle que la personne voit ensuite (« en ~N min », `public/explain.js:65`).
Écart signalé si plus de 25 % **et** au moins 5 min. Écart médian sur les 513 : 0 min.

**24 séances** dépassent ce seuil (V). Limite (H) : l'estimateur du site est approximatif pour l'escalade
(75 s par bloc ou par voie, `engine.js:89`) ; pour les séances de grimpe, l'écart peut venir de l'estimateur plutôt que
de l'annonce. Pour la musculation et la natation, l'estimateur compte séries, répétitions et repos : l'écart vient de
l'annonce (H fort).

| Séance | Annoncé (min) | Calculé par le site (min) | Écart |
|---|---|---|---|
| voie-perf | 90 | 61 | -29 |
| clb-technique | 45 | 70 | +25 |
| blc-styles | 60 | 84 | +24 |
| voie-decouverte | 60 | 82 | +22 |
| pecs-salle | 55 | 33 | -22 |
| gym-pull | 60 | 39 | -21 |
| swim-seuil | 55 | 35 | -20 |
| gym-push | 60 | 41 | -19 |
| str-avance-hyper | 75 | 56 | -19 |
| gym-upper | 60 | 42 | -18 |
| gym-lower | 60 | 42 | -18 |
| lombaires-avance | 60 | 42 | -18 |
| gym-legs | 60 | 44 | -16 |
| swim-technique | 40 | 24 | -16 |
| cal-figures-debut | 45 | 29 | -16 |
| souplesse-complete | 35 | 20 | -15 |
| pecs-avance | 45 | 31 | -14 |
| lombaires-salle | 50 | 37 | -13 |
| blc-decouverte | 45 | 57 | +12 |
| bras-salle | 45 | 33 | -12 |
| gainage-grimpeur | 35 | 23 | -12 |
| eq-seniors | 30 | 21 | -9 |
| mob-hanches | 25 | 18 | -7 |
| mob-epaules | 20 | 14 | -6 |

Les 431 séances générées ont toutes un écart sous le seuil (V) : `catgen.js` calcule leur durée avec la même fonction.

### 2.2 Échauffement et retour au calme

- **16 séances sans échauffement** selon le site (V). Pour 13 d'entre elles, la première étape **est** un
  échauffement, mais l'exercice est rangé comme « principal » dans la bibliothèque : `swim-warm` « Nage facile
  d'échauffement », `run-easy`, `bike-steady`, `mob-hamstrings` ont `role: 'main'` (V, `public/library.js` et
  `library-more.js`, vérifié par script). Le site le compte alors comme un exercice principal et affiche « Pas
  d'échauffement » (C-36). Liste : run-easy, gym-cardio, swim-base, run-long, run-pyramide, run-cotes,
  swim-technique, swim-mix, swim-pyramide, swim-longue, swim-seuil, abdos-express, mob-hanches, mob-epaules,
  recup-active, run-vitesse.
- **184 séances sans retour au calme** (V) : 153 générées de 15 à 25 min (`catgen.js` n'en ajoute qu'à partir de
  40 min, choix du code) et 31 écrites à la main, dont des séances de 60 min (gym-push, gym-pull, gym-legs,
  gym-upper, gym-lower…). La règle « retour au calme » du site est étiquetée honnêtement « pratique de terrain, non
  prouvé » (`public/checksession.js:14`) : c'est une **décision** pour Martin, pas une erreur de science (C-37).

### 2.3 Exercices en double dans une séance

- 6 séances de course reprennent `run-easy` en début **et** en fin (trot d'échauffement et de retour au calme) :
  **conforme** (rôle différent, V par lecture de `public/catalog.js`).
- `swim-longue` contient deux fois `swim-endurance` (1 500 puis 600, séparés par des exercices de bras) : très
  probablement voulu, mais contraire à la règle du plan « pas d'exercice en double » : à confirmer (C-43).

### 2.4 Niveau, séries, repos

- 6 exercices plus difficiles que le niveau annoncé de leur séance (V, champ `minLevel` de la bibliothèque) (C-42) :
  pecs-maison (débutant) : pseudo-planche-pushup et pushup-explosive demandent « intermédiaire » ; bras-maison
  (débutant) : dips ; gainage-grimpeur (intermédiaire) : front-lever-tuck demande « avancé » ; cal-figures-debut
  (intermédiaire) : front-lever-tuck et flag-tuck.
- Séries entre 1 et 10 partout (V). Repos courts trouvés seulement là où ils sont voulus (Tabata 20/10, mobilité) : conforme.
- Unités des séances : charges en kg, distances en m ou km, durées en s. L'affichage suit le réglage Unités pour les
  séances (V, `public/units.js`, test `tests/units.test.mjs` 4/4) mais **pas pour les mesures** (§4.2).

## 3. Les séances proposées passées dans « Vérifier ma séance » du site

Commande : `node docs/verification/outils/verifier-catalogue-par-le-site.mjs`. Résultat (V) : aucune remarque de
niveau « à regarder » ; des remarques de niveau « repère » :

| Remarque du site | Séances | Constat |
|---|---|---|
| Pas de retour au calme | 184 | C-37 |
| Repos à allonger si c'est lourd | 50 (renfo-explosif, cal-un-bras, pecs-maison, pecs-avance, explosif-debutant, gen-conditioning-force_jambes-*, …) | C-39 |
| Pas d'échauffement | 16 | C-36 |
| Ordre à revoir | 3 (voie-resistance, voie-perf, gen-climbing_route-endurance_doigts-2-60) | C-38 |
| Beaucoup de séries sur un exercice | 2 (str-tabata, run-cotes) | C-40 |
| Même muscle très sollicité | 1 (gen-climbing_route-force_doigts-2-40) | C-41 |

Une personne qui prend une séance prête puis touche « Vérifier ma séance » voit donc des remarques sur une séance que
le site lui a lui-même proposée : incohérence (V).

## 4. Règles de conseil, avertissement et unités

### 4.1 Avertissement médical (SPT-044 : « visible sur chaque écran de conseil »)

Contrôle au rendu, compte normal, 360 × 800 (V) :
- Présent : Paramètres (accueil et Aide), Créer une séance (`#/library/generate`), Mon corps, Nouveautés,
  « Vérifier ma séance » et la carte repas (`public/views-check.js:21` et `:36`).
- **Absent dans la fenêtre du Coach** à l'ouverture (bouton « Assistant ») : C-06.
- **Absent dans la fenêtre « détail d'une séance »** du catalogue, qui donne pourtant des conseils (récupération,
  fatigue) : C-07.
- Pages qui parlent de blessure, douleur ou échauffement sans avertissement, dont le caractère « écran de conseil »
  reste à juger : `#/library/catalog`, `#/library/best`, `#/profile/bilan` (H, liste à part dans `CONSTATS.md`).

### 4.2 Unités (EX-033 : « deux unités quand il y a une mesure »)

- Le site applique la règle sous forme d'un **choix** (Paramètres › Affichage › Unités : kg et km, ou lb et miles),
  pas en montrant les deux à la fois (V, `public/units.js:1-35`, REPRISE S11). Martin a validé S11 (R) : conforme
  à la décision, mais la phrase « deux unités » peut se lire autrement (question dans `CONSTATS.md`).
- Avec « Livres et miles » et des données en kg (V, `controle-unites.mjs`) : les **séances et le journal** suivent le
  réglage, mais **les mesures non** : « 107.5 kg », « 70 kg », « Dernière pesée : 71.5 kg » restent en kg sur
  8 pages (Records et mesures dans Progrès et Profil, Analyses, Mon corps, Comprendre, Carte, Profil public,
  Données). Cause lue (V) : les valeurs de mesure sont écrites avec l'unité de la mesure, sans passer par
  `fmtLoad` (`public/views-profile.js:399`, `:409`, `:442` ; `public/aboutme.js:20`). C-04.
- Sur ces pages, la virgule décimale manque (« 71.5 kg » à côté de « +1,5 kg ») : C-31.
- Les exemples des textes d'aide restent en kg et km (« +2,5 kg », « 10 km en 50 min ») : C-32.

### 4.3 Règles de « Vérifier ma séance » et leurs sources (`public/checksession.js:8-16`)

| Règle | Source citée par le site | Vérification | État |
|---|---|---|---|
| Échauffement (RAMP) | scienceforsport.com, « pratique d'entraîneurs reconnue, peu d'essais » | site non joignable ici (hôte refusé) | non vérifiable ici ; l'étiquette est honnête |
| Ordre (force avant endurance) | Eddens 2018, Sports Med, PMID 28917030 | titre et auteur conformes (V, PubMed) | conforme |
| Repos selon le but | ACSM 2009, PMID 19204579 | conforme (V) ; mais **remplacée** par la position ACSM 2026 (Currier et coll., MSSE 58(4):851-872, PMID 41843416, V : « It updates the ACSM 2009 Position Stand ») | C-45 |
| Séries par exercice | ACSM 2009 + Schoenfeld 2017, PMID 27433992 | conforme (V) ; ACSM 2026 : hypertrophie meilleure à ≥ 10 séries par semaine (V, résumé) | C-45 |
| Sortie bien plus longue que d'habitude | article de presse galaxus.ch, attribué à « Nielsen, 5 205 coureurs » | l'étude existe : Frandsen et coll., Br J Sports Med 2025, 59(17):1203-1210, PMID 40623829 ; Nielsen RO est dernier auteur ; 5 205 coureurs ; risque accru quand une sortie dépasse de plus de 10 % la plus longue des 30 derniers jours (V, résumé lu) | seuil conforme (10 %, 30 jours, `checksession.js:102`) ; lien et auteur à corriger ; l'étude mesure la **distance**, le site compare des **minutes** (adaptation raisonnable, à dire) : C-44 |
| Retour au calme | aucune, « pratique de terrain, non prouvé » | — | conforme à la règle « sans source = pratique de terrain » |
| Volume d'un muscle | Schoenfeld 2017 ; plafond par séance « pratique » | conforme (V) | conforme |

Les tests de ces règles passent (V) : `tests/checksession.test.mjs` 9/9.

### 4.4 Autres fonctions de conseil (plan §8.1)

| Fonction | Ce qui a été vérifié | État |
|---|---|---|
| « Pourquoi cette séance ? » (`public/explain.js`) | `tests/explain.test.mjs` : 5 tests OK (V) | fait ce qu'elle annonce d'après les tests ; le contenu scientifique n'a pas de règle propre |
| Rythme d'un objectif (`public/aimplan.js`, `goalpace`) | `tests/aimplan.test.mjs` 30 OK, `tests/goalpace.test.mjs` 4/4 (V) | conforme aux tests ; non comparé à une source (H : le rythme est une règle interne) |
| « Manger autour de la séance » (`public/fuel.js`) | `tests/fuel.test.mjs` 4/4 (V) ; avertissement présent (V au rendu, `views-check.js:36`) | conforme ; sources citées dans `fuel.js:2-` non rouvertes ici (non vérifié) |

Les tests prouvent la **cohérence** du code, pas que les conseils sont bons pour une personne (plan §8.1).

## 5. Les 29 sources de `public/sources.js`

Commande : `node docs/verification/outils/verifier-sources.mjs` (auteur, année et titre comparés à PubMed par eutils).

- **23 conformes** (V).
- `helgerud2007`, `tabata1996`, `donnelly2009` : les articles existent dans PubMed (PMID 17414804, 8897392,
  19127177, V) mais le site renvoie vers un registre Cochrane ou Semantic Scholar : C-46, C-47, C-48.
- `lopez2012` : article de *Sports Technology* (revue non indexée dans PubMed) ; le site renvoie vers le blog de
  l'autrice (`http://en-eva-lopez.blogspot.com/2012/04/`, lien en http) : C-49.
- `watson2015` (PDF de l'AASM, éditeur) et `sawka2007` (texte intégral chez l'éditeur) : liens d'éditeur, **conformes**.
  (Le premier passage du script les avait signalés à tort : faux positif corrigé, V.)
- `lesuer1997` (*J Strength Cond Res* 11(4), 1997) : non trouvé dans PubMed ; lien Semantic Scholar non joignable
  ici : **non vérifiable ici** (H).

## 6. Les 14 sources données par Martin, et ce qu'on en tire

Lu par moi (V : page ou résumé ouvert ; « bloqué » = la page refuse les robots). L'analyse complète, avec 25 sources
en plus (escalade, course, musculation, échauffement, OMS 2020), est dans `SOURCES_TROUVEES.md` (demande de fusion
n° 41, faite par un autre fil du projet ; ses affirmations sont des pistes que je n'ai recoupées que pour celles citées ici).

| Source | Nature | Ce qui sert au site Sport |
|---|---|---|
| NSCA, *Essentials of Strength Training and Conditioning* (page du livre) | livre de référence | bloqué (protection anti-robots) : non lu |
| ACSM, *Guidelines for Exercise Testing and Prescription* (page du livre) | livre de référence | bloqué : non lu |
| USOPC, « Handbook, Rates & Policies » (PDF) | règlement administratif des centres | rien sur l'entraînement (V) |
| PMC12423047, Frontiers in Physiology 2025, méta-analyse en réseau, 36 essais, 844 nageurs | primaire (revue) | natation : l'entraînement combiné est le plus efficace (V) ; la natation est cachée dans Sport v1 |
| Frontiers in Physiology 2026, Iturralde-Stokman et coll., zones d'intensité en natation | revue systématique | natation (même remarque) |
| MDPI IJERPH 2022, 19(9):5369, Wirth et coll., musculation en natation | revue | natation |
| PubMed 21694556 : ACSM, Garber et coll., MSSE 2011 | position officielle | adultes : ≥ 150 min/sem. modéré ou ≥ 75 min soutenu ; renforcement 2-3 j/sem. ; équilibre 2-3 j/sem. ; souplesse ≥ 2 j/sem. ; programme adapté à la personne ; plaisir et suivi aident à tenir (V) |
| ptpioneer, résumé du chapitre 17 du manuel NSCA | secondaire (école privée) | méthode de conception : analyse des besoins → choix des exercices → fréquence (débutant 2-3 séances/sem.) → ordre (puissance, puis base, puis complément) → charge et répétitions → volume → repos (V) |
| NSCA PTQ 3.2, Tumminello, « Principle-based program design » | article professionnel | ordre des principes : spécificité → individualité → surcharge progressive → variation (V) |
| Acceleration Australia | commercial | surcharge, spécificité, individualisation, récupération, périodisation (V) ; sans références selon `SOURCES_TROUVEES.md` (R) |
| fitimyze (français) | commercial | objectifs SMART, jalons de 4 semaines, niveau débutant < 6 mois (V) ; sans références selon `SOURCES_TROUVEES.md` (R) |
| libguides.mnsu.edu/at | guide de bibliothèque | méthode PICO pour chercher des preuves (V) |
| pubmed.ncbi.nlm.nih.gov | moteur de recherche | outil, pas une source |
| mysportscience.com | site de vulgarisation en nutrition sportive (« 30 years of experience in sports nutrition ») | page d'accueil lue seulement (V) : billets de blog, rien de précis à citer pour une règle |

Source de référence du plan, ouverte par moi : **OMS 2020**, Bull et coll., Br J Sports Med 2020, 54(24):1451-1462,
PMID 33239350 : adultes 150-300 min d'activité modérée ou 75-150 min soutenue par semaine, renforcement musculaire
régulier (V, résumé). Le site la cite (`sources.js`, `who2020`).

**Ce que ces sources donnent comme règles pour un site clair et bien fait** (proposition, à valider par Martin) :
1. Commencer par **l'analyse des besoins** de la personne (sport, niveau, temps, lieu, blessures) avant de proposer :
   le questionnaire de l'Accueil le fait déjà (V : `#/home/setup`).
2. **Fréquence** affichée selon le niveau (débutant 2-3 séances par semaine, NSCA ch. 17 via ptpioneer) et repères
   OMS / ACSM pour la santé.
3. **Ordre** dans la séance : puissance et force d'abord, endurance et mobilité ensuite (déjà contrôlé par
   « Vérifier ma séance », Eddens 2018).
4. **Progression** lente et dite : le site applique « +10 % au plus d'une sortie à l'autre » sur la plus longue sortie
   (Frandsen 2025), ce qui est mieux étayé que la vieille « règle des 10 % par semaine ».
5. Chaque conseil montre **sa source et son niveau de preuve**, sinon « pratique de terrain » (déjà la règle S7).

## 7. Contrôles de sécurité du contenu (plan §3)

| Contrôle | Commande | Résultat |
|---|---|---|
| Secrets (clés `sk-`, `AKIA`, `ghp_`, clés privées, `api_key=…`) | `git ls-files \| grep -v package-lock \| xargs grep -nIE '…'` | aucun (V) |
| Paiement (stripe, paypal, checkout) | `grep -iE 'stripe\|paypal\|checkout\.session'` sur `public`, `server`, `worker.js` | aucun (V ; les mots trouvés sont `stripEdges`, `stripEmoji`) |
| Identifiant D1 | `wrangler.json:15` | `96b79d1b-00a4-4471-be3d-12eeaa27e170` = REPRISE.md:35 (V) |
| Identifiant KV `SEANCES_KV` | `wrangler.json:21` | `31069536a98340b08806589d340ae9c8` = REPRISE.md:36 (V) |
| Textes « undefined », « NaN », « [object Object] » à l'écran | recherche dans les 4 relevés de la visite | aucun (V) |

## 8. Ce qui n'est pas vérifié (honnêtement)

- Le contenu des 431 séances générées n'est pas relu une par une par un humain : seulement par les scripts ci-dessus.
- La justesse scientifique de chaque conseil n'est pas prouvée : seules les règles du §4.3 sont comparées à leur source.
- Les sources des fichiers `fuel.js`, `brain.js`, `sportplan.js`, `coachbrain.js` ne sont pas toutes rouvertes.
- Les séances créées par l'IA (Coach, « Décrire mon envie ») n'ont pas été produites : le serveur de test n'a pas de
  clé d'IA.
- Rien ne remplace l'essai de Martin sur son Samsung Galaxy A05s.
