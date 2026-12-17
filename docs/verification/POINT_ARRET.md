# Point d'arrêt

```
Date et heure : 2026-12-17, nuit (Paris) — session CC-S (lots 2 à 5, seule session qui modifie Sport cette nuit)
Lot 2 : FINI, PR https://github.com/martinznt/Sport/pull/44 (après #43). Lot 3 : FINI, PR https://github.com/martinznt/Sport/pull/45 (après #43 puis #44).
  Suites navigateur complètes des lots 2 et 3 : code 0. Rapports au fil session_015fMnwPBnjTVCmJEVzRbHvc : ÉCHEC d'envoi deux fois
  (« session introuvable ») ; à réessayer à la fin du lot 4 ; sinon tout est dans les PR et ce fichier.
Lot 4 : branche claude/verif-sport-lot4 (partie de lot3) ; version 8.47.0
Fait lot 4 : rôle admin attaché au compte (A1 : entre pendant la mise à jour sur tous ses appareils, sans mot de passe administrateur ;
  seul autre endroit qui le redemandait : l'écran de mise à jour — corrigé ; l'activation du rôle reste une seule fois par compte) ;
  écran allumé (déjà activé par défaut ; le chrono respecte maintenant le réglage et le redemande au retour sur l'appli) ;
  thème par défaut = celui du système (demande de Martin reçue par le fil « Vérifier le site Sport », 16/12 21 h 50) ;
  C-08, C-16, C-52 (Assistant), C-28, C-29, C-31, C-32, C-33, C-34, C-35, C-50, C-51, H-13 ; « Charges max estimées » en lb.
Tests ajoutés : tests/verif-lot4.test.mjs (serveur), tests/verif-lot4-e2e.mjs (12 étapes), tests/verif-lot4-units.test.mjs ;
  étape ajoutée dans tests/help-units-e2e.mjs (C-50).
Tests adaptés à la décision A1 (l'ancienne règle demandait le mot de passe administrateur) : tests/maintenance.test.mjs (2 contrôles),
  tests/maintenance-e2e.mjs (connexion par le compte, plus une étape « autre appareil »). Le mauvais mot de passe reste refusé.
Contrôles lancés : npm run check OK ; node --test tests/*.test.mjs 171/171 OK ; navigateur liés OK (verif-lot4, maintenance,
  assistant-ui, ergonomie, navigation-coach, verif-lot1, help-units).
Thème par défaut = système : tests/e2e.mjs et tests/tint-e2e.mjs supposaient « sombre par défaut » ; ils émulent maintenant
  un téléphone réglé en sombre (colorScheme 'dark') et vérifient toujours le noir pur et les teintes (rien d'affaibli).
Suite complète npm run test:e2e du lot 4 (40 fichiers) : code 0. npm run check OK ; npm test OK.
Lot 4 : FINI → PR « ✅ À FUSIONNER — Lot 4 » (après #43, #44, #45).
Lot suivant : lot 5 chat d'aide (option A de docs/verification/CHAT_IA_ETUDE.md, sur origin/main).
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

## Questions pour Martin

- (lot 2) Aucune bloquante. À confirmer quand tu peux : les deux séances de figures en niveau « avancé » te vont-elles ?
- (lot 3) Veux-tu l'ordre des groupes de l'Administration comme dans le Livre de recettes ? (laissé comme avant)
- (lot 4) Calcul des disques : veux-tu aussi des disques en livres (45, 35, 25, 10, 5, 2,5 lb) quand « Livres et miles » est choisi ?
