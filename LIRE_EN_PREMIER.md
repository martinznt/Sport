# LIRE EN PREMIER — Séances entraînement (Sport)

Porte d'entrée du dépôt, écrite pour quelqu'un qui ne connaît rien : Martin (pas développeur), une autre IA (gratuite ou non) ou un développeur qui reprend. Étiquettes : **[testé]** = commande lancée et réussie ; **[code]** = écrit dans le code, pas essayé en vrai ; **[non vérifié]** = jamais essayé. Aucun pourcentage inventé.

## 1. Ce qu'est le site
Application web installable (PWA) pour planifier, générer, exécuter et analyser ses séances d'entraînement (escalade, renforcement, musculation, course, natation, activités personnalisées). Hébergée sur Cloudflare : Worker `seances-entrainement` (`worker.js`, `server/`), base D1 (`DB`), KV (`SEANCES_KV`), IA Cloudflare (`AI`) et Gemini facultatif (secret `GEMINI_API_KEY`). Site existant : seances-sport.pages.dev (d'après `CLOUDFLARE_GUIDE.md` ; **[non vérifié]** depuis cet environnement). Les identifiants D1 et KV sont dans `wrangler.json` : ne jamais les changer.

## 2. Où en est le site
- Version : `grep '"version"' package.json`. Le README parle de la 8.35.0 ; `CHANGELOG.md` (haut du fichier) décrit en plus le **mode maintenance** et un **correctif Gemini** arrivés après.
- Rien dans le dépôt ne prouve une « v1 réduite à 4 sports » : **[non vérifié]** que ce choix (natation et sports libres masqués) soit codé ; voir `docs/DECISIONS_MARTIN.md`.
- Le résultat de `npm test` au moment de cette note est dans `docs/DECISIONS_MARTIN.md` (section « Ce qui reste à décider »).
- Aucun appel réel à Gemini, PubMed ou Strava n'a été fait depuis cet environnement (réseau bloqué) : **[non vérifié]**. Les tests simulent ces services.

## 3. Commandes utiles (à la racine)
| Commande | À quoi elle sert |
|---|---|
| `npm install` | installer les dépendances |
| `npm test` | tous les tests rapides (`tests/*.test.mjs`) ; à lancer avant toute fusion |
| `npm run test:e2e` | tests de navigateur (longs ; lancer seulement ceux liés au changement : `node --no-warnings tests/<nom>-e2e.mjs`) |
| `npm run test:audit` | audit Playwright multi-écrans (long) |

## 4. « Si tu veux changer X, fais Y »
1. **Un texte** : `grep -rn "le texte" public/*.js public/index.html` ; modifier ; `npm test`.
2. **Une route serveur** : `worker.js` (routage) et `server/*.js` (un fichier par domaine : `ai-runtime.js`, `gemini.js`, `push.js`, `strava.js`, `maintenance.js`…).
3. **L'assistant / l'IA** : `server/ai-runtime.js`, `server/gemini.js` ; réglages dans Administration › Assistant du site ; guide : `CLOUDFLARE_GUIDE.md`.
4. **Le schéma de la base** : `schema.js` ; seulement des changements **additifs**, jamais de suppression de colonne ou de table.
5. **Les icônes d'application** : `public/app-icons.js`, `server/app-icons.js`.
6. **Mettre en ligne** : fusionner dans `main` déclenche le déploiement existant (`CLOUDFLARE_GUIDE.md`) ; ensuite vérifier le site.

## 5. Règles (à ne jamais contourner)
1. Aucune clé d'API ni mot de passe dans le code, les tests, les journaux ou une PR (secrets Cloudflare).
2. Ne jamais supprimer ni renommer les ressources Cloudflare existantes (D1, KV) ; pas de suppression de données.
3. Tout reste gratuit sauf accord écrit de Martin.
4. Une tâche = une branche = une PR ; jamais de commit direct dans `main` ; fusion = mise en ligne, seulement sur le « Fusionne » de Martin.
5. Chaque changement a son test ; jamais de test supprimé ou affaibli.
6. Ne jamais déclarer vérifié ce qui n'a pas été essayé avec de vraies connexions.
7. Les conseils sportifs ne remplacent pas un avis médical ; les affirmations scientifiques doivent citer une source réellement consultée.

## 6. Documents
- `docs/DECISIONS_MARTIN.md` : ce que Martin a décidé et ce qui reste à décider.
- `docs/PROMPTS_IA_GRATUITES.md` : prompts autosuffisants pour une IA gratuite.
- `GUIDE_MARTIN.md` : guide simple pour Martin.
- `CHANGELOG.md`, `DELIVERY_8_3x.md`, `docs/DEMANDES_8_35.md`, `docs/AUDIT_PLAYWRIGHT_2026-10-09.md` : historique et audits.
