# Guide de Martin — Séances entraînement (Sport)

Ce guide est écrit pour toi, sans jargon. Rien ici n'a été essayé avec une IA gratuite : **[non vérifié]**.

## Où sont les choses
- Le code : https://github.com/martinznt/sport.
- Le site : voir `LIRE_EN_PREMIER.md` (section 1) ; il se met à jour quand une demande de fusion est fusionnée dans `main`.
- Ce que tu as décidé : `docs/DECISIONS_MARTIN.md`.

## Je veux changer quelque chose, sans Claude
1. Ouvre `docs/PROMPTS_IA_GRATUITES.md`.
2. Choisis le modèle qui ressemble à ta demande (le 1 pour un texte, le 2 pour un défaut avec capture).
3. Colle d'abord le « prompt fixe », puis le modèle rempli, dans l'outil d'IA gratuite.
4. L'IA prépare une « pull request » (brouillon). Elle ne doit jamais fusionner.
5. Regarde que le résultat des tests est écrit (« 0 échec »). Ensuite seulement, tu fusionnes (c'est ce qui met le site en ligne).

## Ce que tu ne dois jamais faire
Coller une clé ou un mot de passe dans une conversation ; fusionner sans voir les tests ; supprimer une ressource Cloudflare.

## Si le site tombe ou se comporte mal après une fusion
Annule la fusion (bouton « Revert » sur la pull request dans GitHub), puis demande à une IA gratuite de décrire le problème avec le modèle 2.

## Ce qui reste à décider
La liste est dans `docs/DECISIONS_MARTIN.md`, section « Ce qui reste à décider ».
