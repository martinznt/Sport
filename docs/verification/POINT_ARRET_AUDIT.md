# Point d'arrêt — mission AUDIT-UTILISATEUR (demandée par Martin le 17/12/2026)

Repères : **V** = vérifié (lancé ou lu), **R** = rapporté, **H** = hypothèse. Branche de travail : `claude/audit-utilisateur`.
Reprises programmées (heure de Paris) : 17/12 19 h 13, 21 h 13, 23 h 13 ; 18/12 1 h 13, 3 h 13, 5 h 13, 7 h 13, 9 h 13, 11 h 13, 13 h 13, 21 h 53.
(Les créneaux de 16 h 52 et 17 h 13 du 17/12 étaient déjà passés quand la session a commencé, à 17 h 48.)

## Fait (17/12, 17 h 50 à 18 h 10)
- V : outils d'audit écrits dans `scripts/audit/` (noyau, audit-complet, k6, Lighthouse, serveur local) ; lancés une fois à petite échelle
  sur Chromium (Sport : 20 pages sans défaut ; Recettes : 20 pages, 4 « texte coupé » = faux positif corrigé depuis).
- V : k6 lancé en local, 50 puis 200 personnes (Sport) et 50 (Recettes) ; Lighthouse lancé en local sur Sport (accueil : 61/98/100).
- Workflows GitHub écrits : `audit-complet.yml` et `audit-navigateurs.yml` (syntaxe YAML vérifiée ; **pas encore exécutés sur GitHub** : H tant que non vu vert).

## Prochaine action exacte
1. Lancer l'audit complet local sur Chromium (3 tailles × 2 thèmes × 3 rôles) : `AUDIT_MOTEUR=chromium AUDIT_TAILLE=telephone node scripts/audit/audit-complet.mjs`.
2. Contrôle croisé réglages personne / défauts admin (Recettes d'abord), puis styles × thèmes (Livre / Fiche / Papier).
3. Écrire `docs/verification/AUDIT_UTILISATEUR.md`, corriger les défauts prouvés (test qui échoue d'abord), ouvrir UNE demande « ✅ À FUSIONNER » par dépôt.

## Mise à jour 17/12 22 h 30 (Paris) — tout est fait côté code
- V : correctifs de contraste poussés ; main fusionné ; `npm test` vert ; rapport `AUDIT_UTILISATEUR.md` et `QUESTIONS_MARTIN.md` écrits.
- Prochaine action : vérifier GitHub vert ; ouvrir la demande « ✅ À FUSIONNER » (gh sans jeton valide). Ne rien fusionner.
