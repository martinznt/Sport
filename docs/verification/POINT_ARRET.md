# Point d'arrêt

```
Date et heure : 2026-12-17, vers 0 h 30 (Paris) — session CC-S (lots 2 à 5, seule session qui modifie Sport cette nuit)
Lot 2 : FINI. PR https://github.com/martinznt/Sport/pull/44 (à fusionner après #43). Suite navigateur complète : code 0.
  Rapport au fil session_015fMnwPBnjTVCmJEVzRbHvc : ÉCHEC d'envoi (« session introuvable ») ; à réessayer à la fin du lot 3.
Lot 3 : branche claude/verif-sport-lot3 (partie de lot2) ; version 8.46.0
Fait lot 3 : C-09, C-10, C-11, C-13, C-15, C-17 à C-25, C-30 corrigés ; C-12, C-26 déjà en place (vérifiés par test) ; C-14 rien à faire (R) ; C-16 reporté au lot 4
Tests ajoutés : tests/verif-lot3-e2e.mjs (12 étapes, échouait avant), tests/verif-lot3.test.mjs (serveur)
Tests adaptés au nouvel endroit (mêmes contrôles) : simple-discovery-e2e (bilan dans Progrès), verif-lot1-e2e (adresses Progrès),
  catchup.test (Records : ancienne adresse profile/perfs) ; admin-clarity inchangé (le bouton C-30 est dans l'éditeur, pas une ligne admin)
Contrôles lancés : npm run check OK ; node --test tests/*.test.mjs 169/169 OK ; navigateur liés OK (verif-lot3, verif-lot1,
  simple-discovery, experience, finder-targets, admin-clarity, audit-fixes, admin-une-page, navigation-coach, ergonomie,
  maintenance, s8-admin, goal-profile, objectives-phases, help-units, admin-search, sportplan)
Lot 4 EN COURS (branche claude/verif-sport-lot4, partie de lot3) : fait = rôle admin sur tous les appareils (A1, tests/verif-lot4.test.mjs,
  maintenance.test et maintenance-e2e adaptés à la nouvelle règle), écran allumé (chrono : réglage respecté + redemandé au retour, tests/verif-lot4-e2e.mjs).
  Reste lot 4 : C-08/C-16/C-52 (Assistant), C-28, C-29, C-31 à C-35, C-50, C-51, H-13, rmOpen kg ; version 8.47.0.
Prochaine action exacte (lot 3) : FONTCONFIG_FILE=/tmp/claude-0/s/905264759787/scratchpad/fc/fonts.conf npm run test:e2e (suite complète) ;
  si vert : PR « ✅ À FUSIONNER — Lot 3 … » (après #43 puis #44), rapport ; puis lot 4 sur claude/verif-sport-lot4 partie de lot3.
  (Si la session a redémarré : la police DejaVu seule se refait avec un fonts.conf qui ne liste que /usr/share/fonts/truetype/dejavu.)
Lots suivants : lot 4 le reste (C-08, C-16, C-28, C-29, C-31 à C-35, C-50, C-51, C-52, H-13, rôle admin sur tous les appareils, écran allumé ; aussi : rmOpen affiche « kg » sans suivre les unités), lot 5 chat d'aide (option A de CHAT_IA_ETUDE.md).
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

## Questions pour Martin

- (lot 2) Aucune bloquante. À confirmer quand tu peux : les deux séances de figures en niveau « avancé » te vont-elles ?
- (lot 3) Veux-tu l'ordre des groupes de l'Administration comme dans le Livre de recettes ? (laissé comme avant)
