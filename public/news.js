// news.js — visite des nouveautés : après une mise à jour, une courte visite (même principe que la visite guidée)
// montre seulement ce qui a changé et qu'il faut savoir. Chaque version ajoute ses étapes ici.
// Étape : [onglet, sous-page, sélecteur de l'élément (ou '' pour une bulle au centre), titre, texte].
import { APP_VERSION, ls } from './state.js';
import { catchUpSteps, missedVersions, vnum } from './catchup.js';

export const NEWS = [
  // Les premières versions (avant la visite des nouveautés) : leur visite montre ce qu'elles ont apporté, qui existe toujours.
  { v: '8.0.0', pour: 'tous', date: '2026-09-20', title: 'La première version', why: 'Tes séances, un générateur qui explique ses choix, le suivi de tes progrès, et tout qui marche même sans internet.', steps: [
    ['home', 'dash', '.quick .qa.pri', '🎯 Une séance pour toi', 'Le générateur prépare une séance selon ton niveau, ton temps et ton matériel, et explique pourquoi.'],
    ['library', 'home', '[data-act=newChoose]', '📚 Tes séances', 'Crée, modifie et range tes séances. Elles sont enregistrées sur ton compte.'],
    ['progress', 'summary', 'h1', '📈 Tes progrès', 'Historique, records et régularité, calculés seulement à partir de ce que tu fais.'],
  ] },
  { v: '8.1.0', pour: 'tous', date: '2026-09-22', title: 'Prise en main pour tous', why: 'Un questionnaire pour que l’app s’adapte à toi, un mode invité sans compte, et l’installation comme une vraie application.', steps: [
    ['profile', 'activities', '[data-act=setupAgain]', '🧩 Ton profil sportif', 'Réponds à quelques questions (ou « plus tard ») : sports, niveau, temps, matériel.'],
    ['settings', 'main', '[data-act=installNow]', '📲 Installer l’app', 'Elle s’ouvre en plein écran, depuis l’écran d’accueil de ton téléphone.'],
  ] },
  { v: '8.2.0', pour: 'tous', date: '2026-09-24', title: 'Plus joli, et un assistant', why: 'Un nouveau look plus léger, et un assistant qui crée la fiche d’un exercice à partir de son nom.', steps: [
    ['library', 'exercises', '[data-act=aiOpen]', '🤖 L’assistant', 'Écris le nom d’un exercice : il prépare la fiche (consignes, muscles, ce qu’il travaille). Tu vérifies avant d’enregistrer.'],
    ['settings', 'display', '.vibes', '🎨 Ton style', 'Choisis ton thème et tes couleurs.'],
  ] },
  { v: '8.3.0', pour: 'tous', date: '2026-09-27', title: 'Visite guidée immersive', why: 'Comprendre l’app en 30 secondes : elle va seule sur chaque page et montre les boutons.', steps: [
    ['settings', 'help', '[data-act=helpTour]', '🧭 Visite guidée', 'La visite va maintenant elle-même sur chaque page et te montre les boutons avec une flèche.'],
  ] },
  { v: '8.4.0', pour: 'tous', date: '2026-09-27', title: 'Nouvelle adresse, consignes à chaque série', why: 'Les consignes restent sous les yeux pendant toute la séance, et le site a une adresse courte.', steps: [
    ['', '', '', '📋 Consignes à chaque série', 'Pendant une séance, les consignes de l’exercice restent affichées à chaque série, et même pendant le repos pour préparer la suivante.'],
    ['', '', '', '🏡 Nouvelle adresse', `Le site est maintenant sur ${location.host.endsWith('.pages.dev') ? location.host : 'seances-sport.pages.dev'}. L’ancienne adresse t’y amène toute seule, avec ton compte et tes réglages.`],
    ['settings', 'help', '[data-act=newsTour]', '🆕 Revoir les nouveautés', 'Après chaque mise à jour, une petite visite comme celle-ci te montre ce qui change. Tu peux la revoir ici.'],
  ] },
  { v: '8.5.0', pour: 'tous', date: '2026-09-27', title: 'Minuteur, carnet d’escalade, programme, rappels', why: 'S’entraîner avec un coach vocal, suivre ses blocs et ses projets, tenir un programme sur plusieurs semaines.', steps: [
    ['home', 'dash', '[data-act=timerOpen]', '⏱ Minuteur', 'Suspensions 7/3, Tabata, EMOM… en plein écran, avec bips et voix.'],
    ['home', 'dash', '[data-act=goCarnet]', '🧗 Ton carnet', 'Note un bloc en 3 touchers, regarde ta pyramide, suis tes projets avec photo.'],
    ['progress', 'summary', '.streak', '🔥 Ta série', 'Les semaines d’affilée où tu tiens ton rythme. La semaine en cours ne casse jamais ta série.'],
    ['home', 'cal', '[data-act=progNew], .prog', '📆 Programme', 'Un objectif sur plusieurs semaines : 4 questions et ton calendrier se remplit.'],
    ['settings', 'notifs', '[data-change=remOn], .card h3', '🔔 Rappels', 'Choisis tes jours et ton heure : le téléphone te rappelle ta séance.'],
    ['', '', '', '🗣️ Coach vocal', 'Pendant la séance, active « Coach » : il annonce les séries, le repos et le décompte.'],
  ] },
  { v: '8.6.0', pour: 'tous', date: '2026-09-28', title: 'Ambiances, mise en page, séance sur mesure, salles, notifications', why: 'Une app à ton image (ambiances, place des éléments), des séances qui ciblent exactement ce que tu veux, ta salle et sa cotation, et toutes les nouveautés ici.', steps: [
    ['settings', 'display', '.vibes', '🎨 Ambiances', 'Chaleureux, salle de muscu, grand air, minimal, néon… L’app change complètement d’allure.'],
    ['home', 'dash', '.topicons', '✏️ À ta façon', 'Les petites icônes en haut ouvrent les fonctions. Le crayon te laisse tout déplacer, agrandir ou colorer.'],
    ['library', 'generate', '.gsecs', '🎯 Séance sur mesure', 'Choisis tes objectifs, intentions, forces, faiblesses, muscles et zones à ménager. Tu peux même écrire les tiens.'],
    ['profile', 'bMeasures', '.bodyf', '🫀 Mon corps', 'Âge, poids, forme, souffle… Les séances s’adaptent (intensité, repos, pas de sauts si besoin).'],
    ['profile', 'equipment', '[data-act=envNewGym]', '🧗 Ta salle', 'Décris ta salle : sa cotation (U1 → U8+…), ses espaces et son matériel.'],
    ['home', 'dash', '[data-act=notifOpen]', '🔔 Notifications', 'Toutes les mises à jour et leur utilité sont ici. Choisis tes notifications dans Paramètres.'],
  ] },
  { v: '8.7.0', pour: 'tous', date: '2026-09-28', title: 'Entre amis, accueil vivant, mode ordinateur, anglais', why: 'Envoie une séance par QR code, entraîne-toi à deux avec les mêmes chronos, et profite d’un accueil qui suit l’heure et la saison.', steps: [
    ['library', 'seances', '[data-act=duoJoinAsk]', '👥 À deux', 'Pendant une séance, touche « À deux » : ton partenaire scanne le code et vos chronos avancent ensemble. Ici, tu rejoins la séance d’un ami.'],
    ['', '', '', '🔗 Partage par QR code', 'Sur une séance, « Partager » puis « Lien et QR code » : ton ami scanne et garde sa propre copie.'],
    ['home', 'dash', '.hero', '🌄 Accueil vivant', 'Le ciel suit l’heure de la journée. Dans Paramètres, tu peux ajouter un décor de saison.'],
    ['settings', 'display', '[data-lang-note]', '🌍 English', 'L’app existe aussi en anglais (bêta). Sur ordinateur, le menu passe à gauche.'],
  ] },
  { v: '8.8.0', pour: 'tous', date: '2026-09-29', title: 'Ton format de séance, jusqu’à 4 h', why: 'Choisis les parties de ta séance (échauffement, technique, renfo, étirements…), leur ordre et le temps de chacune, et garde tes formats.', steps: [
    ['library', 'generate', '[data-act=gDurOther]', '⏱ Durée libre', 'Des séances de 5 min à 4 h : touche « Autre durée » et écris le nombre de minutes.'],
    ['library', 'generate', '[data-act=gFmt][data-v=custom]', '🧩 Ton format', 'Compose ta séance partie par partie, règle le temps de chacune, change l’ordre, puis garde ce format pour la prochaine fois.'],
    ['', '', '', '▶ Pendant la séance', 'Le lecteur affiche la partie en cours et le temps qu’il lui reste.'],
  ] },
  { v: '8.9.0', pour: 'tous', date: '2026-09-29', title: 'Une app plus simple à parcourir', why: 'Chaque chose a sa place : la séance du jour en premier, un seul bouton pour créer une séance, des paramètres rangés par rubrique.', steps: [
    ['home', 'dash', '.quick .qa.pri', '🎯 En premier', 'La séance du jour est tout en haut : un toucher et c’est parti.'],
    ['library', 'seances', '[data-act=newChoose]', '＋ Un seul bouton', 'Pour créer une séance : sur mesure, prête, à la main, collée, ou avec un ami. Tout est ici.'],
    ['home', 'dash', '[data-act=findOpen]', '🔍 Rechercher', 'Écris ce que tu cherches (une fonction, un réglage) : la recherche t’y emmène directement.'],
    ['settings', 'main', '.setmenu', '⚙️ Paramètres rangés', 'Une rubrique par ligne : affichage, séance, notifications, données, aide.'],
  ] },
  { v: '8.10.0', pour: 'tous', date: '2026-09-29', title: 'Des listes claires, sans barres d’onglets', why: 'Bibliothèque, Progrès et Profil prennent le format des paramètres : une rubrique par ligne, une page par rubrique. Et les notifications se cochent « vu ».', steps: [
    ['library', 'home', '.setmenu', '📚 En liste', 'La Bibliothèque s’ouvre sur une liste claire. Chaque rubrique a sa page, avec un retour.'],
    ['progress', 'summary', '.setmenu', '📈 Aller plus loin', 'Le résumé reste en haut ; historique, records et analyses sont dans la liste en dessous.'],
    ['home', 'dash', '[data-act=notifOpen]', '🔔 « ✓ Vu »', 'Coche chaque notification une fois lue : les nouvelles restent en avant, les autres se rangent plus bas.'],
  ] },
  { v: '8.11.0', pour: 'tous', date: '2026-09-29', title: 'Une loupe pour tout trouver', why: 'Écris ce que tu cherches : une fonction, un réglage, une séance ou un exercice. Et dans les paramètres, une recherche rien que pour les réglages.', steps: [
    ['home', 'dash', '.topicons [data-act=findOpen]', '🔍 Rechercher', 'Touche la loupe et écris ce que tu cherches : les résultats arrivent pendant que tu tapes, et un toucher t’y emmène.'],
    ['settings', 'main', 'input[data-input=setFind]', '⚙️ Chercher un réglage', 'Ici, la recherche ne montre que les paramètres, et le réglage trouvé est mis en lumière.'],
  ] },
  { v: '8.12.0', pour: 'tous', date: '2026-09-29', title: 'Tout se modifie, pour toi ou pour tout le monde', why: 'Exercices et séances prêtes ont un bouton « ✏️ Modifier ». Les administrateurs choisissent à chaque fois : pour eux, ou pour tous les comptes.', steps: [
    ['library', 'exercises', '#main [data-act=libInfo]', '✏️ Modifier', 'Ouvre un exercice ou une séance prête : « ✏️ Modifier » change le nom, les séries, le repos, les consignes… pour toi.'],
    ['', '', '', '🌍 Pour tout le monde', 'Si tu es administrateur, l’app te demande à chaque changement : pour toi seulement, ou pour tout le monde. Et tout s’annule en un toucher.'],
  ] },
  { v: '8.13.0', pour: 'tous', date: '2026-09-30', title: 'Tes idées pour tout le monde', why: 'Propose tes systèmes de cotation, styles, exercices, séances et formats : les administrateurs les ajoutent pour tous. Et toutes les mises à jour ont leur visite.', steps: [
    ['profile', 'climbing', '', '💡 Proposer', 'Crée ton système de cotation ou ton style, puis « 💡 Proposer à tout le monde ». Pareil pour tes exercices, tes séances et tes formats.'],
    ['settings', 'updates', '.upd', '🆕 Toutes les mises à jour', 'L’évolution de l’app depuis le début, avec une visite pour chaque mise à jour.'],
  ] },
  { v: '8.14.0', pour: 'tous', date: '2026-10-01', title: 'L’app se modifie sans code', why: 'Les administrateurs changent les textes, envoient des annonces, choisissent la mise en page pour tous, gèrent les questions, les sources et les autres administrateurs.', steps: [
    ['settings', 'admin', '.setmenu', '🛠 Modifier l’app sans code', 'Textes, annonces, mise en page pour tous, questions fréquentes et sources : tout se fait ici, sans toucher au code.'],
    ['home', 'dash', '[data-act=notifOpen]', '📣 Annonces', 'Les annonces de l’équipe arrivent dans tes notifications.'],
  ] },
  { v: '8.15.0', pour: 'tous', date: '2026-10-02', title: 'Séances multi-sports et fusion', why: 'Une séance peut mélanger plusieurs sports (renfo puis bloc…), deux séances se fusionnent en une nouvelle avec des conseils, et chacun peut demander une modification aux administrateurs.', steps: [
    ['library', 'generate', '.partrow .partact', '🧗 Un sport par partie', 'Dans le format de séance, choisis le sport de chaque partie : renfo, puis bloc, puis étirements…'],
    ['library', 'seances', '[data-act=mergeOpen]', '🔀 Fusionner des séances', 'Choisis 2 à 4 séances : l’app note le mélange, conseille l’ordre et crée une nouvelle séance. Tes séances d’origine ne changent pas.'],
    ['settings', 'news', '[data-act=ideaNew]', '💡 Proposer une amélioration', 'Une idée ou une modification ? Envoie-la : les administrateurs l’acceptent ou non, et tu reçois la réponse.'],
  ] },
  { v: '8.16.0', pour: 'tous', date: '2026-10-03', title: 'Ranger ses séances', why: 'Chaque séance a ses sports (plusieurs), son lieu et ses catégories ; « Mes séances » se filtre et se trie comme tu veux, même selon ta forme du jour.', steps: [
    ['library', 'seances', '[data-act=sfOpen]', '⇅ Trier et filtrer', 'Lieu, un ou plusieurs sports, catégories, et 10 façons de trier : selon ta forme, pas faites depuis longtemps, les plus courtes…'],
    ['library', 'seances', '.sfbar input', '🔍 Chercher', 'Tape un nom de séance ou d’exercice.'],
  ] },
  { v: '8.17.0', pour: 'tous', date: '2026-10-04', title: 'Regrouper et modifier plusieurs séances', why: 'Mes séances se regroupent par lieu, sport ou catégorie, et on peut en sélectionner plusieurs pour leur donner un lieu, une catégorie, un sport, les fusionner ou les archiver d’un coup.', steps: [
    ['library', 'seances', '[data-act=sfOpen]', '▤ Regrouper', 'Dans « ⇅ Trier », choisis « Regrouper par » : lieu, sport ou catégorie.'],
    ['library', 'seances', '[data-act=selStart]', '☑ Plusieurs à la fois', 'Coche des séances puis choisis : lieu, catégorie, sport, fusionner ou archiver.'],
  ] },
  { v: '8.18.0', pour: 'tous', date: '2026-10-05', title: 'C’est quoi, à quoi ça sert, pourquoi', why: 'Chaque séance et chaque exercice répond maintenant à trois questions simples, et tu peux écrire ton propre pourquoi.', steps: [
    ['library', 'seances', '#main .card [data-act=openSeance]', '🧐 En bref', 'Ouvre une séance : en haut, c’est quoi, à quoi elle sert et pourquoi. ✎ pour écrire ton pourquoi.'],
    ['library', 'exercises', '#main [data-act=libInfo]', '🎯 Chaque exercice', 'Touche un exercice (ou son nom dans une séance) : c’est quoi, à quoi ça sert, et pourquoi il est là.'],
  ] },
  { v: '8.19.0', pour: 'tous', date: '2026-10-06', title: 'Structurer ta séance d’escalade', why: 'Dis ce que tu veux réussir à la fin (ex. un U8 en dévers) et le temps que tu as : l’app construit toute la séance. Ou structure-la toi-même : parties, bloc ou voie, intensité, cotations, styles, et plusieurs propositions de structure.', steps: [
    ['library', 'climbplan', '.steps', '🎯 Ton objectif', 'Choisis la cotation à réussir, les styles et ton temps : échauffement sur des niveaux bien plus faciles, montée, puis essais.'],
    ['library', 'climbplan', '.steps', '🧩 À ta façon', 'Tes parties (ex. 1 h 30 bloc intense, 30 min tranquille, voie max), une structure au choix pour chacune, et « adapter à ce que j’ai fait avant ».'],
  ] },
  { v: '8.20.0', pour: 'tous', date: '2026-10-07', title: 'Surprends-moi', why: 'Dis seulement ce que tu veux (sport, temps, forme… ou rien) : l’app te prépare une séance différente de d’habitude, ou qui te fait progresser, et t’explique pourquoi. Échauffement et étirements réglables partout.', steps: [
    ['library', 'climbplan', '.steps', '🎲 Surprends-moi', 'Nouveau pour toi (styles, structures, exercices jamais faits) ou pour progresser (tes styles faibles, ton objectif).'],
  ] },
  { v: '8.21.0', pour: 'tous', date: '2026-10-08', title: 'Idées avec l’endroit, mise en page plus claire', why: 'Quand tu proposes une idée, tu peux montrer l’endroit exact à changer ; l’administrateur y va en un clic et le modifie pour tout le monde. Le mode ✏️ de mise en page explique ce qu’il fait, a un aperçu et un bouton Quitter.', steps: [
    ['settings', 'news', '[data-act=ideaNew]', '📍 Montre l’endroit', 'Écris ton idée, puis « Choisir l’endroit à changer » et touche l’élément concerné.'],
    ['home', 'dash', '.topicons [data-act=layEdit]', '✏️ Personnaliser la page', 'Choisis ce qui s’affiche et dans quel ordre, regarde l’aperçu, puis enregistre ou quitte.'],
  ] },
  { v: '8.22.0', pour: 'tous', date: '2026-10-09', title: 'Choisis combien l’app t’aide', why: 'Trois façons de créer ta séance : l’app choisit tout (et tu ajustes le temps et les exercices de chaque partie), l’app te guide (plusieurs exercices expliqués et l’ordre conseillé), ou tu composes toi-même.', steps: [
    ['library', 'climbplan', '[data-act=cpHelp][data-id=guide]', '🧭 L’app me guide', 'Pour chaque partie : des exercices expliqués (ce qu’ils travaillent, où les placer, quoi prendre pour travailler plus une chose). Tu coches.'],
    ['library', 'climbplan', '[data-act=cpHelp][data-id=free]', '✋ Je compose', 'Tes parties et tes exercices, dans tout le catalogue.'],
  ] },
  { v: '8.23.0', pour: 'tous', date: '2026-10-10', title: 'Une seule façon de créer une séance, et tes lieux', why: 'Créer une séance se fait en 5 étapes pour tous les sports : comment l’app t’aide, sport + lieu (le matériel suit), plusieurs objectifs, le format puis les exercices. Tes salles et falaises (avec secteurs) gardent tout ce que tu y as fait, et tes objectifs réussis sont enregistrés.', steps: [
    ['library', 'climbplan', '.steps', '✨ Créer une séance', 'Étape par étape : comment l’app t’aide, sport, lieu et temps, tes objectifs, le format, puis les exercices. « ‹ Retour » à chaque étape.'],
    ['profile', 'equipment', '[data-act=envNewCrag]', '📍 Mes lieux', 'Salles et falaises (avec leurs secteurs). Touche un lieu pour voir tout ce que tu y as fait.'],
    ['profile', 'goals', '.setsec', '🏆 Objectifs réussis', 'Un bouton « J’ai réussi » enregistre la perf dans ton profil et propose la suite. Tout est rangé par section, sans onglets.'],
    ['settings', 'notifs', '.card', '🔔 Notifications', 'Si tu ne reçois plus les nouveautés : « 🩺 Vérifier cet appareil » répare l’abonnement.'],
  ] },
  { v: '8.24.0', pour: 'tous', date: '2026-10-11', title: 'Tous les sports comme l’escalade', why: 'Course, natation, muscu, renfo : choisis ton sport et une performance à atteindre (10 km en 50 min, 100 kg au squat, 15 tractions…). La séance se construit comme pour une cotation : échauffement, montée, travail à l’allure ou à la charge visée, retour au calme. Chaque partie a ses structures au choix (fractionné, seuil, 5×5, EMOM…). Et tout se lit sans rien de caché, même sur un petit téléphone.', steps: [
    ['library', 'climbplan', '.steps', '🎯 Atteindre une performance', 'À l’étape « Pour quoi ? », choisis « Atteindre une performance » et écris ta cible : allures et charges sont calculées depuis tes perfs notées.'],
    ['profile', 'goals', '.kicker', '📋 Objectifs en liste', 'Plus de rangée d’onglets : tes objectifs en cours, puis les réussis et les archivés, rangés en rubriques.'],
  ] },
  { v: '8.25.0', pour: 'tous', date: '2026-10-12', title: 'Tout est regroupé, et on rattrape ce qu’on a raté', why: 'Les fonctions qui se ressemblaient sont réunies : les projets d’escalade avec les objectifs, une seule page Records et mesures, un seul Journal, Mon analyse, Mon corps et mes préférences, un Planning, un Assistant, et une seule façon de créer une séance. Si tu as raté plusieurs mises à jour, une seule visite te montre tout.', steps: [
    ['profile', 'goals', '.kicker', '📌 Projets = objectifs', 'Tes projets d’escalade sont rangés avec tes objectifs, et « Réussi » les met dans tes objectifs réussis.'],
    ['profile', 'perfs', '#main h1', '🏆 Records et mesures', 'Records des séances, mesures, maxima, pyramide et test de doigts : tout au même endroit.'],
    ['progress', 'journal', '.chips', '📝 Un seul Journal', 'Séances, blocs et voies, mesures, notes, étapes : un seul fil, avec des filtres.'],
    ['profile', 'analyse', '.setmenu', '🔎 Mon analyse', 'Capacités, tendances, pourquoi ces conseils et le Lab, réunis.'],
    ['home', 'cal', '#main h1', '📅 Planning', 'Calendrier, programme et rappels au même endroit.'],
    ['library', 'climbplan', '.steps', '✨ Une seule façon de créer une séance', '« Séance du jour », « Que faire aujourd’hui » et l’Assistant ouvrent tous cet assistant, déjà rempli.'],
  ] },
  { v: '8.26.0', pour: 'tous', date: '2026-10-13', title: 'Séances structurées et explications', why: 'Tu décides du niveau de détail de ta séance, phase par phase (bloc, pause, voie…), et chaque proposition dit pourquoi. Rien n’est appliqué sans toi.', steps: [
    ['library', 'climbplan', '.steps', '🧱 Ta structure', 'Choisis le niveau de détail (libre → très précis), découpe la séance en phases (bloc, pause, voie…) et verrouille 🔒 ce que tu imposes.'],
    ['', '', '', '💡 Pourquoi ?', 'Chaque proposition dit d’où elle vient : donnée connue, règle, déduction, ou information manquante. Les améliorations ne s’appliquent que si tu les choisis, et s’annulent.'],
    ['profile', 'goals', '#main h1', '🎯 Objectif écrit avec tes mots', 'Une fiche à relire et corriger avant d’enregistrer. Aucune cible n’est inventée ; « Comment le sais-tu ? » explique chaque point.'],
    ['library', 'common', '#main h1', '🌍 Séances partagées', 'Les séances des membres sont classées automatiquement, avec « Classée ainsi parce que… ». Le catalogue officiel reste dans 🗂 Séances prêtes.'],
  ] },
  { v: '8.27.0', pour: 'tous', date: '2026-09-30', title: 'Construire ta séance, réglage par réglage', why: 'Choisis l’objectif de ta séance et le moment où il arrive, puis règle chaque phase dans l’ordre : type, objectif, précisément, réglages du type, intensité, lieu, ce que tu ne veux pas. Tout le reste, l’app le décide et l’explique.', steps: [
    ['library', 'climbplan', '.steps', '🎯 Objectif à n’importe quel moment', 'Dans « Pour quoi ? » : quoi, précisément, et quand (début, milieu, fin, toute la séance). Tu peux ensuite le poser sur une phase précise.'],
    ['', '', '', '🔗 Une chaîne de réglages', 'Chaque phase se règle dans l’ordre, avec seulement ce qui a du sens pour son type : lieu propre, déplacement, filtres, curseurs de compromis, contraintes.'],
    ['', '', '', '🔮 Et si… ? et ✍️ Modifier en l’écrivant', 'Teste un changement (moins de temps, moins intense, autre lieu) et vois ses conséquences ; ou écris « J’ai seulement 1 h 20 » : l’app montre le plan avant d’appliquer.'],
    ['profile', 'goals', '#main h1', '🧭 Plusieurs chemins', 'Pour un objectif : très spécifique, mixte ou préparation physique, comparés. La carte des relations explique chaque lien.'],
  ] },
  { v: '8.28.0', pour: 'tous', date: '2026-10-01', title: 'Simple d’abord, précis si tu veux', why: 'Créer une séance commence par l’essentiel, déjà rempli d’après ton profil : un toucher sur « ⚡ Proposer ma séance » suffit. Ton profil comprend mieux ta condition grâce à un bilan selon tes objectifs, et le niveau d’une séance est expliqué avec des faits.', steps: [
    ['library', 'climbplan', '.steps', '⚡ L’essentiel, puis Proposer ma séance', 'Sport, lieu, temps, forme et objectif sur un seul écran, pré-remplis d’après ton profil. « ⚡ Proposer ma séance » : la séance tout de suite, avec « ✨ Faite pour toi ».'],
    ['profile', 'bilan', '#main h1', '🩺 Mon bilan physique', 'Les repères utiles pour TES objectifs, comment faire chaque test, ce que l’app en déduit, et des objectifs précis proposés depuis ta dernière valeur.'],
    ['', '', '', '🔎 Un niveau de séance factuel', 'Le niveau conseillé vient du prérequis le plus exigeant, nommé ; ce qui est connu, estimé ou inconnu est dit.'],
    ['home', 'dash', '#main', '🔁 Ce que ta séance change pour la suivante', 'Après une séance, l’accueil dit ce qui est adapté pour la prochaine : doigts à reposer, option légère, marche suivante, exercices aimés ou à éviter.'],
    ['', '', '', '💪 Des exercices à ton niveau, capacité par capacité', 'Fort en tirage mais débutant en poussée ? Chaque exercice suit ton niveau dans ce qu’il travaille.'],
  ] },
  { v: '8.29.0', pour: 'tous', date: '2026-10-01', title: 'Ta séance, tes objectifs, ta silhouette', why: 'Plusieurs sports et plusieurs lieux dans une même séance, des objectifs classés (ou sans hiérarchie) qui organisent toute la séance, tes horaires réels, une silhouette visée avec ses mensurations, et une vraie salle de sport dans l’app.', steps: [
    ['library', 'climbplan', '.steps', '🎯 Objectifs classés, structure adaptée', 'Ajoute plusieurs objectifs, classe-les (ou « ⚖️ Sans hiérarchie »), dis à quel moment faire chacun : toute la séance s’organise autour de ton n°1, et chaque choix est expliqué.'],
    ['', '', '', '🕒 Tes horaires réels', 'Salle de voie de 18:00 à 19:30, puis salle de bloc de 20:00 à 21:00 : le temps entre les deux devient le trajet, le renfo va là où il y a le matériel, et la structure finale affiche les vraies heures.'],
    ['home', 'cal', '#main h1', '📅 Heure et « Pas faite »', 'Donne une heure à chaque séance planifiée (elle part dans l’agenda du téléphone), et retire après coup une séance enregistrée par erreur.'],
    ['profile', 'bChange', '#main h1', '🪞 Ma silhouette', 'Forme en V, abdos visibles, bras, jambes… : les bons muscles en priorité, les mensurations à prendre, et tes séries par muscle dans la semaine. Rien n’est promis : l’app dit aussi ce qui ne dépend pas de l’entraînement.'],
    ['library', 'catalog', '#main h1', '🏢 La salle de sport dans l’app', 'Plus de 100 exercices en plus, chaque machine de salle, et des séances prêtes : full body machines, push / pull / jambes, haut / bas, forme en V, abdos, fessiers, cardio.'],
  ] },
  { v: '8.30.0', pour: 'tous', date: '2026-10-02', title: 'Un vrai coach, du début à la fin', why: 'Des mesures précises (masse musculaire, masse grasse, mensurations…), une forme du jour qui adapte la séance, des douleurs ménagées d’office, un planning qui s’organise tout seul autour de tes créneaux et de tes objectifs datés, des outils pour chaque sport, ton parcours (saison, lettre à toi-même, année en sport, avant / après) et une app plus accessible.', steps: [
    ['profile', 'bMeasures', '#main h1', '📏 Mesures précises', 'Masse musculaire, masse grasse, eau, mensurations complètes… avec les calculs utiles (IMC, masse maigre, rapports) et comment bien mesurer. Toujours toi par rapport à toi.'],
    ['home', 'dash', '#main', '🔋 Forme du jour', 'Un check-in de 10 secondes le matin (sommeil, énergie, courbatures, stress) : la séance du jour s’adapte, et une douleur notée est ménagée d’office.'],
    ['home', 'cal', '#main h1', '🤖 Ta semaine automatique', 'D’après tes créneaux, les horaires de tes lieux et tes événements. Un objectif daté (course, compétition) se construit à rebours, et les conflits se corrigent en un toucher.'],
    ['', '', '', '▶️ Pendant la séance', 'Dis si la série était facile ou dure : la suivante s’ajuste. « ⋯ Outils » : j’ai mal, il me reste peu de temps, note, mode nuit, remplacer un exercice. Une séance interrompue se reprend.'],
    ['profile', 'climbing', '#main h1', '🧗 Outils par sport', 'Escalade : styles, envies par site, compétition, pan maison, conditions en falaise. Muscu : disques, charge max. Course : allures. Natation : longueurs. Import GPX / TCX.'],
    ['progress', 'summary', '#main', '🌟 Mon parcours', 'Saison de 4 semaines, lettre à toi-même, ton année en sport, avant / après, rapport du mois à imprimer et photos de progrès gardées sur ton téléphone.'],
    ['settings', 'display', '#main h1', '♿ Accessibilité', 'Lecture facile, gros boutons, contraste renforcé, couleurs pour daltonisme. Et : encouragements entre partenaires, idées à voter, démo sans compte.'],
  ] },
  { v: '8.31.0', pour: 'tous', date: '2026-10-03', title: 'Ta salle, tes moments, ta séance sans limite', why: 'Ta salle de sport avec tes machines, tes moments préférés (élastiques, no foot, spray wall…) glissés au bon endroit, autant d’objectifs et de sports que tu veux, jusqu’à 5 h, et 487 séances prêtes.', steps: [
    ['library', 'gym', '#main h1', '🏋️ Ma salle de sport', 'Coche les machines de ta salle : la séance du jour n’utilise qu’elles, reprend tes charges et retient tes réglages. 🔄 si une machine est prise.'],
    ['profile', 'phases', '#main h1', '🧩 Mes phases', 'Élastiques à l’échauffement, no foot ou spray wall en fin de séance… Elles sont proposées dans « Créer une séance », adaptés à la séance du jour, avec un conseil spray wall d’après tes séances.'],
    ['library', 'climbplan', '#main h1', '✨ Créer une séance', 'Autant d’objectifs et de sports que tu veux (voie, bloc, renfo, piscine…), jusqu’à 5 h. Un seul champ « ✍️ Avec tes mots ».'],
    ['library', 'catalog', '#main h1', '📖 Carnet de séances', '487 séances prêtes : choisis ce que tu veux travailler (technique de pieds, doigts, seuil…), « Adapté à moi » ou tout le carnet.'],
  ] },
  { v:'8.32.0', pour: 'tous', date:'2026-10-04', title:'Simple à utiliser, toujours aussi riche', why:'Une interface simple par défaut, tes rendez-vous récurrents et un bilan rapide qui raconte la vraie séance.', steps:[
    ['home','cal','#main h1','Mes rendez-vous sportifs','Planifie plusieurs jours par semaine, même sans séance détaillée. Chaque occurrence a son propre bilan.'],
    ['profile','memory','#main h2','Ce que l’app a compris','Retrouve les observations, leur origine et leur confiance. Confirme ou corrige ce qui est faux.'],
  ] },
  { v:'8.32.1', pour: 'admin', date:'2026-10-04', title:'Des réglages plus faciles à trouver', why:'Une présentation plus sobre, les réglages essentiels à portée de main et des visites que tu peux passer.', steps:[
    ['settings','dTheme','[data-act=a11ySize]','Lire plus confortablement','La taille du texte se règle à un seul endroit, avec les options d’accessibilité.'],
    ['settings','help','[data-act=helpTour]','Les visites restent facultatives','Passe une visite à n’importe quelle étape. Tu peux la relancer dans Aide.'],
  ] },
  { v:'8.32.2', pour: 'admin', date:'2026-10-05', title:'Un calendrier plus fiable et un coach mieux informé', why:'Retrouve tes activités libres, corrige un bilan sans doublon et poursuis la conversation avec le coach. Les rubriques d’administration sont plus claires.', steps:[
    ['home','cal','#main h1','Le prévu et le réalisé','Une activité libre a son bilan rapide. Retire une activité ajoutée par erreur, et choisis un rappel avant ton rendez-vous si tu le souhaites.'],
    ['profile','home','.topicons','Un coach avec ton contexte','Choisis de joindre le résumé de ton profil au coach. Ses propositions peuvent préparer une séance ou ouvrir le bon écran.'],
    ['settings','main','.topicons','Organiser les pages','Organiser fonctionne depuis les sous-pages. Regarde l’aperçu, puis enregistre ou quitte. Tu retrouves la page que tu consultais.'],
  ] },
  { v:'8.32.3', pour: 'admin', date:'2026-10-05', title:'Des réglages et des actions plus fiables', why:'Les réglages de l’assistant sont accessibles au rôle Intelligence. Les options de séance et les menus d’administration restent ouverts pendant la synchronisation ; un contenu annulé reste annulé.', steps:[
    ['settings','main','','Les réponses de l’assistant','Le ton et la longueur des réponses peuvent être réglés par l’administration. Les demandes de précision, les sources vérifiées et la validation des modifications restent obligatoires.'],
  ] },
  { v:'8.32.4', pour: 'admin', date:'2026-10-05', title:'Des boutons stables pendant le chargement', why:'Dans l’administration, le chargement des modifications attend la fin d’un appui avant de changer la liste. Les raccourcis restent utilisables.', steps:[
    ['settings','main','','Administration','Les raccourcis du Studio restent à leur place pendant ton appui, même si la liste finit de charger.'],
  ] },
  { v:'8.33.0', pour: 'tous', date:'2026-10-06', title:'Des séances mieux organisées, une app à ton image', why:'Un objectif peut être travaillé dans plusieurs phases, et une phase peut servir plusieurs objectifs. Choisis ou dessine les icônes de ton compte.', steps:[
    ['library','climbplan','','Objectifs et phases','Un objectif décrit ce que tu veux améliorer. Une phase organise une partie de la séance. Vérifie leurs associations avant de générer.'],
    ['settings','display','#app-icons','Ton icône','Choisis parmi plusieurs styles ou crée ton dessin avec une base, des sports et des couleurs. Le lien d’installation prépare ce choix pour ton appareil.'],
    ['settings','display','#notification-icons','Les notifications aussi','Dans Affichage : garde l’icône de l’app ou choisis une icône de notification distincte. Certains systèmes utilisent leur propre apparence.'],
    ['settings','integrations','','Tes applications sportives','Retrouve les imports de fichiers et la connexion Strava, disponible après configuration du site. Tu vérifies chaque activité avant de l’ajouter.'],
    ['settings','main','','Des réponses plus explicites','L’assistant montre ses références ou demande une précision. Les outils manuels restent disponibles lorsqu’une réponse ne peut pas être vérifiée.'],
  ] },
  { v:'8.34.0', pour: 'tous', date:'2026-10-08', title:'Ta séance à ta façon, tes propres choix, un vrai chrono', why:'Écris ta séance comme dans un carnet, ajoute tes propres choix quand il en manque, chronomètre-toi en EMOM ou AMRAP, et retrouve pour chaque exercice comment te placer et où mettre la charge.', steps:[
    ['library','home','[data-act=newSeance]','À ta façon','« ✍️ À ma façon » : une page blanche. Écris tes exercices un par ligne (« 4 × 8 tractions repos 2 min ») : l’app comprend les nombres. Rien n’est imposé.'],
    ['home','dash','[data-act=timerOpen]','Un chrono pour tout','Chaque minute (EMOM), le plus de tours (AMRAP), pour le temps, intervalles et Tabata, compte à rebours, chronomètre : le résultat va dans ton historique. Garde tes réglages dans « ⭐ Mes chronos ».'],
    ['profile','mine','','Ajoute tes propres choix','Il manque une zone à ménager, un matériel, une envie ou une durée ? Écris-la dans « ＋ Autre… » au bout de la liste. Tes ajouts sont ici, avec ce que l’app en fait.'],
    ['library','exercises','','Des exercices bien expliqués','Pour chaque exercice : la position de départ, le mouvement, où mettre la charge, et une version plus facile ou plus dure. Et 40 exercices de plus.'],
    ['profile','activities','','Les sports que tu ne fais jamais','Marque-les « Jamais » : ils ne te sont plus proposés, et leurs exercices peuvent être masqués. Un toucher pour les remettre.'],
    ['settings','main','[data-act=installNow]','Installer, sur tous les appareils','« 📲 Installer » montre les gestes exacts pour ton téléphone ou ton ordinateur, iPhone compris.'],
  ] },
  { v:'8.34.1', pour: 'admin', date:'2026-10-09', title:'Des sauvegardes et un chrono plus sûrs', why:'Une sauvegarde se réimporte sur un autre compte, une séance supprimée se récupère, le chrono tient compte de l’écran éteint, et chaque compte garde ses brouillons sur un téléphone partagé.', steps:[
    ['settings','data','','Sauvegarde plus sûre','Ta sauvegarde se réimporte aussi sur un autre compte, avec les rendez-vous et l’historique liés à tes séances. Une séance supprimée depuis peut être récupérée : l’app te le demande.'],
    ['home','dash','[data-act=timerOpen]','Un chrono plus juste','L’EMOM dit avant de démarrer combien d’intervalles il fera. Si l’écran s’éteint, le chrono reprend au bon endroit. Seuls les efforts faits vont dans ton historique.'],
    ['settings','main','','Un téléphone pour plusieurs','Chaque compte garde ses brouillons et ses photos de progrès. Supprimer son compte les efface aussi de l’appareil.'],
  ] },
  { v:'8.34.2', pour: 'admin', date:'2026-10-10', title:'Plus simple au quotidien', why:'Après un audit complet du site, des boutons qui disent ce qu’ils font, la virgule acceptée dans les nombres et une série de petites gênes en moins.', steps:[
    ['home','dash','','Des boutons plus clairs','Une suggestion se « Prépare › » ; une séance générée se lance tout de suite avec « ▶ Lancer maintenant », en haut. Les raccourcis s’appellent « Décrire mon envie » et « Sport et durée ».'],
    ['profile','bMeasures','','La virgule est comprise','« 72,5 » kg ou « 32,5 » cm sont bien enregistrés : avant, la virgule était effacée sans prévenir.'],
    ['home','dash','','Moins de petites gênes','Le menu se ferme quand on touche la page où l’on est, un message ne s’efface plus aussitôt, un ressenti non donné ne compte plus comme « 1 », et l’icône du calendrier n’affiche plus « 17 juillet ».'],
  ] },
  { v:'8.35.0', pour: 'tous', date:'2026-10-10', title:'Tes phases, tes étirements, des sources', why:'Tes propres phases dans le profil, une séance d’étirement préparée pour toi, des objectifs en deux temps, des sources citées partout et une seule interface, plus simple.', steps:[
    ['profile','phases','','Tes phases à toi','« ＋ Ajouter une phase » : échauffement aux élastiques, spray wall, no foot… Quand tu crées une séance de ce sport, l’app te les propose ; un toucher les ajoute. Une phase peut n’avoir aucun exercice, juste une consigne.'],
    ['library','stretch','','Des étirements faits pour toi','Choisis la séance, les zones, le lieu et le matériel, quand t’étirer et combien de temps : l’app prépare la séance d’étirement. À la fin de ta séance, « Dans 15 min » la programme dans ton calendrier.'],
    ['library','climbplan','','Tu choisis ce que tu règles','À l’étape 1, coche ce que tu veux choisir toi-même (phases, durées, objectifs…) ; l’app propose le reste. À la fin, retire un exercice (✕) ou une phase sans revenir en arrière.'],
    ['profile','goals','[data-act=goalNew]','Des objectifs plus simples','« ＋ Ajouter un objectif » : dis ce que tu veux en un toucher, puis deux ou trois choix. La cible part de ta dernière valeur notée.'],
    ['library','exercises','','Des sources pour chaque conseil','« 📚 Sources » montre les études et les sites d’où viennent les conseils, avec leur icône. « 🎯 Voir le passage » ouvre la source à la phrase exacte.'],
    ['settings','main','','Une capture d’écran pour expliquer','En signalant un bug ou en proposant une amélioration, joins une capture d’écran : seuls les administrateurs la voient.'],
  ] },
  { v:'8.36.0', pour: 'tous', date:'2026-12-11', title:'Plus simple et mieux rangé', why:'Le site est rangé comme le Livre de recettes, une séance démarre en deux touchers, et l’app vérifie tes séances avec des repères publiés.', steps:[
    ['home','dash','.express','⚡ Séance express','Touche ton sport puis « Commencer » : la séance démarre. Durée et lieu sont ceux de ta dernière fois ; « Refaire ma dernière séance » la relance.'],
    ['','','','🧭 Tout est rangé autrement','En bas : Accueil, Séances, Progrès, Profil. En haut à droite, ⚙️ avec ton nom : les Paramètres et ton compte. En haut à gauche, « ? » : nouveautés et aide.'],
    ['library','climbplan','','🎯 Le but du jour','En créant une séance, choisis d’abord le sport, le but du jour (force, endurance…), la durée et ta forme. Le reste est dans « Autres sports, lieux et horaires ».'],
    ['','','','🔎 Vérifier ma séance','Sur chaque séance : l’app contrôle l’échauffement, l’ordre des exercices, les repos et les hausses de durée en course, avec la source de chaque conseil. Sans IA.'],
    ['','','','🍽️ Manger et boire','Sur chaque séance et à la fin : des repères pour avant et après, calculés avec ton poids s’il est noté. Ce n’est pas un avis médical.'],
    ['','','','🏃 Quatre sports','Escalade, course, renforcement et musculation. La natation et les sports libres sont masqués, rien n’est supprimé : Profil › Mes sports › « Afficher aussi ».'],
  ] },
  { v:'8.37.0', pour: 'tous', date:'2026-12-11', title:'Mises à jour toutes seules, réglages bien rangés', why:'L’app se met à jour seule, sans jamais couper une séance. Les réglages sont rangés sans doublon, les séances longues tiennent vraiment leur durée.', steps:[
    ['','','','🔄 Mises à jour automatiques','Plus de bouton à toucher : l’app se met à jour seule, au calme, jamais pendant une séance ou une saisie.'],
    ['settings','display','#main h1','🎨 Affichage réorganisé','Clair ou sombre d’abord, puis taille du texte, couleurs, aide et unités (kg ou lb, allure ou vitesse). Le reste est replié avec un titre qui dit ce qu’il contient.'],
    ['profile','home','.kicker','🗂️ Profil en trois groupes','Mon entraînement, Mon corps et mes résultats, Mes réponses et mon partage : tout est visible, rien de caché.'],
    ['','','','⏱️ Séances qui tiennent leur durée','Une séance de 90 minutes dure vraiment 90 minutes, et aucun exercice n’est répété dans l’échauffement ou le retour au calme.'],
    ['profile','analyse','#about-me','🔎 Ce que le site sait de moi','Dans Profil › Ce que l’app sait de moi : un résumé clair de ce que le site garde sur toi, et où le changer.'],
  ] },
  { v:'8.38.0', pour: 'tous', date:'2026-12-11', title:'« Proposer ma séance » tient vraiment ta durée', why:'450 vraies séances créées avec le bouton « ⚡ Proposer ma séance » : chacune tient maintenant la durée choisie, sans exercice répété.', steps:[
    ['library','climbplan','','⏱️ La durée choisie est tenue','Muscu, renfo, course ou escalade, avec ou sans but : une séance de 90 minutes dure environ 90 minutes. Le mouvement principal garde ses séries ; le temps qui reste est rempli par des exercices complémentaires, de la course facile ou du volume de grimpe facile, et l’app te dit pourquoi.'],
    ['','','','🔁 Plus d’exercice en double','Un exercice déjà fait plus tôt dans la séance n’est plus reproposé dans une autre phase.'],
    ['','','','⏳ Séances courtes plus justes','Sur 20 minutes, les blocs au seuil, les 4×4 ou les voies dures sont raccourcis pour tenir dans le temps.'],
  ] },
  { v:'8.39.0', pour: 'tous', date:'2026-12-11', title:'Encore plus de séances essayées', why:'708 séances créées et vérifiées : deux sports dans une séance, ta forme du jour, la séance express et la surprise tiennent la durée choisie.', steps:[
    ['','','','😴 Même fatigué','Une longue séance de muscu quand tu es épuisé tient sa durée : les exercices restent légers, avec une série de plus si besoin.'],
    ['','','','🎲 Surprise courte','La surprise d’escalade marche aussi sur 20 ou 30 minutes (avant, elle durait au moins 40 minutes).'],
  ] },
  { v:'8.40.0', pour: 'tous', date:'2026-12-11', title:'Objectifs chiffrés et cotations : la durée est tenue', why:'1 209 séances créées et vérifiées : avec un objectif chiffré ou une cotation à réussir, la séance tient aussi la durée choisie.', steps:[
    ['','','','🎯 Cotation en 20 ou 30 minutes','« Réussir un bloc ou une voie » marche aussi sur une séance courte : échauffement, montée rapide, essais.'],
    ['','','','🏃 Test de 12 minutes depuis le renfo','Un objectif de course choisi en renfo ou au poids du corps se prépare en courant, dans le temps choisi.'],
  ] },
  { v:'8.41.0', pour: 'tous', date:'2026-12-11', title:'Des boutons qui disent où ils mènent', why:'Plus aucun bouton fourre-tout : chaque bouton dit où il mène.', steps:[
    ['library','climbplan','','🎯 Objectifs détaillés','En créant une séance, « 🎯 Objectifs détaillés › » ouvre le choix précis de tes objectifs.'],
  ] },
  { v:'8.42.0', pour: 'tous', date:'2026-12-11', title:'Un site mieux rangé, qui te guide', why:'Tout est rangé en grandes rubriques visibles, rien à dérouler pour savoir ce qu’il y a dedans, et l’app te guide pour trouver ton objectif.', steps:[
    ['home','dash','[data-start-guide]','✅ Pour commencer','4 étapes qui se cochent toutes seules : ton profil, ton objectif, ta première séance, puis la faire.'],
    ['library','home','[data-act=newChoose]','📚 Séances','« Créer une séance » en tête, puis trois rubriques visibles : tes séances, les séances prêtes, les exercices.'],
    ['profile','goals','[data-act=goalFinder]','🧭 Trouver mon objectif','3 étapes : ce que tu veux, ton point de départ, puis des objectifs calculés depuis tes valeurs.'],
    ['','','','❔ Les bulles « ? »','À côté de certains titres, un « ? » explique en une phrase à quoi ça sert. Niveau d’aide « Aucun » les retire.'],
  ] },
  { v:'8.54.0', pour: 'tous', date:'2026-12-18', title:'Progrès et Séances rangés en 3 groupes, un carnet plus simple', why:'Progrès montrait 11 cartes au même niveau, et le carnet annonçait 513 séances mais en montrait 132. Maintenant : 3 groupes clairs, et le carnet te demande d’abord ton sport puis ton niveau.', steps:[
    ['progress','summary','[data-progress-group]','📈 Progrès en 3 groupes','Mon suivi (journal, records, avant / après, photos) · Comprendre (bilan, analyse) · Me motiver (saison, lettre, année, rapport).'],
    ['library','home','[data-library-group]','📚 Séances en 3 groupes','Mes séances · Trouver une séance (carnet, séances partagées, recherche) · Exercices et étirements.'],
    ['library','catalog','[data-cat-count]','📖 Le carnet, pas à pas','D’abord ton sport, puis ton niveau, puis la liste. Un seul nombre : les séances pour toi, sur le total. Les filtres sont dans « 🔎 Filtres ».'],
  ] },
  { v:'8.53.0', pour: 'tous', date:'2026-12-17', title:'Affichage et Mon corps rangés en rubriques', why:'Ces deux pages montraient tout d’un coup (28 et 43 boutons). Maintenant chaque page montre quelques rubriques claires, et chaque rubrique a sa page.', steps:[
    ['settings','display','#main .setmenu','🎨 Affichage en 6 rubriques','Clair ou sombre et taille du texte · Accessibilité · Couleurs et ambiance · Aide et unités · Pendant la séance · Organiser mes écrans. Rien n’a disparu.'],
    ['profile','body','#main .setmenu','🫀 Mon corps en 5 rubriques','Mes mesures · Ma forme · Ce que je veux changer · Mes préférences · Douleurs à ménager. Tes réponses déjà enregistrées ne changent pas.'],
  ] },
  { v:'8.52.0', pour: 'tous', date:'2026-12-17', title:'Un seul bouton pour créer une séance, un accueil plus court', why:'Créer une séance avait six noms différents et pas le même choix selon la page. Maintenant : un bouton, le même choix partout, rangé en 4 groupes.', steps:[
    ['home','dash','[data-home-block=create] [data-act=newChoose]','＋ Créer une séance','Le même bouton sur l’Accueil, dans Séances et dans le Journal. Il ouvre toujours le même choix : Vite, Avec l’app, Partir d’une séance, Moi-même.'],
    ['','','','⚡ Séance express','Elle est dans « ＋ Créer une séance » › Vite, avec la séance du jour.'],
    ['home','dash','[data-home-block=shortcuts]','🏠 Un accueil plus court','Au plus 7 blocs : ta prochaine séance, créer une séance, tes raccourcis. Le reste est dans « Tout l’accueil ».'],
  ] },
  { v:'8.51.0', pour: 'admin', date:'2026-12-17', title:'Mises en ligne approuvées par l’administrateur', why:'Le site ne change plus tout seul : l’administrateur approuve chaque mise en ligne (dans Paramètres › Administration, ouvre Données et sauvegardes, puis Mises en ligne).', steps:[
    ['','','','🚀 Mises en ligne','Réservé à l’administrateur : il voit les mises à jour prêtes, les met en ligne ou les annule.'],
  ] },
  { v:'8.50.0', pour: 'tous', date:'2026-12-17', title:'Ton corps en livres et en pouces, un assistant bien nommé', why:'Les petits détails trouvés au contrôle final sont corrigés.', steps:[
    ['profile','bMeasures','','⚖️ Poids et taille dans ton unité','Avec « Livres et miles », Mon corps se remplit en livres et en pouces ; l’autre unité est rappelée juste dessous.'],
    ['','','header.top [data-act=coachOpen]','💬 « Assistant » écrit en haut','Le bouton 💬 en haut de chaque page porte maintenant son nom : Assistant.'],
    ['','','','🗣️ Un seul nom','La fenêtre d’aide s’appelle partout « l’assistant » (le « coach vocal » des séances garde son nom).'],
  ] },
  { v:'8.49.0', pour: 'tous', date:'2026-12-17', title:'Des séances mieux sourcées, l’IA pour les comptes vérifiés', why:'Les séances prêtes suivent la recommandation la plus récente de l’ACSM (2026), et le site se protège mieux des robots.', steps:[
    ['','','','📚 Séances mises à jour','Les séances de musculation et de renforcement citent maintenant la recommandation ACSM de 2026 (elle remplace celle de 2009) : charges lourdes en début de séance, 2 à 3 séries par exercice suffisent déjà.'],
    ['','','','🏋️ Disques en livres','Avec « Livres et miles », le calcul des disques peut utiliser des disques de 45, 35, 25, 10, 5 et 2,5 lb (case à cocher).'],
    ['','','','🔒 Ton profil reste chez toi','La case « Envoyer à l’assistant le résumé de mon profil » est décochée au départ ; un choix déjà fait est gardé.'],
    ['','','','✉️ L’IA pour les comptes vérifiés','L’assistant IA est réservé aux comptes dont l’adresse e-mail est vérifiée. La vérification par e-mail n’est pas encore en service : l’aide de l’app et les formulaires restent disponibles.'],
  ] },
  { v:'8.48.0', pour: 'tous', date:'2026-12-17', title:'L’assistant répond d’abord avec l’aide de l’app', why:'Pour les questions sur l’app, une réponse sûre et immédiate vaut mieux qu’une IA : l’aide répond d’abord, sans IA et même sans internet.', steps:[
    ['home','dash','header.top [data-act=coachOpen]','📖 L’aide de l’app d’abord','Pose ta question à l’assistant : il cherche d’abord dans l’aide de l’app, cite la question d’où vient la réponse et te propose le bouton pour y aller. Ça marche aussi sans compte et sans internet.'],
    ['','','','🤖 L’IA ensuite, si tu veux','Avec un compte, « Demander quand même à l’assistant IA » pose la question à l’IA de Cloudflare (gratuite). Si l’IA est indisponible ou si tu as posé beaucoup de questions, l’app te dit combien de temps attendre et l’aide reste là.'],
  ] },
  { v:'8.47.0', pour: 'tous', date:'2026-12-17', title:'L’assistant partout, des réglages qui tiennent', why:'La vérification du site a trouvé des réglages oubliés et des petits défauts de lecture : c’est corrigé.', steps:[
    ['home','dash','header.top [data-act=coachOpen]','💬 L’assistant en haut de chaque page','Le bouton 💬 Assistant est toujours au même endroit, en haut de l’écran.'],
    ['settings','session','input[name=keepAwake]','💡 Écran allumé','Pendant une séance et pendant le chrono, l’écran reste allumé (réglage activé au départ ; tu peux le désactiver ici).'],
    ['','','','⚖️ Livres et miles','Les records se notent en lb si tu as choisi « Livres et miles », et les exemples de l’aide donnent aussi les lb ou les miles.'],
    ['settings','dTheme','','🌗 Le thème de ton téléphone','Si tu n’as pas choisi de thème, l’app prend celui de ton téléphone (clair ou sombre) et le suit. Un thème déjà choisi est gardé.'],
    ['','','','👆 Plus facile à toucher','Les « Voir les autres séances » et « Comment … » sont plus grands, et les couleurs d’état se lisent mieux en clair.'],
  ] },
  { v:'8.46.0', pour: 'tous', date:'2026-12-17', title:'Chaque chose à un seul endroit', why:'La vérification du site a trouvé des pages en double et des noms qui prêtaient à confusion : tout est rangé, et les anciennes adresses mènent au bon endroit.', steps:[
    ['progress','summary','#main h1','📈 Tous tes progrès dans Progrès','Records et mesures, Mon bilan physique et Mon analyse sont maintenant dans Progrès (avant : dans Profil).'],
    ['library','phases','#main h1','🧩 Mes phases dans Séances','Tes phases de séance sont rangées avec tes séances.'],
    ['profile','activities','[data-act=setupAgain]','🏅 Mes sports','Le questionnaire de ton profil sportif est en haut de Mes sports.'],
    ['','','','🏷️ Des noms plus clairs','« Nouveautés et aide », « Séances partagées », « Mon profil public », « Inviter quelqu’un » : un nom par chose.'],
  ] },
  { v:'8.45.0', pour: 'tous', date:'2026-12-17', title:'Des séances prêtes plus justes, des sources plus sûres', why:'La vérification du site a relu les séances prêtes et leurs sources : échauffement, retour au calme, ordre et niveau sont corrigés.', steps:[
    ['','','','🔥 Échauffement et retour au calme','Les séances de course et de nage comptent leur mise en route comme un échauffement, et les séances écrites de 40 min et plus finissent par un retour au calme.'],
    ['','','','🧗 Le plus dur d’abord','Dans les séances prêtes, le travail des doigts passe avant l’endurance, et une séance ne demande jamais plus de 12 séries au même muscle.'],
    ['','','','🎚️ Niveau juste','Aucune séance prête ne contient un exercice plus difficile que son niveau annoncé.'],
    ['','','','📚 Sources','Les études citées renvoient à PubMed ou à l’éditeur ; la règle des séries cite la position ACSM 2026, qui remplace celle de 2009.'],
  ] },
  { v:'8.44.0', pour: 'tous', date:'2026-12-17', title:'Plus lisible, et tes unités partout', why:'Une vérification complète du site a trouvé des textes trop pâles, des poids restés en kg et des durées fausses : c’est corrigé.', steps:[
    ['','','','🎨 Thème clair plus lisible','La couleur Or et les couleurs que tu choisis sont un peu plus foncées en thème clair : les textes se lisent bien partout.'],
    ['','','','⚖️ Livres et miles','Si tu as choisi « Livres et miles », ton poids, tes records et ta pesée sont maintenant en lb.'],
    ['','','','⏱️ Durées justes','31 séances prêtes annonçaient une durée trop différente de leur déroulé : la durée affichée est maintenant la vraie.'],
    ['','','','⚕️ Avertissement visible','Le Coach, le Carnet de séances, les Meilleures séances et ton Bilan rappellent que ce sont des conseils généraux, pas un avis médical.'],
  ] },
  { v:'8.43.0', pour: 'tous', date:'2026-12-12', title:'Organiser une page en la touchant', why:'Pour réorganiser une page, tu vois maintenant ses vrais blocs et tu les fais glisser au doigt.', steps:[
    ['','','','🧩 Organiser une page','Bouton ✏️ « Organiser » en haut d’une page : tu vois ses vrais blocs. Pose le doigt sur ⠿ et fais glisser un bloc à sa place ; choisis Grand, Petite icône ou Masqué, et sa couleur.'],
  ] },
  { v:'8.55.0', pour: 'tous', date:'2026-12-23', title:'Des mises à jour regroupées, seulement les vrais changements', why:'Tu vois maintenant de grosses mises à jour, avec seulement ce qui change vraiment pour toi depuis ta dernière visite. Les petites corrections n’y sont plus.', steps:[
    ['settings','updates','#main h1','🆕 Toutes les mises à jour','Des grosses mises à jour de 7 points au plus, la plus récente en premier, avec ce que tu n’as pas encore vu en haut.'],
    ['','','','🧭 Une visite par mise à jour','Chaque grosse mise à jour a sa visite, qui te montre à l’écran ce qui a changé.'],
  ] },
  { v:'8.56.0', pour: 'admin', date:'2026-12-23', title:'Le Plan du site, pour réfléchir à ce qui change', why:'Une carte par page et par fonction du site, pour proposer des ajouts, les ranger et suivre leur avancement, sans rien changer au vrai site.', steps:[
    ['','','','🗺️ Plan du site','Administration › Modifier le site › Plan du site : renomme, range, donne un état et une note à chaque page. Rien ne change le vrai site.'],
  ] },
  { v:'8.57.0', pour: 'admin', date:'2026-12-23', title:'Modifier le site et commenter sur chaque page', why:'Un bouton ✏️ sur chaque page, y compris une séance et la séance en cours, pour laisser un commentaire ou modifier les textes.', steps:[
    ['','','','✏️ Modifier le site partout','Le bouton ✏️ ouvre un menu : commentaire sur cette page, mes commentaires, textes, mise en page, Plan du site.'],
  ] },
  { v:'8.58.0', pour: 'admin', date:'2026-12-23', title:'L’administration marche sans réseau', why:'Le Plan du site et tes commentaires restent sur le téléphone sans réseau, puis partent au retour du réseau.', steps:[
    ['','','','📴 Sans réseau','Ce que tu écris dans le Plan du site ou en commentaire est gardé sur l’appareil, puis envoyé quand le réseau revient.'],
  ] },
  { v:'8.60.0', pour: 'admin', date:'2026-12-23', title:'Le numéro de version s’affiche dans les mises à jour', why:'Le bandeau de mise à jour, « Quoi de neuf ? » et la page des nouveautés montrent le numéro de version. La page « Mises en ligne » donne les liens GitHub vers les demandes et les tests.', steps:[
    ['','','','🔢 Numéro de version','Chaque mise à jour affiche maintenant son numéro, par exemple « version 8.60.0 ».'],
  ] },
  { v:'8.61.0', pour: 'tous', date:'2026-12-23', title:'Planning, Séance sur mesure, Pas à pas et Étirements plus courts', why:'Ces 4 écrans montraient jusqu’à 40 choix d’un coup. Maintenant : des petits groupes de 7 choix au plus, et « ＋ autres » pour voir la suite.', steps:[
    ['library','stretch','#main [data-choice-group=zones-haut]','🧘 Étirements','Les zones sont en deux groupes : haut du corps, puis tronc et jambes.'],
    ['library','generate','#main [data-choice-group=travailler]','🎯 Séance sur mesure','Les longues listes montrent 6 choix ; « ＋ autres » montre la suite. Ce que tu as choisi reste toujours en tête.'],
  ] },
  { v:'8.62.0', pour: 'admin', date:'2026-12-23', title:'Plan du site : zone à défilement déclarée', why:'La zone du tableau du Plan se déroule dans son cadre ; le contrôle des pages le sait maintenant.', steps:[
    ['','','','🗺️ Plan du site','Le tableau se déroule dans son cadre, sans sortir de l’écran.'],
  ] },
  { v:'8.63.0', pour: 'admin', date:'2026-12-23', title:'Modifier le site : idées en deux touches et plan sur téléphone', why:'Une idée se note en deux touches depuis ✏️ et devient une carte du Plan ; sur téléphone la fiche du plan reste en bas et le tableau se zoome à deux doigts.', steps:[
    ['','','','💡 Idée en deux touches','Touche ✏️, écris ton idée et « Noter ». Dans « Mes commentaires », « En faire une carte du Plan » l’ajoute au Plan.'],
  ] },
  { v:'8.64.0', pour: 'admin', date:'2026-12-23', title:'Plan du site : copies datées, comparaison et cartes déplaçables', why:'Garde jusqu’à 5 copies du plan, compare-les avec le plan actuel, reviens en arrière ; glisse les cartes du tableau (à la souris, ou au doigt avec « Déplacer les cartes »).', steps:[
    ['','','','💾 Copies du plan','Dans le Plan, « Garder une copie maintenant », puis « Comparer » ou « Revenir à cette copie ».'],
  ] },
  { v:'8.65.0', pour: 'admin', date:'2026-12-23', title:'Le site admin', why:'Un bouton des Paramètres ouvre le site avec les réglages par défaut ; ✏️ est dans la barre du haut de chaque page, et le Plan permet d’entrer dans une page puis d’en revenir.', steps:[
    ['settings','main','[data-site-admin]','🛠️ Site admin','Touche ✏️ en haut de n’importe quelle page pour la modifier, ✕ pour quitter. Le Plan du site est juste en dessous.'],
  ] },
  { v:'8.66.0', pour: 'tous', date:'2026-12-23', title:'12 couleurs avec leur nom', why:'Choisir sa couleur est plus simple : 12 couleurs avec leur nom, les chaudes puis les fraîches. Et un bouton ramène l’affichage d’origine.', steps:[
    ['settings','dColors','#main .palette','🎨 12 couleurs','Touche une couleur : tout le site la prend. Pour tout remettre : Affichage › Clair ou sombre et taille du texte, tout en bas.'],
  ] },
  { v:'8.67.0', pour: 'tous', date:'2026-12-24', title:'Les mots du sport expliqués, des dessins au trait', why:'Les mots difficiles s’expliquent d’un toucher, les mesures sont toujours dans deux unités, et les émojis ont laissé la place à des dessins au trait.', steps:[
    ['settings','dColors','[data-choice-group=dessins]','✏️ Des dessins au trait','Les petits dessins sont au trait partout. Tu préférais les émojis ? Le choix est ici, « Petits dessins ».'],
    ['settings','dHelp','input[name=mots]','📖 Mots expliqués','Un mot souligné, comme « gainage » ou « arquée », s’explique quand tu le touches : le geste, et d’où vient l’explication.'],
  ] },
  { v:'8.67.1', pour: 'admin', date:'2026-12-25', title:'Voir les tests en cours, choisir plusieurs versions d’une idée', why:'Un lien par test en cours là où tu mets le site à jour, et un questionnaire d’idées plus clair. La recherche a un nom pour les lecteurs d’écran, et la fenêtre « Mots du sport » se ferme quand tu changes de page.', steps:[
    ['','','','🚀 Tests en cours','Dans l’administration, page « Mises en ligne » : chaque test a son lien et son résultat.'],
  ] },
  { v:'8.68.0', pour: 'tous', date:'2026-12-25', title:'Le planning à ta mesure, ce qui est fatigué, rendez-vous à plusieurs', why:'Le planning se regarde sur une semaine, un mois ou plusieurs semaines. Une carte dit ce qui est encore fatigué. Tu peux noter un bloc pendant la séance, décaler une séance manquée et proposer un moment aux partenaires. La natation est masquée pour l’instant (elle revient d’un toucher dans Profil).', steps:[
    ['home','cal','[data-act=calRange][data-v=week]','📅 Une semaine, un mois, plusieurs semaines','Choisis combien de temps tu regardes. « Plusieurs semaines » se règle selon ton objectif.'],
    ['profile','bPain','#fatcard','🧍 Ce qui est encore fatigué','Depuis quand chaque zone a travaillé : doigts, épaules, coudes, dos et ventre, jambes. Un repère, pas un avis médical.'],
    ['profile','climbing','','🧗 Dans le Carnet d’escalade','Tes blocs qui vont disparaître, le test d’endurance des doigts, la comparaison de deux essais et la lecture de voie sont dans le Carnet.'],
  ] },
  { v:'8.69.0', pour: 'admin', date:'2026-12-25', title:'Modifier le site : réglages, textes et schémas', why:'Tu peux poser sur une page autre chose qu’un bouton, et choisir pour qui : tout le monde, des rôles, des personnes.', steps:[
    ['settings','main','[data-act=siteEnter]','✏️ Réglage, texte, schéma','Administrateur : dans « Modifier le site », ajoute un réglage, un texte ou un schéma sur la page, pour les personnes que tu nommes.'],
  ] },
  { v:'8.70.0', pour: 'tous', date:'2026-12-25', title:'À ma façon, et le sport avec la cuisine', why:'Le site prend ta main : tes dessins, ton écriture, tes photos. Et ta journée montre le sport et la cuisine ensemble.', steps:[
    ['settings','dMien','#main h1','✏️ À ma façon','Redessine les petits dessins au doigt, écris avec ton écriture, cadre tes photos, mets les boutons sous ton pouce. Tout se remet comme avant quand tu veux.'],
    ['home','jour','#main h1','🕒 Ma journée','Tes séances et ta cuisine du jour ensemble. L’app te prévient si deux choses se chevauchent.'],
    ['progress','annee','#main h1','🖼️ Mon année en affiche','Ton année de sport sur une affiche à imprimer ou à offrir.'],
  ] },
  { v:'8.71.0', pour: 'tous', date:'2026-12-25', title:'Un nouveau style, et des boutons plus faciles à toucher', why:'Le site prend l’allure d’un carnet de montagne, avec une carte en fond. Les boutons sont plus grands et mieux rangés. L’ancien style reste disponible : « Sobre ».', steps:[
    ['settings','dColors','[data-choice-group=vibe]','🗺️ Carnet de montagne','Des titres de carnet et une carte en fond. Tu préfères un fond uni ? Choisis « Sobre » ici.'],
    ['home','dash','[data-home-block=create]','📚 Trouver sans rien remplir','Une séance toute prête ou un programme, en un toucher depuis l’accueil. Les questions sur toi sont facultatives, tout en bas.'],
    ['library','seances','','▶️ Une séance en un geste','« Lancer » est en premier, sur toute la largeur. « Ouvrir », « Planifier », « Adapter » et « À plusieurs » sont rangés dessous.'],
  ] },
  { v:'8.72.0', pour: 'admin', date:'2026-12-25', title:'Ranger une page dans un autre menu', why:'Dans le Plan du site, une page peut vraiment changer de menu : d’abord en essai pour toi seul, puis pour tous, et tu peux annuler.', steps:[
    ['settings','main','[data-act=siteEnter]','🔀 Ranger dans un autre menu','Administrateur : dans « Plan du site », ouvre une page (par exemple Objectifs) puis « Ranger dans un autre menu ». L’ancienne adresse marche toujours.'],
  ] },
  { v:'8.73.0', pour: 'tous', date:'2026-12-25', title:'Profil et progrès : tout au même endroit', why:'L’onglet Progrès n’existe plus. Chaque sujet de ton profil contient sa progression : objectifs, corps, sports. Tes anciennes données et les anciennes adresses fonctionnent toujours.', steps:[
    ['profile','home','#main h1','👤 Profil et progrès','Un sujet par rubrique, et tout ce qui s’y rapporte dedans : objectifs et entraînement, mon corps, mes sports, mes conseils.'],
    ['profile','training','#main h1','🏋️ Mon entraînement','Ta série, tes chiffres et tes badges sont ici, avec le journal juste à côté.'],
    ] },
  { v:'8.74.0', pour: 'tous', date:'2026-12-25', title:'Mes repères, mon matériel, mon coach', why:'Neuf petites aides, toutes à la demande : tu les ignores si tu veux juste trouver une séance.', steps:[
    ['profile','climbing','#reperes','🧭 Mes repères','Mes salles, gauche et droite, mes doigts en % du poids, une contrainte au sort, le monde dans ma salle. Chaque bouton ouvre une feuille ; rien ne s’affiche tout seul.'],
    ['profile','equipment','#gear','🧵 Mon matériel','Une fiche par objet : son âge, ses sorties, « Contrôlé ». L’app ne fixe jamais de date limite : c’est la notice du fabricant qui fait foi.'],
  ] },
  { v:'8.75.0', pour: 'admin', date:'2026-12-25', title:'Mots « Profil et progrès » partout', why:'Petits textes corrigés après le regroupement de Progrès et Profil.', steps:[] },
  { v:'8.76.0', pour: 'tous', date:'2026-12-25', title:'Trouver une séance plus vite', why:'« Carnet de séances » s’appelle maintenant « Séances toutes prêtes », pour ne plus le confondre avec ton carnet d’escalade. Si tu n’as pas encore de séance à toi, elles sont en premier.', steps:[
    ['library','home','[data-act=libSub][data-id=catalog]','📖 Séances toutes prêtes','Choisis un sport, un niveau, puis lance. Rien à remplir avant.'],
  ] },
  { v:'8.77.0', pour: 'tous', date:'2026-12-25', title:'Profil plus court, courbes à la demande', why:'Les courbes de ton profil s’ouvrent seulement si tu les demandes : le dernier chiffre d’abord.', steps:[
    ['profile','bMeasures','#main h1','📈 Voir la courbe','Le dernier poids d’abord ; la courbe s’ouvre d’un toucher.'],
  ] },
  { v:'8.77.1', pour: 'admin', date:'2026-12-25', title:'Un ancien lien ouvre toujours la bonne page', why:'Les pages d’administration ne relisent plus les mêmes données à chaque dessin. Un ancien lien de Progrès, par exemple Records, pouvait ouvrir « Mon entraînement » si la page se redessinait au même moment.', steps:[
    ['profile','perfs','','🔗 Anciens liens réparés','Un ancien lien vers Records mène toujours ici.'],
  ] },
  { v:'8.78.0', pour: 'admin', date:'2026-12-26', title:'Touche ✏️, puis un élément : tes outils sont autour', why:'Plus de menu à choisir avant. Dans le site admin, ton affichage (thème, couleurs, texte) reste le tien. Retouche ✏️ pour finir.', steps:[
    ['settings','display','#main h1','✏️ Modifier la page où tu es','Dans le site admin, touche ✏️ en haut, puis un élément. Le cercle sert à choisir qui y a accès, supprimer (tu pourras le remettre), monter, descendre ou changer le texte. Dans Affichage et dans les autres pages à rubriques, il choisit pour tous : tout sur une page à dérouler, bandeau ou liste. Une rubrique supprimée se remet depuis la page. Sur toutes les pages, tu peux aussi déplacer ou supprimer une carte.'],
  ] },
  { v:'8.79.0', pour: 'tous', date:'2026-12-26', title:'Des pages plus courtes, et tes séances sur papier', why:'Le plus important d’abord : le détail s’ouvre d’un toucher. Rien n’a été enlevé.', steps:[
    ['profile','bilan','#main h1','📖 Tout s’ouvre à la demande','Bilan, records, cotations, mémoire, carte des capacités et partage sont repliés. Le journal montre 20 entrées, puis la suite.'],
    ['library','home','#main h1','🖨️ Imprimer ou dicter','Ouvre une séance à toi : tu peux l’imprimer pour l’emporter. Dans tes notes, un micro écrit ce que tu dis, si ton téléphone le permet.'],
    ['profile','climbing','#plus-escalade','🪢 Contrôle à deux','À activer si tu veux. Avant une voie en corde, un seul bouton : « J’ai vérifié ».'],
  ] },
  { v:'8.80.0', pour: 'tous', date:'2026-12-27', title:'Les derniers détails de tes idées', why:'Tes idées sont complétées. Tout s’ouvre à la demande ; rien n’est coché d’avance.', steps:[
    ['profile','climbing','#main h1','🧗 Un côté plus faible, une salle, un partenaire','Compare tes deux côtés avec un petit test. Compare tes salles. Si tu le veux, partage l’affluence de ta salle avec les autres, sans ton nom.'],
    ['settings','display','#main h1','👆 « Tirer la page »','Un geste au choix, à activer si tu veux, dans « À ma façon ». « Mon avis » est un petit questionnaire, seulement si tu l’ouvres.'],
  ] },
  { v:'8.81.0', pour: 'tous', date:'2026-12-27', title:'Un site mieux rangé, sujet par sujet', why:'Le plus utile d’abord, le détail si tu le demandes. Rien de ce que tu as enregistré n’a été enlevé.', steps:[
    ['home', 'dash', '.jour', '▶ Ta séance du jour', '« Lancer » la démarre tout de suite. « Autre idée » en propose une autre. Dessous : noter ce que tu as fait, puis ta semaine.'],
    ['library', 'home', '#main .portes', '📚 Six portes pour trouver', 'Escalade, renforcement, course, étirements, salle ou programme. Planning, chrono et calculs sont dessous. Quand tu crées une séance, un curseur dit combien elle change de tes dernières.'],
    ['profile', 'home', '#main', '👤 Un sujet, tout dedans', 'Objectifs, corps, sports, journal, et ce que l’app sait de toi. Ton dernier chiffre et ta courbe se voient sur la carte.'],
    ['settings', 'main', '#main .setmenu', '⚙️ Des réglages courts', 'Tu vois ton réglage dans la ligne. L’aide se cherche et se range par sujet. Pendant une séance, la barre du bas reste en place : précédent, avancement, suivant.'],
  ] },
];

// Ordre croissant des versions : « la plus récente » et « la dernière version » en dépendent.
NEWS.sort((a, b) => vnum(a.v) - vnum(b.v));

/** Grosses mises à jour (rangement n° 2, étape 4, §3.7) : ce que voit l'utilisateur. Une grosse mise à jour regroupe
 *  les versions jusqu'à `upTo` (depuis la grosse précédente), au plus 7 points, seulement de vrais changements utiles.
 *  Les petites corrections (`pour: 'admin'`) n'y paraissent jamais : l'administrateur les lit dans le journal. */
export const GROSSES = [
  { id: 'g1', upTo: '8.14.0', date: '2026-10-01', title: 'Les débuts : séances sur mesure, assistant, visite guidée', why: 'Les bases de l’app : créer et suivre tes séances, avec de l’aide pour comprendre.', points: [
    'Un générateur de séances qui explique ses choix',
    'Un questionnaire de profil, un mode invité et l’installation comme une vraie appli',
    'Un assistant qui prépare la fiche d’un exercice',
    'Une visite guidée de l’app',
    'Un minuteur, un carnet d’escalade, un programme et des rappels',
    'Une loupe pour tout trouver',
    'Tes idées pour tout le monde, et une app qui se modifie sans code'] },
  { id: 'g2', upTo: '8.26.0', date: '2026-10-13', title: 'Séances multi-sports, et créer à ta façon', why: 'Une séance peut mêler plusieurs sports, et l’app s’adapte à l’aide que tu veux.', points: [
    'Séances multi-sports, fusion, rangement et modification de plusieurs séances à la fois',
    'Structurer ta séance d’escalade',
    '« Surprends-moi » : tu dis ce que tu veux, l’app choisit',
    'Trois niveaux d’aide, à toi de choisir',
    'Une seule façon de créer une séance',
    'Tous les sports se règlent comme l’escalade',
    'Des séances structurées avec leurs explications'] },
  { id: 'g3', upTo: '8.35.0', date: '2026-10-10', title: 'Un vrai coach, ta salle, tes objectifs, ton chrono', why: 'L’app te suit du début à la fin de la séance et s’adapte à ton quotidien.', points: [
    'Construire ta séance réglage par réglage, simple d’abord, précis si tu veux',
    'Tes objectifs et ta silhouette',
    'Un vrai coach, du début à la fin',
    'Ta salle, tes moments, ta séance sans limite',
    'Des séances mieux organisées, une app à ton image',
    'Un vrai chrono et tes propres choix',
    'Tes phases, tes étirements et des sources'] },
  { id: 'g4', upTo: '8.43.0', date: '2026-12-12', title: 'Un site plus simple, qui te guide', why: 'Tout est mieux rangé, les boutons disent où ils mènent, et les mises à jour arrivent seules.', points: [
    'Un site mieux rangé, des boutons qui disent où ils mènent',
    'Les mises à jour se font toutes seules',
    '« Proposer ma séance » tient vraiment ta durée',
    'Des objectifs chiffrés et des cotations',
    'Encore plus de séances essayées',
    'Organiser une page en la touchant'] },
  { id: 'g5', upTo: '8.50.0', date: '2026-12-17', title: 'Vérification complète : textes, unités, sources, assistant', why: 'Un contrôle de tout le site a corrigé ce qui gênait.', points: [
    'Textes plus lisibles en thème clair',
    'Tes unités (livres et miles) partout, poids et taille compris',
    'Durées de séances justes, séances prêtes plus justes (échauffement, retour au calme, niveau)',
    'Des sources plus sûres, et un rappel que ce ne sont pas des avis médicaux',
    'Chaque chose à un seul endroit, avec des noms plus clairs',
    'L’assistant partout, qui répond d’abord avec l’aide de l’app']},
  { id: 'g6', upTo: '8.55.0', date: '2026-12-23', title: 'Un site rangé en grandes fonctions', why: 'Chaque grande fonction ouvre un choix trié en catégories : plus de longues pages à défiler.', points: [
    'Un seul bouton « Créer une séance », un accueil plus court',
    'Affichage en 6 rubriques, Mon corps en 5 rubriques',
    'Progrès et Séances rangés en 3 groupes',
    'Un carnet de séances simple : le sport, le niveau, puis la liste',
    'Toucher « Progrès » ouvre toujours son accueil',
    'Mises à jour regroupées : tu vois seulement les vrais changements depuis ta dernière visite'] },
  { id: 'g7', upTo: '8.81.0', date: '2026-12-27', title: 'Un sujet, tout dedans', why: 'Chaque page montre d’abord l’essentiel. Le détail s’ouvre d’un toucher.', points: [
    'Ta séance du jour se lance en un toucher depuis l’accueil',
    'Séances : six portes, puis la bonne liste',
    'Profil et progrès : cinq cartes avec ton dernier chiffre et ta courbe',
    'Pendant la séance : barre du bas fixe, haut allégé, ressenti seulement si tu veux',
    'Escalade : numéros sur la photo d’un projet, secteurs, deux côtés à comparer, contrôle à deux',
    'Tes séances s’impriment, tes notes se dictent',
    'Réglages courts, aide rangée par sujet avec une recherche'] },
];
/** Début (exclu) d'une grosse mise à jour : la fin de la précédente. */
const groupFrom = (g) => GROSSES[GROSSES.indexOf(g) - 1]?.upTo || '0';
/** Grosses mises à jour pas encore vues (la plus ancienne d'abord), plus un groupe « Nouveautés récentes » pour les
 *  versions utiles publiées depuis la dernière grosse (rien n'est caché en attendant la suivante). */
export function missedGroups(done = ls.get(KEY, '0'), now = APP_VERSION) {
  const out = GROSSES.filter((g) => vnum(g.upTo) > vnum(done) && vnum(groupFrom(g)) < vnum(now));
  const last = GROSSES.at(-1)?.upTo || '0';
  const recent = NEWS.filter((n) => n.pour !== 'admin' && vnum(n.v) > vnum(last) && vnum(n.v) > vnum(done) && vnum(n.v) <= vnum(now));
  if (recent.length) out.push({ id: 'recent', upTo: recent.at(-1).v, date: recent.at(-1).date, title: 'Nouveautés récentes', why: 'Depuis la dernière grosse mise à jour.', points: recent.slice(-7).map((n) => n.title) });
  return out;
}
/** Dernière grosse mise à jour connue (pour « la dernière nouveauté » quand il n'y a rien de raté). */
export const latestGroup = () => missedGroups('0', APP_VERSION).at(-1) || null;
/** Étapes de la visite d'une grosse mise à jour (ses versions utiles, sans résumé). */
export function groupSteps(g) {
  const from = g.id === 'recent' ? GROSSES.at(-1)?.upTo || '0' : groupFrom(g);
  return catchUpSteps(NEWS, from, g.upTo, { summary: false });
}

const KEY = 'sea:news-toured';
const num = (v) => String(v || '0').split('.').map((x) => Number(x) || 0).reduce((t, x) => t * 1000 + x, 0);

/** Étapes de rattrapage : toutes les versions pas encore visitées depuis la dernière visite, en une seule visite. */
/** Moment de chaque version (midi, heure locale), jamais plus tardif que celui de la version suivante : les 8.15 à 8.26
 *  portaient des dates postérieures à la 8.27, et passaient « nouvelles » pour un nouveau compte, en tête de liste. */
export function newsDates() {
  const at = {}; let next = Infinity;
  for (const n of NEWS.slice().reverse()) { next = Math.min(new Date((n.date || '2026-09-27') + 'T12:00:00').getTime(), next - 1); at[n.v] = next; }
  return at;
}
export function pendingNews() { return catchUpSteps(NEWS, ls.get(KEY, '0'), APP_VERSION, { since: ls.get(KEY + '-at', 0), groups: missedGroups() }); }
/** Versions ratées depuis la dernière visite (la plus ancienne d'abord). */
export const missedNews = () => missedVersions(NEWS, ls.get(KEY, '0'), APP_VERSION);
/** Étapes de la dernière version (pour « Revoir les nouveautés »). */
export const latestNews = () => NEWS.filter((n) => n.pour !== 'admin' && num(n.v) <= num(APP_VERSION)).at(-1)?.steps || [];
export const markNewsToured = () => { ls.set(KEY, APP_VERSION); ls.set(KEY + '-at', Date.now()); };
/** Première utilisation de l'appareil : rien de « nouveau » à montrer (la visite complète s'en charge).
 *  Appareil déjà utilisé avant l'arrivée de cette visite (il a déjà vu une version du site) : nouveautés depuis la 8.3.
 *  8.35 : un compte connecté ne suffit plus à le croire (le compte peut être tout neuf) ; sinon, au rechargement
 *  suivant, un nouveau compte voyait « 40 mises à jour depuis ta dernière visite ». */
export function initNews() {
  if (ls.get(KEY, null) !== null) return;
  if (ls.get('sea:seen-build', null)) ls.set(KEY, '8.2.9'); else markNewsToured();
}
