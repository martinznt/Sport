# Séances prêtes et sources — contrôle écrit (lot 6, S-1)

Demande de Martin (17/12/2026, transmise par le fil « Vérifier le site Sport ») : il ne veut pas juger lui-même les séances
prêtes ; **toutes les séances et tous les programmes doivent reposer sur des sources fiables** (ACSM 2026, NSCA, études de
`SOURCES_TROUVEES.md`). Ce document dit, pour chaque famille de séances : la règle suivie, sa source ouverte et citée, et
les séances qui s'en écartent. Les écarts **prouvés** sont corrigés, avec un test (`tests/verif-lot6-sources.test.mjs`).

Repères : **V** vérifié (lu ou lancé dans cette session), **R** rapporté (lu par une autre session, ou réputation),
**H** hypothèse.

## Comment le contrôle a été fait

- Les 513 séances prêtes (`public/catalog.js` : 82 écrites à la main + 431 produites par `public/catgen.js`) ont été lues
  par un script : famille, niveau, séries, répétitions, durées, repos, sources citées, textes « pourquoi » et conseils. **V**
- Source principale pour la musculation : **ACSM 2026**, Currier B.S. et coll., *Resistance Training Prescription for
  Muscle Function, Hypertrophy, and Physical Performance in Healthy Adults: An Overview of Reviews*, Medicine & Science in
  Sports & Exercise 58(4), 2026. PubMed : https://pubmed.ncbi.nlm.nih.gov/41843416/ — texte complet lu le 17/12 par le
  service officiel de PubMed Central (eutils, article PMC12965823). **V**
  Phrases relevées (copiées du texte) :
  - « It updates the American College of Sports Medicine 2009 Position Stand » ;
  - « voluntary strength was enhanced by lifting heavier loads (≥80% one-repetition maximum), through a complete range of
    motion, for 2–3 sets, at the beginning of training sessions, and ≥2 sessions/wk » ;
  - « a dose-response that plateaued and showed diminishing returns beyond ~2–3 sets/exercise for strength and ~18–20
    weekly sets for hypertrophy […] healthy adults are advised to complete at least two sets per exercise » ;
  - « Muscle hypertrophy was enhanced by higher volumes (≥10 sets/wk) » ;
  - « Strength was not affected by […] short (<1 min) versus long (>1 min) between-set rest intervals » ;
  - « Power was enhanced by moderate loads (30%–70% one-repetition maximum), low-to-moderate volume ».
- Les autres sources sont celles de `SOURCES_TROUVEES.md` (résumés PubMed lus le 16/12, **V (résumé)**) et celles déjà
  citées par le site (`public/sources.js`).
- Les livres NSCA et ACSM (payants) **n'ont pas été lus** : ils ne servent pas de preuve ici.

## Famille par famille

### Musculation (82 séances), renforcement (114), calisthenics (93)

| Élément | Règle suivie | Source | Valeurs du site | Repère |
|---|---|---|---|---|
| Fréquence | au moins 2 séances par semaine | ACSM 2026 ; OMS 2020 (Bull et coll., https://pubmed.ncbi.nlm.nih.gov/33239350/) | textes « 2 séances par semaine », « 2 à 3 fois par semaine » | V |
| Séries | au moins 2 séries par exercice ; 2 à 3 suffisent pour la force | ACSM 2026 | exercices principaux : 2 à 8 séries (médiane 3) ; **aucun à 1 série** | V (script + test) |
| Intensité (force) | charges ≥ 80 % du maximum, en début de séance | ACSM 2026 | « Force : charges lourdes » : 5 × 5 au squat et au développé couché | V |
| Volume (muscle) | au moins 10 séries par muscle et par semaine | ACSM 2026 ; Schoenfeld 2017 (https://pubmed.ncbi.nlm.nih.gov/27433992/) | séances « haut / bas, 4 par semaine » pour atteindre ce volume | V (texte) ; le total par semaine dépend du programme (voir plus bas) |
| Repos | la durée ne change pas la force de façon constante | ACSM 2026 ; Schoenfeld 2016 (repos plus longs utiles chez des hommes entraînés) | repos 0 à 180 s (médiane 90 s) | V |
| Échec | aller jusqu'à l'échec ne change pas les résultats de façon constante | ACSM 2026 | conseils « garde 1 à 3 répétitions en réserve » | V |
| Puissance | charges modérées (30 à 70 %), mouvements rapides, peu de volume | ACSM 2026 | « Renfo explosif » : peu de répétitions, à fond | V |
| Prévention des blessures | le renforcement réduit les blessures | Lauersen 2014 et 2018 (https://pubmed.ncbi.nlm.nih.gov/24100287/, https://pubmed.ncbi.nlm.nih.gov/30131332/) | textes « protègent des blessures » (gainage, épaules) | V (résumés) |

**Écarts trouvés et corrigés**

1. **313 séances, le générateur et 6 écrans citaient la position ACSM de 2009**, alors que la position de 2026 dit
   elle-même qu'elle la met à jour. Toutes citent maintenant l'ACSM 2026 (`acsm2026`, déjà dans `public/sources.js`
   depuis le lot 2). L'ancienne référence reste dans la liste des sources pour l'historique (avec la mention « remplacée
   en 2026 »), mais n'est plus présentée comme la référence. **V** (test « aucune séance ne cite encore la position ACSM
   2009 » et « aucun écran ni générateur… », rouges avant, verts après).
2. **« Force : charges lourdes »** expliquait « Peu de répétitions, charges lourdes, longs repos : le schéma classique ».
   L'ACSM 2026 ne trouve pas d'effet constant de la durée du repos sur la force. Nouveau texte : charges d'au moins 80 %
   du maximum en début de séance, 2 à 3 séries suffisent déjà, repos « ce qu'il faut pour réussir la série suivante
   (souvent 2 à 3 min) : la durée exacte compte peu ». **V** (test rouge avant, vert après).

**Rien d'autre à corriger trouvé** : les exercices à plus de 12 répétitions dans les séances de force sont des exercices
d'appoint (élévations latérales, mollets, gainage…), ce que l'ACSM 2026 ne contredit pas. **V** (liste lue)

### Course à pied (62 séances)

| Élément | Règle suivie | Source | Repère |
|---|---|---|---|
| Intensité | environ 80 % des séances en allure facile (« pouvoir parler ») | Seiler 2010 ; Stöggl et Sperlich 2014 (cités par le site) | R (sources du site, non relues ici) |
| Fractionné | 4 × 4 min à 90–95 % de la FC max ; fractionné court | Helgerud 2007 ; Milanović 2015 (cités par le site) | R |
| Débutant | marche et course alternées, pour accumuler des minutes | OMS 2020 | V (résumé) |
| Progression | augmenter petit à petit ; éviter les gros sauts de distance (+20 à 30 % et plus) | Nielsen 2014, Damsted 2019 (SOURCES_TROUVEES n° 22, 23) | V (résumés) |

**À noter, sans correction** : 6 séances de niveau débutant produites par le générateur contiennent du travail au seuil,
des côtes ou des accélérations (`gen-running-seuil-0-*`, `gen-running-vitesse-0-40`, `gen-running-force_jambes-0-*`).
Aucune de nos sources ne l'interdit : Milanović 2015 trouve le fractionné efficace aussi chez les personnes peu
entraînées, et Ramskov 2018 ne trouve pas plus de blessures en progressant par l'intensité que par la distance (n° 25).
Les débutants se blessent plus par heure de course (Videbæk 2015, n° 21), mais l'étude ne parle pas de l'intensité.
Pas d'écart prouvé. **H** : à surveiller si une source plus précise est trouvée.

### Escalade — bloc (81 séances) et voie (45)

| Élément | Règle suivie | Source | Repère |
|---|---|---|---|
| Force des doigts | suspensions lourdes et courtes, longs repos ; charge qui monte par paliers | López-Rivera 2012, Medernach 2015 (cités par le site) ; Mundry 2021 (+1,25 kg par semaine, n° 18) | R / V (résumé n° 18) |
| Échauffement des doigts | monter progressivement en charge | Miro 2021 (n° 17 : bien s'échauffer protège, avis d'experts) | V (résumé) |
| Débutants | pas de suspensions lourdes ni de campus | Sjöman 2023 (n° 20 : poutre liée à plus de douleurs avant 6 ans de pratique chez les hommes de haut niveau ; association, pas cause) | V (résumé) |
| Renforcement | renforcement spécifique utile en plus de grimper | Stien 2023 (n° 19) | V (résumé) |

**Contrôle (V, script)** : aucune séance de niveau débutant ne contient de suspension lourde ni de campus. Les seuls
exercices « doigts » de niveau débutant sont des **échauffements des doigts** (`wu-fingers`, 8 séances), ce que Miro 2021
conseille. Les suspensions lourdes sont aux niveaux intermédiaire (6 séances produites) et avancé.
**Pas d'écart prouvé.** H : l'app ne connaît pas les années de pratique ; Sjöman 2023 vise les grimpeurs de moins de 6
ans de pratique, pas un niveau de l'app.

### Natation (36 séances)

| Élément | Règle suivie | Source | Repère |
|---|---|---|---|
| Intensité | beaucoup de nage facile, du seuil, des sprints bien récupérés | Seiler 2010, Milanović 2015 (cités par le site, sources générales d'endurance) | R |
| Zones | 3 zones d'intensité, à mesurer pour chacun | Iturralde-Stokman 2026 (Martin n° 5) | V (début de l'article) |
| Hors de l'eau | musculation assez lourde (plus de 50 à 60 % du max), toute l'année | Wirth 2022 (Martin n° 6) ; Wang 2025 (Martin n° 4) | V (début des articles) |

**À noter, sans correction** : les séances de natation citent des sources d'endurance générales, pas des études de
natation. Le conseil « sprints : repos 3 à 4 fois plus long que l'effort » (`swim-seuil`) n'est appuyé par aucune des
sources lues. **H** : pas faux d'après ces sources, mais pas prouvé ; à relire avec une étude de natation (les sources 4
à 6 de Martin n'en parlent pas dans les parties lues).

### Mobilité et étirements (dans plusieurs familles)

Règle : les étirements améliorent la souplesse mais **ne préviennent pas les blessures** ; dans l'échauffement, plutôt du
dynamique. Sources : Behm 2016 (cité par le site), Afonso 2026 et Lauersen 2014 (n° 34, 29). Contrôle (V, script) :
**aucune séance** ne présente les étirements comme une protection contre les blessures.

## Les deux séances de figures en niveau « avancé »

`gainage-grimpeur` (front lever groupé, L-sit, toes-to-bar ; source citée : Saul 2019) et `cal-figures-debut` (front lever
groupé, drapeau groupé ; source citée : ACSM). **Aucune des sources lues ne classe ces figures par niveau** : ni l'ACSM 2026
(musculation générale), ni Saul 2019 (facteurs de réussite en escalade), ni les sources de `SOURCES_TROUVEES.md`.
**Aucune source ne justifie donc le niveau « avancé » ; aucune ne justifie non plus un niveau plus bas.** Choix prudent,
gardé : niveau avancé (le plus facile à changer, et le moins risqué pour une personne qui débute). **À décider par Martin.**

## Programmes (plusieurs semaines)

Les programmes (`public/views-program.js`) affichent maintenant l'ACSM 2026 au lieu de 2009 (**V**). Leur contenu (nombre de
séances de renforcement par semaine, total de séries par muscle) **n'a pas été contrôlé** par un test dans ce lot (**H**) :
c'est la suite logique de ce contrôle.

## Ce qui n'est pas fait

- Les sources déjà citées par le site avant ce lot (Seiler, Helgerud, López-Rivera, Medernach…) n'ont pas été relues une
  à une ici (**R**).
- Les livres NSCA et ACSM (payants) n'ont pas été lus.
- Les programmes sur plusieurs semaines : voir plus haut.
