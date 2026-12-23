# Questions pour Martin — rangement n° 2, étapes 1 à 3 (session CC-S)

Une ligne par question : date · sujet · question · choix fait par défaut (prudent, facile à changer).

- 17/12 · Choix « Créer une séance » · J'ai ajouté « 📂 Une de mes séances » dans « Partir d'une séance » (il était dans l'ancien choix ; ton plan ne le citait pas). Le garder ? · **Gardé** (rien supprimé).
- 17/12 · Accueil · « Pour commencer » montre une seule carte à la fois : bienvenue, sinon la petite question, sinon le rappel « profil incomplet », sinon les premiers pas. D'accord avec cet ordre ? · **Cet ordre**.
- 17/12 · Accueil · « Mes raccourcis » = Mes séances, Planning, Progrès, Chrono, + « Tout l'accueil ». Ces 4-là ? · **Ces 4**.
- 17/12 · Accueil · La carte « Installer l'application » reste un bloc à part (tant que l'app n'est pas installée), pour ne pas cacher l'installation aux nouveaux comptes. · **Gardée**.
- 17/12 · Lot 6 (déjà en ligne) · Les membres non administrateurs n'ont plus l'IA tant que l'e-mail n'est pas vérifié ; aucun e-mail ne peut encore partir. Choix : A domaine + Cloudflare payant, B service extérieur + domaine, C bouton « vérifié » à la main par l'admin ? · **Aucun choix fait** : en attente ; je proposerais C (gratuit, tout de suite).
- 17/12 · Lot 6 · Action : mettre les clés Turnstile (TURNSTILE_SITEKEY, TURNSTILE_SECRET) dans Cloudflare (étapes : docs/verification/COMPTES_ET_ROBOTS.md, partie 3). · **Éteint** tant que ce n'est pas fait.

## Étape 2 (Affichage et Mon corps, version 8.53.0)

- 18/12 · Affichage · « Espacement » et « Animations » n'avaient pas de place dans tes 6 rubriques : je les ai mis dans **Accessibilité** (ils servent au confort de lecture). Et la note « Langue » est dans **Aide et unités**. D'accord ? · **Ainsi**.
- 18/12 · Affichage › Couleurs · Le bouton « ∅ couleur de l'ambiance » (visible seulement hors ambiance Classique) faisait 8 choix avec les 7 couleurs : il est maintenant sur sa propre ligne, « Garder la couleur de l'ambiance ». · **Ainsi**.
- 18/12 · Mon corps › « une seule liste de muscles » (ta question Q2 du plan) · Les deux listes enregistrent deux choses différentes (« où je suis musclé » aujourd'hui et « ce que je veux changer ») : pour ne perdre aucune réponse, je n'ai rien fusionné. « Où es-tu plutôt musclé ? » est dans **Ma forme**, « Ce que tu aimerais changer » dans **Ce que je veux changer** : une seule liste de muscles par page. Fusionner les deux listes en une seule ? · **Non fusionnées** (le plus facile à changer).
- 18/12 · Mon corps · Les listes de plus de 7 choix sont coupées en deux groupes : « Haut du corps / Tronc et jambes » (où je suis musclé) et « Prendre du muscle / Silhouette » (ce que je veux changer). · **Ainsi**.
- 18/12 · Mon corps › Douleurs à ménager · « Années de pratique de l'escalade » est enregistré par le même bouton que les zones à ménager : je l'ai laissé là pour ne rien casser. Le déplacer dans Mes sports ? · **Laissé là**.
- 18/12 · Mon corps (page d'entrée) · Sous les 5 rubriques, la carte « Ce que ça change dans tes séances » est gardée (elle résume les 5). · **Gardée**.
- 18/12 · Notifications · Le lien « Icône et image des notifications » menait à Affichage, où ce réglage n'est plus depuis le 11/12 (il est dans Administration, le même pour tous). Il est maintenant **visible seulement pour les administrateurs** et mène aux essais d'icônes. Le remettre pour tous ? · **Admins seulement**.
- 18/12 · Anciennes visites des nouveautés · Deux anciennes visites (8.33.0 « Ton icône », « Les notifications aussi ») montrent encore Affichage, où ces icônes ne sont plus : pas changées ici (ce sera revu avec le regroupement des mises à jour, étape 4 du plan). · **Pas changées**.

## Étape 3 (Progrès, Séances, Carnet, version 8.54.0)

- 18/12 · Progrès · Au-dessus des 3 groupes, j'ai gardé le court résumé « Ce qui change » (ou « Ta progression commence ici » pour un nouveau compte) : c'est l'essentiel de la page, pas un menu. Le garder ? · **Gardé**.
- 18/12 · Progrès · « Mon parcours » n'est plus une carte à part : Avant / après et Photos sont dans « Mon suivi », les 4 autres dans « Me motiver ». Dans la vue « Voir tous mes chiffres », la carte « Mon parcours » n'est plus affichée non plus (pour ne pas l'avoir deux fois). · **Ainsi**.
- 18/12 · Progrès (nouveau compte) · Le bouton « 🎯 Me proposer une séance » (un des 6 anciens noms) est devenu « ＋ Créer une séance », comme partout depuis l'étape 1. · **Ainsi**.
- 18/12 · Q3 « Pourquoi ces conseils » dans « Mon analyse » · C'était déjà une ligne de « Mon analyse » : rien de plus fait (pas de fusion des deux pages). · **Laissé tel quel**.
- 18/12 · H-14 · L'adresse `#/progress` tapée à la main ouvre maintenant toujours l'accueil de Progrès. Je n'ai pas changé `#/profile` (le plan ne parle que de Progrès). Faire pareil pour le Profil ? · **Progrès seulement**.
- 18/12 · Carnet · Le nombre « en tout » compte les séances vraiment disponibles pour toi (477 pour un compte de test), et non plus tout le fichier (513, dont des sports masqués). · **Les séances disponibles**.
- 18/12 · Carnet · Les étapes « sport puis niveau » sont seulement dans la vue « 📖 Par sport et niveau » ; « 🎯 Par muscle » et « ✨ Pour toi d'abord » montrent la liste directement, comme avant. · **Ainsi**.
- 18/12 · Carnet · Les filtres ouverts restent comme avant (la ligne « Objectif » a 9 choix) : ils sont fermés par défaut, comme le plan le demande. · **Inchangés**.


## Audit utilisateur (session audit)

# Questions pour Martin (audit utilisateur) — option prudente déjà appliquée

1. **Réglages par défaut de l'administrateur (Sport).** Aujourd'hui l'administrateur ne peut fixer par défaut que 6 réglages
   (niveau d'aide, unités, rythme, durée, saison, écran allumé). 27 réglages que la personne peut choisir n'ont pas de valeur par
   défaut côté administrateur : les 14 d'apparence (ambiance, mode, police…) et 13 réglages de séance (disques, son, vibration,
   voix, mains libres, repos par défaut, charge de départ, grand écran, échauffement auto, style du son, volume, son des
   notifications, mode rouge). **Option prudente appliquée : rien n'a été ajouté** (c'est une grosse nouveauté).
   Action de Martin : dire « oui, tout ajouter » pour que ce soit fait dans une prochaine étape.
2. **Données personnelles côté Recettes** (allergies, matériel, mémoire, conseils masqués, couleurs détaillées) : volontairement
   absentes des réglages par défaut de l'administrateur. Option prudente : laissées absentes.
3. **Version de l'application Recettes** : pas de changement de numéro de version dans cette demande (à décider à la fusion).
4. **Demande de fusion** : l'outil `gh` n'a pas de jeton valide dans cette session ; la branche est poussée, la demande est à ouvrir
   depuis GitHub (voir POINT_ARRET_AUDIT.md).

## Étape 4 suite (écrans longs, version 8.61.0)

- 23/12 · Planning · La grille du mois (28 à 31 jours) est un sélecteur de date : elle compte pour 1 choix dans la règle « 7 au plus ». La remplacer par une seule semaine ? · **Mois gardé**.
- 23/12 · Séance sur mesure et Pas à pas · Les listes de plus de 7 (faiblesses, intentions, autres sports…) montrent 6 choix et « ＋ N autres ». Ce que tu as déjà choisi reste toujours visible. · **Ainsi**.
- 23/12 · Séance sur mesure · Les durées sont en deux lignes : jusqu’à 1 h, puis 1 h 30, 2 h, 3 h et « Autre durée ». · **Ainsi**.
- 23/12 · Étirements · « Je peux m’allonger au sol » est maintenant juste sous le lieu, avant le matériel. · **Ainsi**.
- 23/12 · Pas à pas · Seule l’étape 1 (« L’essentiel », mesurée à 33 choix dans le plan) est rangée. Les étapes suivantes montrent la séance elle-même (exercices) : à ranger aussi ? · **Pas maintenant**.
