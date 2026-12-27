# Thème « Carnet de montagne » (Sport)

- Tout est dans `public/theme-carnet.css` (chargé après `carnet.css`) : couleurs claires et nuit, formes, titres, cartes.
- Passer à l'autre style (« Plein effort ») = remplacer les valeurs de ce seul fichier.
- Actif avec l'ambiance « Classique ». Les choix de la personne gagnent : couleur (palette), coins droits ou très ronds,
  taille du texte, mode facile, contraste fort.
- Valeurs et cases par page : `/mnt/project-files/analyse-27-12/controle-fidelite.md`. Test : `tests/theme-carnet.test.mjs`
  (contrastes AA calculés ; l'accent clair est `#85521f`, un peu plus foncé que la maquette `#8e5a28` qui ne passait pas AA sur les cartes grises).
