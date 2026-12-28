# Idées Sport S01 à S12 : ce qui est fait, ce qui ne l'est pas (8.68.0)

Écrit le 25/12/2026 d'après les réponses de Martin (clé « choix/tous », cases cochées et commentaires).
Règle suivie : « oui » = toute l'idée ; « en partie » = le cœur plus les morceaux cochés, et, après la remarque de Martin du 25/12
(« le questionnaire n'était pas clair »), tous les morceaux d'une idée où il en avait coché.
V = vérifié (test exécuté), R = rapporté (source lue), H = hypothèse.

| Idée | Fait | Test | Limite honnête |
|---|---|---|---|
| S01 Lire la voie | Chrono de n'importe quelle durée (3 min proposées), 2 versions (photo / 3 questions), suivi des lectures justes | climbextra.test, climbextra-e2e (V) | Source : Sanchez et al. 2012 (moins d'arrêts, pas plus de réussites) |
| S02 Blocs qui disparaissent | Liste urgente, plan des secteurs (seulement depuis 8.81.0), durée de vie apprise, **partage au groupe** (nom, secteur, jour de fermeture, au choix) | climbextra.test, meet-server.test (V) | Le groupe = les partenaires qui se suivent tous les deux |
| S03 Ma méthode | Cartes, points sur la photo, dictée, relecture avant l'essai, envoi à un ami | climbextra-e2e (V) | — |
| S04 Test d'endurance | Test 4 min (dynamomètre ou suspensions 7/3), rappel toutes les 8 semaines, **case « Rappeler mon test dans mes séances »** | climbextra.test, endbase.test, endbase-e2e (V) | Le repère est écrit sur l'exercice ; aucune charge n'est changée (pratique de terrain, non prouvé). Branché sur la génération de séance ; essai complet non fait pour une séance d'escalade (H) |
| S05 Deux essais côte à côte | Deux vidéos, côte à côte ou superposées, ralenti, trait, note | climbextra-e2e (V, avec de faux fichiers) | Le décodage de vraies vidéos n'est pas testé (H) |
| S06 Tout corriger en séance | Dernière série et « Mes séries », **cotation du bloc** (noter / corriger) et **charge sur les suspensions** | setedit.test, setedit-e2e (V) | — |
| S07 Jamais deux fois pareil | Comparaison avec les 3 dernières séances, 3 choix, **mettre un exercice de côté 1 mois** | variety.test, bannir-e2e (V) | — |
| S08 La semaine qui glisse | « Je n'ai pas pu » : décaler / raccourcir / laisser tomber, avant-après, 48 h entre séances de doigts, **message sur l'agenda du téléphone** | slide.test, slide-e2e (V) | L'agenda du téléphone suit seul si l'abonnement est actif ; sinon on dit comment l'activer |
| S09 Ce qui est fatigué | Carte du corps et barres, **5 zones** (doigts, épaules, coudes, dos et ventre, jambes), avis zone par zone, séance qui évite les zones chargées | fatigue.test (V) | Rattachement exercice → zone par famille d'exercice : pratique de terrain, non prouvé. Poignets, hanches, chevilles : pas de donnée sur les exercices |
| S10 Doigt par doigt | Deux mains, gêne / douleur / peau abîmée, question après séance, suspensions écartées, résumé pour le kiné | fingers.test, fingers-e2e (V) | Repère, pas un avis médical |
| S11 Pourquoi cette séance | Phrase sous la séance, source ou « pratique de terrain », masquable | goalsense.test, goalsense-e2e (V) | — |
| S12 Quand se retrouver | Créneaux communs, salle du groupe, **proposition envoyée à chaque partenaire : il répond oui ou non, rien n'entre dans son agenda sans lui** | meet.test, meet-server.test, meet-e2e (V) | Il faut que les deux personnes se suivent |

## Autres demandes de Martin le 25/12
- Planning : 1 semaine, 1 mois (grille gardée) ou plusieurs semaines (2 à 26, « selon mon objectif ») : calrange.test, calrange-e2e (V).
- « Pas à pas » : étapes 1 à 6 rangées en groupes de 7 choix au plus : pasapas-groupes-e2e (V).
- Natation retirée de l'écran partout, rien supprimé, remise d'un toucher dans Profil › Mes sports : natation-masquee-e2e (V).
- SP10 : les rôles libres avec mot de passe et le blocage d'une fonction pour un rôle existaient déjà depuis 8.67.0 (access-e2e). Ajouté : « Voir les écrans comme » une personne, sans lire ses données : voircomme-e2e (V).
- SP4 : guide Turnstile écrit dans « Mes étapes et mes réponses » (aucune clé dans le code).

## S13 à S22 : complétées en 8.80.0 (27/12/2026)
Comparaison réponse par réponse : ce qui manquait encore a été ajouté. Tests : lot2.test, coach-server.test, meet-server.test, communs-mien.test, lot2-e2e, ma-facon-e2e.
- S14 : pyramide par salle, mot sur une salle encore peu connue. « Mes salles » lit maintenant la salle choisie dans « Où ? » (avant, le nom restait vide).
- S15 : tests bras et jambe en répétitions ; « une série de plus du côté faible », au choix (pratique de terrain).
- S16 : contrainte de la semaine écrite sur les exercices de technique, au choix, et comptée sur les blocs notés.
- S17 à S22 : affluence en grille et partage sans nom au choix, plans demandés le bon jour, notes du coach sur la séance, lien d'ami qu'on peut couper.
- Courte séance de doigts : 12 × 15 s, 20 s de repos. Étude lue : Gilmore et al. 2024, PMC11576708. Le découpage exact est une pratique de terrain.
- Pas essayé : vrai téléphone.

## 8.81.0 (27/12/2026) : ce qui manquait encore
Deuxième comparaison, version par version. Erreur corrigée : ce document disait « plan des secteurs » pour S02 alors qu'il n'était pas codé avant 8.81.0.
- S02 plan des secteurs ; S03 numéros sur la photo et ce que j'y fais ; S04 courbe du test et du test d'avant ; S05 trait au doigt, note gardée dans le projet.
- S07 : curseur à cinq crans, comme choisi, à la place de trois boutons. S11 : « Voir le fil » (séance, ce mois, objectif). S12 : plus personne de coché d'avance.
- S13 : cinq cases et les deux boutons dans le détail ; au choix, dernière voie, bloc, gestes à soi. Le bouton principal reste seul.
- SP3 : Cloudflare n'envoie des e-mails à toute adresse que dans l'offre payante (https://developers.cloudflare.com/email-service/platform/pricing/). À la place, l'administrateur note « e-mail vérifié » à la main.
- Tests : climbextra, lot2, goalsense, variety, model, verif-lot6-s4 (.test) ; climbextra-e2e, lot2-e2e, meet-e2e.

### Petits défauts corrigés en 8.81.0 (analyse du 27/12), essai : petits-defauts-e2e
Nom technique dans « Signaler un bug » ; titres doublés en administration ; nombres doublés dans « Pourquoi ces conseils » ; boutons « Voir », « Modifier », « Supprimer » identiques pour un lecteur d'écran ; raccourci « Profil et progrès » ; question « du monde ? » après une séance hors escalade ; badge fêté pendant la séance. Boutons sans mot : aucun trouvé sur les 46 pages relevées (les boutons à icône ont un nom caché).
L'organisation (Profil, accueil, barre du haut, pages longues) n'est pas changée : elle attend l'avis de Martin.

### Crayon ✏️ (réuni dans la 8.81.0)
Pour l'administrateur, le crayon est sur chaque page, même pendant une séance, sans entrer avant dans le site admin. Pas annoncé dans la visite des nouveautés : il ne concerne pas les autres personnes.
