# Audit utilisateur — Mes séances (Sport)

V = vérifié (lancé ici), R = rapporté, H = hypothèse. Date : 17/12/2026. Moteur : **Chromium seulement** (V).
Firefox et WebKit ne sont pas installables dans cet environnement : **non vérifiable ici**, ils sont prévus dans les workflows
GitHub `audit-navigateurs` et `audit-complet` (**jamais exécutés sur GitHub : H**).

## Ce qui a été contrôlé
| Contrôle | Résultat |
|---|---|
| Parcours : 242 pages × 3 rôles (invité, utilisateur, admin) × clair/sombre, **téléphone 360×800** | avant 7 défauts → après **4** (V) |
| Idem **tablette 800×1280** et **ordinateur 1440×900** | avant 7 et 6 défauts (V) ; non relancés après correction (le même correctif CSS s'applique : H) |
| Thème « système » | contrôlé (V), aucun défaut |
| Options d'apparence (chaque ambiance × clair/sombre, effet, rechargement) | `audit/sport/options.md` (V) |
| Contraste des 6 ambiances × clair/sombre | test `tests/audit-contraste-e2e.mjs` : rouge avant, **vert après** (V) |
| `npm test` après fusion de main | tout passe (V) |
| Charge k6, **serveur local seulement** | 50 personnes : 3 669 requêtes, p95 10 ms (0,010 s), 0 erreur 5xx ; 200 personnes : 19 599 requêtes, p95 3 ms (0,003 s), 0 erreur (V). Un serveur local n'est pas Cloudflare : H pour les vraies lenteurs |
| Lighthouse mobile, accueil, local | performance **61** (seuil 70 : ✘), accessibilité 98, bonnes pratiques 100 (V) |
| Hors connexion | **non vérifié dans cet audit** |
| Vrai téléphone, vrai Cloudflare | non vérifiable ici |

Tableau détaillé par page : `audit/sport/resume-parcours-*.md` (liste complète des pages et défauts). Seuls les défauts ont une capture.

## Défauts trouvés
1. **Contraste insuffisant, ambiance « Chaleureux » en clair** : `#ad502a` sur `#f2e7d9` = 4,34:1 (< 4,5). Corrigé `#a34c28` (4,75:1). Test : `tests/audit-contraste-e2e.mjs`.
2. **Ambiance « Grand air » en clair** : `#3d7a37` sur `#e7ebda` = 4,28:1. Corrigé `#377032` (4,90:1).
3. **Ambiance « Salle de muscu » en sombre** : texte blanc sur `#ff3b30` = 3,54:1. Corrigé : texte `#1b1208` (5,21:1).
4. **Couleur « danger » en clair** (`--bad` `#d06a5a`) : 3,56:1 sur blanc, 3,02:1 sur gris (Réglages › comptes, personnes, studio). Corrigé `#b04030` (≥ 4,9:1).
5. **Réglages par défaut de l'administrateur incomplets** (même type d'erreur que celle trouvée par Martin côté Recettes) : 27 réglages que la personne peut choisir n'ont pas de valeur par défaut côté admin (14 d'apparence, 13 de séance). **Non corrigé** : grosse nouveauté, question dans `QUESTIONS_MARTIN.md`. Preuve : `scripts/audit/croise-reglages.mjs`, `defaultsCard()` dans `public/views-settings.js`.

## Restes (sans correction, avec raison)
- 4 « 404 » sur `studioSet/inexistant` et `codeItem/inexistant` : on ouvre volontairement un identifiant qui n'existe pas ; la page doit répondre 404 (V : voulu).
- `#toast` 4,11:1 sur `library/best` en sombre : observé pendant l'animation d'apparition (H, non reproduit à l'arrêt).
