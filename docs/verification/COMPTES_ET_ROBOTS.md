# Comptes certifiés et robots — lot 6, S-4

Demande de Martin (17/12/2026, transmise par le fil « Vérifier le site Sport ») : « Un compte certifié c'est un compte
qui a vérifié son adresse mail » → l'IA seulement pour ces comptes ; « qu'il n'y ait pas de robot qui puisse accéder au
site ». Tout doit rester gratuit.

Repères : **V** vérifié (lu ou lancé dans cette session), **R** rapporté, **H** hypothèse.

**Comment les sources ont été lues** : les pages developers.cloudflare.com sont bloquées par le réseau de cette session.
J'ai lu les **mêmes textes** dans le dépôt officiel de cette documentation, github.com/cloudflare/cloudflare-docs
(commit `ac27caf`, 16/12/2026), dossiers `src/content/docs/email-service` et `src/content/docs/turnstile`. Les liens
ci-dessous sont les pages publiques correspondantes. Les pages de prix de Resend et Brevo n'ont **pas pu être lues**.

## 1. Envoyer l'e-mail de vérification depuis le Worker

### Ce que je retiens (à lire en premier)

**Il n'existe pas, d'après les sources lues, de moyen à la fois gratuit et officiel chez Cloudflare d'envoyer un e-mail
à n'importe quelle adresse.** L'offre gratuite de Cloudflare n'envoie qu'aux adresses vérifiées **de ton propre compte
Cloudflare** (toi, pas tes membres). Et tous les services d'envoi demandent un **nom de domaine à toi** : le site est
aujourd'hui sur une adresse `workers.dev` (pas de domaine dans `wrangler.json`, **V**). Un nom de domaine coûte en
général une dizaine d'euros par an (**H**, prix non vérifié). **C'est à toi de décider.**

### Cloudflare Email Service (dans Cloudflare)

Page « Pricing » (https://developers.cloudflare.com/email-service/platform/pricing/), copié tel quel (**V**) :

> « On the Workers Free plan, Email Sending sends only to verified destination addresses in your account. Sending to
> any other recipient requires the Workers Paid plan. »

| | Envoi d'e-mails |
|---|---|
| Workers Free (gratuit) | « Free, to verified destination addresses only » |
| Workers Paid (payant) | « 3,000 included per month, then $0.35 per 1,000 emails » |

Page « Limits » (https://developers.cloudflare.com/email-service/platform/limits/) (**V**) :
« Workers Free plan, with a sending domain: Only verified destination addresses in your account » ; « New accounts start
with a conservative daily quota ». Page « Send emails » (https://developers.cloudflare.com/email-service/get-started/send-emails/) :
« You must be using Cloudflare DNS to use Email Service » (**V**).

→ **Gratuit : non, pour des membres.** L'offre Workers Paid coûte de l'argent (son prix mensuel n'est pas sur ces pages ;
non vérifié). Cloudflare donne un exemple complet d'inscription avec e-mail de vérification
(https://developers.cloudflare.com/email-service/examples/email-sending/signup-flow/, **V**) : c'est ce que je brancherais
si tu choisis cette voie.

### Services extérieurs avec une offre gratuite (Resend, Brevo…)

Ils ont des offres gratuites limitées (**R** : réputation, pages de prix **non lues**, bloquées ici). Ils demandent aussi,
en général, un domaine vérifié pour envoyer à n'importe qui (**H**). Avant de choisir, lis toi-même leurs pages de prix :
https://resend.com/pricing et https://www.brevo.com/pricing/ (non vérifiées).

### Ce qui est prêt dans le code (sans action de ta part)

- Nouvelle colonne `email_verified` dans la table des comptes (ajout seulement ; **les comptes existants valent 0 = non
  vérifiés**, rien d'autre ne change) (**V**, test).
- L'IA est **refusée** aux comptes non vérifiés, avec ce message : « L’assistant est réservé aux comptes dont l’adresse
  e-mail est vérifiée. La vérification par e-mail n’est pas encore en service : les formulaires restent disponibles. »
  (**V**, test sur `/api/ai/chat`, `/goal`, `/draft`, `/agenda`.)
- **Choix prudent fait cette nuit, à confirmer** : les **administrateurs gardent l'IA** même sans e-mail vérifié (le rôle
  est relu en base à chaque demande). Sinon, toi non plus ne pourrais plus l'utiliser, puisqu'aucun e-mail ne part encore.
  Pour l'enlever : une condition dans `worker.js` (`!u.isAdmin &&` devant `!u.emailVerified`).
- **Conséquence importante** : tant que l'envoi d'e-mails n'existe pas, **aucun membre (non administrateur) n'a l'IA**.
  Pas encore de bouton dans l'Administration pour marquer un compte vérifié à la main : à ajouter si tu le veux.

## 2. Contre les robots

### Cloudflare Turnstile (gratuit)

Page « Plans » (https://developers.cloudflare.com/turnstile/plans/) (**V**) : « Pricing | Free », « Up to 20 widgets »,
« Unlimited challenges (traffic or verification requests) | Yes », « Turnstile can be used independently without
requiring other Cloudflare services ».

Vérification côté serveur (https://developers.cloudflare.com/turnstile/get-started/server-side-validation/) (**V**) :
« You must call the Siteverify API to complete your Turnstile implementation. The client-side widget alone does not
protect your forms. » Adresse : `POST https://challenges.cloudflare.com/turnstile/v0/siteverify`, champs `secret`,
`response`, `remoteip` (facultatif). « Each token is valid for 300 seconds (5 minutes) » et sert une seule fois.

Clés de test officielles (https://developers.cloudflare.com/turnstile/troubleshooting/testing/) (**V**) : clé publique
`1x00000000000000000000AA` « Always passes » ; secret `1x0000000000000000000000000000000AA` « Always passes validation »,
`2x0000000000000000000000000000000AA` « Always fails validation ».

**Ce qui est prêt (V, tests)** :
- Inscription et connexion vérifient le jeton Turnstile **seulement si le secret `TURNSTILE_SECRET` existe**. Sans lui :
  tout marche comme avant, aucun appel à Cloudflare (`tests/verif-lot6-s4.test.mjs`).
- L'écran d'inscription / connexion affiche le widget **seulement si la clé publique et le secret existent** ; la page
  n'autorise le script de Cloudflare que dans ce cas (`tests/verif-lot6-captcha-e2e.mjs`).
- **Limite de ces tests** : le vrai service Cloudflare n'est pas joignable d'ici. Les tests imitent la réponse documentée
  des clés de test, et un faux widget. Je n'ai **pas** vu le vrai widget s'afficher (**H** qu'il marche : à regarder une
  fois les clés mises).

### Limites de débit (déjà là avant ce lot, V : code lu)

Inscription : 8 créations de compte par heure et par connexion ; connexion : 10 essais par 15 minutes (par connexion et
par pseudo) ; IA : 6 demandes par 10 minutes et 40 par jour par compte (exemple `/api/ai/agenda`).

### robots.txt

`public/robots.txt` interdit maintenant toute l'exploration (`Disallow: /`, avant : seulement `/api/`) (**V**, test).
Limite : robots.txt est une **demande polie** ; les robots malveillants l'ignorent (**R**, principe connu du fichier). C'est
Turnstile et les limites de débit qui bloquent vraiment.

## 3. À faire par Martin (étapes exactes)

### Turnstile (gratuit, environ 5 minutes)

1. Va sur https://dash.cloudflare.com, connecte-toi.
2. Menu de gauche : **Turnstile** (selon les versions du tableau de bord, il peut être sous « Application security »). (**H** :
   emplacement exact non vu.)
3. **Add widget** : nom « Sport », domaine : l'adresse du site (celle en `….workers.dev`), mode **Managed**. Valide.
4. Cloudflare affiche une **Site Key** (publique) et une **Secret Key** (secrète).
5. Va dans **Workers & Pages** → le Worker **seances-entrainement** → **Settings** → **Variables and Secrets** → **Add** :
   - `TURNSTILE_SITEKEY`, type **Text**, valeur : la Site Key ;
   - `TURNSTILE_SECRET`, type **Secret**, valeur : la Secret Key. **Ne la mets jamais dans le code ni dans un message.**
6. **Deploy**. Ouvre le site sur ton téléphone, déconnecte-toi, regarde l'écran « Créer mon compte » : le widget doit
   apparaître. S'il y a un problème, supprime `TURNSTILE_SECRET` : tout redevient comme avant.

### E-mail de vérification (à décider)

- **Choix A** : acheter un domaine, le mettre sur Cloudflare, passer au plan Workers Paid (payant), puis me demander de
  brancher l'envoi (exemple officiel « signup flow »).
- **Choix B** : un service extérieur avec offre gratuite (Resend, Brevo…) : il faut aussi un domaine (H) et une clé à mettre
  en **secret** Cloudflare (jamais dans le code).
- **Choix C** : pas d'e-mail ; un administrateur marque les comptes « vérifiés » à la main (je peux ajouter ce bouton).
- **En attendant** : les membres n'ont plus l'IA dès que ce lot est en ligne. Si tu préfères qu'ils la gardent jusqu'au
  choix, dis-le avant de fusionner.
