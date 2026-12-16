# Exigences de Martin, avec critère vérifiable (étape V2, site Sport)

Dépôt `martinznt/Sport`, branche `main`, SHA `a9f9dd8362536766e438648d3e26067c96e754c8` (V : `git rev-parse origin/main`, 16/12/2026).

## Ce qui a été lu pour écrire ce fichier
- **Lu en entier (V)** : `docs/passation/DECISIONS.md`, `docs/passation/REGISTRE_EXIGENCES.md`, `docs/passation/ETAT.md`, `docs/passation/CHECKLIST_RECETTES_VERS_SPORT.md`.
- **Lu en partie (V)** : `REPRISE.md` (lignes 1 à 68 : prompt, règles du dépôt, état) ; le plan (`PLAN.md`, sections 0 à 7 et 14).
- **Non lu** : `DECISIONS_MARTIN.md` (n'existe pas dans le dépôt : V, `git ls-tree`), `GUIDE_ESSAI_A05S.md`, `METHODE_ET_PIEGES.md`, `GRANDE_ANALYSE_2026-12-11.md`, `ERGONOMIE_2026-12-11.md` (le fichier d'ergonomie n'a servi qu'à repérer des mots).
- **Limite** : je n'ai pas accès aux messages que Martin a écrits à d'autres IA. Ce qui est « dit par Martin » vient seulement de ces fichiers et du plan (R : rapporté par les fichiers, pas entendu par moi).

## Comment lire
- **Statut** : **Validée** = Martin l'a dit (R) et un fichier du dépôt le note comme décision de Martin ; **À confirmer** = écrit dans le dépôt comme proposition, hypothèse ou choix d'une IA ; **À trancher** = deux exigences se contredisent (voir la fin).
- **Critère vérifiable** : une phrase que l'on peut vérifier par un test, un comptage ou une capture. « Où » dit dans quelle étape (V4 contenu, V5 affichage, V8 re-contrôle) ou si seul Martin peut le faire (essai sur son téléphone).
- Une exigence validée n'est **jamais rouverte** ici : on vérifie seulement que le site la respecte.

## A. Demandes de Martin pour cette vérification (plan, section 1)

| N° | Exigence | Source | Statut | Critère vérifiable | Où |
|---|---|---|---|---|---|
| EX-001 | Aucune erreur laissée au hasard ; rien ne doit dégrader la fiabilité | R plan §1.1 | Validée | Chaque ligne de l'inventaire a un résultat (conforme, ou n° de constat). À la fin de V8 : 0 constat P0 ou P1 ouvert, et les constats corrigés ont un test qui échoue sans la correction | V6, V7, V8 |
| EX-002 | Site « le plus clair possible et le mieux adapté à tout le monde », appuyé sur des sources sérieuses | R plan §1.2 | Validée | Chaque écran reçoit une note aux 10 critères de la grille de Nielsen (plan §7) ; chaque règle d'interface citée a sa source ouverte (titre, auteur, date, lien) ou est étiquetée « pratique de terrain » ; accessibilité visée : WCAG 2.2 niveau AA (cibles ≥ 24 × 24 px, alternative au glisser, aide au même endroit) | V3, V5 |
| EX-003 | De grosses entrées claires, nommées par ce que l'on veut faire, avec un niveau intermédiaire quand il y a beaucoup de fonctions. Modèles jugés réussis : Réglages et Administration (de 20 entrées à 6), Recettes « Ajouter » et « Menus » | R plan §1.3 | Validée | (1) Chaque fonction de l'inventaire est atteignable depuis l'accueil en 3 touches au plus ; (2) chaque niveau contient au plus 7 entrées (V : Paramètres a 7 lignes et Administration 6 dans l'inventaire, S-0005 et S-0056 ; seuil de 7 = pratique de terrain, à confirmer, question 8) ; (3) chaque entrée est nommée par une action ou un nom courant, sans jargon | V3, V8 |
| EX-004 | Aucun doublon, rien de mal rangé. Exemples de Martin : des choses de Profil devraient être dans Progrès ; Progrès a beaucoup de fonctions à plat sans intermédiaire ; Affichage a beaucoup d'aperçus mal faits ; l'Assistant IA est très mal rangé et peu clair | R plan §1.4 | Validée | (1) 0 fonction présente à deux endroits sans être un simple raccourci vers l'endroit principal ; (2) 0 écran qui montre le même contenu sous deux noms ou deux adresses sans raison notée ; (3) Profil ne contient que ce qui décrit la personne, Progrès ce qui mesure son évolution ; (4) chaque réglage d'Affichage a un aperçu qui montre réellement ce qu'il change (avant/après, clair et sombre, 360 px) ; (5) l'Assistant n'a qu'une entrée, avec une phrase qui dit ce qu'il fait | V3, V5 |
| EX-005 | Vérifier l'intégralité du site, pas seulement les exemples | R plan §1.5 | Validée | L'inventaire liste tous les fichiers (état de lecture) et tous les écrans ; aucun écran visible dans l'application n'est absent du tableau ; le rapport de V8 refait l'inventaire sur le SHA final et compare | V1, V8 |
| EX-006 | Tout reste gratuit (seul abonnement payant : Claude Pro) | R plan §1.6 | Validée | Aucune dépendance, service ou IA payant ajouté : `package.json` inchangé en dépendances payantes ; aucune clé ni appel de paiement dans le code | V7 |
| EX-007 | D'autres IA gratuites peuvent donner des avis, à condition que leurs remarques soient vérifiées | R plan §1.6 | Validée | Aucune remarque d'une autre IA n'entre dans `CONSTATS.md` sans preuve vérifiée par moi ; aucun secret ni donnée personnelle ne leur est donné | R |
| EX-008 | Économiser les quotas sans baisser les contrôles | R plan §1.7 | Validée | Chaque étape finit par un fichier du dépôt ; `POINT_ARRET.md` à jour à chaque fin d'étape | toutes |
| EX-009 | Sport d'abord, puis Recettes ; méthode écrite qui ne dépend d'aucune mémoire de conversation | R plan §1.8, §1.9 | Validée | Une conversation neuve, avec seulement `docs/verification/` et le dépôt, sait quelle est la prochaine action (test fait en V8) | V8 |

## B. Décisions de Martin déjà validées (à ne pas rouvrir)

Source : `docs/passation/DECISIONS.md`, sections « Validées par Martin » et « Décisions de Martin du 11 décembre 2026 » (V : lu en entier).

| N° | Décision | Réf. | Statut | Critère vérifiable | Où |
|---|---|---|---|---|---|
| EX-010 | Sport v1 pour Martin seul | SPT-001 | **Remplacée le 16/12 par Martin : le site est pour tout le monde (voir EX-080)** | Le site fonctionne en entier avec un seul compte ; aucune fonction ne **demande** un autre compte. Les écrans de partage et de communauté existent encore (inventaire) : leur sort est la question 1 | V3, V5 |
| EX-011 | 4 sports en v1, au même niveau de qualité : escalade, course, renforcement, musculation | SPT-005 | Validée | Pour chacun des 4 : créer, remplir et terminer une séance marche (tests existants à relancer : `tests/v1-sports-e2e.mjs`, `tests/sports-never-e2e.mjs`) | V4, V8 |
| EX-012 | Natation et sports libres masqués, rien supprimé, réversible dans Profil › Mes sports | SPT-005, décision 3 | Validée | Absents des listes par défaut ; réactivables ; une séance de natation ancienne se relit ; le chemin « Profil › Mes sports » existe (V : S-0036 « 🏅 Mes sports » dans l'inventaire) | V4 |
| EX-013 | Objectif : créer une séance en moins d'une minute | SPT-010 | Validée | Automatique : ≤ 4 touchers de l'accueil à « Commencer » (test `tests/express-e2e.mjs`). Réel : ≤ 60 s chronométrées sur le Galaxy A05s : **seul Martin peut le faire** | V8, essai réel |
| EX-014 | Pas de chat IA | décisions validées | **Remplacée le 16/12 par Martin : il veut un chat IA pour aider si besoin (voir EX-081)** | Aucun écran où l'on discute librement avec une IA. L'inventaire montre un bouton « Assistant » sur chaque page de Profil (action `coachOpen`, S-0152) : à classer en V4 | V3, V4 |
| EX-015 | Le moins d'IA possible ; l'IA reste facultative | décisions validées, REPRISE §2.4 | Validée | Chaque fonction qui appelle `/api/ai/*` a une voie sans IA (formulaire) ; le serveur répond « Les formulaires restent disponibles » quand l'IA est coupée | V4 |
| EX-016 | Tout gratuit, aucun paiement codé, aucun tarif affiché | SPT-003, SPT-004 | Validée | Recherche dans le code : aucun mot « abonnement », « payer », « prix », « tarif » dans les textes du site, aucun service de paiement | V4, V7 |
| EX-017 | Fiabilité avant nombre de fonctions | décisions validées | Validée | Aucune nouvelle fonction n'est ajoutée pendant la vérification ; les corrections ne retirent aucune fonction sans accord de Martin | V7 |
| EX-018 | Fonctions payantes plus tard seulement | SPT-055 | Validée | Aucun code lié à un paiement (voir EX-016) | V7 |
| EX-019 | Aucune image générée par IA | décisions validées | Validée | Aucun appel à un service d'image dans le code ; aucune image du dépôt marquée comme générée | V4 |
| EX-020 | Mises à jour automatiques, jamais pendant une séance, une saisie, une fenêtre ouverte ou un envoi | décision 8 (11/12) | Validée | `tests/update-gate.test.mjs` et `tests/update-activation-e2e.mjs` verts ; aucun bouton « Mettre à jour » à toucher dans l'inventaire | V5, V8 |
| EX-021 | Icône « Sommet doré » pour tout le monde ; seuls les administrateurs changent l'icône, pour tous | décision 9 (11/12) | Validée | Un compte normal ne voit aucun choix d'icône ; un administrateur le change dans Administration (l'inventaire montre la page `#/settings/icons`, S-0074, « Essais d'icônes sur mon compte » : à examiner en V3) | V3, V5 |
| EX-022 | Jamais de « Plus » dans un menu ou un titre ; chaque titre replié dit ce qu'il contient ; menu ☰ retiré, recherche 🔍 gardée | décision 10 (11/12) | Validée | Aucun bouton, titre ou résumé dont le texte est « Plus » ou commence par « Plus » (V : le script de l'inventaire n'a trouvé que « Plus tard » dans la fenêtre d'installation, et deux titres de nouveautés « Plus simple… », à juger en V4) ; la recherche est atteignable partout | V4, V5 |
| EX-023 | Réglages sans doublon : Mon compte = nom, mot de passe, déconnexion, suppression ; le profil sportif est dans Profil | décision 11 (11/12) | Validée | La page Mon compte ne contient que ces 4 fonctions ; aucun réglage de sport en dehors de Profil | V3, V5 |

## C. Règles permanentes du dépôt (REPRISE §2, plan §3, `AGENTS.md`)

| N° | Règle | Source | Statut | Critère vérifiable | Où |
|---|---|---|---|---|---|
| EX-030 | Aucun secret dans le code, les tests, les journaux, les messages | REPRISE §2.2, plan §3.1 | Validée | Recherche de motifs de clés (`AIza`, `sk-`, `-----BEGIN`, mots de passe en clair) sur tous les fichiers : 0 résultat réel ; aucune valeur secrète dans les réponses de l'API (`/api/health`) | V4 |
| EX-031 | Ne jamais changer l'identifiant D1 ni KV ; aucune donnée supprimée ; migrations additives ; les 487 séances de Martin se relisent sans perte | REPRISE §2.3 | Validée | `wrangler.json` : les identifiants valent ceux de REPRISE (D1 `96b79d1b-…`, KV `31069536…`) ; test de migration vert ; nombre de séances identique avant et après | V4, V7 |
| EX-032 | Chaque correction a un test qui échoue sans elle ; aucun test supprimé ou affaibli | REPRISE §2.5, plan §3.4 | Validée | Pour chaque constat corrigé : le test échoue sur l'ancien code (preuve : commande et sortie dans la demande de fusion) ; le nombre de tests ne diminue pas | V7 |
| EX-033 | Textes du site en français simple ; deux unités quand il y a une mesure (kg et lb, km et miles, min/km et km/h) | REPRISE §2.6 | Validée | Recherche des mots anglais ou techniques dans les textes affichés ; toute mesure affichée a ses deux unités (test `tests/units.test.mjs` à relancer) | V4, V5 |
| EX-034 | Après un changement dans `public/` : mettre à jour la liste de précache (`SHELL` de `public/sw.js` = `PUBLIC_FILES` de `worker.js`) | REPRISE §2.8 | Validée | Les deux listes sont identiques (test à lancer en V7) | V7 |
| EX-035 | Jamais de commit dans `main` ; une branche, une seule demande « ✅ À FUSIONNER » ; Martin fusionne | REPRISE §2.9, plan §3.5 | Validée | Aucun commit direct sur `main` pendant la vérification ; je ne fusionne jamais | toutes |
| EX-036 | Jamais de conseil d'entraînement inventé : source lue, sinon « pratique de terrain, non prouvé, à vérifier » ; le site ne remplace pas un avis médical | REPRISE §2.10, SPT-041 à 044 | Validée | Chaque règle qui produit un conseil a une source avec lien ou cette mention ; l'avertissement médical est visible sur chaque écran de conseil santé (douleur, blessure, repas) | V4 |
| EX-037 | Ne rien cocher ni choisir à la place de Martin dans le site | REPRISE §2.11 | Validée | Aucune case ni option n'est cochée d'avance dans l'inventaire des champs (V1 a noté les champs ; V5 vérifie l'état par défaut) | V5 |

## D. Exigences du registre `REGISTRE_EXIGENCES.md` (brouillon du 2 décembre : **toutes « Proposé »** sauf mention)

Le registre dit lui-même : « Aucune ligne n'est une décision » tant que Martin n'a pas validé son écran (V : ligne 3). Les lignes déjà reprises par une décision validée de la section B sont indiquées.

| N° | Réf. | Exigence | Statut | Critère vérifiable | Où |
|---|---|---|---|---|---|
| EX-040 | SPT-002 | Version minimale, peu de changements | À confirmer (périmée : le dépôt est en 8.43.0 avec 18 lots S1 à S18) | Sans objet pour la vérification ; noter l'écart (question 6) | — |
| EX-041 | SPT-011 | Création personnalisable : champs choisis ou préremplis par sport, séances types relançables en un geste | À confirmer | Une séance type se relance en ≤ 2 gestes ; les champs préremplis par sport existent (test `tests/express-e2e.mjs`) | V4 |
| EX-042 | SPT-012 | S'inspirer des sites de sport pros les plus réputés | Précisée le 16/12 par Martin : s'inspirer des meilleurs programmes d'entraînement et de sport, et des bons côtés de Recettes (qui n'est pas parfait) ; 14 sources données (voir `SOURCES_ANALYSE.md`, EX-082) | Aucun critère possible sans noms (question 5) | — |
| EX-043 | SPT-013 | Interface simple + bouton « détails » sur chaque écran | Tranchée le 16/12 (option par défaut) : rien de caché, pas de bouton « détails » | À définir après la réponse | V5 |
| EX-044 | SPT-014 | Éviter les informations empilées | À confirmer | Nombre maximal de blocs visibles par écran fixé (proposition : mesurer, V5, le nombre de boutons par écran : l'inventaire en donne le nombre) | V5 |
| EX-045 | SPT-020 | Séance récurrente (mardi et vendredi), complétée en 30 s | À confirmer | Créer la récurrence ; compléter une occurrence en ≤ 30 s (automatique : nombre de touchers) | V4 |
| EX-046 | SPT-021 | Séance structurée « 2 h bloc, 30 min pause, 2 h voie » avec rôle de chaque phase | À confirmer | Scénario créé dans la limite d'EX-013 (test `tests/objectives-phases-e2e.mjs`) | V4 |
| EX-047 | SPT-022 | Questionnaire de fin de séance ≤ 30 s | À confirmer | Rempli en ≤ 30 s ; réponses retrouvées dans l'historique | V4 |
| EX-048 | SPT-023 | Plusieurs systèmes de cotation (salle U1-U8, couleurs) : ne pas casser | À confirmer (« ça marche » dit par Martin le 25/11, R) | Les deux systèmes restent utilisables (test `tests/climb-grades-e2e.mjs`) | V4 |
| EX-049 | SPT-030 à 032 | Schéma du corps, objectifs de figures, analyse points forts/limites | À confirmer (« à placer v1/v2 ») | Pas de critère tant que la place n'est pas décidée ; à ranger en V3 | V3 |
| EX-050 | SPT-033 | Historique complet conservé | À confirmer ; équivalent à EX-031 | Même nombre de séances après toute mise à jour | V7 |
| EX-051 | SPT-040 | La clé Gemini fonctionne vraiment | À confirmer ; **non vérifiable par moi** (clé dans Cloudflare, réseau non autorisé) | Un appel réel depuis le site en ligne renvoie une réponse : **seul Martin peut le faire** (Administration › IA du site › « Tester les IA ») | essai réel |
| EX-052 | SPT-041, 042 | Sources acceptées : PubMed, fédérations, coachs reconnus, médecins du sport ; croiser plusieurs sources | À confirmer | Chaque source citée appartient à ces catégories ; un conseil affiche au moins 2 sources, sinon EX-036 | V4 |
| EX-053 | SPT-043, 044 | Mention « pratique de terrain… » et avertissement médical | Validée via REPRISE §2.10 | voir EX-036 | V4 |
| EX-054 | SPT-045 | Sources visibles avec lien : ne pas régresser | À confirmer | Le lien vers la source s'ouvre (je vérifie que chaque lien cité répond) | V4 |
| EX-055 | SPT-050 à 054 | Mis de côté pour la v2 : profils publics, liste commune d'exercices, entrée par invitation, mention légale, assistant pour modifier le site | À confirmer ; **le site contient pourtant** un profil public, une bibliothèque commune, un « assistant du site » (inventaire) | Voir question 1 | V3 |
| EX-056 | SPT-060 | Rien n'est « vérifié en réel » sans l'essai de Martin sur son Galaxy A05s | Validée (règle du projet) | Les rapports écrivent « vérifié par navigateur automatique » et jamais « vérifié en réel » avant l'essai de Martin (`GUIDE_ESSAI_A05S.md`) | toutes |
| EX-057 | SPT-061 | Essai par Martin + 2-3 proches | Tranchée le 16/12 : Martin et quelques autres personnes | Voir question 7 | essai réel |
| EX-058 | SPT-062 | Non vérifiés à ce jour : vraie base, PubMed réel, Firefox, Safari, notifications, lecteur d'écran | À confirmer | Déclarés « non vérifiable » dans les rapports tant que non testés ; je ne teste que Chromium (Playwright, 360 × 800) | V5 |

## E. Choix faits sans Martin (à lui faire confirmer, tous faciles à annuler)

Source : `DECISIONS.md`, sections « Prises sans Martin… » et « Choix faits par l'IA le 11/12 » (V).

| N° | Choix | Statut | Critère vérifiable | Où |
|---|---|---|---|---|
| EX-060 | « Création de recette » (message de Martin) = « création de séance » dans Sport | **Corrigée le 16/12 par Martin : « création de recette » concerne le site Recettes, « séance » le site Sport. Cette interprétation n'avait pas lieu d'être** | — (question 9) | — |
| EX-061 | Escalade = deux sports natifs (bloc et voie) ; « Calisthenics » reste visible | Confirmée le 16/12 (option par défaut) | L'inventaire montre 5 boutons de sport à l'accueil (bloc, voie, course, renfo, muscu : action `xpSport` dans l'inventaire) ; « Calisthenics » apparaît dans Mes sports | V4 |
| EX-062 | Compte dont tous les sports sont masqués : ils restent visibles ; écrire soi-même un sport masqué le réaffiche | À confirmer | Test `tests/v1-sports.test.mjs` | V4 |
| EX-063 | « Vérifier ma séance » ne bloque jamais : elle signale et cite sa source ; 3 réparations en un toucher | À confirmer | `tests/checksession.test.mjs`, `tests/checkfix-e2e.mjs` verts | V4 |
| EX-064 | « Manger autour de la séance » ne donne des grammes que si le poids est connu | À confirmer | `tests/fuel.test.mjs` ; sans poids : aucun chiffre affiché | V4 |
| EX-065 | Rythme d'un objectif (avance / dans les temps / retard) seulement pour les objectifs en nombre de séances ou de voies | À confirmer | `tests/goalpace.test.mjs` | V4 |
| EX-066 | Bouton ✏️ « Organiser » caché par défaut, réactivé dans Affichage › Organiser mes écrans | À confirmer | Absent par défaut ; présent après réglage | V5 |
| EX-067 | Pastille « synchronisé » cachée quand tout va bien | À confirmer | Visible seulement hors ligne, en attente ou en erreur | V5 |
| EX-068 | Accueil simple : express, aujourd'hui, programme, créer ; le reste dans « Tout l'accueil » | À confirmer | L'inventaire de `#/home` montre ces blocs et le bouton « Tout l'accueil » (`homeDetails`, S-1491) | V3 |
| EX-069 | Langue (Français / English bêta) repliée dans Affichage | À confirmer | Présente dans Affichage ; tous les textes du site restent en français par défaut | V5 |
| EX-070 | IA de secours : 2e modèle Gemini puis Workers AI (gratuit), sans rien demander ; une capture d'écran n'est jamais envoyée à Workers AI | À confirmer | Tests `gemini.test.mjs`, `gemini-workflows.test.mjs` ; code lu : aucune image envoyée à Workers AI | V4 |

## F. Contradictions entre exigences et écarts du dépôt (à trancher, voir le message de questions)

| N° | Contradiction ou écart | Preuve | Conséquence si non tranché |
|---|---|---|---|
| C-1 | EX-010 « pour Martin seul » et EX-055 « partage public reporté en v2 » contre l'inventaire : profil public, bibliothèque commune, groupes, partage du site existent à l'écran | inventaire (S-0041 `#/profile/public`, S-0018 `#/library/common`, bouton « Partager le site » S-0467) | Impossible de dire si ces écrans sont des défauts ou des fonctions voulues |
| C-2 | SPT-013 « bouton détails sur chaque écran » contre décision 10 / lot S17 « plus rien à dérouler » | `REGISTRE_EXIGENCES.md` ligne 26 ; `REPRISE.md` S17 | Deux règles opposées pour le rangement de chaque écran |
| C-3 | EX-014 « pas de chat IA » contre le bouton « Assistant » (18 pages) dont le fichier se décrit lui-même ainsi : « discuter avec le coach : questions libres sur l'entraînement » (V : `public/views-coach.js` ligne 1), et la page « Assistant du site » | inventaire (S-0152 `coachOpen`, S-0066 `#/settings/assistant`) ; `public/views-coach.js:1` | Le rangement de l'Assistant (demande n°1 de Martin) ne peut pas être décidé |
| C-4 | `ETAT.md` et `REPRISE.md` citent la branche `claude/project-thread-empmj1` et « `main` = c485100, 8.35.0 » ; `main` vaut aujourd'hui `a9f9dd8` (fusion de la demande #39 du 15/12, version 8.43.0) et cette branche n'existe plus sur GitHub | V : `git branch -r`, `git log` | Les documents de reprise sont en retard ; une session pourrait vérifier la mauvaise base |
| C-5 | SPT-061 « essai avec 2-3 proches » contre SPT-001 « Martin seul » | registre lignes 13 et 74 | Impossible de définir qui fait l'essai réel |

## G. Réponses de Martin du 16/12/2026 (18 h 21, messages du fil) et exigences nouvelles

Réponses aux 13 questions : 1 = le site est pour tout le monde, adapté à beaucoup d'utilisateurs ; 2 = défaut ; 3 = défaut ; 4 = **il veut un chat IA pour aider si besoin** ; 5 = s'inspirer des bons côtés de Recettes (imparfait) et des meilleurs programmes d'entraînement, analyser ses 14 sources et chercher les meilleurs conseils pour un site clair ; 6 = défaut ; 7 = lui et quelques autres personnes ; 8 = « le plus clair possible, adapte pour le mieux » (je garde 7 comme repère, à justifier en V3) ; 9 = « création de recette » = site Recettes, « séance » = site Sport ; 10 = il veut pouvoir **retrier lui-même facilement dans le site en tant qu'administrateur** ; 11 = oui, avec **un petit message pour guider vers où créer des séances** ; 12 = défaut ; 13 = défaut. Il demande de **tout vérifier sans laisser passer d'erreur**.

Lecture que j'ai faite des réponses 10 et 11 (à corriger si elle est fausse) : le rangement V3 est **validé avec ces modifications** (profil → progrès, un seul bouton « Créer » sur l'Accueil, tri par l'administrateur). Le point « Mon analyse » et « Lab » reste proposé tel quel.

| N° | Exigence nouvelle ou changée | Source | Statut | Critère vérifiable | Où |
|---|---|---|---|---|---|
| EX-080 | Le site est pour tout le monde (beaucoup d'utilisateurs, niveaux et appareils variés), plus « pour Martin seul » | R, réponse 1 | Validée | (1) les données d'un compte ne sont jamais visibles par un autre (tests d'isolation existants `tests/account-*-e2e.mjs` relancés, plus lecture des routes) ; (2) un nouveau compte comprend l'accueil sans aide ; (3) textes sans jargon pour un débutant ; (4) inscription, mot de passe et suppression de compte fonctionnent ; (5) charge : pas de requête qui renvoie les données de tous les comptes à un non-admin | V4, V5 |
| EX-081 | Un chat IA d'aide disponible « si besoin » | R, réponse 4 | Validée | (1) atteignable en 2 touchers au plus depuis n'importe quelle page, par une seule entrée ; (2) dit ce qu'il sait et ne sait pas, cite ses sources ou dit « pratique de terrain » ; (3) avertissement médical ; (4) reste utilisable sans IA (EX-015) quand l'IA est coupée ; (5) gratuit (EX-006) | V4, V5 |
| EX-082 | S'inspirer des meilleurs programmes d'entraînement et des bons côtés de Recettes ; les règles du site s'appuient sur des sources | R, réponse 5 | Validée | Une table « principe de la source → règle du site → fichier → conforme / écart » existe (`SOURCES_ANALYSE.md`, V4) ; chaque source citée a été ouverte | V4 |
| EX-083 | L'administrateur peut retrier facilement dans le site (ordre, groupe, nom des entrées) | R, réponse 10 | Validée | Un administrateur change l'ordre, le groupe et le nom des entrées de la barre du bas, de Profil, de Séances, de Progrès, de Paramètres sans code, avec aperçu et retour à l'ordre de base en un geste (existe en partie : « Organiser mes écrans », « Barre du bas » ; à vérifier écran par écran) | V5 |
| EX-084 | Un petit message à l'Accueil guide vers l'endroit où créer des séances | R, réponse 11 | Validée | Un texte de deux phrases au plus, en français simple, visible à l'Accueil, avec un bouton vers Séances > Créer ; il disparaît ou se réduit après la première séance (à confirmer) | V5 |
| EX-085 | Accueil : séance express + un seul bouton « Créer une séance » | R, réponse 11 | Validée | L'Accueil n'a plus que ces deux entrées de création ; les cinq autres façons sont dans Séances > Créer | V3, V7 |
| EX-086 | Tout vérifier, sans laisser passer d'erreur | R, dernier message | Validée | Chaque fichier de `public/`, `server/`, `worker.js` passe les contrôles automatiques (syntaxe, actions sans gestionnaire, textes, secrets, liens) ; chaque anomalie devient un constat ; l'état de lecture de chaque fichier est mis à jour honnêtement | V4 |

## H. Questions restantes

Aucune question bloquante. Points dont je n'ai pas la réponse : l'essai réel sur le Galaxy A05s et l'appel réel à Gemini (seul Martin peut les faire).
