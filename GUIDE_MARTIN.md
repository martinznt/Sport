# Guide de Martin — Séances entraînement (Sport)

Ce guide est écrit pour toi, sans jargon.

## Où sont les choses
- **Le code :** https://github.com/martinznt/Sport
- **Le site :** il se met à jour tout seul quand une demande de fusion est fusionnée dans `main`.
- **Où on en est :** `REPRISE.md`, sections 4 « Tâches » et 5 « Point d'arrêt ».
- **Ce que tu as décidé :** `docs/passation/DECISIONS.md`.
- **Essayer sur ton téléphone :** `docs/passation/GUIDE_ESSAI_A05S.md`, 10 minutes.

## Continuer le travail prévu, avec n'importe quelle IA
1. Ouvre `REPRISE.md` et copie le prompt de la section 1, toujours le même.
2. Colle-le dans l'IA, avec le lien du dépôt.
3. L'IA fait la première tâche non cochée et te dit ce que tu dois faire, par exemple fusionner une demande de fusion.

## Une demande ponctuelle (un texte, un défaut vu sur une capture…)
1. Ouvre `docs/PROMPTS_IA_GRATUITES.md`.
2. Colle d'abord le « prompt fixe », puis le modèle qui ressemble à ta demande, une fois rempli.
3. L'IA prépare une demande de fusion en brouillon. Elle ne fusionne jamais.
4. Vérifie que le résultat des tests est écrit, avec « 0 échec ». Ensuite seulement, tu fusionnes : c'est ce qui met le site en ligne.

## Ce que tu ne dois jamais faire
- Coller une clé ou un mot de passe dans une conversation.
- Fusionner sans avoir vu les tests.
- Supprimer une ressource Cloudflare.

## Si le site se comporte mal après une fusion
1. Annule la fusion : bouton « Revert » sur la demande de fusion, dans GitHub.
2. Décris le problème à une IA avec le modèle 2 de `docs/PROMPTS_IA_GRATUITES.md`.
