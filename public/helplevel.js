// helplevel.js — S9 : « Niveau d'aide » choisi par chacun (Paramètres › Affichage). Sans DOM, testé.
// full : explications de page et suggestions (2 au plus) ; light : une suggestion, pas d'explication ; none : rien.
export const HELP_LEVELS = [['full', 'Complet'], ['light', 'Léger'], ['none', 'Aucun']];
export const helpLevel = (st = {}) => (['full', 'light', 'none'].includes(st?.helpLevel) ? st.helpLevel : 'full');
