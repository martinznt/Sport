# Recontrôle du site Sport (étape V8)

Dépôt `martinznt/Sport`, branche `main`, **SHA épinglé `df88b71843979896f2d4a6d7599b636992678302`** (après la fusion des
lots 1 à 5 : demandes n° 43 à 47, toutes « merged » d'après GitHub le 17/12 à 11 h 57, V). Comparé à l'ancien
inventaire, fait sur `a9f9dd8362536766e438648d3e26067c96e754c8`. Fait le 17 décembre 2026 par Claude, vérificateur
qui n'a pas participé aux étapes V1 à V7. Comme demandé, je n'ai lu que `INVENTAIRE.md`, `RANGEMENT_AVANT_APRES.md` et
`CONSTATS.md` dans `docs/verification/`, plus le code et les tests du site.

Repères : **V** = vérifié (commande lancée ou écran rendu, résultat lu) ; **R** = rapporté (écrit par une autre session,
non refait) ; **H** = hypothèse.

## 0. En bref

- **Tests (V)** : `npm run check` OK ; `npm test` OK (133 fichiers, 1 093 lignes « ✓ », code de sortie 0) ; tests navigateur
  des lots 1, 3, 4 et 5 relancés à part : 6, 12, 13 et 10 étapes, tous verts. Suite navigateur complète
  (`npm run test:e2e`, 41 fichiers) : code 0 ; CI GitHub de `df88b71` : réussie (§5).
- **Rendu à 360 × 800 (V)** : 84 adresses visitées avec un compte membre et un compte admin, sur l'ancien et le nouveau SHA :
  0 erreur JavaScript, 0 page qui déborde en largeur. Avec axe-core (contraste et taille des cibles), en thème clair
  puis sombre : **0 problème sur 84 pages × 2 thèmes**.
- **Constats « corrigé »** : 48 dans `CONSTATS.md` (C-01 à C-52 et H-13, sans C-12, C-14, C-26, C-39, C-43 et C-53, qui sont
  « vérifiés », « sans changement » ou « fermés »). Pour les 48, le test du dépôt a été relancé et il est vert. En plus, 33 ont été contrôlés à l'écran par moi (C-29 seulement en partie). 5 ont été vérifiés en lisant le
  code (sources C-44 à C-48). 10 ne sont confirmés que par le test (C-05, C-36 à C-38, C-40 à C-42, C-49, C-50, H-13) (§2).
- **Nouveaux constats** : 5 détails (P2) et 2 hypothèses (§3). Aucun P0, aucun P1.
- **Le vrai site en ligne n'a pas pu être ouvert** : le réseau de cette session refuse l'adresse
  `seances-entrainement.martin-zannet22.workers.dev` (réponse 403 du proxy, V). Tout a été fait sur le serveur local
  du dépôt (`tests/server.mjs` : vrai `worker.js`, base de test en mémoire). L'adresse elle-même est une **H** : je l'ai
  déduite du nom du Worker (`wrangler.json`) et des commentaires de déploiement Cloudflare de la demande n° 47.

## 1. Inventaire refait et comparé (étape 1)

Outils relançables : `recontrole/inventaire-code.mjs` (code), `recontrole/visite.mjs` (écrans à 360 × 800),
`recontrole/atteignable.cjs` (liens entre pages). Données brutes : `recontrole/donnees/`.

| Ce qui est compté | Avant (a9f9dd8) | Après (df88b71) | Différence | Preuve |
|---|---|---|---|---|
| Gestionnaires d'actions (ACT, CHG, INPUT) | 1 049 | 1 053 | +4 : `layName`, `layResetAll` (lot 3, C-09 et C-30) ; `chatLink`, `chatAskAI` (lot 5) | V |
| Noms d'action utilisés dans les écrans (`data-act`) | 850 | 854 | les 4 mêmes, aucun retiré | V |
| Routes de l'API citées dans le code | 98 | 98 | aucune | V |
| Fichiers de l'interface | — | — | +1 : `public/helpchat.js` (lot 5) ; 16 fichiers de tests en plus ; aucun fichier retiré | V |
| Adresses visitées (membre et admin) | 83 | 84 | +1 : `#/library/phases` (« Mes phases », lot 3) | V |
| Pages distinctes (après redirections) | 79 | 79 | même nombre : des pages ont changé d'adresse, aucune n'a disparu | V |

Adresses qui mènent maintenant ailleurs (V, visite) : `#/profile/perfs` et `#/progress/records` → `#/progress/records` ;
`#/profile/phases` et `#/library/moments` → `#/library/phases` ; `#/profile/bilan` → `#/progress/bilan` ;
`#/profile/analyse` → `#/progress/analyse` ; `#/profile/map` → `#/progress/map` ; `#/profile/understand` →
`#/progress/understand` ; `#/progress/history` et `#/progress/timeline` → `#/progress/journal`.
Titres renommés (V) : « Bibliothèque commune » → « Séances partagées » ; « Rechercher » → « Chercher une séance ou un
exercice » ; « Partage » → « Mon profil public » ; « Nouveautés et aide » → « Aide et nouveautés » ;
« 🩺 Mon bilan physique » → « 📋 Mon bilan physique ».

**Fonctions nouvelles = constats** (consigne) : `layName` et `layResetAll` sont déjà dans le tableau (C-09, C-30).
Le **chat d'aide sans IA** du lot 5 (`public/helpchat.js`, `chatLink`, `chatAskAI`) n'est pas dans `CONSTATS.md`.
Il devient le constat **N-01** (§3).

## 2. Constats marqués « corrigé » : recontrôle (étape 2)

« Test » = test du dépôt relancé ici. « Écran » = mon propre contrôle à 360 × 800, avec d'autres valeurs que les tests
des lots (`recontrole/constats.mjs`, résultats dans `recontrole/constats-resultats.json`, captures dans `recontrole/captures/`).

| Constat | Test lancé (résultat) | Écran 360 × 800 (mon contrôle) | Verdict |
|---|---|---|---|
| C-01, C-02 couleurs du thème clair | `verif-lot1-e2e` ✓, `verif-lot1-contraste.test` ✓ | axe : 0 contraste insuffisant sur 84 pages en clair (couleur par défaut). Les autres couleurs au choix n'ont été vues que par le test | V |
| C-03 notifications grises | `verif-lot1-e2e` ✓ | axe : 0 en sombre sur 84 pages | V |
| C-04 livres et miles | `verif-lot1-e2e` ✓, `verif-lot1-unites.test` ✓ | pesées 80 puis 82,3 kg → « 181,4 lb », la plus récente (V) ; record 60 kg → « 132,3 lb » ; aucune des 83 pages ne montre une valeur en kg seule | V. Reste N-02 (le formulaire de Mon corps) |
| C-05 durées des séances prêtes | `verif-lot1-durees.test` ✓ (513 séances) | non refait à l'écran | V par le test seulement |
| C-06, C-07 avertissement médical | `verif-lot1-e2e` ✓ | fenêtre Assistant en thème clair, et détail de la 41e séance prête : « Conseils généraux, pas un avis médical… » visible | V |
| C-08, C-16 bouton Assistant partout | `verif-lot4-e2e` ✓ | bouton présent sur **84/84** pages, membre et admin (avant : 19/83) | V. Remarques N-03 et N-04 |
| C-09 renommer un bloc | `verif-lot3-e2e` ✓, `verif-lot3.test` ✓ | 17 boutons « ✎ Nom » dans l'éditeur de la page Progrès (admin) | V |
| C-10, C-23 Records dans Progrès | `verif-lot3-e2e` ✓ | `#/profile/perfs` → `#/progress/records` | V |
| C-11 Mes phases dans Séances | `verif-lot3-e2e` ✓ | les deux anciennes adresses → `#/library/phases` ; plus dans l'accueil du Profil | V |
| C-12 Journal à une adresse | `verif-lot3-e2e` ✓ | history et timeline → `#/progress/journal` | V |
| C-13 tests guidés à un seul endroit | `verif-lot3-e2e` ✓ | « ▶ Faire les tests guidés » dans Mon bilan physique seulement ; Records n'a qu'un lien vers le bilan | V |
| C-14 créer une séance (non changé par les lots) | — | Accueil : 1 gros bouton « Créer une séance » et 5 petits raccourcis dans la même carte (capture `accueil-creer.png`) | V pour ce qui est affiché ; conforme à « les autres deviennent des raccourcis » |
| C-15 questionnaire des sports | `verif-lot3-e2e` ✓ | « Mettre à jour mon profil sportif » dans Mes sports, plus sur l'accueil du Profil. `#/home/setup` existe toujours : c'est le questionnaire du premier lancement (H) | V |
| C-17, C-21 noms de l'administration | `verif-lot3-e2e` ✓ | « 🧠 Essais de l'assistant », « 🔔 Annonces de mise à jour » | V |
| C-18, C-19, C-20 noms | `verif-lot3-e2e` ✓ | « Chercher une séance ou un exercice », « Aide et nouveautés », « Mon profil public », « Séances partagées », « Inviter quelqu'un » | V |
| C-22 importer une activité | `verif-lot3-e2e` ✓ | Records : raccourci « Importer une activité… Dans Paramètres › Données » ; Données : « Applications connectées » | V |
| C-24, C-25 bilan, analyse, capacités dans Progrès | `verif-lot3-e2e` ✓ | redirections vers `#/progress/bilan`, `/analyse`, `/map`, `/understand` | V. Remarque N-05 |
| C-26 icône de l'appli dans l'administration | `verif-lot3-e2e` ✓ | « 🖼️ Icône de l'appli » dans Modifier le site (admin) | V. Reste un texte trompeur : N-05 |
| C-27 CI rouge | `admin-une-page-e2e` ✓ dans la suite complète | runs « Tests » réussis sur `0e329e1`, `a4fcfc9`, `fcd9526` et `df88b71` (V, API GitHub) | V |
| C-28, C-29 couleurs d'état et éditeur Organiser | `verif-lot4-e2e` ✓ | axe 0 sur les 84 pages ; l'éditeur Organiser n'a pas été passé à axe par moi | V par le test, V en partie à l'écran |
| C-30 remise à l'origine pour tous | `verif-lot3-e2e` ✓ | bouton visible pour l'admin, absent pour un membre | V |
| C-31 virgule | `verif-lot4-e2e` ✓ | « 132,3 lb », « 181,4 lb » | V |
| C-32 exemples avec les deux unités | `verif-lot4-e2e` ✓, `verif-lot4-units.test` ✓ | Aide : « +2,5 kg, soit 5,5 lb » ; Mises à jour : « 10 km, soit 6,2 mi », « 100 kg, soit 220,5 lb » | V |
| C-33, C-34, C-35 cibles trop petites | `verif-lot4-e2e` ✓ | axe target-size : 0 sur 84 pages × 2 thèmes (rubriques dépliées) ; la fenêtre « Raconter ma séance » n'a pas été ouverte par moi | V |
| C-36 à C-42 contenu des séances prêtes | `verif-lot2.test` ✓ | non refait à l'écran | V par le test seulement |
| C-44 à C-48 sources | `verif-lot2.test` ✓ | dans le code : PMID 40623829 (`checksession.js`), 41843416, 17414804, 8897392, 19127177 (`sources.js`) ; plus de « galaxus » ; 0 lien en http | V (code lu) |
| C-49 lien DOI | `verif-lot2.test` ✓ | DOI présent dans `sources.js` ; lien non ouvert (doi.org non autorisé ici) | H pour le lien lui-même |
| C-50 test du journal en lb | `help-units-e2e` ✓ (les deux étapes) | — (c'est un test) | V |
| C-51 anglais caché | `verif-lot4-e2e` ✓ | aucune option « English » dans Affichage | V |
| C-52 un seul nom « Assistant » | `verif-lot4-e2e` ✓ | la fenêtre s'appelle « Assistant » | V, mais pas partout : N-03 |
| H-13 saisie d'un record en lb | `verif-lot4-e2e` ✓, `verif-lot4-units.test` ✓ | non refait à l'écran | V par le test seulement |

C-43 et C-53 sont fermés sans changement (décisions Q6 et Q5) : rien à recontrôler. C-39 : « sans changement, expliqué »,
rien à recontrôler.

## 3. Nouveaux constats (trouvés pendant le recontrôle)

| N° | Où | Ce qui ne va pas | Preuve | Gravité | Correction proposée |
|---|---|---|---|---|---|
| N-01 | Fenêtre Assistant (lot 5) | Fonction nouvelle, absente de `CONSTATS.md` : le **chat d'aide sans IA** répond avec la FAQ de l'aide et l'index de la recherche, puis l'IA si on le demande. Ce n'est pas un doublon de code (il réutilise `finder.js` et la FAQ). Mais il y a maintenant **trois façons de trouver une aide** : 🔍 de l'en-tête, « Aide et nouveautés », et l'Assistant | V (code `public/helpchat.js`, `public/views-coach.js:105-109` ; `verif-lot5-e2e` ✓ 10 étapes, `verif-lot5-help.test` ✓) ; le doublon est une H | P2 | Garder ; l'ajouter au tableau des constats et à l'inventaire. Martin décide si trois portes, c'est trop |
| N-02 | Profil › Mon corps et mes préférences | Avec « Livres et miles », le formulaire garde « Poids … **kg** » et « Taille … **cm** » | V : capture `captures/C-04-mon-corps-lb.png` ; `public/body.js:15` | P2 | Saisie en lb et en pieds-pouces (ou en pouces) quand ce réglage est choisi, enregistrement en kg et cm, comme pour la pesée |
| N-03 | Fenêtre Assistant ; Séances | Il reste deux « coach » : la case « Envoyer **au coach** le résumé de mon profil », et le bouton « 💬 Demander **au coach** » | V : capture `captures/C-06-C-52-assistant-clair.png` ; `public/views-coach.js:95`, `public/views-library.js:271` | P2 | Remplacer par « à l'assistant » |
| N-04 | En-tête, toutes les pages | À 360 px, le bouton Assistant ne montre que l'icône 💬 (36 × 36 px). Le mot « Assistant » n'est lu que par un lecteur d'écran (`aria-label`) | V (mesure dans le navigateur) ; la gêne pour quelqu'un qui découvre le site est une H | P2 | Garder l'icône, ou ajouter le mot si la place le permet : à décider par Martin |
| N-05 | Paramètres | Le sous-titre d'« Affichage » promet des « icônes », mais la page Affichage n'en propose plus (déplacées dans l'administration par C-26) | V : `public/views-settings.js:48` ; aucun libellé contenant « icône » dans la page Affichage, rubriques dépliées | P2 | Retirer « icônes » du sous-titre |

Hypothèses (à prouver) :
- **H-14** : quand on tape `#/progress` (ou `#/profile`) directement, la page ouverte est la dernière sous-page vue
  (exemple : « Pourquoi ces conseils »), alors que l'adresse reste `#/progress`. C'était déjà le cas avant les lots :
  `#/profile` montrait « Mes phases » (V, visite sur l'ancien SHA). Ce n'est donc pas une régression ; voulu ou non : à confirmer.
- **H-15** : 15 pages ne sont reliées à aucun lien visible. Mon outil ne suit que les liens et les boutons de
  navigation ; ces pages s'ouvrent par des actions du code (exemples lus : `go('home', 'cal')` à
  `public/views-home.js:154`, `go('library', 'generate')` à `public/views-library.js:601`). La liste est **la même avant
  et après** les lots (V). Je n'ai pas cliqué chacune de ces actions.

## 4. Contrôle du rangement (étape 3)

| Contrôle | Résultat | Preuve |
|---|---|---|
| Chaque page atteignable depuis une grosse entrée (Accueil, Séances, Progrès, Profil, Paramètres) | Les 5 pages déplacées par le lot 3 sont toutes atteintes depuis les onglets, en 2 touches au plus pour un membre. 15 pages restent hors de portée **de mon outil**, la même liste qu'avant (H-15). Côté admin, 14 pages sont à 3 touches, comme avant | V (même méthode sur les deux SHA) |
| Aucun doublon : D-1, D-2, D-3, D-5, D-11, D-13 à D-19 (V3) | Corrigés (voir C-10 à C-22 au §2) | V |
| D-4 (anciennes adresses de l'administration) | Toujours là, comme prévu par la V3 (« garder comme redirections, ne pas les montrer ») : même page sous plusieurs adresses | V |
| D-6 (créer une séance) | 1 bouton principal et 5 raccourcis dans la même carte de l'Accueil | V (capture) |
| D-7 à D-10, D-12, M-3, M-4, M-6 à M-9 | Non repris dans `CONSTATS.md` (preuve H en V3), donc pas corrigés. M-6 est fait quand même par C-11 | V (lecture de `CONSTATS.md`) |
| Doublon nouveau | Aucune nouvelle page sous deux noms. Seul doublon de sens possible : N-01 (trois portes vers l'aide) | V pour les pages ; H pour N-01 |

## 5. Suite navigateur complète et CI

- `npm run test:e2e` (41 fichiers enchaînés, relancé ici sur `df88b71`, Chromium, 360 px dans les tests) : **code de sortie 0**, 356 lignes « ✓ », aucune erreur (V). Le test « glisser un bloc au doigt » (C-27) passe.
- C-50 : l'étape ajoutée « l'écran du journal montre vraiment 220,5 lb, sans kg » passe ; l'ancienne étape est gardée et passe aussi (V).
- CI GitHub « Tests » sur `df88b71` (run 50035944256) : **réussie** (V, API GitHub).

## 6. Non vérifié (et pourquoi)

- **Le vrai site en ligne** : le réseau de cette session refuse l'hôte (403). Pour l'ouvrir, il faudrait que Martin ajoute
  cet hôte au réseau de l'environnement. Je ne l'ai pas demandé pendant la nuit.
- Les autres couleurs au choix et les ambiances en thème clair (C-02) : vues seulement par le test du lot 1, pas par mon passage axe.
- Le contenu des séances (C-05, C-36 à C-42) : vu seulement par les tests du dépôt, pas à l'écran séance par séance.
- Le lien DOI de C-49 : non ouvert.
- Les fenêtres que je n'ai pas ouvertes (Raconter ma séance, éditeur Organiser passé à axe) : couvertes seulement par les tests des lots.
- Les 15 pages ouvertes par des actions (H-15) : non cliquées une à une.

## 7. Reste à faire

1. Martin : décider N-01 (trois portes vers l'aide) et N-04 (le mot « Assistant » visible ou non).
2. Un petit lot de corrections P2 : N-02, N-03 et N-05 (aucun ne bloque le site).
3. Ouvrir le vrai site une fois l'hôte autorisé, et refaire la visite (`recontrole/visite.mjs` sait viser un autre serveur s'il est adapté ; à faire).
4. Ajouter N-01 à N-05, H-14 et H-15 au tableau `CONSTATS.md` (je ne l'ai pas modifié : consigne « écrire RECONTROLE.md »).
