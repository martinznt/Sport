// helplevel.js — S9 : « Niveau d'aide » choisi par chacun (Paramètres › Affichage). Sans DOM, testé.
// full : explications de page et suggestions (2 au plus) ; light : une suggestion, pas d'explication ; none : rien.
export const HELP_LEVELS = [['full', 'Complet'], ['light', 'Léger'], ['none', 'Aucun']];
/** 28/12 (Martin) : même aide pour tout le monde, complète ; l'ancien choix gardé n'a plus d'effet (rien n'est effacé). Le « ? » ouvre l'aide sur le moment. */
export const helpLevel = (_st = {}) => 'full';
