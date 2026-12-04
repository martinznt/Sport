# Décisions de Martin — Sport (copie dans le dépôt, 4 décembre 2026)

Source : ce que Martin a dit ou validé dans ses conversations avec l'assistant. **Décision** = validée par lui ; **Rapporté** = dit mais pas arbitré. Rien n'est inventé.

## Calendrier
- Son abonnement Claude se termine le vendredi 11 décembre 2026 ; après, aucune IA payante. La passation doit permettre de continuer seul ou avec des IA gratuites.
- Il fusionne lui-même les PR.

## Sport (décisions du 2 décembre 2026)
- Sport est construit directement, **pour lui seul** au début (pas de chat IA dans un outil « Atelier », site Atelier annulé le 4 décembre).
- Version 1 : **4 sports** ; natation et sports libres **masqués** (SPT-005).
- Maquette à refaire autour de « créer une séance en moins d'une minute ».
- Registre d'exigences relu une fois, par écrans.

## Rapporté (25 novembre 2026, pas des décisions)
- « Fini » signifie : le site peut rapporter de l'argent (fonctions payantes) ; indispensables : vraie clé Gemini, vérification des sources scientifiques, accueil de vrais utilisateurs. Nouvelles fonctions : peu d'intérêt. Réflexion de fond déjà faite avec ChatGPT.
- Il a un peu essayé la version 8.35 en ligne.

## Ce qui reste à décider (liste honnête)
1. La v1 « 4 sports » est-elle à coder dans ce dépôt, et quels sont exactement les 4 sports ? **[non décidé dans le dépôt]**
2. Qui reprend le code après le 11 décembre (lui, une IA gratuite, un développeur) ?
3. Activer Gemini en vrai (clé `GEMINI_API_KEY` dans Cloudflare) et faire un essai réel ; vérifier le quota gratuit chez Google.
4. Fonctions payantes : lesquelles, à quel prix, quel service de paiement (aucun achat sans son accord).
5. Accueil de vrais utilisateurs : quand, combien, sur invitation ?
6. Essai sur son téléphone (Samsung Galaxy A05s) : jamais documenté.

## État des tests au moment de la passation
[testé] le 4 décembre 2026 sur `main` (c485100) : 109 fichiers de `tests/*.test.mjs` réussis, **1 échec : `tests/planning-server.test.mjs`** (attente sur la date `DTSTART;VALUE=DATE:20261017` d'un export calendrier ; cause non analysée, probablement liée à la date du jour : **[hypothèse]**). Les tests de navigateur (`npm run test:e2e`) n'ont pas été lancés.
