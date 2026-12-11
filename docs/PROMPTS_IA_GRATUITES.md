# Prompts pour IA gratuites (Séances entraînement)

But : faire évoluer le site **sans Claude et sans payer**, pour une demande ponctuelle. Pour continuer le travail prévu, utilise plutôt le prompt unique de la section 1 de `REPRISE.md`. Chaque prompt est complet, ne pose aucune question et dit où chercher, quoi ne pas faire et comment tester. Aucun n'a encore été essayé avec une IA gratuite : **[non vérifié]** ; commence par le modèle 1.

Deux familles d'outils : **A** un agent qui travaille directement sur le dépôt (`git clone https://github.com/martinznt/Sport`, Node.js 22+, `npm ci`) : utilise les prompts tels quels ; **B** une simple discussion (navigateur) : colle aussi les fichiers cités, recopie sa réponse à la main, lance les tests toi-même. Les offres gratuites changent souvent : ouvre la page officielle de l'outil avant de t'y fier (aucune limite chiffrée n'est promise ici).

## Le prompt fixe (à coller EN PREMIER dans chaque conversation)
```
Tu travailles sur le dépôt « Séances entraînement » (https://github.com/martinznt/Sport) : application web installable (PWA) en JavaScript sans framework, sur Cloudflare Workers + D1 + KV. Textes du site en français simple. Le propriétaire n'est pas développeur : réponds en français, phrases courtes, et ne pose AUCUNE question : si une information manque, choisis l'option la plus prudente et la plus facile à annuler, et écris ton choix à la fin.

RÈGLES :
1. Aucune clé d'API, mot de passe ou secret dans le code, les tests, les journaux ou les messages.
2. Ne supprime ni ne renomme aucune ressource Cloudflare (D1, KV) ; changements de base de données seulement additifs.
3. Tout reste gratuit : aucun service, aucune IA, aucune bibliothèque payants.
4. Chaque changement a son test ; ne supprime ni n'affaiblis jamais un test pour le faire passer.
5. Textes visibles en français simple.
6. Branche à part (jamais main), pull request en brouillon ; ne fusionne jamais : fusionner met le site en ligne.
7. Avant de dire que c'est fini, lance « npm test » (0 échec) et recopie son résultat. Ne dis jamais « testé » pour ce que tu n'as pas lancé.
8. Lis d'abord LIRE_EN_PREMIER.md et la section 2 (règles) de REPRISE.md, puis seulement les fichiers de la tâche.
9. Les conseils sportifs ne remplacent pas un avis médical ; n'invente aucune source scientifique.

À la fin : fichiers changés, résultat exact de « npm test », ce que tu n'as pas pu vérifier, choix faits à ma place.
```

## Modèles de tâches (à coller après le prompt fixe)

### 1 — Corriger un texte
```
Tâche : remplace le texte « ‹actuel› » par « ‹nouveau› ». Cherche-le avec grep dans public/ et server/, remplace-le partout à l'identique, garde accents et apostrophes. Si un test vérifie l'ancien texte, mets-le à jour. Lance « npm test ». C'est bon quand : 0 échec et le nouveau texte est présent. Interdit : changer autre chose.
```

### 2 — Corriger un défaut vu sur une capture
```
Tâche : corriger ce défaut. Page/écran : ‹…›. Ce que je vois : ‹…›. Ce que j'attends : ‹…›. Appareil : ‹…›. Étapes : 1) trouve le fichier de public/ qui dessine cet écran (grep sur un texte visible) ; 2) écris d'abord un test qui échoue à cause du défaut (tests/*.test.mjs pour la logique, tests/*-e2e.mjs pour l'affichage, calque-toi sur un test voisin) ; 3) corrige ; 4) le test doit passer. Si tu ne peux pas reproduire le défaut, ne devine pas : décris ce que tu as essayé et arrête-toi sans rien modifier. C'est bon quand : le test échouait avant, passe après, « npm test » = 0 échec.
```

### 3 — Masquer ou afficher un sport
```
Tâche : le sport « ‹nom›» doit être ‹masqué | affiché› pour les membres. Le masquage existe déjà : public/v1.js (sports v1, natation et sports libres masqués) et Profil › Mes sports. Utilise ce mécanisme (voir tests/v1-sports-e2e.mjs et tests/sports-never-e2e.mjs) ; n'en crée pas un nouveau. Ne supprime aucune donnée. Ajoute un test. C'est bon quand : « npm test » = 0 échec et le sport apparaît/disparaît des choix.
```

### 4 — Activer et vérifier Gemini (aucun code)
```
Tâche : sans modifier le code, relis CLOUDFLARE_GUIDE.md, server/gemini.js et server/ai-runtime.js, puis écris-moi la liste exacte des gestes à faire dans Cloudflare et dans le site (Administration › IA du site, bouton « Tester les IA ») pour activer Gemini, et trois demandes de test à essayer ensuite. Ne me demande jamais de coller ma clé dans la conversation. C'est bon quand : la liste est numérotée, chaque geste dit où cliquer.
```

### 5 — Modifier la création de séance
```
Tâche : ‹ce qui ne va pas dans les séances proposées, avec un exemple : sport, but, durée, forme›. Fichiers : public/views-climbplan.js, public/aimplan.js, public/climbplan.js, public/sportplan.js, public/generator.js. Étapes : 1) ajoute ton exemple aux cas de tests/creation-ui-essais-e2e.mjs et vérifie qu'il échoue ; 2) corrige ; 3) relance ce test (0 défaut) puis « npm test ». C'est bon quand : le nouveau cas échouait avant, et 0 défaut après sur toutes les séances du test.
```

### 6 — Ajouter une petite fonction
```
Tâche : ajoute ‹fonction décrite en une ou deux phrases›. Étapes : 1) cherche si elle existe déjà (grep) et, si oui, arrête-toi et dis où ; 2) écris les tests d'abord ; 3) code le minimum ; 4) textes en français simple ; 5) « npm test ». Si la fonction demande une migration de base de données, elle doit être additive et décrite dans la PR. C'est bon quand : tests verts, aucun test affaibli, PR brouillon ouverte.
```

## Vérifier le travail d'une IA gratuite
Relis la PR : fichiers changés cohérents avec la demande, aucun test supprimé, aucune clé, `npm test` recopié. En cas de doute, ne fusionne pas.
