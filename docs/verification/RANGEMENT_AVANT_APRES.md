# Rangement avant / après du site Sport (étape V3)

**Statut : PROPOSITION. Rien n'est codé. J'attends la validation de Martin (groupe par groupe) avant toute correction.**

Base : dépôt `martinznt/Sport`, branche `main`, SHA `a9f9dd8362536766e438648d3e26067c96e754c8`. Inventaire : `docs/verification/INVENTAIRE.md` (2789 éléments). Exigences : `docs/verification/EXIGENCES_VERIF.md`.

## 0. Ce qui est fait et ce qui ne l'est pas
- **Fait (V)** : une ligne pour chacun des 2789 éléments de l'inventaire (le script s'arrête avec une erreur si le nombre de lignes n'est pas égal : il ne l'a pas fait). 714 lignes sont marquées « à confirmer ».
- **Limite importante (H)** : le classement des **écrans** vient de ce que j'ai vu à l'écran (titres, boutons, retours) et de l'inventaire. Les **boutons, champs, fenêtres et textes** suivent simplement leur écran. Les **657 actions « non vues à l'écran »** sont classées **d'après le nom de leur fichier source, sans l'avoir lu** : ce sont des hypothèses, toutes marquées « à confirmer ». Je n'ai pas fait de test de tri de cartes avec de vraies personnes (plan §7, non vérifié) : la validation de Martin en tient lieu.
- **Pas fait** : aucune lecture complète du code ; aucun jugement de contenu (V4) ni d'affichage (V5).

## 1. Principe appliqué (plan §7)
Peu de grosses entrées, nommées par ce que la personne veut faire, avec un niveau intermédiaire quand une entrée a plus de 7 choses. Grille : les 10 heuristiques de Nielsen (NN/g, 1994, révision du 30/01/2024) citées dans le plan ; « Cohérence et standards » (même chose = même nom) et « Reconnaissance plutôt que rappel » (options visibles, rien de caché) pèsent le plus ici. Source du plan : https://www.nngroup.com/articles/ten-usability-heuristics/ (lien non vérifié : le réseau de cette session refuse ce site).

**Ce que je garde (décisions de Martin déjà prises, non rouvertes)** : les 4 onglets du bas (Accueil, Séances, Progrès, Profil), Paramètres en haut à droite, Paramètres à 7 lignes, Administration à 6 groupes (modèles jugés réussis par Martin, plan §1.3).

## 2. Les grosses entrées proposées (5, comme aujourd'hui) et leur justification

| Entrée | Ce que la personne veut faire | Groupes proposés (niveau intermédiaire) | Avant → après |
|---|---|---|---|
| **Accueil** | « Je m'entraîne aujourd'hui » | Séance express (5 sports) · Planning · Raconter ma séance (raccourci vers Progrès > Journal) · Chrono et minuteur · Rappel « Compléter mon profil » | 6 boutons de création → 1 bouton « Créer une séance » + la séance express |
| **Séances** | « Préparer une séance » | **Créer** (express, sur mesure, séance prête, écrire, coller un texte, décrire mon envie, régler chaque étape) · **Mes séances** · **Séances prêtes** (Carnet de 513 séances, Étirements, Ma salle de sport) · **Exercices** (liste, top pour toi, rechercher) · **Mes phases** · **Communauté** (bibliothèque commune) | 7 entrées + 7 façons de créer dispersées → 6 groupes |
| **Progrès** | « Voir où j'en suis » | **Journal** · **Records, mesures et tests** (+ bilan physique) · **Objectifs** (+ saison, trouver mon objectif) · **Analyse** (capacités, tendances, lab) · **Carnet d'escalade** · **Bilans et souvenirs** (année, avant/après, rapport du mois, photos, lettre) | 8 boutons à plat + 2 liens vers Profil, et 3 pages qui renvoient à Profil → 6 groupes |
| **Profil** | « Ce que l'app sait de moi » | **Mes sports** (+ questionnaire) · **Mon corps et mes préférences** · **Mes lieux et matériel** · **Ce que l'app a compris** (mémoire, pourquoi ces conseils) · **Mes listes personnelles** · **Partage** | 12 entrées → 6 |
| **Paramètres** ⚙ | « Régler le site » | Mon compte · Notifications · Affichage (+ Pendant la séance, Organiser mes écrans) · Données (+ Synchronisation, Applications connectées) · Aide et nouveautés (+ Toutes les mises à jour, Signaler un bug) · Partager le site · Administration (6 groupes déjà en place) | 7 lignes (inchangé) ; 4 pages isolées rangées dedans |

**Pourquoi 5 et pas moins** : ce sont les 4 onglets + Paramètres que Martin a déjà validés sur le modèle du Livre de recettes ; en changer le nombre serait rouvrir une décision. **Pourquoi des niveaux intermédiaires** : Progrès et Séances ont beaucoup de fonctions (cas cité par Martin) ; chaque niveau reste à 7 entrées au plus (seuil à confirmer, question 8).

## 3. Où irait-on chercher en premier ? (plan §7.2, côté personne)

| Je veux… | Je cherche d'abord dans… | Où c'est aujourd'hui | Chemin proposé |
|---|---|---|---|
| m'entraîner tout de suite | Accueil | Accueil (S-0001) | Accueil > Séance express |
| créer une séance | Séances | 7 endroits (Accueil, Séances, Progrès, Mes séances…) | Séances > Créer |
| voir mes séances faites | Progrès | Progrès > Journal (S-0007) | Progrès > Journal |
| voir mes records | Progrès | Profil > Records et mesures (S-0037) **et** Progrès (S-0008) | Progrès > Records, mesures et tests |
| faire les tests de forme | Progrès | Profil > Mon bilan physique (S-0031) et Records | Progrès > Records, mesures et tests > Bilan |
| fixer un objectif | Progrès | Profil > Objectifs (S-0039) | Progrès > Objectifs |
| comprendre mes forces et faiblesses | Progrès | Profil > Mon analyse (S-0032) > Mes capacités | Progrès > Analyse |
| noter un bloc ou une voie | Progrès | Profil > Carnet (S-0038) et Journal | Progrès > Carnet d'escalade |
| changer mes sports | Profil | Profil > Mes sports (S-0036) | Profil > Mes sports |
| noter mon poids ou une douleur | Profil | Profil > Mon corps (S-0033) | Profil > Mon corps et mes préférences |
| ajouter une salle ou un matériel | Profil | Profil > Mes lieux (S-0040), Mes ajouts (S-0042), Séances > Ma salle (S-0082) | Profil > Mes lieux et matériel |
| régler mes phases (échauffement…) | Séances | Profil > Mes phases (S-0029) **et** Séances (S-0027) | Séances > Mes phases |
| changer de thème ou la taille du texte | Paramètres | Paramètres > Affichage (S-0047) | inchangé |
| sauvegarder mes données | Paramètres | Paramètres > Données (S-0051) | inchangé (+ Synchronisation et Applications connectées dedans) |
| avoir de l'aide ou signaler un bug | Paramètres | 4 pages séparées (S-0046, S-0050, S-0054, S-0055) | Paramètres > Aide et nouveautés |
| changer l'icône de l'appli (admin) | Administration | S-0074 « Essais d'icônes sur mon compte » | Administration > Modifier le site > Icône de l'appli |
| poser une question à l'assistant | à décider (question 4) | bouton « Assistant » sur 18 pages (S-0152) | une seule entrée |

## 4. Doublons (même fonction à deux endroits, deux noms pour une chose)

Niveau de preuve : **V** = comparé dans la visite de l'application (contenu identique) ; **H** = d'après les titres et les boutons, à confirmer en lisant le comportement (V4/V5).

| N° | Doublon | Éléments | Preuve | Proposition |
|---|---|---|---|---|
| D-1 | « Records et mesures » existe dans Profil et dans Progrès, même titre, mêmes boutons | S-0008, S-0037 | V | Un seul endroit : Progrès. L'adresse de Profil redirige |
| D-2 | « Mes phases » : deux adresses, deux entrées de menu, même page | S-0027, S-0029 | V | Un seul endroit : Séances > Mes phases |
| D-3 | « Journal » : trois adresses (history, timeline, journal), une page | S-0007, S-0009, S-0010 | V | Une adresse principale, les deux autres redirigent |
| D-4 | Six adresses d'administration pour « Données et sauvegardes », quatre pour « Modifier le site », trois pour « IA du site », etc. : même page à chaque fois | S-0057, S-0059, S-0060… | V | Pas un doublon visible (anciennes adresses du lot S18) ; garder comme redirections, ne pas les montrer |
| D-5 | « Faire les tests guidés » dans Bilan physique et dans Records | S-0031, S-0008 | V (même texte de bouton) | Un seul endroit : Progrès > Records, mesures et tests > Bilan |
| D-6 | Créer une séance : 7 façons éparpillées sur Accueil (Séance prête, Je l'écris, Décrire mon envie, Coller un texte, Je règle chaque étape, Créer une séance), Séances (＋ Créer), Mes séances (＋ Nouvelle, ✨ Créer), Progrès (« Me proposer une séance ») | S-0246, S-0428, S-0436, S-0641, S-0910, S-0190, S-0216 | V (boutons vus ; « Me proposer une séance » de Progrès ouvre la même page « ✨ Créer une séance » que l'Accueil) ; H (que les autres fassent des choses différentes) | Un seul groupe « Créer » ; les autres entrées deviennent des raccourcis |
| D-7 | Ajouter au journal : « Raconter ma séance » (Accueil), « ＋ Ajouter au journal » (Journal), « Tout le journal » (Carnet) | S-0253 | H | Un seul formulaire, trois raccourcis |
| D-8 | Journal de grimpe : « Carnet » (Profil) et filtre « Blocs et voies » du Journal (Progrès) | S-0038, S-0007 | H | À relier ou fusionner (question 10) |
| D-9 | Matériel : « Mes lieux », « Mon matériel » (Mes ajouts), « Ma salle de sport », « Mon pan », « Matériel : bien choisir » | S-0040, S-0042, S-0082, S-0038 | H | Un seul groupe « Mes lieux et matériel » |
| D-10 | Douleurs / zones à ménager : « Douleurs » (Mon corps) et « Zones à ménager » (Mes ajouts) | S-0033, S-0042 | H | Un seul endroit : Mon corps |
| D-11 | Sports : questionnaire de l'Accueil (« Compléter ») et « Mettre à jour mon profil sportif » (Profil) | S-0015, S-0643 | V (même titre de page : « Quels sports pratiques-tu ? ») | Un seul endroit : Profil > Mes sports |
| D-12 | Objectifs : « Objectifs » (Profil), « Lancer une saison » (Progrès), « Trouver mon objectif » | S-0039, S-0510 | H | Un seul groupe Progrès > Objectifs |
| D-13 | Assistant : bouton « Assistant » (18 pages), « Décrire mon envie », « Essayer avec l'assistant », « Brouillon avec l'assistant » (admin), « Assistant du site » (admin) | S-0152, S-0428, S-0427, S-0066 | V (boutons) ; H (liens entre eux) | Question 4 |
| D-14 | Deux « Lab » : « Lab » (expériences, Progrès) et « Laboratoire » (IA du site, admin) | S-0012, S-0060 | V (mêmes mots) ; H (sens différents) | Renommer l'un des deux |
| D-15 | Deux recherches : « Rechercher » (Séances) et « Rechercher dans l'app » (en-tête) | S-0024, S-0158 | V | Deux noms différents, ou une seule recherche |
| D-16 | Aide : « ? » de l'en-tête, « Nouveautés et aide », « Aide », « Toutes les mises à jour », visite guidée de chaque page, bulles « Aide : … » | S-0046, S-0050, S-0054 | V | Une seule entrée « Aide et nouveautés » |
| D-17 | « Partage » (profil public), « Partager une de mes séances » (bibliothèque commune), « Partager le site » : trois sens du mot | S-0041, S-0018, S-0467 | V | Renommer : « Mon profil public », « Séances partagées », « Inviter quelqu'un » (question 1) |
| D-18 | Notifications : bouton de l'en-tête, page Notifications, et « Notifications de mise à jour » (admin) | S-0049, S-0154 | V | Raccourci accepté pour l'en-tête ; renommer la page admin |
| D-19 | « Importer une activité » ouvre la même fenêtre depuis Records et mesures (Progrès), Records et mesures (Profil, doublon D-1) et Applications connectées | S-0461, S-1023, S-1072 | V (visite) | Un seul endroit : Paramètres > Données > Applications connectées, raccourci depuis Records |

## 5. Fonctions mal placées

| N° | Fonction | Où elle est | Où elle devrait être | Preuve | Raison |
|---|---|---|---|---|---|
| M-1 | Records et mesures | Profil (S-0037) | Progrès | V | Elle mesure l'évolution (demande de Martin, plan §1.4) |
| M-2 | Mon bilan physique (tests) | Profil (S-0031) | Progrès > Records, mesures et tests | V | Les tests mesurent un niveau dans le temps |
| M-3 | Objectifs | Profil (S-0039) | Progrès | H | Un objectif se suit (date, rythme) |
| M-4 | Carnet d'escalade | Profil (S-0038) | Progrès | H | Journal et projets = suivi |
| M-5 | Mon analyse, Mes capacités | Profil (S-0032, S-0035) | Progrès > Analyse | V | Progrès > Tendances (S-0011) et Lab (S-0012) ont un retour « ‹ Mon analyse » qui mène à Profil : deux pages de Progrès dépendent de Profil |
| M-6 | Mes phases | Profil (S-0029) | Séances | H | Sert à construire des séances |
| M-7 | Mes ajouts (zones à ménager, matériel, envies, durées, zones musclées, raisons de chute) | Profil (S-0042) | chaque liste près de son sujet | H | Un fourre-tout : « Mes ajouts » ne dit pas ce qu'il contient (décision 10 : un titre dit ce qu'il contient) |
| M-8 | Importer une activité (GPX, TCX…) | dans Records (S-0461) | Paramètres > Données | H | C'est un import de données |
| M-9 | Mode maintenance | Administration > Personnes et accès (S-0063) | Administration > Données et sauvegardes ou Modifier le site | H | Concerne tout le site, pas les personnes |
| M-10 | Icône de l'appli | S-0074 « Essais d'icônes sur mon compte » | Administration > Modifier le site | V (titre) | Décision 9 : seuls les administrateurs la changent |
| M-11 | Bouton « Assistant » répété sur 18 pages | S-0152 | une seule entrée | V | Une fonction rendue visible partout gêne la lecture (Minimalisme) |
| M-12 | Bibliothèque commune, Partage, groupes | Séances, Profil | une seule entrée facultative « Communauté » | V | Exigence EX-010 (Martin seul) |

## 6. Ce qui n'est PAS proposé de changer
Barre du bas à 4 onglets · Paramètres en haut à droite · Paramètres à 7 lignes · Administration à 6 groupes · lecteur de séance (écran plein, hors rangement) · toutes les routes de l'API (le rangement ne change pas le serveur) · les noms et les emplacements des **fonctions internes** (non lues).

## 7. À valider par Martin, groupe par groupe
Répondre « OK » ou donner des modifications pour chacun : **A** Accueil · **B** Séances · **C** Progrès · **D** Profil · **E** Paramètres et Administration · **F** Doublons D-1 à D-19 · **G** Mal placés M-1 à M-12. Les questions 1, 4, 8, 10, 11 de mon message en dépendent.

## Tableau complet : une ligne par élément de l'inventaire (2789 lignes)

| ID inventaire | Type | Emplacement actuel | Nom | Emplacement proposé (grosse entrée > groupe) | Raison | Doublon avec | À confirmer |
|---|---|---|---|---|---|---|---|
| S-0001 | Écran | #/home | Salut InventaireV1 | Accueil | Entrée « Je m’entraîne aujourd’hui » : séance express, séance du jour, planning. Inchangée (Visibilité de l’état du système). |  | non |
| S-0002 | Écran | #/progress | Progrès | Progrès | Entrée « Où j’en suis » : 6 groupes (Journal, Records mesures et tests, Objectifs, Analyse, Carnet d’escalade, Bilans et souvenirs). Aujourd’hui : 9 boutons à plat et 2 liens vers Profil. |  | non |
| S-0003 | Écran | #/library | Séances | Séances | Entrée « Préparer une séance » : 6 groupes (Créer, Mes séances, Séances prêtes, Exercices, Mes phases, Communauté). |  | non |
| S-0004 | Écran | #/profile | Profil | Profil | Entrée « Moi » : ce qui décrit la personne (sports, corps, lieux, listes, partage). Passe de 12 entrées à 6. |  | non |
| S-0005 | Écran | #/settings | Paramètres | Paramètres | Entrée : 7 lignes (déjà dans le modèle jugé réussi). |  | non |
| S-0006 | Écran | #/progress/summary | Progrès | Progrès | Entrée « Où j’en suis » : 6 groupes (Journal, Records mesures et tests, Objectifs, Analyse, Carnet d’escalade, Bilans et souvenirs). Aujourd’hui : 9 boutons à plat et 2 liens vers Profil. |  | non |
| S-0007 | Écran | #/progress/history | 📝 Journal | Progrès > Journal | Trois adresses pour une seule page « Journal » ; un seul endroit principal. Y rapprocher « Raconter ma séance » (Accueil) et le journal de grimpe du Carnet. | S-0038 | oui |
| S-0008 | Écran | #/progress/records | 🏆 Records et mesures | Progrès > Records, mesures et tests | Place principale (mesure l’évolution). Même page que #/profile/perfs. | S-0037 | oui |
| S-0009 | Écran | #/progress/timeline | 📝 Journal | Progrès > Journal | Trois adresses pour une seule page « Journal » ; un seul endroit principal. Y rapprocher « Raconter ma séance » (Accueil) et le journal de grimpe du Carnet. | S-0038 | oui |
| S-0010 | Écran | #/progress/journal | 📝 Journal | Progrès > Journal | Trois adresses pour une seule page « Journal » ; un seul endroit principal. Y rapprocher « Raconter ma séance » (Accueil) et le journal de grimpe du Carnet. | S-0038 | oui |
| S-0011 | Écran | #/progress/analyses | 🔍 Tendances et diagnostics | Progrès > Analyse > Tendances et diagnostics | Aujourd’hui le bouton retour dit « ‹ Mon analyse » (Profil) : page de Progrès qui dépend de Profil. | S-0032 | oui |
| S-0012 | Écran | #/progress/lab | 🧪 Lab | Progrès > Analyse > Lab (expériences) | Idem. Nom proche de « Laboratoire » de l’administration (#/settings/lab) : deux choses appelées Lab. | S-0060 | oui |
| S-0013 | Écran | #/home/dash | Salut InventaireV1 | Accueil | Entrée « Je m’entraîne aujourd’hui » : séance express, séance du jour, planning. Inchangée (Visibilité de l’état du système). |  | non |
| S-0014 | Écran | #/home/cal | 📅 Planning | Accueil > Planning | Le planning répond à « qu’est-ce que je fais cette semaine ? » : reste sous Accueil. |  | non |
| S-0015 | Écran | #/home/setup | Quels sports pratiques-tu ? | Accueil > Compléter mon profil sportif (rappel) ; même fonction que Profil > Mes sports | Même questionnaire que « Mettre à jour mon profil sportif » (Profil) : un seul endroit principal (Profil > Mes sports), l’Accueil garde seulement le rappel. | S-0004 | oui |
| S-0016 | Écran | #/library/home | Séances | Séances | Entrée « Préparer une séance » : 6 groupes (Créer, Mes séances, Séances prêtes, Exercices, Mes phases, Communauté). |  | non |
| S-0017 | Écran | #/library/seances | 📋 Mes séances | Séances > Mes séances | Liste de mes séances (actives, modèles, archivées). |  | non |
| S-0018 | Écran | #/library/common | 🌍 Bibliothèque commune | Séances > Communauté > Bibliothèque commune | Séances partagées par d’autres membres. Contredit « Sport pour Martin seul » (EX-010) : regroupée dans une seule entrée facultative en attendant la réponse (question 1). |  | oui |
| S-0019 | Écran | #/library/common-detail | (sans titre) | Séances > Communauté > Bibliothèque commune | Séances partagées par d’autres membres. Contredit « Sport pour Martin seul » (EX-010) : regroupée dans une seule entrée facultative en attendant la réponse (question 1). |  | oui |
| S-0020 | Écran | #/library/import | Coller un texte | Séances > Créer > Coller un texte | Une façon de créer parmi d’autres : doit être dans « Créer ». | S-0001 | non |
| S-0021 | Écran | #/library/generate | 🎯 Séance sur mesure | Séances > Créer > Séance sur mesure | Une façon de créer (séance adaptée à la forme du jour). À ne pas confondre avec « Me proposer une séance » (Progrès) qui ouvre une autre page (« Créer une séance », V : visite). |  | oui |
| S-0022 | Écran | #/library/climbplan | ✨ Créer une séance | Séances > Créer > Je règle chaque étape | Même page ouverte par « Me proposer une séance » (Progrès, V : visite), « Créer une séance » (Accueil) et « Je règle chaque étape » : un seul nom, « Je règle chaque étape ». | S-0001, S-0002 | oui |
| S-0023 | Écran | #/library/stretch | 🧘 Étirements | Séances > Séances prêtes > Étirements | Séance d’étirement prête : même famille que le carnet. |  | non |
| S-0024 | Écran | #/library/search | 🔍 Rechercher | Séances > Exercices > Rechercher | Recherche de séances et d’exercices. Distincte de la recherche de fonctions de l’en-tête (« Rechercher dans l’app ») : deux recherches à nommer différemment. | en-tête : findOpen | oui |
| S-0025 | Écran | #/library/best | 🏆 Top exercices pour toi | Séances > Exercices > Top exercices pour toi | Sous-page des exercices (le bouton de retour dit déjà « ‹ Exercices »). |  | non |
| S-0026 | Écran | #/library/catalog | 📖 Carnet de séances | Séances > Séances prêtes > Carnet de séances | Les 513 séances prêtes. |  | non |
| S-0027 | Écran | #/library/moments | 🧩 Mes phases | Séances > Mes phases | Les phases (échauffement, spray wall…) servent à construire des séances : leur place est dans Séances. Même contenu que #/profile/phases. | S-0029 | oui |
| S-0028 | Écran | #/library/shared-edit | Séances | Séances > Communauté > Bibliothèque commune | Séances partagées par d’autres membres. Contredit « Sport pour Martin seul » (EX-010) : regroupée dans une seule entrée facultative en attendant la réponse (question 1). |  | oui |
| S-0029 | Écran | #/profile/phases | 🧩 Mes phases | Séances > Mes phases (adresse de Profil = simple raccourci) | Même page que #/library/moments, deux adresses et deux entrées de menu. | S-0027 | oui |
| S-0030 | Écran | #/profile/memory | 🧠 Mémoire d’entraînement | Profil > Ce que l’app a compris > Mémoire d’entraînement | Même groupe que « Pourquoi ces conseils ». |  | non |
| S-0031 | Écran | #/profile/bilan | 🩺 Mon bilan physique | Progrès > Records, mesures et tests > Mon bilan physique | Les tests guidés mesurent le niveau : même sujet que Records et mesures, qui a aussi « Faire les tests guidés ». | S-0008 | oui |
| S-0032 | Écran | #/profile/analyse | 🔎 Mon analyse | Progrès > Analyse (page d’entrée du groupe) | Cette page n’est qu’un sommaire de 4 liens (capacités, tendances, pourquoi, lab) : elle devient la page d’entrée du groupe Analyse dans Progrès. | S-0011 | oui |
| S-0033 | Écran | #/profile/body | 🫀 Mon corps et mes préférences | Profil > Mon corps et mes préférences | Poids, douleurs, préférences : décrit la personne. Les « zones à ménager » de Mes ajouts font doublon avec « Douleurs ». | S-0042 | oui |
| S-0034 | Écran | #/profile/understand | 🔎 Pourquoi ces conseils | Profil > Ce que l’app a compris > Pourquoi ces conseils | Explique ce que l’app sait de moi : fait partie de « ce que l’app a compris » (Profil). |  | non |
| S-0035 | Écran | #/profile/map | 🗺️ Mes capacités | Progrès > Analyse > Mes capacités | Forces et points faibles : une analyse, donc Progrès. |  | oui |
| S-0036 | Écran | #/profile/activities | 🏅 Mes sports | Profil > Mes sports | Sports pratiqués, niveau, cotations et styles. Reçoit aussi le questionnaire « Mettre à jour mon profil sportif ». | S-0015 | non |
| S-0037 | Écran | #/profile/perfs | 🏆 Records et mesures | Progrès > Records, mesures et tests (adresse de Profil = redirection) | Même page que #/progress/records : doublon à supprimer, l’ancienne adresse redirige. | S-0008 | oui |
| S-0038 | Écran | #/profile/climbing | 🧗 Carnet | Progrès > Carnet d’escalade | Journal de blocs et voies, projets, pyramide : un suivi, donc Progrès. Le « journal » des blocs et voies existe déjà dans Progrès > Journal : à fusionner ou relier. | S-0007 | oui |
| S-0039 | Écran | #/profile/goals | 🎯 Objectifs | Progrès > Objectifs | Un objectif se suit dans le temps (rythme, date visée) : Progrès. Regroupe « Lancer une saison » et « Trouver mon objectif ». |  | oui |
| S-0040 | Écran | #/profile/equipment | 📍 Mes lieux | Profil > Mes lieux et matériel | Lieux et matériel : regroupe aussi « Mon matériel » (Mes ajouts) et « Mon pan ». | S-0082, S-0042 | oui |
| S-0041 | Écran | #/profile/public | 🌍 Partage | Profil > Partage | Choix de partage du profil public : contredit « Sport pour Martin seul » (EX-010) ; gardé et regroupé en attendant la question 1. |  | oui |
| S-0042 | Écran | #/profile/mine | ✍️ Mes ajouts | Profil > Mes listes personnelles | Listes ajoutées par la personne : chaque liste a un autre endroit naturel (zones à ménager → Mon corps ; matériel → Mes lieux ; phases → Séances). | S-0033, S-0040, S-0029 | oui |
| S-0043 | Écran | #/profile/goal | Profil | Profil | Entrée « Moi » : ce qui décrit la personne (sports, corps, lieux, listes, partage). Passe de 12 entrées à 6. |  | non |
| S-0044 | Écran | #/settings/main | Paramètres | Paramètres | Entrée : 7 lignes (déjà dans le modèle jugé réussi). |  | non |
| S-0045 | Écran | #/settings/account | Mon compte | Paramètres > Mon compte | Nom, mot de passe, déconnexion, suppression (décision 11). |  | non |
| S-0046 | Écran | #/settings/news | Nouveautés et aide | Paramètres > Aide et nouveautés | Quatre pages d’aide et de nouveautés (Nouveautés et aide, Aide, Toutes les mises à jour, Signaler un bug) sous une seule entrée ; l’« ? » de l’en-tête y mène. | S-0046, S-0050, S-0054 | oui |
| S-0047 | Écran | #/settings/display | Affichage | Paramètres > Affichage | Clair/sombre, texte, couleurs, aperçus. Les aperçus sont à juger en V5. |  | non |
| S-0048 | Écran | #/settings/session | Pendant la séance | Paramètres > Affichage > Pendant la séance | Voix, sons, vibration : déjà ouvert depuis Affichage ; décrire cette place dans le menu. |  | non |
| S-0049 | Écran | #/settings/notifs | Notifications | Paramètres > Notifications | Inchangé. Un bouton « Notifications » existe aussi dans l’en-tête : raccourci accepté. |  | non |
| S-0050 | Écran | #/settings/help | Aide | Paramètres > Aide et nouveautés | Quatre pages d’aide et de nouveautés (Nouveautés et aide, Aide, Toutes les mises à jour, Signaler un bug) sous une seule entrée ; l’« ? » de l’en-tête y mène. | S-0046, S-0050, S-0054 | oui |
| S-0051 | Écran | #/settings/data | Données | Paramètres > Données | Ce que le site sait de moi, sauvegarde, import/export. Regroupe Synchronisation et Applications connectées. | S-0053, S-0052 | oui |
| S-0052 | Écran | #/settings/integrations | Applications connectées | Paramètres > Données > Applications connectées | Strava et import : même sujet que Données. |  | non |
| S-0053 | Écran | #/settings/sync | Synchronisation | Paramètres > Données > Synchronisation | Même sujet que Données ; page séparée aujourd’hui. |  | non |
| S-0054 | Écran | #/settings/updates | Toutes les mises à jour | Paramètres > Aide et nouveautés | Quatre pages d’aide et de nouveautés (Nouveautés et aide, Aide, Toutes les mises à jour, Signaler un bug) sous une seule entrée ; l’« ? » de l’en-tête y mène. | S-0046, S-0050, S-0054 | oui |
| S-0055 | Écran | #/settings/bug | Signaler un bug | Paramètres > Aide et nouveautés | Quatre pages d’aide et de nouveautés (Nouveautés et aide, Aide, Toutes les mises à jour, Signaler un bug) sous une seule entrée ; l’« ? » de l’en-tête y mène. | S-0046, S-0050, S-0054 | oui |
| S-0056 | Écran | #/settings/admin | Administration | Paramètres > Administration | Entrée de 6 groupes : modèle jugé réussi par Martin. |  | non |
| S-0057 | Écran | #/settings/studio | ✏️ Modifier le site | Paramètres > Administration > Modifier le site | Adresses anciennes d’un même groupe (page identique : V). |  | non |
| S-0058 | Écran | #/settings/studioSet | 📝 Brouillon et modifications | Paramètres > Administration > Modifier le site > Brouillon | Sous-page de Modifier le site. |  | non |
| S-0059 | Écran | #/settings/audit | 🗄️ Données et sauvegardes | Paramètres > Administration > Données et sauvegardes | Adresses anciennes d’un même groupe (page identique : V). |  | non |
| S-0060 | Écran | #/settings/lab | 💬 IA du site | Paramètres > Administration > IA du site | Adresses anciennes d’un même groupe (page identique : V). « Laboratoire » ici et « Lab » dans Progrès : même mot, deux sens. | S-0012 | oui |
| S-0061 | Écran | #/settings/health | 🗄️ Données et sauvegardes | Paramètres > Administration > Données et sauvegardes | Adresses anciennes d’un même groupe (page identique : V). |  | non |
| S-0062 | Écran | #/settings/maint | 🗄️ Données et sauvegardes | Paramètres > Administration > Données et sauvegardes | Adresses anciennes d’un même groupe (page identique : V). |  | non |
| S-0063 | Écran | #/settings/maintMode | 👥 Personnes et accès | Paramètres > Administration > Personnes et accès | Adresses anciennes d’un même groupe (page identique : V). Le mode maintenance y est rangé : à confirmer (il concerne le site entier). |  | oui |
| S-0064 | Écran | #/settings/code | 🗄️ Données et sauvegardes | Paramètres > Administration > Données et sauvegardes | Adresses anciennes d’un même groupe (page identique : V). |  | non |
| S-0065 | Écran | #/settings/codeItem | 💻 Proposition | Paramètres > Administration > Données et sauvegardes > Propositions de code | Sous-page : une proposition de code. |  | non |
| S-0066 | Écran | #/settings/assistant | 💬 IA du site | Paramètres > Administration > IA du site | Adresses anciennes d’un même groupe (page identique : V). « Laboratoire » ici et « Lab » dans Progrès : même mot, deux sens. | S-0012 | oui |
| S-0067 | Écran | #/settings/content | 🧩 Séances, exercices et objectifs | Paramètres > Administration > Séances, exercices et objectifs | Inchangé. |  | non |
| S-0068 | Écran | #/settings/look | ✏️ Modifier le site | Paramètres > Administration > Modifier le site | Adresses anciennes d’un même groupe (page identique : V). |  | non |
| S-0069 | Écran | #/settings/changes | ✏️ Modifier le site | Paramètres > Administration > Modifier le site | Adresses anciennes d’un même groupe (page identique : V). |  | non |
| S-0070 | Écran | #/settings/members | 📬 Signalements et demandes | Paramètres > Administration > Signalements et demandes | Adresses anciennes d’un même groupe (page identique : V). |  | non |
| S-0071 | Écran | #/settings/bugs | 📬 Signalements et demandes | Paramètres > Administration > Signalements et demandes | Adresses anciennes d’un même groupe (page identique : V). |  | non |
| S-0072 | Écran | #/settings/users | 👥 Personnes et accès | Paramètres > Administration > Personnes et accès | Adresses anciennes d’un même groupe (page identique : V). Le mode maintenance y est rangé : à confirmer (il concerne le site entier). |  | oui |
| S-0073 | Écran | #/settings/push | 🗄️ Données et sauvegardes | Paramètres > Administration > Données et sauvegardes | Adresses anciennes d’un même groupe (page identique : V). |  | non |
| S-0074 | Écran | #/settings/icons | 🖼️ Essais d’icônes sur mon compte | Paramètres > Administration > Modifier le site > Icône de l’appli | Décision 9 : seuls les administrateurs changent l’icône. Le titre actuel « Essais d’icônes sur mon compte » ne le dit pas : à renommer. |  | oui |
| S-0075 | Écran | #/settings/aPeople | 👥 Personnes et accès | Paramètres > Administration > Personnes et accès | Adresses anciennes d’un même groupe (page identique : V). Le mode maintenance y est rangé : à confirmer (il concerne le site entier). |  | oui |
| S-0076 | Écran | #/settings/aInbox | 📬 Signalements et demandes | Paramètres > Administration > Signalements et demandes | Adresses anciennes d’un même groupe (page identique : V). |  | non |
| S-0077 | Écran | #/settings/aEdit | ✏️ Modifier le site | Paramètres > Administration > Modifier le site | Adresses anciennes d’un même groupe (page identique : V). |  | non |
| S-0078 | Écran | #/settings/aAI | 💬 IA du site | Paramètres > Administration > IA du site | Adresses anciennes d’un même groupe (page identique : V). « Laboratoire » ici et « Lab » dans Progrès : même mot, deux sens. | S-0012 | oui |
| S-0079 | Écran | #/settings/aTech | 🗄️ Données et sauvegardes | Paramètres > Administration > Données et sauvegardes | Adresses anciennes d’un même groupe (page identique : V). |  | non |
| S-0080 | Écran | #/library/seance/<id> | 🏋️ Nouvelle séance | Séances > Mes séances > fiche d’une séance | Fiche d’une séance : inchangée. |  | non |
| S-0081 | Écran | #/profile/home | Profil | Profil | Entrée « Moi » : ce qui décrit la personne (sports, corps, lieux, listes, partage). Passe de 12 entrées à 6. |  | non |
| S-0082 | Écran | #/library/gym | 🏋️ Ma salle de sport | Séances > Séances prêtes > Ma salle de sport | Machines et séance du jour en salle : à rapprocher de Profil > Mes lieux et matériel (même sujet : le matériel). | S-0040 | oui |
| S-0083 | Écran | #/library/exercises | 💪 Exercices | Séances > Exercices | Liste des exercices ; regroupe « Top exercices pour toi » et la recherche. |  | non |
| S-0084 | Écran | #/home/dash (état « Personnaliser l’Accueil ») | Personnaliser l’Accueil | Paramètres > Affichage > Organiser mes écrans | Éditeur de page : il se règle dans Affichage, pas sur l’Accueil (Contrôle et liberté). |  | non |
| S-0085 | Fenêtre ouverte par un bouton | #/home | Décris ton envie | Accueil | Suit son écran. |  | non |
| S-0086 | Fenêtre ouverte par un bouton | #/home | Planifier une activité | Accueil | Suit son écran. |  | non |
| S-0087 | Fenêtre ouverte par un bouton | #/home | Raconter ma séance | Accueil | Suit son écran. |  | non |
| S-0088 | Fenêtre ouverte par un bouton | #/progress | 🗓️ Lancer une saison | Progrès | Suit son écran. |  | non |
| S-0089 | Fenêtre ouverte par un bouton | #/progress | ✉️ Lettre à moi-même | Progrès | Suit son écran. |  | non |
| S-0090 | Fenêtre ouverte par un bouton | #/progress | 📅 Mon année 2026 | Progrès | Suit son écran. |  | non |
| S-0091 | Fenêtre ouverte par un bouton | #/progress | ⚖️ Avant / après | Progrès | Suit son écran. |  | non |
| S-0092 | Fenêtre ouverte par un bouton | #/progress | 🖨️ Rapport du mois | Progrès | Suit son écran. |  | non |
| S-0093 | Fenêtre ouverte par un bouton | #/progress | 📷 Photos de progrès | Progrès | Suit son écran. |  | non |
| S-0094 | Fenêtre ouverte par un bouton | #/progress/summary | 🗓️ Lancer une saison | Progrès | Suit son écran. |  | non |
| S-0095 | Fenêtre ouverte par un bouton | #/progress/summary | ✉️ Lettre à moi-même | Progrès | Suit son écran. |  | non |
| S-0096 | Fenêtre ouverte par un bouton | #/progress/summary | 📅 Mon année 2026 | Progrès | Suit son écran. |  | non |
| S-0097 | Fenêtre ouverte par un bouton | #/progress/summary | ⚖️ Avant / après | Progrès | Suit son écran. |  | non |
| S-0098 | Fenêtre ouverte par un bouton | #/progress/summary | 🖨️ Rapport du mois | Progrès | Suit son écran. |  | non |
| S-0099 | Fenêtre ouverte par un bouton | #/progress/summary | 📷 Photos de progrès | Progrès | Suit son écran. |  | non |
| S-0100 | Fenêtre ouverte par un bouton | #/progress/records | 🏋️ Charges max estimées | Progrès > Records, mesures et tests | Suit son écran. |  | non |
| S-0101 | Fenêtre ouverte par un bouton | #/progress/records | ⚖️ Disques sur la barre | Progrès > Records, mesures et tests | Suit son écran. |  | non |
| S-0102 | Fenêtre ouverte par un bouton | #/progress/records | 🏃 Allures et prévisions | Progrès > Records, mesures et tests | Suit son écran. |  | non |
| S-0103 | Fenêtre ouverte par un bouton | #/progress/records | 🏊 Compteur de longueurs | Progrès > Records, mesures et tests | Suit son écran. |  | non |
| S-0104 | Fenêtre ouverte par un bouton | #/progress/records | Importer une activité | Progrès > Records, mesures et tests | Suit son écran. |  | non |
| S-0105 | Fenêtre ouverte par un bouton | #/home/dash | ⏱ Chrono et minuteur | Accueil | Suit son écran. |  | non |
| S-0106 | Fenêtre ouverte par un bouton | #/home/cal | 🕒 Mes disponibilités | Accueil > Planning | Suit son écran. |  | non |
| S-0107 | Fenêtre ouverte par un bouton | #/home/cal | ⏸️ Pause | Accueil > Planning | Suit son écran. |  | non |
| S-0108 | Fenêtre ouverte par un bouton | #/home/cal | 📅 Ta semaine en 10 secondes | Accueil > Planning | Suit son écran. |  | non |
| S-0109 | Fenêtre ouverte par un bouton | #/home/cal | 📡 Abonnement agenda | Accueil > Planning | Suit son écran. |  | non |
| S-0110 | Fenêtre ouverte par un bouton | #/library/home | Nouvelle séance | Séances | Suit son écran. |  | non |
| S-0111 | Fenêtre ouverte par un bouton | #/library/seances | Nouvelle séance | Séances > Mes séances | Suit son écran. |  | non |
| S-0112 | Fenêtre ouverte par un bouton | #/library/seances | ⇅ Trier et filtrer | Séances > Mes séances | Suit son écran. |  | non |
| S-0113 | Fenêtre ouverte par un bouton | #/library/seances | 🔁 Adapter « Nouvelle séance » | Séances > Mes séances | Suit son écran. |  | non |
| S-0114 | Fenêtre ouverte par un bouton | #/library/catalog | Pieds précis et dalle (et 131 autres du même genre) | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0115 | Fenêtre ouverte par un bouton | #/library/shared-edit | Nouvelle séance | Séances > Communauté > Bibliothèque commune | Suit son écran. |  | non |
| S-0116 | Fenêtre ouverte par un bouton | #/profile/activities | 🧗 Escalade — bloc | Profil > Mes sports | Suit son écran. |  | non |
| S-0117 | Fenêtre ouverte par un bouton | #/profile/activities | 🧗‍♂️ Escalade — voie | Profil > Mes sports | Suit son écran. |  | non |
| S-0118 | Fenêtre ouverte par un bouton | #/profile/activities | 🏋️ Musculation | Profil > Mes sports | Suit son écran. |  | non |
| S-0119 | Fenêtre ouverte par un bouton | #/profile/activities | 💪 Renforcement / préparation physique | Profil > Mes sports | Suit son écran. |  | non |
| S-0120 | Fenêtre ouverte par un bouton | #/profile/activities | 🤸 Calisthenics (street workout) | Profil > Mes sports | Suit son écran. |  | non |
| S-0121 | Fenêtre ouverte par un bouton | #/profile/activities | 🏃 Course à pied | Profil > Mes sports | Suit son écran. |  | non |
| S-0122 | Fenêtre ouverte par un bouton | #/profile/perfs | 🏋️ Charges max estimées | Progrès > Records, mesures et tests (adresse de Profil = redirection) | Suit son écran. |  | non |
| S-0123 | Fenêtre ouverte par un bouton | #/profile/perfs | ⚖️ Disques sur la barre | Progrès > Records, mesures et tests (adresse de Profil = redirection) | Suit son écran. |  | non |
| S-0124 | Fenêtre ouverte par un bouton | #/profile/perfs | 🏃 Allures et prévisions | Progrès > Records, mesures et tests (adresse de Profil = redirection) | Suit son écran. |  | non |
| S-0125 | Fenêtre ouverte par un bouton | #/profile/perfs | 🏊 Compteur de longueurs | Progrès > Records, mesures et tests (adresse de Profil = redirection) | Suit son écran. |  | non |
| S-0126 | Fenêtre ouverte par un bouton | #/profile/perfs | Importer une activité | Progrès > Records, mesures et tests (adresse de Profil = redirection) | Suit son écran. |  | non |
| S-0127 | Fenêtre ouverte par un bouton | #/profile/climbing | 📊 Mes styles | Progrès > Carnet d’escalade | Suit son écran. |  | non |
| S-0128 | Fenêtre ouverte par un bouton | #/profile/climbing | ⭐ Mes envies | Progrès > Carnet d’escalade | Suit son écran. |  | non |
| S-0129 | Fenêtre ouverte par un bouton | #/profile/climbing | 🏆 Mode compétition | Progrès > Carnet d’escalade | Suit son écran. |  | non |
| S-0130 | Fenêtre ouverte par un bouton | #/profile/climbing | 🧩 Mon pan | Progrès > Carnet d’escalade | Suit son écran. |  | non |
| S-0131 | Fenêtre ouverte par un bouton | #/profile/climbing | 🌤️ Conditions en falaise | Progrès > Carnet d’escalade | Suit son écran. |  | non |
| S-0132 | Fenêtre ouverte par un bouton | #/profile/climbing | 🎒 Matériel : bien choisir | Progrès > Carnet d’escalade | Suit son écran. |  | non |
| S-0133 | Fenêtre ouverte par un bouton | #/profile/climbing | 📶 Dynamomètre expérimental | Progrès > Carnet d’escalade | Suit son écran. |  | non |
| S-0134 | Fenêtre ouverte par un bouton | #/settings/news | 🗳️ Idées à voter | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-0135 | Fenêtre ouverte par un bouton | #/settings/notifs | Notifications | Paramètres > Notifications | Suit son écran. |  | non |
| S-0136 | Fenêtre ouverte par un bouton | #/settings/help | La source (et 28 autres du même genre) | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-0137 | Fenêtre ouverte par un bouton | #/settings/integrations | Importer une activité | Paramètres > Données > Applications connectées | Suit son écran. |  | non |
| S-0138 | Fenêtre ouverte par un bouton | #/settings/maintMode | 📊 Statistiques anonymes | Paramètres > Administration > Personnes et accès | Suit son écran. |  | non |
| S-0139 | Fenêtre ouverte par un bouton | #/settings/members | 🗳️ Idées à voter | Paramètres > Administration > Signalements et demandes | Suit son écran. |  | non |
| S-0140 | Fenêtre ouverte par un bouton | #/settings/bugs | 🗳️ Idées à voter | Paramètres > Administration > Signalements et demandes | Suit son écran. |  | non |
| S-0141 | Fenêtre ouverte par un bouton | #/settings/users | 📊 Statistiques anonymes | Paramètres > Administration > Personnes et accès | Suit son écran. |  | non |
| S-0142 | Fenêtre ouverte par un bouton | #/settings/aPeople | 📊 Statistiques anonymes | Paramètres > Administration > Personnes et accès | Suit son écran. |  | non |
| S-0143 | Fenêtre ouverte par un bouton | #/settings/aInbox | 🗳️ Idées à voter | Paramètres > Administration > Signalements et demandes | Suit son écran. |  | non |
| S-0144 | Écran | (lecteur de séance, état 1) | 🔥 Montée en température | Lecteur de séance (plein écran, inchangé) | Écran de la séance en cours : volontairement séparé du reste ; non rangé. |  | non |
| S-0145 | Écran | (lecteur de séance, état 2) | 🔥 Montée en température | Lecteur de séance (plein écran, inchangé) | Écran de la séance en cours : volontairement séparé du reste ; non rangé. |  | non |
| S-0146 | Écran | (lecteur de séance, état 3) | 🔥 Montée en température | Lecteur de séance (plein écran, inchangé) | Écran de la séance en cours : volontairement séparé du reste ; non rangé. |  | non |
| S-0147 | Écran | (lecteur de séance, état 4) | (sans titre) | Lecteur de séance (plein écran, inchangé) | Écran de la séance en cours : volontairement séparé du reste ; non rangé. |  | non |
| S-0148 | Menu (barre du bas) | #/home | Accueil | Inchangé : barre du bas à 4 onglets | Élément commun à toutes les pages, déjà validé (Recettes comme modèle). |  | non |
| S-0149 | Menu (barre du bas) | #/home | Profil | Inchangé : barre du bas à 4 onglets | Élément commun à toutes les pages, déjà validé (Recettes comme modèle). |  | non |
| S-0150 | Menu (barre du bas) | #/home | Progrès | Inchangé : barre du bas à 4 onglets | Élément commun à toutes les pages, déjà validé (Recettes comme modèle). |  | non |
| S-0151 | Menu (barre du bas) | #/home | Séances | Inchangé : barre du bas à 4 onglets | Élément commun à toutes les pages, déjà validé (Recettes comme modèle). |  | non |
| S-0152 | Menu (en-tête) | #/profile | Assistant | Inchangé : en-tête | Élément commun à toutes les pages, déjà validé (Recettes comme modèle). |  | non |
| S-0153 | Menu (en-tête) | #/library | Chrono | Inchangé : en-tête | Élément commun à toutes les pages, déjà validé (Recettes comme modèle). |  | non |
| S-0154 | Menu (en-tête) | #/home | Notifications | Inchangé : en-tête | Élément commun à toutes les pages, déjà validé (Recettes comme modèle). |  | non |
| S-0155 | Menu (en-tête) | #/home | Nouveautés et aide | Inchangé : en-tête | Élément commun à toutes les pages, déjà validé (Recettes comme modèle). |  | non |
| S-0156 | Menu (en-tête) | #/home | Paramètres | Inchangé : en-tête | Élément commun à toutes les pages, déjà validé (Recettes comme modèle). |  | non |
| S-0157 | Menu (en-tête) | #/home | Planning (calendrier, programme, rappels) | Inchangé : en-tête | Élément commun à toutes les pages, déjà validé (Recettes comme modèle). |  | non |
| S-0158 | Menu (en-tête) | #/home | Rechercher dans l’app | Inchangé : en-tête | Élément commun à toutes les pages, déjà validé (Recettes comme modèle). |  | non |
| S-0159 | Bouton sans action nommée | #/library/seance/<id> | — Aucun en particulier ▾ | Séances > Mes séances > fiche d’une séance | Suit son écran. |  | non |
| S-0160 | Bouton | #/home/cal | ‹ Accueil | Accueil > Planning | Suit son écran. Mène à « Accueil » : texte du bouton à garder cohérent. |  | non |
| S-0161 | Bouton | #/settings/studio | ‹ Administration | Paramètres > Administration > Modifier le site (+ 5 autre(s) endroit(s)) | Présent dans 6 endroits proposés : Paramètres > Administration > Modifier le site ; Paramètres > Administration > Données et sauvegardes ; Paramètres > Administration > IA du site ; Paramètres > Administration > Personnes et accès ; … (raccourci accepté : plan §7.5) Mène à « Paramètres > Administration » : texte du bouton à garder cohérent. |  | non |
| S-0162 | Bouton | #/settings/session | ‹ Affichage | Paramètres > Affichage > Pendant la séance | Suit son écran. Mène à « Paramètres > Affichage » : texte du bouton à garder cohérent. |  | non |
| S-0163 | Bouton | #/settings/studioSet | ‹ Brouillons et publication | Paramètres > Administration > Modifier le site > Brouillon | Suit son écran. Mène à « Paramètres > Administration > Modifier le site » : texte du bouton à garder cohérent. |  | non |
| S-0164 | Bouton | #/settings/integrations | ‹ Données | Paramètres > Données > Applications connectées (+ 1 autre(s) endroit(s)) | Présent dans 2 endroits proposés : Paramètres > Données > Applications connectées ; Paramètres > Données > Synchronisation (raccourci accepté : plan §7.5) Mène à « Paramètres > Données » : texte du bouton à garder cohérent. |  | non |
| S-0165 | Bouton | #/library/best | ‹ Exercices | Séances > Exercices > Top exercices pour toi | Suit son écran. Mène à « Séances > Exercices » : texte du bouton à garder cohérent. |  | non |
| S-0166 | Bouton | #/settings/icons | ‹ Modifier le site | Paramètres > Administration > Modifier le site > Icône de l’appli | Suit son écran. Mène à « Paramètres > Administration > Modifier le site » : texte du bouton à garder cohérent. |  | non |
| S-0167 | Bouton | #/progress/analyses | ‹ Mon analyse | Progrès > Analyse > Tendances et diagnostics (+ 3 autre(s) endroit(s)) | Présent dans 4 endroits proposés : Progrès > Analyse > Tendances et diagnostics ; Progrès > Analyse > Lab (expériences) ; Profil > Ce que l’app a compris > Pourquoi ces conseils ; Progrès > Analyse > Mes capacités (raccourci accepté : plan §7.5) Mène à « Progrès > Analyse (page d’entrée du groupe) » : texte du bouton à garder cohérent. |  | non |
| S-0168 | Bouton | #/settings/help | ‹ Nouveautés et aide | Paramètres > Aide et nouveautés | Suit son écran. Mène à « Paramètres > Aide et nouveautés » : texte du bouton à garder cohérent. |  | non |
| S-0169 | Bouton | #/settings/account | ‹ Paramètres | Paramètres > Mon compte (+ 5 autre(s) endroit(s)) | Présent dans 6 endroits proposés : Paramètres > Mon compte ; Paramètres > Aide et nouveautés ; Paramètres > Affichage ; Paramètres > Notifications ; … (raccourci accepté : plan §7.5) Mène à « Paramètres » : texte du bouton à garder cohérent. |  | non |
| S-0170 | Bouton | #/progress/records | ‹ Profil | Progrès > Records, mesures et tests (+ 13 autre(s) endroit(s)) | Présent dans 14 endroits proposés : Progrès > Records, mesures et tests ; Séances > Mes phases ; Séances > Mes phases (adresse de Profil = simple raccourci) ; Profil > Ce que l’app a compris > Mémoire d’entraînement ; … (raccourci accepté : plan §7.5) Mène à « Profil » : texte du bouton à garder cohérent. |  | non |
| S-0171 | Bouton | #/progress/history | ‹ Progrès | Progrès > Journal | Suit son écran. Mène à « Progrès » : texte du bouton à garder cohérent. |  | non |
| S-0172 | Bouton | #/settings/codeItem | ‹ Propositions de code | Paramètres > Administration > Données et sauvegardes > Propositions de code | Suit son écran. Mène à « Paramètres > Administration > Données et sauvegardes » : texte du bouton à garder cohérent. |  | non |
| S-0173 | Bouton | #/library/seances | ‹ Séances | Séances > Mes séances (+ 8 autre(s) endroit(s)) | Présent dans 9 endroits proposés : Séances > Mes séances ; Séances > Communauté > Bibliothèque commune ; Séances > Créer > Séance sur mesure ; Séances > Créer > Je règle chaque étape ; … (raccourci accepté : plan §7.5) Mène à « Séances » : texte du bouton à garder cohérent. |  | non |
| S-0174 | Bouton | #/settings/studio | ↑ Sommaire | Paramètres > Administration > Modifier le site (+ 4 autre(s) endroit(s)) | Présent dans 5 endroits proposés : Paramètres > Administration > Modifier le site ; Paramètres > Administration > Données et sauvegardes ; Paramètres > Administration > IA du site ; Paramètres > Administration > Personnes et accès ; … | #/settings/studio ; #/settings/audit ; #/settings/lab ; #/settings/health | oui |
| S-0175 | Bouton | #/library/common | ↻ Actualiser | Séances > Communauté > Bibliothèque commune | Suit son écran. |  | non |
| S-0176 | Bouton | #/library/seances | ⇅ Trier | Séances > Mes séances | Suit son écran. |  | non |
| S-0177 | Bouton | #/library/generate | ＋ Ajouter | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0178 | Bouton | #/settings/help | ＋ Ajouter | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-0179 | Bouton | #/settings/help | ＋ Ajouter | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-0180 | Bouton sans action nommée | #/progress/history | ＋ Ajouter au journal | Progrès > Journal | Suit son écran. |  | non |
| S-0181 | Bouton | #/library/seance/<id> | ＋ Ajouter un exercice | Séances > Mes séances > fiche d’une séance | Suit son écran. |  | non |
| S-0182 | Bouton | #/library/climbplan | ＋ Ajouter un sport | Séances > Créer > Je règle chaque étape | Suit son écran. Mène à « Profil > Mes sports » : texte du bouton à garder cohérent. |  | non |
| S-0183 | Bouton | #/settings/content | ＋ Ajouter une intention | Paramètres > Administration > Séances, exercices et objectifs | Suit son écran. |  | non |
| S-0184 | Bouton | #/library/moments | ＋ Ajouter une phase | Séances > Mes phases (+ 1 autre(s) endroit(s)) | Présent dans 2 endroits proposés : Séances > Mes phases ; Séances > Mes phases (adresse de Profil = simple raccourci) | #/library/moments ; #/profile/phases | oui |
| S-0185 | Bouton | #/library/generate | ＋ Autre | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0186 | Bouton | #/library/seance/<id> | ＋ Autre | Séances > Mes séances > fiche d’une séance | Suit son écran. |  | non |
| S-0187 | Bouton | #/profile/equipment | ＋ Autre lieu | Profil > Mes lieux et matériel | Suit son écran. |  | non |
| S-0188 | Bouton | #/profile/climbing | ＋ Bloc ou voie | Progrès > Carnet d’escalade | Suit son écran. |  | non |
| S-0189 | Bouton | #/progress/records | ＋ Créer une mesure | Progrès > Records, mesures et tests (+ 1 autre(s) endroit(s)) | Présent dans 2 endroits proposés : Progrès > Records, mesures et tests ; Progrès > Records, mesures et tests (adresse de Profil = redirection) | #/progress/records ; #/profile/perfs | oui |
| S-0190 | Bouton | #/library | ＋ Créer une séance | Séances (+ 1 autre(s) endroit(s)) | Présent dans 2 endroits proposés : Séances ; Séances > Communauté > Bibliothèque commune | #/library ; #/library/home ; #/library/shared-edit | oui |
| S-0191 | Bouton | #/profile/goals | ＋ Je sais déjà ce que je veux | Progrès > Objectifs | Suit son écran. |  | non |
| S-0192 | Bouton | #/profile/body | ＋ Noter | Profil > Mon corps et mes préférences | Suit son écran. |  | non |
| S-0193 | Bouton | #/progress/records | ＋ Noter un résultat | Progrès > Records, mesures et tests (+ 1 autre(s) endroit(s)) | Présent dans 2 endroits proposés : Progrès > Records, mesures et tests ; Progrès > Records, mesures et tests (adresse de Profil = redirection) | #/progress/records ; #/profile/perfs | oui |
| S-0194 | Bouton | #/library/exercises | ＋ Nouveau | Séances > Exercices | Suit son écran. |  | non |
| S-0195 | Bouton | #/settings/studio | ＋ Nouveau brouillon Question fréquente, annonce, texte de l’app ou style › | Paramètres > Administration > Modifier le site | Suit son écran. |  | non |
| S-0196 | Bouton | #/settings/content | ＋ Nouvel exercice pour tout le monde Fiche complète : consignes, erreurs, matéri | Paramètres > Administration > Séances, exercices et objectifs | Suit son écran. |  | non |
| S-0197 | Bouton | #/progress/lab | ＋ Nouvelle expérience | Progrès > Analyse > Lab (expériences) | Suit son écran. |  | non |
| S-0198 | Bouton | #/settings/audit | ＋ Nouvelle proposition | Paramètres > Administration > Données et sauvegardes | Suit son écran. |  | non |
| S-0199 | Bouton | #/library/seances | ＋ Nouvelle séance | Séances > Mes séances | Suit son écran. |  | non |
| S-0200 | Bouton | #/library/common | ＋ Partager une de mes séances | Séances > Communauté > Bibliothèque commune | Suit son écran. |  | non |
| S-0201 | Bouton | #/profile/body | ＋ Pesée | Profil > Mon corps et mes préférences | Suit son écran. |  | non |
| S-0202 | Bouton | #/home | ＋ Planifier une activité | Accueil | Suit son écran. |  | non |
| S-0203 | Bouton | #/library/exercises | ＋ Proposer | Séances > Exercices | Suit son écran. |  | non |
| S-0204 | Bouton | #/profile/activities | ＋ Style | Profil > Mes sports | Suit son écran. |  | non |
| S-0205 | Bouton | #/profile/activities | ＋ Système | Profil > Mes sports | Suit son écran. |  | non |
| S-0206 | Bouton | #/library/catalog | > 40 min | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0207 | Bouton sans action nommée | #/profile/understand | ≈ Estimé 0 | Profil > Ce que l’app a compris > Pourquoi ces conseils | Suit son écran. |  | non |
| S-0208 | Bouton | #/library/catalog | ≤ 20 min | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0209 | Bouton | #/library/common | ≤ 30 min | Séances > Communauté > Bibliothèque commune | Suit son écran. |  | non |
| S-0210 | Bouton | #/home/cal | ⏰ Rappels d’entraînement Quels jours, à quelle heure (dans Notifications) › | Accueil > Planning | Suit son écran. Mène à « Paramètres > Notifications » : texte du bouton à garder cohérent. |  | non |
| S-0211 | Bouton | #/library/catalog | ⏱️ Abdos express (15 min) 15 min · Quatre exercices complémentaires (avant, côté | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0212 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | ⏱ Chrono EMOM, AMRAP, Tabata… | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0213 | Bouton sans action nommée | #/profile/mine | ⏱️ Mes durées | Profil > Mes listes personnelles | Suit son écran. |  | non |
| S-0214 | Bouton | #/library/catalog | ⏱ Tabata au poids du corps 20 min · 8 × (20 s à fond / 10 s de pause) › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0215 | Bouton | #/home/cal | ⏸️ Pause : vacances ou blessure Rappels coupés, série de semaines gardée › | Accueil > Planning | Suit son écran. |  | non |
| S-0216 | Bouton | #/progress/history | ▶ Faire la séance du jour | Progrès > Journal | Suit son écran. |  | non |
| S-0217 | Bouton | #/progress/records | ▶ Faire les tests guidés | Progrès > Records, mesures et tests (+ 1 autre(s) endroit(s)) | Présent dans 2 endroits proposés : Progrès > Records, mesures et tests ; Progrès > Records, mesures et tests (adresse de Profil = redirection) | #/progress/records ; #/profile/perfs | oui |
| S-0218 | Bouton | #/profile/bilan | ▶ Faire les tests guidés (5) | Progrès > Records, mesures et tests > Mon bilan physique | Suit son écran. |  | non |
| S-0219 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | ☀️ Check-in du matin | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0220 | Bouton | #/profile/goals | ☝️ Traction à un bras | Progrès > Objectifs | Suit son écran. |  | non |
| S-0221 | Bouton | #/settings/sync | ♻️ Recharger l’application | Paramètres > Données > Synchronisation | Suit son écran. |  | non |
| S-0222 | Bouton | #/progress | ⚖️ Avant / après Tes mesures il y a 3, 6 ou 12 mois et aujourd’hui › | Progrès | Suit son écran. |  | non |
| S-0223 | Bouton | #/progress/records | ⚖️ Disques sur la barre Quels disques mettre de chaque côté › | Progrès > Records, mesures et tests (+ 1 autre(s) endroit(s)) | Présent dans 2 endroits proposés : Progrès > Records, mesures et tests ; Progrès > Records, mesures et tests (adresse de Profil = redirection) | #/progress/records ; #/profile/perfs | oui |
| S-0224 | Bouton | #/library/generate | ⚖️ Équilibre | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0225 | Bouton | #/library/catalog | ⚖️ Équilibre et force (60 ans et plus) 30 min · L’équilibre et le renforcement d | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0226 | Bouton | #/profile/goals | ⚖️ Perdre du poids | Progrès > Objectifs | Suit son écran. |  | non |
| S-0227 | Bouton | #/profile/body | ⚖️ Pesée complète | Profil > Mon corps et mes préférences | Suit son écran. |  | non |
| S-0228 | Bouton | #/library/climbplan | ⚙️ Autres sports, lieux et horaires plusieurs sports, horaires, choix détaillés | Séances > Créer > Je règle chaque étape | Suit son écran. |  | non |
| S-0229 | Bouton | #/library/seance/<id> | ⚙️ Sport, lieu, catégories, intentions, durée (facultatif) | Séances > Mes séances > fiche d’une séance | Suit son écran. |  | non |
| S-0230 | Bouton | #/library/generate | ⚡ Au top | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0231 | Bouton | #/library/climbplan | ⚡ Au top | Séances > Créer > Je règle chaque étape | Suit son écran. |  | non |
| S-0232 | Bouton | #/library/generate | ⚡ Explosivité | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0233 | Bouton | #/library/catalog | ⚡ Fractionné court 30/30 30 min · 30 s vite, 30 s lent › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0234 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | ⚡ Je n’ai rien prévu : 3 questions | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0235 | Bouton | #/library/climbplan | ⚡ Proposer ma séance | Séances > Créer > Je règle chaque étape | Suit son écran. |  | non |
| S-0236 | Bouton | #/library/climbplan | ⚡ Puissance | Séances > Créer > Je règle chaque étape | Suit son écran. |  | non |
| S-0237 | Bouton | #/library/seance/<id> | ⚡ Puissance | Séances > Mes séances > fiche d’une séance | Suit son écran. |  | non |
| S-0238 | Bouton | #/library/seance/<id> | ⚡ Puissance | Séances > Mes séances > fiche d’une séance | Suit son écran. |  | non |
| S-0239 | Bouton | #/library/catalog | ✅ Déjà faites | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0240 | Bouton | #/progress | ✉️ Lettre à moi-même Écris à toi dans 3 mois › | Progrès | Suit son écran. |  | non |
| S-0241 | Bouton | #/library/generate | ✋ Doigts | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0242 | Bouton | #/library/best | ✋ Doigts | Séances > Exercices > Top exercices pour toi | Suit son écran. |  | non |
| S-0243 | Bouton | #/library/seance/<id> | ✋ Doigts | Séances > Mes séances > fiche d’une séance | Suit son écran. |  | non |
| S-0244 | Bouton | #/library/seance/<id> | ✍️ Écrire des exercices | Séances > Mes séances > fiche d’une séance | Suit son écran. |  | non |
| S-0245 | Bouton | #/profile/goals | ✍️ Écrire mon objectif avec mes mots | Progrès > Objectifs | Suit son écran. |  | non |
| S-0246 | Bouton | #/home | ✍️ Je l’écris moi-même | Accueil | Suit son écran. |  | non |
| S-0247 | Bouton | #/library/climbplan | ✍️ Je préfère l’écrire moi-même Page blanche : tes exercices, ton ordre, tes dur | Séances > Créer > Je règle chaque étape | Suit son écran. |  | non |
| S-0248 | Bouton | #/profile | ✍️ Mes ajouts Mes propres choix ajoutés aux listes › | Profil | Suit son écran. Mène à « Profil > Mes listes personnelles » : texte du bouton à garder cohérent. |  | non |
| S-0249 | Bouton | #/library/generate | ✏️ Je compose | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0250 | Bouton | #/settings/admin | ✏️ Modifier le site Toucher une page pour la modifier, textes, barre du bas, ann | Paramètres > Administration | Suit son écran. Mène à « Paramètres > Administration > Modifier le site » : texte du bouton à garder cohérent. |  | non |
| S-0251 | Bouton | #/settings/studio | ✏️ Modifier les textes Touche n’importe quel texte de l’app et réécris-le pour t | Paramètres > Administration > Modifier le site | Suit son écran. |  | non |
| S-0252 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | ✓ Enregistrer | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0253 | Bouton | #/home | ✓ Raconter ma séance | Accueil | Suit son écran. |  | non |
| S-0254 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | ✕ Quitter | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0255 | Bouton | #/library/catalog | ✨ Adapté à moi | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0256 | Bouton | #/library/seances | ✨ Créer une séance | Séances > Mes séances | Suit son écran. |  | non |
| S-0257 | Bouton sans action nommée | #/profile/mine | ✨ Mes envies de séance | Profil > Mes listes personnelles | Suit son écran. |  | non |
| S-0258 | Bouton | #/library/catalog | ✨ Pour toi d’abord | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0259 | Bouton | #/settings/content | ❓ Questions fréquentes et sources Dans Aide : ✏️ sur chaque question et chaque s | Paramètres > Administration > Séances, exercices et objectifs | Suit son écran. Mène à « Paramètres > Aide et nouveautés » : texte du bouton à garder cohérent. |  | non |
| S-0260 | Bouton sans action nommée | #/profile/understand | ❔ Ce qui manque 2 | Profil > Ce que l’app a compris > Pourquoi ces conseils | Suit son écran. |  | non |
| S-0261 | Bouton | #/library/generate | ❤️ Cardio | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0262 | Bouton | #/library/best | ❤️ Cardio | Séances > Exercices > Top exercices pour toi | Suit son écran. |  | non |
| S-0263 | Bouton | #/library/catalog | ❤️ Cardio à la maison, sans sauter 25 min · Le cœur monte sans impacts › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0264 | Bouton | #/profile/goals | ❤️ Être en meilleure santé | Progrès > Objectifs | Suit son écran. |  | non |
| S-0265 | Bouton | #/profile | ❤️ Mon corps et mes préférences Poids, âge, forme, aime / évite, zones à ménager | Profil | Suit son écran. Mène à « Profil > Mon corps et mes préférences » : texte du bouton à garder cohérent. |  | non |
| S-0266 | Bouton | #/profile/climbing | ⭐ Mes envies Les blocs et voies à essayer, par site › | Progrès > Carnet d’escalade | Suit son écran. |  | non |
| S-0267 | Bouton | #/library/catalog | ⭐ Mes favoris | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0268 | Bouton | #/profile/equipment | 🌄 ＋ Falaise | Profil > Mes lieux et matériel | Suit son écran. |  | non |
| S-0269 | Bouton | #/library/catalog | 🌊 Continuité : longtemps sans être bouteille 50 min · Grimper longtemps à faibl | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0270 | Bouton | #/library/exercises | 🌍 ＋ Exercice pour tout le monde | Séances > Exercices | Suit son écran. |  | non |
| S-0271 | Bouton | #/settings/members | 🌍 Bibliothèque commune Séances partagées par les membres : relire, masquer › | Paramètres > Administration > Signalements et demandes | Suit son écran. Mène à « Séances > Communauté > Bibliothèque commune » : texte du bouton à garder cohérent. |  | non |
| S-0272 | Bouton | #/library | 🌍 Bibliothèque commune Séances partagées par les membres (non vérifiées) › | Séances (+ 1 autre(s) endroit(s)) | Présent dans 2 endroits proposés : Séances ; Séances > Communauté > Bibliothèque commune (raccourci accepté : plan §7.5) Mène à « Séances > Communauté > Bibliothèque commune » : texte du bouton à garder cohérent. |  | non |
| S-0273 | Bouton | #/profile | 🌍 Partage Je choisis ce que je partage › | Profil | Suit son écran. Mène à « Profil > Partage » : texte du bouton à garder cohérent. |  | non |
| S-0274 | Bouton | #/profile/climbing | 🌤️ Conditions en falaise Ajoute une falaise (avec ses coordonnées) › | Progrès > Carnet d’escalade | Suit son écran. |  | non |
| S-0275 | Bouton | #/library/catalog | 🌱 Débutant | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0276 | Bouton | #/library/generate | 🌱 Mes faiblesses | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0277 | Bouton | #/library/catalog | 🌱 Premier pas : marche et course 25 min · Alterner 2 min de course douce et 1 m | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0278 | Bouton | #/library/catalog | 🌳 Avancé | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0279 | Bouton | #/library/catalog | 🌿 Intermédiaire | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0280 | Bouton | #/library/catalog | 🌿 Récupération active (jour léger) 25 min · Le lendemain d’une grosse séance › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0281 | Bouton | #/profile/body | 🌿 Silhouette affinée | Profil > Mon corps et mes préférences | Suit son écran. |  | non |
| S-0282 | Bouton | #/library/stretch | 🍑 Fessiers | Séances > Séances prêtes > Étirements | Suit son écran. |  | non |
| S-0283 | Bouton | #/library/catalog | 🍑 Fessiers à la maison 35 min · Ponts, fentes et une jambe à la fois › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0284 | Bouton | #/profile/body | 🍑 Fessiers plus galbés | Profil > Mon corps et mes préférences | Suit son écran. |  | non |
| S-0285 | Bouton | #/profile/body | 🍫 Abdos visibles | Profil > Mon corps et mes préférences | Suit son écran. |  | non |
| S-0286 | Bouton | #/profile/climbing | 🎒 Matériel : bien choisir Chaussons, corde, crashpad… et quand les changer › | Progrès > Carnet d’escalade | Suit son écran. |  | non |
| S-0287 | Bouton | #/library/catalog | 🎨 Tous les styles en une séance 60 min · Dalle, dévers, talons, dynos › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0288 | Bouton | #/progress | 🎯 Me proposer une séance | Progrès | Suit son écran. |  | non |
| S-0289 | Bouton | #/library/generate | 🎯 Mes objectifs | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0290 | Bouton | #/settings/data | 🎯 Mes objectifs et performances 6 objectifs en cours 0 performance notée 0 bloc | Paramètres > Données | Suit son écran. Mène à « Progrès > Objectifs » : texte du bouton à garder cohérent. |  | non |
| S-0291 | Bouton | #/home/cal | 🎯 Objectif daté Compétition, course, sortie : un programme à rebours jusqu’à la | Accueil > Planning | Suit son écran. |  | non |
| S-0292 | Bouton | #/profile | 🎯 Objectifs Ce que je veux réussir, avec une date › | Profil | Suit son écran. Mène à « Progrès > Objectifs » : texte du bouton à garder cohérent. |  | non |
| S-0293 | Bouton | #/library/climbplan | 🎯 Objectifs détaillés › | Séances > Créer > Je règle chaque étape | Suit son écran. |  | non |
| S-0294 | Bouton | #/library/catalog | 🎯 Par muscle ou compétence | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0295 | Bouton | #/library/seance/<id> | 🎯 Préparation spécifique | Séances > Mes séances > fiche d’une séance | Suit son écran. |  | non |
| S-0296 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | 🎯 Séance du jour Préparée selon ton niveau et ton temps ▶ | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0297 | Bouton | #/library/climbplan | 🎯 Technique | Séances > Créer > Je règle chaque étape | Suit son écran. |  | non |
| S-0298 | Bouton | #/library/seance/<id> | 🎯 Technique | Séances > Mes séances > fiche d’une séance | Suit son écran. |  | non |
| S-0299 | Bouton | #/library/seance/<id> | 🎯 Technique | Séances > Mes séances > fiche d’une séance | Suit son écran. |  | non |
| S-0300 | Bouton | #/library/catalog | 🏁 Voie : essais après-midi 90 min · Échauffement progressif, à vue puis essais  | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0301 | Bouton | #/library/catalog | 🏃 Allure soutenue (seuil) · 25 min avancé · 2 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0302 | Bouton | #/library/catalog | 🏃 Allure soutenue (seuil) · 25 min intermédiaire · 2 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0303 | Bouton | #/library/catalog | 🏃 Allure soutenue (seuil) · 40 min intermédiaire · 2 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0304 | Bouton | #/library/catalog | 🏃 Allure soutenue (seuil) · 45 min avancé · 2 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0305 | Bouton | #/library/catalog | 🏃 Allure soutenue (seuil) · 45 min débutant · 2 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0306 | Bouton | #/library/catalog | 🏃 Allure soutenue (seuil) · 60 min intermédiaire · 3 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0307 | Bouton | #/progress/records | 🏃 Allures et prévisions de course Depuis ta VMA ou un temps de course › | Progrès > Records, mesures et tests (+ 1 autre(s) endroit(s)) | Présent dans 2 endroits proposés : Progrès > Records, mesures et tests ; Progrès > Records, mesures et tests (adresse de Profil = redirection) | #/progress/records ; #/profile/perfs | oui |
| S-0308 | Bouton | #/home | 🏃 Course | Accueil | Suit son écran. |  | non |
| S-0309 | Bouton | #/library/catalog | 🏃 Course | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0310 | Bouton | #/home/setup | 🏃 Course à pied | Accueil > Compléter mon profil sportif (rappel) ; même fonction que Profil > Mes sports | Suit son écran. |  | non |
| S-0311 | Bouton | #/library/generate | 🏃 Course à pied | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0312 | Bouton | #/library/climbplan | 🏃 Course à pied | Séances > Créer > Je règle chaque étape | Suit son écran. |  | non |
| S-0313 | Bouton | #/library/climbplan | 🏃 Course à pied | Séances > Créer > Je règle chaque étape | Suit son écran. |  | non |
| S-0314 | Bouton | #/settings/content | 🏃 Course à pied | Paramètres > Administration > Séances, exercices et objectifs | Suit son écran. |  | non |
| S-0315 | Bouton | #/library/seance/<id> | 🏃 Course à pied | Séances > Mes séances > fiche d’une séance | Suit son écran. |  | non |
| S-0316 | Bouton | #/profile/activities | 🏃 Course à pied Pas pour l’instant › | Profil > Mes sports | Suit son écran. |  | non |
| S-0317 | Bouton | #/library/catalog | 🏃 Endurance fondamentale · 50 min débutant · 2 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0318 | Bouton | #/library/catalog | 🏃 Gainage antérieur · 15 min avancé · 2 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0319 | Bouton | #/library/catalog | 🏃 Gainage antérieur · 15 min débutant · 5 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0320 | Bouton | #/library/catalog | 🏃 Gainage antérieur · 15 min intermédiaire · 3 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0321 | Bouton | #/library/catalog | 🏃 Gainage antérieur · 30 min intermédiaire · 5 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0322 | Bouton | #/library/catalog | 🏃 Gainage antérieur · 40 min avancé · 5 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0323 | Bouton | #/library/catalog | 🏃 Mobilité des hanches · 15 min intermédiaire · 2 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0324 | Bouton | #/library/catalog | 🏃 Mobilité des hanches · 20 min avancé · 2 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0325 | Bouton | #/library/catalog | 🏃 Mobilité des hanches · 20 min débutant · 5 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0326 | Bouton | #/library/catalog | 🏃 Mobilité des hanches · 30 min débutant · 8 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0327 | Bouton | #/library/catalog | 🏃 Mobilité des hanches · 35 min avancé · 4 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0328 | Bouton | #/library/catalog | 🏃 Mobilité des hanches · 40 min intermédiaire · 6 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0329 | Bouton | #/library/catalog | 🏃 Mobilité des hanches · 45 min intermédiaire · 8 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0330 | Bouton | #/library/catalog | 🏃 Mobilité des hanches · 50 min avancé · 8 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0331 | Bouton | #/library/catalog | 🏃 Technique de course · 20 min débutant · 2 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0332 | Bouton | #/library/catalog | 🏃 Technique de course · 20 min intermédiaire · 2 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0333 | Bouton | #/library/catalog | 🏃 Technique de course · 25 min avancé · 2 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0334 | Bouton | #/library/catalog | 🏃 Technique de course · 35 min avancé · 3 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0335 | Bouton | #/library/catalog | 🏃 Technique de course · 35 min débutant · 6 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0336 | Bouton | #/library/catalog | 🏃 Technique de course · 35 min intermédiaire · 5 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0337 | Bouton | #/library/catalog | 🏃 Technique de course · 45 min intermédiaire · 6 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0338 | Bouton | #/library/catalog | 🏃 Technique de course · 55 min avancé · 6 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0339 | Bouton | #/library/catalog | 🏃 Vitesse · 15 min débutant · 2 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0340 | Bouton | #/library/catalog | 🏃 Vitesse · 20 min avancé · 2 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0341 | Bouton | #/library/catalog | 🏃 Vitesse · 20 min intermédiaire · 2 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0342 | Bouton | #/library/catalog | 🏃 Vitesse · 30 min avancé · 3 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0343 | Bouton | #/library/catalog | 🏃 Vitesse · 30 min intermédiaire · 3 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0344 | Bouton | #/library/catalog | 🏃 Vitesse · 55 min avancé · 4 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0345 | Bouton | #/library/catalog | 🏃 Vitesse · 55 min intermédiaire · 4 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0346 | Bouton | #/profile | 🏅 Mes sports Les sports que je fais, mon niveau › | Profil | Suit son écran. Mène à « Profil > Mes sports » : texte du bouton à garder cohérent. |  | non |
| S-0347 | Bouton | #/progress/history | 🏆 Étapes et records | Progrès > Journal | Suit son écran. |  | non |
| S-0348 | Bouton | #/profile/climbing | 🏆 Mode compétition Tops, zones, essais ; chrono 4 min / 4 min › | Progrès > Carnet d’escalade | Suit son écran. |  | non |
| S-0349 | Bouton sans action nommée | #/profile/map | 🏆 Progression récente 0 | Progrès > Analyse > Mes capacités | Suit son écran. |  | non |
| S-0350 | Bouton | #/profile/climbing | 🏆 Pyramide, maxima et test de doigts Dans Records et mesures › | Progrès > Carnet d’escalade | Suit son écran. Mène à « Progrès > Records, mesures et tests (adresse de Profil = redirection) » : texte du bouton à garder cohérent. |  | non |
| S-0351 | Bouton | #/profile | 🏆 Records et mesures Mesures, records et cotations › | Profil | Suit son écran. Mène à « Progrès > Records, mesures et tests (adresse de Profil = redirection) » : texte du bouton à garder cohérent. |  | non |
| S-0352 | Bouton | #/library/exercises | 🏆 Top exercices pour toi Les plus utiles par catégorie, selon ton profil › | Séances > Exercices | Suit son écran. Mène à « Séances > Exercices > Top exercices pour toi » : texte du bouton à garder cohérent. |  | non |
| S-0353 | Bouton | #/progress/records | 🏊 Compteur de longueurs Natation : distance et temps aux 100 m › | Progrès > Records, mesures et tests (+ 1 autre(s) endroit(s)) | Présent dans 2 endroits proposés : Progrès > Records, mesures et tests ; Progrès > Records, mesures et tests (adresse de Profil = redirection) | #/progress/records ; #/profile/perfs | oui |
| S-0354 | Bouton | #/home/setup | 🏊 Natation | Accueil > Compléter mon profil sportif (rappel) ; même fonction que Profil > Mes sports | Suit son écran. |  | non |
| S-0355 | Bouton | #/library/generate | 🏊 Natation | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0356 | Bouton | #/library/catalog | 🏊 Natation | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0357 | Bouton | #/settings/content | 🏊 Natation | Paramètres > Administration > Séances, exercices et objectifs | Suit son écran. |  | non |
| S-0358 | Bouton | #/library/seance/<id> | 🏊 Natation | Séances > Mes séances > fiche d’une séance | Suit son écran. |  | non |
| S-0359 | Bouton | #/progress/records | 🏋️ Charges max estimées (1RM) D’après tes séries, et le tableau des pourcentage | Progrès > Records, mesures et tests (+ 1 autre(s) endroit(s)) | Présent dans 2 endroits proposés : Progrès > Records, mesures et tests ; Progrès > Records, mesures et tests (adresse de Profil = redirection) | #/progress/records ; #/profile/perfs | oui |
| S-0360 | Bouton | #/library/climbplan | 🏋️ Force | Séances > Créer > Je règle chaque étape | Suit son écran. |  | non |
| S-0361 | Bouton | #/library/seance/<id> | 🏋️ Force | Séances > Mes séances > fiche d’une séance | Suit son écran. |  | non |
| S-0362 | Bouton | #/library | 🏋️ Ma salle de sport Tes machines, la séance du jour, tes charges et réglages › | Séances (+ 1 autre(s) endroit(s)) | Présent dans 2 endroits proposés : Séances ; Séances > Communauté > Bibliothèque commune (raccourci accepté : plan §7.5) Mène à « Séances > Séances prêtes > Ma salle de sport » : texte du bouton à garder cohérent. |  | non |
| S-0363 | Bouton | #/settings/data | 🏋️ Mes séances 0 séance enregistrée Aucune séance faite notée. › | Paramètres > Données | Suit son écran. Mène à « Séances > Mes séances » : texte du bouton à garder cohérent. |  | non |
| S-0364 | Bouton | #/home | 🏋️ Muscu | Accueil | Suit son écran. |  | non |
| S-0365 | Bouton | #/library/catalog | 🏋️ Muscu | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0366 | Bouton | #/home/setup | 🏋️ Musculation | Accueil > Compléter mon profil sportif (rappel) ; même fonction que Profil > Mes sports | Suit son écran. |  | non |
| S-0367 | Bouton | #/library/generate | 🏋️ Musculation | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0368 | Bouton | #/library/climbplan | 🏋️ Musculation | Séances > Créer > Je règle chaque étape | Suit son écran. |  | non |
| S-0369 | Bouton | #/library/climbplan | 🏋️ Musculation | Séances > Créer > Je règle chaque étape | Suit son écran. |  | non |
| S-0370 | Bouton | #/settings/content | 🏋️ Musculation | Paramètres > Administration > Séances, exercices et objectifs | Suit son écran. |  | non |
| S-0371 | Bouton | #/library/seance/<id> | 🏋️ Musculation | Séances > Mes séances > fiche d’une séance | Suit son écran. |  | non |
| S-0372 | Bouton | #/profile/activities | 🏋️ Musculation Pas pour l’instant › | Profil > Mes sports | Suit son écran. |  | non |
| S-0373 | Bouton | #/profile/goals | 🏋️ Prendre du muscle | Progrès > Objectifs | Suit son écran. |  | non |
| S-0374 | Bouton | #/progress/history | 🏋️ Séances | Progrès > Journal | Suit son écran. |  | non |
| S-0375 | Bouton | #/library/catalog | 🏎️ Vitesse : lignes droites et fractionné court 40 min · Éducatifs, accélératio | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0376 | Bouton | #/profile/body | 🏔️ Épaules plus larges | Profil > Mon corps et mes préférences | Suit son écran. |  | non |
| S-0377 | Bouton | #/library/catalog | 🏠 Renfo maison sans matériel 30 min · Tout le corps avec le poids du corps › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0378 | Bouton | #/profile/equipment | 🏢 ＋ Salle d’escalade | Profil > Mes lieux et matériel | Suit son écran. |  | non |
| S-0379 | Bouton | #/library/gym | 🏢 Grande salle complète 43 machines et équipements, à ajuster ensuite › | Séances > Séances prêtes > Ma salle de sport | Suit son écran. |  | non |
| S-0380 | Bouton | #/library/gym | 🏢 Petite salle 13 machines et équipements, à ajuster ensuite › | Séances > Séances prêtes > Ma salle de sport | Suit son écran. |  | non |
| S-0381 | Bouton | #/library/gym | 🏢 Salle classique 29 machines et équipements, à ajuster ensuite › | Séances > Séances prêtes > Ma salle de sport | Suit son écran. |  | non |
| S-0382 | Bouton | #/settings/members | 🐞 Signalements | Paramètres > Administration > Signalements et demandes | Suit son écran. Mène à « Paramètres > Administration > Signalements et demandes » : texte du bouton à garder cohérent. |  | non |
| S-0383 | Bouton | #/settings/news | 🐞 Signaler un bug Un problème ? Dis-le nous › | Paramètres > Aide et nouveautés | Suit son écran. Mène à « Paramètres > Aide et nouveautés » : texte du bouton à garder cohérent. |  | non |
| S-0384 | Bouton | #/library/catalog | 🐢 Footing en endurance fondamentale 40 min · Courir facile, en pouvant parler › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0385 | Bouton | #/settings/maintMode | 🐣 Voir l’app comme un nouveau membre Ce que découvre quelqu’un qui arrive › | Paramètres > Administration > Personnes et accès | Suit son écran. |  | non |
| S-0386 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | 👁 Aperçu | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0387 | Bouton | #/settings/data | 👤 Mon compte Nom affiché : InventaireV1 Mot de passe : enregistré chiffré (pers | Paramètres > Données | Suit son écran. Mène à « Paramètres > Mon compte » : texte du bouton à garder cohérent. |  | non |
| S-0388 | Bouton | #/settings | 👤 Mon compte Nom, mot de passe, déconnexion, suppression › | Paramètres | Suit son écran. Mène à « Paramètres > Mon compte » : texte du bouton à garder cohérent. |  | non |
| S-0389 | Bouton | #/settings/maintMode | 👥 Comptes | Paramètres > Administration > Personnes et accès | Suit son écran. Mène à « Paramètres > Administration > Personnes et accès » : texte du bouton à garder cohérent. |  | non |
| S-0390 | Bouton | #/settings/admin | 👥 Personnes et accès Une carte par compte (rôle, fonctions coupées, accès, mot  | Paramètres > Administration | Suit son écran. Mène à « Paramètres > Administration > Personnes et accès » : texte du bouton à garder cohérent. |  | non |
| S-0391 | Bouton | #/settings/studio | 💡 Ajouter un raccourci Une indication cliquable sur une page, qui mène à une au | Paramètres > Administration > Modifier le site | Suit son écran. |  | non |
| S-0392 | Bouton sans action nommée | #/profile/understand | 💡 Comment l’app décide | Profil > Ce que l’app a compris > Pourquoi ces conseils | Suit son écran. |  | non |
| S-0393 | Bouton | #/settings/news | 💡 Proposer une amélioration Une idée, une modification ? Les administrateurs ré | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-0394 | Bouton | #/profile/body | 💥 Au top | Profil > Mon corps et mes préférences | Suit son écran. |  | non |
| S-0395 | Bouton | #/library/stretch | 💪 Bras (biceps, triceps) | Séances > Séances prêtes > Étirements | Suit son écran. |  | non |
| S-0396 | Bouton | #/profile/body | 💪 Bras plus gros | Profil > Mon corps et mes préférences | Suit son écran. |  | non |
| S-0397 | Bouton | #/library/generate | 💪 Coudes | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0398 | Bouton | #/profile/goals | 💪 Devenir plus fort(e) | Progrès > Objectifs | Suit son écran. |  | non |
| S-0399 | Bouton | #/library/generate | 💪 En forme | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0400 | Bouton | #/library/climbplan | 💪 En forme | Séances > Créer > Je règle chaque étape | Suit son écran. |  | non |
| S-0401 | Bouton | #/library/catalog | 💪 Équilibre · 20 min avancé · 2 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0402 | Bouton | #/library/catalog | 💪 Équilibre · 20 min intermédiaire · 2 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0403 | Bouton | #/library/catalog | 💪 Équilibre · 35 min avancé · 3 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0404 | Bouton | #/library | 💪 Exercices 295 exercices, et le top pour toi › | Séances (+ 1 autre(s) endroit(s)) | Présent dans 2 endroits proposés : Séances ; Séances > Communauté > Bibliothèque commune (raccourci accepté : plan §7.5) Mène à « Séances > Exercices » : texte du bouton à garder cohérent. |  | non |
| S-0405 | Bouton | #/settings/content | 💪 Exercices Ouvre un exercice puis ✏️ Modifier ; ou crée-en un pour tout le mon | Paramètres > Administration > Séances, exercices et objectifs | Suit son écran. Mène à « Séances > Exercices » : texte du bouton à garder cohérent. |  | non |
| S-0406 | Bouton | #/library/seance/<id> | 💪 Force | Séances > Mes séances > fiche d’une séance | Suit son écran. |  | non |
| S-0407 | Bouton | #/library/generate | 💪 Mes forces | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0408 | Bouton | #/library/catalog | 💪 Mobilité des hanches · 15 min avancé · 2 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0409 | Bouton | #/library/catalog | 💪 Mobilité des hanches · 15 min débutant · 4 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0410 | Bouton | #/library/catalog | 💪 Mobilité des hanches · 20 min intermédiaire · 3 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0411 | Bouton | #/library/catalog | 💪 Mobilité des hanches · 30 min débutant · 9 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0412 | Bouton | #/library/catalog | 💪 Mobilité des hanches · 35 min intermédiaire · 5 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0413 | Bouton | #/library/catalog | 💪 Mobilité des hanches · 40 min avancé · 5 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0414 | Bouton | #/library/catalog | 💪 Mobilité des hanches · 55 min avancé · 8 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0415 | Bouton | #/library/catalog | 💪 Mobilité des hanches · 55 min intermédiaire · 10 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0416 | Bouton | #/library/best | 💪 Poussée | Séances > Exercices > Top exercices pour toi | Suit son écran. |  | non |
| S-0417 | Bouton | #/home | 💪 Renfo | Accueil | Suit son écran. |  | non |
| S-0418 | Bouton | #/library/catalog | 💪 Renfo | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0419 | Bouton | #/home/setup | 💪 Renforcement / préparation physique | Accueil > Compléter mon profil sportif (rappel) ; même fonction que Profil > Mes sports | Suit son écran. |  | non |
| S-0420 | Bouton | #/library/generate | 💪 Renforcement / préparation physique | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0421 | Bouton | #/library/climbplan | 💪 Renforcement / préparation physique | Séances > Créer > Je règle chaque étape | Suit son écran. |  | non |
| S-0422 | Bouton | #/settings/content | 💪 Renforcement / préparation physique | Paramètres > Administration > Séances, exercices et objectifs | Suit son écran. |  | non |
| S-0423 | Bouton | #/library/seance/<id> | 💪 Renforcement / préparation physique | Séances > Mes séances > fiche d’une séance | Suit son écran. |  | non |
| S-0424 | Bouton | #/profile/activities | 💪 Renforcement / préparation physique Pas pour l’instant › | Profil > Mes sports | Suit son écran. |  | non |
| S-0425 | Bouton sans action nommée | #/profile/mine | 💪 Zones musclées | Profil > Mes listes personnelles | Suit son écran. |  | non |
| S-0426 | Bouton | #/settings/lab | 💬 Assistant du site | Paramètres > Administration > IA du site | Suit son écran. Mène à « Paramètres > Administration > IA du site » : texte du bouton à garder cohérent. |  | non |
| S-0427 | Bouton | #/settings/studio | 💬 Brouillon avec l’assistant Décris le texte ou l’annonce à préparer › | Paramètres > Administration > Modifier le site | Suit son écran. |  | non |
| S-0428 | Bouton | #/home | 💬 Décrire mon envie | Accueil | Suit son écran. |  | non |
| S-0429 | Bouton | #/settings/admin | 💬 IA du site Assistant du site et laboratoire (facultatifs) › | Paramètres > Administration | Suit son écran. Mène à « Paramètres > Administration > IA du site » : texte du bouton à garder cohérent. |  | non |
| S-0430 | Bouton | #/settings/lab | 💻 Proposer dans le code | Paramètres > Administration > IA du site | Suit son écran. |  | non |
| S-0431 | Bouton | #/settings/audit | 💻 Propositions de code | Paramètres > Administration > Données et sauvegardes | Suit son écran. Mène à « Paramètres > Administration > Données et sauvegardes » : texte du bouton à garder cohérent. |  | non |
| S-0432 | Bouton | #/progress | 📅 Mon année en sport Tes chiffres, tes sports, tes réussites › | Progrès | Suit son écran. |  | non |
| S-0433 | Bouton | #/home/cal | 📅 Ta semaine en 10 secondes Le bilan de la semaine en cours › | Accueil > Planning | Suit son écran. |  | non |
| S-0434 | Bouton | #/profile/climbing | 📊 Mes styles À vue, flash, après travail ; ce qui te réussit (dévers, dalle…) › | Progrès > Carnet d’escalade | Suit son écran. |  | non |
| S-0435 | Bouton | #/settings/maintMode | 📊 Statistiques anonymes Totaux sur tous les comptes, sans aucune donnée personn | Paramètres > Administration > Personnes et accès | Suit son écran. |  | non |
| S-0436 | Bouton | #/home | 📋 Coller un texte | Accueil | Suit son écran. |  | non |
| S-0437 | Bouton | #/library | 📋 Mes séances Tes séances : lancer, modifier, planifier › | Séances (+ 1 autre(s) endroit(s)) | Présent dans 2 endroits proposés : Séances ; Séances > Communauté > Bibliothèque commune (raccourci accepté : plan §7.5) Mène à « Séances > Mes séances » : texte du bouton à garder cohérent. |  | non |
| S-0438 | Bouton | #/profile | 📋 Mon bilan physique Mes repères et les tests disponibles › | Profil | Suit son écran. Mène à « Progrès > Records, mesures et tests > Mon bilan physique » : texte du bouton à garder cohérent. |  | non |
| S-0439 | Bouton | #/profile/climbing | 📌 Mes projets Rangés avec tes objectifs › | Progrès > Carnet d’escalade | Suit son écran. |  | non |
| S-0440 | Bouton | #/profile/climbing | 📌 Nouveau projet | Progrès > Carnet d’escalade | Suit son écran. |  | non |
| S-0441 | Bouton | #/library/generate | 📍 Lieu et matériel | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0442 | Bouton | #/profile | 📍 Mes lieux Salles, falaises, maison et leur matériel › | Profil | Suit son écran. Mène à « Profil > Mes lieux et matériel » : texte du bouton à garder cohérent. |  | non |
| S-0443 | Bouton | #/settings/data | 📍 Où sont mes données Sur ton téléphone (pour marcher hors connexion) et sur le | Paramètres > Données | Suit son écran. Mène à « Paramètres > Données » : texte du bouton à garder cohérent. |  | non |
| S-0444 | Bouton | #/profile/understand | 📏 3 mesures à faire pour mieux te connaître Dans Records et mesures › | Profil > Ce que l’app a compris > Pourquoi ces conseils | Suit son écran. Mène à « Progrès > Records, mesures et tests (adresse de Profil = redirection) » : texte du bouton à garder cohérent. |  | non |
| S-0445 | Bouton | #/profile/body | 📏 Mensurations | Profil > Mon corps et mes préférences | Suit son écran. |  | non |
| S-0446 | Bouton sans action nommée | #/profile/understand | 📏 Mesuré 0 | Profil > Ce que l’app a compris > Pourquoi ces conseils | Suit son écran. |  | non |
| S-0447 | Bouton | #/progress/history | 📏 Mesures | Progrès > Journal | Suit son écran. |  | non |
| S-0448 | Bouton | #/library | 📖 Carnet de séances 513 séances prêtes, de débutant à avancé, pour chaque sport | Séances (+ 1 autre(s) endroit(s)) | Présent dans 2 endroits proposés : Séances ; Séances > Communauté > Bibliothèque commune (raccourci accepté : plan §7.5) Mène à « Séances > Séances prêtes > Carnet de séances » : texte du bouton à garder cohérent. |  | non |
| S-0449 | Bouton | #/settings/content | 📖 Carnet de séances Ouvre une séance du carnet puis ✏️ Modifier › | Paramètres > Administration > Séances, exercices et objectifs | Suit son écran. Mène à « Séances > Séances prêtes > Carnet de séances » : texte du bouton à garder cohérent. |  | non |
| S-0450 | Bouton | #/library/catalog | 📖 Par sport et niveau | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0451 | Bouton | #/home | 📖 Séance prête | Accueil | Suit son écran. Mène à « Séances > Séances prêtes > Carnet de séances » : texte du bouton à garder cohérent. |  | non |
| S-0452 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | 📚 Mes séances Lancer, créer, modifier | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0453 | Bouton | #/library/catalog | 📚 Tout le carnet | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0454 | Bouton | #/settings/audit | 📜 Journal | Paramètres > Administration > Données et sauvegardes | Suit son écran. Mène à « Paramètres > Administration > Données et sauvegardes » : texte du bouton à garder cohérent. |  | non |
| S-0455 | Bouton | #/progress | 📝 Journal Séances, blocs et voies, mesures, notes, étapes › | Progrès | Suit son écran. Mène à « Progrès > Journal » : texte du bouton à garder cohérent. |  | non |
| S-0456 | Bouton | #/progress/history | 📝 Notes | Progrès > Journal | Suit son écran. |  | non |
| S-0457 | Bouton | #/settings/studio | 📝 Tout ce qui a été modifié | Paramètres > Administration > Modifier le site | Suit son écran. Mène à « Paramètres > Administration > Modifier le site » : texte du bouton à garder cohérent. |  | non |
| S-0458 | Bouton | #/home/cal | 📡 Abonnement agenda Ton planning toujours à jour dans ton agenda (Google, iPhon | Accueil > Planning | Suit son écran. |  | non |
| S-0459 | Bouton | #/settings/studio | 📣 Écrire une annonce Un message à tous, envoyé en notification › | Paramètres > Administration > Modifier le site | Suit son écran. |  | non |
| S-0460 | Bouton | #/settings/data | 📥 Exporter | Paramètres > Données | Suit son écran. |  | non |
| S-0461 | Bouton | #/progress/records | 📥 Importer une activité (GPX, TCX) Depuis ta montre ou ton appli de course › | Progrès > Records, mesures et tests (+ 1 autre(s) endroit(s)) | Présent dans 2 endroits proposés : Progrès > Records, mesures et tests ; Progrès > Records, mesures et tests (adresse de Profil = redirection) | #/progress/records ; #/profile/perfs | oui |
| S-0462 | Bouton | #/settings/audit | 📦 Sauvegarder le contenu commun Télécharger une copie des contenus publiés › | Paramètres > Administration > Données et sauvegardes | Suit son écran. |  | non |
| S-0463 | Bouton | #/settings/members | 📬 Demandes des membres | Paramètres > Administration > Signalements et demandes | Suit son écran. Mène à « Paramètres > Administration > Signalements et demandes » : texte du bouton à garder cohérent. |  | non |
| S-0464 | Bouton | #/settings/admin | 📬 Signalements et demandes Problèmes signalés, demandes des membres, idées à vo | Paramètres > Administration | Suit son écran. Mène à « Paramètres > Administration > Signalements et demandes » : texte du bouton à garder cohérent. |  | non |
| S-0465 | Bouton | #/home/cal | 📲 Ajouter mes séances à l’agenda du téléphone Un fichier, une fois (programme e | Accueil > Planning | Suit son écran. |  | non |
| S-0466 | Bouton | #/home | 📲 Installer | Accueil (+ 1 autre(s) endroit(s)) | Présent dans 2 endroits proposés : Accueil ; Paramètres | #/home ; #/settings ; #/home/dash ; #/settings/main | oui |
| S-0467 | Bouton | #/settings | 📲 Partager le site Lien et QR code à montrer ou envoyer à un proche › | Paramètres | Suit son écran. |  | non |
| S-0468 | Bouton | #/profile/climbing | 📶 Dynamomètre (expérimental) Ta force de doigts mesurée en Bluetooth › | Progrès > Carnet d’escalade | Suit son écran. |  | non |
| S-0469 | Bouton | #/progress | 📷 Photos de progrès Privées : restent sur ce téléphone › | Progrès | Suit son écran. |  | non |
| S-0470 | Bouton | #/progress/history | 📷 Photos et vidéos | Progrès > Journal | Suit son écran. |  | non |
| S-0471 | Bouton sans action nommée | #/profile/map | 🔁 Habitudes 0 | Progrès > Analyse > Mes capacités | Suit son écran. |  | non |
| S-0472 | Bouton | #/library/catalog | 🔄 Circuit cardio-renfo 30 min · Enchaîner les exercices avec peu de repos garde | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0473 | Bouton | #/settings/data | 🔄 Synchronisation État de l’envoi de tes données › | Paramètres > Données | Suit son écran. Mène à « Paramètres > Données > Synchronisation » : texte du bouton à garder cohérent. |  | non |
| S-0474 | Bouton | #/settings/sync | 🔄 Synchroniser maintenant | Paramètres > Données > Synchronisation | Suit son écran. |  | non |
| S-0475 | Bouton | #/library/generate | 🔄 Tout le corps | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0476 | Bouton | #/library/stretch | 🔆 Abdos et flancs | Séances > Séances prêtes > Étirements | Suit son écran. |  | non |
| S-0477 | Bouton | #/profile/goals | 🔋 Avoir plus d’endurance / de cardio | Progrès > Objectifs | Suit son écran. |  | non |
| S-0478 | Bouton | #/library/climbplan | 🔋 Endurance | Séances > Créer > Je règle chaque étape | Suit son écran. |  | non |
| S-0479 | Bouton | #/library/seance/<id> | 🔋 Endurance | Séances > Mes séances > fiche d’une séance | Suit son écran. |  | non |
| S-0480 | Bouton | #/library | 🔍 Rechercher Une séance, un exercice, une capacité… › | Séances (+ 1 autre(s) endroit(s)) | Présent dans 2 endroits proposés : Séances ; Séances > Communauté > Bibliothèque commune (raccourci accepté : plan §7.5) Mène à « Séances > Exercices > Rechercher » : texte du bouton à garder cohérent. |  | non |
| S-0481 | Bouton | #/profile/analyse | 🔍 Tendances et diagnostics Peu travaillé, objectifs délaissés, pourquoi je stag | Progrès > Analyse (page d’entrée du groupe) | Suit son écran. Mène à « Progrès > Analyse > Tendances et diagnostics » : texte du bouton à garder cohérent. |  | non |
| S-0482 | Bouton sans action nommée | #/library/search | 🔎 | Séances > Exercices > Rechercher | Suit son écran. |  | non |
| S-0483 | Bouton | #/library/catalog | 🔎 Filtres 132 séances ▴ | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0484 | Bouton | #/profile | 🔎 Mon analyse Mes capacités : faits, estimations et inconnues › | Profil | Suit son écran. Mène à « Progrès > Analyse (page d’entrée du groupe) » : texte du bouton à garder cohérent. |  | non |
| S-0485 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | 🔎 Pourquoi ? | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0486 | Bouton | #/profile/analyse | 🔎 Pourquoi ces conseils Ce que l’app sait de toi, et ce qui manque › | Progrès > Analyse (page d’entrée du groupe) | Suit son écran. Mène à « Profil > Ce que l’app a compris > Pourquoi ces conseils » : texte du bouton à garder cohérent. |  | non |
| S-0487 | Bouton | #/settings/session | 🔔 Écouter | Paramètres > Affichage > Pendant la séance | Suit son écran. |  | non |
| S-0488 | Bouton | #/settings/audit | 🔔 Notifications de mise à jour | Paramètres > Administration > Données et sauvegardes | Suit son écran. Mène à « Paramètres > Administration > Données et sauvegardes » : texte du bouton à garder cohérent. |  | non |
| S-0489 | Bouton | #/settings/notifs | 🔔 Ouvrir mes notifications | Paramètres > Notifications | Suit son écran. |  | non |
| S-0490 | Bouton | #/settings/data | 🔗 Applications connectées Strava, montres et imports sportifs › | Paramètres > Données | Suit son écran. Mène à « Paramètres > Données > Applications connectées » : texte du bouton à garder cohérent. |  | non |
| S-0491 | Bouton | #/library/catalog | 🔙 Bas du dos solide 30 min · Le bas du dos se protège en le rendant fort et sta | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0492 | Bouton | #/library/stretch | 🔙 Dos (dorsaux, haut du dos) | Séances > Séances prêtes > Étirements | Suit son écran. |  | non |
| S-0493 | Bouton | #/library/generate | 🔙 Dos, lombaires | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0494 | Bouton | #/profile/goals | 🔝 Muscle-up | Progrès > Objectifs | Suit son écran. |  | non |
| S-0495 | Bouton | #/library/catalog | 🔥 Allure seuil (tempo) 45 min · Deux blocs de 10 minutes à allure « confortable | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0496 | Bouton | #/profile/body | 🔥 Corps plus sec (moins de gras) | Profil > Mon corps et mes préférences | Suit son écran. |  | non |
| S-0497 | Bouton | #/library/catalog | 🔥 Échauffement complet anti-blessures 15 min · Course douce, renforcement, équi | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0498 | Bouton | #/library/catalog | 🔥 Fractionné 4 × 4 min 40 min · Quatre blocs de 4 minutes à allure soutenue (90 | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0499 | Bouton | #/library/generate | 🔥 Intense | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0500 | Bouton | #/library/catalog | 🔺 Pyramide de fractionné 55 min · 1-2-3-2-1 min vite avec récupération égale › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0501 | Bouton | #/profile/body | 🔻 Forme en V (dos large, taille fine) | Profil > Mon corps et mes préférences | Suit son écran. |  | non |
| S-0502 | Bouton | #/home/cal | 🕒 Mes disponibilités Les jours et heures où tu peux t’entraîner › | Accueil > Planning | Suit son écran. |  | non |
| S-0503 | Bouton | #/library/stretch | 🖐️ Avant-bras et doigts | Séances > Séances prêtes > Étirements | Suit son écran. |  | non |
| S-0504 | Bouton | #/progress | 🖨️ Rapport du mois À imprimer ou enregistrer en PDF › | Progrès | Suit son écran. |  | non |
| S-0505 | Bouton | #/settings/studio | 🖼️ Essais d’icônes sur mon compte Essayer une autre icône de l’app ou des notif | Paramètres > Administration > Modifier le site | Suit son écran. Mène à « Paramètres > Administration > Modifier le site > Icône de l’appli » : texte du bouton à garder cohérent. |  | non |
| S-0506 | Bouton | #/settings/studio | 🖼️ Icône de l’appli | Paramètres > Administration > Modifier le site | Suit son écran. |  | non |
| S-0507 | Bouton | #/settings/notifs | 🖼️ Icône et image des notifications Elles se changent dans Paramètres › Afficha | Paramètres > Notifications | Suit son écran. Mène à « Paramètres > Affichage » : texte du bouton à garder cohérent. |  | non |
| S-0508 | Bouton | #/settings/admin | 🗄️ Données et sauvegardes Sauvegarde, santé des données, journal, notifications | Paramètres > Administration | Suit son écran. Mène à « Paramètres > Administration > Données et sauvegardes » : texte du bouton à garder cohérent. |  | non |
| S-0509 | Bouton | #/library/seance/<id> | 🗑 Supprimer cette séance vide | Séances > Mes séances > fiche d’une séance | Suit son écran. |  | non |
| S-0510 | Bouton | #/progress | 🗓️ Lancer une saison 4 semaines, un thème, un petit objectif par semaine › | Progrès | Suit son écran. |  | non |
| S-0511 | Bouton sans action nommée | #/profile/understand | 🗣️ Déclaré 0 | Profil > Ce que l’app a compris > Pourquoi ces conseils | Suit son écran. |  | non |
| S-0512 | Bouton | #/settings/news | 🗳️ Idées à voter Les idées retenues par l’équipe : vote pour celles que tu veux | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-0513 | Bouton | #/settings/members | 🗳️ Idées à voter Publier une idée et suivre son avancement › | Paramètres > Administration > Signalements et demandes | Suit son écran. |  | non |
| S-0514 | Bouton | #/profile/analyse | 🗺️ Mes capacités Forces et points à travailler, muscles travaillés › | Progrès > Analyse (page d’entrée du groupe) | Suit son écran. Mène à « Progrès > Analyse > Mes capacités » : texte du bouton à garder cohérent. |  | non |
| S-0515 | Bouton | #/settings/data | 🤖 Ce qui part vers une IA Rien n’est envoyé à une IA sans que tu le demandes (b | Paramètres > Données | Suit son écran. Mène à « Paramètres > Données » : texte du bouton à garder cohérent. |  | non |
| S-0516 | Bouton | #/library/exercises | 🤖 Créer un exercice avec l’assistant Écris « clipage », « pompes diamant »… ell | Séances > Exercices | Suit son écran. |  | non |
| S-0517 | Bouton | #/home/cal | 🤖 Ma semaine automatique Les 7 prochains jours proposés d’après tes créneaux, t | Accueil > Planning | Suit son écran. |  | non |
| S-0518 | Bouton | #/library/generate | 🤚 Poignets | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0519 | Bouton | #/home/cal | 🤝 Partager ma semaine Pour caler des séances avec un partenaire › | Accueil > Planning | Suit son écran. |  | non |
| S-0520 | Bouton | #/library/stretch | 🤷 Épaules | Séances > Séances prêtes > Étirements | Suit son écran. |  | non |
| S-0521 | Bouton | #/library/catalog | 🤸 Calisthenics | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0522 | Bouton | #/home/setup | 🤸 Calisthenics (street workout) | Accueil > Compléter mon profil sportif (rappel) ; même fonction que Profil > Mes sports | Suit son écran. |  | non |
| S-0523 | Bouton | #/library/generate | 🤸 Calisthenics (street workout) | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0524 | Bouton | #/library/climbplan | 🤸 Calisthenics (street workout) | Séances > Créer > Je règle chaque étape | Suit son écran. |  | non |
| S-0525 | Bouton | #/library/climbplan | 🤸 Calisthenics (street workout) | Séances > Créer > Je règle chaque étape | Suit son écran. |  | non |
| S-0526 | Bouton | #/settings/content | 🤸 Calisthenics (street workout) | Paramètres > Administration > Séances, exercices et objectifs | Suit son écran. |  | non |
| S-0527 | Bouton | #/library/seance/<id> | 🤸 Calisthenics (street workout) | Séances > Mes séances > fiche d’une séance | Suit son écran. |  | non |
| S-0528 | Bouton | #/profile/activities | 🤸 Calisthenics (street workout) Pas pour l’instant › | Profil > Mes sports | Suit son écran. |  | non |
| S-0529 | Bouton | #/library/catalog | 🤸 Équilibre · 20 min avancé · 2 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0530 | Bouton | #/library/catalog | 🤸 Équilibre · 20 min intermédiaire · 2 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0531 | Bouton | #/library/catalog | 🤸 Équilibre · 35 min avancé · 3 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0532 | Bouton | #/profile/goals | 🤸 Équilibre sur les mains | Progrès > Objectifs | Suit son écran. |  | non |
| S-0533 | Bouton | #/library/generate | 🤸 Figures (front lever, drapeau…) | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0534 | Bouton | #/library/catalog | 🤸 Force des jambes · 20 min intermédiaire · 2 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0535 | Bouton | #/library/catalog | 🤸 Force des jambes · 25 min avancé · 2 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0536 | Bouton | #/library/climbplan | 🤸 Mobilité | Séances > Créer > Je règle chaque étape | Suit son écran. |  | non |
| S-0537 | Bouton | #/library/catalog | 🤸 Mobilité des hanches · 15 min avancé · 2 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0538 | Bouton | #/library/catalog | 🤸 Mobilité des hanches · 15 min débutant · 4 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0539 | Bouton | #/library/catalog | 🤸 Mobilité des hanches · 20 min intermédiaire · 3 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0540 | Bouton | #/library/catalog | 🤸 Mobilité des hanches · 30 min débutant · 9 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0541 | Bouton | #/library/catalog | 🤸 Mobilité des hanches · 35 min intermédiaire · 5 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0542 | Bouton | #/library/catalog | 🤸 Mobilité des hanches · 40 min avancé · 5 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0543 | Bouton | #/library/catalog | 🤸 Mobilité des hanches · 55 min avancé · 8 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0544 | Bouton | #/library/catalog | 🤸 Mobilité des hanches · 55 min intermédiaire · 10 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0545 | Bouton | #/library/catalog | 🤸 Poussée horizontale · 15 min débutant · 4 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0546 | Bouton | #/library/catalog | 🤸 Poussée horizontale · 20 min intermédiaire · 3 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0547 | Bouton | #/library/catalog | 🤸 Poussée verticale · 15 min intermédiaire · 2 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0548 | Bouton | #/library/catalog | 🤸 Poussée verticale · 25 min avancé · 2 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0549 | Bouton | #/profile/goals | 🤸 Réussir une figure (front lever, drapeau…) | Progrès > Objectifs | Suit son écran. |  | non |
| S-0550 | Bouton | #/library/catalog | 🤸 Souplesse complète (grand écart, pancake) 35 min · Pancake, fente du canapé,  | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0551 | Bouton | #/library/stretch | 🦋 Hanches (avant, adducteurs) | Séances > Séances prêtes > Étirements | Suit son écran. |  | non |
| S-0552 | Bouton | #/library/stretch | 🦵 Arrière des cuisses (ischio-jambiers) | Séances > Séances prêtes > Étirements | Suit son écran. |  | non |
| S-0553 | Bouton | #/library/generate | 🦵 Genoux | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0554 | Bouton | #/library/best | 🦵 Jambes | Séances > Exercices > Top exercices pour toi | Suit son écran. |  | non |
| S-0555 | Bouton | #/profile/body | 🦵 Jambes plus musclées | Profil > Mon corps et mes préférences | Suit son écran. |  | non |
| S-0556 | Bouton | #/library/catalog | 🦵 Jambes sans matériel 40 min · Fentes bulgares, squats, chaise et mollets › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0557 | Bouton | #/profile/goals | 🦵 Pistol squat | Progrès > Objectifs | Suit son écran. |  | non |
| S-0558 | Bouton | #/library/generate | 🦶 Chevilles | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0559 | Bouton | #/library/stretch | 🦶 Mollets et chevilles | Séances > Séances prêtes > Étirements | Suit son écran. |  | non |
| S-0560 | Bouton | #/library/catalog | 🦶 Pieds précis et dalle 45 min · Pieds silencieux, précision et équilibre › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0561 | Bouton | #/library/catalog | 🦶 Premiers blocs : pieds et équilibre 45 min · Grimper avec les jambes plutôt q | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0562 | Bouton | #/library/generate | 🦾 Épaules | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0563 | Bouton | #/library/stretch | 🦿 Avant des cuisses (quadriceps) | Séances > Séances prêtes > Étirements | Suit son écran. |  | non |
| S-0564 | Bouton | #/library/stretch | 🧍 Bas du dos | Séances > Séances prêtes > Étirements | Suit son écran. |  | non |
| S-0565 | Bouton | #/profile/body | 🧍 Meilleure posture | Profil > Mon corps et mes préférences | Suit son écran. |  | non |
| S-0566 | Bouton | #/library/catalog | 🧗 4 × 4 blocs 45 min · Quatre blocs faciles enchaînés, 4 fois › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0567 | Bouton | #/home | 🧗 Bloc | Accueil | Suit son écran. |  | non |
| S-0568 | Bouton | #/progress/history | 🧗 Blocs et voies | Progrès > Journal | Suit son écran. |  | non |
| S-0569 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | 🧗 Carnet Blocs, voies et projets | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0570 | Bouton | #/library/catalog | 🧗 Coordination · 20 min intermédiaire · 2 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0571 | Bouton | #/library/catalog | 🧗 Coordination · 25 min avancé · 2 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0572 | Bouton | #/settings/content | 🧗 Cotations et styles Dans Profil › Mes sports : crée un système ou un style, p | Paramètres > Administration > Séances, exercices et objectifs | Suit son écran. Mène à « Profil > Mes sports » : texte du bouton à garder cohérent. |  | non |
| S-0573 | Bouton | #/library/catalog | 🧗 Équilibre · 20 min débutant · 4 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0574 | Bouton | #/library/catalog | 🧗 Équilibre · 20 min intermédiaire · 2 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0575 | Bouton | #/library/catalog | 🧗 Équilibre · 25 min avancé · 2 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0576 | Bouton | #/library/catalog | 🧗 Équilibre · 30 min débutant · 6 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0577 | Bouton | #/library/catalog | 🧗 Équilibre · 35 min avancé · 3 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0578 | Bouton | #/library/catalog | 🧗 Équilibre · 40 min intermédiaire · 5 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0579 | Bouton | #/library/catalog | 🧗 Équilibre · 45 min intermédiaire · 6 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0580 | Bouton | #/library/catalog | 🧗 Équilibre · 55 min avancé · 6 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0581 | Bouton | #/library/catalog | 🧗 Escalade | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0582 | Bouton | #/home/setup | 🧗 Escalade — bloc | Accueil > Compléter mon profil sportif (rappel) ; même fonction que Profil > Mes sports | Suit son écran. |  | non |
| S-0583 | Bouton | #/library/generate | 🧗 Escalade — bloc | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0584 | Bouton | #/library/climbplan | 🧗 Escalade — bloc | Séances > Créer > Je règle chaque étape | Suit son écran. |  | non |
| S-0585 | Bouton | #/library/climbplan | 🧗 Escalade — bloc | Séances > Créer > Je règle chaque étape | Suit son écran. |  | non |
| S-0586 | Bouton | #/settings/content | 🧗 Escalade — bloc | Paramètres > Administration > Séances, exercices et objectifs | Suit son écran. |  | non |
| S-0587 | Bouton | #/library/seance/<id> | 🧗 Escalade — bloc | Séances > Mes séances > fiche d’une séance | Suit son écran. |  | non |
| S-0588 | Bouton | #/profile/activities | 🧗 Escalade — bloc Pas pour l’instant › | Profil > Mes sports | Suit son écran. |  | non |
| S-0589 | Bouton sans action nommée | #/profile/activities | 🧗 Escalade : cotations et styles | Profil > Mes sports | Suit son écran. |  | non |
| S-0590 | Bouton | #/settings/data | 🧗 Mes sports et lieux Aucun sport choisi. Aucun lieu décrit. › | Paramètres > Données | Suit son écran. Mène à « Profil > Mes sports » : texte du bouton à garder cohérent. |  | non |
| S-0591 | Bouton | #/library/catalog | 🧗 Mobilité des hanches · 15 min avancé · 2 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0592 | Bouton | #/library/catalog | 🧗 Mobilité des hanches · 15 min débutant · 4 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0593 | Bouton | #/library/catalog | 🧗 Mobilité des hanches · 20 min intermédiaire · 3 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0594 | Bouton | #/library/catalog | 🧗 Mobilité des hanches · 30 min débutant · 9 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0595 | Bouton | #/library/catalog | 🧗 Mobilité des hanches · 35 min intermédiaire · 5 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0596 | Bouton | #/library/catalog | 🧗 Mobilité des hanches · 40 min avancé · 5 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0597 | Bouton | #/library/catalog | 🧗 Mobilité des hanches · 55 min avancé · 8 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0598 | Bouton | #/library/catalog | 🧗 Mobilité des hanches · 55 min intermédiaire · 10 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0599 | Bouton | #/library/catalog | 🧗 Précision des pieds · 20 min débutant · 2 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0600 | Bouton | #/profile/goals | 🧗 Progresser en escalade | Progrès > Objectifs | Suit son écran. |  | non |
| S-0601 | Bouton | #/library/catalog | 🧗 Technique d’escalade · 20 min débutant · 2 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0602 | Bouton | #/library/catalog | 🧗 Technique d’escalade · 25 min intermédiaire · 2 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0603 | Bouton | #/library/catalog | 🧗 Technique d’escalade · 35 min débutant · 4 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0604 | Bouton | #/library/catalog | 🧗 Technique d’escalade · 35 min intermédiaire · 2 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0605 | Bouton | #/library/catalog | 🧗 Technique d’escalade · 40 min avancé · 2 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0606 | Bouton | #/library/catalog | 🧗 Technique d’escalade · 55 min débutant · 7 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0607 | Bouton | #/library/catalog | 🧗 Technique d’escalade · 55 min intermédiaire · 4 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0608 | Bouton | #/library/catalog | 🧗 Technique d’escalade · 60 min avancé · 3 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0609 | Bouton | #/library/best | 🧗 Tirage | Séances > Exercices > Top exercices pour toi | Suit son écran. |  | non |
| S-0610 | Bouton | #/home/setup | 🧗‍♂️ Escalade — voie | Accueil > Compléter mon profil sportif (rappel) ; même fonction que Profil > Mes sports | Suit son écran. |  | non |
| S-0611 | Bouton | #/library/generate | 🧗‍♂️ Escalade — voie | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0612 | Bouton | #/library/climbplan | 🧗‍♂️ Escalade — voie | Séances > Créer > Je règle chaque étape | Suit son écran. |  | non |
| S-0613 | Bouton | #/library/climbplan | 🧗‍♂️ Escalade — voie | Séances > Créer > Je règle chaque étape | Suit son écran. |  | non |
| S-0614 | Bouton | #/settings/content | 🧗‍♂️ Escalade — voie | Paramètres > Administration > Séances, exercices et objectifs | Suit son écran. |  | non |
| S-0615 | Bouton | #/library/seance/<id> | 🧗‍♂️ Escalade — voie | Séances > Mes séances > fiche d’une séance | Suit son écran. |  | non |
| S-0616 | Bouton | #/profile/activities | 🧗‍♂️ Escalade — voie Pas pour l’instant › | Profil > Mes sports | Suit son écran. |  | non |
| S-0617 | Bouton | #/library/catalog | 🧗‍♂️ Gainage antérieur · 15 min débutant · 4 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0618 | Bouton | #/library/catalog | 🧗‍♂️ Gainage antérieur · 20 min avancé · 2 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0619 | Bouton | #/library/catalog | 🧗‍♂️ Gainage antérieur · 20 min intermédiaire · 3 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0620 | Bouton | #/library/catalog | 🧗‍♂️ Gainage antérieur · 35 min avancé · 4 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0621 | Bouton | #/library/catalog | 🧗‍♂️ Précision des pieds · 20 min débutant · 2 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0622 | Bouton | #/library/catalog | 🧗‍♂️ Technique d’escalade · 20 min débutant · 2 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0623 | Bouton | #/library/catalog | 🧗‍♂️ Technique d’escalade · 25 min intermédiaire · 2 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0624 | Bouton | #/library/catalog | 🧗‍♂️ Technique d’escalade · 30 min intermédiaire · 2 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0625 | Bouton | #/library/catalog | 🧗‍♂️ Technique d’escalade · 35 min débutant · 4 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0626 | Bouton | #/library/catalog | 🧗‍♂️ Technique d’escalade · 40 min avancé · 2 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0627 | Bouton | #/library/catalog | 🧗‍♂️ Technique d’escalade · 55 min intermédiaire · 4 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0628 | Bouton | #/library/catalog | 🧗‍♂️ Technique d’escalade · 60 min avancé · 3 exercices ciblés › | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0629 | Bouton | #/home | 🧗‍♂️ Voie | Accueil | Suit son écran. |  | non |
| S-0630 | Bouton | #/library | 🧘 Étirements Une séance d’étirement adaptée à ta séance : muscles, lieu, délai, | Séances (+ 1 autre(s) endroit(s)) | Présent dans 2 endroits proposés : Séances ; Séances > Communauté > Bibliothèque commune (raccourci accepté : plan §7.5) Mène à « Séances > Séances prêtes > Étirements » : texte du bouton à garder cohérent. |  | non |
| S-0631 | Bouton | #/profile/goals | 🧘 Être plus souple, bouger mieux | Progrès > Objectifs | Suit son écran. |  | non |
| S-0632 | Bouton | #/library/generate | 🧘 Mobilité | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0633 | Bouton | #/library/best | 🧘 Mobilité | Séances > Exercices > Top exercices pour toi | Suit son écran. |  | non |
| S-0634 | Bouton | #/library/seance/<id> | 🧘 Mobilité | Séances > Mes séances > fiche d’une séance | Suit son écran. |  | non |
| S-0635 | Bouton | #/library/seance/<id> | 🧘 Mobilité | Séances > Mes séances > fiche d’une séance | Suit son écran. |  | non |
| S-0636 | Bouton | #/library/catalog | 🧘 Mobilité avant l’effort 15 min · Des mouvements actifs plutôt que de longs ét | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0637 | Bouton | #/library/catalog | 🧘 Mobilité des hanches 25 min · Rotations contrôlées, squat profond, cosaque et | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0638 | Bouton | #/library/stretch | 🧘 Préparer mes étirements | Séances > Séances prêtes > Étirements | Suit son écran. |  | non |
| S-0639 | Bouton | #/settings/lab | 🧠 Laboratoire | Paramètres > Administration > IA du site | Suit son écran. Mène à « Paramètres > Administration > IA du site » : texte du bouton à garder cohérent. |  | non |
| S-0640 | Bouton | #/library/stretch | 🧣 Cou et trapèzes | Séances > Séances prêtes > Étirements | Suit son écran. |  | non |
| S-0641 | Bouton | #/home | 🧩 Je règle chaque étape | Accueil | Suit son écran. |  | non |
| S-0642 | Bouton | #/profile | 🧩 Mes phases Échauffement, spray wall, no foot… proposées quand tu crées une sé | Profil | Suit son écran. Mène à « Séances > Mes phases (adresse de Profil = simple raccourci) » : texte du bouton à garder cohérent. |  | non |
| S-0643 | Bouton | #/profile | 🧩 Mettre à jour mon profil sportif Quelques questions : sports, niveau, temps,  | Profil | Suit son écran. |  | non |
| S-0644 | Bouton | #/settings/studio | 🧩 Modifier une page en la touchant Glisse les blocs au doigt, change leur taill | Paramètres > Administration > Modifier le site | Suit son écran. Mène à « Accueil » : texte du bouton à garder cohérent. |  | non |
| S-0645 | Bouton | #/profile/climbing | 🧩 Mon pan Photo de ton pan : des blocs générés au hasard › | Progrès > Carnet d’escalade | Suit son écran. |  | non |
| S-0646 | Bouton | #/settings/admin | 🧩 Séances, exercices et objectifs Exercices, séances prêtes, intentions par spo | Paramètres > Administration | Suit son écran. Mène à « Paramètres > Administration > Séances, exercices et objectifs » : texte du bouton à garder cohérent. |  | non |
| S-0647 | Bouton | #/settings/studio | 🧪 Brouillons et publication | Paramètres > Administration > Modifier le site | Suit son écran. Mène à « Paramètres > Administration > Modifier le site » : texte du bouton à garder cohérent. |  | non |
| S-0648 | Bouton | #/profile/analyse | 🧪 Lab Tester une idée sur quelques semaines › | Progrès > Analyse (page d’entrée du groupe) | Suit son écran. Mène à « Progrès > Analyse > Lab (expériences) » : texte du bouton à garder cohérent. |  | non |
| S-0649 | Bouton | #/settings/studio | 🧭 Barre du bas Ordre, nom et icône des 4 onglets du bas, pour tout le monde › | Paramètres > Administration > Modifier le site | Suit son écran. |  | non |
| S-0650 | Bouton | #/library/generate | 🧭 Intentions | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0651 | Bouton | #/settings/updates | 🧭 Lancer la visite (1 étape) | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-0652 | Bouton | #/settings/updates | 🧭 Lancer la visite (2 étapes) | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-0653 | Bouton | #/settings/updates | 🧭 Lancer la visite (3 étapes) | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-0654 | Bouton | #/settings/updates | 🧭 Lancer la visite (4 étapes) | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-0655 | Bouton | #/settings/updates | 🧭 Lancer la visite (5 étapes) | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-0656 | Bouton | #/settings/updates | 🧭 Lancer la visite (6 étapes) | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-0657 | Bouton | #/settings/updates | 🧭 Lancer la visite (7 étapes) | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-0658 | Bouton sans action nommée | #/profile/understand | 🧮 Calculé 2 | Profil > Ce que l’app a compris > Pourquoi ces conseils | Suit son écran. |  | non |
| S-0659 | Bouton | #/library/catalog | 🧰 Faisable avec mon matériel | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0660 | Bouton sans action nommée | #/profile/map | 🧰 Matériel 1 | Progrès > Analyse > Mes capacités | Suit son écran. |  | non |
| S-0661 | Bouton sans action nommée | #/profile/mine | 🧰 Mon matériel | Profil > Mes listes personnelles | Suit son écran. |  | non |
| S-0662 | Bouton | #/settings/studio | 🧰 Outils | Paramètres > Administration > Modifier le site (+ 3 autre(s) endroit(s)) | Présent dans 4 endroits proposés : Paramètres > Administration > Modifier le site ; Paramètres > Administration > Données et sauvegardes ; Paramètres > Administration > Personnes et accès ; Paramètres > Administration > Signalements et demandes | #/settings/studio ; #/settings/audit ; #/settings/health ; #/settings/maint | oui |
| S-0663 | Bouton | #/settings/audit | 🧰 Pistes de correction | Paramètres > Administration > Données et sauvegardes | Suit son écran. Mène à « Paramètres > Administration > Données et sauvegardes » : texte du bouton à garder cohérent. |  | non |
| S-0664 | Bouton | #/library/generate | 🧱 Gainage | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0665 | Bouton | #/library/best | 🧱 Gainage | Séances > Exercices > Top exercices pour toi | Suit son écran. |  | non |
| S-0666 | Bouton | #/library/seance/<id> | 🧱 Gainage | Séances > Mes séances > fiche d’une séance | Suit son écran. |  | non |
| S-0667 | Bouton | #/library/generate | 🩹 À ménager pour cette séance | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0668 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | 🩹 J’ai mal | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0669 | Bouton sans action nommée | #/profile/mine | 🩹 Zones à ménager | Profil > Mes listes personnelles | Suit son écran. |  | non |
| S-0670 | Bouton | #/settings/data | 🩺 Mon corps et ma santé Poids : jamais noté. Zones à ménager : aucune. Douleurs | Paramètres > Données | Suit son écran. Mène à « Profil > Mon corps et mes préférences » : texte du bouton à garder cohérent. |  | non |
| S-0671 | Bouton | #/settings/audit | 🩺 Santé des données | Paramètres > Administration > Données et sauvegardes | Suit son écran. Mène à « Paramètres > Administration > Données et sauvegardes » : texte du bouton à garder cohérent. |  | non |
| S-0672 | Bouton | #/settings/sync | 🩺 Tester le serveur | Paramètres > Données > Synchronisation | Suit son écran. |  | non |
| S-0673 | Bouton sans action nommée | #/profile/mine | 🪂 Raisons de chute | Profil > Mes listes personnelles | Suit son écran. |  | non |
| S-0674 | Bouton sans action nommée | #/profile/mine | 🪞 Ce que j’aimerais changer | Profil > Mes listes personnelles | Suit son écran. |  | non |
| S-0675 | Bouton | #/profile/goals | 🪞 Changer ma silhouette (V, abdos…) | Progrès > Objectifs | Suit son écran. |  | non |
| S-0676 | Bouton | #/library/seance/<id> | 🫀 Endurance | Séances > Mes séances > fiche d’une séance | Suit son écran. |  | non |
| S-0677 | Bouton | #/library/generate | 🫀 Muscles | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0678 | Bouton | #/library/stretch | 🫁 Pectoraux | Séances > Séances prêtes > Étirements | Suit son écran. |  | non |
| S-0679 | Bouton | #/profile/body | 😀 En forme | Profil > Mon corps et mes préférences | Suit son écran. |  | non |
| S-0680 | Bouton | #/library/generate | 😌 Tranquille | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0681 | Bouton | #/profile/body | 😕 Pas top | Profil > Mon corps et mes préférences | Suit son écran. |  | non |
| S-0682 | Bouton | #/profile/body | 😮‍💨 À plat | Profil > Mon corps et mes préférences | Suit son écran. |  | non |
| S-0683 | Bouton | #/library/generate | 😴 Fatigué | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0684 | Bouton | #/library/climbplan | 😴 Fatigué | Séances > Créer > Je règle chaque étape | Suit son écran. |  | non |
| S-0685 | Bouton | #/library/generate | 😵 Épuisé | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0686 | Bouton | #/library/climbplan | 😵 Épuisé | Séances > Créer > Je règle chaque étape | Suit son écran. |  | non |
| S-0687 | Bouton | #/profile/body | 🙂 Correct | Profil > Mon corps et mes préférences | Suit son écran. |  | non |
| S-0688 | Bouton | #/library/generate | 🙂 Normal | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0689 | Bouton | #/library/climbplan | 🙂 Normal | Séances > Créer > Je règle chaque étape | Suit son écran. |  | non |
| S-0690 | Bouton | #/profile/goals | 🙂 Rester en forme | Progrès > Objectifs | Suit son écran. |  | non |
| S-0691 | Bouton | #/library/generate | 🙂 Soutenue | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0692 | Bouton | #/library/catalog | 🙃 Équilibre sur les mains : progression 35 min · Beaucoup de courtes tentatives | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0693 | Bouton | #/library/catalog | 🙌 Sans matériel | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0694 | Bouton | #/library/climbplan | 🚀 Performer | Séances > Créer > Je règle chaque étape | Suit son écran. |  | non |
| S-0695 | Bouton | #/settings/maintMode | 🚧 Accès au site | Paramètres > Administration > Personnes et accès | Suit son écran. Mène à « Paramètres > Administration > Personnes et accès » : texte du bouton à garder cohérent. |  | non |
| S-0696 | Bouton | #/profile/goals | 🚩 Drapeau (human flag) | Progrès > Objectifs | Suit son écran. |  | non |
| S-0697 | Bouton | #/settings/studioSet | 🛡️ Administration | Paramètres > Administration > Modifier le site > Brouillon | Suit son écran. Mène à « Paramètres > Administration » : texte du bouton à garder cohérent. |  | non |
| S-0698 | Bouton | #/library/best | 🛡️ Épaules | Séances > Exercices > Top exercices pour toi | Suit son écran. |  | non |
| S-0699 | Bouton | #/library/generate | 🛡️ Épaules solides | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0700 | Bouton | #/library/catalog | 🛡️ Pectoraux à la maison 30 min · Les pompes sous plusieurs angles (mains large | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0701 | Bouton | #/profile/body | 🛡️ Pectoraux plus développés | Profil > Mon corps et mes préférences | Suit son écran. |  | non |
| S-0702 | Bouton | #/library/seance/<id> | 🛡️ Prévention | Séances > Mes séances > fiche d’une séance | Suit son écran. |  | non |
| S-0703 | Bouton | #/settings/maintMode | 🛡️ Rôles d’administration | Paramètres > Administration > Personnes et accès | Suit son écran. |  | non |
| S-0704 | Bouton | #/library/catalog | 🛣️ Sortie longue progressive 75 min · La sortie longue construit l’endurance ;  | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0705 | Bouton | #/profile/goals | 🛫 Front lever | Progrès > Objectifs | Suit son écran. |  | non |
| S-0706 | Bouton | #/profile/understand | 0 ≈ Estimé | Profil > Ce que l’app a compris > Pourquoi ces conseils | Suit son écran. |  | non |
| S-0707 | Bouton | #/profile/understand | 0 📏 Mesuré | Profil > Ce que l’app a compris > Pourquoi ces conseils | Suit son écran. |  | non |
| S-0708 | Bouton | #/profile/understand | 0 🗣️ Déclaré | Profil > Ce que l’app a compris > Pourquoi ces conseils | Suit son écran. |  | non |
| S-0709 | Bouton | #/library/best | 1 🔥 Blocs limites Force des doigts, Puissance du haut du corps · niveau plus av | Séances > Exercices > Top exercices pour toi | Suit son écran. |  | non |
| S-0710 | Bouton | #/library/generate | 1 h | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0711 | Bouton | #/library/climbplan | 1 h | Séances > Créer > Je règle chaque étape | Suit son écran. |  | non |
| S-0712 | Bouton | #/library/generate | 1 h 30 | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0713 | Bouton | #/library/climbplan | 1 h 30 | Séances > Créer > Je règle chaque étape | Suit son écran. |  | non |
| S-0714 | Bouton | #/library/stretch | 1 h après | Séances > Séances prêtes > Étirements | Suit son écran. |  | non |
| S-0715 | Bouton | #/library/stretch | 10 min | Séances > Séances prêtes > Étirements | Suit son écran. |  | non |
| S-0716 | Bouton | #/library/stretch | 15 min | Séances > Séances prêtes > Étirements | Suit son écran. |  | non |
| S-0717 | Bouton | #/library/best | 2 🦘 Lancers (dynos) contrôlés Coordination, Puissance du haut du corps · niveau | Séances > Exercices > Top exercices pour toi | Suit son écran. |  | non |
| S-0718 | Bouton | #/profile/understand | 2 🧮 Calculé | Profil > Ce que l’app a compris > Pourquoi ces conseils | Suit son écran. |  | non |
| S-0719 | Bouton | #/library/generate | 2 h | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0720 | Bouton | #/library/climbplan | 2 h | Séances > Créer > Je règle chaque étape | Suit son écran. |  | non |
| S-0721 | Bouton | #/library/climbplan | 2 h 30 | Séances > Créer > Je règle chaque étape | Suit son écran. |  | non |
| S-0722 | Bouton | #/library/stretch | 2 h après | Séances > Séances prêtes > Étirements | Suit son écran. |  | non |
| S-0723 | Bouton | #/library/generate | 20 min | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0724 | Bouton | #/library/stretch | 20 min | Séances > Séances prêtes > Étirements | Suit son écran. |  | non |
| S-0725 | Bouton | #/library/catalog | 20–40 min | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0726 | Bouton | #/home/cal | 2026-12-01 | Accueil > Planning | Suit son écran. |  | non |
| S-0727 | Bouton | #/home/cal | 2026-12-02 | Accueil > Planning | Suit son écran. |  | non |
| S-0728 | Bouton | #/home/cal | 2026-12-03 | Accueil > Planning | Suit son écran. |  | non |
| S-0729 | Bouton | #/home/cal | 2026-12-04 | Accueil > Planning | Suit son écran. |  | non |
| S-0730 | Bouton | #/home/cal | 2026-12-05 | Accueil > Planning | Suit son écran. |  | non |
| S-0731 | Bouton | #/home/cal | 2026-12-06 | Accueil > Planning | Suit son écran. |  | non |
| S-0732 | Bouton | #/home/cal | 2026-12-07 | Accueil > Planning | Suit son écran. |  | non |
| S-0733 | Bouton | #/home/cal | 2026-12-08 | Accueil > Planning | Suit son écran. |  | non |
| S-0734 | Bouton | #/home/cal | 2026-12-09 | Accueil > Planning | Suit son écran. |  | non |
| S-0735 | Bouton | #/home/cal | 2026-12-10 | Accueil > Planning | Suit son écran. |  | non |
| S-0736 | Bouton | #/home/cal | 2026-12-11 | Accueil > Planning | Suit son écran. |  | non |
| S-0737 | Bouton | #/home/cal | 2026-12-12 | Accueil > Planning | Suit son écran. |  | non |
| S-0738 | Bouton | #/home/cal | 2026-12-13 | Accueil > Planning | Suit son écran. |  | non |
| S-0739 | Bouton | #/home/cal | 2026-12-14 | Accueil > Planning | Suit son écran. |  | non |
| S-0740 | Bouton | #/home/cal | 2026-12-15 | Accueil > Planning | Suit son écran. |  | non |
| S-0741 | Bouton | #/home/cal | 2026-12-16 | Accueil > Planning | Suit son écran. |  | non |
| S-0742 | Bouton | #/home/cal | 2026-12-17 | Accueil > Planning | Suit son écran. |  | non |
| S-0743 | Bouton | #/home/cal | 2026-12-18 | Accueil > Planning | Suit son écran. |  | non |
| S-0744 | Bouton | #/home/cal | 2026-12-19 | Accueil > Planning | Suit son écran. |  | non |
| S-0745 | Bouton | #/home/cal | 2026-12-20 | Accueil > Planning | Suit son écran. |  | non |
| S-0746 | Bouton | #/home/cal | 2026-12-21 | Accueil > Planning | Suit son écran. |  | non |
| S-0747 | Bouton | #/home/cal | 2026-12-22 | Accueil > Planning | Suit son écran. |  | non |
| S-0748 | Bouton | #/home/cal | 2026-12-23 | Accueil > Planning | Suit son écran. |  | non |
| S-0749 | Bouton | #/home/cal | 2026-12-24 | Accueil > Planning | Suit son écran. |  | non |
| S-0750 | Bouton | #/home/cal | 2026-12-25 | Accueil > Planning | Suit son écran. |  | non |
| S-0751 | Bouton | #/home/cal | 2026-12-26 | Accueil > Planning | Suit son écran. |  | non |
| S-0752 | Bouton | #/home/cal | 2026-12-27 | Accueil > Planning | Suit son écran. |  | non |
| S-0753 | Bouton | #/home/cal | 2026-12-28 | Accueil > Planning | Suit son écran. |  | non |
| S-0754 | Bouton | #/home/cal | 2026-12-29 | Accueil > Planning | Suit son écran. |  | non |
| S-0755 | Bouton | #/home/cal | 2026-12-30 | Accueil > Planning | Suit son écran. |  | non |
| S-0756 | Bouton | #/home/cal | 2026-12-31 | Accueil > Planning | Suit son écran. |  | non |
| S-0757 | Bouton | #/library/best | 3 💥 Blocs de puissance en dévers Puissance du haut du corps, Force des doigts · | Séances > Exercices > Top exercices pour toi | Suit son écran. |  | non |
| S-0758 | Bouton | #/library/generate | 3 h | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0759 | Bouton | #/library/climbplan | 3 h | Séances > Créer > Je règle chaque étape | Suit son écran. |  | non |
| S-0760 | Bouton | #/library/generate | 30 min | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0761 | Bouton | #/library/climbplan | 30 min | Séances > Créer > Je règle chaque étape | Suit son écran. |  | non |
| S-0762 | Bouton | #/library/stretch | 30 min | Séances > Séances prêtes > Étirements | Suit son écran. |  | non |
| S-0763 | Bouton | #/library/stretch | 30 min après | Séances > Séances prêtes > Étirements | Suit son écran. |  | non |
| S-0764 | Bouton | #/library/best | 4 ⬇️ Tractions négatives (descente lente) Tirage vertical, Blocage · matériel :  | Séances > Exercices > Top exercices pour toi | Suit son écran. |  | non |
| S-0765 | Bouton | #/library/climbplan | 4 h | Séances > Créer > Je règle chaque étape | Suit son écran. |  | non |
| S-0766 | Bouton | #/library/generate | 45 min | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0767 | Bouton | #/library/climbplan | 45 min | Séances > Créer > Je règle chaque étape | Suit son écran. |  | non |
| S-0768 | Bouton | #/library/best | 5 💪 Tractions Tirage vertical, Blocage · matériel : Barre de traction | Séances > Exercices > Top exercices pour toi | Suit son écran. |  | non |
| S-0769 | Bouton | #/library/climbplan | 5 h | Séances > Créer > Je règle chaque étape | Suit son écran. |  | non |
| S-0770 | Bouton | #/library/stretch | 5 min | Séances > Séances prêtes > Étirements | Suit son écran. |  | non |
| S-0771 | Bouton | #/library/best | 6 🚣 Rowing aux anneaux Tirage horizontal, Stabilité des épaules · matériel : An | Séances > Exercices > Top exercices pour toi | Suit son écran. |  | non |
| S-0772 | Bouton sans action nommée | #/settings/help | À quoi sert « Facile / Bien / Dur / Échec » pendant le repos ? | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-0773 | Bouton | #/settings/lab | À quoi sert le bouton ✏️ en haut des pages ? | Paramètres > Administration > IA du site | Suit son écran. |  | non |
| S-0774 | Bouton sans action nommée | #/settings/help | À quoi sert le check-in du matin ? | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-0775 | Bouton | #/settings/help | A systematic review, meta-analysis and meta-regression of the effect of protein  | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-0776 | Bouton | #/settings/members | À traiter | Paramètres > Administration > Signalements et demandes | Suit son écran. |  | non |
| S-0777 | Bouton | #/library/generate | Abdos | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0778 | Bouton | #/profile/body | Abdos | Profil > Mon corps et mes préférences | Suit son écran. |  | non |
| S-0779 | Bouton | #/settings/display | Accueil | Paramètres > Affichage | Suit son écran. Mène à « Accueil » : texte du bouton à garder cohérent. |  | non |
| S-0780 | Bouton sans action nommée | #/settings/admin | Activer | Paramètres > Administration | Suit son écran. |  | non |
| S-0781 | Bouton | #/library/seances | Actives | Séances > Mes séances | Suit son écran. |  | non |
| S-0782 | Bouton sans action nommée | #/profile/public | Activités partagées | Profil > Partage | Suit son écran. |  | non |
| S-0783 | Bouton | #/settings/audit | Actualiser | Paramètres > Administration > Données et sauvegardes | Suit son écran. |  | non |
| S-0784 | Bouton | #/settings/audit | Actualiser | Paramètres > Administration > Données et sauvegardes | Suit son écran. |  | non |
| S-0785 | Bouton | #/settings/audit | Actualiser | Paramètres > Administration > Données et sauvegardes | Suit son écran. |  | non |
| S-0786 | Bouton | #/settings/maintMode | Actualiser | Paramètres > Administration > Personnes et accès | Suit son écran. |  | non |
| S-0787 | Bouton | #/settings/members | Actualiser | Paramètres > Administration > Signalements et demandes | Suit son écran. |  | non |
| S-0788 | Bouton | #/settings/members | Actualiser | Paramètres > Administration > Signalements et demandes | Suit son écran. |  | non |
| S-0789 | Bouton | #/settings/lab | Actualiser l’état | Paramètres > Administration > IA du site | Suit son écran. |  | non |
| S-0790 | Bouton | #/settings/studio | Actualiser les modifications | Paramètres > Administration > Modifier le site | Suit son écran. |  | non |
| S-0791 | Bouton | #/settings/icons | Actualiser mes créations | Paramètres > Administration > Modifier le site > Icône de l’appli | Suit son écran. |  | non |
| S-0792 | Bouton | #/settings/help | Acute effects of muscle stretching on physical performance, range of motion, and | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-0793 | Bouton | #/settings | Administration Membres et accès, messages des membres, contenu, modifier le site | Paramètres | Suit son écran. Mène à « Paramètres > Administration » : texte du bouton à garder cohérent. |  | non |
| S-0794 | Bouton | #/settings/display | Aéré | Paramètres > Affichage | Suit son écran. |  | non |
| S-0795 | Bouton | #/settings/help | Aerobic high-intensity intervals improve VO2max more than moderate training Helg | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-0796 | Bouton | #/settings | Affichage Clair ou sombre, taille du texte, couleurs, icônes, puis pendant la sé | Paramètres | Suit son écran. Mène à « Paramètres > Affichage » : texte du bouton à garder cohérent. |  | non |
| S-0797 | Bouton | #/profile/goals | Aide : cette partie | Progrès > Objectifs | Suit son écran. |  | non |
| S-0798 | Bouton | #/home | Aide : créer ma séance | Accueil | Suit son écran. |  | non |
| S-0799 | Bouton | #/home | Aide : la séance express | Accueil | Suit son écran. |  | non |
| S-0800 | Bouton | #/library/climbplan | Aide : le but du jour | Séances > Créer > Je règle chaque étape | Suit son écran. |  | non |
| S-0801 | Bouton | #/library/climbplan | Aide : le temps disponible | Séances > Créer > Je règle chaque étape | Suit son écran. |  | non |
| S-0802 | Bouton | #/library | Aide : les séances prêtes | Séances (+ 1 autre(s) endroit(s)) | Présent dans 2 endroits proposés : Séances ; Séances > Communauté > Bibliothèque commune | #/library ; #/library/home ; #/library/shared-edit | oui |
| S-0803 | Bouton | #/library/climbplan | Aide : ma forme | Séances > Créer > Je règle chaque étape | Suit son écran. |  | non |
| S-0804 | Bouton | #/profile/goals | Aide : mes envies | Progrès > Objectifs | Suit son écran. |  | non |
| S-0805 | Bouton | #/library | Aide : mes séances | Séances (+ 1 autre(s) endroit(s)) | Présent dans 2 endroits proposés : Séances ; Séances > Communauté > Bibliothèque commune | #/library ; #/library/home ; #/library/shared-edit | oui |
| S-0806 | Bouton | #/progress | Aide : mon parcours | Progrès | Suit son écran. |  | non |
| S-0807 | Bouton | #/home/cal | Aide : organiser ma semaine | Accueil > Planning | Suit son écran. |  | non |
| S-0808 | Bouton | #/settings/news | Aide Visite guidée, questions fréquentes, sources › | Paramètres > Aide et nouveautés | Suit son écran. Mène à « Paramètres > Aide et nouveautés » : texte du bouton à garder cohérent. |  | non |
| S-0809 | Bouton | #/settings/lab | Ajoute un raccourci sur l’accueil vers Profil › Mon bilan physique | Paramètres > Administration > IA du site | Suit son écran. |  | non |
| S-0810 | Bouton | #/settings/lab | Ajoute une question fréquente : « Que faire si j’ai mal aux doigts ? » | Paramètres > Administration > IA du site | Suit son écran. |  | non |
| S-0811 | Bouton sans action nommée | #/settings/help | Ajouter mes propres phases (élastiques, no foot, spray wall…) ? | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-0812 | Bouton | #/settings/help | An empirical study of race times in recreational endurance runners Vickers AJ, V | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-0813 | Bouton | #/library/import | Analyser | Séances > Créer > Coller un texte | Suit son écran. |  | non |
| S-0814 | Bouton | #/settings/lab | Analyser avec l’assistant | Paramètres > Administration > IA du site | Suit son écran. |  | non |
| S-0815 | Bouton | #/settings/audit | Analyser les signalements | Paramètres > Administration > Données et sauvegardes | Suit son écran. |  | non |
| S-0816 | Bouton | #/library/import | Annuler | Séances > Créer > Coller un texte | Suit son écran. |  | non |
| S-0817 | Bouton | #/settings/studio | Annulés | Paramètres > Administration > Modifier le site | Suit son écran. |  | non |
| S-0818 | Bouton sans action nommée | #/settings/integrations | Applications d’escalade et de sport | Paramètres > Données > Applications connectées | Suit son écran. |  | non |
| S-0819 | Bouton | #/settings/help | Appropriate physical activity intervention strategies for weight loss and preven | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-0820 | Bouton | #/library/seances | Archivées | Séances > Mes séances | Suit son écran. |  | non |
| S-0821 | Bouton | #/settings/display | Ardoise | Paramètres > Affichage | Suit son écran. |  | non |
| S-0822 | Bouton | #/settings/studio | Ardoise | Paramètres > Administration > Modifier le site | Suit son écran. |  | non |
| S-0823 | Bouton | #/settings/icons | Ardoise Choisir | Paramètres > Administration > Modifier le site > Icône de l’appli | Suit son écran. |  | non |
| S-0824 | Bouton | #/settings/icons | ArdoiseChoisir | Paramètres > Administration > Modifier le site > Icône de l’appli | Suit son écran. |  | non |
| S-0825 | Bouton | #/profile/body | Athlétique | Profil > Mon corps et mes préférences | Suit son écran. |  | non |
| S-0826 | Bouton | #/library/generate | Automatique | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0827 | Bouton | #/settings/display | Automatique | Paramètres > Affichage | Suit son écran. |  | non |
| S-0828 | Bouton | #/profile/body | Autre / je préfère ne pas dire | Profil > Mon corps et mes préférences | Suit son écran. |  | non |
| S-0829 | Bouton | #/library/generate | Autre durée | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0830 | Bouton | #/library/common | Avancé | Séances > Communauté > Bibliothèque commune | Suit son écran. |  | non |
| S-0831 | Bouton | #/profile/body | Avant-bras | Profil > Mon corps et mes préférences | Suit son écran. |  | non |
| S-0832 | Bouton | #/library/generate | Avant-bras et doigts | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0833 | Bouton | #/library/generate | Avec étirements | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0834 | Bouton | #/library/stretch | Banc | Séances > Séances prêtes > Étirements | Suit son écran. |  | non |
| S-0835 | Bouton | #/library/stretch | Barre de traction | Séances > Séances prêtes > Étirements | Suit son écran. |  | non |
| S-0836 | Bouton | #/settings/display | Bleu | Paramètres > Affichage | Suit son écran. |  | non |
| S-0837 | Bouton | #/settings/studio | Bleu profond | Paramètres > Administration > Modifier le site | Suit son écran. |  | non |
| S-0838 | Bouton | #/settings/icons | Bleu profond Choisir | Paramètres > Administration > Modifier le site > Icône de l’appli | Suit son écran. |  | non |
| S-0839 | Bouton | #/settings/icons | Bleu profondChoisir | Paramètres > Administration > Modifier le site > Icône de l’appli | Suit son écran. |  | non |
| S-0840 | Bouton | #/settings/lab | Bloc → pause → voie (perf) | Paramètres > Administration > IA du site | Suit son écran. |  | non |
| S-0841 | Bouton | #/library/generate | Bras | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0842 | Bouton | #/profile/body | Bras | Profil > Mon corps et mes préférences | Suit son écran. |  | non |
| S-0843 | Bouton | #/settings/studio | Brouillons | Paramètres > Administration > Modifier le site | Suit son écran. |  | non |
| S-0844 | Bouton sans action nommée | #/settings/help | C’est quoi une saison ? | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-0845 | Bouton sans action nommée | #/settings/help | Ça marche sans internet ? | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-0846 | Bouton sans action nommée | #/settings/help | Calculer ma charge max, les disques ou mes allures de course ? | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-0847 | Bouton sans action nommée | #/library/exercises | Capacité | Séances > Exercices | Suit son écran. |  | non |
| S-0848 | Bouton sans action nommée | #/profile/public | Capacités partagées | Profil > Partage | Suit son écran. |  | non |
| S-0849 | Bouton | #/library/generate | Cardio + renfo | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0850 | Bouton sans action nommée | #/settings/updates | Ce qui a changé | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-0851 | Bouton | #/library/generate | Chaîne postérieure · à évaluer | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0852 | Bouton | #/settings/display | Chaleureux Tons chauds, tout en douceur | Paramètres > Affichage | Suit son écran. |  | non |
| S-0853 | Bouton sans action nommée | #/settings/icons | Changer l’icône sur mon téléphone | Paramètres > Administration > Modifier le site > Icône de l’appli | Suit son écran. |  | non |
| S-0854 | Bouton | #/settings/account | Changer le mot de passe | Paramètres > Mon compte | Suit son écran. |  | non |
| S-0855 | Bouton | #/settings/display | Clair | Paramètres > Affichage | Suit son écran. |  | non |
| S-0856 | Bouton | #/settings/studio | Clair | Paramètres > Administration > Modifier le site | Suit son écran. |  | non |
| S-0857 | Bouton | #/settings/icons | Clair Choisir | Paramètres > Administration > Modifier le site > Icône de l’appli | Suit son écran. |  | non |
| S-0858 | Bouton | #/settings/icons | ClairChoisir | Paramètres > Administration > Modifier le site > Icône de l’appli | Suit son écran. |  | non |
| S-0859 | Bouton | #/library/generate | Classique | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0860 | Bouton | #/settings/display | Classique Sobre et lisible | Paramètres > Affichage | Suit son écran. |  | non |
| S-0861 | Bouton sans action nommée | #/profile/bilan | Comment faire le test ? | Progrès > Records, mesures et tests > Mon bilan physique | Suit son écran. |  | non |
| S-0862 | Bouton sans action nommée | #/settings/help | Comment faire ma première séance ? | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-0863 | Bouton sans action nommée | #/settings/help | Comment faire une séance à plusieurs ? | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-0864 | Bouton sans action nommée | #/settings/help | Comment installer l’application ? | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-0865 | Bouton sans action nommée | #/settings/help | Comment l’app choisit mes exercices ? | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-0866 | Bouton sans action nommée | #/settings/help | Comment l’app fait-elle progresser les charges ? | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-0867 | Bouton sans action nommée | #/home/dash (état « Personnaliser l’Accueil ») | Comment le sais-tu ? | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0868 | Bouton sans action nommée | #/settings/help | Comment préparer une compétition, une course ou une sortie à une date précise ? | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-0869 | Bouton sans action nommée | #/settings/help | Comparer mes mesures ou mes photos dans le temps ? | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-0870 | Bouton | #/home | Compléter | Accueil | Suit son écran. |  | non |
| S-0871 | Bouton | #/settings/help | Comprehensive warm-up programme to prevent injuries in young female footballers: | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-0872 | Bouton | #/settings/display | Contraste élevé (jaune) | Paramètres > Affichage | Suit son écran. |  | non |
| S-0873 | Bouton | #/settings/display | Contraste renforcé Textes et bordures bien marqués | Paramètres > Affichage | Suit son écran. |  | non |
| S-0874 | Bouton | #/library/generate | Contrôle des omoplates · à évaluer | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0875 | Bouton | #/profile/body | Costaud | Profil > Mon corps et mes préférences | Suit son écran. |  | non |
| S-0876 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Couleur | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0877 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Couleur | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0878 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Couleur | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0879 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Couleur | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0880 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Couleur | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0881 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Couleur | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0882 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Couleur | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0883 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Couleur | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0884 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Couleur | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0885 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Couleur | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0886 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Couleur | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0887 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Couleur | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0888 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Couleur | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0889 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Couleur | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0890 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Couleur | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0891 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Couleur | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0892 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Couleur | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0893 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Couleur | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0894 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Couleur | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0895 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Couleur | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0896 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Couleur | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0897 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Couleur | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0898 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Couleur | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0899 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Couleur | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0900 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Couleur | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0901 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Couleur | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0902 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Couleur | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0903 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Couleur | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0904 | Bouton sans action nommée | #/settings/display | Couleurs et ambiance · ambiance, couleur principale, décor de saison | Paramètres > Affichage | Suit son écran. |  | non |
| S-0905 | Bouton | #/settings/display | Couleurs pour daltonisme Bleu / orange au lieu de vert / rouge | Paramètres > Affichage | Suit son écran. |  | non |
| S-0906 | Bouton | #/settings/lab | Courte et douce | Paramètres > Administration > IA du site | Suit son écran. |  | non |
| S-0907 | Bouton | #/settings/icons | Créer mon icône | Paramètres > Administration > Modifier le site > Icône de l’appli | Suit son écran. |  | non |
| S-0908 | Bouton | #/home/cal | Créer un programme | Accueil > Planning | Suit son écran. |  | non |
| S-0909 | Bouton | #/settings/icons | Créer une icône de notification | Paramètres > Administration > Modifier le site > Icône de l’appli | Suit son écran. |  | non |
| S-0910 | Bouton | #/home | Créer une séance | Accueil (+ 1 autre(s) endroit(s)) | Présent dans 2 endroits proposés : Accueil ; Progrès > Journal | #/home ; #/progress/history ; #/home/dash | oui |
| S-0911 | Bouton | #/library/generate | Cuisses | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0912 | Bouton | #/profile/body | Dans la moyenne | Profil > Mon corps et mes préférences | Suit son écran. |  | non |
| S-0913 | Bouton | #/profile/body | Dans les escaliers | Profil > Mon corps et mes préférences | Suit son écran. |  | non |
| S-0914 | Bouton | #/library/common | Débutant | Séances > Communauté > Bibliothèque commune | Suit son écran. |  | non |
| S-0915 | Bouton sans action nommée | #/settings/maintMode | Démarrer la maintenance | Paramètres > Administration > Personnes et accès | Suit son écran. |  | non |
| S-0916 | Bouton | #/settings/maintMode | Dernière visite d’abord | Paramètres > Administration > Personnes et accès | Suit son écran. |  | non |
| S-0917 | Bouton sans action nommée | #/settings/help | Des conseils pour mon spray wall ? | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-0918 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Descendre | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0919 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Descendre | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0920 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Descendre | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0921 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Descendre | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0922 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Descendre | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0923 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Descendre | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0924 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Descendre | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0925 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Descendre | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0926 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Descendre | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0927 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Descendre | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0928 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Descendre | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0929 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Descendre | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0930 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Descendre | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0931 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Descendre | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0932 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Descendre | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0933 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Descendre | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0934 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Descendre | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0935 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Descendre | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0936 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Descendre | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0937 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Descendre | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0938 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Descendre | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0939 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Descendre | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0940 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Descendre | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0941 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Descendre | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0942 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Descendre | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0943 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Descendre | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0944 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Descendre | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0945 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Descendre | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0946 | Bouton | #/settings/help | Determinants for success in climbing: a systematic review Saul D, Steinmetz G, L | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-0947 | Bouton | #/settings | Données Ce que le site sait de moi, sauvegarde, importer et exporter, synchronis | Paramètres | Suit son écran. Mène à « Paramètres > Données » : texte du bouton à garder cohérent. |  | non |
| S-0948 | Bouton | #/library/generate | Dos | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0949 | Bouton | #/profile/body | Dos | Profil > Mon corps et mes préférences | Suit son écran. |  | non |
| S-0950 | Bouton | #/settings/help | Dose-response relationship between weekly resistance training volume and increas | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-0951 | Bouton | #/profile/activities | Dupliquer | Profil > Mes sports | Suit son écran. |  | non |
| S-0952 | Bouton | #/profile/activities | Dupliquer | Profil > Mes sports | Suit son écran. |  | non |
| S-0953 | Bouton | #/profile/activities | Dupliquer | Profil > Mes sports | Suit son écran. |  | non |
| S-0954 | Bouton | #/settings/notifs | Écouter | Paramètres > Notifications | Suit son écran. |  | non |
| S-0955 | Bouton sans action nommée | #/settings/help | Écrire une lettre à moi-même ? | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-0956 | Bouton | #/settings/lab | Écris une annonce pour présenter le bilan physique | Paramètres > Administration > IA du site | Suit son écran. |  | non |
| S-0957 | Bouton | #/settings/help | Effect of resistance training frequency on gains in muscular strength: a systema | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-0958 | Bouton | #/settings/help | Effectiveness of high-intensity interval training (HIT) and continuous endurance | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-0959 | Bouton | #/settings/help | Effects of moderate-intensity endurance and high-intensity intermittent training | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-0960 | Bouton | #/settings/help | Effects of tapering on performance: a meta-analysis Bosquet L, Montpetit J, Arvi | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-0961 | Bouton | #/library/stretch | Élastique | Séances > Séances prêtes > Étirements | Suit son écran. |  | non |
| S-0962 | Bouton | #/library/generate | En ajouter | Séances > Créer > Séance sur mesure | Suit son écran. Mène à « Progrès > Objectifs » : texte du bouton à garder cohérent. |  | non |
| S-0963 | Bouton | #/settings/members | En cours | Paramètres > Administration > Signalements et demandes | Suit son écran. |  | non |
| S-0964 | Bouton | #/profile/body | En rondeurs | Profil > Mon corps et mes préférences | Suit son écran. |  | non |
| S-0965 | Bouton sans action nommée | #/settings/help | Encourager un ami ? | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-0966 | Bouton | #/library/catalog | Endurance | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0967 | Bouton sans action nommée | #/profile/body | Enregistrer | Profil > Mon corps et mes préférences (+ 1 autre(s) endroit(s)) | Présent dans 2 endroits proposés : Profil > Mon corps et mes préférences ; Paramètres > Administration > IA du site | #/profile/body ; #/settings/lab ; #/settings/assistant ; #/settings/aAI | oui |
| S-0968 | Bouton sans action nommée | #/profile/public | Enregistrer mes choix de partage | Profil > Partage | Suit son écran. |  | non |
| S-0969 | Bouton sans action nommée | #/settings/maintMode | Enregistrer pour les nouveaux comptes | Paramètres > Administration > Personnes et accès | Suit son écran. |  | non |
| S-0970 | Bouton sans action nommée | #/settings/bug | Envoyer | Paramètres > Aide et nouveautés (+ 1 autre(s) endroit(s)) | Présent dans 2 endroits proposés : Paramètres > Aide et nouveautés ; Paramètres > Administration > IA du site | #/settings/bug ; #/settings/lab ; #/settings/assistant ; #/settings/aAI | oui |
| S-0971 | Bouton | #/library/generate | Épaules | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0972 | Bouton | #/profile/body | Épaules | Profil > Mon corps et mes préférences | Suit son écran. |  | non |
| S-0973 | Bouton | #/library/generate | Équilibre · à évaluer | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0974 | Bouton | #/library/catalog | Escalade | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0975 | Bouton sans action nommée | #/settings/display | Espacement, animations et langue · boutons serrés ou aérés, mouvements, français | Paramètres > Affichage | Suit son écran. |  | non |
| S-0976 | Bouton | #/library/stretch | Espalier / poteau | Séances > Séances prêtes > Étirements | Suit son écran. |  | non |
| S-0977 | Bouton sans action nommée | #/settings/help | Essayer l’app avant de créer un compte ? | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-0978 | Bouton | #/settings/help | Exercise and fluid replacement (position stand) Sawka MN et al. (American Colleg | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-0979 | Bouton | #/settings/help | Exercise for preventing falls in older people living in the community Sherringto | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-0980 | Bouton sans action nommée | #/settings/help | Faire une séance à la salle de sport avec mes machines ? | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-0981 | Bouton | #/profile/body | Femme | Profil > Mon corps et mes préférences | Suit son écran. |  | non |
| S-0982 | Bouton | #/library/generate | Fessiers | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0983 | Bouton | #/profile/body | Fessiers | Profil > Mon corps et mes préférences | Suit son écran. |  | non |
| S-0984 | Bouton | #/settings/help | Fingerboard in competitive bouldering: training effects on grip strength and end | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-0985 | Bouton | #/home/setup | Finir plus tard | Accueil > Compléter mon profil sportif (rappel) ; même fonction que Profil > Mes sports | Suit son écran. |  | non |
| S-0986 | Bouton | #/library/catalog | Force | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0987 | Bouton | #/library/generate | Force des jambes · à évaluer | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0988 | Bouton | #/settings/lab | Force sans échauffement | Paramètres > Administration > IA du site | Suit son écran. |  | non |
| S-0989 | Bouton | #/settings/studio | Forêt | Paramètres > Administration > Modifier le site | Suit son écran. |  | non |
| S-0990 | Bouton | #/settings/icons | Forêt Choisir | Paramètres > Administration > Modifier le site > Icône de l’appli | Suit son écran. |  | non |
| S-0991 | Bouton | #/settings/icons | ForêtChoisir | Paramètres > Administration > Modifier le site > Icône de l’appli | Suit son écran. |  | non |
| S-0992 | Bouton | #/library/catalog | Forme | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-0993 | Bouton | #/library/generate | Gainage antérieur · à évaluer | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0994 | Bouton | #/library/generate | Gainage latéral · à évaluer | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-0995 | Bouton sans action nommée | #/home/dash (état « Personnaliser l’Accueil ») | Glisser « Alerte doigts » à une autre place | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0996 | Bouton sans action nommée | #/home/dash (état « Personnaliser l’Accueil ») | Glisser « Bonjour et semaine » à une autre place | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0997 | Bouton sans action nommée | #/home/dash (état « Personnaliser l’Accueil ») | Glisser « Calendrier » à une autre place | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0998 | Bouton sans action nommée | #/home/dash (état « Personnaliser l’Accueil ») | Glisser « Capacités » à une autre place | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-0999 | Bouton sans action nommée | #/home/dash (état « Personnaliser l’Accueil ») | Glisser « Carnet d’escalade » à une autre place | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1000 | Bouton sans action nommée | #/home/dash (état « Personnaliser l’Accueil ») | Glisser « Charge récente » à une autre place | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1001 | Bouton sans action nommée | #/home/dash (état « Personnaliser l’Accueil ») | Glisser « Chrono » à une autre place | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1002 | Bouton sans action nommée | #/home/dash (état « Personnaliser l’Accueil ») | Glisser « Coach et commandes » à une autre place | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1003 | Bouton sans action nommée | #/home/dash (état « Personnaliser l’Accueil ») | Glisser « Forme du jour » à une autre place | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1004 | Bouton sans action nommée | #/home/dash (état « Personnaliser l’Accueil ») | Glisser « Lettre à ouvrir, saison en cours, sauvegarde de la semaine » à une aut | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1005 | Bouton sans action nommée | #/home/dash (état « Personnaliser l’Accueil ») | Glisser « Ma série » à une autre place | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1006 | Bouton sans action nommée | #/home/dash (état « Personnaliser l’Accueil ») | Glisser « Mes progrès » à une autre place | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1007 | Bouton sans action nommée | #/home/dash (état « Personnaliser l’Accueil ») | Glisser « Mes séances » à une autre place | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1008 | Bouton sans action nommée | #/home/dash (état « Personnaliser l’Accueil ») | Glisser « Notifications » à une autre place | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1009 | Bouton sans action nommée | #/home/dash (état « Personnaliser l’Accueil ») | Glisser « Objectifs » à une autre place | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1010 | Bouton sans action nommée | #/home/dash (état « Personnaliser l’Accueil ») | Glisser « Petite question » à une autre place | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1011 | Bouton sans action nommée | #/home/dash (état « Personnaliser l’Accueil ») | Glisser « Prochaines séances » à une autre place | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1012 | Bouton sans action nommée | #/home/dash (état « Personnaliser l’Accueil ») | Glisser « Programme » à une autre place | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1013 | Bouton sans action nommée | #/home/dash (état « Personnaliser l’Accueil ») | Glisser « Progression 7 jours » à une autre place | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1014 | Bouton sans action nommée | #/home/dash (état « Personnaliser l’Accueil ») | Glisser « Que faire aujourd’hui ? » à une autre place | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1015 | Bouton sans action nommée | #/home/dash (état « Personnaliser l’Accueil ») | Glisser « Recherche » à une autre place | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1016 | Bouton sans action nommée | #/home/dash (état « Personnaliser l’Accueil ») | Glisser « Recommandations » à une autre place | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1017 | Bouton sans action nommée | #/home/dash (état « Personnaliser l’Accueil ») | Glisser « Records » à une autre place | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1018 | Bouton sans action nommée | #/home/dash (état « Personnaliser l’Accueil ») | Glisser « Régularité » à une autre place | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1019 | Bouton sans action nommée | #/home/dash (état « Personnaliser l’Accueil ») | Glisser « Résumé de la semaine » à une autre place | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1020 | Bouton sans action nommée | #/home/dash (état « Personnaliser l’Accueil ») | Glisser « Séance du jour » à une autre place | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1021 | Bouton sans action nommée | #/home/dash (état « Personnaliser l’Accueil ») | Glisser « Ta semaine en 10 secondes (dimanche et lundi) » à une autre place | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1022 | Bouton sans action nommée | #/home/dash (état « Personnaliser l’Accueil ») | Glisser « Toutes les fonctions » à une autre place | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1023 | Bouton | #/settings/integrations | GPX / TCX | Paramètres > Données > Applications connectées | Suit son écran. |  | non |
| S-1024 | Bouton | #/settings/display | Grand | Paramètres > Affichage | Suit son écran. |  | non |
| S-1025 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Grand | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1026 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Grand | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1027 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Grand | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1028 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Grand | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1029 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Grand | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1030 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Grand | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1031 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Grand | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1032 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Grand | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1033 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Grand | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1034 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Grand | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1035 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Grand | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1036 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Grand | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1037 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Grand | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1038 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Grand | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1039 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Grand | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1040 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Grand | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1041 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Grand | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1042 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Grand | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1043 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Grand | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1044 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Grand | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1045 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Grand | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1046 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Grand | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1047 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Grand | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1048 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Grand | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1049 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Grand | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1050 | Bouton | #/settings/display | Grand air Vert forêt, esprit falaise | Paramètres > Affichage | Suit son écran. |  | non |
| S-1051 | Bouton | #/settings/studio | Grimpeur | Paramètres > Administration > Modifier le site | Suit son écran. |  | non |
| S-1052 | Bouton | #/settings/icons | Grimpeur Choisir | Paramètres > Administration > Modifier le site > Icône de l’appli | Suit son écran. |  | non |
| S-1053 | Bouton | #/settings/icons | GrimpeurChoisir | Paramètres > Administration > Modifier le site > Icône de l’appli | Suit son écran. |  | non |
| S-1054 | Bouton | #/settings/display | Gros boutons Boutons et cases plus grands, plus faciles à toucher | Paramètres > Affichage | Suit son écran. |  | non |
| S-1055 | Bouton | #/profile/body | Homme | Profil > Mon corps et mes préférences | Suit son écran. |  | non |
| S-1056 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Icône | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1057 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Icône | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1058 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Icône | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1059 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Icône | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1060 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Icône | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1061 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Icône | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1062 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Icône | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1063 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Icône | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1064 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Icône | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1065 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Icône | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1066 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Icône | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1067 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Icône | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1068 | Bouton sans action nommée | #/settings/icons | Icône de l’application · Sommet doré | Paramètres > Administration > Modifier le site > Icône de l’appli | Suit son écran. |  | non |
| S-1069 | Bouton sans action nommée | #/settings/icons | Icône des notifications · Sommet doré | Paramètres > Administration > Modifier le site > Icône de l’appli | Suit son écran. |  | non |
| S-1070 | Bouton | #/settings/members | Ignorés / doublons | Paramètres > Administration > Signalements et demandes | Suit son écran. |  | non |
| S-1071 | Bouton sans action nommée | #/settings/help | Il manque un choix dans une liste (zone, matériel, envie, durée…), comment l’ajo | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1072 | Bouton | #/settings/integrations | Importer un export Strava GPX / TCX | Paramètres > Données > Applications connectées | Suit son écran. |  | non |
| S-1073 | Bouton sans action nommée | #/settings/help | Imprimer un bilan ou l’enregistrer en PDF ? | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1074 | Bouton | #/settings/help | Injuries to the finger flexor pulley system in rock climbers: current concepts S | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1075 | Bouton | #/settings/maintMode | Inscription la plus récente | Paramètres > Administration > Personnes et accès | Suit son écran. |  | non |
| S-1076 | Bouton | #/library/common | Intermédiaire | Séances > Communauté > Bibliothèque commune | Suit son écran. |  | non |
| S-1077 | Bouton sans action nommée | #/settings/help | J’ai mal quelque part : que faire dans l’app ? | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1078 | Bouton | #/profile/body | Jambes | Profil > Mon corps et mes préférences | Suit son écran. |  | non |
| S-1079 | Bouton sans action nommée | #/settings/help | Je fais du street workout, c’est prévu ? | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1080 | Bouton sans action nommée | #/settings/help | Je n’ai pas le temps de créer une séance, que faire ? | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1081 | Bouton sans action nommée | #/settings/help | Je ne comprends pas une page, comment savoir à quoi elle sert ? | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1082 | Bouton sans action nommée | #/settings/help | Je ne connais pas mon niveau, c’est grave ? | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1083 | Bouton sans action nommée | #/settings/help | Je pars en vacances ou je suis blessé : que faire ? | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1084 | Bouton sans action nommée | #/settings/help | Je refais souvent le même chrono : je dois tout régler à chaque fois ? | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1085 | Bouton sans action nommée | #/settings/help | Je vais dans deux salles (voie puis bloc), comment faire une seule séance ? | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1086 | Bouton sans action nommée | #/settings/help | Je veux travailler un muscle précis (pecs, dos, fessiers…) ou une compétence (mo | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1087 | Bouton | #/settings/lab | Je veux un nouvel écran pour comparer deux séances | Paramètres > Administration > IA du site | Suit son écran. |  | non |
| S-1088 | Bouton sans action nommée | #/settings/help | Je veux une forme en V, des abdos visibles ou plus de muscle : que fait l’app ? | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1089 | Bouton | #/library/stretch | Juste après | Séances > Séances prêtes > Étirements | Suit son écran. |  | non |
| S-1090 | Bouton sans action nommée | #/settings/help | L’app croit que j’ai fait une séance alors que non, comment corriger ? | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1091 | Bouton sans action nommée | #/settings/help | L’app peut-elle organiser ma semaine ? | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1092 | Bouton sans action nommée | #/settings/help | L’app s’est fermée en pleine séance : j’ai tout perdu ? | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1093 | Bouton | #/settings/help | Lancer la visite | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1094 | Bouton sans action nommée | #/settings/help | Le dynamomètre Bluetooth marche-t-il partout ? | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1095 | Bouton | #/library/stretch | Le soir (4 h après) | Séances > Séances prêtes > Étirements | Suit son écran. |  | non |
| S-1096 | Bouton | #/settings/display | Lecture facile Police plus lisible, lignes plus espacées, pas d’italique | Paramètres > Affichage | Suit son écran. |  | non |
| S-1097 | Bouton | #/library/generate | Lombaires | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-1098 | Bouton | #/settings/help | Longer interset rest periods enhance muscle strength and hypertrophy in resistan | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1099 | Bouton | #/profile | Ma mémoire d’entraînement | Profil | Suit son écran. Mène à « Profil > Ce que l’app a compris > Mémoire d’entraînement » : texte du bouton à garder cohérent. |  | non |
| S-1100 | Bouton | #/settings/display | Marron | Paramètres > Affichage | Suit son écran. |  | non |
| S-1101 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Masqué | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1102 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Masqué | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1103 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Masqué | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1104 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Masqué | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1105 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Masqué | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1106 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Masqué | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1107 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Masqué | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1108 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Masqué | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1109 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Masqué | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1110 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Masqué | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1111 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Masqué | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1112 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Masqué | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1113 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Masqué | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1114 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Masqué | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1115 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Masqué | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1116 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Masqué | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1117 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Masqué | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1118 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Masqué | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1119 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Masqué | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1120 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Masqué | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1121 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Masqué | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1122 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Masqué | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1123 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Masqué | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1124 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Masqué | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1125 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Masqué | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1126 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Masqué | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1127 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Masqué | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1128 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Masqué | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1129 | Bouton | #/settings/content | Masquer | Paramètres > Administration > Séances, exercices et objectifs | Suit son écran. |  | non |
| S-1130 | Bouton | #/settings/content | Masquer | Paramètres > Administration > Séances, exercices et objectifs | Suit son écran. |  | non |
| S-1131 | Bouton | #/settings/content | Masquer | Paramètres > Administration > Séances, exercices et objectifs | Suit son écran. |  | non |
| S-1132 | Bouton | #/settings/content | Masquer | Paramètres > Administration > Séances, exercices et objectifs | Suit son écran. |  | non |
| S-1133 | Bouton | #/settings/content | Masquer | Paramètres > Administration > Séances, exercices et objectifs | Suit son écran. |  | non |
| S-1134 | Bouton | #/settings/content | Masquer | Paramètres > Administration > Séances, exercices et objectifs | Suit son écran. |  | non |
| S-1135 | Bouton | #/settings/content | Masquer | Paramètres > Administration > Séances, exercices et objectifs | Suit son écran. |  | non |
| S-1136 | Bouton | #/settings/content | Masquer | Paramètres > Administration > Séances, exercices et objectifs | Suit son écran. |  | non |
| S-1137 | Bouton | #/settings/content | Masquer | Paramètres > Administration > Séances, exercices et objectifs | Suit son écran. |  | non |
| S-1138 | Bouton | #/settings/content | Masquer | Paramètres > Administration > Séances, exercices et objectifs | Suit son écran. |  | non |
| S-1139 | Bouton | #/settings/content | Masquer | Paramètres > Administration > Séances, exercices et objectifs | Suit son écran. |  | non |
| S-1140 | Bouton | #/settings/content | Masquer | Paramètres > Administration > Séances, exercices et objectifs | Suit son écran. |  | non |
| S-1141 | Bouton | #/settings/content | Masquer | Paramètres > Administration > Séances, exercices et objectifs | Suit son écran. |  | non |
| S-1142 | Bouton | #/home | Masquer ce rappel | Accueil | Suit son écran. |  | non |
| S-1143 | Bouton | #/profile/goals | Me faire guider (2 min) | Progrès > Objectifs | Suit son écran. |  | non |
| S-1144 | Bouton sans action nommée | #/settings/icons | Mes créations | Paramètres > Administration > Modifier le site > Icône de l’appli | Suit son écran. |  | non |
| S-1145 | Bouton sans action nommée | #/settings/help | Mes données sont-elles privées ? | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1146 | Bouton sans action nommée | #/settings/help | Mes objectifs ont tous la même importance, je dois quand même les classer ? | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1147 | Bouton | #/profile/memory | Mes préférences détaillées | Profil > Ce que l’app a compris > Mémoire d’entraînement | Suit son écran. Mène à « Profil > Mon corps et mes préférences » : texte du bouton à garder cohérent. |  | non |
| S-1148 | Bouton | #/settings/lab | Mets 4 séries de 6 à 8 répétitions aux tractions strictes | Paramètres > Administration > IA du site | Suit son écran. |  | non |
| S-1149 | Bouton sans action nommée | #/settings/help | Mettre autant d’objectifs que je veux dans « Créer une séance » ? | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1150 | Bouton | #/profile/body | Mince | Profil > Mon corps et mes préférences | Suit son écran. |  | non |
| S-1151 | Bouton | #/settings/display | Minimal Épuré, sans effets | Paramètres > Affichage | Suit son écran. |  | non |
| S-1152 | Bouton | #/library/catalog | Mobilité | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-1153 | Bouton | #/library/generate | Mobilité des hanches · à évaluer | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-1154 | Bouton | #/library/seances | Modèles | Séances > Mes séances | Suit son écran. |  | non |
| S-1155 | Bouton | #/library/climbplan | modifier | Séances > Créer > Je règle chaque étape | Suit son écran. Mène à « Profil > Mes lieux et matériel » : texte du bouton à garder cohérent. |  | non |
| S-1156 | Bouton | #/settings/help | Modifier | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1157 | Bouton | #/settings/help | Modifier | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1158 | Bouton | #/settings/help | Modifier | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1159 | Bouton | #/settings/help | Modifier | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1160 | Bouton | #/settings/help | Modifier | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1161 | Bouton | #/settings/help | Modifier | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1162 | Bouton | #/settings/help | Modifier | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1163 | Bouton | #/settings/help | Modifier | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1164 | Bouton | #/settings/help | Modifier | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1165 | Bouton | #/settings/help | Modifier | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1166 | Bouton | #/settings/help | Modifier | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1167 | Bouton | #/settings/help | Modifier | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1168 | Bouton | #/settings/help | Modifier | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1169 | Bouton | #/settings/help | Modifier | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1170 | Bouton | #/settings/help | Modifier | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1171 | Bouton | #/settings/help | Modifier | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1172 | Bouton | #/settings/help | Modifier | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1173 | Bouton | #/settings/help | Modifier | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1174 | Bouton | #/settings/help | Modifier | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1175 | Bouton | #/settings/help | Modifier | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1176 | Bouton | #/settings/help | Modifier | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1177 | Bouton | #/settings/help | Modifier | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1178 | Bouton | #/settings/help | Modifier | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1179 | Bouton | #/settings/help | Modifier | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1180 | Bouton | #/settings/help | Modifier | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1181 | Bouton | #/settings/help | Modifier | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1182 | Bouton | #/settings/help | Modifier | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1183 | Bouton | #/settings/help | Modifier | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1184 | Bouton | #/settings/help | Modifier | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1185 | Bouton | #/settings/help | Modifier | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1186 | Bouton | #/settings/help | Modifier | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1187 | Bouton | #/settings/help | Modifier | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1188 | Bouton | #/settings/help | Modifier | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1189 | Bouton | #/settings/help | Modifier | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1190 | Bouton | #/settings/help | Modifier | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1191 | Bouton | #/settings/help | Modifier | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1192 | Bouton | #/settings/help | Modifier | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1193 | Bouton | #/settings/help | Modifier | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1194 | Bouton | #/settings/help | Modifier | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1195 | Bouton | #/settings/help | Modifier | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1196 | Bouton | #/settings/help | Modifier | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1197 | Bouton | #/settings/help | Modifier | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1198 | Bouton | #/settings/help | Modifier | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1199 | Bouton | #/settings/help | Modifier | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1200 | Bouton | #/settings/help | Modifier | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1201 | Bouton | #/settings/help | Modifier | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1202 | Bouton | #/settings/help | Modifier | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1203 | Bouton | #/settings/help | Modifier | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1204 | Bouton | #/settings/help | Modifier | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1205 | Bouton | #/settings/help | Modifier | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1206 | Bouton | #/settings/help | Modifier | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1207 | Bouton | #/settings/help | Modifier | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1208 | Bouton | #/settings/content | Modifier | Paramètres > Administration > Séances, exercices et objectifs | Suit son écran. |  | non |
| S-1209 | Bouton | #/settings/content | Modifier | Paramètres > Administration > Séances, exercices et objectifs | Suit son écran. |  | non |
| S-1210 | Bouton | #/settings/content | Modifier | Paramètres > Administration > Séances, exercices et objectifs | Suit son écran. |  | non |
| S-1211 | Bouton | #/settings/content | Modifier | Paramètres > Administration > Séances, exercices et objectifs | Suit son écran. |  | non |
| S-1212 | Bouton | #/settings/content | Modifier | Paramètres > Administration > Séances, exercices et objectifs | Suit son écran. |  | non |
| S-1213 | Bouton | #/settings/content | Modifier | Paramètres > Administration > Séances, exercices et objectifs | Suit son écran. |  | non |
| S-1214 | Bouton | #/settings/content | Modifier | Paramètres > Administration > Séances, exercices et objectifs | Suit son écran. |  | non |
| S-1215 | Bouton | #/settings/content | Modifier | Paramètres > Administration > Séances, exercices et objectifs | Suit son écran. |  | non |
| S-1216 | Bouton | #/settings/content | Modifier | Paramètres > Administration > Séances, exercices et objectifs | Suit son écran. |  | non |
| S-1217 | Bouton | #/settings/content | Modifier | Paramètres > Administration > Séances, exercices et objectifs | Suit son écran. |  | non |
| S-1218 | Bouton | #/settings/content | Modifier | Paramètres > Administration > Séances, exercices et objectifs | Suit son écran. |  | non |
| S-1219 | Bouton | #/settings/content | Modifier | Paramètres > Administration > Séances, exercices et objectifs | Suit son écran. |  | non |
| S-1220 | Bouton | #/settings/content | Modifier | Paramètres > Administration > Séances, exercices et objectifs | Suit son écran. |  | non |
| S-1221 | Bouton | #/settings/help | Modifier la source | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1222 | Bouton | #/settings/help | Modifier la source | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1223 | Bouton | #/settings/help | Modifier la source | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1224 | Bouton | #/settings/help | Modifier la source | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1225 | Bouton | #/settings/help | Modifier la source | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1226 | Bouton | #/settings/help | Modifier la source | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1227 | Bouton | #/settings/help | Modifier la source | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1228 | Bouton | #/settings/help | Modifier la source | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1229 | Bouton | #/settings/help | Modifier la source | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1230 | Bouton | #/settings/help | Modifier la source | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1231 | Bouton | #/settings/help | Modifier la source | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1232 | Bouton | #/settings/help | Modifier la source | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1233 | Bouton | #/settings/help | Modifier la source | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1234 | Bouton | #/settings/help | Modifier la source | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1235 | Bouton | #/settings/help | Modifier la source | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1236 | Bouton | #/settings/help | Modifier la source | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1237 | Bouton | #/settings/help | Modifier la source | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1238 | Bouton | #/settings/help | Modifier la source | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1239 | Bouton | #/settings/help | Modifier la source | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1240 | Bouton | #/settings/help | Modifier la source | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1241 | Bouton | #/settings/help | Modifier la source | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1242 | Bouton | #/settings/help | Modifier la source | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1243 | Bouton | #/settings/help | Modifier la source | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1244 | Bouton | #/settings/help | Modifier la source | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1245 | Bouton | #/settings/help | Modifier la source | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1246 | Bouton | #/settings/help | Modifier la source | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1247 | Bouton | #/settings/help | Modifier la source | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1248 | Bouton | #/settings/help | Modifier la source | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1249 | Bouton | #/settings/help | Modifier la source | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1250 | Bouton | #/home/cal | Mois précédent | Accueil > Planning | Suit son écran. |  | non |
| S-1251 | Bouton | #/home/cal | Mois suivant | Accueil > Planning | Suit son écran. |  | non |
| S-1252 | Bouton | #/library/generate | Mollets | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-1253 | Bouton | #/settings/help | Monitoring training load to understand fatigue in athletes Halson SL · 2014 · Sp | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1254 | Bouton | #/settings/studio | Monogramme | Paramètres > Administration > Modifier le site | Suit son écran. |  | non |
| S-1255 | Bouton | #/settings/icons | Monogramme Choisir | Paramètres > Administration > Modifier le site > Icône de l’appli | Suit son écran. |  | non |
| S-1256 | Bouton | #/settings/icons | MonogrammeChoisir | Paramètres > Administration > Modifier le site > Icône de l’appli | Suit son écran. |  | non |
| S-1257 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Monter | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1258 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Monter | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1259 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Monter | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1260 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Monter | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1261 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Monter | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1262 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Monter | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1263 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Monter | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1264 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Monter | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1265 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Monter | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1266 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Monter | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1267 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Monter | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1268 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Monter | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1269 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Monter | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1270 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Monter | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1271 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Monter | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1272 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Monter | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1273 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Monter | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1274 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Monter | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1275 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Monter | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1276 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Monter | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1277 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Monter | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1278 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Monter | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1279 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Monter | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1280 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Monter | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1281 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Monter | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1282 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Monter | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1283 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Monter | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1284 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Monter | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1285 | Bouton | #/settings/studio | Mousqueton | Paramètres > Administration > Modifier le site | Suit son écran. |  | non |
| S-1286 | Bouton | #/settings/icons | Mousqueton Choisir | Paramètres > Administration > Modifier le site > Icône de l’appli | Suit son écran. |  | non |
| S-1287 | Bouton | #/settings/icons | MousquetonChoisir | Paramètres > Administration > Modifier le site > Icône de l’appli | Suit son écran. |  | non |
| S-1288 | Bouton sans action nommée | #/settings/help | Ne jamais perdre mes données ? | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1289 | Bouton | #/settings/display | Néon Sombre et lumineux | Paramètres > Affichage | Suit son écran. |  | non |
| S-1290 | Bouton | #/settings/help | New horizons for the methodology and physiology of training periodization Issuri | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1291 | Bouton | #/library/catalog | 🆕 Jamais essayées | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-1292 | Bouton | #/settings | 🆕 Nouveautés et aide Mises à jour, aide et visite guidée, signaler un bug, prop | Paramètres | Suit son écran. Mène à « Paramètres > Aide et nouveautés » : texte du bouton à garder cohérent. |  | non |
| S-1293 | Bouton | #/settings/maintMode | 🆕 Nouveaux comptes | Paramètres > Administration > Personnes et accès | Suit son écran. |  | non |
| S-1294 | Bouton | #/settings/help | 🆕 Revoir les nouveautés | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1295 | Bouton | #/settings/news | 🆕 Toutes les mises à jour L’évolution de l’app depuis le début, avec une visite | Paramètres > Aide et nouveautés | Suit son écran. Mène à « Paramètres > Aide et nouveautés » : texte du bouton à garder cohérent. |  | non |
| S-1296 | Bouton | #/settings/display | Noir | Paramètres > Affichage | Suit son écran. |  | non |
| S-1297 | Bouton | #/settings/display | Non | Paramètres > Affichage | Suit son écran. |  | non |
| S-1298 | Bouton | #/settings/display | Normal | Paramètres > Affichage | Suit son écran. |  | non |
| S-1299 | Bouton | #/settings/display | Normal | Paramètres > Affichage | Suit son écran. |  | non |
| S-1300 | Bouton sans action nommée | #/settings/help | Noter où je tombe sur un projet ? | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1301 | Bouton | #/settings | Notifications Rappels de séance, mises à jour, appareils qui reçoivent › | Paramètres | Suit son écran. Mène à « Paramètres > Notifications » : texte du bouton à garder cohérent. |  | non |
| S-1302 | Bouton sans action nommée | #/profile/public | Objectifs partagés | Profil > Partage | Suit son écran. |  | non |
| S-1303 | Bouton sans action nommée | #/settings/session | Options avancées | Paramètres > Affichage > Pendant la séance | Suit son écran. |  | non |
| S-1304 | Bouton | #/settings/display | Or | Paramètres > Affichage | Suit son écran. |  | non |
| S-1305 | Bouton sans action nommée | #/settings/display | Organiser mes écrans · ordre et contenu de l’accueil, de Progrès, Séances et Pro | Paramètres > Affichage | Suit son écran. |  | non |
| S-1306 | Bouton sans action nommée | #/settings/help | Où sont les outils d’escalade (styles, envies, compétition, pan, météo) ? | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1307 | Bouton sans action nommée | #/settings/help | Où sont mes séances enregistrées ? | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1308 | Bouton | #/settings/display | Oui | Paramètres > Affichage | Suit son écran. |  | non |
| S-1309 | Bouton | #/settings/members | Ouverts | Paramètres > Administration > Signalements et demandes | Suit son écran. |  | non |
| S-1310 | Bouton | #/settings/integrations | Ouvrir l’import CSV | Paramètres > Données > Applications connectées | Suit son écran. |  | non |
| S-1311 | Lien | #/settings/icons | Ouvrir la page d’installation avec ce choix | Paramètres > Administration > Modifier le site > Icône de l’appli | Suit son écran. |  | non |
| S-1312 | Bouton sans action nommée | #/settings/bug | Page d’origine : settings/news ▾ | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1313 | Bouton | #/settings/maintMode | Paramètres › Administration | Paramètres > Administration > Personnes et accès | Suit son écran. Mène à « Paramètres > Administration » : texte du bouton à garder cohérent. |  | non |
| S-1314 | Bouton | #/settings/help | Paramètres › Affichage | Paramètres > Aide et nouveautés | Suit son écran. Mène à « Paramètres > Affichage » : texte du bouton à garder cohérent. |  | non |
| S-1315 | Bouton | #/settings/help | Paramètres › Données | Paramètres > Aide et nouveautés | Suit son écran. Mène à « Paramètres > Données » : texte du bouton à garder cohérent. |  | non |
| S-1316 | Bouton | #/settings/maintMode | Paramètres › Mon compte | Paramètres > Administration > Personnes et accès | Suit son écran. Mène à « Paramètres > Mon compte » : texte du bouton à garder cohérent. |  | non |
| S-1317 | Bouton | #/settings/audit | Paramètres › Notifications | Paramètres > Administration > Données et sauvegardes | Suit son écran. Mène à « Paramètres > Notifications » : texte du bouton à garder cohérent. |  | non |
| S-1318 | Bouton sans action nommée | #/settings/help | Partager l’app avec quelqu’un ? | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1319 | Bouton | #/home/setup | Passer | Accueil > Compléter mon profil sportif (rappel) ; même fonction que Profil > Mes sports | Suit son écran. |  | non |
| S-1320 | Bouton | #/library/generate | Pectoraux | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-1321 | Bouton | #/profile/body | Pectoraux | Profil > Mon corps et mes préférences | Suit son écran. |  | non |
| S-1322 | Bouton | #/settings/display | Pendant la séance Voix, sons, vibration, repos et durée › | Paramètres > Affichage | Suit son écran. Mène à « Paramètres > Affichage > Pendant la séance » : texte du bouton à garder cohérent. |  | non |
| S-1323 | Bouton sans action nommée | #/settings/help | Pendant une séance, j’ai mal ou je n’ai plus le temps : que faire ? | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1324 | Bouton | #/settings/data | Performances | Paramètres > Données | Suit son écran. |  | non |
| S-1325 | Bouton sans action nommée | #/profile/public | Performances partagées | Profil > Partage | Suit son écran. |  | non |
| S-1326 | Bouton | #/library/catalog | Perte de poids | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-1327 | Bouton | #/settings/display | Petit | Paramètres > Affichage | Suit son écran. |  | non |
| S-1328 | Bouton | #/home | Plus tard | Accueil | Suit son écran. |  | non |
| S-1329 | Bouton | #/settings/help | Polarized training has greater impact on key endurance variables than threshold, | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1330 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Préparer cette séance | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1331 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Préparer cette séance | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1332 | Bouton sans action nommée | #/settings/audit | Préparer l’envoi à tous | Paramètres > Administration > Données et sauvegardes | Suit son écran. |  | non |
| S-1333 | Bouton | #/library/generate | Préparer ma séance | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-1334 | Bouton | #/library/catalog | Prise de muscle | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-1335 | Bouton | #/settings/display | Profil | Paramètres > Affichage | Suit son écran. Mène à « Profil » : texte du bouton à garder cohérent. |  | non |
| S-1336 | Bouton | #/settings/help | Profil › Mes ajouts | Paramètres > Aide et nouveautés | Suit son écran. Mène à « Profil > Mes listes personnelles » : texte du bouton à garder cohérent. |  | non |
| S-1337 | Bouton | #/library/climbplan | Profil › Mes lieux | Séances > Créer > Je règle chaque étape | Suit son écran. Mène à « Profil > Mes lieux et matériel » : texte du bouton à garder cohérent. |  | non |
| S-1338 | Bouton | #/settings/help | Profil › Mes lieux | Paramètres > Aide et nouveautés | Suit son écran. Mène à « Profil > Mes lieux et matériel » : texte du bouton à garder cohérent. |  | non |
| S-1339 | Bouton | #/library | Profil › Mes phases | Séances (+ 1 autre(s) endroit(s)) | Présent dans 2 endroits proposés : Séances ; Séances > Communauté > Bibliothèque commune (raccourci accepté : plan §7.5) Mène à « Séances > Mes phases (adresse de Profil = simple raccourci) » : texte du bouton à garder cohérent. |  | non |
| S-1340 | Bouton | #/profile/mine | Profil › Mes phases | Profil > Mes listes personnelles (+ 1 autre(s) endroit(s)) | Présent dans 2 endroits proposés : Profil > Mes listes personnelles ; Paramètres > Aide et nouveautés (raccourci accepté : plan §7.5) Mène à « Séances > Mes phases (adresse de Profil = simple raccourci) » : texte du bouton à garder cohérent. |  | non |
| S-1341 | Bouton | #/settings/help | Profil › Mes sports | Paramètres > Aide et nouveautés | Suit son écran. Mène à « Profil > Mes sports » : texte du bouton à garder cohérent. |  | non |
| S-1342 | Bouton | #/progress | Profil › Mon analyse | Progrès | Suit son écran. Mène à « Progrès > Analyse (page d’entrée du groupe) » : texte du bouton à garder cohérent. |  | non |
| S-1343 | Bouton | #/library/generate | Profil › Mon corps et mes préférences | Séances > Créer > Séance sur mesure | Suit son écran. Mène à « Profil > Mon corps et mes préférences » : texte du bouton à garder cohérent. |  | non |
| S-1344 | Bouton | #/settings/help | Profil › Mon corps et mes préférences | Paramètres > Aide et nouveautés | Suit son écran. Mène à « Profil > Mon corps et mes préférences » : texte du bouton à garder cohérent. |  | non |
| S-1345 | Bouton | #/settings/help | Profil › Partage | Paramètres > Aide et nouveautés | Suit son écran. Mène à « Profil > Partage » : texte du bouton à garder cohérent. |  | non |
| S-1346 | Bouton | #/progress | Profil › Records et mesures | Progrès (+ 1 autre(s) endroit(s)) | Présent dans 2 endroits proposés : Progrès ; Profil > Mes sports (raccourci accepté : plan §7.5) Mène à « Progrès > Records, mesures et tests (adresse de Profil = redirection) » : texte du bouton à garder cohérent. |  | non |
| S-1347 | Bouton | #/settings/help | Profil › Records et mesures | Paramètres > Aide et nouveautés | Suit son écran. Mène à « Progrès > Records, mesures et tests (adresse de Profil = redirection) » : texte du bouton à garder cohérent. |  | non |
| S-1348 | Bouton | #/settings/display | Progrès | Paramètres > Affichage | Suit son écran. Mène à « Progrès » : texte du bouton à garder cohérent. |  | non |
| S-1349 | Bouton | #/settings/help | Progrès › Journal | Paramètres > Aide et nouveautés | Suit son écran. Mène à « Progrès > Journal » : texte du bouton à garder cohérent. |  | non |
| S-1350 | Bouton | #/settings/help | Progression models in resistance training for healthy adults (position stand) Am | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1351 | Bouton | #/settings/studio | Publiés | Paramètres > Administration > Modifier le site | Suit son écran. |  | non |
| S-1352 | Bouton sans action nommée | #/settings/help | Que sait l’app de moi, et comment ? | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1353 | Bouton | #/settings/admin | Quitter ce rôle | Paramètres > Administration | Suit son écran. |  | non |
| S-1354 | Bouton | #/profile/body | Rarement essoufflé | Profil > Mon corps et mes préférences | Suit son écran. |  | non |
| S-1355 | Bouton sans action nommée | #/settings/studio | Rechercher | Paramètres > Administration > Modifier le site | Suit son écran. |  | non |
| S-1356 | Bouton | #/settings/help | Recommended amount of sleep for a healthy adult: a joint consensus statement Wat | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1357 | Bouton sans action nommée | #/settings/help | Refaire exactement une séance passée ? | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1358 | Bouton | #/library/import | Retour | Séances > Créer > Coller un texte (+ 1 autre(s) endroit(s)) | Présent dans 2 endroits proposés : Séances > Créer > Coller un texte ; Séances > Mes séances > fiche d’une séance | #/library/import ; #/library/seance/<id> | oui |
| S-1359 | Bouton sans action nommée | #/settings/help | Retrouver mes séances préférées du carnet ? | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1360 | Bouton | #/home/dash (état « Personnaliser l’Accueil ») | Revenir à la mise en page de base | Paramètres > Affichage > Organiser mes écrans | Suit son écran. |  | non |
| S-1361 | Bouton | #/settings/display | Revenir à la mise en page de base partout | Paramètres > Affichage | Suit son écran. |  | non |
| S-1362 | Bouton | #/settings/display | Rose | Paramètres > Affichage | Suit son écran. |  | non |
| S-1363 | Bouton | #/settings/display | Rouge | Paramètres > Affichage | Suit son écran. |  | non |
| S-1364 | Bouton | #/profile/bilan | Saisir | Progrès > Records, mesures et tests > Mon bilan physique | Suit son écran. |  | non |
| S-1365 | Bouton | #/profile/bilan | Saisir | Progrès > Records, mesures et tests > Mon bilan physique | Suit son écran. |  | non |
| S-1366 | Bouton | #/profile/bilan | Saisir | Progrès > Records, mesures et tests > Mon bilan physique | Suit son écran. |  | non |
| S-1367 | Bouton | #/profile/bilan | Saisir | Progrès > Records, mesures et tests > Mon bilan physique | Suit son écran. |  | non |
| S-1368 | Bouton | #/profile/bilan | Saisir | Progrès > Records, mesures et tests > Mon bilan physique | Suit son écran. |  | non |
| S-1369 | Bouton | #/settings/display | Salle de muscu Noir, rouge, énergique | Paramètres > Affichage | Suit son écran. |  | non |
| S-1370 | Bouton | #/library/common | Sans matériel | Séances > Communauté > Bibliothèque commune | Suit son écran. |  | non |
| S-1371 | Bouton | #/library/catalog | Santé | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-1372 | Bouton | #/settings/account | Se déconnecter | Paramètres > Mon compte | Suit son écran. |  | non |
| S-1373 | Bouton | #/settings/display | Séances | Paramètres > Affichage | Suit son écran. Mène à « Séances » : texte du bouton à garder cohérent. |  | non |
| S-1374 | Bouton | #/settings/studio | Séances | Paramètres > Administration > Modifier le site | Suit son écran. |  | non |
| S-1375 | Bouton | #/settings/help | Séances › Carnet de séances | Paramètres > Aide et nouveautés | Suit son écran. Mène à « Séances > Séances prêtes > Carnet de séances » : texte du bouton à garder cohérent. |  | non |
| S-1376 | Bouton | #/library/moments | Séances › Créer une séance | Séances > Mes phases (+ 2 autre(s) endroit(s)) | Présent dans 3 endroits proposés : Séances > Mes phases ; Séances > Mes phases (adresse de Profil = simple raccourci) ; Profil > Mes lieux et matériel (raccourci accepté : plan §7.5) Mène à « Séances > Créer > Je règle chaque étape » : texte du bouton à garder cohérent. |  | non |
| S-1377 | Bouton | #/library/stretch | Séances › Mes séances | Séances > Séances prêtes > Étirements | Suit son écran. Mène à « Séances > Mes séances » : texte du bouton à garder cohérent. |  | non |
| S-1378 | Bouton | #/library/exercises | Séances › Mes séances | Séances > Exercices | Suit son écran. |  | non |
| S-1379 | Bouton | #/settings/icons | Séances Par défaut | Paramètres > Administration > Modifier le site > Icône de l’appli | Suit son écran. |  | non |
| S-1380 | Bouton | #/settings/data | Séances réalisées | Paramètres > Données | Suit son écran. |  | non |
| S-1381 | Bouton | #/settings/icons | SéancesPar défaut | Paramètres > Administration > Modifier le site > Icône de l’appli | Suit son écran. |  | non |
| S-1382 | Bouton | #/settings/display | Serré | Paramètres > Affichage | Suit son écran. |  | non |
| S-1383 | Bouton | #/profile/body | Seulement à l’effort intense | Profil > Mon corps et mes préférences | Suit son écran. |  | non |
| S-1384 | Lien | #/settings/integrations | Site officiel | Paramètres > Données > Applications connectées | Suit son écran. |  | non |
| S-1385 | Lien | #/settings/integrations | Site officiel | Paramètres > Données > Applications connectées | Suit son écran. |  | non |
| S-1386 | Lien | #/settings/integrations | Site officiel | Paramètres > Données > Applications connectées | Suit son écran. |  | non |
| S-1387 | Lien | #/settings/integrations | Site officiel | Paramètres > Données > Applications connectées | Suit son écran. |  | non |
| S-1388 | Lien | #/settings/integrations | Site officiel | Paramètres > Données > Applications connectées | Suit son écran. |  | non |
| S-1389 | Lien | #/settings/integrations | Site officiel | Paramètres > Données > Applications connectées | Suit son écran. |  | non |
| S-1390 | Lien | #/settings/integrations | Site officiel | Paramètres > Données > Applications connectées | Suit son écran. |  | non |
| S-1391 | Lien | #/settings/integrations | Site officiel | Paramètres > Données > Applications connectées | Suit son écran. |  | non |
| S-1392 | Lien | #/settings/integrations | Site officiel | Paramètres > Données > Applications connectées | Suit son écran. |  | non |
| S-1393 | Lien | #/settings/integrations | Site officiel | Paramètres > Données > Applications connectées | Suit son écran. |  | non |
| S-1394 | Lien | #/settings/integrations | Site officiel | Paramètres > Données > Applications connectées | Suit son écran. |  | non |
| S-1395 | Lien | #/settings/integrations | Site officiel | Paramètres > Données > Applications connectées | Suit son écran. |  | non |
| S-1396 | Lien | #/settings/integrations | Site officiel | Paramètres > Données > Applications connectées | Suit son écran. |  | non |
| S-1397 | Lien | #/settings/integrations | Site officiel | Paramètres > Données > Applications connectées | Suit son écran. |  | non |
| S-1398 | Lien | #/settings/integrations | Site officiel | Paramètres > Données > Applications connectées | Suit son écran. |  | non |
| S-1399 | Lien | #/settings/integrations | Site officiel | Paramètres > Données > Applications connectées | Suit son écran. |  | non |
| S-1400 | Lien | #/settings/integrations | Site officiel | Paramètres > Données > Applications connectées | Suit son écran. |  | non |
| S-1401 | Lien | #/settings/integrations | Site officiel | Paramètres > Données > Applications connectées | Suit son écran. |  | non |
| S-1402 | Lien | #/settings/integrations | Site officiel | Paramètres > Données > Applications connectées | Suit son écran. |  | non |
| S-1403 | Lien | #/settings/integrations | Site officiel | Paramètres > Données > Applications connectées | Suit son écran. |  | non |
| S-1404 | Lien | #/settings/integrations | Site officiel | Paramètres > Données > Applications connectées | Suit son écran. |  | non |
| S-1405 | Lien | #/settings/integrations | Site officiel | Paramètres > Données > Applications connectées | Suit son écran. |  | non |
| S-1406 | Bouton | #/settings/display | Sombre | Paramètres > Affichage | Suit son écran. |  | non |
| S-1407 | Bouton | #/settings/studio | Sommet doré ✓ Choisie | Paramètres > Administration > Modifier le site | Suit son écran. |  | non |
| S-1408 | Bouton | #/settings/icons | Sommet doré ✓ Choisie | Paramètres > Administration > Modifier le site > Icône de l’appli | Suit son écran. |  | non |
| S-1409 | Bouton | #/settings/icons | Sommet doréChoisir | Paramètres > Administration > Modifier le site > Icône de l’appli | Suit son écran. |  | non |
| S-1410 | Bouton sans action nommée | #/library/exercises | Sources d’inspiration | Séances > Exercices | Suit son écran. |  | non |
| S-1411 | Bouton | #/profile/body | Souvent debout / à pied | Profil > Mon corps et mes préférences | Suit son écran. |  | non |
| S-1412 | Bouton | #/profile/body | Souvent, même à l’effort léger | Profil > Mon corps et mes préférences | Suit son écran. |  | non |
| S-1413 | Bouton | #/library/generate | Stabilité des épaules · à évaluer | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-1414 | Bouton | #/library/climbplan | Structure finale › | Séances > Créer > Je règle chaque étape | Suit son écran. |  | non |
| S-1415 | Bouton | #/home/setup | Suivant › | Accueil > Compléter mon profil sportif (rappel) ; même fonction que Profil > Mes sports | Suit son écran. |  | non |
| S-1416 | Bouton | #/settings/icons | Suivre l’app✓ Choisie | Paramètres > Administration > Modifier le site > Icône de l’appli | Suit son écran. |  | non |
| S-1417 | Bouton | #/settings/help | Supprimer | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1418 | Bouton | #/settings/help | Supprimer | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1419 | Bouton | #/settings/help | Supprimer | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1420 | Bouton | #/settings/help | Supprimer | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1421 | Bouton | #/settings/help | Supprimer | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1422 | Bouton | #/settings/help | Supprimer | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1423 | Bouton | #/settings/help | Supprimer | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1424 | Bouton | #/settings/help | Supprimer | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1425 | Bouton | #/settings/help | Supprimer | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1426 | Bouton | #/settings/help | Supprimer | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1427 | Bouton | #/settings/help | Supprimer | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1428 | Bouton | #/settings/help | Supprimer | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1429 | Bouton | #/settings/help | Supprimer | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1430 | Bouton | #/settings/help | Supprimer | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1431 | Bouton | #/settings/help | Supprimer | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1432 | Bouton | #/settings/help | Supprimer | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1433 | Bouton | #/settings/help | Supprimer | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1434 | Bouton | #/settings/help | Supprimer | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1435 | Bouton | #/settings/help | Supprimer | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1436 | Bouton | #/settings/help | Supprimer | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1437 | Bouton | #/settings/help | Supprimer | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1438 | Bouton | #/settings/help | Supprimer | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1439 | Bouton | #/settings/help | Supprimer | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1440 | Bouton | #/settings/help | Supprimer | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1441 | Bouton | #/settings/help | Supprimer | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1442 | Bouton | #/settings/help | Supprimer | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1443 | Bouton | #/settings/help | Supprimer | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1444 | Bouton | #/settings/help | Supprimer | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1445 | Bouton | #/settings/help | Supprimer | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1446 | Bouton | #/settings/help | Supprimer | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1447 | Bouton | #/settings/help | Supprimer | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1448 | Bouton | #/settings/help | Supprimer | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1449 | Bouton | #/settings/help | Supprimer | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1450 | Bouton | #/settings/help | Supprimer | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1451 | Bouton | #/settings/help | Supprimer | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1452 | Bouton | #/settings/help | Supprimer | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1453 | Bouton | #/settings/help | Supprimer | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1454 | Bouton | #/settings/help | Supprimer | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1455 | Bouton | #/settings/help | Supprimer | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1456 | Bouton | #/settings/help | Supprimer | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1457 | Bouton | #/settings/help | Supprimer | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1458 | Bouton | #/settings/help | Supprimer | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1459 | Bouton | #/settings/help | Supprimer | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1460 | Bouton | #/settings/help | Supprimer | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1461 | Bouton | #/settings/help | Supprimer | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1462 | Bouton | #/settings/help | Supprimer | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1463 | Bouton | #/settings/help | Supprimer | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1464 | Bouton | #/settings/help | Supprimer | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1465 | Bouton | #/settings/help | Supprimer | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1466 | Bouton | #/settings/help | Supprimer | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1467 | Bouton | #/settings/help | Supprimer | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1468 | Bouton | #/settings/help | Supprimer | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1469 | Bouton | #/settings/account | Supprimer mon compte | Paramètres > Mon compte | Suit son écran. |  | non |
| S-1470 | Bouton | #/profile/body | Surtout assis | Profil > Mon corps et mes préférences | Suit son écran. |  | non |
| S-1471 | Bouton | #/library/stretch | Tapis de sol | Séances > Séances prêtes > Étirements | Suit son écran. |  | non |
| S-1472 | Bouton | #/library/generate | Technique + physique | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-1473 | Bouton | #/settings/studio | Terre | Paramètres > Administration > Modifier le site | Suit son écran. |  | non |
| S-1474 | Bouton | #/settings/icons | Terre Choisir | Paramètres > Administration > Modifier le site > Icône de l’appli | Suit son écran. |  | non |
| S-1475 | Bouton | #/settings/icons | TerreChoisir | Paramètres > Administration > Modifier le site > Icône de l’appli | Suit son écran. |  | non |
| S-1476 | Bouton | #/settings/lab | Tester une réponse | Paramètres > Administration > IA du site | Suit son écran. |  | non |
| S-1477 | Bouton sans action nommée | #/settings/help | Texte plus grand, contraste, lecture facile ? | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1478 | Bouton | #/settings/help | The accuracy of prediction equations for estimating 1-RM performance in the benc | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1479 | Bouton | #/settings/help | The effect of abdominal exercise on abdominal fat Vispute SS, Smith JD, LeChemin | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1480 | Bouton | #/settings/help | The effectiveness of exercise interventions to prevent sports injuries: a system | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1481 | Bouton | #/settings/help | The effects of two maximum grip strength training methods using the same effort  | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1482 | Bouton | #/settings/help | The training—injury prevention paradox: should athletes be training smarter and  | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1483 | Bouton | #/library/catalog | Tous | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-1484 | Bouton | #/settings/studio | Tous | Paramètres > Administration > Modifier le site | Suit son écran. |  | non |
| S-1485 | Bouton | #/settings/members | Tous | Paramètres > Administration > Signalements et demandes | Suit son écran. |  | non |
| S-1486 | Bouton | #/library/common | Tous niveaux | Séances > Communauté > Bibliothèque commune | Suit son écran. |  | non |
| S-1487 | Bouton | #/library/catalog | Tous niveaux | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-1488 | Bouton | #/library/catalog | Tous objectifs | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-1489 | Bouton | #/progress/history | Tout | Progrès > Journal | Suit son écran. |  | non |
| S-1490 | Bouton | #/library/catalog | Tout effacer | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-1491 | Bouton | #/home | Tout l’accueil : conseils, progression, commandes | Accueil | Suit son écran. |  | non |
| S-1492 | Bouton | #/profile/climbing | Tout le journal › | Progrès > Carnet d’escalade | Suit son écran. |  | non |
| S-1493 | Bouton | #/home/setup | Tout sur une page | Accueil > Compléter mon profil sportif (rappel) ; même fonction que Profil > Mes sports | Suit son écran. |  | non |
| S-1494 | Bouton | #/library/catalog | Toutes | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-1495 | Bouton | #/library/catalog | Toutes durées | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-1496 | Bouton | #/settings/members | Traitées | Paramètres > Administration > Signalements et demandes | Suit son écran. |  | non |
| S-1497 | Bouton | #/settings/members | Traités | Paramètres > Administration > Signalements et demandes | Suit son écran. |  | non |
| S-1498 | Bouton | #/profile/body | Travail physique | Profil > Mon corps et mes préférences | Suit son écran. |  | non |
| S-1499 | Bouton | #/settings/display | Très grand | Paramètres > Affichage | Suit son écran. |  | non |
| S-1500 | Bouton sans action nommée | #/settings/help | Trouver une séance qui travaille une chose précise ? | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1501 | Bouton sans action nommée | #/settings/help | Un problème ? | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1502 | Bouton sans action nommée | #/settings/help | Une séance avec plusieurs sports, ou très longue ? | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1503 | Bouton | #/settings/integrations | Vérifier la connexion | Paramètres > Données > Applications connectées | Suit son écran. |  | non |
| S-1504 | Bouton | #/settings/display | Vert | Paramètres > Affichage | Suit son écran. |  | non |
| S-1505 | Bouton | #/settings/display | Violet | Paramètres > Affichage | Suit son écran. |  | non |
| S-1506 | Bouton | #/home | Visite guidée de cette page : ce qu’il y a et à quoi ça sert | Inchangé : élément commun à presque toutes les pages | Présent sur 82 pages. |  | non |
| S-1507 | Bouton | #/settings/studio | Voie | Paramètres > Administration > Modifier le site | Suit son écran. |  | non |
| S-1508 | Bouton | #/settings/icons | Voie Choisir | Paramètres > Administration > Modifier le site > Icône de l’appli | Suit son écran. |  | non |
| S-1509 | Bouton | #/settings/icons | VoieChoisir | Paramètres > Administration > Modifier le site > Icône de l’appli | Suit son écran. |  | non |
| S-1510 | Bouton | #/library/exercises | Voir | Séances > Exercices | Suit son écran. |  | non |
| S-1511 | Bouton | #/library/exercises | Voir | Séances > Exercices | Suit son écran. |  | non |
| S-1512 | Bouton | #/library/exercises | Voir | Séances > Exercices | Suit son écran. |  | non |
| S-1513 | Bouton | #/library/exercises | Voir | Séances > Exercices | Suit son écran. |  | non |
| S-1514 | Bouton | #/library/exercises | Voir | Séances > Exercices | Suit son écran. |  | non |
| S-1515 | Bouton | #/library/exercises | Voir | Séances > Exercices | Suit son écran. |  | non |
| S-1516 | Bouton | #/library/exercises | Voir | Séances > Exercices | Suit son écran. |  | non |
| S-1517 | Bouton | #/library/exercises | Voir | Séances > Exercices | Suit son écran. |  | non |
| S-1518 | Bouton | #/library/exercises | Voir | Séances > Exercices | Suit son écran. |  | non |
| S-1519 | Bouton | #/library/exercises | Voir | Séances > Exercices | Suit son écran. |  | non |
| S-1520 | Bouton | #/library/exercises | Voir | Séances > Exercices | Suit son écran. |  | non |
| S-1521 | Bouton | #/library/exercises | Voir | Séances > Exercices | Suit son écran. |  | non |
| S-1522 | Bouton | #/library/exercises | Voir | Séances > Exercices | Suit son écran. |  | non |
| S-1523 | Bouton | #/library/exercises | Voir | Séances > Exercices | Suit son écran. |  | non |
| S-1524 | Bouton | #/library/exercises | Voir | Séances > Exercices | Suit son écran. |  | non |
| S-1525 | Bouton sans action nommée | #/library/catalog | Voir les 1 autres séances | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-1526 | Bouton sans action nommée | #/library/catalog | Voir les 12 autres séances | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-1527 | Bouton | #/library/catalog | Voir les 132 séances | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-1528 | Bouton | #/library/best | Voir les 2 sources | Séances > Exercices > Top exercices pour toi | Suit son écran. |  | non |
| S-1529 | Bouton | #/library/exercises | Voir les 261 autres exercices | Séances > Exercices | Suit son écran. |  | non |
| S-1530 | Bouton sans action nommée | #/settings/help | Voir les 29 sources | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1531 | Bouton sans action nommée | #/library/catalog | Voir les 3 autres séances | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-1532 | Bouton sans action nommée | #/library/catalog | Voir les 4 autres séances | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-1533 | Bouton sans action nommée | #/library/catalog | Voir les 6 autres séances | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-1534 | Bouton sans action nommée | #/library/catalog | Voir les 7 autres séances | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-1535 | Bouton sans action nommée | #/library/catalog | Voir les 9 autres séances | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-1536 | Bouton sans action nommée | #/settings/help | Voir mes séances dans Google Agenda ou sur iPhone ? | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1537 | Bouton | #/progress/records | Voir mon bilan physique › | Progrès > Records, mesures et tests (+ 1 autre(s) endroit(s)) | Présent dans 2 endroits proposés : Progrès > Records, mesures et tests ; Progrès > Records, mesures et tests (adresse de Profil = redirection) (raccourci accepté : plan §7.5) Mène à « Progrès > Records, mesures et tests > Mon bilan physique » : texte du bouton à garder cohérent. |  | non |
| S-1538 | Bouton sans action nommée | #/settings/help | Voter pour une idée d’amélioration ? | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1539 | Bouton | #/settings/help | What is best practice for training intensity and duration distribution in endura | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1540 | Bouton | #/settings/help | World Health Organization 2020 guidelines on physical activity and sedentary beh | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1541 | Bouton (lecteur de séance) | (lecteur de séance) | ✕ Terminer | Lecteur de séance (plein écran, inchangé) | Suit son écran. |  | non |
| S-1542 | Bouton (lecteur de séance) | (lecteur de séance) | Passer ⏭ | Lecteur de séance (plein écran, inchangé) | Suit son écran. |  | non |
| S-1543 | Bouton (lecteur de séance) | (lecteur de séance) | 🔇 Coach | Lecteur de séance (plein écran, inchangé) | Suit son écran. |  | non |
| S-1544 | Bouton (lecteur de séance) | (lecteur de séance) | Aa Grand | Lecteur de séance (plein écran, inchangé) | Suit son écran. |  | non |
| S-1545 | Bouton (lecteur de séance) | (lecteur de séance) | 👥 À deux | Lecteur de séance (plein écran, inchangé) | Suit son écran. |  | non |
| S-1546 | Bouton (lecteur de séance) | (lecteur de séance) | Outils de la séance : j’ai mal, il me reste peu de temps, note, mode nuit, comma | Lecteur de séance (plein écran, inchangé) | Suit son écran. |  | non |
| S-1547 | Bouton (lecteur de séance) | (lecteur de séance) | Moins | Lecteur de séance (plein écran, inchangé) | Suit son écran. |  | non |
| S-1548 | Bouton (lecteur de séance) | (lecteur de séance) | Plus | Lecteur de séance (plein écran, inchangé) | Suit son écran. |  | non |
| S-1549 | Bouton (lecteur de séance) | (lecteur de séance) | ▶ Démarrer (5:00) | Lecteur de séance (plein écran, inchangé) | Suit son écran. |  | non |
| S-1550 | Bouton (lecteur de séance) | (lecteur de séance) | ⏸ Pause | Lecteur de séance (plein écran, inchangé) | Suit son écran. |  | non |
| S-1551 | Bouton (lecteur de séance) | (lecteur de séance) | ✓ Terminer la série | Lecteur de séance (plein écran, inchangé) | Suit son écran. |  | non |
| S-1552 | Bouton (lecteur de séance) | (lecteur de séance) | 😌 Facile | Lecteur de séance (plein écran, inchangé) | Suit son écran. |  | non |
| S-1553 | Bouton (lecteur de séance) | (lecteur de séance) | 🙂 Bien | Lecteur de séance (plein écran, inchangé) | Suit son écran. |  | non |
| S-1554 | Bouton (lecteur de séance) | (lecteur de séance) | 😤 Dur | Lecteur de séance (plein écran, inchangé) | Suit son écran. |  | non |
| S-1555 | Bouton (lecteur de séance) | (lecteur de séance) | ❌ Échec | Lecteur de séance (plein écran, inchangé) | Suit son écran. |  | non |
| S-1556 | Bouton (lecteur de séance) | (lecteur de séance) | + 30 s | Lecteur de séance (plein écran, inchangé) | Suit son écran. |  | non |
| S-1557 | Bouton (lecteur de séance) | (lecteur de séance) | Passer le repos | Lecteur de séance (plein écran, inchangé) | Suit son écran. |  | non |
| S-1558 | Bouton (dans une fenêtre) | #/home › expressOpen | Préparer ma séance | Accueil | Suit son écran. |  | non |
| S-1559 | Bouton (dans une fenêtre) | #/home › agendaPlan | Préparer | Accueil | Suit son écran. |  | non |
| S-1560 | Bouton (dans une fenêtre) | #/home › agendaPlan | Heure, durée, rappel et autres options | Accueil | Suit son écran. |  | non |
| S-1561 | Bouton (dans une fenêtre) | #/home › agendaPlan | Paramètres › Notifications | Accueil | Suit son écran. |  | non |
| S-1562 | Bouton (dans une fenêtre) | #/home › agendaPlan | Enregistrer le planning | Accueil | Suit son écran. |  | non |
| S-1563 | Bouton (dans une fenêtre) | #/home › quickLog | Préparer le bilan | Accueil | Suit son écran. |  | non |
| S-1564 | Bouton (dans une fenêtre) | #/home › quickLog | Essayer avec l’assistant | Accueil | Suit son écran. |  | non |
| S-1565 | Bouton (dans une fenêtre) | #/home › quickLog | Lieu, performance et note | Accueil | Suit son écran. |  | non |
| S-1566 | Bouton (dans une fenêtre) | #/home › quickLog | ＋ Ajouter autre chose avant / après | Accueil | Suit son écran. |  | non |
| S-1567 | Bouton (dans une fenêtre) | #/home › quickLog | ✓ Enregistrer ce que j’ai fait | Accueil | Suit son écran. |  | non |
| S-1568 | Bouton (dans une fenêtre) | #/progress › seasonOpen | 🔥 Régularité · proposé pour toi 3 séances par semaine — ≈ 0 séance par semaine  | Progrès | Suit son écran. |  | non |
| S-1569 | Bouton (dans une fenêtre) | #/progress › seasonOpen | 🖐️ Doigts solides 2 séances avec du travail de doigts par semaine — Des doigts  | Progrès | Suit son écran. |  | non |
| S-1570 | Bouton (dans une fenêtre) | #/progress › seasonOpen | 🧘 Mobilité 3 moments de mobilité ou d’étirements par semaine — Plus d’amplitude | Progrès | Suit son écran. |  | non |
| S-1571 | Bouton (dans une fenêtre) | #/progress › seasonOpen | 🫁 Endurance 90 minutes d’effort long par semaine — Un cœur plus endurant récupè | Progrès | Suit son écran. |  | non |
| S-1572 | Bouton (dans une fenêtre) | #/progress › seasonOpen | 😴 Récupération 5 check-ins du matin par semaine — Mieux connaître ta forme pour | Progrès | Suit son écran. |  | non |
| S-1573 | Bouton (dans une fenêtre) | #/progress › seasonOpen | 🌈 Variété 2 sports différents chaque semaine — Changer d’activité équilibre le  | Progrès | Suit son écran. |  | non |
| S-1574 | Bouton (dans une fenêtre) | #/progress › letterOpen | 🔒 Sceller la lettre | Progrès | Suit son écran. |  | non |
| S-1575 | Bouton (dans une fenêtre) | #/progress › baOpen | 3 mois | Progrès | Suit son écran. |  | non |
| S-1576 | Bouton (dans une fenêtre) | #/progress › baOpen | 6 mois | Progrès | Suit son écran. |  | non |
| S-1577 | Bouton (dans une fenêtre) | #/progress › baOpen | 1 an | Progrès | Suit son écran. |  | non |
| S-1578 | Bouton (dans une fenêtre) | #/progress › baOpen | Profil › Records et mesures | Progrès | Suit son écran. |  | non |
| S-1579 | Bouton (dans une fenêtre) | #/progress › baOpen | 📷 Comparer mes photos | Progrès | Suit son écran. |  | non |
| S-1580 | Bouton (dans une fenêtre) | #/progress › reportOpen | Ce mois-ci | Progrès | Suit son écran. |  | non |
| S-1581 | Bouton (dans une fenêtre) | #/progress › reportOpen | Mois dernier | Progrès | Suit son écran. |  | non |
| S-1582 | Bouton (dans une fenêtre) | #/progress › reportOpen | 🖨️ Imprimer ou enregistrer en PDF | Progrès | Suit son écran. |  | non |
| S-1583 | Bouton (dans une fenêtre) | #/progress › photosOpen | De face | Progrès | Suit son écran. |  | non |
| S-1584 | Bouton (dans une fenêtre) | #/progress › photosOpen | De profil | Progrès | Suit son écran. |  | non |
| S-1585 | Bouton (dans une fenêtre) | #/progress › photosOpen | De dos | Progrès | Suit son écran. |  | non |
| S-1586 | Bouton (dans une fenêtre) | #/progress/records › rmOpen | Voir les 1 source | Progrès > Records, mesures et tests | Suit son écran. |  | non |
| S-1587 | Bouton (dans une fenêtre) | #/progress/records › paceOpen | 🎯 Préparer une course à une date | Progrès > Records, mesures et tests | Suit son écran. |  | non |
| S-1588 | Bouton (dans une fenêtre) | #/progress/records › lapsOpen | Bassin de 25 m | Progrès > Records, mesures et tests | Suit son écran. |  | non |
| S-1589 | Bouton (dans une fenêtre) | #/progress/records › lapsOpen | Bassin de 50 m | Progrès > Records, mesures et tests | Suit son écran. |  | non |
| S-1590 | Bouton (dans une fenêtre) | #/progress/records › lapsOpen | ▶ Départ | Progrès > Records, mesures et tests | Suit son écran. |  | non |
| S-1591 | Bouton (dans une fenêtre) | #/progress/records › lapsOpen | ↶ Annuler | Progrès > Records, mesures et tests | Suit son écran. |  | non |
| S-1592 | Bouton (dans une fenêtre) | #/progress/records › lapsOpen | 💾 Enregistrer la séance | Progrès > Records, mesures et tests | Suit son écran. |  | non |
| S-1593 | Bouton (dans une fenêtre) | #/progress/records › lapsOpen | Recommencer | Progrès > Records, mesures et tests | Suit son écran. |  | non |
| S-1594 | Bouton (dans une fenêtre) | #/home/dash › timerOpen | ⏱ Chaque minute (EMOM) Un exercice au début de chaque minute, sur autant de minu | Accueil | Suit son écran. |  | non |
| S-1595 | Bouton (dans une fenêtre) | #/home/dash › timerOpen | 🔥 Le plus de tours (AMRAP) Un circuit à refaire le plus de fois possible dans l | Accueil | Suit son écran. |  | non |
| S-1596 | Bouton (dans une fenêtre) | #/home/dash › timerOpen | 🏁 Pour le temps Un travail à finir le plus vite possible, avec une limite si tu | Accueil | Suit son écran. |  | non |
| S-1597 | Bouton (dans une fenêtre) | #/home/dash › timerOpen | 🔂 Intervalles et Tabata Effort, pause, séries : suspensions 7 / 3, Tabata, gain | Accueil | Suit son écran. |  | non |
| S-1598 | Bouton (dans une fenêtre) | #/home/dash › timerOpen | ⏳ Compte à rebours Une durée, un bip à la fin › | Accueil | Suit son écran. |  | non |
| S-1599 | Bouton (dans une fenêtre) | #/home/dash › timerOpen | ⏲️ Chronomètre Le temps qui passe, avec des tours › | Accueil | Suit son écran. |  | non |
| S-1600 | Bouton (dans une fenêtre) | #/home/dash › timerOpen | Toutes les 30 s | Accueil | Suit son écran. |  | non |
| S-1601 | Bouton (dans une fenêtre) | #/home/dash › timerOpen | Toutes les 1 min | Accueil | Suit son écran. |  | non |
| S-1602 | Bouton (dans une fenêtre) | #/home/dash › timerOpen | Toutes les 2 min | Accueil | Suit son écran. |  | non |
| S-1603 | Bouton (dans une fenêtre) | #/home/dash › timerOpen | Toutes les 3 min | Accueil | Suit son écran. |  | non |
| S-1604 | Bouton (dans une fenêtre) | #/home/dash › timerOpen | ▶ Démarrer | Accueil | Suit son écran. |  | non |
| S-1605 | Bouton (dans une fenêtre) | #/home/cal › slotsOpen | ＋ Ajouter | Accueil > Planning | Suit son écran. |  | non |
| S-1606 | Bouton (dans une fenêtre) | #/home/cal › pauseOpen | Enregistrer | Accueil > Planning | Suit son écran. |  | non |
| S-1607 | Bouton (dans une fenêtre) | #/home/cal › weekReviewOpen | 🤖 Planifier la semaine | Accueil > Planning | Suit son écran. |  | non |
| S-1608 | Bouton (dans une fenêtre) | #/home/cal › icalOpen | ✨ Créer mon lien | Accueil > Planning | Suit son écran. |  | non |
| S-1609 | Bouton (dans une fenêtre) | #/library/home › newChoose | 📝 Reprendre ma séance en cours · étape 6/6 › | Séances | Suit son écran. |  | non |
| S-1610 | Bouton (dans une fenêtre) | #/library/home › newChoose | ⚡ L’app me prépare une séance (conseillé) Sport, lieu et durée déjà remplis d’ap | Séances | Suit son écran. |  | non |
| S-1611 | Bouton (dans une fenêtre) | #/library/home › newChoose | 💬 Décrire mon envie Écris-la avec tes mots (« 30 min tirage et gainage ») : l’a | Séances | Suit son écran. |  | non |
| S-1612 | Bouton (dans une fenêtre) | #/library/home › newChoose | 📖 Séance prête Des séances expliquées et sourcées, à lancer tout de suite. › | Séances | Suit son écran. |  | non |
| S-1613 | Bouton (dans une fenêtre) | #/library/home › newChoose | ✍️ Je l’écris moi-même (page blanche) Tu écris tout toi-même : exercices, ordre, | Séances | Suit son écran. |  | non |
| S-1614 | Bouton (dans une fenêtre) | #/library/home › newChoose | 📂 Reprendre une de mes séances La relancer, la modifier ou la dupliquer. › | Séances | Suit son écran. |  | non |
| S-1615 | Bouton (dans une fenêtre) | #/library/home › newChoose | 📋 Coller un texte Tu as déjà ta séance écrite quelque part ? Colle-la. › | Séances | Suit son écran. |  | non |
| S-1616 | Bouton (dans une fenêtre) | #/library/home › newChoose | 👥 Séance à plusieurs Rejoindre avec un code, chrono à plusieurs (ex. 7 s / 3 s) | Séances | Suit son écran. |  | non |
| S-1617 | Bouton (dans une fenêtre) | #/library/seances › sfOpen | 📍 Sans lieu | Séances > Mes séances | Suit son écran. |  | non |
| S-1618 | Bouton (dans une fenêtre) | #/library/seances › sfOpen | ▤ Rien | Séances > Mes séances | Suit son écran. |  | non |
| S-1619 | Bouton (dans une fenêtre) | #/library/seances › sfOpen | 📍 Lieu | Séances > Mes séances | Suit son écran. |  | non |
| S-1620 | Bouton (dans une fenêtre) | #/library/seances › sfOpen | 🏷 Sport | Séances > Mes séances | Suit son écran. |  | non |
| S-1621 | Bouton (dans une fenêtre) | #/library/seances › sfOpen | 🗂 Catégorie | Séances > Mes séances | Suit son écran. |  | non |
| S-1622 | Bouton (dans une fenêtre) | #/library/seances › sfOpen | 🕒 Modifiées récemment ✓ | Séances > Mes séances | Suit son écran. |  | non |
| S-1623 | Bouton (dans une fenêtre) | #/library/seances › sfOpen | 💚 Selon ma forme du jour Les séances les plus adaptées à ton énergie d’aujourd’ | Séances > Mes séances | Suit son écran. |  | non |
| S-1624 | Bouton (dans une fenêtre) | #/library/seances › sfOpen | 🗓 Pas faites depuis longtemps | Séances > Mes séances | Suit son écran. |  | non |
| S-1625 | Bouton (dans une fenêtre) | #/library/seances › sfOpen | 🔁 Les plus faites | Séances > Mes séances | Suit son écran. |  | non |
| S-1626 | Bouton (dans une fenêtre) | #/library/seances › sfOpen | ⏱ Les plus courtes | Séances > Mes séances | Suit son écran. |  | non |
| S-1627 | Bouton (dans une fenêtre) | #/library/seances › sfOpen | ⌛ Les plus longues | Séances > Mes séances | Suit son écran. |  | non |
| S-1628 | Bouton (dans une fenêtre) | #/library/seances › sfOpen | 🌿 Les plus douces | Séances > Mes séances | Suit son écran. |  | non |
| S-1629 | Bouton (dans une fenêtre) | #/library/seances › sfOpen | 🔥 Les plus intenses | Séances > Mes séances | Suit son écran. |  | non |
| S-1630 | Bouton (dans une fenêtre) | #/library/seances › sfOpen | 🔤 Par nom (A → Z) | Séances > Mes séances | Suit son écran. |  | non |
| S-1631 | Bouton (dans une fenêtre) | #/library/seances › sfOpen | 🏷 Par sport | Séances > Mes séances | Suit son écran. |  | non |
| S-1632 | Bouton (dans une fenêtre) | #/library/seances › sfOpen | Effacer | Séances > Mes séances | Suit son écran. |  | non |
| S-1633 | Bouton (dans une fenêtre) | #/library/seances › sfOpen | Voir 1 séance(s) | Séances > Mes séances | Suit son écran. |  | non |
| S-1634 | Bouton (dans une fenêtre) | #/library/seances › adaptOpen | Pareil | Séances > Mes séances | Suit son écran. |  | non |
| S-1635 | Bouton (dans une fenêtre) | #/library/seances › adaptOpen | 10 min | Séances > Mes séances | Suit son écran. |  | non |
| S-1636 | Bouton (dans une fenêtre) | #/library/seances › adaptOpen | 15 min | Séances > Mes séances | Suit son écran. |  | non |
| S-1637 | Bouton (dans une fenêtre) | #/library/seances › adaptOpen | 20 min | Séances > Mes séances | Suit son écran. |  | non |
| S-1638 | Bouton (dans une fenêtre) | #/library/seances › adaptOpen | 30 min | Séances > Mes séances | Suit son écran. |  | non |
| S-1639 | Bouton (dans une fenêtre) | #/library/seances › adaptOpen | 45 min | Séances > Mes séances | Suit son écran. |  | non |
| S-1640 | Bouton (dans une fenêtre) | #/library/seances › adaptOpen | 60 min | Séances > Mes séances | Suit son écran. |  | non |
| S-1641 | Bouton (dans une fenêtre) | #/library/seances › adaptOpen | 90 min | Séances > Mes séances | Suit son écran. |  | non |
| S-1642 | Bouton (dans une fenêtre) | #/library/seances › adaptOpen | ✋ Doigts | Séances > Mes séances | Suit son écran. |  | non |
| S-1643 | Bouton (dans une fenêtre) | #/library/seances › adaptOpen | 🦾 Épaules | Séances > Mes séances | Suit son écran. |  | non |
| S-1644 | Bouton (dans une fenêtre) | #/library/seances › adaptOpen | 💪 Coudes | Séances > Mes séances | Suit son écran. |  | non |
| S-1645 | Bouton (dans une fenêtre) | #/library/seances › adaptOpen | 🤚 Poignets | Séances > Mes séances | Suit son écran. |  | non |
| S-1646 | Bouton (dans une fenêtre) | #/library/seances › adaptOpen | 🔙 Dos, lombaires | Séances > Mes séances | Suit son écran. |  | non |
| S-1647 | Bouton (dans une fenêtre) | #/library/seances › adaptOpen | 🦵 Genoux | Séances > Mes séances | Suit son écran. |  | non |
| S-1648 | Bouton (dans une fenêtre) | #/library/seances › adaptOpen | 🦶 Chevilles | Séances > Mes séances | Suit son écran. |  | non |
| S-1649 | Bouton (dans une fenêtre) | #/library/seances › adaptOpen | Comme prévu | Séances > Mes séances | Suit son écran. |  | non |
| S-1650 | Bouton (dans une fenêtre) | #/library/seances › adaptOpen | Plus court | Séances > Mes séances | Suit son écran. |  | non |
| S-1651 | Bouton (dans une fenêtre) | #/library/seances › adaptOpen | Juste avec un élastique | Séances > Mes séances | Suit son écran. |  | non |
| S-1652 | Bouton (dans une fenêtre) | #/library/seances › adaptOpen | Aucun (je suis déjà chaud) | Séances > Mes séances | Suit son écran. |  | non |
| S-1653 | Bouton (dans une fenêtre) | #/library/seances › adaptOpen | Aucun | Séances > Mes séances | Suit son écran. |  | non |
| S-1654 | Bouton (dans une fenêtre) | #/library/seances › adaptOpen | 🌿 Plus facile | Séances > Mes séances | Suit son écran. |  | non |
| S-1655 | Bouton (dans une fenêtre) | #/library/seances › adaptOpen | Pareil | Séances > Mes séances | Suit son écran. |  | non |
| S-1656 | Bouton (dans une fenêtre) | #/library/seances › adaptOpen | 🔥 Plus intense | Séances > Mes séances | Suit son écran. |  | non |
| S-1657 | Bouton (dans une fenêtre) | #/library/seances › adaptOpen | Voir la version adaptée | Séances > Mes séances | Suit son écran. |  | non |
| S-1658 | Bouton (dans une fenêtre) | #/profile/activities › sportPick | Je le fais Proposé dans tes séances, ta semaine et tes suggestions | Profil > Mes sports | Suit son écran. |  | non |
| S-1659 | Bouton (dans une fenêtre) | #/profile/activities › sportPick | ✓ Pas pour l’instant Rangé : tu peux toujours le choisir | Profil > Mes sports | Suit son écran. |  | non |
| S-1660 | Bouton (dans une fenêtre) | #/profile/activities › sportPick | Jamais Plus jamais proposé (créateur, planning, suggestions) | Profil > Mes sports | Suit son écran. |  | non |
| S-1661 | Bouton (dans une fenêtre) | #/profile/climbing › styleOpen | 🪨 Bloc | Progrès > Carnet d’escalade | Suit son écran. |  | non |
| S-1662 | Bouton (dans une fenêtre) | #/profile/climbing › styleOpen | 🧗 Voie | Progrès > Carnet d’escalade | Suit son écran. |  | non |
| S-1663 | Bouton (dans une fenêtre) | #/profile/climbing › wishOpen | ＋ Ajouter une envie | Progrès > Carnet d’escalade | Suit son écran. |  | non |
| S-1664 | Bouton (dans une fenêtre) | #/profile/climbing › compOpen | 4 blocs | Progrès > Carnet d’escalade | Suit son écran. |  | non |
| S-1665 | Bouton (dans une fenêtre) | #/profile/climbing › compOpen | 5 blocs | Progrès > Carnet d’escalade | Suit son écran. |  | non |
| S-1666 | Bouton (dans une fenêtre) | #/profile/climbing › compOpen | 6 blocs | Progrès > Carnet d’escalade | Suit son écran. |  | non |
| S-1667 | Bouton (dans une fenêtre) | #/profile/climbing › compOpen | 8 blocs | Progrès > Carnet d’escalade | Suit son écran. |  | non |
| S-1668 | Bouton (dans une fenêtre) | #/profile/climbing › compOpen | Moins | Progrès > Carnet d’escalade | Suit son écran. |  | non |
| S-1669 | Bouton (dans une fenêtre) | #/profile/climbing › compOpen | Plus | Progrès > Carnet d’escalade | Suit son écran. |  | non |
| S-1670 | Bouton (dans une fenêtre) | #/profile/climbing › compOpen | ⏱ Chrono 4 / 4 min | Progrès > Carnet d’escalade | Suit son écran. |  | non |
| S-1671 | Bouton (dans une fenêtre) | #/profile/climbing › compOpen | 💾 Garder dans le carnet | Progrès > Carnet d’escalade | Suit son écran. |  | non |
| S-1672 | Bouton (dans une fenêtre) | #/profile/climbing › compOpen | Tout effacer | Progrès > Carnet d’escalade | Suit son écran. |  | non |
| S-1673 | Bouton (dans une fenêtre) | #/profile/climbing › wxOpen | Profil › Mes lieux | Progrès > Carnet d’escalade | Suit son écran. |  | non |
| S-1674 | Bouton (dans une fenêtre) | #/settings/news › ideasOpen | 💡 Proposer une idée | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1675 | Bouton (dans une fenêtre) | #/settings/notifs › notifOpen | Réglages | Paramètres > Notifications | Suit son écran. |  | non |
| S-1676 | Bouton (dans une fenêtre) | #/settings/notifs › notifOpen | Voir la visite | Paramètres > Notifications | Suit son écran. |  | non |
| S-1677 | Bouton (dans une fenêtre) | #/settings/notifs › notifOpen | Ce qui a changé (1) | Paramètres > Notifications | Suit son écran. |  | non |
| S-1678 | Bouton (dans une fenêtre) | #/settings/notifs › notifOpen | Marquer comme vue | Paramètres > Notifications | Suit son écran. |  | non |
| S-1679 | Bouton (dans une fenêtre) | #/settings/notifs › notifOpen | DÉJÀ VUES (49) | Paramètres > Notifications | Suit son écran. |  | non |
| S-1680 | Bouton (dans une fenêtre) | #/settings/notifs › notifOpen | Revoir (4) | Paramètres > Notifications | Suit son écran. |  | non |
| S-1681 | Bouton (dans une fenêtre) | #/settings/notifs › notifOpen | Marquer comme non vue | Paramètres > Notifications | Suit son écran. |  | non |
| S-1682 | Bouton (dans une fenêtre) | #/settings/notifs › notifOpen | Revoir (1) | Paramètres > Notifications | Suit son écran. |  | non |
| S-1683 | Bouton (dans une fenêtre) | #/settings/notifs › notifOpen | Revoir (2) | Paramètres > Notifications | Suit son écran. |  | non |
| S-1684 | Bouton (dans une fenêtre) | #/settings/notifs › notifOpen | Revoir (3) | Paramètres > Notifications | Suit son écran. |  | non |
| S-1685 | Bouton (dans une fenêtre) | #/settings/notifs › notifOpen | Revoir (5) | Paramètres > Notifications | Suit son écran. |  | non |
| S-1686 | Bouton (dans une fenêtre) | #/settings/notifs › notifOpen | Revoir (6) | Paramètres > Notifications | Suit son écran. |  | non |
| S-1687 | Bouton (dans une fenêtre) | #/settings/notifs › notifOpen | Revoir (7) | Paramètres > Notifications | Suit son écran. |  | non |
| S-1688 | Bouton (dans une fenêtre) | #/settings/members › adminIdeasOpen | Publier au vote | Paramètres > Administration > Signalements et demandes | Suit son écran. |  | non |
| S-1689 | Champ ou réglage | #/home/setup | ＋ Un autre sport | Accueil > Compléter mon profil sportif (rappel) ; même fonction que Profil > Mes sports | Suit son écran. |  | non |
| S-1690 | Champ ou réglage | #/library/climbplan | min | Séances > Créer > Je règle chaque étape | Suit son écran. |  | non |
| S-1691 | Champ ou réglage | #/library/climbplan | Lieu Aucun lieu décrit 🧍 Sans matériel ＋ Ajouter un lieu… | Séances > Créer > Je règle chaque étape | Suit son écran. |  | non |
| S-1692 | Champ ou réglage | #/library/climbplan | 🎯 Mes objectifs Tu les choisis et les classes. Sinon : ceux de ton pr | Séances > Créer > Je règle chaque étape | Suit son écran. |  | non |
| S-1693 | Champ ou réglage | #/library/climbplan | 🧱 Les phases Lesquelles, dans quel ordre, à quel endroit. Sinon : l’a | Séances > Créer > Je règle chaque étape | Suit son écran. |  | non |
| S-1694 | Champ ou réglage | #/library/climbplan | ⏱ La durée des phases Sinon : réparties selon tes objectifs et ton tem | Séances > Créer > Je règle chaque étape | Suit son écran. |  | non |
| S-1695 | Champ ou réglage | #/library/climbplan | 💪 Les exercices Tu choisis parmi des propositions expliquées. Sinon : | Séances > Créer > Je règle chaque étape | Suit son écran. |  | non |
| S-1696 | Champ ou réglage | #/library/climbplan | ✨ Les améliorations L’app relit la séance et propose des changements,  | Séances > Créer > Je règle chaque étape | Suit son écran. |  | non |
| S-1697 | Champ ou réglage | #/library/common | Activité | Séances > Communauté > Bibliothèque commune | Suit son écran. |  | non |
| S-1698 | Champ ou réglage | #/library/exercises | Rechercher un exercice | Séances > Exercices | Suit son écran. |  | non |
| S-1699 | Champ ou réglage | #/library/exercises | Activité | Séances > Exercices | Suit son écran. |  | non |
| S-1700 | Champ ou réglage | #/library/generate | Lieu Aucun décrit | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-1701 | Champ ou réglage | #/library/import | Texte de la séance | Séances > Créer > Coller un texte | Suit son écran. |  | non |
| S-1702 | Champ ou réglage | #/library/seance/<id> | Emoji | Séances > Mes séances > fiche d’une séance | Suit son écran. |  | non |
| S-1703 | Champ ou réglage | #/library/seance/<id> | Nom de la séance | Séances > Mes séances > fiche d’une séance | Suit son écran. |  | non |
| S-1704 | Champ ou réglage | #/library/seance/<id> | Notes (facultatif) | Séances > Mes séances > fiche d’une séance | Suit son écran. |  | non |
| S-1705 | Champ ou réglage | #/library/seance/<id> | Lieu — ＋ Ajouter un lieu… | Séances > Mes séances > fiche d’une séance | Suit son écran. |  | non |
| S-1706 | Champ ou réglage | #/library/seances | Chercher dans mes séances | Séances > Mes séances | Suit son écran. |  | non |
| S-1707 | Champ ou réglage | #/library/search | Rechercher | Séances > Exercices > Rechercher | Suit son écran. |  | non |
| S-1708 | Champ ou réglage | #/library/search | Recherche intelligente (capacités, figures, muscles, matériel, styles) | Séances > Exercices > Rechercher | Suit son écran. |  | non |
| S-1709 | Champ ou réglage | #/library/stretch | 1. Pour quelle séance ? Aucune : je choisis les zones | Séances > Séances prêtes > Étirements | Suit son écran. |  | non |
| S-1710 | Champ ou réglage | #/library/stretch | 3. Où vas-tu t’étirer ? Ailleurs (sans matériel) | Séances > Séances prêtes > Étirements | Suit son écran. |  | non |
| S-1711 | Champ ou réglage | #/library/stretch | Je peux m’allonger au sol | Séances > Séances prêtes > Étirements | Suit son écran. |  | non |
| S-1712 | Champ ou réglage | #/profile/activities | Afficher aussi la natation et les sports libres (masqués dans cette ve | Profil > Mes sports | Suit son écran. |  | non |
| S-1713 | Champ ou réglage | #/profile/body | Âge ans | Profil > Mon corps et mes préférences | Suit son écran. |  | non |
| S-1714 | Champ ou réglage | #/profile/body | Taille cm | Profil > Mon corps et mes préférences | Suit son écran. |  | non |
| S-1715 | Champ ou réglage | #/profile/body | Poids kg | Profil > Mon corps et mes préférences | Suit son écran. |  | non |
| S-1716 | Champ ou réglage | #/profile/body | Ajouter une zone musclée | Profil > Mon corps et mes préférences | Suit son écran. |  | non |
| S-1717 | Champ ou réglage | #/profile/body | Écrire ce que j’aimerais changer | Profil > Mon corps et mes préférences | Suit son écran. |  | non |
| S-1718 | Champ ou réglage | #/profile/body | ✋ Doigts | Profil > Mon corps et mes préférences | Suit son écran. |  | non |
| S-1719 | Champ ou réglage | #/profile/body | 🦾 Épaules | Profil > Mon corps et mes préférences | Suit son écran. |  | non |
| S-1720 | Champ ou réglage | #/profile/body | 💪 Coudes | Profil > Mon corps et mes préférences | Suit son écran. |  | non |
| S-1721 | Champ ou réglage | #/profile/body | 🤚 Poignets | Profil > Mon corps et mes préférences | Suit son écran. |  | non |
| S-1722 | Champ ou réglage | #/profile/body | 🔙 Dos, lombaires | Profil > Mon corps et mes préférences | Suit son écran. |  | non |
| S-1723 | Champ ou réglage | #/profile/body | 🦵 Genoux | Profil > Mon corps et mes préférences | Suit son écran. |  | non |
| S-1724 | Champ ou réglage | #/profile/body | 🦶 Chevilles | Profil > Mon corps et mes préférences | Suit son écran. |  | non |
| S-1725 | Champ ou réglage | #/profile/body | Ajouter une zone à ménager | Profil > Mon corps et mes préférences | Suit son écran. |  | non |
| S-1726 | Champ ou réglage | #/profile/body | Années de pratique de l’escalade (facultatif) | Profil > Mon corps et mes préférences | Suit son écran. |  | non |
| S-1727 | Champ ou réglage | #/profile/mine | Ajouter une zone à ménager | Profil > Mes listes personnelles | Suit son écran. |  | non |
| S-1728 | Champ ou réglage | #/profile/mine | Ajouter du matériel | Profil > Mes listes personnelles | Suit son écran. |  | non |
| S-1729 | Champ ou réglage | #/profile/mine | Écrire mon envie de séance | Profil > Mes listes personnelles | Suit son écran. |  | non |
| S-1730 | Champ ou réglage | #/profile/mine | Ajouter une durée, en minutes | Profil > Mes listes personnelles | Suit son écran. |  | non |
| S-1731 | Champ ou réglage | #/profile/mine | Écrire ce que j’aimerais changer | Profil > Mes listes personnelles | Suit son écran. |  | non |
| S-1732 | Champ ou réglage | #/profile/mine | Ajouter une zone musclée | Profil > Mes listes personnelles | Suit son écran. |  | non |
| S-1733 | Champ ou réglage | #/profile/mine | Ajouter une raison de chute | Profil > Mes listes personnelles | Suit son écran. |  | non |
| S-1734 | Champ ou réglage | #/profile/public | Visibilité Privé (personne) Abonnés acceptés Public | Profil > Partage | Suit son écran. |  | non |
| S-1735 | Champ ou réglage | #/profile/public | Présentation | Profil > Partage | Suit son écran. |  | non |
| S-1736 | Champ ou réglage | #/profile/public | Statistiques (séances, régularité) | Profil > Partage | Suit son écran. |  | non |
| S-1737 | Champ ou réglage | #/profile/public | Records des séances | Profil > Partage | Suit son écran. |  | non |
| S-1738 | Champ ou réglage | #/profile/public | Dernières séances réalisées | Profil > Partage | Suit son écran. |  | non |
| S-1739 | Champ ou réglage | #/profile/public | Chercher un pseudo | Profil > Partage | Suit son écran. |  | non |
| S-1740 | Champ ou réglage | #/progress/history | Ajouter une note au journal | Progrès > Journal | Suit son écran. |  | non |
| S-1741 | Champ ou réglage | #/progress/journal | Ajouter une note au journal | Progrès > Journal | Suit son écran. |  | non |
| S-1742 | Champ ou réglage | #/progress/timeline | Ajouter une note au journal | Progrès > Journal | Suit son écran. |  | non |
| S-1743 | Champ ou réglage | #/settings | 🔍 | Paramètres | Suit son écran. |  | non |
| S-1744 | Champ ou réglage | #/settings/aAI | Modèle Gemini 3.8 Flash · recommandé · à relier Gemini Flash · toujour | Paramètres > Administration > IA du site | Suit son écran. |  | non |
| S-1745 | Champ ou réglage | #/settings/aAI | Réserve quotidienne du site (neurones) | Paramètres > Administration > IA du site | Suit son écran. |  | non |
| S-1746 | Champ ou réglage | #/settings/aAI | Ton Direct Pédagogique | Paramètres > Administration > IA du site | Suit son écran. |  | non |
| S-1747 | Champ ou réglage | #/settings/aAI | Longueur Courte Standard Détaillée | Paramètres > Administration > IA du site | Suit son écran. |  | non |
| S-1748 | Champ ou réglage | #/settings/aAI | Réflexion de Gemini Rapide Approfondie | Paramètres > Administration > IA du site | Suit son écran. |  | non |
| S-1749 | Champ ou réglage | #/settings/aAI | Créativité Discrète Faible Modérée | Paramètres > Administration > IA du site | Suit son écran. |  | non |
| S-1750 | Champ ou réglage | #/settings/aAI | Ta demande | Paramètres > Administration > IA du site | Suit son écran. |  | non |
| S-1751 | Champ ou réglage | #/settings/aAI | Décris-le | Paramètres > Administration > IA du site | Suit son écran. |  | non |
| S-1752 | Champ ou réglage | #/settings/admin | Mot de passe administrateur | Paramètres > Administration | Suit son écran. |  | non |
| S-1753 | Champ ou réglage | #/settings/admin | Rechercher dans l’administration | Paramètres > Administration | Suit son écran. |  | non |
| S-1754 | Champ ou réglage | #/settings/aEdit | Rechercher une modification | Paramètres > Administration > Modifier le site | Suit son écran. |  | non |
| S-1755 | Champ ou réglage | #/settings/aEdit | 💪 Exercices (0) | Paramètres > Administration > Modifier le site | Suit son écran. |  | non |
| S-1756 | Champ ou réglage | #/settings/aEdit | 🗂 Séances prêtes (0) | Paramètres > Administration > Modifier le site | Suit son écran. |  | non |
| S-1757 | Champ ou réglage | #/settings/aEdit | 🧭 Intentions et formats (0) | Paramètres > Administration > Modifier le site | Suit son écran. |  | non |
| S-1758 | Champ ou réglage | #/settings/aEdit | ✏️ Textes, aide et annonces (0) | Paramètres > Administration > Modifier le site | Suit son écran. |  | non |
| S-1759 | Champ ou réglage | #/settings/aEdit | 🎨 Apparence (0) | Paramètres > Administration > Modifier le site | Suit son écran. |  | non |
| S-1760 | Champ ou réglage | #/settings/aEdit | 🚫 Fonctions coupées (0) | Paramètres > Administration > Modifier le site | Suit son écran. |  | non |
| S-1761 | Champ ou réglage | #/settings/aInbox | Rechercher un signalement | Paramètres > Administration > Signalements et demandes | Suit son écran. |  | non |
| S-1762 | Champ ou réglage | #/settings/aPeople | Chercher un compte | Paramètres > Administration > Personnes et accès | Suit son écran. |  | non |
| S-1763 | Champ ou réglage | #/settings/aPeople | Message montré aux membres | Paramètres > Administration > Personnes et accès | Suit son écran. |  | non |
| S-1764 | Champ ou réglage | #/settings/aPeople | Niveau d’aide Complet Léger Aucun | Paramètres > Administration > Personnes et accès | Suit son écran. |  | non |
| S-1765 | Champ ou réglage | #/settings/aPeople | Unités kg et km lb et miles | Paramètres > Administration > Personnes et accès | Suit son écran. |  | non |
| S-1766 | Champ ou réglage | #/settings/aPeople | Course Allure Vitesse | Paramètres > Administration > Personnes et accès | Suit son écran. |  | non |
| S-1767 | Champ ou réglage | #/settings/aPeople | Durée proposée d’une séance (min) | Paramètres > Administration > Personnes et accès | Suit son écran. |  | non |
| S-1768 | Champ ou réglage | #/settings/aPeople | Décor de saison sur l’accueil | Paramètres > Administration > Personnes et accès | Suit son écran. |  | non |
| S-1769 | Champ ou réglage | #/settings/aPeople | Écran toujours allumé pendant la séance | Paramètres > Administration > Personnes et accès | Suit son écran. |  | non |
| S-1770 | Champ ou réglage | #/settings/assistant | Modèle Gemini 3.8 Flash · recommandé · à relier Gemini Flash · toujour | Paramètres > Administration > IA du site | Suit son écran. |  | non |
| S-1771 | Champ ou réglage | #/settings/assistant | Réserve quotidienne du site (neurones) | Paramètres > Administration > IA du site | Suit son écran. |  | non |
| S-1772 | Champ ou réglage | #/settings/assistant | Ton Direct Pédagogique | Paramètres > Administration > IA du site | Suit son écran. |  | non |
| S-1773 | Champ ou réglage | #/settings/assistant | Longueur Courte Standard Détaillée | Paramètres > Administration > IA du site | Suit son écran. |  | non |
| S-1774 | Champ ou réglage | #/settings/assistant | Réflexion de Gemini Rapide Approfondie | Paramètres > Administration > IA du site | Suit son écran. |  | non |
| S-1775 | Champ ou réglage | #/settings/assistant | Créativité Discrète Faible Modérée | Paramètres > Administration > IA du site | Suit son écran. |  | non |
| S-1776 | Champ ou réglage | #/settings/assistant | Ta demande | Paramètres > Administration > IA du site | Suit son écran. |  | non |
| S-1777 | Champ ou réglage | #/settings/assistant | Décris-le | Paramètres > Administration > IA du site | Suit son écran. |  | non |
| S-1778 | Champ ou réglage | #/settings/aTech | Titre | Paramètres > Administration > Données et sauvegardes | Suit son écran. |  | non |
| S-1779 | Champ ou réglage | #/settings/aTech | Message | Paramètres > Administration > Données et sauvegardes | Suit son écran. |  | non |
| S-1780 | Champ ou réglage | #/settings/aTech | Afficher aussi un bandeau en haut du site pendant 7 jours | Paramètres > Administration > Données et sauvegardes | Suit son écran. |  | non |
| S-1781 | Champ ou réglage | #/settings/audit | Titre | Paramètres > Administration > Données et sauvegardes | Suit son écran. |  | non |
| S-1782 | Champ ou réglage | #/settings/audit | Message | Paramètres > Administration > Données et sauvegardes | Suit son écran. |  | non |
| S-1783 | Champ ou réglage | #/settings/audit | Afficher aussi un bandeau en haut du site pendant 7 jours | Paramètres > Administration > Données et sauvegardes | Suit son écran. |  | non |
| S-1784 | Champ ou réglage | #/settings/bug | Titre court (facultatif) | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1785 | Champ ou réglage | #/settings/bug | Description détaillée | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1786 | Champ ou réglage | #/settings/bug | Joindre les informations techniques de l’appareil (navigateur, version | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1787 | Champ ou réglage | #/settings/bug | Joindre l’état de la page (pages visitées juste avant, taille d’écran, | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-1788 | Champ ou réglage | #/settings/bugs | Rechercher un signalement | Paramètres > Administration > Signalements et demandes | Suit son écran. |  | non |
| S-1789 | Champ ou réglage | #/settings/changes | Rechercher une modification | Paramètres > Administration > Modifier le site | Suit son écran. |  | non |
| S-1790 | Champ ou réglage | #/settings/changes | 💪 Exercices (0) | Paramètres > Administration > Modifier le site | Suit son écran. |  | non |
| S-1791 | Champ ou réglage | #/settings/changes | 🗂 Séances prêtes (0) | Paramètres > Administration > Modifier le site | Suit son écran. |  | non |
| S-1792 | Champ ou réglage | #/settings/changes | 🧭 Intentions et formats (0) | Paramètres > Administration > Modifier le site | Suit son écran. |  | non |
| S-1793 | Champ ou réglage | #/settings/changes | ✏️ Textes, aide et annonces (0) | Paramètres > Administration > Modifier le site | Suit son écran. |  | non |
| S-1794 | Champ ou réglage | #/settings/changes | 🎨 Apparence (0) | Paramètres > Administration > Modifier le site | Suit son écran. |  | non |
| S-1795 | Champ ou réglage | #/settings/changes | 🚫 Fonctions coupées (0) | Paramètres > Administration > Modifier le site | Suit son écran. |  | non |
| S-1796 | Champ ou réglage | #/settings/code | Titre | Paramètres > Administration > Données et sauvegardes | Suit son écran. |  | non |
| S-1797 | Champ ou réglage | #/settings/code | Message | Paramètres > Administration > Données et sauvegardes | Suit son écran. |  | non |
| S-1798 | Champ ou réglage | #/settings/code | Afficher aussi un bandeau en haut du site pendant 7 jours | Paramètres > Administration > Données et sauvegardes | Suit son écran. |  | non |
| S-1799 | Champ ou réglage | #/settings/data | 🗓️ Me rappeler chaque semaine de faire une sauvegarde (une carte sur  | Paramètres > Données | Suit son écran. |  | non |
| S-1800 | Champ ou réglage | #/settings/display | 🍂 Décor de saison sur l’accueil (neige, fleurs, feuilles…) | Paramètres > Affichage | Suit son écran. |  | non |
| S-1801 | Champ ou réglage | #/settings/display | Niveau d’aide Complet Léger Aucun | Paramètres > Affichage | Suit son écran. |  | non |
| S-1802 | Champ ou réglage | #/settings/display | Unités Kilos et kilomètres (kg, km) Livres et miles (lb, mi) | Paramètres > Affichage | Suit son écran. |  | non |
| S-1803 | Champ ou réglage | #/settings/display | Course : allure ou vitesse Allure (min/km ou min/mi) Vitesse (km/h ou  | Paramètres > Affichage | Suit son écran. |  | non |
| S-1804 | Champ ou réglage | #/settings/display | Langue Français English (bêta : traduction partielle) | Paramètres > Affichage | Suit son écran. |  | non |
| S-1805 | Champ ou réglage | #/settings/display | Afficher aussi le bouton ✏️ « Organiser » en haut des pages | Paramètres > Affichage | Suit son écran. |  | non |
| S-1806 | Champ ou réglage | #/settings/health | Titre | Paramètres > Administration > Données et sauvegardes | Suit son écran. |  | non |
| S-1807 | Champ ou réglage | #/settings/health | Message | Paramètres > Administration > Données et sauvegardes | Suit son écran. |  | non |
| S-1808 | Champ ou réglage | #/settings/health | Afficher aussi un bandeau en haut du site pendant 7 jours | Paramètres > Administration > Données et sauvegardes | Suit son écran. |  | non |
| S-1809 | Champ ou réglage | #/settings/lab | Modèle Gemini 3.8 Flash · recommandé · à relier Gemini Flash · toujour | Paramètres > Administration > IA du site | Suit son écran. |  | non |
| S-1810 | Champ ou réglage | #/settings/lab | Réserve quotidienne du site (neurones) | Paramètres > Administration > IA du site | Suit son écran. |  | non |
| S-1811 | Champ ou réglage | #/settings/lab | Ton Direct Pédagogique | Paramètres > Administration > IA du site | Suit son écran. |  | non |
| S-1812 | Champ ou réglage | #/settings/lab | Longueur Courte Standard Détaillée | Paramètres > Administration > IA du site | Suit son écran. |  | non |
| S-1813 | Champ ou réglage | #/settings/lab | Réflexion de Gemini Rapide Approfondie | Paramètres > Administration > IA du site | Suit son écran. |  | non |
| S-1814 | Champ ou réglage | #/settings/lab | Créativité Discrète Faible Modérée | Paramètres > Administration > IA du site | Suit son écran. |  | non |
| S-1815 | Champ ou réglage | #/settings/lab | Ta demande | Paramètres > Administration > IA du site | Suit son écran. |  | non |
| S-1816 | Champ ou réglage | #/settings/lab | Décris-le | Paramètres > Administration > IA du site | Suit son écran. |  | non |
| S-1817 | Champ ou réglage | #/settings/look | Rechercher une modification | Paramètres > Administration > Modifier le site | Suit son écran. |  | non |
| S-1818 | Champ ou réglage | #/settings/look | 💪 Exercices (0) | Paramètres > Administration > Modifier le site | Suit son écran. |  | non |
| S-1819 | Champ ou réglage | #/settings/look | 🗂 Séances prêtes (0) | Paramètres > Administration > Modifier le site | Suit son écran. |  | non |
| S-1820 | Champ ou réglage | #/settings/look | 🧭 Intentions et formats (0) | Paramètres > Administration > Modifier le site | Suit son écran. |  | non |
| S-1821 | Champ ou réglage | #/settings/look | ✏️ Textes, aide et annonces (0) | Paramètres > Administration > Modifier le site | Suit son écran. |  | non |
| S-1822 | Champ ou réglage | #/settings/look | 🎨 Apparence (0) | Paramètres > Administration > Modifier le site | Suit son écran. |  | non |
| S-1823 | Champ ou réglage | #/settings/look | 🚫 Fonctions coupées (0) | Paramètres > Administration > Modifier le site | Suit son écran. |  | non |
| S-1824 | Champ ou réglage | #/settings/main | 🔍 | Paramètres | Suit son écran. |  | non |
| S-1825 | Champ ou réglage | #/settings/maint | Titre | Paramètres > Administration > Données et sauvegardes | Suit son écran. |  | non |
| S-1826 | Champ ou réglage | #/settings/maint | Message | Paramètres > Administration > Données et sauvegardes | Suit son écran. |  | non |
| S-1827 | Champ ou réglage | #/settings/maint | Afficher aussi un bandeau en haut du site pendant 7 jours | Paramètres > Administration > Données et sauvegardes | Suit son écran. |  | non |
| S-1828 | Champ ou réglage | #/settings/maintMode | Chercher un compte | Paramètres > Administration > Personnes et accès | Suit son écran. |  | non |
| S-1829 | Champ ou réglage | #/settings/maintMode | Message montré aux membres | Paramètres > Administration > Personnes et accès | Suit son écran. |  | non |
| S-1830 | Champ ou réglage | #/settings/maintMode | Niveau d’aide Complet Léger Aucun | Paramètres > Administration > Personnes et accès | Suit son écran. |  | non |
| S-1831 | Champ ou réglage | #/settings/maintMode | Unités kg et km lb et miles | Paramètres > Administration > Personnes et accès | Suit son écran. |  | non |
| S-1832 | Champ ou réglage | #/settings/maintMode | Course Allure Vitesse | Paramètres > Administration > Personnes et accès | Suit son écran. |  | non |
| S-1833 | Champ ou réglage | #/settings/maintMode | Durée proposée d’une séance (min) | Paramètres > Administration > Personnes et accès | Suit son écran. |  | non |
| S-1834 | Champ ou réglage | #/settings/maintMode | Décor de saison sur l’accueil | Paramètres > Administration > Personnes et accès | Suit son écran. |  | non |
| S-1835 | Champ ou réglage | #/settings/maintMode | Écran toujours allumé pendant la séance | Paramètres > Administration > Personnes et accès | Suit son écran. |  | non |
| S-1836 | Champ ou réglage | #/settings/members | Rechercher un signalement | Paramètres > Administration > Signalements et demandes | Suit son écran. |  | non |
| S-1837 | Champ ou réglage | #/settings/notifs | Son des notifications dans l’app | Paramètres > Notifications | Suit son écran. |  | non |
| S-1838 | Champ ou réglage | #/settings/push | Titre | Paramètres > Administration > Données et sauvegardes | Suit son écran. |  | non |
| S-1839 | Champ ou réglage | #/settings/push | Message | Paramètres > Administration > Données et sauvegardes | Suit son écran. |  | non |
| S-1840 | Champ ou réglage | #/settings/push | Afficher aussi un bandeau en haut du site pendant 7 jours | Paramètres > Administration > Données et sauvegardes | Suit son écran. |  | non |
| S-1841 | Champ ou réglage | #/settings/session | 🗣️ Coach vocal : il annonce les séries, le repos et le décompte | Paramètres > Affichage > Pendant la séance | Suit son écran. |  | non |
| S-1842 | Champ ou réglage | #/settings/session | 🔔 Bips pour les chronos | Paramètres > Affichage > Pendant la séance | Suit son écran. |  | non |
| S-1843 | Champ ou réglage | #/settings/session | 📳 Vibration à la fin du repos | Paramètres > Affichage > Pendant la séance | Suit son écran. |  | non |
| S-1844 | Champ ou réglage | #/settings/session | 💡 Garder l’écran allumé | Paramètres > Affichage > Pendant la séance | Suit son écran. |  | non |
| S-1845 | Champ ou réglage | #/settings/session | 🔥 Ajouter un échauffement de 5 min à mes séances | Paramètres > Affichage > Pendant la séance | Suit son écran. |  | non |
| S-1846 | Champ ou réglage | #/settings/session | 🔠 Grand affichage (touche l’écran pour valider) | Paramètres > Affichage > Pendant la séance | Suit son écran. |  | non |
| S-1847 | Champ ou réglage | #/settings/session | Son des bips Bip Cloche Bois Doux | Paramètres > Affichage > Pendant la séance | Suit son écran. |  | non |
| S-1848 | Champ ou réglage | #/settings/session | Volume | Paramètres > Affichage > Pendant la séance | Suit son écran. |  | non |
| S-1849 | Champ ou réglage | #/settings/session | Repos par défaut secondes | Paramètres > Affichage > Pendant la séance | Suit son écran. |  | non |
| S-1850 | Champ ou réglage | #/settings/session | Durée de séance habituelle min | Paramètres > Affichage > Pendant la séance | Suit son écran. |  | non |
| S-1851 | Champ ou réglage | #/settings/session | Mode mains libres (commandes vocales) | Paramètres > Affichage > Pendant la séance | Suit son écran. |  | non |
| S-1852 | Champ ou réglage | #/settings/session | Proposer d’utiliser mes valeurs réalisées comme nouvelle base | Paramètres > Affichage > Pendant la séance | Suit son écran. |  | non |
| S-1853 | Champ ou réglage | #/settings/studio | Rechercher une modification | Paramètres > Administration > Modifier le site | Suit son écran. |  | non |
| S-1854 | Champ ou réglage | #/settings/studio | 💪 Exercices (0) | Paramètres > Administration > Modifier le site | Suit son écran. |  | non |
| S-1855 | Champ ou réglage | #/settings/studio | 🗂 Séances prêtes (0) | Paramètres > Administration > Modifier le site | Suit son écran. |  | non |
| S-1856 | Champ ou réglage | #/settings/studio | 🧭 Intentions et formats (0) | Paramètres > Administration > Modifier le site | Suit son écran. |  | non |
| S-1857 | Champ ou réglage | #/settings/studio | ✏️ Textes, aide et annonces (0) | Paramètres > Administration > Modifier le site | Suit son écran. |  | non |
| S-1858 | Champ ou réglage | #/settings/studio | 🎨 Apparence (0) | Paramètres > Administration > Modifier le site | Suit son écran. |  | non |
| S-1859 | Champ ou réglage | #/settings/studio | 🚫 Fonctions coupées (0) | Paramètres > Administration > Modifier le site | Suit son écran. |  | non |
| S-1860 | Champ ou réglage | #/settings/users | Chercher un compte | Paramètres > Administration > Personnes et accès | Suit son écran. |  | non |
| S-1861 | Champ ou réglage | #/settings/users | Message montré aux membres | Paramètres > Administration > Personnes et accès | Suit son écran. |  | non |
| S-1862 | Champ ou réglage | #/settings/users | Niveau d’aide Complet Léger Aucun | Paramètres > Administration > Personnes et accès | Suit son écran. |  | non |
| S-1863 | Champ ou réglage | #/settings/users | Unités kg et km lb et miles | Paramètres > Administration > Personnes et accès | Suit son écran. |  | non |
| S-1864 | Champ ou réglage | #/settings/users | Course Allure Vitesse | Paramètres > Administration > Personnes et accès | Suit son écran. |  | non |
| S-1865 | Champ ou réglage | #/settings/users | Durée proposée d’une séance (min) | Paramètres > Administration > Personnes et accès | Suit son écran. |  | non |
| S-1866 | Champ ou réglage | #/settings/users | Décor de saison sur l’accueil | Paramètres > Administration > Personnes et accès | Suit son écran. |  | non |
| S-1867 | Champ ou réglage | #/settings/users | Écran toujours allumé pendant la séance | Paramètres > Administration > Personnes et accès | Suit son écran. |  | non |
| S-1868 | Route API | ? /api/version | /api/version | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1869 | Route API | GET /api/changes | /api/changes | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1870 | Route API | GET /api/move | /api/move | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1871 | Route API | ? /api/health | /api/health | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1872 | Route API | GET /api/maintenance/status | /api/maintenance/status | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1873 | Route API | POST /api/maintenance/notify | /api/maintenance/notify | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1874 | Route API | POST /api/maintenance/unlock | /api/maintenance/unlock | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1875 | Route API | GET /api/global | /api/global | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1876 | Route API | GET /api/sources/passages | /api/sources/passages | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1877 | Route API | POST /api/auth/register | /api/auth/register | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1878 | Route API | POST /api/auth/login | /api/auth/login | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1879 | Route API | POST /api/auth/logout | /api/auth/logout | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1880 | Route API | POST /api/handoff | /api/handoff | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1881 | Route API | POST /api/handoff/peek | /api/handoff/peek | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1882 | Route API | POST /api/handoff/claim | /api/handoff/claim | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1883 | Route API | GET /api/push/key | /api/push/key | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1884 | Route API | GET /api/push/message | /api/push/message | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1885 | Route API | GET /api/public/… | /api/public/… | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1886 | Route API | GET /api/auth/me | /api/auth/me | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1887 | Route API | POST /api/auth/password | /api/auth/password | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1888 | Route API | POST /api/auth/delete | /api/auth/delete | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1889 | Route API | POST /api/integrations/strava | /api/integrations/strava | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1890 | Route API | POST /api/integrations/strava/… | /api/integrations/strava/… | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1891 | Route API | ? /api/app-icons/<id>/(icon192\|icon512\|apple180\|maskable512\|badge96) | /api/app-icons/<id>/(icon192\|icon512\|apple180\|maskable512\|badge96) | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1892 | Route API | ? /api/app-icons/<id>/complete | /api/app-icons/<id>/complete | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1893 | Route API | ? /api/app-icons/uploads/<id> | /api/app-icons/uploads/<id> | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1894 | Route API | ? /api/app-icons/<id> | /api/app-icons/<id> | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1895 | Route API | GET /api/sync | /api/sync | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1896 | Route API | POST /api/sync | /api/sync | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1897 | Route API | GET /api/settings | /api/settings | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1898 | Route API | POST /api/settings | /api/settings | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1899 | Route API | GET /api/items | /api/items | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1900 | Route API | POST /api/items | /api/items | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1901 | Route API | GET /api/calendar | /api/calendar | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1902 | Route API | POST /api/calendar | /api/calendar | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1903 | Route API | DELETE /api/calendar/<id> | /api/calendar/<id> | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1904 | Route API | GET /api/weather | /api/weather | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1905 | Route API | GET /api/ical | /api/ical | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1906 | Route API | POST /api/ical | /api/ical | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1907 | Route API | DELETE /api/ical | /api/ical | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1908 | Route API | GET /api/history | /api/history | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1909 | Route API | POST /api/history | /api/history | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1910 | Route API | DELETE /api/history/<id> | /api/history/<id> | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1911 | Route API | GET /api/exercises | /api/exercises | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1912 | Route API | POST /api/exercises/common | /api/exercises/common | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1913 | Route API | PUT/DELETE /api/exercises/common/<id> | /api/exercises/common/<id> | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1914 | Route API | POST /api/exercises/personal | /api/exercises/personal | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1915 | Route API | PUT/DELETE /api/exercises/personal/<id> | /api/exercises/personal/<id> | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1916 | Route API | POST /api/shared | /api/shared | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1917 | Route API | POST /api/proposals | /api/proposals | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1918 | Route API | POST /api/ai/… | /api/ai/… | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1919 | Route API | ? /api/ai/… | /api/ai/… | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1920 | Route API | GET /api/shared | /api/shared | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1921 | Route API | GET/PUT /api/shared/<id> | /api/shared/<id> | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1922 | Route API | POST /api/bugs | /api/bugs | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1923 | Route API | GET /api/ai/status | /api/ai/status | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1924 | Route API | POST /api/ai/agenda | /api/ai/agenda | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1925 | Route API | POST /api/ai/draft | /api/ai/draft | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1926 | Route API | POST /api/ai/chat | /api/ai/chat | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1927 | Route API | POST /api/ai/session-edit | /api/ai/session-edit | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1928 | Route API | POST /api/ai/goal | /api/ai/goal | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1929 | Route API | POST /api/push/subscribe | /api/push/subscribe | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1930 | Route API | POST /api/ai/intent | /api/ai/intent | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1931 | Route API | GET /api/community/intents | /api/community/intents | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1932 | Route API | POST /api/group | /api/group | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1933 | Route API | POST /api/group/<id>(/join)? | /api/group/<id>(/join)? | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1934 | Route API | POST /api/duo | /api/duo | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1935 | Route API | POST/GET /api/duo/<id>(/join)? | /api/duo/<id>(/join)? | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1936 | Route API | GET /api/proposals/mine | /api/proposals/mine | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1937 | Route API | DELETE /api/push/subscribe | /api/push/subscribe | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1938 | Route API | GET /api/push/status | /api/push/status | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1939 | Route API | POST /api/push/test | /api/push/test | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1940 | Route API | GET /api/bugs/mine | /api/bugs/mine | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1941 | Route API | POST /api/admin/activate | /api/admin/activate | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1942 | Route API | POST /api/admin/deactivate | /api/admin/deactivate | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1943 | Route API | ? /api/admin/… | /api/admin/… | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1944 | Route API | GET /api/admin/search | /api/admin/search | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1945 | Route API | GET /api/admin/ai | /api/admin/ai | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1946 | Route API | POST /api/admin/ai | /api/admin/ai | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1947 | Route API | POST /api/admin/ai/test | /api/admin/ai/test | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1948 | Route API | POST /api/admin/push-broadcast | /api/admin/push-broadcast | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1949 | Route API | POST /api/admin/users/<id>/roles | /api/admin/users/<id>/roles | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1950 | Route API | ? /api/admin/maintenance-mode | /api/admin/maintenance-mode | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1951 | Route API | GET /api/admin/health | /api/admin/health | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1952 | Route API | POST /api/admin/maintenance | /api/admin/maintenance | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1953 | Route API | GET /api/admin/code | /api/admin/code | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1954 | Route API | POST /api/admin/code | /api/admin/code | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1955 | Route API | GET /api/admin/code/<id>(\.patch)? | /api/admin/code/<id>(\.patch)? | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1956 | Route API | POST /api/admin/code/<id>/review | /api/admin/code/<id>/review | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1957 | Route API | POST /api/admin/code/<id>/pr | /api/admin/code/<id>/pr | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1958 | Route API | POST /api/admin/assistant/code | /api/admin/assistant/code | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1959 | Route API | GET /api/admin/bugs | /api/admin/bugs | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1960 | Route API | GET /api/admin/push-status | /api/admin/push-status | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1961 | Route API | GET /api/admin/users | /api/admin/users | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1962 | Route API | POST /api/admin/users/<id>/role | /api/admin/users/<id>/role | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1963 | Route API | POST /api/admin/users/<id>/(access\|password\|rename) | /api/admin/users/<id>/(access\|password\|rename) | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1964 | Route API | GET /api/admin/proposals | /api/admin/proposals | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1965 | Route API | GET /api/admin/attachments/… | /api/admin/attachments/… | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1966 | Route API | POST /api/admin/proposals/<id> | /api/admin/proposals/<id> | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1967 | Route API | ? /api/admin/audit | /api/admin/audit | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1968 | Route API | ? /api/admin/lab | /api/admin/lab | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1969 | Route API | ? /api/admin/assistant | /api/admin/assistant | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1970 | Route API | ? /api/admin/studio… | /api/admin/studio… | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1971 | Route API | ? /api/admin/versions/… | /api/admin/versions/… | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1972 | Route API | PUT /api/admin/global/(\w{1,20})/<id> | /api/admin/global/(\w{1,20})/<id> | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1973 | Route API | POST /api/admin/intents | /api/admin/intents | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1974 | Route API | DELETE /api/admin/intents/<id> | /api/admin/intents/<id> | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1975 | Route API | POST /api/admin/bugs/<id> | /api/admin/bugs/<id> | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1976 | Route API | GET /api/admin/stats | /api/admin/stats | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1977 | Route API | POST /api/admin/ideas | /api/admin/ideas | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1978 | Route API | DELETE /api/admin/ideas/<id> | /api/admin/ideas/<id> | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1979 | Route API | GET /api/ideas | /api/ideas | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1980 | Route API | POST /api/ideas/<id>/vote | /api/ideas/<id>/vote | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1981 | Route API | ? /api/social/… | /api/social/… | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1982 | Route API | GET /api/admin/studio | /api/admin/studio | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1983 | Route API | POST /api/admin/studio | /api/admin/studio | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1984 | Route API | GET /api/admin/audit | /api/admin/audit | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1985 | Route API | GET /api/admin/versions/(\w{1,20})/<id> | /api/admin/versions/(\w{1,20})/<id> | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1986 | Route API | ? /api/admin/versions/(\w{1,20})/<id>/(diff\|restore) | /api/admin/versions/(\w{1,20})/<id>/(diff\|restore) | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1987 | Route API | POST /api/admin/studio/ai | /api/admin/studio/ai | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1988 | Route API | POST /api/admin/assistant | /api/admin/assistant | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1989 | Route API | POST /api/admin/lab | /api/admin/lab | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1990 | Route API | GET /api/social/me | /api/social/me | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1991 | Route API | POST /api/social/profile | /api/social/profile | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1992 | Route API | GET /api/social/search | /api/social/search | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1993 | Route API | POST /api/social/follow | /api/social/follow | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1994 | Route API | POST /api/social/respond | /api/social/respond | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1995 | Route API | POST /api/social/unfollow | /api/social/unfollow | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1996 | Route API | POST /api/social/remove-follower | /api/social/remove-follower | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1997 | Route API | ? /api/social/unfollow | /api/social/unfollow | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1998 | Route API | POST /api/social/cheer | /api/social/cheer | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-1999 | Route API | GET /api/social/cheers | /api/social/cheers | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-2000 | Route API | GET /api/social/feed | /api/social/feed | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-2001 | Route API | GET /api/social/user/<id> | /api/social/user/<id> | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-2002 | Route API | ? /api/public/u/<id> | /api/public/u/<id> | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-2003 | Route API | ? /api/public/s/<id> | /api/public/s/<id> | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-2004 | Route API | GET /api/integrations/strava/status | /api/integrations/strava/status | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-2005 | Route API | POST /api/integrations/strava/start | /api/integrations/strava/start | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-2006 | Route API | GET /api/integrations/strava/callback | /api/integrations/strava/callback | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-2007 | Route API | POST /api/integrations/strava/preview | /api/integrations/strava/preview | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-2008 | Route API | POST /api/integrations/strava/import | /api/integrations/strava/import | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-2009 | Route API | POST /api/integrations/strava/refresh | /api/integrations/strava/refresh | Inchangée (serveur) | Le rangement de l’écran ne change pas l’API. |  | non |
| S-2010 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.a11yOpen | Paramètres | Classée d’après le nom du fichier source (public/views-settings.js), sans l’avoir lu : H. |  | oui |
| S-2011 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.actArchive | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2012 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.actEdit | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2013 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.actNew | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2014 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.actNewAndBack | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2015 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.adBack | Séances > Mes séances (adapter) | Classée d’après le nom du fichier source (public/views-adapt.js), sans l’avoir lu : H. |  | oui |
| S-2016 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.adPlay | Séances > Mes séances (adapter) | Classée d’après le nom du fichier source (public/views-adapt.js), sans l’avoir lu : H. |  | oui |
| S-2017 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.adSave | Séances > Mes séances (adapter) | Classée d’après le nom du fichier source (public/views-adapt.js), sans l’avoir lu : H. |  | oui |
| S-2018 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.addToSeance | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2019 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.adminAdvanced | Paramètres | Classée d’après le nom du fichier source (public/views-settings.js), sans l’avoir lu : H. |  | oui |
| S-2020 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.adminIdeaDel | Séances > Communauté | Classée d’après le nom du fichier source (public/views-community.js), sans l’avoir lu : H. |  | oui |
| S-2021 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.adminSearchGo | Paramètres > Administration (recherche) | Classée d’après le nom du fichier source (public/admin-search.js), sans l’avoir lu : H. |  | oui |
| S-2022 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.agendaCancel | Accueil > Planning | Classée d’après le nom du fichier source (public/views-agenda.js), sans l’avoir lu : H. |  | oui |
| S-2023 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.agendaDelete | Accueil > Planning | Classée d’après le nom du fichier source (public/views-agenda.js), sans l’avoir lu : H. |  | oui |
| S-2024 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.agendaEdit | Accueil > Planning | Classée d’après le nom du fichier source (public/views-agenda.js), sans l’avoir lu : H. |  | oui |
| S-2025 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.agendaGenerate | Accueil > Planning | Classée d’après le nom du fichier source (public/views-agenda.js), sans l’avoir lu : H. |  | oui |
| S-2026 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.agendaMiss | Accueil > Planning | Classée d’après le nom du fichier source (public/views-agenda.js), sans l’avoir lu : H. |  | oui |
| S-2027 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.agendaStop | Accueil > Planning | Classée d’après le nom du fichier source (public/views-agenda.js), sans l’avoir lu : H. |  | oui |
| S-2028 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.aiAgain | Paramètres > Administration > IA du site | Classée d’après le nom du fichier source (public/views-ai.js), sans l’avoir lu : H. |  | oui |
| S-2029 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.aiCap | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2030 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.aiExample | Paramètres > Administration > IA du site | Classée d’après le nom du fichier source (public/views-ai.js), sans l’avoir lu : H. |  | oui |
| S-2031 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.aiKind | Paramètres > Administration > IA du site | Classée d’après le nom du fichier source (public/views-ai.js), sans l’avoir lu : H. |  | oui |
| S-2032 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.aiManual | Paramètres > Administration > IA du site | Classée d’après le nom du fichier source (public/views-ai.js), sans l’avoir lu : H. |  | oui |
| S-2033 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.allOpen | Paramètres > Affichage > Organiser mes écrans | Classée d’après le nom du fichier source (public/layout.js), sans l’avoir lu : H. |  | oui |
| S-2034 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.aqAtt | Progrès > Carnet d’escalade | Classée d’après le nom du fichier source (public/views-climb.js), sans l’avoir lu : H. |  | oui |
| S-2035 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.aqEnv | Progrès > Carnet d’escalade | Classée d’après le nom du fichier source (public/views-climb.js), sans l’avoir lu : H. |  | oui |
| S-2036 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.aqGrade | Progrès > Carnet d’escalade | Classée d’après le nom du fichier source (public/views-climb.js), sans l’avoir lu : H. |  | oui |
| S-2037 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.aqKind | Progrès > Carnet d’escalade | Classée d’après le nom du fichier source (public/views-climb.js), sans l’avoir lu : H. |  | oui |
| S-2038 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.aqNewPlace | Progrès > Carnet d’escalade | Classée d’après le nom du fichier source (public/views-climb.js), sans l’avoir lu : H. |  | oui |
| S-2039 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.aqNuance | Progrès > Carnet d’escalade | Classée d’après le nom du fichier source (public/views-climb.js), sans l’avoir lu : H. |  | oui |
| S-2040 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.aqResult | Progrès > Carnet d’escalade | Classée d’après le nom du fichier source (public/views-climb.js), sans l’avoir lu : H. |  | oui |
| S-2041 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.aqSave | Progrès > Carnet d’escalade | Classée d’après le nom du fichier source (public/views-climb.js), sans l’avoir lu : H. |  | oui |
| S-2042 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.aqSector | Progrès > Carnet d’escalade | Classée d’après le nom du fichier source (public/views-climb.js), sans l’avoir lu : H. |  | oui |
| S-2043 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.aqStyle | Progrès > Carnet d’escalade | Classée d’après le nom du fichier source (public/views-climb.js), sans l’avoir lu : H. |  | oui |
| S-2044 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.aqWhere | Progrès > Carnet d’escalade | Classée d’après le nom du fichier source (public/views-climb.js), sans l’avoir lu : H. |  | oui |
| S-2045 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.asAIPanel | Assistant (à ranger : question 4) | Classée d’après le nom du fichier source (public/views-assistant.js), sans l’avoir lu : H. |  | oui |
| S-2046 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.asAttachDrop | Assistant (à ranger : question 4) | Classée d’après le nom du fichier source (public/views-assistant.js), sans l’avoir lu : H. |  | oui |
| S-2047 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.asCode | Assistant (à ranger : question 4) | Classée d’après le nom du fichier source (public/views-assistant.js), sans l’avoir lu : H. |  | oui |
| S-2048 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.asCodeSave | Assistant (à ranger : question 4) | Classée d’après le nom du fichier source (public/views-assistant.js), sans l’avoir lu : H. |  | oui |
| S-2049 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.asCopy | Assistant (à ranger : question 4) | Classée d’après le nom du fichier source (public/views-assistant.js), sans l’avoir lu : H. |  | oui |
| S-2050 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.asQuote | Assistant (à ranger : question 4) | Classée d’après le nom du fichier source (public/views-assistant.js), sans l’avoir lu : H. |  | oui |
| S-2051 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.asReset | Assistant (à ranger : question 4) | Classée d’après le nom du fichier source (public/views-assistant.js), sans l’avoir lu : H. |  | oui |
| S-2052 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.ascDel | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2053 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.ascEdit | Progrès > Carnet d’escalade | Classée d’après le nom du fichier source (public/views-climb.js), sans l’avoir lu : H. |  | oui |
| S-2054 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.ascNew | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2055 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.auditShow | Paramètres > Administration > Modifier le site | Classée d’après le nom du fichier source (public/views-studio.js), sans l’avoir lu : H. |  | oui |
| S-2056 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.authMode | Commun à toutes les pages | Classée d’après le nom du fichier source (public/app.js), sans l’avoir lu : H. |  | oui |
| S-2057 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.authPick | Commun à toutes les pages | Classée d’après le nom du fichier source (public/app.js), sans l’avoir lu : H. |  | oui |
| S-2058 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.autoWeekSave | Accueil > Planning | Classée d’après le nom du fichier source (public/views-planning.js), sans l’avoir lu : H. |  | oui |
| S-2059 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.backupNow | Progrès > Bilans et souvenirs | Classée d’après le nom du fichier source (public/views-story.js), sans l’avoir lu : H. |  | oui |
| S-2060 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.bannerOk | Commun à toutes les pages | Classée d’après le nom du fichier source (public/app.js), sans l’avoir lu : H. |  | oui |
| S-2061 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.benchDays | Progrès | Classée d’après le nom du fichier source (public/views-progress.js), sans l’avoir lu : H. |  | oui |
| S-2062 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.bilanGoal | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2063 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.bilanSave | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2064 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.bilanSkip | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2065 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.bilanStop | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2066 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.boardEdit | Profil > Mes sports | Classée d’après le nom du fichier source (public/views-sports.js), sans l’avoir lu : H. |  | oui |
| S-2067 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.boardGen | Profil > Mes sports | Classée d’après le nom du fichier source (public/views-sports.js), sans l’avoir lu : H. |  | oui |
| S-2068 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.boardHold | Profil > Mes sports | Classée d’après le nom du fichier source (public/views-sports.js), sans l’avoir lu : H. |  | oui |
| S-2069 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.boardKeep | Profil > Mes sports | Classée d’après le nom du fichier source (public/views-sports.js), sans l’avoir lu : H. |  | oui |
| S-2070 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.boardLvl | Profil > Mes sports | Classée d’après le nom du fichier source (public/views-sports.js), sans l’avoir lu : H. |  | oui |
| S-2071 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.boardShow | Profil > Mes sports | Classée d’après le nom du fichier source (public/views-sports.js), sans l’avoir lu : H. |  | oui |
| S-2072 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.boardUndo | Profil > Mes sports | Classée d’après le nom du fichier source (public/views-sports.js), sans l’avoir lu : H. |  | oui |
| S-2073 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.bugStatus | Paramètres | Classée d’après le nom du fichier source (public/views-settings.js), sans l’avoir lu : H. |  | oui |
| S-2074 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.capDecl | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2075 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.capOpen | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2076 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.capTrain | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2077 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.carnetKind | Progrès > Carnet d’escalade | Classée d’après le nom du fichier source (public/views-climb.js), sans l’avoir lu : H. |  | oui |
| S-2078 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.carnetPeriod | Progrès > Carnet d’escalade | Classée d’après le nom du fichier source (public/views-climb.js), sans l’avoir lu : H. |  | oui |
| S-2079 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.catDel | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2080 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.catDrop | Séances > Séances prêtes > Carnet de séances | Classée d’après le nom du fichier source (public/views-catalog.js), sans l’avoir lu : H. |  | oui |
| S-2081 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.catEdit | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2082 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.catExInfo | Séances > Séances prêtes > Carnet de séances | Classée d’après le nom du fichier source (public/views-catalog.js), sans l’avoir lu : H. |  | oui |
| S-2083 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.catFav | Séances > Séances prêtes > Carnet de séances | Classée d’après le nom du fichier source (public/views-catalog.js), sans l’avoir lu : H. |  | oui |
| S-2084 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.catFocus | Séances > Séances prêtes > Carnet de séances | Classée d’après le nom du fichier source (public/views-catalog.js), sans l’avoir lu : H. |  | oui |
| S-2085 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.catGlobalReset | Hors écran (contenu du site) | Classée d’après le nom du fichier source (public/content.js), sans l’avoir lu : H. |  | oui |
| S-2086 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.catHide | Hors écran (contenu du site) | Classée d’après le nom du fichier source (public/content.js), sans l’avoir lu : H. |  | oui |
| S-2087 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.catMineReset | Hors écran (contenu du site) | Classée d’après le nom du fichier source (public/content.js), sans l’avoir lu : H. |  | oui |
| S-2088 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.catMore | Séances > Séances prêtes > Carnet de séances | Classée d’après le nom du fichier source (public/views-catalog.js), sans l’avoir lu : H. |  | oui |
| S-2089 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.catNew | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2090 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.catPlay | Séances > Séances prêtes > Carnet de séances | Classée d’après le nom du fichier source (public/views-catalog.js), sans l’avoir lu : H. |  | oui |
| S-2091 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.catProgram | Séances > Séances prêtes > Carnet de séances | Classée d’après le nom du fichier source (public/views-catalog.js), sans l’avoir lu : H. |  | oui |
| S-2092 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.catSave | Séances > Séances prêtes > Carnet de séances | Classée d’après le nom du fichier source (public/views-catalog.js), sans l’avoir lu : H. |  | oui |
| S-2093 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cexDel | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2094 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cexEdit | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2095 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cexInfo | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2096 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cexKeep | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2097 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.chatAction | Assistant (à ranger : question 4) | Classée d’après le nom du fichier source (public/views-coach.js), sans l’avoir lu : H. |  | oui |
| S-2098 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.chatClear | Assistant (à ranger : question 4) | Classée d’après le nom du fichier source (public/views-coach.js), sans l’avoir lu : H. |  | oui |
| S-2099 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.chatIdea | Assistant (à ranger : question 4) | Classée d’après le nom du fichier source (public/views-coach.js), sans l’avoir lu : H. |  | oui |
| S-2100 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.checkFix | Séances > Mes séances (vérifier ma séance) | Classée d’après le nom du fichier source (public/views-check.js), sans l’avoir lu : H. |  | oui |
| S-2101 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cheerOpen | Séances > Communauté | Classée d’après le nom du fichier source (public/views-community.js), sans l’avoir lu : H. |  | oui |
| S-2102 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cheerSend | Séances > Communauté | Classée d’après le nom du fichier source (public/views-community.js), sans l’avoir lu : H. |  | oui |
| S-2103 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.choiceDel | Paramètres > Administration > Séances, exercices et objectifs | Classée d’après le nom du fichier source (public/views-choices.js), sans l’avoir lu : H. |  | oui |
| S-2104 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.choiceOn | Paramètres > Administration > Séances, exercices et objectifs | Classée d’après le nom du fichier source (public/views-choices.js), sans l’avoir lu : H. |  | oui |
| S-2105 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.ciPick | Accueil > Forme du jour | Classée d’après le nom du fichier source (public/views-forme.js), sans l’avoir lu : H. |  | oui |
| S-2106 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cintentDel | Paramètres | Classée d’après le nom du fichier source (public/views-settings.js), sans l’avoir lu : H. |  | oui |
| S-2107 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.closeSheet | Commun à toutes les pages | Classée d’après le nom du fichier source (public/app.js), sans l’avoir lu : H. |  | oui |
| S-2108 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cmdPick | Accueil | Classée d’après le nom du fichier source (public/views-home.js), sans l’avoir lu : H. |  | oui |
| S-2109 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.coachBalGo | Accueil > Forme du jour | Classée d’après le nom du fichier source (public/views-forme.js), sans l’avoir lu : H. |  | oui |
| S-2110 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.coachBalance | Accueil > Forme du jour | Classée d’après le nom du fichier source (public/views-forme.js), sans l’avoir lu : H. |  | oui |
| S-2111 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.coachFocus | Accueil > Forme du jour | Classée d’après le nom du fichier source (public/views-forme.js), sans l’avoir lu : H. |  | oui |
| S-2112 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.coachForecast | Accueil > Forme du jour | Classée d’après le nom du fichier source (public/views-forme.js), sans l’avoir lu : H. |  | oui |
| S-2113 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.coachPlateaus | Accueil > Forme du jour | Classée d’après le nom du fichier source (public/views-forme.js), sans l’avoir lu : H. |  | oui |
| S-2114 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.coachRecovery | Accueil > Forme du jour | Classée d’après le nom du fichier source (public/views-forme.js), sans l’avoir lu : H. |  | oui |
| S-2115 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.coachRules | Accueil > Forme du jour | Classée d’après le nom du fichier source (public/views-forme.js), sans l’avoir lu : H. |  | oui |
| S-2116 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.coachZones | Accueil > Forme du jour | Classée d’après le nom du fichier source (public/views-forme.js), sans l’avoir lu : H. |  | oui |
| S-2117 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.codeOpen | Paramètres > Administration > Modifier le site | Classée d’après le nom du fichier source (public/views-studio.js), sans l’avoir lu : H. |  | oui |
| S-2118 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.codePr | Paramètres > Administration > Modifier le site | Classée d’après le nom du fichier source (public/views-studio.js), sans l’avoir lu : H. |  | oui |
| S-2119 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.codeReview | Paramètres > Administration > Modifier le site | Classée d’après le nom du fichier source (public/views-studio.js), sans l’avoir lu : H. |  | oui |
| S-2120 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.commonCopy | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2121 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.commonDelete | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2122 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.commonEdit | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2123 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.commonOpen | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2124 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.confFix | Accueil > Planning | Classée d’après le nom du fichier source (public/views-planning.js), sans l’avoir lu : H. |  | oui |
| S-2125 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.conflictRestore | Paramètres | Classée d’après le nom du fichier source (public/views-settings.js), sans l’avoir lu : H. |  | oui |
| S-2126 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpAdd | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2127 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpAddFor | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2128 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpAgain | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2129 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpAiAdd | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2130 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpAiAim | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2131 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpAiCancel | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2132 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpAiFam | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2133 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpAiLocal | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2134 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpAim | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2135 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpAimDel | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2136 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpAimDown | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2137 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpAimGoal | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2138 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpAimTie | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2139 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpAimUp | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2140 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpAlt | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2141 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpAltPick | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2142 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpChooseChip | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2143 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpControls | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2144 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpDel | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2145 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpDnaDel | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2146 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpDnaOpen | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2147 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpDnaSave | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2148 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpDnaUse | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2149 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpDown | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2150 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpEdit | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2151 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpEditAi | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2152 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpEditApply | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2153 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpEditPlan | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2154 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpEditStruct | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2155 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpEnvNew | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2156 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpEnvPick | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2157 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpEqual | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2158 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpExDrop | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2159 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpExInfo | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2160 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpExMode | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2161 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpExample | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2162 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpFilters | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2163 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpFineAims | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2164 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpFit | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2165 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpFlt | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2166 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpFltClear | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2167 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpFltMode | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2168 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpGenerate | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2169 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpHelp | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2170 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpIntentGoal | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2171 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpKeepTotal | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2172 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpLevel | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2173 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpLock | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2174 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpModDel | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2175 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpModOpen | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2176 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpModSave | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2177 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpModUse | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2178 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpNoEx | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2179 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpOptInfo | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2180 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpOpts | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2181 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpOptsDone | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2182 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpPart | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2183 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpPartAuto | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2184 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpPartStyle | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2185 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpPhAim | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2186 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpPhAvoid | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2187 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpPhFat | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2188 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpPhForbidEq | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2189 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpPhMaxVol | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2190 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpPhPlace | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2191 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpPhPrio | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2192 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpPhRole | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2193 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpPhRuleAdd | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2194 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpPhRuleDel | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2195 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpPhSet | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2196 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpPhStyleOut | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2197 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpPhSub | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2198 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpPhSubPrio | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2199 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpPhaseDrop | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2200 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpPick | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2201 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpPlay | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2202 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpQuickGo | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2203 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpRestart | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2204 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpRoAdd | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2205 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpRoManage | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2206 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpSacrifice | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2207 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpSave | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2208 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpStrat | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2209 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpStratUse | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2210 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpStyle | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2211 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpSugApply | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2212 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpSugEdit | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2213 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpSugIgnore | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2214 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpSugReset | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2215 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpSurAim | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2216 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpSurprise | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2217 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpTarget | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2218 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpTransPause | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2219 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpUndo | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2220 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpUngen | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2221 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpUnmine | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2222 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpUnusual | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2223 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpUp | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2224 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpWant | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2225 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpWi | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2226 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpWiApply | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2227 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cpZone | Séances > Créer > Je règle chaque étape | Classée d’après le nom du fichier source (public/views-climbplan.js), sans l’avoir lu : H. |  | oui |
| S-2228 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cprogDay | Séances > Séances prêtes > Carnet de séances | Classée d’après le nom du fichier source (public/views-catalog.js), sans l’avoir lu : H. |  | oui |
| S-2229 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cprogSave | Séances > Séances prêtes > Carnet de séances | Classée d’après le nom du fichier source (public/views-catalog.js), sans l’avoir lu : H. |  | oui |
| S-2230 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cprogSet | Séances > Séances prêtes > Carnet de séances | Classée d’après le nom du fichier source (public/views-catalog.js), sans l’avoir lu : H. |  | oui |
| S-2231 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.csvCancel | Paramètres | Classée d’après le nom du fichier source (public/views-settings.js), sans l’avoir lu : H. |  | oui |
| S-2232 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.csvImport | Paramètres | Classée d’après le nom du fichier source (public/views-settings.js), sans l’avoir lu : H. |  | oui |
| S-2233 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cycleOff | Accueil > Forme du jour | Classée d’après le nom du fichier source (public/views-forme.js), sans l’avoir lu : H. |  | oui |
| S-2234 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.cycleOn | Accueil > Forme du jour | Classée d’après le nom du fichier source (public/views-forme.js), sans l’avoir lu : H. |  | oui |
| S-2235 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.dashEdit | Accueil | Classée d’après le nom du fichier source (public/views-home.js), sans l’avoir lu : H. |  | oui |
| S-2236 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.dashMove | Accueil | Classée d’après le nom du fichier source (public/views-home.js), sans l’avoir lu : H. |  | oui |
| S-2237 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.dashReset | Accueil | Classée d’après le nom du fichier source (public/views-home.js), sans l’avoir lu : H. |  | oui |
| S-2238 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.dashToggle | Accueil | Classée d’après le nom du fichier source (public/views-home.js), sans l’avoir lu : H. |  | oui |
| S-2239 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.dayPlanForm | Accueil | Classée d’après le nom du fichier source (public/views-home.js), sans l’avoir lu : H. |  | oui |
| S-2240 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.dayRaceForm | Accueil | Classée d’après le nom du fichier source (public/views-home.js), sans l’avoir lu : H. |  | oui |
| S-2241 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.demoExit | Commun à toutes les pages | Classée d’après le nom du fichier source (public/demo.js), sans l’avoir lu : H. |  | oui |
| S-2242 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.demoStart | Commun à toutes les pages | Classée d’après le nom du fichier source (public/demo.js), sans l’avoir lu : H. |  | oui |
| S-2243 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.duoJoinAsk | Séances > Communauté (séance à deux) | Classée d’après le nom du fichier source (public/duo.js), sans l’avoir lu : H. |  | oui |
| S-2244 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.duoJoinLink | Séances > Communauté (séance à deux) | Classée d’après le nom du fichier source (public/duo.js), sans l’avoir lu : H. |  | oui |
| S-2245 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.duoStop | Séances > Communauté (séance à deux) | Classée d’après le nom du fichier source (public/duo.js), sans l’avoir lu : H. |  | oui |
| S-2246 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.dynoConnect | Profil > Mes sports | Classée d’après le nom du fichier source (public/views-sports.js), sans l’avoir lu : H. |  | oui |
| S-2247 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.dynoGo | Profil > Mes sports | Classée d’après le nom du fichier source (public/views-sports.js), sans l’avoir lu : H. |  | oui |
| S-2248 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.dynoSave | Profil > Mes sports | Classée d’après le nom du fichier source (public/views-sports.js), sans l’avoir lu : H. |  | oui |
| S-2249 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.dynoTare | Profil > Mes sports | Classée d’après le nom du fichier source (public/views-sports.js), sans l’avoir lu : H. |  | oui |
| S-2250 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.egDay | Accueil > Planning | Classée d’après le nom du fichier source (public/views-planning.js), sans l’avoir lu : H. |  | oui |
| S-2251 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.egRace | Accueil > Planning | Classée d’après le nom du fichier source (public/views-planning.js), sans l’avoir lu : H. |  | oui |
| S-2252 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.egSet | Accueil > Planning | Classée d’après le nom du fichier source (public/views-planning.js), sans l’avoir lu : H. |  | oui |
| S-2253 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.envDefault | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2254 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.envDel | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2255 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.envEdit | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2256 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.eqReset | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2257 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.eqToggle | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2258 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.exDel | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2259 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.exDown | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2260 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.exEdit | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2261 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.exGlobalReset | Hors écran (contenu du site) | Classée d’après le nom du fichier source (public/content.js), sans l’avoir lu : H. |  | oui |
| S-2262 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.exHide | Hors écran (contenu du site) | Classée d’après le nom du fichier source (public/content.js), sans l’avoir lu : H. |  | oui |
| S-2263 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.exInfo | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2264 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.exMineReset | Hors écran (contenu du site) | Classée d’après le nom du fichier source (public/content.js), sans l’avoir lu : H. |  | oui |
| S-2265 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.exNew | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2266 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.exPick | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2267 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.exSwap | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2268 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.exSwapDo | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2269 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.exUp | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2270 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.failDrop | Paramètres | Classée d’après le nom du fichier source (public/views-settings.js), sans l’avoir lu : H. |  | oui |
| S-2271 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.failRetry | Paramètres | Classée d’après le nom du fichier source (public/views-settings.js), sans l’avoir lu : H. |  | oui |
| S-2272 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.findGo | En-tête > Rechercher dans l’app | Classée d’après le nom du fichier source (public/find-ui.js), sans l’avoir lu : H. |  | oui |
| S-2273 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.findTry | En-tête > Rechercher dans l’app | Classée d’après le nom du fichier source (public/find-ui.js), sans l’avoir lu : H. |  | oui |
| S-2274 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.fingerCancel | Progrès > Carnet d’escalade | Classée d’après le nom du fichier source (public/views-climb.js), sans l’avoir lu : H. |  | oui |
| S-2275 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.fingerEasy | Séances (programme) | Classée d’après le nom du fichier source (public/views-program.js), sans l’avoir lu : H. |  | oui |
| S-2276 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.fingerGo | Progrès > Carnet d’escalade | Classée d’après le nom du fichier source (public/views-climb.js), sans l’avoir lu : H. |  | oui |
| S-2277 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.fingerHide | Séances (programme) | Classée d’après le nom du fichier source (public/views-program.js), sans l’avoir lu : H. |  | oui |
| S-2278 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.fingerLoad | Progrès > Carnet d’escalade | Classée d’après le nom du fichier source (public/views-climb.js), sans l’avoir lu : H. |  | oui |
| S-2279 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.fingerLoadGo | Progrès > Carnet d’escalade | Classée d’après le nom du fichier source (public/views-climb.js), sans l’avoir lu : H. |  | oui |
| S-2280 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.fingerStop | Progrès > Carnet d’escalade | Classée d’après le nom du fichier source (public/views-climb.js), sans l’avoir lu : H. |  | oui |
| S-2281 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.fingerTime | Progrès > Carnet d’escalade | Classée d’après le nom du fichier source (public/views-climb.js), sans l’avoir lu : H. |  | oui |
| S-2282 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.formeLight | Accueil > Forme du jour | Classée d’après le nom du fichier source (public/views-forme.js), sans l’avoir lu : H. |  | oui |
| S-2283 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.gDraftPropose | Séances > Créer > Séance sur mesure | Classée d’après le nom du fichier source (public/views-gen.js), sans l’avoir lu : H. |  | oui |
| S-2284 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.gDraftSave | Séances > Créer > Séance sur mesure | Classée d’après le nom du fichier source (public/views-gen.js), sans l’avoir lu : H. |  | oui |
| S-2285 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.gFmtDel | Séances > Créer > Séance sur mesure | Classée d’après le nom du fichier source (public/views-gen.js), sans l’avoir lu : H. |  | oui |
| S-2286 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.gFmtSave | Séances > Créer > Séance sur mesure | Classée d’après le nom du fichier source (public/views-gen.js), sans l’avoir lu : H. |  | oui |
| S-2287 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.gPartAdd | Séances > Créer > Séance sur mesure | Classée d’après le nom du fichier source (public/views-gen.js), sans l’avoir lu : H. |  | oui |
| S-2288 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.gPartDel | Séances > Créer > Séance sur mesure | Classée d’après le nom du fichier source (public/views-gen.js), sans l’avoir lu : H. |  | oui |
| S-2289 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.gPartMin | Séances > Créer > Séance sur mesure | Classée d’après le nom du fichier source (public/views-gen.js), sans l’avoir lu : H. |  | oui |
| S-2290 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.gPartUp | Séances > Créer > Séance sur mesure | Classée d’après le nom du fichier source (public/views-gen.js), sans l’avoir lu : H. |  | oui |
| S-2291 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.gWriteLocal | Séances > Créer > Séance sur mesure | Classée d’après le nom du fichier source (public/views-gen.js), sans l’avoir lu : H. |  | oui |
| S-2292 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.gcEdit | Hors écran (contenu du site) | Classée d’après le nom du fichier source (public/content.js), sans l’avoir lu : H. |  | oui |
| S-2293 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.genAgain | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2294 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.genDo | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2295 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.genSave | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2296 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.gfAdd | Progrès > Objectifs | Classée d’après le nom du fichier source (public/views-goalfinder.js), sans l’avoir lu : H. |  | oui |
| S-2297 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.gfDone | Progrès > Objectifs | Classée d’après le nom du fichier source (public/views-goalfinder.js), sans l’avoir lu : H. |  | oui |
| S-2298 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.gfStep | Progrès > Objectifs | Classée d’après le nom du fichier source (public/views-goalfinder.js), sans l’avoir lu : H. |  | oui |
| S-2299 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.gfTests | Progrès > Objectifs | Classée d’après le nom du fichier source (public/views-goalfinder.js), sans l’avoir lu : H. |  | oui |
| S-2300 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.gfToggle | Progrès > Objectifs | Classée d’après le nom du fichier source (public/views-goalfinder.js), sans l’avoir lu : H. |  | oui |
| S-2301 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.glReset | Hors écran (contenu du site) | Classée d’après le nom du fichier source (public/content.js), sans l’avoir lu : H. |  | oui |
| S-2302 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.goAccount | Commun à toutes les pages | Classée d’après le nom du fichier source (public/app.js), sans l’avoir lu : H. |  | oui |
| S-2303 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.goProfile | Accueil | Classée d’après le nom du fichier source (public/views-home.js), sans l’avoir lu : H. |  | oui |
| S-2304 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.goProgress | Accueil | Classée d’après le nom du fichier source (public/views-home.js), sans l’avoir lu : H. |  | oui |
| S-2305 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.goProgressTop | Accueil | Classée d’après le nom du fichier source (public/views-home.js), sans l’avoir lu : H. |  | oui |
| S-2306 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.goSync | Commun à toutes les pages | Classée d’après le nom du fichier source (public/app.js), sans l’avoir lu : H. |  | oui |
| S-2307 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.goalBack | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2308 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.goalDel | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2309 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.goalDone | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2310 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.goalEdit | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2311 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.goalFilter | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2312 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.goalFromText | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2313 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.goalLocal | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2314 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.goalNewFrom | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2315 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.goalNewFull | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2316 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.goalNext | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2317 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.goalNextAdd | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2318 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.goalOpen | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2319 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.goalStatus | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2320 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.goalStratGo | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2321 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.goalTrain | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2322 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.goalsDoneAll | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2323 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.groupJoinAsk | Profil > Partage (groupes) | Classée d’après le nom du fichier source (public/views-group.js), sans l’avoir lu : H. |  | oui |
| S-2324 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.groupJoinLink | Profil > Partage (groupes) | Classée d’après le nom du fichier source (public/views-group.js), sans l’avoir lu : H. |  | oui |
| S-2325 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.groupNew | Profil > Partage (groupes) | Classée d’après le nom du fichier source (public/views-group.js), sans l’avoir lu : H. |  | oui |
| S-2326 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.groupPick | Profil > Partage (groupes) | Classée d’après le nom du fichier source (public/views-group.js), sans l’avoir lu : H. |  | oui |
| S-2327 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.groupTimer | Profil > Partage (groupes) | Classée d’après le nom du fichier source (public/views-group.js), sans l’avoir lu : H. |  | oui |
| S-2328 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.grpClose | Profil > Partage (groupes) | Classée d’après le nom du fichier source (public/views-group.js), sans l’avoir lu : H. |  | oui |
| S-2329 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.grpEq | Profil > Partage (groupes) | Classée d’après le nom du fichier source (public/views-group.js), sans l’avoir lu : H. |  | oui |
| S-2330 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.grpFormat | Profil > Partage (groupes) | Classée d’après le nom du fichier source (public/views-group.js), sans l’avoir lu : H. |  | oui |
| S-2331 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.grpIvOn | Profil > Partage (groupes) | Classée d’après le nom du fichier source (public/views-group.js), sans l’avoir lu : H. |  | oui |
| S-2332 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.grpNext | Profil > Partage (groupes) | Classée d’après le nom du fichier source (public/views-group.js), sans l’avoir lu : H. |  | oui |
| S-2333 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.grpPause | Profil > Partage (groupes) | Classée d’après le nom du fichier source (public/views-group.js), sans l’avoir lu : H. |  | oui |
| S-2334 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.grpSave | Profil > Partage (groupes) | Classée d’après le nom du fichier source (public/views-group.js), sans l’avoir lu : H. |  | oui |
| S-2335 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.grpShare | Profil > Partage (groupes) | Classée d’après le nom du fichier source (public/views-group.js), sans l’avoir lu : H. |  | oui |
| S-2336 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.grpStart | Profil > Partage (groupes) | Classée d’après le nom du fichier source (public/views-group.js), sans l’avoir lu : H. |  | oui |
| S-2337 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.grpStop | Profil > Partage (groupes) | Classée d’après le nom du fichier source (public/views-group.js), sans l’avoir lu : H. |  | oui |
| S-2338 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.guestBack | Commun à toutes les pages | Classée d’après le nom du fichier source (public/app.js), sans l’avoir lu : H. |  | oui |
| S-2339 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.guestLogin | Commun à toutes les pages | Classée d’après le nom du fichier source (public/app.js), sans l’avoir lu : H. |  | oui |
| S-2340 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.guestQuit | Paramètres | Classée d’après le nom du fichier source (public/views-settings.js), sans l’avoir lu : H. |  | oui |
| S-2341 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.guestStart | Commun à toutes les pages | Classée d’après le nom du fichier source (public/app.js), sans l’avoir lu : H. |  | oui |
| S-2342 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.guestUpgrade | Commun à toutes les pages | Classée d’après le nom du fichier source (public/app.js), sans l’avoir lu : H. |  | oui |
| S-2343 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.gwKind | Progrès > Objectifs | Classée d’après le nom du fichier source (public/views-goalwizard.js), sans l’avoir lu : H. |  | oui |
| S-2344 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.gwMetric | Progrès > Objectifs | Classée d’après le nom du fichier source (public/views-goalwizard.js), sans l’avoir lu : H. |  | oui |
| S-2345 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.gwSave | Progrès > Objectifs | Classée d’après le nom du fichier source (public/views-goalwizard.js), sans l’avoir lu : H. |  | oui |
| S-2346 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.gwSet | Progrès > Objectifs | Classée d’après le nom du fichier source (public/views-goalwizard.js), sans l’avoir lu : H. |  | oui |
| S-2347 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.gxEdit | Hors écran (contenu du site) | Classée d’après le nom du fichier source (public/content.js), sans l’avoir lu : H. |  | oui |
| S-2348 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.gymBookAll | Séances > Séances prêtes > Ma salle de sport | Classée d’après le nom du fichier source (public/views-gym.js), sans l’avoir lu : H. |  | oui |
| S-2349 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.gymEq | Séances > Séances prêtes > Ma salle de sport | Classée d’après le nom du fichier source (public/views-gym.js), sans l’avoir lu : H. |  | oui |
| S-2350 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.gymGo | Séances > Séances prêtes > Ma salle de sport | Classée d’après le nom du fichier source (public/views-gym.js), sans l’avoir lu : H. |  | oui |
| S-2351 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.gymKeep | Séances > Séances prêtes > Ma salle de sport | Classée d’après le nom du fichier source (public/views-gym.js), sans l’avoir lu : H. |  | oui |
| S-2352 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.gymMachines | Séances > Séances prêtes > Ma salle de sport | Classée d’après le nom du fichier source (public/views-gym.js), sans l’avoir lu : H. |  | oui |
| S-2353 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.gymMf | Séances > Séances prêtes > Ma salle de sport | Classée d’après le nom du fichier source (public/views-gym.js), sans l’avoir lu : H. |  | oui |
| S-2354 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.gymPick | Séances > Séances prêtes > Ma salle de sport | Classée d’après le nom du fichier source (public/views-gym.js), sans l’avoir lu : H. |  | oui |
| S-2355 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.gymPreset | Séances > Séances prêtes > Ma salle de sport | Classée d’après le nom du fichier source (public/views-gym.js), sans l’avoir lu : H. |  | oui |
| S-2356 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.gymReset | Séances > Séances prêtes > Ma salle de sport | Classée d’après le nom du fichier source (public/views-gym.js), sans l’avoir lu : H. |  | oui |
| S-2357 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.gymSet | Séances > Séances prêtes > Ma salle de sport | Classée d’après le nom du fichier source (public/views-gym.js), sans l’avoir lu : H. |  | oui |
| S-2358 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.gymSetup | Séances > Séances prêtes > Ma salle de sport | Classée d’après le nom du fichier source (public/views-gym.js), sans l’avoir lu : H. |  | oui |
| S-2359 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.gymSwap | Séances > Séances prêtes > Ma salle de sport | Classée d’après le nom du fichier source (public/views-gym.js), sans l’avoir lu : H. |  | oui |
| S-2360 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.habitNo | Accueil | Classée d’après le nom du fichier source (public/views-home.js), sans l’avoir lu : H. |  | oui |
| S-2361 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.habitYes | Accueil | Classée d’après le nom du fichier source (public/views-home.js), sans l’avoir lu : H. |  | oui |
| S-2362 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.healthFix | Paramètres > Administration > Modifier le site | Classée d’après le nom du fichier source (public/views-studio.js), sans l’avoir lu : H. |  | oui |
| S-2363 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.hintGo | Commun à toutes les pages | Classée d’après le nom du fichier source (public/nav.js), sans l’avoir lu : H. |  | oui |
| S-2364 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.hintOff | Commun à toutes les pages | Classée d’après le nom du fichier source (public/nav.js), sans l’avoir lu : H. |  | oui |
| S-2365 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.histDel | Progrès | Classée d’après le nom du fichier source (public/views-progress.js), sans l’avoir lu : H. |  | oui |
| S-2366 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.histEdit | Progrès | Classée d’après le nom du fichier source (public/views-progress.js), sans l’avoir lu : H. |  | oui |
| S-2367 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.histOpen | Progrès | Classée d’après le nom du fichier source (public/views-progress.js), sans l’avoir lu : H. |  | oui |
| S-2368 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.histRedo | Progrès | Classée d’après le nom du fichier source (public/views-progress.js), sans l’avoir lu : H. |  | oui |
| S-2369 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.holdAdd | Progrès > Carnet d’escalade | Classée d’après le nom du fichier source (public/views-climb.js), sans l’avoir lu : H. |  | oui |
| S-2370 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.holdType | Progrès > Carnet d’escalade | Classée d’après le nom du fichier source (public/views-climb.js), sans l’avoir lu : H. |  | oui |
| S-2371 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.holdUndo | Progrès > Carnet d’escalade | Classée d’après le nom du fichier source (public/views-climb.js), sans l’avoir lu : H. |  | oui |
| S-2372 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.homeSimple | Accueil | Classée d’après le nom du fichier source (public/views-home.js), sans l’avoir lu : H. |  | oui |
| S-2373 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.hoursCopy | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2374 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.icalCopy | Accueil > Planning | Classée d’après le nom du fichier source (public/views-planning.js), sans l’avoir lu : H. |  | oui |
| S-2375 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.icalOff | Accueil > Planning | Classée d’après le nom du fichier source (public/views-planning.js), sans l’avoir lu : H. |  | oui |
| S-2376 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.icalSelect | Accueil > Planning | Classée d’après le nom du fichier source (public/views-planning.js), sans l’avoir lu : H. |  | oui |
| S-2377 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.iconCreateSave | Paramètres > Administration > Modifier le site > Icône de l’appli | Classée d’après le nom du fichier source (public/app-icons.js), sans l’avoir lu : H. |  | oui |
| S-2378 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.iconCreatorClose | Paramètres > Administration > Modifier le site > Icône de l’appli | Classée d’après le nom du fichier source (public/app-icons.js), sans l’avoir lu : H. |  | oui |
| S-2379 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.iconCreatorStep | Paramètres > Administration > Modifier le site > Icône de l’appli | Classée d’après le nom du fichier source (public/app-icons.js), sans l’avoir lu : H. |  | oui |
| S-2380 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.iconPreset | Paramètres > Administration > Modifier le site > Icône de l’appli | Classée d’après le nom du fichier source (public/app-icons.js), sans l’avoir lu : H. |  | oui |
| S-2381 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.iconSavedDelete | Paramètres > Administration > Modifier le site > Icône de l’appli | Classée d’après le nom du fichier source (public/app-icons.js), sans l’avoir lu : H. |  | oui |
| S-2382 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.iconSavedUse | Paramètres > Administration > Modifier le site > Icône de l’appli | Classée d’après le nom du fichier source (public/app-icons.js), sans l’avoir lu : H. |  | oui |
| S-2383 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.iconUploadAbort | Paramètres > Administration > Modifier le site > Icône de l’appli | Classée d’après le nom du fichier source (public/app-icons.js), sans l’avoir lu : H. |  | oui |
| S-2384 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.ideaPick | Hors écran (contenu du site) | Classée d’après le nom du fichier source (public/content.js), sans l’avoir lu : H. |  | oui |
| S-2385 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.ideaPlaceDel | Hors écran (contenu du site) | Classée d’après le nom du fichier source (public/content.js), sans l’avoir lu : H. |  | oui |
| S-2386 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.ideaVote | Séances > Communauté | Classée d’après le nom du fichier source (public/views-community.js), sans l’avoir lu : H. |  | oui |
| S-2387 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.impSave | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2388 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.impactHide | Accueil | Classée d’après le nom du fichier source (public/views-home.js), sans l’avoir lu : H. |  | oui |
| S-2389 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.importSave | Profil > Mes sports | Classée d’après le nom du fichier source (public/views-sports.js), sans l’avoir lu : H. |  | oui |
| S-2390 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.installCopy | Profil > Mes sports (questionnaire) | Classée d’après le nom du fichier source (public/views-setup.js), sans l’avoir lu : H. |  | oui |
| S-2391 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.installHelp | Profil > Mes sports (questionnaire) | Classée d’après le nom du fichier source (public/views-setup.js), sans l’avoir lu : H. |  | oui |
| S-2392 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.installShare | Profil > Mes sports (questionnaire) | Classée d’après le nom du fichier source (public/views-setup.js), sans l’avoir lu : H. |  | oui |
| S-2393 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.interfaceSet | Paramètres > Affichage | Classée d’après le nom du fichier source (public/views-experience.js), sans l’avoir lu : H. |  | oui |
| S-2394 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.jMore | Progrès | Classée d’après le nom du fichier source (public/views-progress.js), sans l’avoir lu : H. |  | oui |
| S-2395 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.jnoteDel | Progrès | Classée d’après le nom du fichier source (public/views-progress.js), sans l’avoir lu : H. |  | oui |
| S-2396 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.jnoteEdit | Progrès | Classée d’après le nom du fichier source (public/views-progress.js), sans l’avoir lu : H. |  | oui |
| S-2397 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.labDel | Progrès | Classée d’après le nom du fichier source (public/views-progress.js), sans l’avoir lu : H. |  | oui |
| S-2398 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.labDraft | Paramètres > Administration > Modifier le site | Classée d’après le nom du fichier source (public/views-studio.js), sans l’avoir lu : H. |  | oui |
| S-2399 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.labEdit | Progrès | Classée d’après le nom du fichier source (public/views-progress.js), sans l’avoir lu : H. |  | oui |
| S-2400 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.layBack | Paramètres > Affichage > Organiser mes écrans | Classée d’après le nom du fichier source (public/layout.js), sans l’avoir lu : H. |  | oui |
| S-2401 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.layColor | Paramètres > Affichage > Organiser mes écrans | Classée d’après le nom du fichier source (public/layout.js), sans l’avoir lu : H. |  | oui |
| S-2402 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.layEdit | Paramètres > Affichage > Organiser mes écrans | Classée d’après le nom du fichier source (public/layout.js), sans l’avoir lu : H. |  | oui |
| S-2403 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.layEditHome | Accueil | Classée d’après le nom du fichier source (public/views-home.js), sans l’avoir lu : H. |  | oui |
| S-2404 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.laySel | Paramètres > Affichage > Organiser mes écrans | Classée d’après le nom du fichier source (public/layout.js), sans l’avoir lu : H. |  | oui |
| S-2405 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.letterDel | Progrès > Bilans et souvenirs | Classée d’après le nom du fichier source (public/views-story.js), sans l’avoir lu : H. |  | oui |
| S-2406 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.letterRead | Progrès > Bilans et souvenirs | Classée d’après le nom du fichier source (public/views-story.js), sans l’avoir lu : H. |  | oui |
| S-2407 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.libInfoOpt | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2408 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.libKeep | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2409 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.linkAdapt | Commun à toutes les pages | Classée d’après le nom du fichier source (public/app.js), sans l’avoir lu : H. |  | oui |
| S-2410 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.linkClose | Commun à toutes les pages | Classée d’après le nom du fichier source (public/app.js), sans l’avoir lu : H. |  | oui |
| S-2411 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.linkLogin | Commun à toutes les pages | Classée d’après le nom du fichier source (public/app.js), sans l’avoir lu : H. |  | oui |
| S-2412 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.linkPlay | Commun à toutes les pages | Classée d’après le nom du fichier source (public/app.js), sans l’avoir lu : H. |  | oui |
| S-2413 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.linkSave | Commun à toutes les pages | Classée d’après le nom du fichier source (public/app.js), sans l’avoir lu : H. |  | oui |
| S-2414 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.loopClose | Accueil | Classée d’après le nom du fichier source (public/views-home.js), sans l’avoir lu : H. |  | oui |
| S-2415 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.lvlDel | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2416 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.lvlMove | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2417 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.mHistory | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2418 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.maintDisallow | Paramètres > Administration > Personnes et accès > Mode maintenance | Classée d’après le nom du fichier source (public/views-maintenance.js), sans l’avoir lu : H. |  | oui |
| S-2419 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.maintNotify | Paramètres > Administration > Personnes et accès > Mode maintenance | Classée d’après le nom du fichier source (public/views-maintenance.js), sans l’avoir lu : H. |  | oui |
| S-2420 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.maintNotifyCancel | Paramètres > Administration > Personnes et accès > Mode maintenance | Classée d’après le nom du fichier source (public/views-maintenance.js), sans l’avoir lu : H. |  | oui |
| S-2421 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.maintNotifyNow | Paramètres > Administration > Personnes et accès > Mode maintenance | Classée d’après le nom du fichier source (public/views-maintenance.js), sans l’avoir lu : H. |  | oui |
| S-2422 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.maintReload | Paramètres > Administration > Personnes et accès > Mode maintenance | Classée d’après le nom du fichier source (public/views-maintenance.js), sans l’avoir lu : H. |  | oui |
| S-2423 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.maintStop | Paramètres > Administration > Personnes et accès > Mode maintenance | Classée d’après le nom du fichier source (public/views-maintenance.js), sans l’avoir lu : H. |  | oui |
| S-2424 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.mediaDel | Progrès | Classée d’après le nom du fichier source (public/views-progress.js), sans l’avoir lu : H. |  | oui |
| S-2425 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.mediaLink | Progrès | Classée d’après le nom du fichier source (public/views-progress.js), sans l’avoir lu : H. |  | oui |
| S-2426 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.mediaNote | Progrès | Classée d’après le nom du fichier source (public/views-progress.js), sans l’avoir lu : H. |  | oui |
| S-2427 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.mediaView | Progrès | Classée d’après le nom du fichier source (public/views-progress.js), sans l’avoir lu : H. |  | oui |
| S-2428 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.memorySet | Paramètres > Affichage | Classée d’après le nom du fichier source (public/views-experience.js), sans l’avoir lu : H. |  | oui |
| S-2429 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.mergeBack | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2430 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.mergeBest | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2431 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.mergeCoach | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2432 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.mergeGo | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2433 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.mergeOpen | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2434 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.mergeOrder | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2435 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.mergePick | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2436 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.metricArchive | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2437 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.metricEdit | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2438 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.missDrop | Accueil > Planning | Classée d’après le nom du fichier source (public/views-planning.js), sans l’avoir lu : H. |  | oui |
| S-2439 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.missMove | Accueil > Planning | Classée d’après le nom du fichier source (public/views-planning.js), sans l’avoir lu : H. |  | oui |
| S-2440 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.muscleDays | Progrès | Classée d’après le nom du fichier source (public/views-progress.js), sans l’avoir lu : H. |  | oui |
| S-2441 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.navBack | Commun à toutes les pages | Classée d’après le nom du fichier source (public/nav.js), sans l’avoir lu : H. |  | oui |
| S-2442 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.navDrop | Commun à toutes les pages | Classée d’après le nom du fichier source (public/nav.js), sans l’avoir lu : H. |  | oui |
| S-2443 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.notDone | Accueil | Classée d’après le nom du fichier source (public/views-home.js), sans l’avoir lu : H. |  | oui |
| S-2444 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.notifAllSeen | En-tête > Notifications | Classée d’après le nom du fichier source (public/inbox.js), sans l’avoir lu : H. |  | oui |
| S-2445 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.npGo | Accueil | Classée d’après le nom du fichier source (public/views-home.js), sans l’avoir lu : H. |  | oui |
| S-2446 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.npSet | Accueil | Classée d’après le nom du fichier source (public/views-home.js), sans l’avoir lu : H. |  | oui |
| S-2447 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.pDiscard | Lecteur de séance (plein écran, inchangé) | Classée d’après le nom du fichier source ((non définie)), sans l’avoir lu : H. |  | oui |
| S-2448 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.pHands | Lecteur de séance (plein écran, inchangé) | Classée d’après le nom du fichier source ((non définie)), sans l’avoir lu : H. |  | oui |
| S-2449 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.pHr | Lecteur de séance (plein écran, inchangé) | Classée d’après le nom du fichier source ((non définie)), sans l’avoir lu : H. |  | oui |
| S-2450 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.pHurt | Lecteur de séance (plein écran, inchangé) | Classée d’après le nom du fichier source ((non définie)), sans l’avoir lu : H. |  | oui |
| S-2451 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.pHurtStop | Lecteur de séance (plein écran, inchangé) | Classée d’après le nom du fichier source ((non définie)), sans l’avoir lu : H. |  | oui |
| S-2452 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.pHurtZone | Lecteur de séance (plein écran, inchangé) | Classée d’après le nom du fichier source ((non définie)), sans l’avoir lu : H. |  | oui |
| S-2453 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.pNote | Lecteur de séance (plein écran, inchangé) | Classée d’après le nom du fichier source ((non définie)), sans l’avoir lu : H. |  | oui |
| S-2454 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.pRed | Lecteur de séance (plein écran, inchangé) | Classée d’après le nom du fichier source ((non définie)), sans l’avoir lu : H. |  | oui |
| S-2455 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.pResume | Lecteur de séance (plein écran, inchangé) | Classée d’après le nom du fichier source (public/player.js), sans l’avoir lu : H. |  | oui |
| S-2456 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.pResumeDrop | Lecteur de séance (plein écran, inchangé) | Classée d’après le nom du fichier source (public/player.js), sans l’avoir lu : H. |  | oui |
| S-2457 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.pSave | Lecteur de séance (plein écran, inchangé) | Classée d’après le nom du fichier source ((non définie)), sans l’avoir lu : H. |  | oui |
| S-2458 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.pSetup | Lecteur de séance (plein écran, inchangé) | Classée d’après le nom du fichier source ((non définie)), sans l’avoir lu : H. |  | oui |
| S-2459 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.pSkipWarm | Lecteur de séance (plein écran, inchangé) | Classée d’après le nom du fichier source ((non définie)), sans l’avoir lu : H. |  | oui |
| S-2460 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.pSwap | Lecteur de séance (plein écran, inchangé) | Classée d’après le nom du fichier source ((non définie)), sans l’avoir lu : H. |  | oui |
| S-2461 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.pSwapTo | Lecteur de séance (plein écran, inchangé) | Classée d’après le nom du fichier source ((non définie)), sans l’avoir lu : H. |  | oui |
| S-2462 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.pTime | Lecteur de séance (plein écran, inchangé) | Classée d’après le nom du fichier source ((non définie)), sans l’avoir lu : H. |  | oui |
| S-2463 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.pTimeGo | Lecteur de séance (plein écran, inchangé) | Classée d’après le nom du fichier source ((non définie)), sans l’avoir lu : H. |  | oui |
| S-2464 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.painDel | Accueil > Forme du jour | Classée d’après le nom du fichier source (public/views-forme.js), sans l’avoir lu : H. |  | oui |
| S-2465 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.painHealed | Accueil > Forme du jour | Classée d’après le nom du fichier source (public/views-forme.js), sans l’avoir lu : H. |  | oui |
| S-2466 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.painTap | Accueil > Forme du jour | Classée d’après le nom du fichier source (public/views-forme.js), sans l’avoir lu : H. |  | oui |
| S-2467 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.painZone | Accueil > Forme du jour | Classée d’après le nom du fichier source (public/views-forme.js), sans l’avoir lu : H. |  | oui |
| S-2468 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.partAdd | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2469 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.partOpts | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2470 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.partReorder | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2471 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.pathSeance | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2472 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.pauseEnd | Accueil > Planning | Classée d’après le nom du fichier source (public/views-planning.js), sans l’avoir lu : H. |  | oui |
| S-2473 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.perfDel | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2474 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.perfEdit | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2475 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.persDel | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2476 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.persEdit | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2477 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.persInfo | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2478 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.persShare | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2479 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.photoCompare | Progrès > Bilans et souvenirs | Classée d’après le nom du fichier source (public/views-story.js), sans l’avoir lu : H. |  | oui |
| S-2480 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.photoDel | Progrès > Carnet d’escalade | Classée d’après le nom du fichier source (public/views-climb.js), sans l’avoir lu : H. |  | oui |
| S-2481 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.photoFilter | Progrès > Bilans et souvenirs | Classée d’après le nom du fichier source (public/views-story.js), sans l’avoir lu : H. |  | oui |
| S-2482 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.photoPick | Progrès > Bilans et souvenirs | Classée d’après le nom du fichier source (public/views-story.js), sans l’avoir lu : H. |  | oui |
| S-2483 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.photoShow | Progrès > Bilans et souvenirs | Classée d’après le nom du fichier source (public/views-story.js), sans l’avoir lu : H. |  | oui |
| S-2484 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.pickAim | Hors écran (contenu du site) | Classée d’après le nom du fichier source (public/content.js), sans l’avoir lu : H. |  | oui |
| S-2485 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.pickCancel | Hors écran (contenu du site) | Classée d’après le nom du fichier source (public/content.js), sans l’avoir lu : H. |  | oui |
| S-2486 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.pickNav | Hors écran (contenu du site) | Classée d’après le nom du fichier source (public/content.js), sans l’avoir lu : H. |  | oui |
| S-2487 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.pickOk | Hors écran (contenu du site) | Classée d’après le nom du fichier source (public/content.js), sans l’avoir lu : H. |  | oui |
| S-2488 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.pickOther | Hors écran (contenu du site) | Classée d’après le nom du fichier source (public/content.js), sans l’avoir lu : H. |  | oui |
| S-2489 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.pjGrade | Progrès > Carnet d’escalade | Classée d’après le nom du fichier source (public/views-climb.js), sans l’avoir lu : H. |  | oui |
| S-2490 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.pjKind | Progrès > Carnet d’escalade | Classée d’après le nom du fichier source (public/views-climb.js), sans l’avoir lu : H. |  | oui |
| S-2491 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.pjSave | Progrès > Carnet d’escalade | Classée d’après le nom du fichier source (public/views-climb.js), sans l’avoir lu : H. |  | oui |
| S-2492 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.placeBack | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2493 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.placeLog | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2494 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.placeOpen | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2495 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.placeTrain | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2496 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.planSeance | Accueil | Classée d’après le nom du fichier source (public/views-home.js), sans l’avoir lu : H. |  | oui |
| S-2497 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.play | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2498 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.prefSet | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2499 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.prio | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2500 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.progClose | Séances (programme) | Classée d’après le nom du fichier source (public/views-program.js), sans l’avoir lu : H. |  | oui |
| S-2501 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.progDetails | Progrès | Classée d’après le nom du fichier source (public/views-progress.js), sans l’avoir lu : H. |  | oui |
| S-2502 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.progGo | Séances (programme) | Classée d’après le nom du fichier source (public/views-program.js), sans l’avoir lu : H. |  | oui |
| S-2503 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.progOpen | Séances (programme) | Classée d’après le nom du fichier source (public/views-program.js), sans l’avoir lu : H. |  | oui |
| S-2504 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.progPlay | Séances (programme) | Classée d’après le nom du fichier source (public/views-program.js), sans l’avoir lu : H. |  | oui |
| S-2505 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.progRecalc | Accueil > Planning | Classée d’après le nom du fichier source (public/views-planning.js), sans l’avoir lu : H. |  | oui |
| S-2506 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.progShift | Séances (programme) | Classée d’après le nom du fichier source (public/views-program.js), sans l’avoir lu : H. |  | oui |
| S-2507 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.progSimple | Progrès | Classée d’après le nom du fichier source (public/views-progress.js), sans l’avoir lu : H. |  | oui |
| S-2508 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.progressPhotoDel | Progrès > Bilans et souvenirs | Classée d’après le nom du fichier source (public/views-story.js), sans l’avoir lu : H. |  | oui |
| S-2509 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.projArchive | Progrès > Carnet d’escalade | Classée d’après le nom du fichier source (public/views-climb.js), sans l’avoir lu : H. |  | oui |
| S-2510 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.projDel | Progrès > Carnet d’escalade | Classée d’après le nom du fichier source (public/views-climb.js), sans l’avoir lu : H. |  | oui |
| S-2511 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.projDone | Progrès > Carnet d’escalade | Classée d’après le nom du fichier source (public/views-climb.js), sans l’avoir lu : H. |  | oui |
| S-2512 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.projOpen | Progrès > Carnet d’escalade | Classée d’après le nom du fichier source (public/views-climb.js), sans l’avoir lu : H. |  | oui |
| S-2513 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.projSecAdd | Progrès > Carnet d’escalade | Classée d’après le nom du fichier source (public/views-climb.js), sans l’avoir lu : H. |  | oui |
| S-2514 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.projTrain | Progrès > Carnet d’escalade | Classée d’après le nom du fichier source (public/views-climb.js), sans l’avoir lu : H. |  | oui |
| S-2515 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.projTry | Progrès > Carnet d’escalade | Classée d’après le nom du fichier source (public/views-climb.js), sans l’avoir lu : H. |  | oui |
| S-2516 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.projWhy | Progrès > Carnet d’escalade | Classée d’après le nom du fichier source (public/views-climb.js), sans l’avoir lu : H. |  | oui |
| S-2517 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.propBack | Hors écran (contenu du site) | Classée d’après le nom du fichier source (public/content.js), sans l’avoir lu : H. |  | oui |
| S-2518 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.propDo | Paramètres | Classée d’après le nom du fichier source (public/views-settings.js), sans l’avoir lu : H. |  | oui |
| S-2519 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.propEditPlace | Hors écran (contenu du site) | Classée d’après le nom du fichier source (public/content.js), sans l’avoir lu : H. |  | oui |
| S-2520 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.propOpen | Hors écran (contenu du site) | Classée d’après le nom du fichier source (public/content.js), sans l’avoir lu : H. |  | oui |
| S-2521 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.propSee | Hors écran (contenu du site) | Classée d’après le nom du fichier source (public/content.js), sans l’avoir lu : H. |  | oui |
| S-2522 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.propose | Hors écran (contenu du site) | Classée d’après le nom du fichier source (public/content.js), sans l’avoir lu : H. |  | oui |
| S-2523 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.pubCopy | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2524 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.pubDel | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2525 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.pubGlobal | Hors écran (contenu du site) | Classée d’après le nom du fichier source (public/content.js), sans l’avoir lu : H. |  | oui |
| S-2526 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.pubLogin | Commun à toutes les pages | Classée d’après le nom du fichier source (public/app.js), sans l’avoir lu : H. |  | oui |
| S-2527 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.pubView | Commun à toutes les pages | Classée d’après le nom du fichier source (public/app.js), sans l’avoir lu : H. |  | oui |
| S-2528 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.pwDay | Séances (programme) | Classée d’après le nom du fichier source (public/views-program.js), sans l’avoir lu : H. |  | oui |
| S-2529 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.pwSave | Séances (programme) | Classée d’après le nom du fichier source (public/views-program.js), sans l’avoir lu : H. |  | oui |
| S-2530 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.pwSet | Séances (programme) | Classée d’après le nom du fichier source (public/views-program.js), sans l’avoir lu : H. |  | oui |
| S-2531 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.qAns | Lecteur de séance (plein écran, inchangé) | Classée d’après le nom du fichier source ((non définie)), sans l’avoir lu : H. |  | oui |
| S-2532 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.qAnswer | Profil > Mes sports (questionnaire) | Classée d’après le nom du fichier source (public/views-setup.js), sans l’avoir lu : H. |  | oui |
| S-2533 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.qDiff | Lecteur de séance (plein écran, inchangé) | Classée d’après le nom du fichier source ((non définie)), sans l’avoir lu : H. |  | oui |
| S-2534 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.qFelt | Lecteur de séance (plein écran, inchangé) | Classée d’après le nom du fichier source ((non définie)), sans l’avoir lu : H. |  | oui |
| S-2535 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.qLater | Profil > Mes sports (questionnaire) | Classée d’après le nom du fichier source (public/views-setup.js), sans l’avoir lu : H. |  | oui |
| S-2536 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.qLike | Lecteur de séance (plein écran, inchangé) | Classée d’après le nom du fichier source ((non définie)), sans l’avoir lu : H. |  | oui |
| S-2537 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.qPick | Lecteur de séance (plein écran, inchangé) | Classée d’après le nom du fichier source ((non définie)), sans l’avoir lu : H. |  | oui |
| S-2538 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.quickRemove | Accueil > Planning | Classée d’après le nom du fichier source (public/views-agenda.js), sans l’avoir lu : H. |  | oui |
| S-2539 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.quickRestore | Accueil > Planning | Classée d’après le nom du fichier source (public/views-agenda.js), sans l’avoir lu : H. |  | oui |
| S-2540 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.recapOpen | Progrès > Bilans et souvenirs | Classée d’après le nom du fichier source (public/views-motiv.js), sans l’avoir lu : H. |  | oui |
| S-2541 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.recapSave | Progrès > Bilans et souvenirs | Classée d’après le nom du fichier source (public/views-motiv.js), sans l’avoir lu : H. |  | oui |
| S-2542 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.recapShare | Progrès > Bilans et souvenirs | Classée d’après le nom du fichier source (public/views-motiv.js), sans l’avoir lu : H. |  | oui |
| S-2543 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.reinstallDone | Profil > Mes sports (questionnaire) | Classée d’après le nom du fichier source (public/views-setup.js), sans l’avoir lu : H. |  | oui |
| S-2544 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.remCheck | Paramètres > Notifications | Classée d’après le nom du fichier source (public/reminders.js), sans l’avoir lu : H. |  | oui |
| S-2545 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.remDay | Paramètres > Notifications | Classée d’après le nom du fichier source (public/reminders.js), sans l’avoir lu : H. |  | oui |
| S-2546 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.remTest | Paramètres > Notifications | Classée d’après le nom du fichier source (public/reminders.js), sans l’avoir lu : H. |  | oui |
| S-2547 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.reviewHide | Accueil > Planning | Classée d’après le nom du fichier source (public/views-planning.js), sans l’avoir lu : H. |  | oui |
| S-2548 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.rmPick | Profil > Mes sports | Classée d’après le nom du fichier source (public/views-sports.js), sans l’avoir lu : H. |  | oui |
| S-2549 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.roDel | Séances > Mes séances (routines) | Classée d’après le nom du fichier source (public/views-routines.js), sans l’avoir lu : H. |  | oui |
| S-2550 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.roEdit | Séances > Mes séances (routines) | Classée d’après le nom du fichier source (public/views-routines.js), sans l’avoir lu : H. |  | oui |
| S-2551 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.roPreset | Séances > Mes séances (routines) | Classée d’après le nom du fichier source (public/views-routines.js), sans l’avoir lu : H. |  | oui |
| S-2552 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.sArchive | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2553 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.sDup | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2554 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.sEquip | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2555 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.sPublish | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2556 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.sPublishDo | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2557 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.sTemplate | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2558 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.sText | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2559 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.sWhy | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2560 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.scopePick | Hors écran (contenu du site) | Classée d’après le nom du fichier source (public/content.js), sans l’avoir lu : H. |  | oui |
| S-2561 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.seanceToCatalog | Hors écran (contenu du site) | Classée d’après le nom du fichier source (public/content.js), sans l’avoir lu : H. |  | oui |
| S-2562 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.searchOpen | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2563 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.seasonClose | Progrès > Bilans et souvenirs | Classée d’après le nom du fichier source (public/views-story.js), sans l’avoir lu : H. |  | oui |
| S-2564 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.seasonStop | Progrès > Bilans et souvenirs | Classée d’après le nom du fichier source (public/views-story.js), sans l’avoir lu : H. |  | oui |
| S-2565 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.selAll | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2566 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.selApply | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2567 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.selArchive | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2568 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.selBulk | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2569 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.selEnd | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2570 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.selMerge | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2571 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.selStart | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2572 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.selTog | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2573 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.setBloc | Profil > Mes sports (questionnaire) | Classée d’après le nom du fichier source (public/views-setup.js), sans l’avoir lu : H. |  | oui |
| S-2574 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.setBody | Profil > Mes sports (questionnaire) | Classée d’après le nom du fichier source (public/views-setup.js), sans l’avoir lu : H. |  | oui |
| S-2575 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.setNsp | Profil > Mes sports (questionnaire) | Classée d’après le nom du fichier source (public/views-setup.js), sans l’avoir lu : H. |  | oui |
| S-2576 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.setupBilan | Profil > Mes sports (questionnaire) | Classée d’après le nom du fichier source (public/views-setup.js), sans l’avoir lu : H. |  | oui |
| S-2577 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.setupFinish | Profil > Mes sports (questionnaire) | Classée d’après le nom du fichier source (public/views-setup.js), sans l’avoir lu : H. |  | oui |
| S-2578 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.setupPrev | Profil > Mes sports (questionnaire) | Classée d’après le nom du fichier source (public/views-setup.js), sans l’avoir lu : H. |  | oui |
| S-2579 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.setupSkip | Profil > Mes sports (questionnaire) | Classée d’après le nom du fichier source (public/views-setup.js), sans l’avoir lu : H. |  | oui |
| S-2580 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.setupThanks | Profil > Mes sports (questionnaire) | Classée d’après le nom du fichier source (public/views-setup.js), sans l’avoir lu : H. |  | oui |
| S-2581 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.sfDrop | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2582 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.sfForm | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2583 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.shCopy | Séances > Communauté (liens partagés) | Classée d’après le nom du fichier source (public/share.js), sans l’avoir lu : H. |  | oui |
| S-2584 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.shNative | Séances > Communauté (liens partagés) | Classée d’après le nom du fichier source (public/share.js), sans l’avoir lu : H. |  | oui |
| S-2585 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.shShow | Séances > Communauté (liens partagés) | Classée d’après le nom du fichier source (public/share.js), sans l’avoir lu : H. |  | oui |
| S-2586 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.shareAppCopy | Paramètres | Classée d’après le nom du fichier source (public/views-settings.js), sans l’avoir lu : H. |  | oui |
| S-2587 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.shareAppNative | Paramètres | Classée d’après le nom du fichier source (public/views-settings.js), sans l’avoir lu : H. |  | oui |
| S-2588 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.shareAppSave | Paramètres | Classée d’après le nom du fichier source (public/views-settings.js), sans l’avoir lu : H. |  | oui |
| S-2589 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.sharedCancel | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2590 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.sharedSave | Séances | Classée d’après le nom du fichier source (public/views-library.js), sans l’avoir lu : H. |  | oui |
| S-2591 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.shotAsk | Paramètres > Aide et nouveautés > Signaler un bug | Classée d’après le nom du fichier source (public/shots.js), sans l’avoir lu : H. |  | oui |
| S-2592 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.shotDrop | Paramètres > Aide et nouveautés > Signaler un bug | Classée d’après le nom du fichier source (public/shots.js), sans l’avoir lu : H. |  | oui |
| S-2593 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.slotDel | Accueil > Planning | Classée d’après le nom du fichier source (public/views-planning.js), sans l’avoir lu : H. |  | oui |
| S-2594 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.slotEdit | Accueil > Planning | Classée d’après le nom du fichier source (public/views-planning.js), sans l’avoir lu : H. |  | oui |
| S-2595 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.slotsClear | Accueil > Planning | Classée d’après le nom du fichier source (public/views-planning.js), sans l’avoir lu : H. |  | oui |
| S-2596 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.socFollow | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2597 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.socReload | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2598 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.socRespond | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2599 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.socUnfollow | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2600 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.srcHide | Hors écran (contenu du site) | Classée d’après le nom du fichier source (public/content.js), sans l’avoir lu : H. |  | oui |
| S-2601 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.stPlay | Séances > Séances prêtes > Étirements | Classée d’après le nom du fichier source (public/views-stretch.js), sans l’avoir lu : H. |  | oui |
| S-2602 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.stPlayPlan | Séances > Séances prêtes > Étirements | Classée d’après le nom du fichier source (public/views-stretch.js), sans l’avoir lu : H. |  | oui |
| S-2603 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.stPrepare | Séances > Séances prêtes > Étirements | Classée d’après le nom du fichier source (public/views-stretch.js), sans l’avoir lu : H. |  | oui |
| S-2604 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.stQuizPick | Séances > Séances prêtes > Étirements | Classée d’après le nom du fichier source (public/views-stretch.js), sans l’avoir lu : H. |  | oui |
| S-2605 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.stQuizWhen | Séances > Séances prêtes > Étirements | Classée d’après le nom du fichier source (public/views-stretch.js), sans l’avoir lu : H. |  | oui |
| S-2606 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.stSave | Séances > Séances prêtes > Étirements | Classée d’après le nom du fichier source (public/views-stretch.js), sans l’avoir lu : H. |  | oui |
| S-2607 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.stUnlink | Séances > Séances prêtes > Étirements | Classée d’après le nom du fichier source (public/views-stretch.js), sans l’avoir lu : H. |  | oui |
| S-2608 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.startHide | Commun à toutes les pages | Classée d’après le nom du fichier source (public/start.js), sans l’avoir lu : H. |  | oui |
| S-2609 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.stravaConnect | Paramètres > Données > Applications connectées | Classée d’après le nom du fichier source (public/views-integrations.js), sans l’avoir lu : H. |  | oui |
| S-2610 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.stravaDisconnect | Paramètres > Données > Applications connectées | Classée d’après le nom du fichier source (public/views-integrations.js), sans l’avoir lu : H. |  | oui |
| S-2611 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.stravaImport | Paramètres > Données > Applications connectées | Classée d’après le nom du fichier source (public/views-integrations.js), sans l’avoir lu : H. |  | oui |
| S-2612 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.stravaPreview | Paramètres > Données > Applications connectées | Classée d’après le nom du fichier source (public/views-integrations.js), sans l’avoir lu : H. |  | oui |
| S-2613 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.studioCheck | Paramètres > Administration > Modifier le site | Classée d’après le nom du fichier source (public/views-studio.js), sans l’avoir lu : H. |  | oui |
| S-2614 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.studioDiscard | Paramètres > Administration > Modifier le site | Classée d’après le nom du fichier source (public/views-studio.js), sans l’avoir lu : H. |  | oui |
| S-2615 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.studioEdit | Paramètres > Administration > Modifier le site | Classée d’après le nom du fichier source (public/views-studio.js), sans l’avoir lu : H. |  | oui |
| S-2616 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.studioOpen | Paramètres > Administration > Modifier le site | Classée d’après le nom du fichier source (public/views-studio.js), sans l’avoir lu : H. |  | oui |
| S-2617 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.studioPublish | Paramètres > Administration > Modifier le site | Classée d’après le nom du fichier source (public/views-studio.js), sans l’avoir lu : H. |  | oui |
| S-2618 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.studioRollback | Paramètres > Administration > Modifier le site | Classée d’après le nom du fichier source (public/views-studio.js), sans l’avoir lu : H. |  | oui |
| S-2619 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.studioTools | Paramètres > Administration > Modifier le site | Classée d’après le nom du fichier source (public/views-studio.js), sans l’avoir lu : H. |  | oui |
| S-2620 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.studioVersions | Paramètres > Administration > Modifier le site | Classée d’après le nom du fichier source (public/views-studio.js), sans l’avoir lu : H. |  | oui |
| S-2621 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.styleArchive | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2622 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.styleEdit | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2623 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.styleTrain | Profil > Mes sports | Classée d’après le nom du fichier source (public/views-sports.js), sans l’avoir lu : H. |  | oui |
| S-2624 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.sumKind | Progrès | Classée d’après le nom du fichier source (public/views-progress.js), sans l’avoir lu : H. |  | oui |
| S-2625 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.sysArchive | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2626 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.sysDelete | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2627 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.sysEdit | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2628 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.sysFromTpl | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2629 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.tabsReset | Hors écran (contenu du site) | Classée d’après le nom du fichier source (public/content.js), sans l’avoir lu : H. |  | oui |
| S-2630 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.textModeOff | Hors écran (contenu du site) | Classée d’après le nom du fichier source (public/content.js), sans l’avoir lu : H. |  | oui |
| S-2631 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.textReset | Hors écran (contenu du site) | Classée d’après le nom du fichier source (public/content.js), sans l’avoir lu : H. |  | oui |
| S-2632 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.timerFinish | Accueil > Chrono et minuteur | Classée d’après le nom du fichier source (public/timer.js), sans l’avoir lu : H. |  | oui |
| S-2633 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.timerLap | Accueil > Chrono et minuteur | Classée d’après le nom du fichier source (public/timer.js), sans l’avoir lu : H. |  | oui |
| S-2634 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.timerMine | Accueil > Chrono et minuteur | Classée d’après le nom du fichier source (public/timer.js), sans l’avoir lu : H. |  | oui |
| S-2635 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.timerMineDel | Accueil > Chrono et minuteur | Classée d’après le nom du fichier source (public/timer.js), sans l’avoir lu : H. |  | oui |
| S-2636 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.timerPause | Accueil > Chrono et minuteur | Classée d’après le nom du fichier source (public/timer.js), sans l’avoir lu : H. |  | oui |
| S-2637 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.timerPreset | Accueil > Chrono et minuteur | Classée d’après le nom du fichier source (public/timer.js), sans l’avoir lu : H. |  | oui |
| S-2638 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.timerRound | Accueil > Chrono et minuteur | Classée d’après le nom du fichier source (public/timer.js), sans l’avoir lu : H. |  | oui |
| S-2639 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.timerSave | Accueil > Chrono et minuteur | Classée d’après le nom du fichier source (public/timer.js), sans l’avoir lu : H. |  | oui |
| S-2640 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.timerSkip | Accueil > Chrono et minuteur | Classée d’après le nom du fichier source (public/timer.js), sans l’avoir lu : H. |  | oui |
| S-2641 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.timerStop | Accueil > Chrono et minuteur | Classée d’après le nom du fichier source (public/timer.js), sans l’avoir lu : H. |  | oui |
| S-2642 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.todayGoal | Accueil | Classée d’après le nom du fichier source (public/views-home.js), sans l’avoir lu : H. |  | oui |
| S-2643 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.topProgram | Accueil | Classée d’après le nom du fichier source (public/views-home.js), sans l’avoir lu : H. |  | oui |
| S-2644 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.tourEnd | Paramètres > Aide et nouveautés (visite guidée) | Classée d’après le nom du fichier source (public/tour.js), sans l’avoir lu : H. |  | oui |
| S-2645 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.tourNext | Paramètres > Aide et nouveautés (visite guidée) | Classée d’après le nom du fichier source (public/tour.js), sans l’avoir lu : H. |  | oui |
| S-2646 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.tourPrev | Paramètres > Aide et nouveautés (visite guidée) | Classée d’après le nom du fichier source (public/tour.js), sans l’avoir lu : H. |  | oui |
| S-2647 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.tourStart | Profil > Mes sports (questionnaire) | Classée d’après le nom du fichier source (public/views-setup.js), sans l’avoir lu : H. |  | oui |
| S-2648 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.updLater | Commun à toutes les pages | Classée d’après le nom du fichier source (public/app.js), sans l’avoir lu : H. |  | oui |
| S-2649 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.updNow | Commun à toutes les pages | Classée d’après le nom du fichier source (public/app.js), sans l’avoir lu : H. |  | oui |
| S-2650 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.updSeen | Commun à toutes les pages | Classée d’après le nom du fichier source (public/app.js), sans l’avoir lu : H. |  | oui |
| S-2651 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.updWhat | Commun à toutes les pages | Classée d’après le nom du fichier source (public/app.js), sans l’avoir lu : H. |  | oui |
| S-2652 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.userAccess | Paramètres | Classée d’après le nom du fichier source (public/views-settings.js), sans l’avoir lu : H. |  | oui |
| S-2653 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.userPw | Paramètres | Classée d’après le nom du fichier source (public/views-settings.js), sans l’avoir lu : H. |  | oui |
| S-2654 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.userRename | Paramètres | Classée d’après le nom du fichier source (public/views-settings.js), sans l’avoir lu : H. |  | oui |
| S-2655 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.userRole | Paramètres | Classée d’après le nom du fichier source (public/views-settings.js), sans l’avoir lu : H. |  | oui |
| S-2656 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.userRoleTog | Paramètres | Classée d’après le nom du fichier source (public/views-settings.js), sans l’avoir lu : H. |  | oui |
| S-2657 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.userRoles | Paramètres | Classée d’après le nom du fichier source (public/views-settings.js), sans l’avoir lu : H. |  | oui |
| S-2658 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.userRolesSave | Paramètres | Classée d’après le nom du fichier source (public/views-settings.js), sans l’avoir lu : H. |  | oui |
| S-2659 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.verDiff | Paramètres > Administration > Modifier le site | Classée d’après le nom du fichier source (public/views-studio.js), sans l’avoir lu : H. |  | oui |
| S-2660 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.verRestore | Paramètres > Administration > Modifier le site | Classée d’après le nom du fichier source (public/views-studio.js), sans l’avoir lu : H. |  | oui |
| S-2661 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.whatN | Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran) | Classée d’après le nom du fichier source (public/views-profile.js), sans l’avoir lu : H. |  | oui |
| S-2662 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.wishStart | Profil > Mes sports | Classée d’après le nom du fichier source (public/views-sports.js), sans l’avoir lu : H. |  | oui |
| S-2663 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.xpGo | Accueil > Séance express | Classée d’après le nom du fichier source (public/views-express.js), sans l’avoir lu : H. |  | oui |
| S-2664 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.xpRedo | Accueil > Séance express | Classée d’après le nom du fichier source (public/views-express.js), sans l’avoir lu : H. |  | oui |
| S-2665 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.xpSet | Accueil > Séance express | Classée d’après le nom du fichier source (public/views-express.js), sans l’avoir lu : H. |  | oui |
| S-2666 | Action non vue à l'écran | (nécessite des données ou un état particulier) | ACT.yearPrint | Progrès > Bilans et souvenirs | Classée d’après le nom du fichier source (public/views-story.js), sans l’avoir lu : H. |  | oui |
| S-2667 | Texte important | #/home | Salut InventaireV1 | Accueil | Suit son écran. |  | non |
| S-2668 | Texte important | #/home | ⚡ Séance express? | Accueil | Suit son écran. |  | non |
| S-2669 | Texte important | #/home | Créer ma séance? | Accueil | Suit son écran. |  | non |
| S-2670 | Texte important | #/progress | Progrès | Progrès | Suit son écran. |  | non |
| S-2671 | Texte important | #/progress | Ta progression commence ici | Progrès | Suit son écran. |  | non |
| S-2672 | Texte important | #/progress | 🌟 Mon parcours? | Progrès | Suit son écran. |  | non |
| S-2673 | Texte important | #/progress | Ce que tes séances ont changé : régularité, volume, records et ce qui progresse  | Progrès | Suit son écran. |  | non |
| S-2674 | Texte important | #/library | Séances | Séances | Suit son écran. |  | non |
| S-2675 | Texte important | #/library | Créer une séance, retrouver les tiennes, ou en prendre une toute prête. | Séances | Suit son écran. |  | non |
| S-2676 | Texte important | #/profile | Profil | Profil | Suit son écran. |  | non |
| S-2677 | Texte important | #/profile | 🧠 Ce que l’app a compris | Profil | Suit son écran. |  | non |
| S-2678 | Texte important | #/settings | Paramètres | Paramètres | Suit son écran. |  | non |
| S-2679 | Texte important | #/settings | InventaireV1 · administrateur | Paramètres | Suit son écran. |  | non |
| S-2680 | Texte important | #/progress/history | 📝 Journal | Progrès > Journal | Suit son écran. |  | non |
| S-2681 | Texte important | #/progress/records | 🏆 Records et mesures | Progrès > Records, mesures et tests | Suit son écran. |  | non |
| S-2682 | Texte important | #/progress/records | Tes chiffres : records, résultats de tests et mesures. Note un résultat quand tu | Progrès > Records, mesures et tests | Suit son écran. |  | non |
| S-2683 | Texte important | #/progress/analyses | 🔍 Tendances et diagnostics | Progrès > Analyse > Tendances et diagnostics | Suit son écran. |  | non |
| S-2684 | Texte important | #/progress/analyses | 🔍 Diagnostics | Progrès > Analyse > Tendances et diagnostics | Suit son écran. |  | non |
| S-2685 | Texte important | #/progress/analyses | 🧩 Peu travaillé ces 30 jours | Progrès > Analyse > Tendances et diagnostics | Suit son écran. |  | non |
| S-2686 | Texte important | #/progress/lab | 🧪 Lab | Progrès > Analyse > Lab (expériences) | Suit son écran. |  | non |
| S-2687 | Texte important | #/home/cal | 📅 Planning | Accueil > Planning | Suit son écran. |  | non |
| S-2688 | Texte important | #/home/cal | Ce mois-ci | Accueil > Planning | Suit son écran. |  | non |
| S-2689 | Texte important | #/home/cal | Touche un jour pour planifier une séance (avec son heure) ou un événement import | Accueil > Planning | Suit son écran. |  | non |
| S-2690 | Texte important | #/home/setup | Quels sports pratiques-tu ? | Accueil > Compléter mon profil sportif (rappel) ; même fonction que Profil > Mes sports | Suit son écran. |  | non |
| S-2691 | Texte important | #/library/seances | 📋 Mes séances | Séances > Mes séances | Suit son écran. |  | non |
| S-2692 | Texte important | #/library/common | 🌍 Bibliothèque commune | Séances > Communauté > Bibliothèque commune | Suit son écran. |  | non |
| S-2693 | Texte important | #/library/import | Coller un texte | Séances > Créer > Coller un texte | Suit son écran. |  | non |
| S-2694 | Texte important | #/library/generate | 🎯 Séance sur mesure | Séances > Créer > Séance sur mesure | Suit son écran. |  | non |
| S-2695 | Texte important | #/library/climbplan | ✨ Créer une séance | Séances > Créer > Je règle chaque étape | Suit son écran. |  | non |
| S-2696 | Texte important | #/library/stretch | 🧘 Étirements | Séances > Séances prêtes > Étirements | Suit son écran. |  | non |
| S-2697 | Texte important | #/library/search | 🔍 Rechercher | Séances > Exercices > Rechercher | Suit son écran. |  | non |
| S-2698 | Texte important | #/library/best | 🏆 Top exercices pour toi | Séances > Exercices > Top exercices pour toi | Suit son écran. |  | non |
| S-2699 | Texte important | #/library/catalog | 📖 Carnet de séances | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-2700 | Texte important | #/library/catalog | 🧗 Escalade — bloc | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-2701 | Texte important | #/library/catalog | 🧗‍♂️ Escalade — voie | Séances > Séances prêtes > Carnet de séances | Suit son écran. |  | non |
| S-2702 | Texte important | #/library/moments | 🧩 Mes phases | Séances > Mes phases | Suit son écran. |  | non |
| S-2703 | Texte important | #/profile/memory | 🧠 Mémoire d’entraînement | Profil > Ce que l’app a compris > Mémoire d’entraînement | Suit son écran. |  | non |
| S-2704 | Texte important | #/profile/memory | Ce que l’app a compris | Profil > Ce que l’app a compris > Mémoire d’entraînement | Suit son écran. |  | non |
| S-2705 | Texte important | #/profile/bilan | 🩺 Mon bilan physique | Progrès > Records, mesures et tests > Mon bilan physique | Suit son écran. |  | non |
| S-2706 | Texte important | #/profile/bilan | Ce que l’app sait de toi | Progrès > Records, mesures et tests > Mon bilan physique | Suit son écran. |  | non |
| S-2707 | Texte important | #/profile/bilan | 🙂 Rester en forme | Progrès > Records, mesures et tests > Mon bilan physique | Suit son écran. |  | non |
| S-2708 | Texte important | #/profile/analyse | 🔎 Mon analyse | Progrès > Analyse (page d’entrée du groupe) | Suit son écran. |  | non |
| S-2709 | Texte important | #/profile/body | 🫀 Mon corps et mes préférences | Profil > Mon corps et mes préférences | Suit son écran. |  | non |
| S-2710 | Texte important | #/profile/body | ⚖️ Mon poids | Profil > Mon corps et mes préférences | Suit son écran. |  | non |
| S-2711 | Texte important | #/profile/body | 📊 Composition et mensurations | Profil > Mon corps et mes préférences | Suit son écran. |  | non |
| S-2712 | Texte important | #/profile/understand | 🔎 Pourquoi ces conseils | Profil > Ce que l’app a compris > Pourquoi ces conseils | Suit son écran. |  | non |
| S-2713 | Texte important | #/profile/map | 🗺️ Mes capacités | Progrès > Analyse > Mes capacités | Suit son écran. |  | non |
| S-2714 | Texte important | #/profile/map | Activités | Progrès > Analyse > Mes capacités | Suit son écran. |  | non |
| S-2715 | Texte important | #/profile/map | Carte des capacités | Progrès > Analyse > Mes capacités | Suit son écran. |  | non |
| S-2716 | Texte important | #/profile/activities | 🏅 Mes sports | Profil > Mes sports | Suit son écran. |  | non |
| S-2717 | Texte important | #/profile/activities | Systèmes de cotation | Profil > Mes sports | Suit son écran. |  | non |
| S-2718 | Texte important | #/profile/activities | Styles | Profil > Mes sports | Suit son écran. |  | non |
| S-2719 | Texte important | #/profile/climbing | 🧗 Carnet | Progrès > Carnet d’escalade | Suit son écran. |  | non |
| S-2720 | Texte important | #/profile/climbing | 🧗 Mon carnet | Progrès > Carnet d’escalade | Suit son écran. |  | non |
| S-2721 | Texte important | #/profile/climbing | Mes blocs et voies | Progrès > Carnet d’escalade | Suit son écran. |  | non |
| S-2722 | Texte important | #/profile/goals | 🎯 Objectifs | Progrès > Objectifs | Suit son écran. |  | non |
| S-2723 | Texte important | #/profile/goals | 🧭 Trouver mon objectif ? | Progrès > Objectifs | Suit son écran. |  | non |
| S-2724 | Texte important | #/profile/goals | Ce que je veux en ce moment? | Progrès > Objectifs | Suit son écran. |  | non |
| S-2725 | Texte important | #/profile/equipment | 📍 Mes lieux | Profil > Mes lieux et matériel | Suit son écran. |  | non |
| S-2726 | Texte important | #/profile/equipment | Indisponible aujourd’hui | Profil > Mes lieux et matériel | Suit son écran. |  | non |
| S-2727 | Texte important | #/profile/public | 🌍 Partage | Profil > Partage | Suit son écran. |  | non |
| S-2728 | Texte important | #/profile/public | Mon profil public | Profil > Partage | Suit son écran. |  | non |
| S-2729 | Texte important | #/profile/public | Mes séances publiques | Profil > Partage | Suit son écran. |  | non |
| S-2730 | Texte important | #/profile/mine | ✍️ Mes ajouts | Profil > Mes listes personnelles | Suit son écran. |  | non |
| S-2731 | Texte important | #/settings/account | Mon compte | Paramètres > Mon compte | Suit son écran. |  | non |
| S-2732 | Texte important | #/settings/account | 👤 InventaireV1 administrateur | Paramètres > Mon compte | Suit son écran. |  | non |
| S-2733 | Texte important | #/settings/news | Nouveautés et aide | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-2734 | Texte important | #/settings/display | Affichage | Paramètres > Affichage | Suit son écran. |  | non |
| S-2735 | Texte important | #/settings/display | Clair ou sombre | Paramètres > Affichage | Suit son écran. |  | non |
| S-2736 | Texte important | #/settings/display | Texte et accessibilité | Paramètres > Affichage | Suit son écran. |  | non |
| S-2737 | Texte important | #/settings/session | Pendant la séance | Paramètres > Affichage > Pendant la séance | Suit son écran. |  | non |
| S-2738 | Texte important | #/settings/session | ▶ Pendant la séance | Paramètres > Affichage > Pendant la séance | Suit son écran. |  | non |
| S-2739 | Texte important | #/settings/notifs | Notifications | Paramètres > Notifications | Suit son écran. |  | non |
| S-2740 | Texte important | #/settings/notifs | 🔔 Notifications | Paramètres > Notifications | Suit son écran. |  | non |
| S-2741 | Texte important | #/settings/notifs | 🎵 Son dans l’app | Paramètres > Notifications | Suit son écran. |  | non |
| S-2742 | Texte important | #/settings/help | Aide | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-2743 | Texte important | #/settings/help | 🧭 Visite guidée | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-2744 | Texte important | #/settings/help | ❓ Questions fréquentes | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-2745 | Texte important | #/settings/data | Données | Paramètres > Données | Suit son écran. |  | non |
| S-2746 | Texte important | #/settings/data | 🔎 Ce que le site sait de moi | Paramètres > Données | Suit son écran. |  | non |
| S-2747 | Texte important | #/settings/data | 📦 Sauvegarde complète | Paramètres > Données | Suit son écran. |  | non |
| S-2748 | Texte important | #/settings/integrations | Applications connectées | Paramètres > Données > Applications connectées | Suit son écran. |  | non |
| S-2749 | Texte important | #/settings/integrations | Strava | Paramètres > Données > Applications connectées | Suit son écran. |  | non |
| S-2750 | Texte important | #/settings/integrations | Importer un fichier | Paramètres > Données > Applications connectées | Suit son écran. |  | non |
| S-2751 | Texte important | #/settings/sync | Synchronisation | Paramètres > Données > Synchronisation | Suit son écran. |  | non |
| S-2752 | Texte important | #/settings/sync | État | Paramètres > Données > Synchronisation | Suit son écran. |  | non |
| S-2753 | Texte important | #/settings/updates | Toutes les mises à jour | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-2754 | Texte important | #/settings/updates | Organiser une page en la touchant | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-2755 | Texte important | #/settings/updates | Un site mieux rangé, qui te guide | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-2756 | Texte important | #/settings/bug | Signaler un bug | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-2757 | Texte important | #/settings/bug | 🐞 Signaler un bug | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-2758 | Texte important | #/settings/bug | Mes signalements | Paramètres > Aide et nouveautés | Suit son écran. |  | non |
| S-2759 | Texte important | #/settings/admin | Administration | Paramètres > Administration | Suit son écran. |  | non |
| S-2760 | Texte important | #/settings/admin | Tu es administrateur | Paramètres > Administration | Suit son écran. |  | non |
| S-2761 | Texte important | #/settings/studio | ✏️ Modifier le site | Paramètres > Administration > Modifier le site | Suit son écran. |  | non |
| S-2762 | Texte important | #/settings/studio | 🧰 Outils | Paramètres > Administration > Modifier le site | Suit son écran. |  | non |
| S-2763 | Texte important | #/settings/studio | 🖼️ Icône de l’appli | Paramètres > Administration > Modifier le site | Suit son écran. |  | non |
| S-2764 | Texte important | #/settings/studio | Tout se modifie directement sur le site, pour tout le monde. Chaque changement r | Paramètres > Administration > Modifier le site | Suit son écran. |  | non |
| S-2765 | Texte important | #/settings/studioSet | 📝 Brouillon et modifications | Paramètres > Administration > Modifier le site > Brouillon | Suit son écran. |  | non |
| S-2766 | Texte important | #/settings/audit | 🗄️ Données et sauvegardes | Paramètres > Administration > Données et sauvegardes | Suit son écran. |  | non |
| S-2767 | Texte important | #/settings/audit | 🩺 Santé des données | Paramètres > Administration > Données et sauvegardes | Suit son écran. |  | non |
| S-2768 | Texte important | #/settings/audit | Sauvegarde, santé des données, journal et outils techniques. | Paramètres > Administration > Données et sauvegardes | Suit son écran. |  | non |
| S-2769 | Texte important | #/settings/lab | 💬 IA du site | Paramètres > Administration > IA du site | Suit son écran. |  | non |
| S-2770 | Texte important | #/settings/lab | 💬 Assistant du site | Paramètres > Administration > IA du site | Suit son écran. |  | non |
| S-2771 | Texte important | #/settings/lab | 🧠 Laboratoire | Paramètres > Administration > IA du site | Suit son écran. |  | non |
| S-2772 | Texte important | #/settings/lab | Facultative : tout le site marche sans elle. | Paramètres > Administration > IA du site | Suit son écran. |  | non |
| S-2773 | Texte important | #/settings/maintMode | 👥 Personnes et accès | Paramètres > Administration > Personnes et accès | Suit son écran. |  | non |
| S-2774 | Texte important | #/settings/maintMode | 👥 Comptes | Paramètres > Administration > Personnes et accès | Suit son écran. |  | non |
| S-2775 | Texte important | #/settings/maintMode | Qui peut entrer, avec quels droits : tout ce qui concerne une personne est sur s | Paramètres > Administration > Personnes et accès | Suit son écran. |  | non |
| S-2776 | Texte important | #/settings/codeItem | 💻 Proposition | Paramètres > Administration > Données et sauvegardes > Propositions de code | Suit son écran. |  | non |
| S-2777 | Texte important | #/settings/content | 🧩 Séances, exercices et objectifs | Paramètres > Administration > Séances, exercices et objectifs | Suit son écran. |  | non |
| S-2778 | Texte important | #/settings/content | 🧭 Intentions par sport | Paramètres > Administration > Séances, exercices et objectifs | Suit son écran. |  | non |
| S-2779 | Texte important | #/settings/members | 📬 Signalements et demandes | Paramètres > Administration > Signalements et demandes | Suit son écran. |  | non |
| S-2780 | Texte important | #/settings/members | 🐞 Signalements | Paramètres > Administration > Signalements et demandes | Suit son écran. |  | non |
| S-2781 | Texte important | #/settings/members | Ce que les membres t’envoient : problèmes signalés et demandes, au même endroit. | Paramètres > Administration > Signalements et demandes | Suit son écran. |  | non |
| S-2782 | Texte important | #/settings/icons | 🖼️ Essais d’icônes sur mon compte | Paramètres > Administration > Modifier le site > Icône de l’appli | Suit son écran. |  | non |
| S-2783 | Texte important | #/settings/icons | Pour toi seul. L’icône de tout le monde se choisit dans Administration › Modifie | Paramètres > Administration > Modifier le site > Icône de l’appli | Suit son écran. |  | non |
| S-2784 | Autre point d'entrée | /sw.js | /sw.js | Inchangé | Fonctionnement technique, pas un écran à ranger. |  | non |
| S-2785 | Autre point d'entrée | /manifest.json | /manifest.json | Inchangé | Fonctionnement technique, pas un écran à ranger. |  | non |
| S-2786 | Autre point d'entrée | /ical/<clé>.ics | /ical/<clé>.ics | Inchangé | Fonctionnement technique, pas un écran à ranger. |  | non |
| S-2787 | Autre point d'entrée | /app-icons-custom/… | /app-icons-custom/… | Inchangé | Fonctionnement technique, pas un écran à ranger. |  | non |
| S-2788 | Autre point d'entrée | / (index.html) | / (index.html) | Inchangé | Fonctionnement technique, pas un écran à ranger. |  | non |
| S-2789 | Autre point d'entrée | tâche planifiée / rappels push | tâche planifiée / rappels push | Inchangé | Fonctionnement technique, pas un écran à ranger. |  | non |
