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

## Approuver une mise en ligne (Martin)

1. Ouvrir la demande « 🚀 Mettre en ligne » que Claude prépare (elle résume la grosse mise à jour).
2. Si besoin, essayer d'abord l'adresse d'essai de `main` donnée dans la demande.
3. Appuyer sur **Merge pull request**, puis **Confirm merge**. Le vrai site change quelques minutes après.

Revenir en arrière : fusionner une demande qui remet `en-ligne` à la version d'avant (Claude la prépare sur demande).

## À savoir (hypothèse à vérifier)

L'adresse d'essai utilise sans doute **la même base de données** que le vrai site (mêmes réglages de Cloudflare) : ce qu'on y
fait touche les vraies données. Les changements de base restent seulement des ajouts (règle des dépôts).
