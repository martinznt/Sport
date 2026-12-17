# Point d'arrêt

```
Date et heure : 2026-12-17, nuit (Paris) — session CC-S (lots 2 à 5, seule session qui modifie Sport cette nuit)
Lot 2 : FINI, PR https://github.com/martinznt/Sport/pull/44 (après #43). Lot 3 : FINI, PR https://github.com/martinznt/Sport/pull/45 (après #43 puis #44).
Lot 4 : branche claude/verif-sport-lot4, version 8.47.0. Tout le travail est fait (détail plus bas). Changement du thème par défaut
  (système) : 2 tests navigateur supposaient « sombre par défaut » (tests/e2e.mjs, tests/tint-e2e.mjs) ; ils émulent maintenant un
  téléphone réglé en sombre (colorScheme 'dark') : ils vérifient toujours le noir pur et les teintes, rien d'affaibli.
  Le cas « téléphone en clair → app en clair » est vérifié dans tests/verif-lot4-e2e.mjs.
  Les 40 fichiers navigateur lancés un par un : 38 OK, 2 en échec (ces deux-là), corrigés puis relancés : OK (e2e.mjs 83 étapes, tint 1).
  npm run check OK ; npm test OK. Suite complète npm run test:e2e du lot 4 : en cours au moment de ce point.
Lot 5 : branche claude/verif-sport-lot5 (partie de lot4, lot 4 fusionné dedans), version 8.48.0.
  Fait : chat sur Workers AI de Cloudflare seulement (jamais Gemini pour le chat), 503 clair si l'IA n'est pas activée,
  limites 20 questions / 10 min et 80 / jour avec 429 + Retry-After + délai en minutes/heures ; aide SANS IA d'abord dans le
  téléphone (public/helpchat.js : questions fréquentes de l'aide et fonctions de l'app, source citée, liens qui existent seulement),
  ouverte aussi sans compte et sans internet ; « Demander quand même à l'assistant IA » pour les comptes ; repli sur l'aide en cas
  de panne ou de quota ; les messages de l'aide locale ne sont pas envoyés à l'IA.
  Tests : tests/verif-lot5.test.mjs (serveur, 6), tests/verif-lot5-help.test.mjs (7, dont « passer en livres » ≠ mot de passe),
  tests/verif-lot5-e2e.mjs (10 étapes). Chacun a échoué avant la correction, puis passé.
  tests/gemini-workflows.test.mjs adapté : le chat ne passe plus par Gemini (choix de Martin, option A) ; les essais Gemini
  (budget, réserve, changement de modèle) passent par /api/ai/goal, toujours vérifiés.
  Tests navigateur adaptés à la règle du lot 5 (rien d'affaibli) : navigation-coach-e2e (texte « indisponible pour le moment »
  aligné dans l'app, test inchangé) ; assistant-ui-e2e : les 2 étapes « Gemini coach » vérifient maintenant que le chat passe par
  Cloudflare et jamais par Google, avec les mêmes contrôles (destinataire nommé, profil joint seulement si la case est cochée,
  raisonnement du modèle jamais affiché, choix de A jamais imposé à B). Seul contrôle disparu : « profil décoché par défaut
  pour Gemini » (Gemini n'est plus utilisé pour le chat ; pour Cloudflare la case est cochée par défaut, comme déjà dans main).
  Aide sans IA rendue plus exigeante : une réponse écrite n'est reprise que si elle couvre 2 mots utiles sur 3 ; les mots
  courants (passer, changer, ajouter, donner…) sont ignorés (tests ajoutés, échouaient avant).
Lot 4 : FINI, PR https://github.com/martinznt/Sport/pull/46 (suite complète du lot 4 : code 0).
Lot 5 : FINI, PR https://github.com/martinznt/Sport/pull/47 (suite complète du lot 5, 41 fichiers : code 0 ; check et npm test OK).
Relecture de nuit (docs/verification/RELECTURE_NUIT.md, demande #48) : P1 à corriger avant de fusionner les lots 3 à 5
  (message du fil « Vérifier le site Sport », 17/12 7 h 45 ; #43 et #44 fusionnés dans main à 6 h 41 UTC, V).
  Fait : main fusionnée dans lot 3 ; R3-01 plan de l'assistant (server/assistant.js APP_MAP) au nouveau rangement +
  tests/verif-lot3-appmap.test.mjs (échouait avant, V) ; R3-02 recherche : Records, Mon analyse, Mon bilan, Mes mesures
  affichent « Progrès » ; R3-03 description du rôle technique ; « Mes phases » ajoutée à la recherche ;
  R4-01 lien node_modules retiré du dépôt (git rm --cached) et .gitignore « node_modules » sans barre ;
  R4-03 décision A1 de Martin citée dans CONSTATS.md. Lot 4 et lot 5 ont suivi (fusion de la branche d'avant).
  R4-02 (test instable account-device-e2e) : cause trouvée et corrigée (V) : moveLocal/clearLocal (public/state.js)
  modifiaient localStorage pendant qu'ils le parcouraient ; l'ordre des clés pouvant changer, un réglage de l'invité
  (ici le brouillon du chrono) pouvait être perdu en créant son compte. Test tests/verif-lot4-movelocal.test.mjs
  (échouait avant, V) ; account-device-e2e 3 fois sur 3 après.
  R3-04 (groupe vide « Comprendre mes conseils ») : laissé (lié aux mises en page enregistrées ; rien ne s'affiche) — P2.
Après corrections (17/12 matin) : npm run check OK, npm test OK, npm run test:e2e complet code 0 pour le lot 3, le lot 4
  et le lot 5 (V) ; contrôles GitHub verts sur les 3 branches (V). Demandes #45, #46, #47 mises à jour (commentaire).
TOUT EST FINI. Ordre de fusion restant : #45, #46, #47. Prochaine action : rien.
Rapports au fil session_015fMnwPBnjTVCmJEVzRbHvc : ÉCHEC d'envoi (« session introuvable ») ; tout est dans les PR et ce fichier.
Reprises programmées (heure de Paris) : 16/12 23 h 13 ; 17/12 1 h 13, 1 h 53, 3 h 13, 5 h 13, 6 h 55, 7 h 13, 9 h 13, 11 h 13, 11 h 57, 13 h 13.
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
