// admin-pages.js — 12/12 (Martin : « tout bien trié dans un seul et même réglage », comme le Livre de recettes).
// Chaque grande rubrique de l'Administration est UNE page : tous ses outils y sont des sections l'une sous l'autre,
// avec un sommaire collant en haut. Les anciennes adresses (#/settings/users, #/settings/bugs…) ouvrent la page de
// leur rubrique et descendent à leur section.
import { S } from './state.js';

/** Outil → rubrique qui le contient. */
export const TOOL_HUB = {
  users: 'aPeople', maintMode: 'aPeople',
  members: 'aInbox', bugs: 'aInbox',
  look: 'aEdit', studio: 'aEdit', changes: 'aEdit', // « icons » garde sa page (essais sur mon compte)
  assistant: 'aAI', lab: 'aAI',
  release: 'aTech', health: 'aTech', audit: 'aTech', push: 'aTech', maint: 'aTech', code: 'aTech',
};
/** Vrai si l'outil est affiché maintenant (sa propre adresse ou la page de sa rubrique). */
export const adminShows = (key) => S.tab === 'settings' && (S.sub.settings === key || S.sub.settings === TOOL_HUB[key]);
