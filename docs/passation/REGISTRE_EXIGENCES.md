# Sport : registre d'exigences, version 0 (BROUILLON à valider par écrans)

Date : 2 décembre 2026. **Statut de chaque ligne : « Proposé » tant que Martin n'a pas validé son écran.** Aucune ligne n'est une décision.
Source : V/R/H. **V** = lu dans un fichier ; **R** = dit par Martin (date) ; **H** = mon hypothèse.
Statuts de suivi : Proposé → Validé → Codé → Vérifié simulé → **Vérifié en réel** (seulement avec l'essai de Martin sur son Galaxy A05s).
Sources : `sport/reponses_questionnaire_sport_v2_2026-11-25.md`, `sport/etat_des_lieux_sport_2026-11-25.md`, `sport/plan_suite_sport_2026-11-25.md`, `sport/synthese_reponses_sport_2026-11-26.md`, messages de Martin du 02/12.
Rien n'a été relu dans le code de Sport ni dans les 4 maquettes pour ce registre.

## Écran 1 — Cadrage de la version 1

| ID | Exigence | Source | Critère testable (proposé) | Priorité |
|---|---|---|---|---|
| SPT-001 | Sport v1 est **pour Martin seul**, sans partage public | R 02/12 | Aucun écran de profil public ni de liste partagée n'est accessible ; tout fonctionne avec son seul compte | Indispensable |
| SPT-002 | Version minimale, peu de changements, **dans la semaine** | R 25/11 ; tranché par Martin le 02/12 (transmis par le coordinateur) | Les lots de la v1 tiennent en une semaine | Indispensable |
| SPT-003 | Budget 0 € : aucun paiement codé, aucune dépense | R 25/11 | Aucun code de paiement dans le dépôt ; aucun achat | Indispensable |
| SPT-004 | Aucun prix fixé avant d'avoir des retours | R 25/11 | Aucun tarif affiché dans le site | Indispensable |
| SPT-005 | 4 sports en v1 au même niveau de qualité : escalade, course, renforcement, musculation. **Natation et sports libres masqués en v1** (rien n'est supprimé) | R 05/11 ; tranché par Martin le 02/12 (transmis par le coordinateur) | Pour chacun des 4 : créer, remplir, terminer une séance marche ; natation et sports libres n'apparaissent plus mais les données existantes restent | Indispensable |

## Écran 2 — Créer une séance (le défaut n°1)

| ID | Exigence | Source | Critère testable (proposé) | Priorité |
|---|---|---|---|---|
| SPT-010 | **Créer une séance complète en moins d'une minute** | R 02/12 ; R 25/11 « trop long à remplir » | Chronométrée par Martin sur le A05s : ≤ 60 s | Indispensable |
| SPT-011 | Création personnalisable : Martin choisit les champs demandés ou préremplis par sport **et** enregistre des séances types relançables en un geste | R 25/11 ; choix « les deux » le 02/12 (carte) | Il peut régler les champs d'un sport ; une séance type se relance en ≤ 2 gestes ; reste dans la limite de SPT-010 | Indispensable |
| SPT-012 | S'inspirer des sites de sport pros les plus réputés | R 25/11 | **Non testable tel quel** : Martin doit nommer 2-3 sites à imiter | À clarifier |
| SPT-013 | Interface simple pour tous + bouton « détails » sur chaque écran | R 25/11 | Chaque écran a un bouton « détails » ; par défaut aucune info empilée | Très utile |
| SPT-014 | Éviter les informations empilées | R 05/11 | Maximum de blocs visibles par écran fixé sur la maquette | Très utile |

## Écran 3 — Séance en cours et après séance

| ID | Exigence | Source | Critère testable (proposé) | Priorité |
|---|---|---|---|---|
| SPT-020 | Séance récurrente (ex. voie mardi et vendredi), à compléter après séance en 30 s | R 28/09 + 25/11 (jamais testé) | Créer la récurrence ; compléter une occurrence en ≤ 30 s | Très utile |
| SPT-021 | Séance structurée « 2 h bloc, 30 min pause, 2 h voie » avec rôle de chaque phase et exercices proposés | R 28/09 ; « fait mais pénible » 25/11 | Créer ce scénario dans la limite de SPT-010 | Très utile |
| SPT-022 | Questionnaire de fin de séance (muscles sentis, exercices difficiles) | R 25/11 | Rempli en ≤ 30 s ; réponses retrouvées dans l'historique | Très utile |
| SPT-023 | Plusieurs systèmes de cotation (salle U1-U8, couleurs) : **ne pas casser** | R 25/11 « ça marche » | Non-régression : les deux systèmes restent utilisables | Indispensable |

## Écran 4 — Analyse et fonctions « je paie pour ça » (v1 ou plus tard ?)

| ID | Exigence | Source | Critère testable (proposé) | Priorité |
|---|---|---|---|---|
| SPT-030 | Schéma du corps avec muscles travaillés par exercice | R 25/11 | À définir sur maquette | À placer v1/v2 |
| SPT-031 | Objectifs de figures (front lever, drapeau, traction à un bras) qui créent les séances | R 25/11 | À définir | À placer v1/v2 |
| SPT-032 | Analyse points forts / limites / quoi faire pour progresser | R 25/11 | À définir | À placer v1/v2 |
| SPT-033 | Historique complet conservé (les 487 séances existantes ne sont pas perdues) | R 05/11 ; V 8.35 | Même nombre de séances après toute mise à jour | Indispensable |

## Écran 5 — IA, sources, avertissement

| ID | Exigence | Source | Critère testable (proposé) | Priorité |
|---|---|---|---|---|
| SPT-040 | La clé Gemini fonctionne vraiment | R 25/11 « posée » ; **jamais testé** (V) | Un appel réel depuis le site en ligne renvoie une réponse | Indispensable |
| SPT-041 | Sources acceptées : PubMed, fédérations, coachs reconnus, médecins du sport, « incontestables » seulement | R 25/11 | Chaque source citée appartient à ces catégories | Indispensable |
| SPT-042 | Croiser plusieurs sources fiables pour chaque conseil | R 25/11 | Un conseil affiche ≥ 2 sources ; sinon voir SPT-043 | Indispensable |
| SPT-043 | Sans source solide : afficher « pratique de terrain, non prouvé, à vérifier » | R 25/11 | Cette mention apparaît sur tout conseil sans source croisée | Indispensable |
| SPT-044 | Avertissement clair : ne remplace pas un avis médical ; dire ce qui est prouvé et ce qui manque | R 25/11 | Avertissement visible sur chaque écran de conseil | Indispensable |
| SPT-045 | Sources visibles avec lien (déjà en 8.35) : ne pas régresser | V 25/11 | Le lien vers la source s'ouvre | Très utile |

## Écran 6 — Mis de côté pour la v2 (rien n'est supprimé)

| ID | Exigence | Source | Remarque |
|---|---|---|---|
| SPT-050 | Profils publics et séances refaisables par d'autres | R 24/09 ; « essentielle » 25/11 ; « pour moi seul pour l'instant » 02/12 | Reportée par ton message du 02/12 |
| SPT-051 | Liste commune d'exercices | R 25/11 « dès le début » | **Contredit SPT-001** : à confirmer reportée |
| SPT-052 | Entrée par invitation puis libre | R 25/11 | v2 |
| SPT-053 | Mention légale, suppression de compte, avant le premier inconnu | R 25/11 | v2, mais condition obligatoire avant tout inconnu |
| SPT-054 | Assistant IA pour modifier le site | R 25/11 « plus tard » | v2 |
| SPT-055 | Fonctions payantes | R 25/11 | Après sites finis et retours |

## Écran 7 — Preuves et essais

| ID | Exigence | Source | Critère testable (proposé) |
|---|---|---|---|
| SPT-060 | Aucune exigence n'est « Vérifiée en réel » sans essai de Martin sur son Galaxy A05s | Règle du projet | Case cochée par Martin dans la checklist du lot |
| SPT-061 | Essai par Martin + 2-3 proches | R 25/11 | **Contredit SPT-001** : seulement Martin pour l'instant ? |
| SPT-062 | Non vérifiés à ce jour : vraie base, PubMed réel, Firefox, Safari, notifications, lecteur d'écran | V 25/11 | Testés en fin de projet, déclarés tels quels |
| SPT-063 | Captures d'écran du site | R 25/11 (« fais-les toi-même ») | **Impossible** pour moi (réseau bloqué, compte requis) : Martin envoie 6 captures ou maquette « non vue en vrai » |
