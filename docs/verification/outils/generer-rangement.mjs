// Outil V3 : produit RANGEMENT_AVANT_APRES.md (une ligne par élément de l'inventaire) à partir de inventaire.json
// et de la carte de rangement proposée ci-dessous. Lecture seule : ne modifie aucun fichier du site.
// Usage : node generer-rangement.mjs <inventaire.json> <sortie.md> <entete.md>
import fs from 'node:fs';
const [invFile, outMd, headFile] = process.argv.slice(2);
const inv = JSON.parse(fs.readFileSync(invFile, 'utf8')), E = inv.elements;
const esc = (s) => String(s ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ');
const idOf = (chemin) => E.find((e) => e.type === 'Écran' && e.chemin === chemin)?.id;
// ── Carte proposée : chemin actuel -> [emplacement proposé, raison, doublon avec (chemins), à confirmer]
const M = {};
const put = (chemins, nouveau, raison, dup = [], conf = 'non') => { for (const c of [].concat(chemins)) M[c] = { nouveau, raison, dup, conf }; };
put(['#/home', '#/home/dash'], 'Accueil', 'Entrée « Je m’entraîne aujourd’hui » : séance express, séance du jour, planning. Inchangée (Visibilité de l’état du système).');
put('#/home/cal', 'Accueil > Planning', 'Le planning répond à « qu’est-ce que je fais cette semaine ? » : reste sous Accueil.');
put('#/home/setup', 'Accueil > Compléter mon profil sportif (rappel) ; même fonction que Profil > Mes sports', 'Même questionnaire que « Mettre à jour mon profil sportif » (Profil) : un seul endroit principal (Profil > Mes sports), l’Accueil garde seulement le rappel.', ['#/profile'], 'oui');
put('#/home/dash (état « Personnaliser l’Accueil »)', 'Paramètres > Affichage > Organiser mes écrans', 'Éditeur de page : il se règle dans Affichage, pas sur l’Accueil (Contrôle et liberté).');
put(['#/library', '#/library/home'], 'Séances', 'Entrée « Préparer une séance » : 6 groupes (Créer, Mes séances, Séances prêtes, Exercices, Mes phases, Communauté).');
put('#/library/seances', 'Séances > Mes séances', 'Liste de mes séances (actives, modèles, archivées).');
put('#/library/seance/<id>', 'Séances > Mes séances > fiche d’une séance', 'Fiche d’une séance : inchangée.');
put(['#/library/common', '#/library/common-detail', '#/library/shared-edit'], 'Séances > Communauté > Bibliothèque commune', 'Séances partagées par d’autres membres. Contredit « Sport pour Martin seul » (EX-010) : regroupée dans une seule entrée facultative en attendant la réponse (question 1).', [], 'oui');
put('#/library/import', 'Séances > Créer > Coller un texte', 'Une façon de créer parmi d’autres : doit être dans « Créer ».', ['#/home'], 'non');
put('#/library/generate', 'Séances > Créer > Séance sur mesure', 'Une façon de créer (séance adaptée à la forme du jour). À ne pas confondre avec « Me proposer une séance » (Progrès) qui ouvre une autre page (« Créer une séance », V : visite).', [], 'oui');
put('#/library/climbplan', 'Séances > Créer > Je règle chaque étape', 'Même page ouverte par « Me proposer une séance » (Progrès, V : visite), « Créer une séance » (Accueil) et « Je règle chaque étape » : un seul nom, « Je règle chaque étape ».', ['#/home', '#/progress'], 'oui');
put('#/library/stretch', 'Séances > Séances prêtes > Étirements', 'Séance d’étirement prête : même famille que le carnet.');
put('#/library/catalog', 'Séances > Séances prêtes > Carnet de séances', 'Les 513 séances prêtes.');
put('#/library/gym', 'Séances > Séances prêtes > Ma salle de sport', 'Machines et séance du jour en salle : à rapprocher de Profil > Mes lieux et matériel (même sujet : le matériel).', ['#/profile/equipment'], 'oui');
put('#/library/exercises', 'Séances > Exercices', 'Liste des exercices ; regroupe « Top exercices pour toi » et la recherche.');
put('#/library/best', 'Séances > Exercices > Top exercices pour toi', 'Sous-page des exercices (le bouton de retour dit déjà « ‹ Exercices »).');
put('#/library/search', 'Séances > Exercices > Rechercher', 'Recherche de séances et d’exercices. Distincte de la recherche de fonctions de l’en-tête (« Rechercher dans l’app ») : deux recherches à nommer différemment.', ['en-tête : findOpen'], 'oui');
put('#/library/moments', 'Séances > Mes phases', 'Les phases (échauffement, spray wall…) servent à construire des séances : leur place est dans Séances. Même contenu que #/profile/phases.', ['#/profile/phases'], 'oui');
put('#/profile/phases', 'Séances > Mes phases (adresse de Profil = simple raccourci)', 'Même page que #/library/moments, deux adresses et deux entrées de menu.', ['#/library/moments'], 'oui');
put(['#/progress', '#/progress/summary'], 'Progrès', 'Entrée « Où j’en suis » : 6 groupes (Journal, Records mesures et tests, Objectifs, Analyse, Carnet d’escalade, Bilans et souvenirs). Aujourd’hui : 9 boutons à plat et 2 liens vers Profil.');
put(['#/progress/history', '#/progress/timeline', '#/progress/journal'], 'Progrès > Journal', 'Trois adresses pour une seule page « Journal » ; un seul endroit principal. Y rapprocher « Raconter ma séance » (Accueil) et le journal de grimpe du Carnet.', ['#/profile/climbing'], 'oui');
put('#/progress/records', 'Progrès > Records, mesures et tests', 'Place principale (mesure l’évolution). Même page que #/profile/perfs.', ['#/profile/perfs'], 'oui');
put('#/profile/perfs', 'Progrès > Records, mesures et tests (adresse de Profil = redirection)', 'Même page que #/progress/records : doublon à supprimer, l’ancienne adresse redirige.', ['#/progress/records'], 'oui');
put('#/profile/bilan', 'Progrès > Records, mesures et tests > Mon bilan physique', 'Les tests guidés mesurent le niveau : même sujet que Records et mesures, qui a aussi « Faire les tests guidés ».', ['#/progress/records'], 'oui');
put('#/progress/analyses', 'Progrès > Analyse > Tendances et diagnostics', 'Aujourd’hui le bouton retour dit « ‹ Mon analyse » (Profil) : page de Progrès qui dépend de Profil.', ['#/profile/analyse'], 'oui');
put('#/progress/lab', 'Progrès > Analyse > Lab (expériences)', 'Idem. Nom proche de « Laboratoire » de l’administration (#/settings/lab) : deux choses appelées Lab.', ['#/settings/lab'], 'oui');
put('#/profile/analyse', 'Progrès > Analyse (page d’entrée du groupe)', 'Cette page n’est qu’un sommaire de 4 liens (capacités, tendances, pourquoi, lab) : elle devient la page d’entrée du groupe Analyse dans Progrès.', ['#/progress/analyses'], 'oui');
put('#/profile/map', 'Progrès > Analyse > Mes capacités', 'Forces et points faibles : une analyse, donc Progrès.', [], 'oui');
put('#/profile/understand', 'Profil > Ce que l’app a compris > Pourquoi ces conseils', 'Explique ce que l’app sait de moi : fait partie de « ce que l’app a compris » (Profil).');
put('#/profile/memory', 'Profil > Ce que l’app a compris > Mémoire d’entraînement', 'Même groupe que « Pourquoi ces conseils ».');
put(['#/profile', '#/profile/goal', '#/profile/home'], 'Profil', 'Entrée « Moi » : ce qui décrit la personne (sports, corps, lieux, listes, partage). Passe de 12 entrées à 6.');
put('#/profile/activities', 'Profil > Mes sports', 'Sports pratiqués, niveau, cotations et styles. Reçoit aussi le questionnaire « Mettre à jour mon profil sportif ».', ['#/home/setup']);
put('#/profile/body', 'Profil > Mon corps et mes préférences', 'Poids, douleurs, préférences : décrit la personne. Les « zones à ménager » de Mes ajouts font doublon avec « Douleurs ».', ['#/profile/mine'], 'oui');
put('#/profile/equipment', 'Profil > Mes lieux et matériel', 'Lieux et matériel : regroupe aussi « Mon matériel » (Mes ajouts) et « Mon pan ».', ['#/library/gym', '#/profile/mine'], 'oui');
put('#/profile/mine', 'Profil > Mes listes personnelles', 'Listes ajoutées par la personne : chaque liste a un autre endroit naturel (zones à ménager → Mon corps ; matériel → Mes lieux ; phases → Séances).', ['#/profile/body', '#/profile/equipment', '#/profile/phases'], 'oui');
put('#/profile/public', 'Profil > Partage', 'Choix de partage du profil public : contredit « Sport pour Martin seul » (EX-010) ; gardé et regroupé en attendant la question 1.', [], 'oui');
put('#/profile/goals', 'Progrès > Objectifs', 'Un objectif se suit dans le temps (rythme, date visée) : Progrès. Regroupe « Lancer une saison » et « Trouver mon objectif ».', [], 'oui');
put('#/profile/climbing', 'Progrès > Carnet d’escalade', 'Journal de blocs et voies, projets, pyramide : un suivi, donc Progrès. Le « journal » des blocs et voies existe déjà dans Progrès > Journal : à fusionner ou relier.', ['#/progress/history'], 'oui');
put('#/settings/main', 'Paramètres', 'Entrée : 7 lignes (déjà dans le modèle jugé réussi).');
put('#/settings', 'Paramètres', 'Entrée : 7 lignes (déjà dans le modèle jugé réussi).');
put('#/settings/account', 'Paramètres > Mon compte', 'Nom, mot de passe, déconnexion, suppression (décision 11).');
put('#/settings/notifs', 'Paramètres > Notifications', 'Inchangé. Un bouton « Notifications » existe aussi dans l’en-tête : raccourci accepté.');
put('#/settings/display', 'Paramètres > Affichage', 'Clair/sombre, texte, couleurs, aperçus. Les aperçus sont à juger en V5.');
put('#/settings/session', 'Paramètres > Affichage > Pendant la séance', 'Voix, sons, vibration : déjà ouvert depuis Affichage ; décrire cette place dans le menu.');
put('#/settings/data', 'Paramètres > Données', 'Ce que le site sait de moi, sauvegarde, import/export. Regroupe Synchronisation et Applications connectées.', ['#/settings/sync', '#/settings/integrations'], 'oui');
put('#/settings/sync', 'Paramètres > Données > Synchronisation', 'Même sujet que Données ; page séparée aujourd’hui.');
put('#/settings/integrations', 'Paramètres > Données > Applications connectées', 'Strava et import : même sujet que Données.');
put(['#/settings/news', '#/settings/help', '#/settings/updates', '#/settings/bug'], 'Paramètres > Aide et nouveautés', 'Quatre pages d’aide et de nouveautés (Nouveautés et aide, Aide, Toutes les mises à jour, Signaler un bug) sous une seule entrée ; l’« ? » de l’en-tête y mène.', ['#/settings/news', '#/settings/help', '#/settings/updates'], 'oui');
put('#/settings/admin', 'Paramètres > Administration', 'Entrée de 6 groupes : modèle jugé réussi par Martin.');
put(['#/settings/aPeople', '#/settings/users', '#/settings/maintMode'], 'Paramètres > Administration > Personnes et accès', 'Adresses anciennes d’un même groupe (page identique : V). Le mode maintenance y est rangé : à confirmer (il concerne le site entier).', [], 'oui');
put(['#/settings/aInbox', '#/settings/members', '#/settings/bugs'], 'Paramètres > Administration > Signalements et demandes', 'Adresses anciennes d’un même groupe (page identique : V).');
put('#/settings/content', 'Paramètres > Administration > Séances, exercices et objectifs', 'Inchangé.');
put(['#/settings/aEdit', '#/settings/studio', '#/settings/look', '#/settings/changes'], 'Paramètres > Administration > Modifier le site', 'Adresses anciennes d’un même groupe (page identique : V).');
put('#/settings/studioSet', 'Paramètres > Administration > Modifier le site > Brouillon', 'Sous-page de Modifier le site.');
put('#/settings/icons', 'Paramètres > Administration > Modifier le site > Icône de l’appli', 'Décision 9 : seuls les administrateurs changent l’icône. Le titre actuel « Essais d’icônes sur mon compte » ne le dit pas : à renommer.', [], 'oui');
put(['#/settings/aAI', '#/settings/lab', '#/settings/assistant'], 'Paramètres > Administration > IA du site', 'Adresses anciennes d’un même groupe (page identique : V). « Laboratoire » ici et « Lab » dans Progrès : même mot, deux sens.', ['#/progress/lab'], 'oui');
put(['#/settings/aTech', '#/settings/audit', '#/settings/health', '#/settings/maint', '#/settings/code', '#/settings/push'], 'Paramètres > Administration > Données et sauvegardes', 'Adresses anciennes d’un même groupe (page identique : V).');
put('#/settings/codeItem', 'Paramètres > Administration > Données et sauvegardes > Propositions de code', 'Sous-page : une proposition de code.');
for (const k of ['(lecteur de séance, état 1)', '(lecteur de séance, état 2)', '(lecteur de séance, état 3)', '(lecteur de séance)']) put(k, 'Lecteur de séance (plein écran, inchangé)', 'Écran de la séance en cours : volontairement séparé du reste ; non rangé.');
const NOUVEAUX = { '#/home/dash (état « Personnaliser l’Accueil »)': 1 };
const loc = (chemin) => M[chemin] || (chemin.startsWith('(lecteur de séance') ? M['(lecteur de séance)'] : null) || M[chemin] || M[chemin.split(' › ')[0]] || M[chemin.split(' › ')[0].replace(/ \(état.*$/, '')] || null;
// ── Fichier -> emplacement (actions non vues à l'écran : classement d'après le NOM du fichier, sans l'avoir lu)
const F = { 'public/views-climbplan.js': 'Séances > Créer > Je règle chaque étape', 'public/views-profile.js': 'Profil (ou Progrès pour Records, Objectifs, Analyse, Carnet : selon l’écran)', 'public/views-library.js': 'Séances', 'public/views-climb.js': 'Progrès > Carnet d’escalade', 'public/content.js': 'Hors écran (contenu du site)', 'public/views-home.js': 'Accueil', 'public/views-settings.js': 'Paramètres', 'public/app.js': 'Commun à toutes les pages', 'public/views-progress.js': 'Progrès', 'public/views-studio.js': 'Paramètres > Administration > Modifier le site', 'public/views-planning.js': 'Accueil > Planning', 'public/views-forme.js': 'Accueil > Forme du jour', 'public/views-sports.js': 'Profil > Mes sports', 'public/views-group.js': 'Profil > Partage (groupes)', 'public/views-setup.js': 'Profil > Mes sports (questionnaire)', 'public/views-gym.js': 'Séances > Séances prêtes > Ma salle de sport', 'public/views-story.js': 'Progrès > Bilans et souvenirs', 'public/views-catalog.js': 'Séances > Séances prêtes > Carnet de séances', 'public/views-program.js': 'Séances (programme)', 'public/timer.js': 'Accueil > Chrono et minuteur', 'public/views-gen.js': 'Séances > Créer > Séance sur mesure', 'public/views-agenda.js': 'Accueil > Planning', 'public/views-assistant.js': 'Assistant (à ranger : question 4)', 'public/app-icons.js': 'Paramètres > Administration > Modifier le site > Icône de l’appli', 'public/views-stretch.js': 'Séances > Séances prêtes > Étirements', 'public/views-maintenance.js': 'Paramètres > Administration > Personnes et accès > Mode maintenance', 'public/layout.js': 'Paramètres > Affichage > Organiser mes écrans', 'public/views-goalfinder.js': 'Progrès > Objectifs', 'public/views-goalwizard.js': 'Progrès > Objectifs', 'public/views-community.js': 'Séances > Communauté', 'public/views-ai.js': 'Paramètres > Administration > IA du site', 'public/duo.js': 'Séances > Communauté (séance à deux)', 'public/nav.js': 'Commun à toutes les pages', 'public/views-integrations.js': 'Paramètres > Données > Applications connectées', 'public/views-adapt.js': 'Séances > Mes séances (adapter)', 'public/views-coach.js': 'Assistant (à ranger : question 4)', 'public/views-motiv.js': 'Progrès > Bilans et souvenirs', 'public/reminders.js': 'Paramètres > Notifications', 'public/views-routines.js': 'Séances > Mes séances (routines)', 'public/share.js': 'Séances > Communauté (liens partagés)', 'public/tour.js': 'Paramètres > Aide et nouveautés (visite guidée)', 'public/views-express.js': 'Accueil > Séance express', 'public/views-choices.js': 'Paramètres > Administration > Séances, exercices et objectifs', 'public/demo.js': 'Commun à toutes les pages', 'public/find-ui.js': 'En-tête > Rechercher dans l’app', 'public/views-experience.js': 'Paramètres > Affichage', 'public/player.js': 'Lecteur de séance (plein écran, inchangé)', 'public/shots.js': 'Paramètres > Aide et nouveautés > Signaler un bug', 'public/admin-search.js': 'Paramètres > Administration (recherche)', 'public/views-check.js': 'Séances > Mes séances (vérifier ma séance)', 'public/inbox.js': 'En-tête > Notifications', 'public/start.js': 'Commun à toutes les pages' };
const NAV_TAB = { setSub: 'settings', homeSub: 'home', libSub: 'library', profSub: 'profile', progSub: 'progress', goProfile: 'profile', goProgress: 'progress' };
const rows = [];
const dupNames = (list) => list.map((c) => idOf(c) || c).join(', ');
for (const e of E) {
  let nouveau = '', raison = '', dup = '', conf = 'non';
  if (e.type === 'Écran') { const m = loc(e.chemin); if (m) { nouveau = m.nouveau; raison = m.raison; dup = dupNames(m.dup); conf = m.conf; } else { nouveau = '(à placer)'; raison = 'écran non prévu dans la carte'; conf = 'oui'; } }
  else if (e.type === 'Route API') { nouveau = 'Inchangée (serveur)'; raison = 'Le rangement de l’écran ne change pas l’API.'; }
  else if (e.type === 'Autre point d\'entrée') { nouveau = 'Inchangé'; raison = 'Fonctionnement technique, pas un écran à ranger.'; }
  else if (e.type.startsWith('Action non vue')) { const f = (e.source || '').split(':')[0]; nouveau = F[f] || (f === '(non définie)' ? 'Lecteur de séance (plein écran, inchangé)' : 'À placer (fichier ' + f + ')'); raison = 'Classée d’après le nom du fichier source (' + f + '), sans l’avoir lu : H.'; conf = 'oui'; }
  else if (e.type === 'Menu (barre du bas)' || e.type === 'Menu (en-tête)') { nouveau = 'Inchangé : ' + (e.type === 'Menu (barre du bas)' ? 'barre du bas à 4 onglets' : 'en-tête'); raison = 'Élément commun à toutes les pages, déjà validé (Recettes comme modèle).'; }
  else {
    const hosts = (e.ou && e.ou.length ? e.ou : [e.chemin]).map((h) => h.replace(/ \(\d+ pages?\)$/, ''));
    const common = e.ou && e.ou.length >= 60;
    const locs = [...new Set(hosts.map((h) => loc(h)?.nouveau).filter(Boolean))];
    if (common) { nouveau = 'Inchangé : élément commun à presque toutes les pages'; raison = 'Présent sur ' + e.ou.length + ' pages.'; }
    else if (locs.length === 1) { nouveau = locs[0]; raison = 'Suit son écran.'; }
    else if (locs.length > 1) { nouveau = locs[0] + ' (+ ' + (locs.length - 1) + ' autre(s) endroit(s))'; raison = 'Présent dans ' + locs.length + ' endroits proposés : ' + locs.slice(0, 4).join(' ; ') + (locs.length > 4 ? ' ; …' : ''); const shortcut = /pathGo|goPath|goSpot|setSub|homeSub|libSub|profSub|progSub|goProfile|goProgress/.test(e.act || ''); conf = shortcut ? 'non' : 'oui'; if (!shortcut) dup = hosts.slice(0, 4).join(' ; '); else raison += ' (raccourci accepté : plan §7.5)'; }
    else { const m = loc(e.chemin) || (e.type.includes('fenêtre') && loc(e.chemin)); nouveau = m ? m.nouveau : 'Avec son écran (' + e.chemin + ')'; raison = 'Suit son écran.'; }
    const tgt = e.act && NAV_TAB[e.act] && e.cible ? `#/${NAV_TAB[e.act]}/${e.cible}` : (e.fait.match(/vers (\w+\/\w+)/) ? '#/' + e.fait.match(/vers (\w+\/\w+)/)[1] : '');
    if (tgt && loc(tgt) && !common) { const t = loc(tgt).nouveau; raison += ' Mène à « ' + t + ' » : texte du bouton à garder cohérent.'; }
  }
  rows.push({ id: e.id, type: e.type, actuel: e.chemin, nom: e.nom, nouveau, raison, dup, conf });
}
const head = fs.readFileSync(headFile, 'utf8').replaceAll('{{TOTAL}}', String(rows.length)).replaceAll('{{CONF}}', String(rows.filter((r) => r.conf === 'oui').length));
const byNew = {}; for (const r of rows) { const k = r.nouveau.split(' > ').slice(0, 2).join(' > '); byNew[k] = (byNew[k] || 0) + 1; }
let md = head + `\n## Tableau complet : une ligne par élément de l'inventaire (${rows.length} lignes)\n\n| ID inventaire | Type | Emplacement actuel | Nom | Emplacement proposé (grosse entrée > groupe) | Raison | Doublon avec | À confirmer |\n|---|---|---|---|---|---|---|---|\n${rows.map((r) => `| ${r.id} | ${esc(r.type)} | ${esc(r.actuel)} | ${esc(r.nom.slice(0, 80))} | ${esc(r.nouveau)} | ${esc(r.raison)} | ${esc(r.dup)} | ${r.conf} |`).join('\n')}\n`;
fs.writeFileSync(outMd, md);
fs.writeFileSync('/tmp/rangement.json', JSON.stringify(rows));
const ids = new Set(rows.map((r) => r.id)); if (ids.size !== E.length || rows.length !== E.length) { console.error('ERREUR : nombre de lignes différent', rows.length, E.length); process.exit(1); }
console.log('lignes', rows.length, '= éléments', E.length, ' à confirmer', rows.filter((r) => r.conf === 'oui').length);
console.log(Object.entries(byNew).sort((a, b) => b[1] - a[1]).slice(0, 25).map((x) => x.join(' : ')).join('\n'));
