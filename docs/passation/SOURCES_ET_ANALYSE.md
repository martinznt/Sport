# Sources et analyse des besoins (nuit du 10 au 11 décembre 2026)

Demande de Martin (10/12, 22 h 48) : « une vraie analyse de toutes les sources qui peuvent être utiles », « un site complet,
hyper bien rangé, pour tout le monde, sans erreur ». Chaque source ci-dessous a été trouvée par recherche web cette nuit ;
**l'abstract ou la page a été lu, pas toujours l'article complet** (noté « abstract »). Rien ici n'est un avis médical.

## 1. Comment les applis réputées font (ergonomie)
| Source | Ce qu'on en retient pour Sport | Où c'est appliqué |
|---|---|---|
| Comparatif Hevy / Strong 2026 ([setgraph.app](https://setgraph.app/ai-blog/hevy-vs-strong-app-comparison-2026)) — **article d'un concurrent, possible biais** | Les applis préférées enregistrent séries, répétitions et charge avec très peu de gestes et reposent sur des **modèles de séance** relancés tels quels ; les fonctions avancées rendent l'interface plus difficile pour un débutant. | S2 séance express + séances types ; « détails » repliés (SPT-013) |
| Crimpd (fiche App Store, [apps.apple.com](https://apps.apple.com/de/app/crimpd/id1252333138)) | Séance guidée pas à pas, minuteur de poutre, **séance terminée enregistrée en un toucher**, **copier une séance passée pour aller plus vite**, cotation cible proposée d'après le niveau. | S2 (relancer une séance passée), S5 (lecteur) |
| WCAG 2.2, critère 2.5.8 ([résumé WWU](https://marcom.wwu.edu/accessibility/guide/minimum-target-size-controls-24-24-pixels), [DAISY](https://kb.daisy.org/publishing/docs/wcag/target-size-minimum.html)) | Zone touchable d'au moins 24 × 24 px (44 × 44 px au niveau AAA). Pour des doigts fatigués en salle : viser 44 px sur les boutons principaux. | Boutons de la séance express ≥ 44 px (testé) |

## 2. Repères d'entraînement (pour « Vérifier ma séance », S4, et les sources affichées, S7)
| Source | Repère | Niveau de preuve |
|---|---|---|
| ACSM 2009, *Progression models in resistance training* ([PubMed 19204579](https://pubmed.ncbi.nlm.nih.gov/19204579/)) — abstract | Débutant : charges 8-12 RM, 2-3 jours/semaine ; avancé : 1-12 RM, 4-5 jours ; repos 2-3 min (jusqu'à 3-5 min pour les charges lourdes) ; +2 à 10 % quand on dépasse de 1-2 répétitions la cible. | Recommandation d'une société savante (consensus) |
| Schoenfeld, Ogborn, Krieger 2017 (méta-analyse, [PDF](https://researchgate.net/profile/Brad-Schoenfeld/publication/305455324)) | Plus de séries par muscle et par semaine = un peu plus de prise de muscle (relation dose-réponse). | Méta-analyse (15 études) |
| Pelland et al. 2024 (prépublication [SportRxiv](https://sportrxiv.org/index.php/server/preprint/download/460/967/908)) — **non relue par des pairs** | Bénéfice qui diminue au-delà d'environ 30 séries « fractionnelles » par muscle et par semaine. | Prépublication : à afficher comme « à confirmer » |
| OMS 2020 ([PMC7719906](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7719906/)) | Adultes : 150-300 min d'activité modérée ou 75-150 min intense par semaine + renforcement musculaire régulier (au moins 2 jours selon le texte de l'OMS, **à relire dans le document officiel**). | Recommandation internationale |
| Nielsen et al. 2014, 874 coureurs débutants ([PMC4060311](https://pmc.ncbi.nlm.nih.gov/articles/PMC4060311)) | Augmenter la distance hebdomadaire de **plus de 30 %** : plus de blessures « de distance » (HR 1,59, IC 0,96-2,66 : **non significatif**) ; pas de différence pour l'ensemble des blessures. | Cohorte ; signal faible → avertissement prudent, pas une interdiction |
| Revue 2020, 36 études, 23 047 coureurs ([PMC7183043](https://pmc.ncbi.nlm.nih.gov/articles/PMC7183043)) | Le lien entre volume, intensité, progression et blessure en course est **contradictoire** : rester prudent dans les conseils. | Revue systématique |
| Seiler, distribution 80/20 ([Frontiers 2015](https://www.frontiersin.org/articles/10.3389/fphys.2015.00295/full)) | Les athlètes d'endurance font environ 80 % de leur entraînement à basse intensité. Observation sur des élites, **pas un essai sur la blessure**. | Descriptif |
| Haddad et al. 2017, RPE de séance ([PMC5673663](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5673663/)) | Ressenti de séance × durée = mesure de charge valide et fiable (36 études). Justifie le questionnaire de fin court. | Revue |
| Poulies des doigts en escalade : revue 2022 ([BMC, doi 10.1186/s13102-022-00539-6](https://doi.org/10.1186/s13102-022-00539-6)) ; revue Frontiers 2024 ([PDF](https://www.frontiersin.org/journals/sports-and-active-living/articles/10.3389/fspor.2024.1390338/pdf)) | Blessure la plus fréquente : poulies (A2, A4), souvent en arqué ; **aucun seuil de volume de poutre prouvé**. Conseil « plusieurs jours de poutre d'affilée = risque » : pratique de terrain. | Revue (traitement) + pratique de terrain |

## 3. Conséquences pour le site (décisions prises sans Martin, à confirmer)
1. **Séance express** : le chemin le plus court est « sport → Commencer », avec durée et lieu préremplis (dernière valeur), et « Refaire une séance passée » en un toucher (Hevy, Crimpd).
2. **Vérifier ma séance** (S4) ne signale que des repères **sourcés** ci-dessus, avec le lien, et dit « pratique de terrain, non prouvé » sinon. Aucun seuil inventé.
3. Course : une hausse de plus de 30 % de la distance de la semaine donne un **simple rappel** (« signal faible, pas une règle »), jamais une interdiction.
4. « Pour tout le monde » (message du 10/12) **contredit** la décision validée « v1 pour Martin seul » : la v1 reste pour lui seul, mais chaque écran est conçu simple et accessible (24-44 px, français simple) pour qu'ouvrir à d'autres plus tard ne demande pas de refaire l'interface. À confirmer par Martin.
