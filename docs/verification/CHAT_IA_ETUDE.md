# Chat IA d'aide : étude (aucun code modifié)

- Dépôt : `martinznt/Sport`, branche `claude/verif-sport-chat-ia`, partie de `main` au SHA `a9f9dd8362536766e438648d3e26067c96e754c8`.
- Date : 16 décembre 2026.
- Demande : Martin veut un chat IA d'aide gratuit, joignable en 2 touches au plus depuis n'importe quelle page, avec ses sources, l'avertissement médical, et une solution de repli sans IA (exigence EX-081, `docs/verification/EXIGENCES_VERIF.md` sur la branche `claude/verif-installation`).
- **Ce document ne change rien au site.** Il décrit, il compare, il propose. Martin choisit.

## Marques de preuve

| Marque | Sens |
|---|---|
| **V** | Vérifié : j'ai lu le code (fichier et ligne donnés) ou ouvert la page web le 16/12/2026. |
| **R** | Rapporté : dit par Martin ou par un autre document, pas contrôlé ici. |
| **H** | Hypothèse : mon avis ou mon calcul, sans essai réel. |

Limites : je n'ai lancé ni le site ni les tests. Je n'ai fait aucun appel réel à Gemini ni à Cloudflare. Je ne sais pas si la clé `GEMINI_API_KEY` est posée sur le serveur en ligne (c'est un secret : je ne peux pas le voir).

> Attention : `docs/passation/DECISIONS.md` et `REPRISE.md` disent encore « pas de chat IA ». Martin a changé d'avis le 16/12 (réponse 4, EX-081). Ces deux fichiers sont donc en retard (**V** pour le texte, **R** pour la décision).

---

## 1. Ce qui existe

### 1.1 Les fichiers

| Fichier | Rôle | Preuve |
|---|---|---|
| `public/views-coach.js` (108 lignes) | La fenêtre « Coach » : liste des messages, zone de saisie, 4 idées de questions, case « Envoyer au coach le résumé de mon profil », boutons « Créer un exercice avec mes mots » et « Créer une séance ». Garde les 20 derniers messages dans le téléphone (`localStorage`, par compte). | V, lignes 1-108 |
| `public/coachbrain.js` (244 lignes) | **Aucune IA.** Calculs faits dans le téléphone à partir des séances : forme et fatigue (modèle de Banister), « prêt du jour », plateaux, équilibre pousser/tirer, règles apprises, charge par zone, douleurs et étapes de reprise. Malgré son nom, ce fichier n'est pas relié au chat. | V, lignes 1-10 et tout le fichier |
| `worker.js` route `POST /api/ai/chat` | Reçoit les 8 derniers messages, vérifie les limites, appelle `aiChat`. | V, lignes 644 et 1927-1937 |
| `worker.js` route `GET /api/ai/status` | Dit si l'IA est disponible et quel service tourne (Google ou Cloudflare). | V, lignes 631-634 |
| `server/ai.js` `aiChat` | Prépare la consigne, ajoute les sources, lit la réponse en JSON, refuse une réponse sans source valable. | V, lignes 136-170 |
| `server/ai-evidence.js` | Cherche des résumés d'articles (PubMed) liés à la question, 4 secondes au plus. | V, lignes 119-133 |
| `server/ai-runtime.js` | Choisit le service, compte une réserve quotidienne, bascule en cas de panne. | V, lignes 1-190 |
| `server/gemini.js` | Appel à Google Gemini. | V, lignes 2-4 et 41-75 |

### 1.2 Quel service IA est appelé

- **Par défaut, Google Gemini** (`gemini-3.8-flash`) si le secret `GEMINI_API_KEY` existe ; sinon **Cloudflare Workers AI** avec le modèle Qwen 3 (`@cf/qwen/qwen3-30b-a3b-fp8`). L'administrateur peut choisir dans « IA du site ». (**V**, `server/ai-runtime.js` lignes 4-10 et 42.)
- Ordre de secours en cas de panne Google : l'autre modèle Gemini (`gemini-flash-latest`), puis Workers AI. (**V**, lignes 148-170.)
- La fenêtre dit à la personne qui reçoit ses messages (Google ou Cloudflare), derrière « Qui reçoit ta demande ? ». (**V**, `views-coach.js` ligne 44.)

### 1.3 Est-ce gratuit ?

- **Workers AI : oui**, dans la limite de 10 000 « neurones » par jour, remis à zéro à 0 h UTC. Au-delà, sur le plan gratuit, les appels échouent. (**V**, source 4.) Le site garde lui-même une réserve de 8 000 neurones par jour par défaut (**V**, `ai-runtime.js` ligne 8). Calcul : le site compte de façon prudente (1 octet = 1 « token ») ; avec le plan du site, les sources et une réponse de 900 tokens, une question coûte environ 60 à 100 neurones, donc **environ 80 à 130 réponses IA par jour pour tout le site** (**H**, calcul à partir des tarifs écrits lignes 8 et 99-104 ; non mesuré).
- **Gemini : gratuit en prix, mais avec trois conditions bloquantes** (**V**, sources 1 à 3) :
  1. Sur l'offre gratuite, Google **utilise les messages pour améliorer ses produits** et **des personnes peuvent les lire**.
  2. Il faut avoir **18 ans ou plus** pour utiliser l'API.
  3. **Pour des utilisateurs en Europe (Union européenne, Suisse, Royaume-Uni), seule l'offre payante est permise** quand on met l'API à leur disposition.
  - Conséquence : maintenant que le site est « pour tout le monde » (EX-080), l'offre gratuite de Gemini **ne respecte plus les conditions de Google** pour des membres en France. Pour Martin seul, c'était déjà discutable. (**V** pour les conditions ; **H** pour l'application à ce site : je ne suis pas juriste.)
  - Les chiffres exacts du quota gratuit Gemini Flash (demandes par minute et par jour) ne sont pas sur la page publique ; ils sont dans Google AI Studio, compte connecté. (**V**, source 1.)
- Le site ajoute ses propres limites : 20 questions par 10 minutes et 80 par jour par personne (**V**, `worker.js` ligne 1931) ; pour Gemini, 3 appels par minute pour tout le site et une réserve de 40 appels par jour par défaut (**V**, `ai-runtime.js` lignes 6 et 127-129).

### 1.4 Quand l'IA ne répond pas, ou répond « 429 » (trop de demandes)

| Cas | Ce qui se passe | Preuve |
|---|---|---|
| Aucune IA configurée | Le serveur répond 503 « Coach non activé sur ce serveur. » La fenêtre affiche ce message comme une réponse du coach. | V, `worker.js` 1930 ; `views-coach.js` 106 |
| Trop de questions de la personne (limite du site) | 429 « Beaucoup de questions d'un coup : réessaie un peu plus tard. » | V, `worker.js` 1931 |
| Quota Google atteint (429 de Google) | Bascule sur l'autre modèle Gemini, puis sur Workers AI. Si tout échoue : « Le quota gratuit Google est momentanément atteint. Réessaie plus tard ; les formulaires restent disponibles. » | V, `gemini.js` 50 ; `ai-runtime.js` 151-170 |
| Réserve quotidienne du site atteinte | « La réserve … est atteinte pour aujourd'hui. Elle revient à minuit UTC ; les formulaires restent disponibles. » | V, `ai-runtime.js` 112 et 129 |
| Quota Cloudflare atteint | « Le quota gratuit Cloudflare est atteint… » | V, `ai-runtime.js` 187 |
| Trop long (plus de 45 s côté téléphone, 30 s côté serveur) | « L'assistant a pris trop de temps. Réessaie ou utilise le formulaire. » | V, `views-coach.js` 101 ; `ai-runtime.js` 184 |
| Pas de réseau | « Pas de connexion. Réessaie lorsque tu seras en ligne. » | V, `views-coach.js` 106 |
| Réponse sans source valable | « Je n'ai pas pu vérifier les sources de cette réponse… » | V, `ai.js` 160-164 |

Ce qui est bien : les messages sont en français simple, aucune clé ne fuit (**V**, `gemini.js` 71-73), la bascule existe.
Ce qui manque : **le message dit « les formulaires restent disponibles » mais ne montre aucun bouton vers eux** ; le délai d'attente n'est pas donné (le serveur n'envoie pas d'en-tête `Retry-After`, que la norme permet, source 9) (**V**, recherche de `Retry-After` dans `public/state.js` et `worker.js` : aucun résultat).

### 1.5 Ce qui marche déjà **sans IA** dans le chat

- Une consigne claire (« Séance de 20 min pour les jambes », « Je n'ai que 12 minutes ») est comprise **dans le téléphone**, sans IA, et lance directement la séance (`parseCommand`). (**V**, `views-coach.js` 89-91.)
- La recherche « 🔍 Rechercher dans l'app » (`public/finder.js`) trouve les fonctions sans IA. (**V**, `layout.js` lignes 57-60.)
- `coachbrain.js` donne des repères personnels sans IA (forme, fatigue, douleurs). (**V**.)

### 1.6 Sources et avertissement médical dans le chat

- **Sources** : chaque réponse « ok » doit citer une source fournie par le serveur (plan du site, profil, ou résumé PubMed). Le serveur retire les liens inventés par l'IA. Les sources s'affichent dans un bloc fermé « Sources consultées ». (**V**, `ai.js` 147 et 158-166 ; `views-coach.js` 21.)
- **Avertissement médical** : une seule phrase, « Ses réponses sont des conseils généraux, pas un avis médical. », **cachée dans le bloc fermé « Résumé de mon profil »**. Elle n'est pas visible sans toucher ce bloc. (**V**, `views-coach.js` 73.) La règle 10 de `REPRISE.md` et EX-081 demandent un avertissement visible.

---

## 2. Ce qui manque (par rapport à EX-081)

| N° | Critère EX-081 | État | Preuve |
|---|---|---|---|
| M1 | Joignable en 2 touches au plus depuis n'importe quelle page | **Non.** Le bouton « 💬 Assistant » n'est en haut que sur 18 pages sur 79. Cause : dans la mise en page de base, l'icône `coach` n'est prévue que pour les pages de Profil. Ailleurs : Accueil › « Poser une question au coach » (si la carte est affichée), ou ☰ Menu › S'entraîner › Assistant (2 touches mais menu peu visible), ou la recherche. | R (18/79, inventaire de `claude/verif-installation`) ; V (cause : `public/layout.js` ligne 60, comparée aux lignes 57-59) |
| M2 | Une seule entrée, avec une phrase qui dit ce qu'il fait (EX-004) | **Non.** Il s'appelle « Assistant », « Coach », « Coach et commandes », « Coach (discussion) » selon l'endroit ; plusieurs entrées (D-13 de `RANGEMENT_AVANT_APRES.md`). | V, `layout.js` 13, 26, 45, 51 ; `finder.js` 70 |
| M3 | Dit ce qu'il sait et ne sait pas | En partie : 4 idées de questions, phrase d'accueil « peut proposer une séance et t'aider à utiliser l'app ». Rien sur ce qu'il **ne** sait **pas** faire. | V, `views-coach.js` 9 et 67 |
| M4 | Sources | Oui côté serveur ; affichage replié. | V, voir 1.6 |
| M5 | Avertissement médical visible | **Non** (caché dans un bloc fermé). | V, `views-coach.js` 73 |
| M6 | Repli sans IA quand l'IA est coupée | **En partie.** Les consignes claires marchent sans IA ; mais quand l'IA est en panne ou au quota, la fenêtre n'affiche qu'un message d'erreur, sans réponses toutes faites ni bouton vers les formulaires. | V, voir 1.4 et 1.5 |
| M7 | Gratuit **et autorisé** | **Problème avec Gemini gratuit** pour des membres en Europe (voir 1.3). Workers AI est gratuit et sans entraînement sur les messages. | V, sources 2, 3, 6 |
| M8 | Comptes invités | Le chat est refusé aux invités (« Crée un compte (gratuit)… »). À garder ou non : choix de Martin. | V, `views-coach.js` 78 |
| M9 | Documents de reprise | `DECISIONS.md` et `REPRISE.md` disent encore « pas de chat IA ». | V |

---

## 3. Trois options gratuites

Toutes gardent : le même bouton « 💬 Aide » **à la même place sur toutes les pages** (critère WCAG 3.2.6 « Aide cohérente », source 10), un avertissement médical toujours visible en haut de la fenêtre, les sources sous chaque réponse, et un repli sans IA.

### Option A — Recommandée : « Aide d'abord sans IA, IA en plus » (Workers AI seul)

- **Comment** : un bouton 💬 Aide en haut de chaque page (1 touche pour ouvrir, 1 pour envoyer = 2 touches). La question passe d'abord par ce qui marche sans IA : commandes du téléphone (`parseCommand`), recherche dans l'app (`finder.js`) et une **foire aux questions écrite à la main avec ses sources** (fiches courtes : échauffement, courbatures, repos, douleur…), cherchée dans le téléphone avec une petite bibliothèque libre comme MiniSearch (licence MIT, marche hors ligne, source 8). Si rien ne répond bien, **et seulement là**, l'IA Cloudflare Workers AI est appelée. Gemini est retiré du chat (ou réservé à l'administrateur pour ses essais).
- **Gratuit** : oui. 10 000 neurones par jour (source 4) ; Cloudflare n'entraîne pas ses modèles sur les messages (source 6).
- **Repli** : la foire aux questions et la recherche répondent même sans IA, sans réseau pour la partie déjà chargée, et au quota.
- **Limites** :
  - Environ 80 à 130 réponses IA par jour pour **tout** le site (**H**). Avec beaucoup de membres, le quota sera vite atteint ; la foire aux questions évite une partie des appels (**H**).
  - Qwen 3 répond sans doute moins bien que Gemini en français (**H**, non comparé ici).
  - La foire aux questions est à écrire et à sourcer (travail réel, mais sans IA et vérifiable, comme le veut la règle 10).
- **Respect des règles du dépôt** : le moins d'IA possible (règle 4) ; conseils sourcés (règle 10). (**H**.)

### Option B — « Garder l'existant, mieux rangé » (Gemini puis Workers AI)

- **Comment** : on garde le moteur actuel tel quel, on met le bouton sur toutes les pages, on montre l'avertissement et un bouton « Utiliser le formulaire » dans chaque message d'erreur.
- **Gratuit** : en prix oui.
- **Limites** : **les conditions de Google** — 18 ans minimum, messages lus par des personnes et utilisés par Google, et offre gratuite **non permise pour des utilisateurs en Europe** (sources 2 et 3). Pour un site ouvert à tous en France, cette option n'est pas conforme sans passer à l'offre payante de Google, ce qui est contraire à la règle « tout gratuit ». (**V** pour les conditions, **H** pour la conclusion.)
- Moins de travail que A.

### Option C — « IA dans le téléphone » (sans serveur IA)

- **Comment** : l'IA tourne dans le navigateur. Deux pistes : l'API « Prompt » de Chrome (Gemini Nano, source 7) ou WebLLM (licence Apache-2.0, source 8b).
- **Gratuit** : oui, aucun quota, rien n'est envoyé à un service.
- **Limites, bloquantes aujourd'hui** :
  - L'API Prompt de Chrome **ne marche pas sur Android** et demande 22 Go libres et 16 Go de mémoire ou une carte graphique de plus de 4 Go (source 7, mise à jour du 21/10/2026). Le Galaxy A05s de Martin est un téléphone Android : **non utilisable**.
  - WebLLM demande WebGPU et un gros téléchargement du modèle au premier lancement (source 8b) ; sur un téléphone d'entrée de gamme, ce serait lent ou impossible (**H**, non essayé).
- À revoir plus tard, pas maintenant.

### Tableau de choix

| | A (recommandée) | B | C |
|---|---|---|---|
| Gratuit | Oui | Oui en prix | Oui |
| Autorisé pour des membres en France | Oui (**H**) | **Non** avec Gemini gratuit (**V** conditions) | Oui |
| Marche sur le Galaxy A05s | Oui (**H**) | Oui (**H**) | **Non** (Chrome Prompt, **V**) |
| Répond sans IA | Oui (foire aux questions + commandes) | Commandes seulement | Rien sans le modèle |
| Messages envoyés à un service | Seulement si la foire aux questions ne suffit pas | Toujours | Jamais |
| Travail | Moyen | Faible | Fort |

---

## 4. Bonnes pratiques retenues pour un chat d'aide (sources)

1. **Dire que c'est un robot et ce qu'il sait faire, sans fausse promesse ; avouer quand il ne comprend pas et offrir une autre voie** (lien, formulaire). — Source 11 (NN/g, 2018, étude sur 8 personnes : ancienne mais encore utile).
2. **Aide au même endroit sur toutes les pages** (niveau A). Conseils non obligatoires du même texte : comprendre les fautes de frappe, proposer une autre aide après 3 échecs, pouvoir fermer et rouvrir le chat. — Source 10.
3. **Sur un « 429 », dire combien de temps attendre** (en-tête `Retry-After`, permis par la norme). — Source 9.
4. **Santé** : l'OMS a publié des principes pour l'IA en santé (six principes éthiques). Je n'ai lu que la page de présentation, pas les principes eux-mêmes. — Source 12 (lecture partielle).

---

## 5. Sources ouvertes le 16/12/2026

| N° | Titre | Auteur | Date | Lien | Lecture |
|---|---|---|---|---|---|
| 1 | Rate limits | Google (Gemini API / AI Studio) | aucune date affichée | https://ai.google.dev/gemini-api/docs/rate-limits (redirige vers aistudio.google.com/docs/rate-limits) | V ; chiffres Flash gratuits absents de la page |
| 2 | Gemini Developer API pricing | Google | aucune date affichée | https://ai.google.dev/gemini-api/docs/pricing | V (début de page mot à mot, fin en résumé) |
| 3 | Gemini API Additional Terms of Service | Google | en vigueur le 23/03/2026 | https://ai.google.dev/gemini-api/terms | V |
| 4 | Pricing (Workers AI) | Cloudflare | modifiée le 14/12/2026 | https://developers.cloudflare.com/workers-ai/platform/pricing/ | V |
| 5 | Limits (Workers AI) | Cloudflare | modifiée le 11/12/2026 | https://developers.cloudflare.com/workers-ai/platform/limits/ | V (texte : 300 demandes par minute) |
| 6 | Data usage (Workers AI) | Cloudflare | modifiée le 16/10/2026 | https://developers.cloudflare.com/workers-ai/platform/data-usage/ | V |
| 7 | Prompt API | Thomas Steiner, Alexandra Klepper (Google Chrome) | publiée le 20/05/2025, mise à jour le 21/10/2026 | https://developer.chrome.com/docs/ai/prompt-api | V |
| 8 | minisearch (dépôt) | lucaong | aucune date affichée | https://github.com/lucaong/minisearch | V |
| 8b | web-llm (dépôt) | mlc-ai | aucune date affichée | https://github.com/mlc-ai/web-llm | V |
| 9 | RFC 6585 : Additional HTTP Status Codes, section 4 | M. Nottingham, R. Fielding (IETF) | avril 2012 | https://www.rfc-editor.org/rfc/rfc6585#section-4 | V |
| 10 | Understanding Success Criterion 3.2.6: Consistent Help (Level A) | W3C WAI, groupe de travail AG | mise à jour le 16/11/2026 | https://www.w3.org/WAI/WCAG22/Understanding/consistent-help.html | V |
| 11 | The User Experience of Chatbots | Raluca Budiu (Nielsen Norman Group) | 25/11/2018 | https://www.nngroup.com/articles/chatbots/ | V |
| 12 | Ethics and governance of artificial intelligence for health | Organisation mondiale de la santé | 28/06/2021 | https://www.who.int/publications/i/item/9789240029200 | V (page de présentation seulement, PDF non lu) |

Les pages ont été lues par un outil qui résume ; les phrases citées plus haut sont reprises de ces lectures.

---

## 6. Décisions à prendre par Martin

1. Quelle option : **A** (recommandée), B ou C ?
2. Le chat reste-t-il fermé aux comptes invités ?
3. Faut-il mettre à jour `DECISIONS.md` et `REPRISE.md` (« pas de chat IA » → « chat d'aide, EX-081 ») ? Je ne l'ai pas fait : ce document ne touche que `docs/verification/`.

Aucune correction ne sera faite avant ces réponses et avant l'étape V6 (`CONSTATS.md`), comme le prévoit la règle 9 de `docs/verification/LISEZ-MOI.md`.
