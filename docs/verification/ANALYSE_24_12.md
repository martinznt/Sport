# Analyse de Sport, 24 décembre 2026

Demande de Martin : tout ce qui « fait IA », les réglages, la navigation, les petites erreurs, les choses mal placées ; corriger ; puis chercher des idées.
Départ : version 8.66.0. Arrivée : 8.67.0. Marques : V vérifié, R rapporté, H hypothèse.

## 1. Ce qui a été trouvé et corrigé

| Constat (V) | Correction | Test |
|---|---|---|
| Des émojis partout dans les titres et les boutons | Dessins au trait (collection Lucide, licence ISC), et un réglage pour garder les émojis | traits.test |
| Pluriels faux : « 1 séances », « 2 exercice » | Accordés partout, messages compris | traits.test |
| Petits titres en capitales espacées | En lettres normales | analyse-24-12.test |
| Le bouton « Visite de cette page » prenait une ligne entière | Sur la ligne du retour | essais existants |
| Carnet mal rangé dans le profil | Sous « Mon entraînement » | analyse-24-12.test |
| Le bouton pour créer une entrée du Journal passait avant la note | Après la note | essais existants |
| Phrases répétées d'une page à l'autre | Coupées | essais existants |
| Noms différents de ceux de Recettes | « Partager le site », « Nouveautés et aide » | analyse-24-12.test |
| Un nouveau compte partageait ses statistiques et ses records sans l'avoir choisi | Rien n'est partagé au départ | analyse-24-12.test |

## 2. Laissé comme avant, exprès

- L'ordre des six rubriques de l'administration : décidé avant, et déjà testé.
- Le bouton « Analyser » garde son nom : déjà testé.

## 3. Comment te montrer les idées (sources ouvertes)

- **V** Trier d'abord, comparer ensuite, et peu à la fois. Aurora Harley, Nielsen Norman Group, 25/10/2020 : https://www.nngroup.com/articles/compensatory-noncompensatory-decisions/ ; Kate Moran et Dykes, Nielsen Norman Group, 09/02/2024 (3 ou 4 choses côte à côte au plus, 2 environ sur téléphone) : https://nngroup.com/articles/comparison-tables/
- **V** Voir plusieurs versions côte à côte donne de meilleurs avis que les voir l'une après l'autre. Dow et collègues, Stanford, 2010 (petite étude, sur des publicités, pas sur un site comme le tien) : https://hci.stanford.edu/publications/2010/parallel-prototyping/ParallelPrototyping2010-submitted.pdf

Ce que j'en ai fait : 2 ou 3 versions côte à côte par idée, filtres avant la comparaison, et quatre vues (une par une, liste, colonnes, carte travail / intérêt).

## 4. Les 34 idées

18 pages ouvertes pour chercher. **V** : source ouverte et relue. **R** : la source le dit, je ne l'ai pas mesuré. **H** : mon avis, sans source.
« Travail » est mon estimation. L'intérêt affiché dans l'outil est aussi mon avis.

| N° | Idée | Site | Travail | Preuve | Source |
|---|---|---|---|---|---|
| R01 | La recette en tableau | Recettes | moyen | R | [Fast Company, 31/07/2026 : la recette en tableau de Michael Chu (2004)](https://www.fastcompany.com/91582535/recipe-table-design) |
| R02 | Tout peser dans un seul bol | Recettes | petit | H | aucune : avis |
| R03 | Au secours, ça rate | Recettes | moyen | H | aucune : avis |
| R04 | Le vrai temps de ma cuisine | Recettes | moyen | H | aucune : avis |
| R05 | Cuisiner à plusieurs, en direct | Recettes | gros | R | [Honeydew : comparatif 2026 (Pestle suit une recette en groupe ; site d’un concurrent)](https://honeydewcook.com/guides/best-recipe-apps) |
| R06 | La température de l’eau de la pâte | Recettes | petit | V | [Barb Alpern, King Arthur Baking, 29/05/2018 : la formule](https://www.kingarthurbaking.com/blog/2018/05/29/desired-dough-temperature) |
| R07 | La coupe de l’entremets, à l’échelle | Recettes | gros | H | aucune : avis |
| R08 | Le plan de découpe de la pâte | Recettes | moyen | R | [The Croissant Lab, App Store : découpe des triangles et rectangles](https://apps.apple.com/app/id6755040935) |
| R09 | La feuille de labo de la journée | Recettes | moyen | H | aucune : avis |
| R10 | Goûter à l’aveugle | Recettes | moyen | H | aucune : avis |
| R11 | Écrire dans la marge, au doigt | Recettes | moyen | H | aucune : avis |
| R12 | L’histoire de la recette | Recettes | moyen | H | aucune : avis |
| R13 | Le vrai livre imprimé | Recettes | gros | R | [Honeydew : comparatif 2026 (Recipe Keeper imprime un livre avec chapitres ; site d’un concurrent)](https://honeydewcook.com/guides/best-recipe-apps) |
| R14 | Déjà servi à qui ? | Recettes | petit | H | aucune : avis |
| S01 | Lire la voie avant de monter | Sport | moyen | V | [Sanchez et al., 2012 : moins d’arrêts et plus courts après 3 minutes de lecture, mais pas plus de voies réussies](https://pubmed.ncbi.nlm.nih.gov/20561271/) |
| S02 | Mes blocs en cours, avant qu’ils disparaissent | Sport | moyen | H | aucune : avis |
| S03 | Ma méthode, mouvement par mouvement | Sport | moyen | R | [Mountain Project, forum : des grimpeurs demandent à noter méthode, chute et prochain essai](https://www.mountainproject.com/forum/message/201077398) |
| S04 | Test d’endurance des doigts | Sport | moyen | V | [Baláš et al., 2024 : l’effort de fin prédit mieux que la moyenne (12 grimpeurs seulement)](https://pmc.ncbi.nlm.nih.gov/articles/PMC11365833/) |
| S05 | Deux essais côte à côte | Sport | gros | R | [AI Tools Bakery, 2026 : aucune appli de la liste ne corrige vraiment la technique au mur](https://aitoolsbakery.com/blog/best-ai-climbing-training-apps/) |
| S06 | Tout corriger pendant la séance | Sport | moyen | R | [Crimpd, avis App Store : demandes de noter cotation et charge pendant la séance](https://apps.apple.com/app/crimpd/id1252333138?uo=4) |
| S07 | Jamais deux fois la même séance par hasard | Sport | petit | R | [Self Made Newbie, 2026 : la répétition des exercices, plainte la plus fréquente sur Fitbod](https://selfmadenewbie.com/strong-app-alternatives/) |
| S08 | La semaine qui glisse | Sport | moyen | H | aucune : avis |
| S09 | La carte de ce qui est encore fatigué | Sport | moyen | H | aucune : avis |
| S10 | Doigt par doigt : douleur et peau | Sport | petit | H | aucune : avis |
| S11 | Cette séance, ça sert à quoi ? | Sport | petit | H | aucune : avis |
| S12 | Quand se retrouver ? | Sport | moyen | H | aucune : avis |
| C01 | Tes dessins à toi dans le site | les deux | moyen | H | aucune : avis |
| C02 | Ton écriture comme police | les deux | gros | H | aucune : avis |
| C03 | De vraies photos, prises pareil | les deux | petit | H | aucune : avis |
| C04 | Le repas qui va avec la séance | les deux | moyen | H | aucune : avis |
| C05 | Une seule page « Aujourd’hui » | les deux | gros | H | aucune : avis |
| C06 | Tout au pouce | les deux | moyen | R | [Samantha Ingram, Smashing Magazine, 19/09/2016 : 49 % tiennent le téléphone à une main](https://smashingmagazine.com/2016/09/the-thumb-zone-designing-for-mobile-users) |
| C07 | Où suis-je ? Cuisine, salle ou canapé | les deux | moyen | H | aucune : avis |
| C08 | Mon année, en une affiche | les deux | moyen | H | aucune : avis |

Deux sources sont des sites de concurrents ou des avis d'utilisateurs (Honeydew, App Store) : utiles pour savoir ce que les gens demandent, pas comme preuve.

## 5. L'outil « Propositions »

Administration › Modifier le site › Propositions. Le même dans les deux sites, et en page à part.
Choisir une version, garder une partie, commenter, réécrire, ajouter une idée, voir l'aperçu dans la vraie page, annuler, copier ses choix et les reprendre ailleurs.
Les réponses sont dans une clé nouvelle, « admin:propositions ». Aucune donnée existante n'est touchée. Rien ne change dans le site tant que l'idée n'est pas codée.
Deux appareils : pour chaque idée, la réponse la plus récente gagne. Conséquence : si l'heure d'un téléphone est fausse, l'ordre peut l'être aussi.
