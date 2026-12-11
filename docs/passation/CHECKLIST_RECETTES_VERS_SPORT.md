# Checklist : ce qui a été fait pour Livre de recettes → son équivalent Sport

Légende : ✅ présent et testé (cite le test) · 🟡 présent, à vérifier · ⬜ à faire. Mise à jour au fil des tâches S1 à S12 (`REPRISE.md`).

| # | Recettes | Équivalent Sport | État | Preuve / tâche |
|---|---|---|---|---|
| 1 | Créer en collant un texte, sans IA | Séance par texte « 4×8 tractions, repos 2 min » | 🟡 existe (« ✍️ Écrire des exercices ») | S3 |
| 2 | Modèles et « Ma version » | Séances types relançables, « Refaire ma dernière séance » | ✅ (ma version : ⬜) | `tests/express-e2e.mjs` |
| 3 | « Vérifier ma recette » | « Vérifier ma séance » (sans réparation en un toucher) | ✅ | `tests/checksession.test.mjs`, `tests/creator-step1-e2e.mjs` |
| 4 | Quantités adaptées | Charge/volume adaptés | 🟡 (adapt.js) | S4 |
| 5 | Mode cuisine en pages, minuteurs, reprise | Mode séance : chrono, prochain exercice, reprise | 🟡 (player.js, 8.35) | S5 |
| 6 | Cases à cocher par étape | Séries cochées | ⬜ | S5 |
| 7 | « Je l'ai faite » + photos | Questionnaire de fin 30 s | 🟡 | S5 |
| 8 | Menu de la semaine, planning | Semaine, récurrences, phases | 🟡 | S5 |
| 9 | Deux unités partout | kg/lb, km/miles, min/km ↔ km/h | ⬜ | S11 |
| 10 | Remplacer un ingrédient (source) | Remplacer un exercice (source) | 🟡 | S4 |
| 11 | Allergies = rappel | Douleurs/blessures = rappel | 🟡 | S4 |
| 12 | Matériel du profil par recette | Matériel par séance | 🟡 | S2 |
| 13 | Sources croisées, sinon « pratique de terrain » | idem + avertissement médical | 🟡 (vérification de séance et carte repas : sources + avertissement ; reste du site : S7) | S7 |
| 14 | Administration sans IA, rôles, blocages, défauts | idem | 🟡 (Administration V2) | S8 |
| 15 | Modifier le site | « organiser » (déjà là) | 🟡 | S8 |
| 16 | Clair/sombre puis style, teintes | idem | ⬜ | S9 |
| 17 | Retour à l'endroit exact | idem | 🟡 | S9 |
| 18 | « ? » Nouveautés et aide, bulles, Niveau d'aide | idem | 🟡 | S9 |
| 19 | Bascule d'IA + Tester les IA | idem | ⬜ | S6 |
| 20 | Sauvegarde zip, « Ce que le site sait de moi », 487 séances | idem | 🟡 (backup) | S10 |
| 21 | Hors ligne, mises à jour auto | idem | 🟡 | S12 |
| 22 | Communauté / livre commun | v2 (plus tard) | ⏸ reporté | — |

| 23 | Organisation : 4 onglets, ⚙ en haut à droite, « ? » en haut à gauche | idem | ✅ | `tests/e2e.mjs`, `tests/experience-e2e.mjs` |
| 24 | Administration rangée en groupes | 5 groupes visibles | ✅ | `tests/admin-clarity-e2e.mjs` |
