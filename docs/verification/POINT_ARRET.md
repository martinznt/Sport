# Point d'arrêt

```
Date et heure : 2026-12-17, matin (Paris) — session CC-S
Lots 1 à 4 : fusionnés dans main (V). Lot 5 : #47 « ✅ À FUSIONNER », verte, pas encore fusionnée au départ du lot 6.
LOT 6 : branche claude/verif-sport-lot6 (partie de lot 5 ; fusionner main dès que #47 l'est). UNE seule demande de fusion
  (règle de Martin du 17/12). Réponses de Martin du 17/12 (10 h 39, 10 h 41), transmises par le fil « Vérifier le site Sport » :
  - S-5 FAIT : résumé du profil décoché par défaut (client et serveur), choix fait gardé. Tests : verif-lot6.test.mjs, verif-lot6-e2e.
  - S-3 FAIT : disques en livres (45, 35, 25, 10, 5, 2,5 lb ; barre 45/35/15 lb) par une case quand « Livres et miles ».
  - S-2 FAIT : groupes de l'Administration dans l'ordre du Livre de recettes (commit 11eb4fb de livre-de-recettes, V) :
    Séances, exercices et objectifs → Personnes et accès → IA du site → Modifier le site → Données et sauvegardes → Signalements.
  - S-1 EN COURS : docs/verification/SEANCES_SOURCES.md (règle et source par famille de séances, écarts, corrections testées).
  - S-4 À FAIRE : docs/verification/COMPTES_ET_ROBOTS.md ; colonne email_verified (migration additive) ; IA refusée sans
    vérification ; Turnstile branché mais éteint sans secret (clé de test officielle) ; robots.txt ; « À faire par Martin ».
Prochaine action exacte : S-1 (lire l'ACSM 2026 par eutils/PMC, inventaire du catalogue par famille), puis S-4,
  version 8.49.0, news, suite complète, PR « ✅ À FUSIONNER — Lot 6 ».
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
