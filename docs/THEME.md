# Ambiance « Carnet kraft » (Sport)

- Tout est dans `public/theme-carnet.css` (chargé après `carnet.css`) : couleurs claires et nuit, formes, titres, cartes.
- Décision de Martin du 28/12/2026 (« trop agressif ») : l'aspect d'avant reste celui de départ. Ce style est l'ambiance « Carnet kraft », au choix
  dans Réglages › Affichage › Couleurs et ambiance (groupe « Plus marquées »). Il s'active avec `html[data-ticket=on]`, posé par `boot.js`.
- Les choix de la personne gagnent : couleur (palette), coins droits ou très ronds,
  taille du texte, mode facile, contraste fort.
- Valeurs et cases par page : `/mnt/project-files/analyse-27-12/controle-fidelite.md`. Test : `tests/theme-carnet.test.mjs`
  (contrastes AA calculés ; l'accent clair est `#85521f`, un peu plus foncé que la maquette `#8e5a28` qui ne passait pas AA sur les cartes grises).
