// admin-pages.js — 12/12 (Martin : « tout bien trié dans un seul et même réglage », comme le Livre de recettes).
// Chaque grande rubrique de l'Administration est UNE page : tous ses outils y sont des sections l'une sous l'autre,
// avec un sommaire collant en haut. Les anciennes adresses (#/settings/users, #/settings/bugs…) ouvrent la page de
// leur rubrique et descendent à leur section.
import { S } from './state.js';

/** Outil → rubrique qui le contient. */
export const TOOL_HUB = {
  users: 'aPeople', maintMode: 'aPeople',
  members: 'aInbox', bugs: 'aInbox',
  look: 'aEdit', studio: 'aEdit', changes: 'aEdit', release: 'aEdit', push: 'aEdit', code: 'aEdit', // « icons » garde sa page (essais sur mon compte)
  assistant: 'aAI', lab: 'aAI',
  health: 'aTech', audit: 'aTech', maint: 'aTech',
};
/** Lignes d'état de la première page de l'Administration : elles se mettent à jour dès que la réponse arrive. */
const ETATS = ['release', 'bugs', 'members'];
/** Vrai si l'outil est affiché maintenant (sa propre adresse, la page de sa rubrique, ou sa ligne d'état en première page). */
export const adminShows = (key) => S.tab === 'settings' && (S.sub.settings === key || S.sub.settings === TOOL_HUB[key] || (S.sub.settings === 'admin' && ETATS.includes(key)));
