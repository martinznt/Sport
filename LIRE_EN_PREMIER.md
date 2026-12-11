# LIRE EN PREMIER — Séances entraînement (Sport)

Porte d'entrée du dépôt. Elle est écrite pour quelqu'un qui ne connaît rien : Martin (pas développeur), une autre IA (gratuite ou non) ou un développeur qui reprend.

Niveaux de preuve : **V** = vérifié (test lancé ou code lu) · **R** = rapporté par Martin · **H** = hypothèse.

## 0. Pour reprendre le travail : une seule action
Copie le **prompt unique de la section 1 de `REPRISE.md`** dans n'importe quelle IA qui peut lire ce dépôt.
- Ce prompt ne change jamais.
- `REPRISE.md` dit où le travail s'est arrêté, les règles à respecter et la tâche suivante.
- Pour une demande ponctuelle (changer un texte, corriger un défaut vu sur une capture…), utilise plutôt les modèles de `docs/PROMPTS_IA_GRATUITES.md`.

## 1. Ce qu'est le site
Application web installable (PWA) pour préparer, faire et suivre ses séances d'entraînement. La v1 est pour Martin seul.

**4 sports** sont montrés :
- escalade (bloc et voie) ;
- course ;
- renforcement ;
- musculation.

La natation et les sports libres sont masqués, jamais supprimés (`public/v1.js`, Profil › Mes sports › « Afficher aussi »).

**Hébergement Cloudflare :**
- Worker `seances-entrainement` (`worker.js`, `server/`) ;
- base D1 (`DB`) et KV (`SEANCES_KV`) ;
- IA Cloudflare (`AI`), et Gemini facultatif (secret `GEMINI_API_KEY`).

Les identifiants D1 et KV sont dans `wrangler.json` : ne jamais les changer.

## 2. Où en est le site
- **Version :** `grep APP_VERSION public/state.js`. Le détail est dans `docs/passation/ETAT.md`, l'historique dans `public/news.js` (Nouveautés).
- **Tests (V, le 11/12/2026) :** 121 fichiers unitaires verts, 35 fichiers de tests dans le navigateur verts, CI GitHub verte.
- **Essais de création de séance :** `tests/creation-ui-essais-e2e.mjs` crée 1 209 séances par les vrais boutons et vérifie la durée, les doublons et l'échauffement.
- **Pas vérifié en réel :**
  - le site en ligne lu depuis l'environnement de l'IA ;
  - le téléphone de Martin (Galaxy A05s) ;
  - une vraie clé Gemini, Strava ou PubMed.

## 3. Commandes utiles (à la racine)
| Commande | À quoi elle sert |
|---|---|
| `npm ci` | installer les dépendances |
| `npm run check` | contrôle rapide de la syntaxe |
| `npm test` | tous les tests rapides (`tests/*.test.mjs`) ; à lancer avant toute fusion |
| `npm run test:e2e` | tests dans le navigateur (environ 25 min) ; pour un changement localisé : `node --no-warnings tests/<nom>-e2e.mjs` |

## 4. « Si tu veux changer X, fais Y »
1. **Un texte :** `grep -rn "le texte" public/*.js public/index.html`, modifier, puis `npm test`.
2. **Une route serveur :** `worker.js` (routage) et `server/*.js` (un fichier par domaine : `ai-runtime.js`, `gemini.js`, `global.js`, `push.js`, `strava.js`, `maintenance.js`…).
3. **La création de séance :** `public/views-climbplan.js` (écrans), `public/aimplan.js` (structure selon les objectifs), `public/climbplan.js` et `public/sportplan.js` (exercices de chaque phase), `public/generator.js` (générateur).
   Toujours relancer `tests/creation-ui-essais-e2e.mjs`.
4. **L'IA :** `server/ai-runtime.js`, `server/gemini.js`. Les réglages sont dans Administration › IA du site.
5. **Le schéma de la base :** `schema.js`. Changements **additifs** seulement, jamais de suppression de colonne ou de table.
6. **Une nouvelle version :** changer le même numéro dans `public/state.js` (APP_VERSION), `worker.js` (APP_VERSION) et `public/sw.js` (CACHE). Ajouter une entrée dans `public/news.js`.
7. **Mettre en ligne :** fusionner dans `main` déclenche le déploiement (`CLOUDFLARE_GUIDE.md`).

## 5. Règles (à ne jamais contourner)
Les règles complètes sont dans la section 2 de `REPRISE.md`. Les principales :
1. Aucune clé d'API ni aucun mot de passe dans le code, les tests, les journaux ou une PR.
2. Ne jamais supprimer ni renommer les ressources Cloudflare (D1, KV) ; aucune donnée supprimée.
3. Tout reste gratuit, sauf accord écrit de Martin.
4. Une tâche = une branche = une PR ; jamais de commit direct dans `main`. Une fusion met le site en ligne : seulement avec tous les tests verts et l'accord de Martin.
5. Chaque changement a son test ; jamais de test supprimé ou affaibli.
6. Ne jamais déclarer vérifié ce qui n'a pas été essayé.
7. Les conseils sportifs ne remplacent pas un avis médical ; une affirmation scientifique cite une source réellement consultée.

## 6. Documents
- `REPRISE.md` : prompt unique, règles, tâches, point d'arrêt, journal.
- `docs/passation/` : état, décisions, registre des exigences, méthode, guide d'essai sur téléphone (`LISEZ-MOI.md` d'abord).
- `docs/PROMPTS_IA_GRATUITES.md` : modèles de demandes ponctuelles pour une IA gratuite.
- `GUIDE_MARTIN.md` : guide simple pour Martin.
- `CHANGELOG.md`, `DELIVERY_8_3x.md`, `docs/*AUDIT*.md` : historique.
