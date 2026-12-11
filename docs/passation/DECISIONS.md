# Décisions

## Validées par Martin (ne pas rouvrir)
Sport v1 pour lui seul · 4 sports (escalade, course, renforcement, musculation) · natation et sports libres masqués, rien supprimé · objectif « séance en moins d'une minute » · pas de chat IA · le moins d'IA possible · tout gratuit, aucun paiement codé · fiabilité avant nombre de fonctions · fonctions payantes plus tard seulement · aucune image générée par IA.

## Prises sans Martin pendant la nuit du 10 au 11 décembre 2026 (à confirmer)
1. « Création de recette » (message de Martin) est lue comme « création de séance » dans Sport.
2. Escalade = deux sports natifs (bloc et voie) gardés tous les deux ; « Calisthenics » reste visible (non cité par Martin comme à masquer).
3. Natation et sports libres (activités personnalisées) sont masqués par défaut, réversible dans Profil › Mes sports.
4. Un compte dont TOUS les sports sont des sports masqués (par exemple seulement natation) les garde visibles, pour ne pas lui montrer un site vide. Écrire soi-même un sport masqué (natation ou sport libre) le réaffiche.
5. « Vérifier ma séance » ne bloque jamais : elle signale et cite sa source. Depuis le 11/12, trois points se réparent en un toucher (ordre, échauffement, retour au calme), seulement sur une séance enregistrée et seulement après ce toucher.
6. La carte « Manger autour de la séance » ne donne des grammes que si le poids est noté dans le site ; sinon elle donne seulement les principes.
7. Le rythme d'un objectif (avance / dans les temps / retard) n'est calculé que pour les objectifs en nombre de séances ou de voies ; pour les autres, seulement « Date visée dans N jours ».

## Décisions de Martin du 11 décembre 2026 (7 h 33, dites par lui)
8. Mises à jour automatiques comme dans le Livre de recettes : plus de bouton à toucher ; l'app attend un moment calme (jamais pendant une séance, une saisie, une fenêtre ouverte ou un envoi).
9. Icône de l'app : « Sommet doré » pour tout le monde pour l'instant. Le choix d'icône est retiré aux utilisateurs ; seuls les administrateurs la changent, pour tous (Administration › Apparence du site › Icône de l'appli).
10. Jamais de « Plus » (menu ou titre) dans le site : chaque titre replié dit ce qu'il contient. Le menu ☰ « Toutes les fonctions » est retiré (la recherche 🔍 reste).
11. Réglages sans doublon et clairs : Mon compte = nom, mot de passe, déconnexion, suppression ; le profil sportif est dans Profil.

## Choix faits par l'IA le 11/12 (à confirmer par Martin, faciles à annuler)
- Le bouton ✏️ « Organiser » en haut des pages est caché par défaut ; il se réactive dans Affichage › Organiser mes écrans.
- La pastille « synchronisé » n'apparaît plus quand tout va bien (seulement hors ligne ou en attente).
- Accueil simple : séance express, aujourd'hui, programme, créer. « Que faire aujourd'hui ? », conseils et progression sont dans « Tout l'accueil ».
- La langue (Français / English bêta) est repliée dans Affichage › Espacement, animations et langue.
- IA de secours : 2e modèle Gemini puis Workers AI (gratuit, Cloudflare), sans rien demander ; une capture d'écran n'est jamais envoyée à Workers AI.

## Rapporté par Martin le 25 novembre 2026 (pas des décisions)
- « Fini » veut dire que le site peut rapporter de l'argent (fonctions payantes). Ce qui est indispensable pour ça : une vraie clé Gemini, des sources scientifiques vérifiées et de vrais utilisateurs.
- La réflexion de fond a déjà été faite avec ChatGPT (export dans le dépôt Memoire-Projets).

## Ce qui reste à décider par Martin (liste du 4/12, mise à jour le 11/12)
1. Qui reprend le code après le 11 décembre : lui avec des IA gratuites (prompt unique de `REPRISE.md`), ou un développeur.
2. Activer Gemini en vrai (secret `GEMINI_API_KEY` dans Cloudflare), puis essayer Administration › IA du site › « Tester les IA ».
3. Fonctions payantes : lesquelles, à quel prix, avec quel service de paiement. Aucun achat sans son accord.
4. Accueil de vrais utilisateurs : quand, combien, sur invitation ou non.
5. Son essai sur le Galaxy A05s (`GUIDE_ESSAI_A05S.md`).
(Décidé depuis le 4/12 : la v1 à 4 sports est codée, le 11/12.)
