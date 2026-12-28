// tests/audit/routes.mjs — toutes les adresses de l'app visitées par l'audit (les identifiants « inexistant » vérifient
// qu'une adresse périmée ou mal recopiée affiche quelque chose de sensé).
export const MEMBER_ROUTES = [
  'home/dash', 'home/cal', 'home/jour', 'home/repas', 'home/setup',
  'library/home', 'library/seances', 'library/seance/s-renfo', 'library/seance/inexistante', 'library/climbplan', 'library/generate', 'library/gym', 'library/moments', 'library/catalog', 'library/exercises', 'library/best', 'library/common', 'library/search', 'library/import', 'library/stretch', 'library/phases', 'library/calculs',
  'profile/home', 'profile/memory', 'profile/bilan', 'profile/analyse', 'profile/body', 'profile/understand', 'profile/map', 'profile/activities', 'profile/perfs', 'profile/climbing', 'profile/goals', 'profile/equipment', 'profile/prefs', 'profile/public', 'profile/mine',
  // 8.61.0 : rubriques du rangement n° 2 (Mon corps en 5 rubriques, Affichage en rubriques, Mon compte).
  'profile/bMeasures', 'profile/bForm', 'profile/bChange', 'profile/bPrefs', 'profile/bPain',
  // S23 (25/12) : l'onglet Progrès est réuni à Profil ; deux anciennes adresses restent visitées (elles mènent à la nouvelle page).
  'profile/training', 'profile/journal', 'profile/analyses', 'profile/lab', 'profile/annee', 'profile/phases', 'progress/summary', 'progress/records',
  'settings/main', 'settings/display', 'settings/session', 'settings/notifs', 'settings/help', 'settings/data', 'settings/backup', 'settings/integrations', 'settings/sync', 'settings/updates', 'settings/bug', 'settings/admin',
  'settings/account', 'settings/dTheme', 'settings/dA11y', 'settings/dColors', 'settings/dHelp', 'settings/dLayout', 'settings/dMien', 'settings/appareil', 'settings/corbeille', 'settings/impact', 'settings/horsligne', 'settings/news',
];
/** Groupes des essais « chaque bouton » et « chaque formulaire » : les pages de l'ancien Progrès gardent leur propre groupe. */
const PROGRES = /^(progress\/|profile\/(training|journal|analyses|lab|annee)$)/;
export const GROUPES = { accueil: (r) => r.startsWith('home/'), bibliotheque: (r) => r.startsWith('library/'), profil: (r) => r.startsWith('profile/') && !PROGRES.test(r), progres: (r) => PROGRES.test(r), parametres: (r) => r.startsWith('settings/') };
export const ADMIN_ROUTES = ['settings/release', 'settings/plan', 'settings/studio', 'settings/studioSet/inexistant', 'settings/audit', 'settings/lab', 'settings/health', 'settings/maint', 'settings/code', 'settings/codeItem/inexistant', 'settings/assistant', 'settings/content', 'settings/look', 'settings/changes', 'settings/members', 'settings/bugs', 'settings/users', 'settings/push', 'settings/aPeople', 'settings/aInbox', 'settings/aEdit', 'settings/aAI', 'settings/aTech'];
