# Méthode, commandes de test et pièges

## Commandes (Node ≥ 22)
- `npm ci` une fois (installe `playwright`, `jsqr`, `axe-core` ; le navigateur est déjà installé dans le conteneur : `PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 npm ci`).
- `npm run check` : syntaxe de tous les fichiers (rapide).
- `npm test` : tests unitaires et serveur (`tests/*.test.mjs`, ≈ 110 fichiers). Il **s'arrête au premier échec**. Pour tout voir :
  `for f in tests/*.test.mjs; do node --no-warnings "$f" >/tmp/o.log 2>&1 || echo "ÉCHEC $f"; done`
- Navigateur (écran 320-360 px) : `node --no-warnings tests/<nom>-e2e.mjs`. Si Chromium n'est pas trouvé : `PW_EXEC=/opt/pw-browsers/chromium node ...`.
  Ne lancer que les fichiers liés au changement (la suite entière est longue). `npm run test:audit` = audit multi-appareils, très long : seulement en fin.

## Fichiers à connaître
- Serveur : `worker.js` (API), `schema.js` (D1, migrations additives), `server/*.js`. Interface : `public/app.js`, `public/views-*.js` ; état : `public/state.js` ; calcul : `public/brain.js`, `generator.js`, `engine.js`.
- Précache hors ligne : liste `SHELL` de `public/sw.js` ET `PUBLIC_FILES` de `worker.js` (identiques ; un test le vérifie). Tout nouveau fichier de `public/` doit y être.
- Sports : `public/model.js` (`ACTIVITIES`), `public/sportprefs.js` (« jamais » + masquage), `public/brain.js` (contexte `ctx()`).

## Pièges déjà rencontrés
- `tests/planning-server.test.mjs` avait des dates figées en octobre 2026 : l'export d'agenda ignore les événements uniques trop anciens ; dates rendues relatives.
- `npm test` échoue d'abord sur `jsqr` si `npm ci` n'a pas été lancé.
- Un test e2e qui échoue en lot peut passer seul : le relancer seul avant de conclure.

## Méthodes qui ont marché (Livre de recettes)
Registre numéroté → plan validé → petits lots avec un test par demande (qui échoue sans le code) → preuve exécutée → une seule PR « ✅ À FUSIONNER ».
Pour la création par texte : 15-20 exemples réels variés → script qui montre ce qui est compris → corriger → un test par défaut.
