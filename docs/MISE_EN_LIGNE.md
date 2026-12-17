# Mise en ligne approuvée par l'admin

Décision de Martin (17/12/2026, 18 h 09, fil « Vérifier le site Sport ») : « le site ne doit pas être mis à jour si l'admin
n'a pas approuvé la mise en ligne », par un bouton « Mettre en ligne » sur GitHub.

## Comment ça marche

- **`main`** reçoit le travail fini et testé. Le site n'y est **plus** mis en ligne : `main` part sur une adresse d'essai.
- **`en-ligne`** est la branche du vrai site. Elle change **seulement** quand l'admin fusionne une demande
  « 🚀 Mettre en ligne » (de `main` vers `en-ligne`).
- Les tests GitHub tournent sur les deux branches. Le réveil des téléphones (`notify-deployment.yml`) suit `en-ligne`.

## Réglage à faire une fois dans Cloudflare (Martin)

Source : page officielle « Build branches » de Cloudflare
(https://developers.cloudflare.com/workers/ci-cd/builds/build-branches/) : Settings > Build > Branch control ; « Workers
will default to the default branch of your git repository, but this can be changed in the dropdown. »

1. Ouvrir https://dash.cloudflare.com, puis **Workers & Pages**.
2. Ouvrir **seances-entrainement**, puis **Settings**, puis **Build**, puis **Branch control**.
3. Dans la liste de la branche de production, choisir **en-ligne**, puis enregistrer.
4. Laisser « Enable Preview Builds » activé : `main` aura son adresse d'essai.
5. Si le projet Pages **seances-sport** sert encore : même réglage dans ses paramètres de build (branche de production `en-ligne`).

Tant que ce réglage n'est pas fait, chaque fusion dans `main` continue de mettre le site en ligne (comme avant).

## Approuver une mise en ligne (Martin, dans le site)

Décision de Martin (17/12/2026, 19 h) : « quand une PR est fusionnée, le site ne se met pas directement à jour ; l'admin
le reçoit dans ses réglages avec une notification, pour mettre en ligne ou annuler une mise à jour qui a un problème ».

1. Quand `main` a une version nouvelle **et** que ses tests GitHub sont réussis, chaque administrateur reçoit (au plus
   10 minutes après) la notification « 🚀 Nouvelle version prête », une seule fois par version.
2. Elle ouvre **Paramètres › Administration › Données et sauvegardes › 🚀 Mises en ligne** : version en ligne, version
   prête, état des tests et liste des changements.
3. **Mettre en ligne** (avec confirmation) avance `en-ligne` jusqu'à cette version. Refusé si les tests ne sont pas
   réussis ou si `main` a changé entre-temps. Cloudflare met le vrai site à jour quelques minutes après.
4. **Annuler la dernière mise en ligne** (avec confirmation) remet `en-ligne` à la version d'avant. L'historique permet
   aussi de revenir à une version plus ancienne déjà mise en ligne depuis cette page.

Code : `server/release.js`, `public/views-release.js`, routes `/api/admin/release*` (rôle administrateur « technique »).
Tests : `tests/release.test.mjs`, `tests/release-e2e.mjs`.

### Clé à créer une fois (Martin)

Le site parle à GitHub avec une clé secrète `RELEASE_TOKEN`, rangée chez Cloudflare (jamais dans le code ni envoyée
aux téléphones). Tant qu'elle manque, la page affiche ces étapes et rien ne peut être mis en ligne depuis le site.

1. GitHub › Settings › Developer settings › Personal access tokens › **Fine-grained tokens** › Generate new token.
2. Repository access : **Only select repositories** › `martinznt/Sport`.
3. Permissions : **Contents : Read and write** (lire les branches, avancer `en-ligne`) et **Actions : Read-only**
   (lire le résultat des tests). Mettre une date d'expiration.
4. Cloudflare › Workers & Pages › seances-entrainement › Settings › Variables and Secrets › Add : type **Secret**, nom
   `RELEASE_TOKEN`, valeur = la clé.

Source des droits : liste officielle des routes permises aux clés fine-grained, dépôt github/docs,
`src/github-apps/data/fpt-2022-11-28/fine-grained-pat-permissions.json` (lu le 17/12/2026) : `PATCH /git/refs/{ref}` et
`GET /branches/{branch}` = Contents ; `GET /actions/runs` = Actions (lecture). La route « check-runs » n'y figure pas,
d'où l'usage de `actions/runs`.

Sans clé, une mise en ligne reste possible à la main sur GitHub : demande « 🚀 Mettre en ligne » de `main` vers `en-ligne`.

## À savoir (hypothèse à vérifier)

L'adresse d'essai utilise sans doute **la même base de données** que le vrai site (mêmes réglages de Cloudflare) : ce qu'on y
fait touche les vraies données. Les changements de base restent seulement des ajouts (règle des dépôts).
