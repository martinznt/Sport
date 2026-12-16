# Rangement avant / après du site Sport (étape V3)

**Statut : PROPOSITION. Rien n'est codé. J'attends la validation de Martin (groupe par groupe) avant toute correction.**

Base : dépôt `martinznt/Sport`, branche `main`, SHA `a9f9dd8362536766e438648d3e26067c96e754c8`. Inventaire : `docs/verification/INVENTAIRE.md` ({{TOTAL}} éléments). Exigences : `docs/verification/EXIGENCES_VERIF.md`.

## 0. Ce qui est fait et ce qui ne l'est pas
- **Fait (V)** : une ligne pour chacun des {{TOTAL}} éléments de l'inventaire (le script s'arrête avec une erreur si le nombre de lignes n'est pas égal : il ne l'a pas fait). {{CONF}} lignes sont marquées « à confirmer ».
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
