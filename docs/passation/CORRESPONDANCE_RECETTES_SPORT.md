# Correspondance Livre de recettes → Sport (copie du document de Martin du 10 décembre 2026)

Source : https://claude.ai/artifact/8EwLjHmHesb9bktnW34i2Z (texte brut extrait ; la mise en forme des tableaux est perdue).
Sections utiles : « Ce que Martin veut », « Toutes les fonctionnalités du Livre de recettes », « Ce qui doit passer de Recettes dans Sport ».
Sert de liste de contrôle : chaque ligne doit être cochée dans `CHECKLIST_RECETTES_VERS_SPORT.md`.

---

Livre de recettes : tout ce qu'on a fait, pour faire Sport
 · 
À quoi sert ce document
Ce document rassemble tout ce qui a été construit et appris sur le Livre de recettes (version 4.61, en ligne le 10 décembre 2026), pour que le site Sport soit fait vite et bien sans tout redemander à Martin.
Il se lit de deux façons :
Martin : vérifier que ses goûts et ses règles (section 2) sont justes, puis donner son « go » sur le plan Sport (section 7).
Une IA (gratuite ou non) qui code Sport : lire tout le document avant d'écrire une ligne, puis suivre le plan de la section 7. Le prompt prêt à coller y est.
Niveaux de preuve utilisés partout : V = vérifié (code lu ou test exécuté), R = rapporté par Martin, H = hypothèse à confirmer.
Ce que Martin veut : ses goûts et ses règles
Ces règles viennent de ses réponses et demandes du 14 novembre au 10 décembre 2026 (R). Elles valent pour Recettes ET pour Sport, sauf mention contraire.
Ce que le site doit être
Thème
Ce que Martin veut
Origine

Simplicité
Simple pour tout le monde ; les fonctions rangées par catégories ; un seul endroit par gros réglage ; pas d'informations empilées ; un bouton « détails » plutôt que tout montrer
19/11, 25/11

Moins d'IA
Le MAXIMUM sans IA ; l'IA seulement quand rien d'autre ne marche ; IA gratuites seulement (Gemini, Groq, Mistral, Workers AI) ; aucune image générée par IA, jamais
15/11, 21/11, 7/12

Fiabilité
Marcher avec N'IMPORTE QUELLE donnée, pas seulement ses exemples ; aucune perte de données ; rien d'inventé (une quantité ou un conseil sans source n'est pas écrit)
21/11, 9/12

Sources
Sources fiables, croisées, visibles avec lien ; sinon « pratique de terrain, non prouvé »
15/11, 25/11

Téléphone
Samsung Galaxy A05s (360 × 800), Chrome, appli installée, parfois hors ligne ; doit marcher sur TOUS les navigateurs et lanceurs Android
18/11

Apparence
D'abord clair ou sombre, ensuite le style ; style « Livre » très joli ; sombre en Noir, Marron ou Ardoise ; couleurs au choix, simples à régler
7/12, 8/12

Navigation
Bouton Retour en haut à gauche dans TOUTES les fenêtres, qui revient à l'endroit exact où il était
7/12

Aide
Icône « ? » en haut à gauche = Nouveautés et aide (mises à jour automatiques) ; bulles « ? » sur les réglages ; réglage « Niveau d'aide » (complet, léger, aucun)
21/11, 4/12, 7/12

Administration
Tout ce qu'un admin peut faire SANS IA doit être dans le site, « hyper bien rangé », sans sections à dérouler ; rôles créés en cochant des cases ; bloquer une fonction pour une personne ou un groupe ; réglages par défaut des nouveaux comptes
7/12, 8/12

Modifier le site
« Modifier le site » dans l'Administration + crayon en haut : déplacer, réduire, arrondir, masquer des éléments sans code
27/11, 7/12

Unités
Toujours deux unités : °C ET °F ; petites quantités en grammes ET en cuillères
9/12

Argent
0 € par défaut ; un achat utile et pas cher seulement avec son accord explicite ; pas de facturation Google sans accord
14/11, 21/11

Ordre
D'abord le site individuel, ensuite le collectif ; site entièrement fini AVANT de le donner à quelqu'un
21/11

Comment il veut qu'on travaille avec lui
Réponses en français, aérées, avec la vérité même si elle le contredit ; dire « je ne comprends pas » plutôt que deviner.
Jamais de gros texte en vrac ni de questionnaire où les questions arrivent une par une. Un livrable complet, puis un guide de vérification clair.
Tout fichier où il doit répondre ou choisir = une page interactive (choix, champ libre par question, bouton « Copier mes réponses »), en noir profond peu contrasté.
Travail automatique sans attendre son accord pour ce qui s'annule ; il fusionne lui-même ; UNE seule PR « À fusionner » à la fois.
Notification quand une action de sa part est nécessaire, avec les étapes et les liens au même endroit.
Reprises automatiques aux heures qu'il donne quand la limite d'usage coupe le travail.
Économiser les quotas : lecture ciblée, tests automatiques avant toute analyse par une IA, pas de sous-agent sans bénéfice clair.
Ne plus lui faire signaler les erreurs une par une : « tu sais ce que j'aime », corriger tout le site d'après ses règles.
Ce qu'il a dit de Sport (R, à confirmer par écrans)
Sport v1 pour lui seul ; 4 sports au même niveau (escalade, course, renforcement, musculation) ; natation et sports libres masqués, rien supprimé.
Défaut n°1 : trop long à remplir. Objectif : créer une séance en moins d'une minute ; séances types relançables en un geste ; champs réglables par sport.
Séances récurrentes, séance en phases (« 2 h bloc, 30 min pause, 2 h voie »), questionnaire de fin en 30 secondes, cotations de salle (U1-U8, couleurs) à ne pas casser.
Les 487 séances existantes ne doivent jamais être perdues.
Conseils : sources incontestables croisées (PubMed, fédérations, médecins du sport), avertissement « ne remplace pas un avis médical ».
« Fini » = un jour des fonctions payantes, mais d'abord des utilisateurs ; profils publics et liste commune d'exercices en v2.
Toutes les fonctionnalités du Livre de recettes
Le livre compte 86 versions de « Nouveautés » (de la 1.x à la 4.61.1) et environ 230 fichiers de code. Tout ce qui suit est dans le code et couvert par au moins un test automatique (V : 1 110 tests unitaires, 458 tests serveur, environ 500 tests navigateur), sauf mention « non vérifié en réel ».
Organisation générale
Écran
Ce qu'il contient

Barre du bas
Livre, Ajouter, Menu, Communauté (ordre, masquage et transformation en bloc réglables par les admins)

En haut
Retour (à l'endroit exact), « ? » Nouveautés et aide, case du compte, ⚙ Paramètres, crayon admin « Modifier le site »

Paramètres
Mon compte (allergies, matériel, mot de passe), Notifications, Affichage (clair/sombre puis Livre/Fiche, couleurs, police, taille, animations), Données (sauvegarde, « Ce que le site sait de moi »), Administration

Administration
7 titres sans rien à dérouler : comptes, rôles et groupes, accès au site, quotas d'IA, réglages par défaut, barre du bas, journal des actions, Tester les IA, Modifier le site

Ajouter et modifier une recette
Coller un texte (une ou plusieurs recettes d'un coup), importer une fiche HTML (même celles qui calculent leurs quantités avec un programme), un lien, une sauvegarde ; tout est lu SANS IA d'abord.
Éditeur guidé : groupes d'ingrédients, étapes avec titre, sous-étapes, astuce, temps, ressource (four, plaque) et dépendances ; éditeur simplifié sur téléphone.
Liaison automatique étape ↔ ingrédients (par quantités citées et mots), « en tout » quand un ingrédient sert plusieurs fois.
« Vérifier ma recette » : contrôles sans IA (quantités incohérentes, étapes floues, titres rangés comme ingrédients…) avec réparation en un toucher.
Doublons détectés à l'ajout ; versions V1, V2, V3 ; « Ma version » créée au premier changement, original intact.
Lire et adapter une recette
Style Livre (pages qu'on tourne) ou Fiche ; une longue étape continue sur la page suivante.
Quantités : curseurs portions, moule (rond, carré, cadre), « selon un ingrédient », quantité finale ; « À ma façon » (matériel, allergies, garde-manger, remplacer un ingrédient avec source).
Deux mesures partout (°C/°F, grammes/cuillères), unités étrangères (oz, lb, cup) converties.
14 allergènes réglementaires calculés, rappel d'allergies du compte, régime (végétarien, végétalien) d'après les ingrédients.
Fiche technique : % de chaque partie, % du boulanger, repères par portion (approximatifs).
Cuisiner
Mode cuisine en pages, du même style que le livre ; taille du texte au choix ; écran gardé allumé ; minuteurs par étape ; cases à cocher ; reprise là où on s'était arrêté.
8 commandes vocales (avec internet seulement).
« Je l'ai faite » : réalisations avec notes et jusqu'à 3 photos.
Organiser
Menu de la semaine, repas complet (entrée, plat, dessert), convives, Apéritif ; planning à rebours depuis l'heure de service, sur plusieurs jours.
Courses : liste regroupée, à quoi sert chaque article, repère d'achat, ce qu'il restera (blancs, jaunes).
Garde-manger, idées de recettes avec ce qu'on a, « Autour du sport » (lien avec le site Sport par adresse).
Partager et administrer
Comptes, invitations, rôles (cases à cocher, mot de passe de rôle), blocages par personne ou groupe, visiteur en lecture seule.
Communauté : boîte de réception, proposer une recette au livre commun, signalements, message aux admins avec capture.
Notifications dans le site et sur le téléphone ; mises à jour automatiques avec visite de ce qui a changé.
Export PDF (impression), fiche HTML autonome, sauvegarde zip complète et restauration.
IA (facultative partout)
Gemini, Mistral, Groq, Workers AI, OpenRouter ; bascule automatique vers un autre modèle puis une autre IA ; quotas partagés (70 % tous, 30 % admins) réglables ; « Tester les IA » avec le message exact du service.
Non vérifié en réel : Mistral (429 permanent chez Martin le 10/12), OpenRouter (clé absente).
Les méthodes qui ont le mieux marché
La méthode la plus efficace a été : registre de ses demandes → plan validé écran par écran → code par petits lots avec un test par demande → preuve exécutée → une seule PR à fusionner. Ce qui a raté venait presque toujours d'un code lancé sans plan clair, ou d'une vérification annoncée sans être exécutée.
Ce qui a marché (à refaire pour Sport)
Méthode
Pourquoi ça marche
Exemple Recettes

Registre numéroté des demandes (R-001…), avec la phrase exacte de Martin, l'écran concerné et la preuve
Rien n'est oublié ; Martin relit une fois et dit « c'est bien ça »
Registre R-001 à R-033 relu le 8/12

Plan complet validé AVANT tout code
Sans plan, l'IA oublie et se trompe (dit par Martin le 4/12)
Organisation validée le 4/12, puis code

Questions en UNE page interactive (choix + champ libre + « Copier mes réponses »)
Martin répond vite, tout est au même endroit
Questionnaires Recettes du 17/11 au 25/11

Test qui échoue sans la correction, puis passe avec
Prouve que le bug est vraiment corrigé et ne reviendra pas
Clignotement au démarrage, fiches calculées (2/23 → 23/23)

Ses vraies données comme banc d'essai
Les exemples inventés ne montrent pas les vrais défauts
Sauvegarde du 10/12 : fajitas mal importées, longues étapes

Tester sur la taille de son téléphone (360 × 800)
Les défauts de mise en page n'apparaissent qu'à cette taille
Pages qui défilaient, 15 pages du brownie

Une seule PR « À FUSIONNER » qui contient tout
Une fusion à vérifier, pas sept ; pas de conflits
PR #252 (4.61.0)

Page d'avancement unique, à jour à chaque étape
Martin voit où on en est sans lire le fil
Page « Avancement » v1 à v9

Reprises programmées aux heures qu'il donne
Le travail continue après une coupure de limite d'usage
Nuits du 27/11 et du 9/12

Écrire V / R / H à côté de chaque affirmation
On sait ce qui est prouvé et ce qui est supposé
Tous les rapports depuis le 15/11

Lire une vraie source avant d'écrire une donnée
Aucune quantité ou conseil inventé
Remplacements d'ingrédients avec source universitaire

Ce qui a raté (à éviter pour Sport)
Code lancé sans plan validé : la mission « Banc d'essai » (27/11) a été codée puis jugée « pas bien » (bouton rouge au milieu, pas de déplacement).
Revue annoncée « finie » sans preuve : une revue du 7/12 avait laissé « plein d'erreurs ». Seul un test exécuté compte.
Tester seulement des exemples inventés : la création de recette marchait sur les fixtures mais pas sur ses vraies recettes collées.
Trop de missions en parallèle : conflits entre branches ; règle du 28/11 = 2 missions au plus, puis 1 seule à la fois.
Questions posées une par une dans le fil : lourd pour lui ; tout doit être dans une page.
Dépendre de l'IA pour une fonction de base : quotas épuisés et erreurs 429/503 bloquent l'utilisateur. Toujours une voie sans IA.
Croire un test e2e lancé sous charge : certains tests échouent parfois en lot et passent seuls ; relancer seul avant de conclure.
Répartition des modèles (économie des quotas)
Modèle moyen par défaut, effort moyen ; le plus gros modèle seulement pour une vérification indépendante, un audit ou une architecture difficile.
Tests automatiques AVANT toute nouvelle analyse par une IA.
Pas de sous-agent sans bénéfice expliqué ; lecture ciblée des fichiers.
Technique : comment les deux sites sont faits
Les deux sites ont la même base (Cloudflare Workers, application installable, JavaScript sans framework, tests Node + Playwright) : ce qui a été fait pour Recettes peut être recopié dans Sport presque tel quel (V : dépôts lus le 10/12).
Point
Livre de recettes (4.61.1)
Sport (8.35, dernier main du 4/12)

Dépôt
martinznt/Livre-de-recettes
martinznt/sport (Worker seances-entrainement)

Données
KV RECETTES_KV (6318a2cc…) + Durable Objects
Base D1 escalade-et-renforcement-db + ancien KV SEANCES_KV

Interface
public/js/core/ (logique pure, testée) + public/js/ui/ (écrans)
public/model.js, brain.js, generator.js (logique) + public/views-*.js

Hors ligne
public/sw.js reconstruit par node scripts/build-sw.mjs
public/sw.js versionné

IA
src/ai/providers.js : 5 fournisseurs, bascule modèle puis fournisseur, quotas par rôle
Gemini ou Workers AI, aucune bascule après une erreur (README Sport)

Mise en ligne
Fusion dans main = déploiement + vérification /api/health
Fusion dans main = déploiement ; adresse seances-sport.pages.dev

Tests
npm test (≈ 1 570 tests) + e2e Playwright (≈ 500) + audit multi-appareils
npm test + 26 fichiers e2e + audit Playwright

Briques de Recettes directement réutilisables dans Sport
Bascule d'IA : src/ai/providers.js (modèle Gemini suivant, puis Mistral, Groq, Workers AI), diagnostic Tester les IA, quotas src/usage.js. Sport n'a aucune bascule aujourd'hui.
Mises à jour automatiques + visite des nouveautés : public/js/core/updates.js, public/js/news.js (visite de rattrapage ≤ 25 étapes).
Administration sans IA : rôles et groupes (core/roles.js), réglages par défaut (core/display-defaults.js), barre du bas réglable (core/nav-config.js), journal des actions.
Modifier le site : core/edit-site.js (registre d'éléments stables), inspiré à l'origine de public/layout.js de Sport.
Affichage : clair/sombre puis style, teintes Noir/Marron/Ardoise, couleurs, bulles « ? » et Niveau d'aide (core/setting-explain.js).
Données : sauvegarde zip complète et restauration (core/backup-zip.js), « Ce que le site sait de moi » (core/memory-summary.js).
Sources : affichage des sources avec lien et passage exact (core/sources.js), déjà présent en partie dans Sport 8.35.
Règles de sécurité communes (non négociables)
Ne jamais changer l'identifiant d'une base ni supprimer une donnée : migrations additives seulement, ancienne donnée relue sans perte (testé).
Aucune clé d'API ni mot de passe dans le code, les tests, les journaux ou une PR : secrets Cloudflare seulement.
Aucun service payant ajouté sans accord de Martin.
Chaque nouveauté et chaque bug corrigé a son test ; aucun test supprimé ou affaibli pour passer.
Ne jamais dire « testé » sans avoir lancé le test.
Ce qui doit passer de Recettes dans Sport
Chaque demande faite pour Recettes a son équivalent Sport ci-dessous. Les lignes « Déduit » sont mes propositions (H) d'après ses goûts : Martin les valide en une relecture, sans réfléchir à nouveau.
Dans Recettes
Équivalent dans Sport
Origine

Créer une recette en collant un texte, lu sans IA
Créer une séance en collant ou dictant un texte (« 4x8 tractions, 3 min repos »), lu sans IA
Déduit (défaut n°1 : trop long à remplir)

Modèles et « Ma version »
Séances types relançables en un geste ; « ma version » d'une séance sans toucher l'originale
R 25/11 + déduit

« Vérifier ma recette » avec réparation en un toucher
« Vérifier ma séance » : volume incohérent, repos manquant, même muscle trop sollicité, réparation en un toucher
Déduit

Quantités adaptées (portions, moule)
Charge et volume adaptés (niveau, temps disponible, fatigue)
Déduit

Mode cuisine en pages, minuteurs, écran allumé, reprise
Mode séance en pages : chrono par exercice, prochain exercice affiché, écran allumé, reprise après coupure
V (déjà en partie dans Sport 8.34-8.35)

Cases à cocher par étape
Séries cochées une par une
Déduit

« Je l'ai faite » + photos
Questionnaire de fin en 30 s (muscles sentis, exercices durs)
R 25/11

Menu de la semaine, planning à rebours
Semaine d'entraînement, séances récurrentes (mardi, vendredi), phases
R 28/09, 25/11

Deux unités partout
kg et lb, km et miles, min/km et km/h
Déduit de sa règle du 9/12

Remplacer un ingrédient, avec source
Remplacer un exercice (même muscle, sans matériel), avec source
Déduit

Allergies du compte = rappel
Blessures ou douleurs déclarées = rappel sur les exercices concernés, jamais un avis médical
Déduit + R (avertissement médical)

Matériel du profil coché par recette
Matériel du profil (barre, poutre, haltères) coché par séance
R 18/11 (Recettes) appliqué à Sport

Sources universitaires lues avant d'écrire
Sources PubMed, fédérations, médecins du sport, croisées ; sinon « pratique de terrain, non prouvé »
R 25/11

Administration sans IA, rôles, blocages, défauts
Identique
R 7-8/12 (valable pour les deux sites)

Modifier le site, couleurs, clair/sombre puis style
Identique (Sport a déjà un « organiser » que Martin trouve très bien)
R 27/11

Retour à l'endroit exact, « ? » Nouveautés et aide, bulles d'aide
Identique
R 4/12, 7/12

Bascule d'IA + Tester les IA
Identique : Sport n'a aucune bascule aujourd'hui
V (README Sport)

Sauvegarde zip, « Ce que le site sait de moi »
Identique ; les 487 séances doivent survivre à toute mise à jour
R 5/11

Communauté, proposer au livre commun
Plus tard (v2) : profils publics, séances refaisables par d'autres
R 02/12

Plan pour finir Sport vite et bien
Le plan le plus court : une relecture de Martin (30 min), puis 6 lots de code, chacun avec ses tests et une seule PR à fusionner. Martin n'a rien à réfléchir de nouveau : il dit oui ou non aux lignes « Déduit » de la section précédente.
Les étapes
Martin relit les sections 2 et 6 et coche ou corrige (une seule fois). Il nomme 2 ou 3 sites de sport à imiter, ou laisse la recherche se faire.
Lot 0, inventaire : lire le code de Sport 8.35, lister ce qui existe déjà pour chaque ligne de la section 6, faire une sauvegarde complète des 487 séances et un test qui vérifie leur nombre après chaque lot.
Lot 1, créer une séance en moins d'une minute : séances types, collage de texte lu sans IA, champs par sport. Test : scénario chronométré à 360 × 800.
Lot 2, séance en cours et après : mode séance en pages, séries cochées, reprise, questionnaire de fin en 30 s, récurrences et phases.
Lot 3, IA et sources : copier la bascule d'IA de Recettes, Tester les IA, sources croisées ou « pratique de terrain », avertissement médical.
Lot 4, Administration et affichage : copier rôles, blocages, défauts, barre du bas, clair/sombre puis style, bulles « ? », Retour à l'endroit exact.
Lot 5, vérification finale : toute la suite de tests, captures à 360 px, contrôle du site en ligne, guide d'essai de 10 minutes pour Martin sur son A05s.
Prompt à coller dans une IA qui code (une fois par lot)
<.

Règles (toutes obligatoires) :
1. Une branche, une PR, titre « ✅ À FUSIONNER — ]]>< ». Jamais de commit dans main.
2. Aucune donnée perdue : les 487 séances existent toujours après ton lot (test qui le prouve).
   Migrations additives seulement ; ne change jamais l'identifiant de la base D1 ni du KV.
3. Aucune clé ni mot de passe dans le code, les tests ou la PR. Aucun service payant.
4. Chaque demande du lot a un test qui échoue sans ton code et passe avec. N'affaiblis aucun test.
5. Teste à 360 × 800 (Samsung Galaxy A05s). Rien ne déborde, rien n'est caché.
6. Le plus possible SANS IA. L'IA est facultative et a toujours une voie de secours.
7. Textes du site en français simple. Deux unités quand il y a une mesure.
8. Quand une règle de Martin n'est pas claire : choisis l'option la plus prudente et la plus facile
   à annuler, et note-la dans « Décisions prises sans Martin » de la PR.
9. À la fin, dans la PR : ce qui est fait, les commandes de test lancées avec leur résultat exact,
   ce qui n'a PAS été vérifié, et 5 étapes d'essai pour Martin sur son téléphone.
Ne dis jamais « testé » sans avoir lancé la commande.]]>Ce qui rend le plan rapide
Les briques de Recettes (section 5) sont recopiées au lieu d'être réinventées.
Martin ne répond qu'une fois, au début, et ne fusionne qu'une PR par lot.
Chaque lot finit par une preuve exécutée, donc pas de revue à refaire.
Ce qui reste à faire sur Recettes
Au 10 décembre 2026, la 4.61.0 est en ligne (V : /api/health) ; la 4.61.1 (bascule de modèle d'IA) est prête. Restent :
À faire
Qui
Détail

Repas de fête : fiche repas, planning qui se recalcule, mode cuisine du repas entier, contrôles du menu
Code
Passation : recettes/passation/repas-de-fete-lots-restants-2026-12-09.md

Remplacer un ingrédient : plus d'ingrédients (épices)
Code
Seulement avec une source lue ; rien d'inventé

Mistral : erreur 429 immédiate
Martin
Vérifier les limites de son espace sur console.mistral.ai (H : compte gratuit sans limites activées)

OpenRouter
Martin (facultatif)
Clé à ajouter dans les secrets Cloudflare

Essai réel sur iPhone/Safari et Firefox
Martin ou un proche
Jamais fait sur un vrai appareil

5 anciennes fiches à convertir, doublons (fajitas, pommes de terre)
Martin
« Convertir » sur chaque fiche ; supprimer un doublon

« Accès temporairement suspendu » sur l'accueil
Martin
Réglage d'Administration à confirmer

Mise à jour du 10 décembre au soir : version 4.61.1 (PR #253, à fusionner).
IA. Quand Gemini est surchargé, le site essaie les autres modèles Gemini. Quand Mistral est limité, il essaie Mistral Small une seule fois, puis Groq.
Création sans IA. J'ai testé 20 recettes écrites de façons différentes et trouvé 15 défauts. Les 15 sont corrigés : « Farine : 500 g », « 2 c.s. », « th. 5 », recettes en anglais, « (2 pers.) » dans le titre, « Pour 4 : a, b, c », repères en emojis et temps de repos lus dans les étapes.
Méthode qui a le mieux marché, à refaire pour Sport :
Écrire 15 à 20 exemples réels de formats variés.
Les passer dans un petit script qui affiche ce que le site a compris.
Corriger les défauts.
Écrire un test par défaut, et vérifier qu'il échoue sans la correction.
Comparer l'avant et l'après sur tous les exemples du dépôt.
Encore imparfait (connu) : « Sirop : 100 g de sucre + 100 g d'eau » reste un seul ingrédient. « Cookies (environ 15) » dans le titre n'est pas lu comme un nombre de pièces, parce que ce pourrait aussi être des parts.
