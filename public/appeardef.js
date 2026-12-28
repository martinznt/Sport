// appeardef.js — SP2 : apparence par défaut des nouveaux comptes. Liste fermée (validée côté serveur ET côté app), sans DOM.
export const APPEAR_OPTS = [
  ['mode', 'Thème', [['auto', 'Automatique'], ['dark', 'Sombre'], ['light', 'Clair']]],
  ['tint', 'Teinte du sombre', [['noir', 'Noir'], ['marron', 'Marron'], ['ardoise', 'Ardoise']]],
  ['vibe', 'Ambiance', [['classique', 'Classique'], ['kraft', 'Carnet kraft'], ['chaleureux', 'Chaleureux'], ['muscu', 'Salle de muscu'], ['nature', 'Grand air'], ['minimal', 'Minimal'], ['neon', 'Néon']]],
  ['palette', 'Couleur', [['gres', 'Or'], ['corail', 'Rouge'], ['rose', 'Rose'], ['granit', 'Bleu'], ['foret', 'Vert'], ['encre', 'Violet'], ['contraste', 'Contraste fort']]],
  ['size', 'Taille du texte', [['s', 'Petit'], ['m', 'Normal'], ['l', 'Grand'], ['xl', 'Très grand']]],
  ['radius', 'Coins des cartes', [['sharp', 'Droits'], ['soft', 'Doux'], ['bubble', 'Très ronds']]],
  ['density', 'Espacement', [['compact', 'Serré'], ['normal', 'Normal'], ['airy', 'Aéré']]],
  ['motion', 'Animations', [['on', 'Oui'], ['off', 'Non']]],
  ['easy', 'Lecture facile', [['off', 'Non'], ['on', 'Oui']]],
  ['cb', 'Couleurs pour le daltonisme', [['off', 'Non'], ['on', 'Oui']]],
  ['big', 'Gros boutons', [['off', 'Non'], ['on', 'Oui']]],
  ['contrast', 'Contraste renforcé', [['off', 'Non'], ['on', 'Oui']]],
];
/** Ne garde que des valeurs de la liste ; tout le reste est ignoré. */
export function cleanAppearance(a) {
  a = a && typeof a === 'object' ? a : {}; const out = {};
  for (const [k, , opts] of APPEAR_OPTS) if (opts.some(([v]) => v === a[k])) out[k] = a[k];
  return out;
}
