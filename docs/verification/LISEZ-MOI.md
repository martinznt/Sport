# Vérification indépendante de Sport : lisez-moi

Ce dossier contient la méthode de vérification indépendante du site Sport (puis du Livre de recettes).
Le plan complet est dans [PLAN.md](PLAN.md). Toute session qui ouvre ce dépôt lit d'abord ce plan, puis `POINT_ARRET.md`.

## Règles en bref (détail : PLAN.md, section 3)
1. Aucun secret dans le code, les tests, les journaux ou les messages.
2. Ne jamais changer l'identifiant D1 ou KV, ne supprimer aucune donnée : migrations additives seulement.
3. Tout reste gratuit : aucun service ni IA payante.
4. Chaque correction a un test qui échoue sans elle. Jamais de test supprimé ou affaibli.
5. Jamais de commit dans `main`. Une branche, une seule demande de fusion « ✅ À FUSIONNER ». Seul Martin fusionne.
6. Textes du site en français simple. Deux unités quand il y a une mesure.
7. Épingler dépôt + branche + SHA complet avant de conclure.
8. Dire ce qui est lu, non lu, non vérifiable. Preuves : V (vérifié), R (rapporté), H (hypothèse).
9. Aucune correction avant que le rangement (V3) soit validé par Martin et que le tableau des constats (V6) existe.

## Où en est la vérification
- V0 installation : faite. V1 inventaire : fait (`INVENTAIRE.md`). V2 exigences : fait, **réponses de Martin attendues** (`EXIGENCES_VERIF.md`). V3 rangement : proposé, **validation de Martin attendue** (`RANGEMENT_AVANT_APRES.md`).
- V4 à V8 : pas commencées. Aucune correction avant V3 validée et V6 écrit.
- Point de départ : dépôt `martinznt/Sport`, branche `main`, SHA `a9f9dd8362536766e438648d3e26067c96e754c8`.
- `outils/` : programmes de lecture seule qui ont produit l'inventaire et le rangement (relançables) ; `outils/donnees/` : ce que la visite de l'application a relevé.

## Fichiers à venir
`CONTENU_METIER.md` (V4),
`AFFICHAGE_ACCESSIBILITE.md` (V5), `CONSTATS.md` (V6), `RECONTROLE.md` (V8), `LECONS_SPORT.md` (fin de Sport).
