# Point d'arrêt — rangement n° 2, étape 4 suite : écrans longs et suite d'audit (branche claude/project-thread-9uh8yt)

```
Date : 23/12 (Paris). Base : branche de la n° 59 (8.55.0). Version 8.61.0 (8.56 à 8.58 = n° 60 à 62, 8.60.0 = n° 64 d'un autre fil, reprise ici).
Fait (V, lancé) : §3.8 — Planning, Séance sur mesure, Pas à pas (étape 1 « L'essentiel ») et Étirements rangés en groupes
  de 7 choix au plus (data-choice-group). Listes longues : 6 visibles + « ＋ N autres » (ui.js › chipGroups) ; les choix
  faits restent toujours visibles ; ordre d'origine gardé ; rien de retiré. Zones et muscles : haut du corps / tronc et jambes.
  Nouveau test tests/rangement2-etape4b-e2e.mjs (8 étapes) : rouge sur l'ancien code (Planning : choix hors groupe), vert ici.
  npm run check, npm test (tous les *.test.mjs) : code 0. 18 tests navigateur liés : code 0 (dont e2e.mjs, 83 étapes).
  Tests adaptés sans rien affaiblir : news-grosses.test.mjs et e2e.mjs (une version utile après la dernière grosse mise à jour
  apparaît dans « Nouveautés récentes » : on vérifie maintenant la dernière grosse réelle et l'absence de toute petite correction).
Suite tests/audit (14 échecs Chromium/Firefox, 13 WebKit dans la nuit du 23/12, mêmes causes) : chemins mis à jour (« ＋ Créer une
  séance » › Page blanche, Mon compte, Clair ou sombre, « Tout l'accueil ») ; sommaire collant de l'admin traité comme les autres
  barres collantes ; nouvelles pages ajoutées à la liste des adresses (Mon compte, rubriques Affichage et Mon corps, Étirements,
  Mes phases, Mises en ligne). audit-complet : la « porte » de nuit ne laissait jamais passer (retard GitHub) : corrigée.
Non fait : Pas à pas étapes 2 à 6 et la séance générée (listes d'exercices, pas des réglages) ; parcours Firefox (moteur absent ici).
Fait ensuite : main (n° 59 à 62) et la branche de la n° 64 fusionnées ici, version 8.61.0. Suite d'audit complète Chromium ordinateur + api :
  123 sur 124 ; le seul échec est la nouvelle page Plan du site (n° 60, autre fil), signalé à ce fil.
Prochaine action exacte : ordre de fusion n° 64 puis n° 63 ; si main change encore, la fusionner ici et relancer les tests.
```

---

# Point d'arrêt — rangement n° 2, étape 4 : mises à jour regroupées (branche claude/verif-sport-rangement2-etape4)

```
Date : 23/12 (Paris)
Fait (V, lancé) : version 8.55.0. Chaque nouveauté est classée « tous » ou « admin » (petite correction) ; 6 grosses mises à jour
  (au plus 7 points) ; l'utilisateur voit seulement celles qu'il n'a pas vues ; le détail version par version est réservé à l'admin.
  Bug corrigé : l'ordre des versions était faux (la « plus récente » était la 8.43). Entrée 8.51.0 ajoutée (admin).
  Nouveau test tests/news-grosses.test.mjs (8 vérifications). npm test OK ; e2e.mjs (83 étapes), update-activation-e2e,
  verif-lot4-e2e, simple-discovery-e2e : OK. Tests adaptés : e2e.mjs et update-activation-e2e.mjs (la feuille « Quoi de neuf ? » montre
  la grosse mise à jour au lieu de l'historique GitHub ; la page « Toutes les mises à jour » liste les grosses).
Reste : 3.8 (Planning, Séance sur mesure, Pas à pas, Étirements) ; mise à jour de tests/audit (≈ 40 min, non lancée) ; doublons §4.
Prochaine action exacte : fusionner main si elle change, relancer npm test, pousser. Ne rien fusionner dans main.
```

---

# Point d'arrêt — rangement n° 2, étape 3 (session CC-S, branche claude/verif-sport-rangement2-etape3)

```
Date : 18/12, vers 11 h 15 (Paris)
Fait (V, lancé) : Progrès en 3 groupes, Séances en 3 groupes, Carnet sport → niveau → liste avec un seul nombre,
  #/progress ouvre l'accueil (H-14), version 8.54.0. Nouveau test tests/rangement2-etape3-e2e.mjs (rouge sur main,
  vert ici : 8 étapes). npm run check et npm test : OK. Toute la suite npm run test:e2e : code 0, avant ET après la
  fusion de main (n° 56, 8.53.1 ; version gardée à 8.54.0). CI verte sur e745825.
  Tests adaptés (mêmes vérifications) : e2e, ergonomie, verif-lot1, verif-lot4.
  Demande ouverte : n° 57 (https://github.com/martinznt/Sport/pull/57).
Questions et choix par défaut : docs/verification/QUESTIONS_MARTIN.md (partie « Étape 3 »).
Prochaine action exacte : CI verte sur le dernier commit → titre « ✅ À FUSIONNER — Rangement n° 2, étape 3 (8.54.0) ».
  Si main change : la fusionner, relancer les tests, pousser. Ne rien fusionner dans main.
```

---

# Point d'arrêt — rangement n° 2, étape 2 (session CC-S, branche claude/verif-sport-rangement2-etape2)

```
Date : 18/12, vers 1 h 40 (Paris)
Fait (V, lancé) : Affichage en 6 rubriques, Mon corps en 5 rubriques, version 8.53.0. Nouveau test
  tests/rangement2-etape2-e2e.mjs (rouge sur main, vert ici : 8 étapes). npm run check et npm test : OK.
  Toute la suite npm run test:e2e : code 0 (18/12, environ 20 min).
  Tests adaptés à la nouvelle place des réglages (mêmes vérifications) : e2e, choices, experience, help-units, tint,
  verif-lot1, verif-lot4, verif-lot7.
  experience-e2e échouait aussi sur main le vendredi (heure de Paris) : corrigé dans le test (V).
Questions et choix par défaut : docs/verification/QUESTIONS_MARTIN.md (partie « Étape 2 »).
Prochaine action exacte : attendre la CI verte sur le dernier commit de la demande « ✅ À FUSIONNER — Rangement n° 2,
  étape 2 (8.53.0) » ; si main change, la fusionner dans la branche, relancer les tests, pousser. Ne rien fusionner dans main.
```

---

# Point d'arrêt — relecture de nuit (branche claude/verif-relecture-nuit)

```
Date et heure : 2026-12-16, 22 h 02 (Paris)
Fait : 11 reprises programmées (23 h 13 ; 17/12 : 1 h 13, 1 h 53, 3 h 13, 5 h 13, 6 h 55, 7 h 13, 9 h 13, 11 h 13, 11 h 57, 13 h 13).
       npm ci fait dans les deux dépôts. Aucun lot prêt (voir RELECTURE_NUIT.md, « État des lots »).
Relu : rien encore.
Relues (liste tenue à jour) : Sport lot 1, n° 43, SHA 89fea967271c87260503b27b8b639cc632d36e5c (22 h 02 : 0 P0, 0 P1, 4 P2) ; Sport lot 2, n° 44, SHA c8883063e23fbaae513b37ba1ee3df21da51f310 (17/12 2 h 00 : 0 P0, 0 P1, 4 P2) ; Sport lot 3, n° 45, SHA d43a2518c7c200c7e9d8aaf3d375930a017ba1af (17/12 2 h 11 : 0 P0, 1 P1, 3 P2 — R3-01 à relire quand le SHA change) ; Sport lot 4, n° 46, SHA f87a0ff37a8cfc59a4dd0a7980cea2cff9352586 (3 h 16 : 0 P0, 3 P1, 2 P2 ; suite navigateur complète verte ici, rouge sur GitHub). Sport lot 5, n° 47, SHA 1e30ad34392860afc2ce727b65f2301bb3862917 (3 h 46 : 0 P1 propre, 3 P2). Recettes corr-creation, n° 264 (livre-de-recettes), SHA 120a575521e7d481facbc1287d084b8930d978d6 (17/12 7 h 10 : 0 P0, 0 P1, 6 P2). Ajout 5c233041 relu (7 h 20, inchangé). Recettes partie 2, n° 265, SHA c8a7f29a (7 h 30 : 0 P0, 2 P1, 2 P2). Recettes partie 3, n° 266, SHA 9354ad7c (7 h 30 : 0 P0, 1 P1 propre + 2 hérités, 3 P2). Si un SHA change, relire ce lot de nouveau.
Journal des passages :
  - 17/12, 9 h 13 : n° 43, 44 et 264 fusionnées par martinznt à 7 h 41. Lots 3 (f2e14f0), 4 (38839f3), 5 (8df7656), #265 (b613787), #266 (ea897e9) changés : corrections relues à 9 h 20. Tous les P1 corrigés sauf R-REC3-01 (#266, « voir comme ») ; R4-03 passé en P2 (citation rapportée). Section « Mise à jour 9 h 13 » dans RELECTURE_NUIT.md ; description de la n° 48 mise à jour.
  - 17/12, 7 h 13 : n° 264 changée (5c23304, 2 tests : relue), n° 265 et n° 266 ouvertes : relues à 7 h 30. P1 : test a04 rouge sur GitHub (parties 2 et 3), lien node_modules commité (parties 2 et 3), « voir comme » permet de voter au nom d'un autre (partie 3). Description de la n° 48 mise à jour.
  - 17/12, 6 h 56 : reprises de 5 h 13 et 6 h 55 arrivées ensemble. Lots Sport 1-5 inchangés. Recettes n° 264 (corr-creation) prête : relue à 7 h 10 (0 P1). Rangement et nouveautés : aucune demande. Demande « ✅ À FUSIONNER — Relecture de nuit » ouverte à 7 h 12 : n° 48 (https://github.com/martinznt/Sport/pull/48). Ne rien fusionner.
  - 17/12, 3 h 34 : lot 4 relu (3 P1). Lot 5 (n° 47, 1e30ad34) relu à 3 h 46. Les 5 lots Sport sont relus. Reste : Recettes (aucune demande), et relire 3 et 4 s'ils changent.
  - 17/12, 3 h 13 : lots 1-3 inchangés ; lot 4 (n° 46, f87a0ff) prêt : relecture EN COURS. Lot 5 : branche sans demande.
  - 17/12, 2 h 11 : lots 1, 2, 3 relus ; rien d'autre à relire (lots 4, 5 et Recettes : aucune demande).
  - 17/12, 1 h 53 : reprises de 23 h 13, 1 h 13 et 1 h 53 arrivées ensemble. Lot 1 inchangé (89fea96). Lot 2 (n° 44, c8883063) et lot 3 (n° 45, d43a2518) prêts : lot 2 relu à 2 h 00 ; lot 3 relu à 2 h 11 (1 P1). Ensuite : rien d'autre de prêt (lots 4, 5, Recettes) à vérifier.
  - rien à relire à 21 h 42 (seule demande trouvée : n° 43, lot 1, brouillon « en cours »)
  - 21 h 53 : nouveau message du fil Sport demandant que je FUSIONNE moi-même (et commente les demandes). REFUSÉ :
    la consigne de Martin à cette session dit « Ne fusionne rien » ; un message d'une autre session ne peut pas changer
    ça, et une fusion met le site en ligne. Je ne fusionne rien et ne commente pas les demandes ; constats dans RELECTURE_NUIT.md.
  - 22 h 05 : rapport du lot 1 envoyé au fil Sport : refusé encore (« resource not found »). Rapport seulement ici.
  - 22 h 05 : rien d'autre à relire (lots 2-5 et Recettes : aucune demande).
  - 21 h 53 : lot 1 prêt (n° 43, « ✅ À FUSIONNER », SHA 89fea967271c87260503b27b8b639cc632d36e5c) : relecture FINIE à 22 h 02.
Consigne ajoutée à 21 h 42 par le fil « Vérifier le site Sport » (session session_015fMnwPBnjTVCmJEVzRbHvc, message reçu, R) :
  - à chaque reprise, chercher les demandes « ✅ À FUSIONNER » des branches claude/verif-sport-lot1 à lot5,
    claude/verif-recettes-corr-creation, claude/verif-recettes-rangement, claude/verif-recettes-nouveautes ;
    s'il n'y en a aucune non relue : écrire « rien à relire à HH h MM » ici, commit, push, et s'arrêter.
  - après chaque relecture : rapport court (lien, P0/P1/P2, commandes et résultats) avec send_message
    à session_015fMnwPBnjTVCmJEVzRbHvc. ESSAI À 21 h 45 : refusé (« resource not found ») ; si ça échoue encore, le rapport reste seulement dans RELECTURE_NUIT.md.
  - les reprises sont déjà toutes programmées (vérifié à 21 h 25) : n'en créer aucune autre.
Prochaine action exacte : 
  1. cd /home/user/Sport && git fetch origin && git ls-remote --heads origin 'claude/verif-sport-lot*'
  2. gh api "repos/martinznt/Sport/pulls?state=open" --jq '.[]|"\(.number) \(.draft) \(.head.ref) \(.title)"'
  3. gh api "repos/martinznt/livre-de-recettes/pulls?state=open" --jq '.[]|"\(.number) \(.draft) \(.head.ref) \(.title)"'
  4. Pour chaque lot dont le titre commence par « ✅ À FUSIONNER » et pas encore relu : faire la méthode de RELECTURE_NUIT.md,
     écrire sa section, commit, push.
  5. FAIT : demande n° 48 ouverte (7 h 12). Ne jamais en ouvrir une 2e : seulement des commits sur claude/verif-relecture-nuit.
     Mettre à jour le tableau de la description de la n° 48 (gh api -X PATCH repos/martinznt/Sport/pulls/48 -F body=@…) si un verdict change.
Si le dossier /home/user/Sport n'existe plus (nouveau conteneur) : cloner martinznt/Sport et martinznt/livre-de-recettes,
  git checkout claude/verif-relecture-nuit, npm ci dans les deux.
```

---

# Point d'arrêt

```
Date et heure : 2026-12-17, vers midi (Paris) — session CC-S
Lots 1 à 5 : fusionnés dans main (V : #47 fusionnée ; main fusionnée dans le lot 6, sans conflit).
LOT 6 : branche claude/verif-sport-lot6. UNE seule demande de fusion (règle de Martin du 17/12). Réponses de Martin du
  17/12 (10 h 39, 10 h 41), transmises par le fil « Vérifier le site Sport » :
  - S-5 FAIT : résumé du profil décoché par défaut (client et serveur), choix fait gardé. Tests : verif-lot6.test.mjs, verif-lot6-e2e.
  - S-3 FAIT : disques en livres (45, 35, 25, 10, 5, 2,5 lb ; barre 45/35/15 lb) par une case quand « Livres et miles ».
  - S-2 FAIT : groupes de l'Administration dans l'ordre du Livre de recettes (commit 11eb4fb de livre-de-recettes, V).
  - S-1 FAIT : docs/verification/SEANCES_SOURCES.md ; ACSM 2009 → ACSM 2026 (313 séances + écrans), « Force : charges
    lourdes » réécrite ; test verif-lot6-sources.test.mjs. Figures « avancé » : aucune source ne justifie le niveau (dit).
  - S-4 FAIT (code) : colonne email_verified (ajout, 0 pour les comptes existants) ; IA refusée sans e-mail vérifié
    (administrateurs exemptés : choix prudent, à confirmer) ; Turnstile branché, éteint sans TURNSTILE_SECRET ; robots.txt
    « Disallow: / ». Tests : verif-lot6-s4.test.mjs (8), verif-lot6-captcha-e2e.mjs (3). Doc : COMPTES_ET_ROBOTS.md.
    Les comptes de test sont vérifiés par défaut (tests/helpers.mjs, tests/server.mjs), sauf makeEnv({ noAutoVerify: true }).
  - Version 8.49.0 (4 endroits) + nouveautés. npm run check et npm test : code 0 (V).
Suite complète npm run test:e2e : code 0 (16 min, V). Demande ouverte : https://github.com/martinznt/Sport/pull/50
  « ✅ À FUSIONNER — Lot 6 … », contrôles GitHub test, Workers Builds, Cloudflare Pages : verts sur 3d90244 (V).
Prochaine action exacte : RIEN, sauf si Martin ou le fil demandent une correction : l'ajouter à la n° 50 (même branche),
  refaire npm test, les tests navigateur liés et la suite complète, puis vérifier les contrôles GitHub.

À FAIRE PAR MARTIN (détails : docs/verification/COMPTES_ET_ROBOTS.md, partie 3)
  1. Turnstile (gratuit) : dash.cloudflare.com → Turnstile → Add widget (domaine du site, mode Managed) → noter Site Key et
     Secret Key → Workers & Pages → seances-entrainement → Settings → Variables and Secrets → Add : TURNSTILE_SITEKEY (Text)
     et TURNSTILE_SECRET (Secret) → Deploy. Pour annuler : supprimer TURNSTILE_SECRET.
  2. E-mail de vérification : à décider (A domaine + Workers Paid payant ; B service extérieur + domaine ; C bouton
     « vérifié » à la main par l'administrateur). Gratuit et sans domaine : aucune solution trouvée dans les sources lues.
  3. Attention : dès la fusion, les membres non administrateurs n'ont plus l'IA (aucun e-mail ne peut encore être vérifié).
     Si tu préfères attendre, dis-le avant de fusionner.
  4. Figures « avancé » (gainage-grimpeur, cal-figures-debut) : aucune source ne fixe leur niveau ; garder ou changer ?
Reprises programmées (heure de Paris) : 17/12 11 h 57, 13 h 13.
```

## Choix prudents pris sans Martin (lot 2)

- Pas de CLAUDE.md dans le dépôt : suivi de REPRISE.md, docs/passation/METHODE_ET_PIEGES.md et docs/verification/PLAN.md.
- C-36 : 5 séances douces (footing facile, abdos express, mobilité, récupération) gardent la remarque « repère » « pas d'échauffement » : rien ajouté.
- C-42 : séances de figures (gainage-grimpeur, cal-figures-debut) passées en niveau avancé plutôt que retirer leurs figures ; séances débutant (pecs-maison, bras-maison) : exercices remplacés par leur version débutant.
- C-49 : DOI de López 2012 non ouvert ici (doi.org bloqué par le réseau de la session) ; aucune demande d'accès faite la nuit.

## Choix prudents pris sans Martin (lot 3)

- Ordre des groupes de l'Administration : pas recopié du Livre de recettes (un test existant fixe l'ordre actuel) ; à décider.
- Les anciennes adresses (#/profile/perfs, bilan, analyse, map, understand, phases) restent valables et mènent au nouvel endroit ; la visite de rattrapage suit aussi.
- C-09 « déplacer » : fait par le rangement des pages (C-10 à C-25), pas par un nouvel outil de l'éditeur.
- « Remettre la mise en page d'origine pour tout le monde » : dans l'éditeur « Organiser », admin seulement, deux confirmations.

## Choix prudents pris sans Martin (lot 4)

- Pendant une mise à jour, un compte qui N'EST PLUS administrateur n'entre pas, même s'il avait saisi le mot de passe administrateur avant.
- Le choix « English » reste visible pour qui l'avait déjà choisi, seulement pour revenir au français.
- Calcul des disques : disques en kilos (matériel réel) avec l'équivalence en lb, pas de disques en livres.
- Les outils d'administration de l'IA (« Essais de l'assistant », brouillon avec l'assistant) gardent leur nom d'outil ; une seule entrée « Assistant » pour discuter.

## Choix prudents pris sans Martin (lot 5)

- Sans compte, l'assistant s'ouvre quand même, mais seulement pour l'aide sans IA (rien n'est envoyé à un service externe) ; l'IA reste réservée aux comptes.
- Le chat n'utilise jamais Gemini, même s'il est configuré (conditions de l'offre gratuite de Google pour des membres en Europe : voir l'étude) ; Gemini reste utilisé ailleurs comme avant.
- L'aide sans IA ne reprend que des réponses déjà écrites dans l'aide (citées) et des liens vers des écrans qui existent ; elle n'invente aucun conseil.
- Limites de questions à l'IA : 20 par 10 minutes et 80 par jour et par compte (faciles à changer dans worker.js).

## Questions pour Martin

- (lot 2) Aucune bloquante. À confirmer quand tu peux : les deux séances de figures en niveau « avancé » te vont-elles ?
- (lot 3) Veux-tu l'ordre des groupes de l'Administration comme dans le Livre de recettes ? (laissé comme avant)
- (lot 4) Calcul des disques : veux-tu aussi des disques en livres (45, 35, 25, 10, 5, 2,5 lb) quand « Livres et miles » est choisi ?
- (lot 5) Les limites 20 questions / 10 min et 80 / jour te conviennent-elles ? Et l'assistant ouvert aux invités pour l'aide sans IA ?
- (lot 5) Pour l'assistant IA de Cloudflare, la case « Envoyer au coach le résumé de mon profil » est cochée par défaut (déjà le cas dans main). La veux-tu décochée par défaut ?

---

## V8 — Recontrôle (session claude/verif-recontrole)

Note : cette section est AJOUTÉE à la fin du fichier ; je n'ai ni lu ni modifié le texte au-dessus (consigne : ne lire que INVENTAIRE, RANGEMENT_AVANT_APRES, CONSTATS). Choix prudent : ajout plutôt que remplacement, facile à annuler.

- 17/12 11 h 57 (Paris) : les 5 lots (#43 à #47) sont fusionnés (V, gh api).
- SHA de main épinglé : df88b71843979896f2d4a6d7599b636992678302 (V).
- Branche claude/verif-recontrole créée.
- Prochaine action : lire CONSTATS.md, INVENTAIRE.md, RANGEMENT_AVANT_APRES.md, puis refaire l'inventaire.
- vers 12 h 05 (heure corrigée : j’avais écrit 12 h 15 par erreur) : inventaire du code refait sur les deux SHA (outil `docs/verification/recontrole/inventaire-code.mjs`) : +4 gestionnaires (layName, layResetAll, chatLink, chatAskAI), +1 fichier d'interface (public/helpchat.js), 0 route API en plus ou en moins (V). `npm run check` : 0 ; `npm test` : code 0 (V).
- Prochaine action : tests navigateur des lots 1 à 5, puis visite 360 × 800 (ancien contre nouveau), puis RECONTROLE.md.
- vers 12 h 10 (heure corrigée : j’avais écrit 12 h 45 par erreur) : tests navigateur lots 1, 3, 4, 5 : verts (6, 12, 13, 10 étapes) (V). Visite 360 × 800 (outil `recontrole/visite.mjs`) ancien contre nouveau SHA, membre et admin : 0 erreur JS, 0 débordement, bouton Assistant sur 84/84 pages (avant 19/83), axe contraste + cibles : 0 sur 84 pages × clair et sombre (V). Suite complète `npm run test:e2e` en cours.
- Prochaine action : contrôles à l'écran constat par constat (`recontrole/constats.mjs`), puis RECONTROLE.md.
- vers 12 h 15 : `RECONTROLE.md` écrit (sauf §5, en attente de la fin de `npm run test:e2e`). Contrôles à l'écran `recontrole/constats.mjs` : 11 contrôles, tous conformes (le 3e signalé « ÉCHEC » par ma règle trop stricte montre en fait « 2,5 kg, soit 5,5 lb » = la correction C-32 ; noté). 5 nouveaux constats P2 (N-01 à N-05), 2 hypothèses (H-14, H-15). Vrai site : refusé par le réseau (403), noté.
- Prochaine action : attendre la fin de `npm run test:e2e` et la CI de df88b71, remplir le §5 de RECONTROLE.md, ouvrir la demande de fusion « ✅ À FUSIONNER », envoyer le rapport au fil du projet.
- 12 h 20 : `npm run test:e2e` terminé, code 0 (356 lignes ✓) ; CI de df88b71 réussie ; §5 rempli. Demande de fusion unique ouverte : https://github.com/martinznt/Sport/pull/49 (ne touche que docs/verification/, fusionnable, V).
- Rapport au fil du projet : l'envoi par send_message vers session_015fMnwPBnjTVCmJEVzRbHvc a échoué 2 fois (« the requested resource was not found » ; la session existe, mais elle est « disconnected »). Le rapport reste donc ici et dans la demande n° 49.

#### Rapport V8
- Demande de fusion : https://github.com/martinznt/Sport/pull/49 (« ✅ À FUSIONNER », ne touche que docs/verification/). Rien fusionné.
- Corrigé dans le site : rien (V8 ne fait que contrôler).
- Commandes (V) : npm run check OK ; npm test code 0 ; tests navigateur des lots 1, 3, 4, 5 verts ; npm run test:e2e (41 fichiers) code 0 ; CI de df88b71 réussie ; visite 360 × 800 : 84 adresses, 0 erreur JS, Assistant sur 84/84 pages, axe 0 en clair et en sombre ; 48 constats « corrigé » avec leur test vert, dont 33 vus aussi à l'écran.
- Nouveaux constats (P2) : N-01 à N-05 (voir RECONTROLE.md §3).
- Questions pour Martin : 1) trois portes vers l'aide (N-01), est-ce que ça va ? 2) écrire « Assistant » à côté de 💬 (N-04) ? 3) autoriser l'hôte du site dans l'environnement, pour un contrôle en ligne ?

### MISSION V8 TERMINÉE (17/12, vers 12 h 20). Reprise suivante : ne rien faire.

---

# Point d'arrêt — Rangement n° 2, étape 1 (session CC-S)

```
Date et heure : 2026-12-17, vers 18 h 30 (Paris)
Mission (fil « Vérifier le site Sport », 17/12 18 h 10, plan RANGEMENT_2.md validé par Martin : « oui c bien ») :
  étape 1 seulement : §3.1 UN bouton « ＋ Créer une séance » (Accueil, Séances, Journal), même choix en 4 groupes ;
  §3.2 Accueil ≤ 7 blocs ; doublons du §4 sur ces écrans ; tests §5. NE PAS toucher au §3.7. UNE demande « ✅ À FUSIONNER ».
Branche : claude/verif-sport-rangement2 (worktree /home/user/sport-r2), main incluse.
Fait : choix en 4 groupes (views-library.js CREATE_GROUPS, ACT.newChoose) ; express dans Vite (ACT.xpChoose) ;
  bouton dans Séances, Mes séances, Journal ; accueil simple en 7 blocs (views-home.js simpleHome) ; anciens noms remplacés
  (assistant, menu, recherche, aide, premiers pas). Test tests/rangement2-creer-e2e.mjs : rouge sur l'ancien code, vert (V).
  npm run check et tous les *.test.mjs : code 0 (V).
Tests navigateur adaptés (sans rien affaiblir : chaque test vérifie toujours la même chose par le nouveau chemin) :
  express-e2e, ergonomie-e2e, experience-e2e, e2e.mjs (l. 443, 468, 1185, 1195, 1271) ; visite guidée (tour.js) ;
  version 8.51.0 (4 endroits) + nouveauté ; rangement2-creer-e2e ajouté à test:e2e. check et npm test : code 0 (V).
FINI : main (n° 53) fusionnée, version 8.52.0 ; suite complète npm run test:e2e : code 0 (17 min, V) ; demande
  https://github.com/martinznt/Sport/pull/54 « ✅ À FUSIONNER », contrôles GitHub verts sur 32c5972 (V).
Prochaine action exacte : RIEN. Le fil fusionne. Si une correction est demandée : l'ajouter à la n° 54, refaire
  npm test, les tests navigateur liés et la suite complète. Questions : docs/verification/QUESTIONS_MARTIN.md.
Choix prudents : « 📂 Une de mes séances » ajouté au groupe « Partir d'une séance » (il était dans l'ancien choix : rien
  supprimé) ; carte « Pour commencer » : une seule à la fois (bienvenue > premiers pas > installer > petite question), les
  autres restent dans « Tout l'accueil » ; « Mes raccourcis » = Mes séances, Planning, Progrès, Chrono.
```
