# Journal de la vérification

Une ligne par étape finie, la plus récente en bas.

2026-12-16 — V0 Sport : méthode installée dans `docs/verification/` (LISEZ-MOI, JOURNAL, POINT_ARRET, PLAN) et section « Vérification indépendante » dans `REPRISE.md` (SHA de départ a9f9dd8362536766e438648d3e26067c96e754c8, branche `main`). Aucun fichier du site touché. Livrable : demande de fusion « ✅ À FUSIONNER ».
2026-12-16 — V1 Sport : 2 789 éléments listés (88 écrans, 59 fenêtres, 1 224 boutons, 142 routes de l'API…) ; 507 fichiers : 4 lus en entier, 13 en partie, 155 analysés par script, 335 non lus (SHA a9f9dd8362536766e438648d3e26067c96e754c8). Application visitée à 360 × 800 (compte normal et administrateur). Aucune correction. Livrable : docs/verification/INVENTAIRE.md
2026-12-16 — V2 Sport : 61 exigences avec critère vérifiable, 5 contradictions ; 13 questions à Martin dans un seul message. Réponses de Martin : pas encore. Livrable : docs/verification/EXIGENCES_VERIF.md
2026-12-16 — V3 Sport : rangement proposé (5 grosses entrées, 19 doublons, 12 fonctions mal placées), une ligne par élément (2 789 = 2 789). EN ATTENTE de la validation de Martin ; aucun code. Livrable : docs/verification/RANGEMENT_AVANT_APRES.md
2026-12-16 — Réponses de Martin aux 13 questions de V2 intégrées (EX-080 à EX-086) ; V3 lu comme validé avec ses changements (à confirmer).
2026-12-16 — V4 Sport : 513 séances contrôlées par script avec les fonctions du site ; 29 sources comparées à PubMed ; avertissements et unités vérifiés au rendu ; secrets, paiement, identifiants D1/KV : conformes. Livrable : docs/verification/CONTENU_METIER.md
2026-12-16 — V5 Sport : 79 pages × 2 comptes × 2 thèmes, 432 ouvertures de fenêtres, lecteur, 32 réglages d'affichage, axe-core WCAG 2.2 AA à 360 × 800 ; 0 débordement ; contraste insuffisant en thème clair. Piège corrigé : thème sombre par défaut. Livrables : AFFICHAGE_ACCESSIBILITE.md, AFFICHAGE_PAR_ELEMENT.md (2 789 lignes), captures/
2026-12-16 — V6 Sport : 53 constats (0 P0, 27 P1, 26 P2) + 12 hypothèses à part + 9 questions à Martin. CI de main rouge depuis le 15/12 (test du glisser au doigt) : C-27. Livrable : docs/verification/CONSTATS.md

2026-12-16 — V7 lot 1 commencé (branche claude/verif-sport-lot1). C-27 : cause trouvée (police du serveur GitHub), test réécrit plus strict.
2026-12-16 — V7 lot 1 corrigé (8.44.0) : C-01 à C-07, C-27, Q7 ; un défaut en plus trouvé (« dernière pesée » = la plus ancienne).
2026-12-16 — V7 lot 2 (8.45.0, branche claude/verif-sport-lot2) : C-36 à C-49 (C-39 expliqué, C-43 fermé) ; test tests/verif-lot2.test.mjs (10 échecs avant, 10 réussites après) ; effet de bord sur l'assistant corrigé (server/ai-evidence.js).
2026-12-17 — V7 lot 2 : PR #44 ouverte (suite navigateur complète verte).
2026-12-17 — V7 lot 3 (8.46.0, branche claude/verif-sport-lot3) : rangement C-09 à C-26 et C-30 ; tests tests/verif-lot3-e2e.mjs et tests/verif-lot3.test.mjs ; anciennes adresses redirigées.
2026-12-17 — V7 lot 3 : PR #45 ouverte (suite navigateur complète verte).
2026-12-17 — V7 lot 4 (8.47.0, branche claude/verif-sport-lot4) : rôle admin sur tous les appareils (A1), écran allumé, Assistant dans l'en-tête, contrastes, unités, zones à toucher, English caché ; tests verif-lot4.
