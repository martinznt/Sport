# Affichage, aperçus et accessibilité (étape V5)

Dépôt `martinznt/Sport`, site contrôlé tel qu'il est sur `main` au SHA `a9f9dd8362536766e438648d3e26067c96e754c8`
(aucun fichier du site modifié). Fait le 16 décembre 2026, Chromium (Playwright 1.63), axe-core 4.10.3, écran
**360 × 800**. Référentiel : WCAG 2.2 niveau AA (règles axe `wcag2a`, `wcag2aa`, `wcag21aa`, `wcag22aa`).
Niveaux : **V** vérifié au rendu ; **H** hypothèse. Numéros **C-xx** : `CONSTATS.md`.

Résultat de **chaque ligne de l'inventaire** : `AFFICHAGE_PAR_ELEMENT.md` (2 789 lignes). Captures : `captures/`
(nommées par numéro d'inventaire, `S-0001-clair.jpg`, `S-0001-sombre.jpg`).

## 0. En bref

- **Rien ne déborde** à 360 px : 0 page sur 79 (compte normal), 0 sur 79 (administrateur), 0 fenêtre sur 432
  ouvertures, lecteur compris, dans les deux thèmes (V).
- **Thème clair : texte trop pâle** avec la couleur « Or » par défaut sur 40 pages sur 79 (compte normal), 63 sur 79
  (administrateur), dans les fenêtres et le lecteur (C-01). Les couleurs personnalisées sont pires en clair : 1,41 à
  2,95 pour 1 (C-02).
- **Thème sombre (celui par défaut)** : presque tout est lisible ; une exception, la fenêtre Notifications (C-03).
- **Cibles trop petites** (moins de 24 px) : 3 endroits (C-33 à C-35).
- **Réglages d'affichage** : 31 sur 32 changent bien le rendu ; un piège trouvé (voir §2).
- **Aide au même endroit** sur toutes les pages (WCAG 3.2.6) : conforme. **Glisser au doigt** : il existe toujours un
  bouton qui fait la même chose (WCAG 2.5.7) : conforme.

## 1. Un piège corrigé pendant la vérification (à retenir pour Recettes)

Le site est **sombre par défaut**, quel que soit le thème du téléphone (`public/boot.js:5`, `mode: 'dark'`). Ma
première passe « thème clair » réglait seulement le navigateur : elle contrôlait en réalité deux fois le thème sombre
et ne trouvait presque rien. Corrigé (V) : chaque outil choisit maintenant le thème dans **Paramètres › Affichage**
et vérifie `data-mode` avant de contrôler. Tous les chiffres de ce fichier viennent de la passe corrigée.

## 2. Chaque réglage d'Affichage, jugé sur le rendu (plan §9 points 2 et 5)

Outils : `controle-reglages-affichage.mjs` (les 32 boutons, mesure avant et après, capture, contraste de l'Accueil),
`controle-reglages-effets.mjs` et `controle-espacement-langue.mjs` (effets que la première mesure ne voyait pas).
Captures : `captures/reglages/`. Le site n'a pas d'« aperçu » séparé : chaque réglage s'applique tout de suite à la page.

| Réglage | Effet réel mesuré au rendu | État |
|---|---|---|
| Thème Sombre / Clair / Automatique | fond, texte, cartes changent ; « Automatique » suit le téléphone (V) | conforme ; en clair voir C-01 |
| Teinte du sombre : Noir, Marron, Ardoise | fond `#000000`, `#140f0b`, `#0e1418` en sombre (V) ; boutons cachés en clair (V) | conforme |
| Taille du texte (Petit à Très grand) | taille de police et interligne changent (V) | conforme |
| Lecture facile | police et interligne changent (V) | conforme |
| Gros boutons | hauteur des boutons change (V) | conforme |
| Contraste renforcé | fond, texte, bordures changent (V) ; **ne corrige pas** les boutons « Or » en clair (V, 4,21 pour 1 resté) | C-01 |
| Couleurs pour daltonisme | vert `#7fae7a` → bleu `#0072b2`, rouge `#d06a5a` → orange `#d55e00` (V) | conforme |
| Ambiance (Classique, Chaleureux, Salle de muscu, Grand air, Minimal, Néon) | couleur principale et bordures changent (V) ; « Chaleureux » en clair : 4,45 pour 1 (V) | C-01 |
| Couleur principale (Or, Bleu, Vert, Rouge, Violet, Rose, Contraste élevé jaune) | la couleur change (V) ; **en clair, c'est la couleur du thème sombre** : 1,41 (jaune) à 2,95 pour 1 (V) | C-02 |
| Espacement (Serré, Normal, Aéré) | écart entre les blocs 8, 12, 18 px (V) | conforme |
| Animations Oui / Non | transitions 0,12 s → 0 s (V) | conforme |
| Langue English (bêta) | réglage enregistré ; pages **à moitié traduites** : « Bonsoir Chk2 0 session(s) this week ⚡ Séance express? » (V) | C-51 |
| Niveau d'aide, Unités | déjà testés par le site (`tests/help-units-e2e.mjs`) ; Unités : voir C-04 au rendu | C-04, C-50 |
| Organiser mes écrans (éditeur) | s'ouvre, glisser et flèches fonctionnent ; texte gris 3,26 à 4,07 pour 1 en clair, « Masqué » 4,43 pour 1 en sombre (V) | C-29 |

Limite : les réglages ont été essayés à la suite sur le même compte (un réglage peut s'ajouter au précédent). Chaque
ligne « conforme » est mesurée sur la propriété que le réglage annonce changer.

## 3. Écrans et fenêtres (plan §9 points 1, 3, 4)

| Contrôle | Outil | Couverture | Résultat |
|---|---|---|---|
| Pages, 2 thèmes, compte normal | `controle-affichage.mjs` | 79 pages × 2 | débordement 0 ; contraste en clair : 40 pages (C-01, C-28) ; en sombre : 1 alerte passagère (H, §5) ; cibles : 2 pages (C-33, C-34) |
| Pages, 2 thèmes, administrateur | `controle-affichage.mjs admin` | 79 pages × 2 | débordement 0 ; contraste en clair : 63 pages (C-01) ; cibles : `#/settings/icons` (C-34) |
| Détail du contraste en clair | `controle-contraste-clair.mjs` | 79 pages | voir tableau ci-dessous |
| Fenêtres (bottom sheets) | `controle-fenetres.mjs` | 218 fenêtres trouvées en V1, 432 rouvertes sur 436 (2 thèmes) | débordement 0 ; contraste en clair : 197 (C-01) ; en sombre : Notifications (C-03) ; cible : « Raconter ma séance » (C-35) ; « Charges max » / « Test de dyno » : couleur d'état (C-28) |
| Écrans trouvés en ouvrant un bouton | `controle-complement.mjs` | Exercices, Salle de sport, Profil (accueil), Tableau de bord, éditeur, Chrono | même défaut C-01 en clair ; rien en sombre ; éditeur : C-29 |
| Lecteur de séance | `controle-lecteur.mjs` | 3 états × 2 thèmes | débordement 0 ; contraste en clair (C-01) ; rien en sombre |
| Captures nommées par numéro | `captures-ecrans.mjs` | 83 écrans × 2 thèmes + 57 fenêtres | `captures/` |

**Contraste en thème clair, par couleur** (`donnees/contraste-clair.json`, V) :

| Couleurs (texte / fond) | Rapport (attendu 4,5) | Pages | Exemples | Constat |
|---|---|---|---|---|
| `#a86f2f` / `#ececf0` | 3,57 | 42 | libellés de la barre du bas « Accueil », « Progrès »… | C-01 |
| `#ffffff` / `#a86f2f` | 4,21 | 36 | boutons « Créer une séance », « Compléter », « Installer » | C-01 |
| `#a86f2f` / `#f5f5f7` | 3,87 | 12 | titres « JOURNAL ET ANALYSES », « MON ENTRAÎNEMENT » | C-01 |
| `#a86f2f` / `#ffffff` | 4,21 | 7 | titres « JE ME SENS », « 1 · QUEL SPORT ? » | C-01 |
| `#a86f2f` / `#f6f1ea` | 3,75 | 1 | « Icône et image des notifications » | C-01 |
| `#d4a94f` / `#ffffff` | 2,19 | 2 | étiquette « à renforcer », « Les notifications sont bloquées » | C-28 |
| `#7fae7a` / `#ffffff` | 2,54 | 1 | étiquette « solide » | C-28 |
| `#7ea3b8` / `#ffffff` | 2,68 | 1 | étiquette « en développement » | C-28 |

Correction proposée pour C-01 (calcul V) : en clair, couleur « Or » `#8c5b25` : 5,77 pour 1 sur blanc, 4,90 sur
`#ececf0`. Pour C-28 : `#7a5d12` (6,17), `#3f7a3a` (5,18), `#3d6b85` (5,77). Pour C-03 : `#8a8a90` (5,45 sur `#121214`).

**Gestes cachés** (point 3) : deux gestes trouvés, chacun a un bouton qui fait la même chose (V) :
- glisser un bloc dans « Organiser mes écrans » : flèches `layMove` (`public/layout.js:158`, commentaire « comme les flèches ») ;
- glisser à gauche / à droite dans « Créer une séance » : le geste appuie sur le bouton « étape suivante / précédente »
  (`public/views-climbplan.js:1491-1493`).

**Aide cohérente** (WCAG 3.2.6) : le bouton « Nouveautés et aide » est dans l'en-tête des 79 pages, au même endroit ;
« Visite guidée de cette page » sur 78 pages sur 79 (absente du questionnaire `#/home/setup`) (V, relevé V1).

**Assistant (chat IA)** : le bouton « Assistant » n'est dans l'en-tête que sur 18 pages sur 79 (V) : C-08. Sa fenêtre
s'intitule « Coach » (C-52) et n'a pas d'avertissement médical à l'ouverture (C-06). Capture :
`captures/S-0152-fenetre-coach-sombre.jpg`.

## 4. Ce qui n'a pas été contrôlé

- 657 actions qui n'apparaissent qu'avec des données (séances, historique, groupes…) : le compte de test est vide.
  La fenêtre « Adapter » (`adaptOpen`) en fait partie : elle demande une séance enregistrée.
- La page d'une séance précise (`#/library/seance/<id>`) et ses 31 éléments.
- Les 4 étapes suivantes du lecteur au-delà des 3 états vus (fin de séance, bilan).
- Le rendu sur un vrai téléphone (polices Samsung, barre du navigateur, mode sombre du système) : seul l'essai de
  Martin sur le Galaxy A05s le dira.
- axe-core trouve une partie des défauts seulement (W3C : les outils automatiques ne remplacent pas un contrôle
  humain). Les captures sont à regarder par Martin.

## 5. Hypothèses (H), à part

- Alerte « Sauvegardé » (`#toast`) signalée en contraste sur `#/progress/lab` (sombre) et `#/settings/bugs` (clair)
  une seule fois : probablement mesurée pendant son animation d'apparition (`public/style.css:117-118`). À recontrôler
  après C-01.
- « Couleurs pour daltonisme » : 4 couleurs d'état changent (V) ; que **toutes** les couleurs vertes et rouges du site
  passent par ces 4 couleurs n'est pas vérifié.
