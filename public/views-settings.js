import { aboutMe } from './aboutme.js';
import { rubForm, formeOf, rubSeen, rubAway } from './rubriques.js';
import { vIntegrations } from './views-integrations.js';
import { advancedUI } from './views-experience.js';
import { appIconsCard, notificationIconsCard, siteIconCard } from './app-icons.js';
import { registerPaths } from './pathlinks.js';
import { adminSearchCard } from './admin-search.js';
import { vMaintMode } from './views-maintenance.js';
import { TOOL_HUB, adminShows } from './admin-pages.js';
import { vRelease, releaseState } from './views-release.js';
import { vPlan } from './views-plan.js';
import { vPropositions } from './views-propositions.js';
import { vAccess, myRolesCard } from './views-access.js';
import { motsSetting } from './views-mots.js';
import { vImpact } from './views-impact.js';
import { vDevice, vTrash, vOffline } from './views-common.js';
// views-settings.js — Paramètres : séance, apparence, compte, données (export / import JSON, import CSV),
// synchronisation et diagnostic, administration (EDIT_PASSWORD vérifié par le serveur), signalement de bug.
import { PAGE_INTRO } from './pagetour.js';
import { h, raw, icon, $, toast, openSheet, closeSheet, ask, seg, chip, tag, empty, fmtDateTime, fmtDay, relDate, buzzOk, skeleton, subHead, menuList, whenReleased, openAround } from './ui.js';
import { shotField, shotsOf, shotsPayload, clearShots, shotsView } from './shots.js';
import { isLocal } from './appareil.js';
import { device, adminSite, S, ACT, SUBMIT, CHG, INPUT, APP_VERSION, ctx, go, render, api, queue, saveSettings, syncAll, retryFailed, discardFailed, restoreConflict, pendingCount, persistNow, clearLocal, DEFAULT_SETTINGS, putItem, itemsOf, addHistory, saveEvent, ls, own, writePending, persist, bump, syncSoon, accountToken, accountMatches, lireUneFois } from './state.js';
import { uid, normalizeSession } from './shared.js';
import { cleanItem, itemKey } from './items.js';
import { planImport, deletedSince, checkBackup } from './backup.js';
import { parseCSV, proposeMapping, checkMapping, proposeMetricMap, buildImport, TARGETS, MAX_CSV_BYTES } from './csv.js';
import { describeOp } from './outbox.js';
import { installCard, openSetup, showTour } from './views-setup.js';
import { isInstalled } from './install.js';
import { SOUND_STYLES, beep } from './sound.js';
import { remindersCard, notifState } from './reminders.js';
import { GROSSES, missedGroups } from './news.js';
import { filterBugs } from './adminlist.js';
import { vStudio, vStudioSet, vAudit, vLab, vHealth, vMaint, vCode, vCodeItem, canRole, ROLE_L } from './views-studio.js';
import { FAQ, faqParSujet, faqCherche } from './help.js';
import { bothUnits } from './units.js';
/** 8.47.0 (C-32) : exemples écrits en dur avec l'équivalent en lb ou miles si « Livres et miles ». */
const U2 = (t) => bothUnits(t, S.settings);
import { faqAdminButtons, announcements, loadGlobal } from './content.js';
import { vAdminContent, vAdminLook, vAdminChanges, globalChanges } from './content.js';
import { globalItems } from './global.js';
import { vAssistant } from './views-assistant.js';
import { vSources } from './views-catalog.js';
import { CAPACITIES, ACTIVITIES } from './model.js';

import { APPEAR_OPTS } from './appeardef.js';
export const APPEAR_KEYS = ['mode', 'palette', 'accent', 'shape', 'radius', 'size', 'density', 'motion', 'vibe', 'easy', 'cb', 'big', 'contrast', 'tint'];
export const VIBES = [['classique', 'Carnet de montagne', 'Titres de carnet, fond de carte'], ['sobre', 'Sobre', 'Fond uni, sans dessin'], ['kraft', 'Carnet kraft', 'Grands titres, papier kraft, tickets'], ['chaleureux', 'Chaleureux', 'Tons chauds, tout en douceur'], ['muscu', 'Salle de muscu', 'Noir, rouge, énergique'], ['nature', 'Grand air', 'Vert forêt, esprit falaise'], ['minimal', 'Minimal', 'Épuré, sans effets'], ['neon', 'Néon', 'Sombre et lumineux']];
/** Deux groupes, 7 choix au plus dans chacun : les simples d'abord, les plus marquées ensuite. */
const VIBE_GROUPS = [['vibe', 'Simples', ['classique', 'sobre', 'minimal']], ['vibe-more', 'Plus marquées', ['kraft', 'chaleureux', 'muscu', 'nature', 'neon']]];
/** 12 couleurs nommées (23/12, idée reprise de Recettes), en deux groupes de 7 choix au plus : [palette, couleur, nom].
    Sans palette : couleur posée par-dessus. Claires pour le mode sombre ; en clair, boot.js les fonce juste assez pour rester lisibles. */
const COLOR_GROUPS = [
  ['couleurs-chaudes', 'Chaudes', [['gres', '#d4a056', 'Or'], ['', '#fb923c', 'Orange'], ['corail', '#ef6f5e', 'Rouge'], ['', '#fb6f92', 'Framboise'], ['rose', '#f472b6', 'Rose']]],
  ['couleurs-fraiches', 'Fraîches et neutres', [['granit', '#5fa8d3', 'Bleu'], ['', '#2dd4bf', 'Turquoise'], ['foret', '#5cb87a', 'Vert'], ['', '#b5bd4c', 'Olive'], ['encre', '#a78bfa', 'Violet'], ['', '#b8bcc4', 'Gris'], ['contraste', '#ffd60a', 'Contraste fort']]],
];
const SUBS = [['main', 'Paramètres'], ['acces', 'Qui a accès à quoi'], ['account', 'Mon compte'], ['news', 'Nouveautés et aide'], ['display', 'Affichage'], ['dTheme', 'Clair ou sombre et taille du texte'], ['dA11y', 'Accessibilité'], ['dColors', 'Couleurs et ambiance'], ['dHelp', 'Unités, mots et langue'], ['appareil', 'Sur cet appareil ou sur mon compte'], ['corbeille', 'Corbeille'], ['impact', 'Énergie et eau'], ['horsligne', 'Avec ou sans Internet'], ['session', 'Pendant la séance'], ['dLayout', 'Organiser mes écrans'], ['notifs', 'Notifications'], ['help', 'Aide'], ['data', 'Mes données'], ['backup', 'Sauvegarder et importer'], ['integrations', 'Applications connectées'], ['sync', 'Synchronisation'], ['updates', 'Dernière mise à jour'], ['bug', 'Signaler un bug'], ['admin', 'Administration'], ['studio', 'Studio'], ['studioSet', 'Lot'], ['audit', 'Journal'], ['lab', 'Essais de l’assistant'], ['health', 'Santé des données'], ['maint', 'Maintenance'], ['maintMode', 'Suspendre ou ouvrir le site'], ['code', 'Propositions de code'], ['codeItem', 'Proposition'], ['assistant', 'Assistant du site'], ['content', 'Contenu de l’app'], ['look', 'Textes et apparence'], ['changes', 'Tout ce qui a été modifié'], ['members', 'Propositions des membres'], ['bugs', 'Signalements'], ['users', 'Comptes et rôles'], ['push', 'Annonces de mise à jour'], ['icons', 'Icône de l’appli'], ['aPeople', 'Membres et accès'], ['aInbox', 'Messages des membres'], ['aEdit', 'Modifier le site'], ['aAI', 'IA du site'], ['aTech', 'Santé et journal'], ['release', 'Mises en ligne'], ['plan', 'Plan du site'], ['propositions', 'Propositions']];
/** Rubriques des paramètres : une ligne claire par rubrique, comme les réglages d'un téléphone. */
// Organisation reprise du Livre de recettes (Martin, 10 déc. 2026) : un titre simple et englobant, et en sous-titre ce
// qu'il y a dedans, comme les réglages d'un téléphone. Rien à dérouler. Les autres pages sont rangées dans ces rubriques (HUB).
const MENU = [
  ['account', '👤', 'Mon compte', 'Nom, mot de passe, déconnexion, suppression'],
  ['notifs', '🔔', 'Notifications', 'Rappels de séance, mises à jour, appareils qui reçoivent'],
  ['display', '🎨', 'Affichage', 'Clair ou sombre, taille du texte, accessibilité, couleurs, unités, pendant la séance'],
  ['data', '💾', 'Mes données', 'Sauvegarder et importer, synchronisation, applications connectées, corbeille'],
  ['news', '🆕', 'Nouveautés et aide', 'Mises à jour, aide, partager le site, signaler un bug, proposer une idée'],
  ['admin', '🛡️', 'Administration', 'Contenu, personnes, IA, modifier le site, santé et journal'],
];
/** Pages rangées dans une rubrique : [id, icône, titre, sous-titre, action?] et leur rubrique (pour « ‹ Retour »). */
const HUB = {
  // Rangement n° 2, étape 2 (§3.6, plan validé par Martin le 17/12) : Affichage en 6 rubriques, une page chacune.
  display: [['dTheme', '🌗', 'Clair ou sombre et taille du texte', 'Thème, teinte du sombre, taille du texte'], ['dA11y', '♿', 'Accessibilité', 'Lecture facile, gros boutons, contraste, daltonisme, espacement, animations'],
    ['dColors', '🎨', 'Couleurs et ambiance', 'Ambiance, couleur principale, décor de saison'], ['dHelp', '📏', 'Unités, mots et langue', 'kilos ou livres, allure ou vitesse, langue'],
    ['session', '▶️', 'Pendant la séance', 'Voix, sons, vibration, repos et durée'], ['dLayout', '🧩', 'Organiser mes écrans', 'Ordre et contenu de l’accueil, de Séances, de Volume et progrès et du Profil']],
  data: [['backup', '📦', 'Sauvegarder et importer', 'Un fichier de toutes tes données, ou un tableau à importer'], ['sync', '🔄', 'Synchronisation', 'État de l’envoi de tes données'], ['integrations', '🔗', 'Applications connectées', 'Strava, montres et imports sportifs'], ['corbeille', '🗑️', 'Corbeille', 'Reprendre ce que tu as supprimé depuis moins de 30 jours']],
  // Utile rarement : rangé sous les quatre lignes (27/12).
  data2: [['appareil', '📱', 'Sur cet appareil ou sur mon compte', 'Choisir les réglages qui te suivent partout'], ['impact', '🌱', 'Énergie et eau', 'Ce que le site consomme, estimé avec ses sources']],
  news: [['updates', '🆕', 'Dernière mise à jour', 'Ce qui a changé, avec une visite pour le voir'], ['help', '❓', 'Aide', 'Visite guidée, questions fréquentes, sources'], ['horsligne', '📴', 'Avec ou sans Internet', 'Ce qui marche sans connexion, et ce qui en demande'],
    ['bug', '🐞', 'Signaler un bug', 'Un problème ? Dis-le nous'], ['idea', '💡', 'Proposer une amélioration', 'Une idée, une modification ? Les administrateurs répondent', 'ideaNew'],
    ['votes', '🗳️', 'Idées à voter', 'Les idées retenues par l’équipe : vote pour celles que tu veux', 'ideasOpen'], ['shareapp', '📲', 'Partager le site', 'Lien et QR code du site à montrer ou envoyer à un proche', 'shareApp']],
};
const HUB_OF = Object.fromEntries(Object.entries(HUB).flatMap(([hub, list]) => list.map(([k]) => [k, hub.replace('data2', 'data')])));
const hubRows = (hub) => { const list = (HUB[hub] || []).filter(([k]) => !(S.user.guest && ['sync', 'idea', 'votes', 'appareil'].includes(k)));
  const rubs = list.map(([k, ic, t, d, a]) => ({ id: k, ic: icon(k, ic), title: t, desc: d, act: a, body: a || !DISPLAY_VIEWS?.[k] ? null : () => DISPLAY_VIEWS[k]() }));
  if (list.length && formeOf(hub) !== 'liste') return rubForm(hub, rubs);
  const seen = rubSeen(hub, rubs), away = rubAway(rubs); // une rubrique supprimée l'est aussi en « liste de pages »
  return seen.length ? h`<div class="setmenu" data-choice-group="${hub}">${seen.map((x) => h`<button class="setrow" data-act="${x.act || 'setSub'}" data-id="${x.id}"><span class="sic" aria-hidden="true">${x.ic}</span><span class="grow"><b>${x.title}</b><small>${x.desc}</small></span><span class="chev">›</span></button>`)}</div>${away}` : away; };
// Les indications de chemin vers ces pages, écrites dans l'app, deviennent des liens (pas les actions).
registerPaths('Paramètres', 'settings', [...MENU, ...Object.values(HUB).flat()].filter((m) => m.length < 5).map(([id, , label]) => [label, id]));
registerPaths('Paramètres', 'settings', [['Données', 'data']]); // ancien nom, écrit dans les vieilles nouveautés
/** Partager le site : QR code qui ouvre l'adresse de l'app, comme si on la tapait. */
export const SITE_URL = 'https://seances-sport.pages.dev/';
ACT.shareApp = async () => {
  const { qrSvg } = await import('./share.js');
  openSheet(h`<div class="sharesheet center"><h2>📲 Partager l’app</h2><p class="small">Fais scanner ce QR code avec l’appareil photo d’un téléphone : il ouvre le site directement.</p>
    <div class="qrbox" id="appqr">${raw(qrSvg(SITE_URL))}</div><p class="small"><b>${SITE_URL.replace(/^https:\/\//, '').replace(/\/$/, '')}</b></p>
    <div class="grid2"><button class="btn pri" data-act="shareAppNative">📤 Envoyer le lien</button><button class="btn" data-act="shareAppCopy">📋 Copier le lien</button></div>
    <button class="btn" data-act="shareAppSave">⬇️ Télécharger le QR code (pour l’imprimer ou l’afficher)</button></div>`);
};
ACT.shareAppNative = () => { if (navigator.share) navigator.share({ title: 'Séances entraînement', text: 'L’app que j’utilise pour mes séances :', url: SITE_URL }).catch(() => {}); else ACT.shareAppCopy(); };
ACT.shareAppCopy = async () => { try { await navigator.clipboard.writeText(SITE_URL); toast('Lien copié'); } catch { toast(SITE_URL, 5000); } };
ACT.shareAppSave = () => {
  const svg = document.querySelector('#appqr svg'); if (!svg) return;
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([svg.outerHTML], { type: 'image/svg+xml' })); a.download = 'qr-seances-sport.svg';
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); toast('QR code téléchargé');
};
const guestNeed = (what) => h`<div class="card acc-b"><h3>🔒 Compte nécessaire</h3><p class="small">${what} demande un compte (gratuit). En le créant, tout ce que tu as fait en mode invité est conservé.</p><button class="btn pri" data-act="guestUpgrade">Créer mon compte</button></div>`;
/* Pages de l'administration : d'où l'on vient (retour) et leur titre. */
// 11/12 soir (Martin : « Administration très mal rangée ») : 6 grandes rubriques, chacune avec ses outils ; le retour mène à la rubrique.
const HUB_P = (k, l) => [k, l];
// 12/12 : un outil d'une rubrique s'affiche sur la page de sa rubrique (TOOL_HUB) ; le retour mène à l'Administration.
const HUB_TITLE = { aPeople: '👥 Personnes et accès', aInbox: '📬 Signalements et demandes', aEdit: '✏️ Modifier le site', aAI: '💬 IA du site', aTech: '🩺 Santé et journal' };
const ADMIN_PARENT = { aPeople: ['admin', 'Administration'], aInbox: ['admin', 'Administration'], aEdit: ['admin', 'Administration'], aAI: ['admin', 'Administration'], aTech: ['admin', 'Administration'],
  ...Object.fromEntries(Object.keys(TOOL_HUB).map((k) => [k, ['admin', 'Administration']])),
  acces: HUB_P('aPeople', 'Personnes et accès'), content: ['admin', 'Administration'], icons: HUB_P('aEdit', 'Modifier le site'), plan: HUB_P('aEdit', 'Modifier le site'), propositions: HUB_P('aEdit', 'Modifier le site'),
  studioSet: ['studio', 'Brouillons et publication'], codeItem: ['code', 'Propositions de code'] };
const ADMIN_TITLE = { ...HUB_TITLE, acces: '🔑 Qui a accès à quoi', plan: '🗺️ Plan et idées', propositions: '🗺️ Plan et idées', changes: '🗺️ Plan et idées', icons: '🖼️ Essais d’icônes sur mon compte', content: '🧩 Séances, exercices et objectifs', studioSet: '📝 Brouillon et modifications', codeItem: '💻 Proposition' };
/** « Plan et idées » (27/12, même nom que Recettes) : un seul outil, trois onglets : Plan, Idées (propositions), Historique. */
const PI_TABS = [['plan', 'Plan'], ['propositions', 'Idées'], ['changes', 'Historique']];
const withTabs = (active, fn) => () => h`<nav class="chips" aria-label="Plan et idées" data-plan-tabs>${PI_TABS.map(([k, l]) => h`<button type="button" class="chip${k === active ? ' on' : ''}" data-act="setSub" data-id="${k}" aria-pressed="${k === active}">${l}</button>`)}</nav>${fn()}`;
const adminOnly = (fn, role) => () => (!S.user?.isAdmin ? h`<p class="small muted">Réservé aux administrateurs.</p>` : role && !canRole(role) ? h`<div class="card"><p class="small">Rôle « ${ROLE_L[role]} » nécessaire pour cette rubrique.</p></div>` : fn());
export function vSettings() {
  const subs = S.user.guest ? SUBS.filter(([k]) => k !== 'sync' && k !== 'appareil' && !ADMIN_PARENT[k] && k !== 'admin') : SUBS;
  const demande = S.sub.settings === 'dMien' ? 'display' : S.sub.settings; // « À ma façon » n'existe plus : les anciens liens ouvrent Affichage
  const sub = subs.some(([k]) => k === demande) ? demande : 'main';
  const views = { acces: adminOnly(vAccess, 'super'), plan: adminOnly(withTabs('plan', vPlan), 'content'), propositions: adminOnly(withTabs('propositions', vPropositions), 'content'), aPeople: () => vAdminHub('aPeople'), aInbox: () => vAdminHub('aInbox'), aEdit: () => vAdminHub('aEdit'), aAI: () => vAdminHub('aAI'), aTech: () => vAdminHub('aTech'), main: vMain, account: vAccount, news: vNews, display: vDisplay, dTheme: vDTheme, dA11y: vDA11y, dColors: vDColors,  dHelp: vDHelp, appareil: vDevice, corbeille: vTrash, impact: vImpact, horsligne: vOffline, dLayout: vDLayout, session: vSession, updates: vUpdates, notifs: vNotifs, help: vHelp, data: vData, backup: vBackup, integrations: vIntegrations, sync: vSync, admin: vAdmin, studio: vStudio, studioSet: vStudioSet, audit: vAudit, lab: vLab, health: vHealth, maint: vMaint, maintMode: adminOnly(vMaintMode, 'technical'), code: vCode, codeItem: vCodeItem, assistant: adminOnly(vAssistant), content: adminOnly(vAdminContent, 'content'), look: adminOnly(vAdminLook, 'content'), changes: adminOnly(withTabs('changes', vAdminChanges), 'content'), members: adminOnly(vAdminProposals, 'content'), bugs: adminOnly(vAdminBugs, 'technical'), users: adminOnly(vAdminUsers, 'users'), push: adminOnly(vAdminPush, 'technical'), release: adminOnly(vRelease, 'technical'), icons: adminOnly(vAdminIcons, 'content'), bug: () => (S.user.guest ? guestNeed('Envoyer un signalement') : vBug()) };
  DISPLAY_VIEWS = views;
  if (sub === 'main') return h`<h1>Paramètres</h1><p class="tiny muted pagehelp">${S.user.guest ? 'Mode invité' : S.user.username}${S.user.isAdmin ? ' · administrateur' : ''}</p>${views.main()}`;
  if (TOOL_HUB[sub]) {
    const hub = TOOL_HUB[sub], need = TOOL_ROLE[sub], ok = !need || need.some((r) => canRole(r)); jumpTo(sub === 'look' ? 'tools' : sub);
    return h`${subHead('setSub', 'admin', 'Administration', HUB_TITLE[hub])}${S.user?.isAdmin && !ok ? h`<div class="card"><p class="small">Rôle « ${ROLE_L[need[0]]} » nécessaire pour cette rubrique.</p></div>` : ''}${views[hub]()}`;
  }
  if (ADMIN_PARENT[sub]) { const [pk, pl] = ADMIN_PARENT[sub]; return h`${subHead('setSub', pk, pl, ADMIN_TITLE[sub] || sub)}${views[sub]()}`; }
  if (HUB_OF[sub]) { const hub = HUB_OF[sub]; return h`${subHead('setSub', hub, SUBS.find(([k]) => k === hub)[1], subs.find(([k]) => k === sub)[1])}${views[sub]()}`; }
  return h`${subHead('setSub', 'main', 'Paramètres', subs.find(([k]) => k === sub)[1])}${views[sub]()}`;
}
ACT.setSub = (el) => { go('settings', el.dataset.id); if ((el.dataset.id === 'admin' || el.dataset.id === 'aInbox') && S.user?.isAdmin) loadBugs(); if (el.dataset.id === 'bug' && !S.user?.guest) loadMyBugs(); };

/* ═════════ Accueil des paramètres : compte, rubriques, profil sportif, installation ═════════ */
const displayState = () => { const a = window.__sea.load(); return `${{ dark: 'Sombre', light: 'Clair', auto: 'Clair ou sombre automatique' }[a.mode] || 'Automatique'} · texte ${{ s: 'petit', l: 'grand', xl: 'très grand' }[a.size] || 'normal'} · couleurs, unités, pendant la séance`; };
function vMain() {
  const guestCard = S.user.guest ? h`<div class="card acc-b"><h3>👀 Mode invité</h3><p class="small">Tes données restent <b>uniquement sur cet appareil</b> : si tu effaces le navigateur ou changes de téléphone, elles sont perdues. Crée un compte gratuit pour les garder.</p>
        <button class="btn pri big" data-act="guestUpgrade">Créer mon compte (je garde mes données)</button>
        <div class="row wrapf"><button class="btn" data-act="guestLogin">J’ai déjà un compte</button><button class="btn danger" data-act="guestQuit">Quitter le mode invité</button></div></div>` : '';
  const entries = MENU.filter(([k]) => !(S.user.guest && ['admin'].includes(k)))
    .map((m) => (m[0] === 'account' && S.user.guest ? ['account', '👀', 'Mode invité', 'Créer un compte, se connecter, profil sportif'] : m));
  // Le réglage se voit dans la ligne, sans ouvrir la page (27/12, maquette) ; les autres lignes disent ce qu'on y trouve.
  const now = { notifs: S.user.guest ? '' : notifState(), display: displayState(), news: `Version ${APP_VERSION}, aide, partager, signaler un bug` };
  // Administration est à part, sous les cinq rubriques de tout le monde (maquette, 28/12).
  const rows = (list) => h`<div class="setmenu">${list.map(([k, ic, t, d, a]) => h`<button class="setrow" data-act="${a || 'setSub'}" data-id="${k}"><span class="sic" aria-hidden="true">${icon(k, ic)}</span><span class="grow"><b>${t}</b><small>${now[k] || d}</small></span><span class="chev">›</span></button>`)}</div>`;
  return h`<label class="findbox"><span aria-hidden="true">🔍</span><input type="search" data-input="setFind" placeholder="Ex. texte, rappel, mot de passe…" aria-label="Rechercher un paramètre" autocomplete="off"></label>
    <div id="setfindres" aria-live="polite"></div>
    <div class="setmain">${guestCard}${adminSite() ? h`<div class="card acc-b stack" data-site-admin><p class="small">Tu modifies le site : le crayon est en haut de chaque page.</p><button class="btn" data-act="siteLeave">✕ Quitter le site admin</button></div>` : ''}${rows(entries.filter(([k]) => k !== 'admin'))}${entries.some(([k]) => k === 'admin') ? rows(entries.filter(([k]) => k === 'admin')) : ''}${isInstalled() ? '' : installCard({ force: true })}
    <p class="tiny muted">Séances entraînement · version ${APP_VERSION}. Les séances et analyses suivent des principes d’entraînement publiés (sources citées) ; elles ne remplacent pas un avis médical.</p></div>`;
}
/* Mon compte : le compte, puis le profil sportif (ce qui permet à l'app de s'adapter). */
function vAccount() {
  const account = S.user.guest ? h`<div class="card acc-b"><h3>👀 Mode invité</h3><p class="small">Tes données restent uniquement sur cet appareil.</p><button class="btn pri" data-act="guestUpgrade">Créer mon compte (je garde mes données)</button>
      <div class="row wrapf"><button class="btn" data-act="guestLogin">J’ai déjà un compte</button><button class="btn danger" data-act="guestQuit">Quitter le mode invité</button></div></div>`
    : h`<div class="card"><h3 class="set-account-name">👤 ${S.user.username} ${S.user.isAdmin ? tag('administrateur', 'acc') : ''}</h3>
      <div class="row wrapf"><button class="btn" data-act="chpass">Changer le mot de passe</button><button class="btn" data-act="logout">Se déconnecter</button></div>
      <button class="btn ghost danger" data-act="delAccount">Supprimer mon compte</button></div>${myRolesCard()}`;
  return account;
}
/* Nouveautés et aide : aussi ouvert par l'icône « ? » en haut à gauche. */
function vNews() { return h`<p class="small muted">Ce qui a changé, l’aide, et pour nous écrire.</p>${hubRows('news')}`; }
function prefs() {
  const st = S.settings, a = window.__sea.load();
  const segA = (k, opts) => h`<div class="chips" data-choice-group="${k}">${opts.map(([v, l]) => chip(a[k] === v, l, `data-act="appear" data-k="${k}" data-v="${v}"`))}</div>`;
  const tog = ([k, l]) => h`<label class="chk"><input type="checkbox" data-change="pref" name="${k}" ${st[k] ? 'checked' : ''}> ${l}</label>`;
  return { st, a, segA, tog };
}
/* ═════════ La dernière mise à jour ═════════ */
function vUpdates() {
  // 28/12 (Martin) : seulement la dernière mise à jour, avec sa visite. Les anciennes, regroupées et sans visite, sont dans
  // l'administration (Mises en ligne).
  const notes = announcements().filter((a) => a.update), missed = missedGroups();
  const all = [...GROSSES.slice(-1), ...missedGroups(GROSSES.at(-1).upTo).filter((g) => g.id === 'recent')].reverse(), new_ = new Set(missed.map((g) => g.id));
  const day = (d) => new Date(d + 'T12:00:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
  const card = (g, i) => h`<div class="card upd ${i === 0 ? 'acc-b' : ''}" data-group="${g.id}"><div class="row between"><span class="kicker">${new_.has(g.id) ? '🆕 Depuis ta dernière visite' : i === 0 ? 'La plus récente' : 'Grosse mise à jour'} · version ${g.upTo}</span><span class="tiny muted">${day(g.date)}</span></div>
      <h3 style="margin:.2em 0">${U2(g.title)}</h3><p class="small">${U2(g.why)}</p>
      <ul class="small">${g.points.map((p) => h`<li>${U2(p)}</li>`)}</ul>
      <div class="row wrapf"><button class="btn sm ${i === 0 ? 'pri' : ''}" data-act="notifGroupTour" data-g="${g.id}">🧭 Lancer la visite</button></div></div>`;
  const admin = S.user?.isAdmin && canRole('technical') ? h`<button class="btn" data-act="setSub" data-id="release">📒 Anciennes mises à jour (administrateur)</button>` : '';
  return h`<p class="small muted">La dernière mise à jour, avec seulement les vrais changements. Sa visite montre, à l’écran, ce qui a changé.</p>
    ${notes.map((a) => h`<div class="card upd"><div class="row between"><span class="kicker">${a.emoji} Note de l’équipe</span><span class="tiny muted">${new Date(a.at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}</span></div><h3 style="margin:.2em 0">${a.title}</h3>${a.body ? h`<p class="small">${a.body}</p>` : ''}</div>`)}
    ${all.map(card)}${admin}`;
}
/* ═════════ Affichage et mise en page ═════════ */
let DISPLAY_VIEWS = null;
/** La page à rubriques affichée (pour le cercle d'outils) : « display », « data », « aPeople »… sinon vide. */
export const formeHub = () => { const sub = S.tab === 'settings' ? S.sub.settings : ''; return sub && (HUB[sub] || ['aPeople', 'aInbox', 'aEdit', 'aAI', 'aTech'].includes(sub)) ? sub : ''; };
/** Affichage : une page, chaque rubrique en bandeau qui se déroule (forme de départ) ; l'administrateur peut la changer depuis le cercle. */
function vDisplay() { return h`<p class="small muted pagehelp">${formeOf('display') === 'deroule' ? 'Touche une rubrique : elle se déroule juste dessous.' : formeOf('display') === 'bandeau' ? 'Fais défiler le bandeau, touche une rubrique : le réglage s’ouvre juste dessous.' : 'Choisis ce que tu veux régler.'}</p>${hubRows('display')}`; }
/** Dans le site admin, l'écran garde l'affichage par défaut : dire que ces réglages sont ceux du compte. */
const ownLookNote = () => ''; // 26/12 : dans le site admin, l'affichage reste celui du compte, plus rien à expliquer
/** Clair ou sombre et taille du texte. */
function vDTheme() {
  const { a, segA } = prefs();
  return h`${ownLookNote()}<div class="card"><h3>Clair ou sombre</h3>
      <label>Thème</label>${segA('mode', [['dark', 'Sombre'], ['light', 'Clair'], ['auto', 'Automatique']])}
      ${a.mode !== 'light' ? h`<label>Teinte du sombre</label>${segA('tint', [['noir', 'Noir'], ['marron', 'Marron'], ['ardoise', 'Ardoise']])}` : ''}</div>
    <div class="card"><h3>Taille du texte</h3>${textSizeChips(a)}</div>
    <div class="card" data-choice-group="reset"><h3>Tout remettre</h3><button class="btn" data-act="appearReset">Revenir à l’affichage d’origine</button></div>`;
}
/** Accessibilité : lecture facile, gros boutons, contraste, daltonisme ; puis espacement et animations. */
function vDA11y() {
  const { a, segA } = prefs();
  return h`${ownLookNote()}<div class="card"><h3>Lire et toucher plus facilement</h3>${a11yRows(a)}<p class="tiny muted">Au clavier : Tab pour avancer, Entrée pour valider, Échap pour fermer.</p></div>
    <div class="card"><h3>Espacement et animations</h3>
      <label>Espacement</label>${segA('density', [['compact', 'Serré'], ['normal', 'Normal'], ['airy', 'Aéré']])}<label>Animations</label>${segA('motion', [['on', 'Oui'], ['off', 'Non']])}</div>`;
}
/** Nom de la couleur en cours : celle de la liste, « À moi » si elle vient de la palette, ou celle de l'ambiance. */
const colorName = (a, classic) => { const c = COLOR_GROUPS.flatMap(([, , l]) => l).find(([id, hex]) => (a.accent ? a.accent === hex : classic && a.palette === id)); return c ? c[2] : a.accent ? 'À moi' : 'Couleur de l’ambiance'; };
/** Couleurs et ambiance. Martin, 28/12 : « Ma couleur » est un seul bouton, avec les couleurs prêtes et une palette libre dedans. */
function vDColors() {
  const { a, tog } = prefs(), classic = ['classique', 'kraft', 'sobre'].includes(a.vibe || 'classique');
  return h`${ownLookNote()}<div class="card"><h3>Ambiance</h3>${VIBE_GROUPS.map(([g, title, ids]) => h`<p class="small muted">${title}</p><div class="vibes" data-choice-group="${g}">${VIBES.filter(([id]) => ids.includes(id)).map(([id, n, d]) => h`<button type="button" class="vibe ${(a.vibe || 'classique') === id ? 'on' : ''}" data-act="appear" data-k="vibe" data-v="${id}" data-vibe-preview="${id}"><span class="vprev"><i></i><i></i><i></i></span><b>${n}</b><small>${d}</small></button>`)}</div>`)}</div>
    <div class="card" data-choice-group="ma-couleur"><details class="macouleur" data-detail="ma-couleur"><summary><span class="sw" style="background:${a.accent || 'var(--accent)'}" aria-hidden="true"></span><span class="grow"><b>Ma couleur</b><small>${colorName(a, classic)}</small></span><span class="chev" aria-hidden="true">›</span></summary>
      ${COLOR_GROUPS.map(([g, title, list]) => h`<p class="small muted">${title}</p><div class="palette" data-choice-group="${g}">${list.map(([id, c, n]) => { const on = a.accent ? a.accent === c : classic && a.palette === id; return h`<button type="button" class="swb ${on ? 'on' : ''}" aria-pressed="${on ? 'true' : 'false'}" data-act="appearColor" data-id="${id}" data-v="${c}"><span class="sw" style="background:${c}" aria-hidden="true"></span><small>${n}</small></button>`; })}</div>`)}
      ${classic ? '' : h`<div class="row" data-choice-group="accent-none"><button type="button" class="sw none ${a.accent ? '' : 'on'}" title="Couleur de l’ambiance" aria-label="Couleur de l’ambiance" data-act="appearColor" data-v="">∅</button><span class="small muted">Garder la couleur de l’ambiance</span></div>`}
      <label class="macouleur-libre" data-choice-group="couleur-libre">Une autre couleur <input type="color" data-change="appearColorFree" value="${/^#[0-9a-f]{6}$/i.test(a.accent || '') ? a.accent : '#d4a056'}"></label><p class="tiny muted">Une couleur trop pâle ou trop sombre est ajustée un peu, pour que le texte reste lisible.</p></details></div>
    <div class="card" data-choice-group="season">${tog(['season', '🍂 Décor de saison sur l’accueil (neige, fleurs, feuilles…)'])}</div>
    <div class="card"><h3>Petits dessins</h3><div class="chips" data-choice-group="dessins">${[['trait', 'Au trait'], ['emojis', 'Emojis en couleur']].map(([v, l]) => chip((S.settings.dessins || 'trait') === v, l, `data-act="dessins" data-v="${v}"`))}</div><p class="tiny muted">Les petites images à côté des mots : dessinées au trait, ou en emojis de ton téléphone.</p></div>`;
}
/** Unités, mots du sport et langue (« Aide et unités » avant le 28/12 : le choix du niveau d'aide est retiré). */
function vDHelp() {
  const { st } = prefs();
  return h`<div class="card" data-choice-group="help-units"><h3>Unités, mots et langue</h3>
      <label>Unités<select data-change="pref" name="units"><option value="metric" ${st.units !== 'imperial' ? 'selected' : ''}>Kilos et kilomètres (kg, km)</option><option value="imperial" ${st.units === 'imperial' ? 'selected' : ''}>Livres et miles (lb, mi)</option></select></label>
      <label class="chk"><input type="checkbox" data-change="pref" name="twoUnits" ${st.twoUnits !== false ? 'checked' : ''}> Montrer aussi l’autre unité (« 20 kg (44,1 lb) »)</label>
      <label>Course : allure ou vitesse<select data-change="pref" name="pace"><option value="pace" ${st.pace !== 'speed' ? 'selected' : ''}>Allure (min/km ou min/mi)</option><option value="speed" ${st.pace === 'speed' ? 'selected' : ''}>Vitesse (km/h ou mph)</option></select></label>
      <p class="tiny muted">Seul l’affichage change : tes séances restent enregistrées en kg et km, rien n’est perdu si tu changes d’avis.</p>
      ${/* 25/12 (SP8, réponse de Martin) : l'anglais est une option coupée par défaut, que l'administrateur peut allumer (Administration › Apparence) ;
         qui l'avait déjà choisi garde la liste pour revenir au français. */ ''}<p class="small" data-lang-note>Langue : français.</p>
      ${st.lang === 'en' || langEnOn() ? h`<label>Langue<select data-change="pref" name="lang"><option value="fr">Français</option><option value="en" selected>English (bêta : traduction partielle)</option></select></label>` : ''}</div>
    ${motsSetting()}`;
}
/** Organiser mes écrans. */
function vDLayout() {
  const { tog } = prefs();
  return h`<div class="card"><p class="small muted">Choisis les rubriques et leur ordre. Tu peux aussi utiliser le bouton « Organiser » sur chaque page.</p>
      <div class="row wrapf" data-choice-group="layout-pages"><button class="btn" data-act="layEditAt" data-to="home/dash">Accueil</button><button class="btn" data-act="layEditAt" data-to="profile/training">Volume et progrès</button><button class="btn" data-act="layEditAt" data-to="library/home">Séances</button><button class="btn" data-act="layEditAt" data-to="profile/home">Profil</button></div></div>
    <div class="card stack" data-choice-group="layout-options">${tog(['showLayEdit', 'Afficher aussi le bouton ✏️ « Organiser » en haut des pages'])}
      <button class="btn ghost" data-act="layReset" data-scope="all">Revenir à la mise en page de base partout</button></div>`;
}
/** Accessibilité : réglages de CET appareil (et du compte s'il y en a un). Proposés aussi dès le premier écran. */
export const A11Y = [['easy', '📖', 'Lecture facile', 'Police plus lisible, lignes plus espacées, pas d’italique'], ['big', '👆', 'Gros boutons', 'Boutons et cases plus grands, plus faciles à toucher'],
  ['contrast', '🔲', 'Contraste renforcé', 'Textes et bordures bien marqués'], ['cb', '🎨', 'Couleurs pour daltonisme', 'Bleu / orange au lieu de vert / rouge']];
export function a11yCard(a = window.__sea.load()) {
  return h`<div class="card"><h3>Texte et accessibilité</h3>
    <label>Taille du texte</label>${textSizeChips(a)}
    ${a11yRows(a)}
    <p class="tiny muted">Au clavier : Tab pour avancer, Entrée pour valider, Échap pour fermer.</p></div>`;
}
/** Taille du texte (Affichage › Clair ou sombre et taille du texte, et la feuille d'accessibilité du premier écran). */
const textSizeChips = (a) => h`<div class="chips" data-choice-group="size">${[['s', 'Petit'], ['m', 'Normal'], ['l', 'Grand'], ['xl', 'Très grand']].map(([v, l]) => chip(a.size === v, l, `data-act="a11ySize" data-v="${v}"`))}</div>`;
/** Les 4 réglages d'accessibilité (Affichage › Accessibilité, et la feuille du premier écran). */
const a11yRows = (a) => h`<div class="setmenu" data-choice-group="a11y">${A11Y.map(([k, ic, t, d]) => h`<button class="setrow ${a[k] === 'on' ? 'on' : ''}" data-act="a11ySet" data-k="${k}" aria-pressed="${a[k] === 'on'}"><span class="sic" aria-hidden="true">${icon(k, ic)}</span><span class="grow"><b>${t}</b><small>${d}</small></span><span class="chev" aria-hidden="true">${a[k] === 'on' ? '✓' : ''}</span></button>`)}</div>`;
function a11ySave(patch) {
  const a = { ...window.__sea.load(), ...patch, _t: Date.now(), _owner: S.user?.id || '' };
  window.__sea.save(a);
  if (S.user && S.loaded && !isLocal(device(), 'apparence')) putItem('config', 'appearance', APPEAR_KEYS.reduce((o, k) => ({ ...o, [k]: String(a[k] ?? '') }), {}));
  render(); if (document.querySelector('#sheet.open [data-act=a11ySet]')) ACT.a11yOpen();
}
ACT.a11ySet = (el) => { const k = el.dataset.k; if (A11Y.some(([x]) => x === k)) a11ySave({ [k]: window.__sea.load()[k] === 'on' ? 'off' : 'on' }); };
ACT.a11ySize = (el) => { if (['s', 'm', 'l', 'xl'].includes(el.dataset.v)) a11ySave({ size: el.dataset.v }); };
ACT.a11yOpen = () => openSheet(h`<div class="stack"><h2 style="margin:0">Aa Affichage et accessibilité</h2>${a11yCard()}</div>`);
/* ═════════ Pendant la séance ═════════ */
function vSession() {
  const { st, tog } = prefs();
  return h`
    <div class="card"><h3>Sons, voix et écran</h3>
      <div data-choice-group="session-toggles">${[['voice', '🗣️ Coach vocal : il annonce les séries, le repos et le décompte'], ['sound', '🔔 Bips pour les chronos'], ['vibration', '📳 Vibration à la fin du repos'], ['keepAwake', '💡 Garder l’écran allumé'], ['autoWarm', '🔥 Ajouter un échauffement de 5 min à mes séances'], ['bigMode', '🔠 Grand affichage (touche l’écran pour valider)']].map(tog)}</div>
      <div class="grid2" data-choice-group="session-defaults"><label>Repos par défaut<span class="unitbox"><input type="number" inputmode="numeric" data-change="pref" name="defaultRest" min="0" max="600" value="${st.defaultRest ?? 60}"><em>secondes</em></span></label>
      <label>Durée de séance habituelle<span class="unitbox"><input type="number" inputmode="numeric" data-change="pref" name="defaultMinutes" min="5" max="300" value="${st.defaultMinutes ?? 30}"><em>min</em></span></label></div>
      <details class="how mini" data-choice-group="session-advanced"><summary>Options avancées : son des bips, mains libres…</summary><div data-choice-group="session-sound"><div class="grid2"><label>Son des bips<select data-change="pref" name="soundStyle">${SOUND_STYLES.map(([v, l]) => h`<option value="${v}" ${st.soundStyle === v ? 'selected' : ''}>${l}</option>`)}</select></label>
      <label>Volume<input type="range" data-change="pref" name="volume" min="0" max="100" step="10" value="${st.volume ?? 60}"></label></div>
      <button class="btn sm" data-act="soundTest">🔔 Écouter</button></div>${[['goalLine', '🎯 Sur chaque séance : une phrase qui dit à quoi elle sert pour mon objectif'], ['handsFree', 'Mode mains libres (commandes vocales)'], ['autoBase', 'Proposer d’utiliser mes valeurs réalisées comme nouvelle base']].map(tog)}</details></div>
`;
}
ACT.setupAgain = (el) => openSetup(el.dataset.id);
ACT.guestQuit = async () => {
  if (!(await ask('Quitter le mode invité et effacer ses données de cet appareil ?', { ok: 'Effacer et quitter', danger: true, detail: 'Tes séances, ton historique, tes photos de progrès et ton profil d’invité seront supprimés. Pour les garder, crée plutôt un compte.' }))) return;
  await clearLocal('guest'); ls.del('sea:user'); location.hash = ''; location.reload();
};

/* ═════════ Aide ═════════ */
const faqRows = (list) => h`${list.map(([q, r, id]) => h`<div class="row faqrow"><details class="faq grow"><summary>${U2(q)}</summary><p class="small">${U2(r)}</p></details>${faqAdminButtons(id)}</div>`)}`;
INPUT.faqFind = (el) => {
  const box = $('#faqres'), q = el.value.trim(), found = faqCherche(FAQ, q); if (!box) return;
  box.innerHTML = q.length < 2 ? '' : (found.length ? h`<p class="tiny muted">${found.length} question${found.length > 1 ? 's' : ''}</p>${faqRows(found)}` : h`<p class="small muted">Rien trouvé. Essaie un autre mot, ou demande à l’assistant.</p>`).s;
  $('#faqsujets')?.toggleAttribute('hidden', q.length >= 2);
};
function vHelp() {
  return h`<div class="card"><h3>🧭 Visite guidée</h3><p class="small">Revois en 30 secondes à quoi sert chaque onglet.</p><div class="row wrapf"><button class="btn pri" data-act="helpTour">Lancer la visite</button><button class="btn" data-act="newsTour">🆕 Revoir les nouveautés</button></div></div>
    <div class="card"><div class="row between"><h3>❓ Questions fréquentes</h3>${S.user?.isAdmin ? h`<button class="btn sm" data-act="faqEdit" data-id="">＋ Ajouter</button>` : ''}</div><label class="findbox"><span aria-hidden="true">🔍</span><input type="search" data-input="faqFind" placeholder="Ex. blessure, photo, agenda…" aria-label="Chercher dans l’aide" autocomplete="off"></label>
    <div id="faqres" aria-live="polite"></div><div id="faqsujets">${faqParSujet(FAQ).map((g) => h`<details class="fold aide-sujet" id="aide-${g.id}"><summary>${g.t}<small>${g.list.length}</small></summary>${faqRows(g.list)}</details>`)}</div></div>${vSources()}`;
}
ACT.helpTour = () => showTour(0);
ACT.soundTest = () => { beep(660, 120); setTimeout(() => beep(1040, 300), 350); };
ACT.dessins = (el) => { S.settings.dessins = el.dataset.v === 'emojis' ? 'emojis' : 'trait'; saveSettings(); render(); };
CHG.pref = (el) => { S.settings[el.name] = el.type === 'checkbox' ? el.checked : el.tagName === 'SELECT' ? el.value : Math.max(Number(el.min) || 0, Math.min(Number(el.max) || 600, Number(el.value) || 0)); saveSettings(); document.documentElement.classList.toggle('hands', !!S.settings.handsFree); if (['lang', 'helpLevel', 'units', 'pace', 'twoUnits'].includes(el.name)) { render(); ACT.pRedraw?.(); } };
function vNotifs() {
  const st = S.settings;
  return h`${remindersCard()}
    ${/* Rangement n° 2 (17/12) : ce lien menait à Affichage, où l'icône des notifications n'est plus (elle se choisit dans
       Administration, la même pour tous). Il mène maintenant aux essais d'icônes, et seulement pour les administrateurs. */ ''}${S.user?.isAdmin ? h`<button type="button" class="card spotlink" data-act="goSpot" data-to="settings/icons" data-spot="#notification-icons"><span class="sic">🖼️</span><span class="grow"><b>Icône et image des notifications</b><small>Administration : essais d’icônes, pour toi seul. Touche ici pour y aller.</small></span><span class="chev">›</span></button>` : ''}
    <div class="card"><h3>🎵 Son dans l’app</h3><p class="small muted">Joué quand de nouvelles notifications arrivent pendant que l’app est ouverte. Le son des notifications du téléphone, lui, se règle dans les réglages du téléphone.</p>
      <div class="row"><select data-change="pref" name="notifSound" class="grow" aria-label="Son des notifications dans l’app">${[['aucun', 'Aucun'], ...SOUND_STYLES].map(([v, l]) => h`<option value="${v}" ${(st.notifSound || 'doux') === v ? 'selected' : ''}>${l}</option>`)}</select><button class="btn sm" data-act="notifSoundTest">Écouter</button></div></div>
    <button class="btn" data-act="notifOpen">🔔 Ouvrir mes notifications</button>`;
}
ACT.notifSoundTest = () => { const v = S.settings.notifSound || 'doux'; if (v !== 'aucun') { beep(880, 160, v); setTimeout(() => beep(1175, 220, v), 220); } };
/** Couleur : en ambiance « Classique », c'est la palette ; dans les autres ambiances, une couleur par-dessus (∅ = celle de l'ambiance). */
ACT.appearColor = (el) => {
  const a = window.__sea.load(), classic = ['classique', 'kraft', 'sobre'].includes(a.vibe || 'classique');
  const patch = classic ? (el.dataset.id ? { palette: el.dataset.id, accent: '' } : { palette: 'gres', accent: el.dataset.v || '' }) : { accent: el.dataset.v || '' };
  saveAppear({ ...a, ...patch });
};
CHG.appearColorFree = (el) => { if (/^#[0-9a-f]{6}$/i.test(el.value)) ACT.appearColor({ dataset: { v: el.value.toLowerCase() } }); };
/** « Revenir à l'affichage d'origine » (repris de Recettes) : thème, couleurs, taille, espacement et animations. L'accessibilité n'est pas touchée. */
ACT.appearReset = async () => {
  if (!(await ask('Revenir à l’affichage d’origine ?', { ok: 'Oui, revenir', detail: 'Thème, ambiance, couleur, taille du texte, espacement et animations. Tes réglages d’accessibilité et tes données ne changent pas.' }))) return;
  const D = window.__sea.DEFAULTS, back = Object.fromEntries(['mode', 'palette', 'accent', 'vibe', 'size', 'density', 'motion', 'tint'].map((k) => [k, D[k]]));
  saveAppear({ ...window.__sea.load(), ...back }); toast('Affichage d’origine rétabli.');
};
function saveAppear(a) {
  a = { ...a, _t: Date.now(), _owner: S.user?.id || '' };
  window.__sea.save(a);
  if (!isLocal(device(), 'apparence')) putItem('config', 'appearance', APPEAR_KEYS.reduce((o, k) => ({ ...o, [k]: String(a[k] ?? '') }), {}));
  render();
}
ACT.appear = (el) => {
  const a = { ...window.__sea.load(), [el.dataset.k]: el.dataset.v, ...(el.dataset.k === 'vibe' ? { accent: '' } : {}), _t: Date.now(), _owner: S.user?.id || '' };
  window.__sea.save(a);
  if (!isLocal(device(), 'apparence')) putItem('config', 'appearance', APPEAR_KEYS.reduce((o, k) => ({ ...o, [k]: String(a[k] ?? '') }), {})); // suit le compte sur tous les appareils
  render();
};
ACT.chpass = () => openSheet(h`<h2 style="margin:0">Changer le mot de passe</h2><form data-submit="chpass" class="stack"><input type="text" name="username" value="${S.user.username}" autocomplete="username" class="hidden" aria-hidden="true"><label>Mot de passe actuel<input type="password" name="current" autocomplete="current-password" required></label><label>Nouveau (8 caractères minimum)<input type="password" name="next" autocomplete="new-password" required minlength="8"></label><p class="tiny muted">Tes autres appareils seront déconnectés.</p><button class="btn pri" type="submit">Changer</button></form>`);
SUBMIT.chpass = async (f) => { const d = Object.fromEntries(new FormData(f)); try { await api('POST', '/api/auth/password', { current: d.current, next: d.next }); f.reset(); closeSheet(); toast('Mot de passe changé ; les autres appareils sont déconnectés.'); } catch (e) { toast(e.offline ? 'Connexion requise.' : e.message, 4000, 'bad'); } };
ACT.logout = async () => {
  const n = pendingCount();
  const ok = await ask('Te déconnecter de cet appareil ?', { ok: 'Se déconnecter', detail: n ? `${n} modification(s) pas encore synchronisée(s) : elles restent sur cet appareil et seront envoyées à ta prochaine connexion ici.` : 'Tes données restent sur ton compte.' });
  if (!ok) return;
  await persistNow();
  try { await api('POST', '/api/auth/logout', {}); } catch { /* hors ligne : on se déconnecte localement */ }
  ls.del('sea:user'); S.user = null; S.authMode = 'login'; S.authError = ''; location.hash = ''; render();
};
ACT.delAccount = async () => { const token = accountToken(); if (!(await ask('Supprimer définitivement ton compte et toutes tes données ?', { ok: 'Continuer', danger: true, detail: 'Tes contributions à la bibliothèque commune resteront, sans ton nom. Tes photos de progrès sont effacées de cet appareil ; si tu en as sur un autre téléphone, supprime-les d’abord là-bas.' }))) return; if (!accountMatches(token)) return; openSheet(h`<h2 style="margin:0">Confirmer la suppression</h2><form data-submit="delacct" class="stack"><input type="text" name="username" value="${S.user.username}" autocomplete="username" class="hidden" aria-hidden="true"><label>Mot de passe<input type="password" name="password" autocomplete="current-password" required></label><button class="btn danger" type="submit">Supprimer définitivement</button></form>`); };
SUBMIT.delacct = async (f) => { const token = accountToken(); try { const id = S.user.id, result = await api('POST', '/api/auth/delete', { password: new FormData(f).get('password') }); await clearLocal(id); if (!accountMatches(token)) return; ls.del('sea:user'); closeSheet(); S.user = null; S.authMode = 'register'; location.hash = ''; render(); toast(result.notice ? 'Compte supprimé. '+result.notice : 'Compte supprimé', result.notice ? 15000 : 3000); } catch (e) { if (accountMatches(token)) toast(e.offline ? 'Connexion requise.' : e.message, 4000, 'bad'); } };

/* ═════════ Données : export / import JSON, import CSV ═════════ */
export function aboutMeCard() {
  let coach = null; try { const k = Object.keys(localStorage).find((x) => x.startsWith('sea:coach-profile:' + S.user.id + ':')); if (k) coach = JSON.parse(localStorage.getItem(k)) === true; } catch { /* stockage indisponible */ }
  const list = aboutMe(ctx(), { username: S.user.username, seances: (S.seances?.items || []).filter((x) => !x.archived).length, coachProfile: coach });
  return h`<details class="card fold sujet-pli" id="about-me"><summary><span class="grow"><b>Tout ce que mon compte a enregistré</b><small>En clair, rubrique par rubrique</small></span></summary>
    <div class="setmenu">${list.map((x) => h`<button class="setrow" data-act="allGo" data-to="${x.to}"><span class="grow"><b>${x.title}</b>${x.lines.map((l) => h`<small>${l}</small>`)}</span><span class="chev">›</span></button>`)}</div></details>`;
}
/** 27/12 : quatre lignes, puis ce qui sert rarement. « Ce que le site sait de moi » est dans Profil et progrès. */
function vData() { return h`${hubRows('data')}<span class="kicker">Moins souvent</span>${hubRows('data2')}`; }
function vBackup() {
  const c = S.csv;
  return h`<div class="card"><h3>📦 Sauvegarde complète</h3><p class="small muted">Exporte toutes tes données (séances, historique, calendrier, profil, performances, objectifs, cotations, préférences…) dans un fichier JSON réimportable.</p>
      <div class="row wrapf"><button class="btn pri" data-act="export">📥 Exporter</button><label class="btn">📤 Importer un JSON<input type="file" accept="application/json,.json" data-change="importJson" class="hidden"></label></div>
      <label class="chk"><input type="checkbox" data-change="backupWeekly" ${own.get('sea:backup-weekly', !!S.user?.guest, { legacy: 'keep' }) ? 'checked' : ''}> 🗓️ Me rappeler chaque semaine de faire une sauvegarde (une carte sur l’accueil)</label>
      ${own.get('sea:backup-last', 0, { legacy: 'keep' }) ? h`<p class="tiny muted">Dernière sauvegarde depuis cet appareil : ${fmtDay(own.get('sea:backup-last', 0, { legacy: 'keep' }))}</p>` : ''}</div>
    <div class="card"><h3>📊 Import CSV</h3><p class="small muted">Importe un historique de séances ou des performances depuis un tableur. Tu vérifies la correspondance des colonnes et un aperçu avant tout import.</p>
      <div class="chips">${chip((c?.kind || 'history') === 'history', 'Séances réalisées', 'data-act="csvKind" data-id="history"')}${chip(c?.kind === 'perf', 'Performances', 'data-act="csvKind" data-id="perf"')}</div>
      <label class="btn">Choisir un fichier CSV<input type="file" accept=".csv,text/csv,text/plain" data-change="csvFile" class="hidden"></label>
      ${c?.parsed ? vCsvWizard(c) : ''}</div>`;
}
CHG.backupWeekly = (el) => { own.set('sea:backup-weekly', !!el.checked); toast(el.checked ? 'Rappel chaque semaine activé' : 'Rappel désactivé'); };
ACT.export = () => {
  own.set('sea:backup-last', Date.now());
  const data = { app: 'mes-seances', version: 8, exportedAt: new Date().toISOString(), owner: S.user?.id || '', seances: S.seances, history: S.history, events: S.events, settings: S.settings, personal: S.personal, items: [...S.items.values()].filter((i) => !i.del), appearance: window.__sea?.load?.() || {} };
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
  a.download = `mes-seances-${new Date().toISOString().slice(0, 10)}.json`; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  toast('Sauvegarde exportée');
};
/** Import d'une sauvegarde : rien n'est supprimé ; l'historique et les rendez-vous d'un autre compte reçoivent de
 * nouveaux identifiants (liens gardés) ; restore : séances supprimées depuis que la personne a choisi de récupérer. */
export function importData(d, { restore = [] } = {}) {
  const now = Date.now(), plan = planImport(d, { seances: S.seances, history: S.history, events: S.events }, { owner: S.user?.id || '', restore, now });
  const res = { ...plan.stats, items: 0, personal: 0 };
  S.seances = plan.seances; S.seancesDirty = true; S.seancesVer++;
  for (const x of plan.history) addHistory(x);
  for (const x of plan.events) saveEvent(x);
  for (const it of (Array.isArray(d.items) ? d.items : []).slice(0, 20000)) {
    const c = cleanItem({ ...it, u: now }); if (!c || c.del) { res.skipped++; continue; }
    const k = itemKey(c.c, c.id), cur = S.items.get(k);
    if (!cur || cur.del || (it.u || 0) > cur.u) { S.items.set(k, { ...c, u: Math.max(now, (cur?.u || 0) + 1) }); S.dirtyItems.add(k); res.items++; }
  }
  const haveP = new Set(S.personal.map((x) => x.name.toLowerCase()));
  for (const x of (Array.isArray(d.personal) ? d.personal : []).slice(0, 1000)) { const data = x?.data || x, name = String(data?.name || x?.name || '').trim(); if (!name || haveP.has(name.toLowerCase())) continue; const id = uid(); S.personal.push({ id, name, data }); queue('POST', '/api/exercises/personal', { id, exercise: data }); haveP.add(name.toLowerCase()); res.personal++; }
  if (d.settings && typeof d.settings === 'object') { for (const k of Object.keys(DEFAULT_SETTINGS)) if (k in d.settings) S.settings[k] = d.settings[k]; if (d.settings.level) S.settings.level = d.settings.level; saveSettings(); }
  if (d.appearance && typeof d.appearance === 'object' && window.__sea?.save) window.__sea.save({ ...window.__sea.DEFAULTS, ...d.appearance });
  return res;
}
let jsonRead = 0;
CHG.importJson = async (el) => {
  const file = el.files?.[0]; el.value = ''; if (!file) return;
  if (file.size > 8_000_000) { toast('Fichier trop volumineux (8 Mo maximum).', 4000, 'bad'); return; }
  const token = accountToken(), request = ++jsonRead;
  let d; try { d = JSON.parse(await file.text()); } catch { if (accountMatches(token) && request === jsonRead) toast('Fichier illisible : ce n’est pas un JSON valide.', 4000, 'bad'); return; }
  if (!accountMatches(token) || request !== jsonRead) return;
  try { checkBackup(d); } catch (e) { toast(e.message, 5000, 'bad'); return; }
  const other = !!d.owner && d.owner !== S.user?.id;
  if (!(await ask('Importer cette sauvegarde ?', { ok: 'Importer', detail: `Les éléments sont ajoutés à tes données actuelles, sans rien supprimer. Le serveur valide chaque élément.${other ? ' Elle vient d’un autre compte : tout est copié dans le tien, avec les liens entre séances, rendez-vous et historique.' : ''}` }))) return;
  if (!accountMatches(token) || request !== jsonRead) return;
  const gone = deletedSince(d, S.seances), names = gone.slice(0, 3).map((x) => `« ${x.name} »`).join(', ') + (gone.length > 3 ? ` et ${gone.length - 3} autre(s)` : '');
  const restore = gone.length && (await ask(`Récupérer ${gone.length > 1 ? `les ${gone.length} séances supprimées` : 'la séance supprimée'} ?`, { ok: 'Récupérer', cancel: 'Laisser supprimée' + (gone.length > 1 ? 's' : ''), detail: `${names} : dans la sauvegarde, mais supprimée${gone.length > 1 ? 's' : ''} depuis.` })) ? gone.map((x) => x.id) : [];
  if (!accountMatches(token) || request !== jsonRead) return;
  try {
    const r = importData(d, { restore }); writePending(); persist(); bump(); syncSoon(200); buzzOk();
    const parts = [`${r.seances + r.restored} séance(s)${r.restored ? ` dont ${r.restored} récupérée(s)` : ''}`, `${r.history} historique(s)`, `${r.events} rendez-vous`, `${r.items} donnée(s) de profil`, `${r.personal} exercice(s)`];
    toast(`Importé : ${parts.join(', ')}.${r.already ? ` ${r.already} déjà là.` : ''}${r.keptDeleted ? ` ${r.keptDeleted} séance(s) supprimée(s) laissée(s) de côté.` : ''}${r.skipped ? ` ${r.skipped} élément(s) invalide(s) ignoré(s).` : ''}`, 7000); render();
  } catch (e) { toast(e.message, 5000, 'bad'); }
};
let csvRead = 0;
ACT.csvKind = (el) => { csvRead++; S.csv = { kind: el.dataset.id }; render(); };
CHG.csvFile = async (el) => {
  const file = el.files?.[0]; el.value = ''; if (!file) return;
  if (file.size > MAX_CSV_BYTES) { toast('Fichier trop volumineux.', 4000, 'bad'); return; }
  const token = accountToken(), request = ++csvRead, kind = S.csv?.kind || 'history';
  try {
    const text = await file.text(); if (!accountMatches(token) || request !== csvRead) return;
    const parsed = parseCSV(text);
    const { mapping, notes } = proposeMapping(parsed.headers, kind);
    S.csv = { kind, parsed, mapping, notes, metricMap: {}, name: file.name, token };
    refreshMetricMap(); render();
  } catch (e) { if (accountMatches(token) && request === csvRead) toast(e.message, 5000, 'bad'); }
};
function refreshMetricMap() {
  const c = S.csv; if (c.kind !== 'perf') return;
  const col = Object.entries(c.mapping).find(([, f]) => f === 'metric')?.[0];
  const values = col != null ? c.parsed.rows.map((r) => r[col]) : [];
  c.metricMap = { ...proposeMetricMap(values, ctx().metrics), ...Object.fromEntries(Object.entries(c.metricMap).filter(([v]) => values.includes(v))) };
}
function vCsvWizard(c) {
  const T = TARGETS[c.kind], chk = checkMapping(c.mapping, c.kind);
  const pre = chk.ok ? buildImport({ ...c.parsed, rows: c.parsed.rows.slice(0, 200) }, c.mapping, c.kind, { metricMap: c.metricMap }) : null;
  const metrics = Object.entries(ctx().metrics).filter(([, m]) => m.kind !== 'grade');
  return h`<div class="card flat"><b>${c.name}</b> · ${c.parsed.rows.length} ligne(s) · séparateur « ${c.parsed.sep === '\t' ? 'tabulation' : c.parsed.sep} »
    <h3>1. Correspondance des colonnes</h3><p class="tiny muted">Rien n’est deviné en silence : vérifie chaque colonne. « Non importée » = ignorée.</p>
    ${c.parsed.headers.map((hd, i) => h`<div class="item"><div class="grow"><b>${hd}</b><div class="tiny muted">ex. : ${c.parsed.rows.slice(0, 3).map((r) => r[i]).filter(Boolean).join(' · ') || '—'}</div><div class="tiny ${c.mapping[i] ? 'ok-t' : 'warn-t'}">${c.notes[i]}</div></div>
      <select data-change="csvMap" data-i="${i}" aria-label="Champ pour ${hd}"><option value="">Non importée</option>${Object.entries(T).map(([f, t]) => h`<option value="${f}" ${c.mapping[i] === f ? 'selected' : ''}>${t.label}${t.required ? ' *' : ''}</option>`)}</select></div>`)}
    ${chk.errors.map((e) => h`<p class="small err">⚠ ${e}</p>`)}
    ${c.kind === 'perf' && Object.keys(c.metricMap).length ? h`<h3>2. Correspondance des métriques</h3>${Object.entries(c.metricMap).map(([v, mid]) => h`<div class="item"><div class="grow"><b>${v}</b>${!mid ? h`<div class="tiny warn-t">non mappée : ces lignes seront ignorées</div>` : ''}</div><select data-change="csvMetric" data-v="${v}" aria-label="Métrique pour ${v}"><option value="">Non mappée</option>${metrics.map(([id, m]) => h`<option value="${id}" ${mid === id ? 'selected' : ''}>${m.label}</option>`)}</select></div>`)}` : ''}
    ${pre ? h`<h3>${c.kind === 'perf' ? '3' : '2'}. Aperçu</h3><p class="small">${pre.records.length} ${c.kind === 'perf' ? 'performance(s)' : 'séance(s)'} prête(s)${c.parsed.rows.length > 200 ? ' (aperçu des 200 premières lignes)' : ''} · ${pre.skipped} ligne(s) ignorée(s)</p>
      ${pre.records.slice(0, 8).map((r) => c.kind === 'perf' ? h`<p class="tiny">${fmtDay(r.d.date)} · ${ctx().metrics[r.d.metricId]?.label} : ${r.d.value} ${r.d.unit}</p>` : h`<p class="tiny">${fmtDay(r.startedAt)} · ${r.sessionName} · ${r.data.exercises.length} exercice(s)${r.data.context?.envName ? ' · '+r.data.context.envName : ''}${r.data.quickLog?.performance ? ' · '+r.data.quickLog.performance : ''}${r.durationSeconds ? ' · ' + Math.round(r.durationSeconds / 60) + ' min' : ''}</p>`)}
      ${pre.errors.slice(0, 8).map((e) => h`<p class="tiny err">Ligne ${e.row} : ${e.error}</p>`)}
      <button class="btn pri" data-act="csvImport" ${pre.records.length ? '' : 'disabled'}>Importer après vérification</button>` : ''}
    <button class="btn" data-act="csvCancel">Annuler</button></div>`;
}
CHG.csvMap = (el) => { S.csv.mapping[el.dataset.i] = el.value; S.csv.notes[el.dataset.i] = el.value ? 'Choisi par toi.' : 'Non importée.'; refreshMetricMap(); render(); };
CHG.csvMetric = (el) => { S.csv.metricMap[el.dataset.v] = el.value; render(); };
ACT.csvCancel = () => { csvRead++; S.csv = null; render(); };
ACT.csvImport = async () => {
  const c = S.csv, token = accountToken(); if (!c?.parsed) return;
  const r = buildImport(c.parsed, c.mapping, c.kind, { metricMap: c.metricMap });
  if (!(await ask(`Importer ${r.records.length} ${c.kind === 'perf' ? 'performance(s)' : 'séance(s)'} ?`, { ok: 'Importer', detail: r.skipped ? `${r.skipped} ligne(s) seront ignorées (voir l’aperçu).` : '' }))) return;
  if (!accountMatches(token) || S.csv !== c) return;
  let n = 0;
  if (c.kind === 'perf') { for (const it of r.records) { if (!S.items.has(itemKey('perf', it.id))) { putItem('perf', it.id, it.d); n++; } } }
  else { const have = new Set(S.history.map((x) => x.id)); for (const e of r.records) if (!have.has(e.id)) { addHistory(e); n++; } }
  S.csv = null; buzzOk(); toast(`${n} élément(s) importé(s)${r.records.length - n ? `, ${r.records.length - n} déjà présent(s) (pas de doublon)` : ''}.`, 5000); render();
};

/* ═════════ Synchronisation et diagnostic ═════════ */
function vSync() {
  const W = { ok: '✅ synchronisé', sync: '🔄 en cours', pending: '⏳ modifications en attente', offline: '📴 hors ligne : tout est gardé sur cet appareil', error: '⚠️ erreur', auth: '🔑 reconnexion nécessaire', idle: '—' };
  return h`<div class="card"><h3>État</h3><p>${W[S.sync] || S.sync}</p><p class="small muted">Dernière synchronisation : ${S.lastSync ? fmtDateTime(S.lastSync) : 'jamais'}${S.lastError ? ' · ' + S.lastError : ''}</p>
      <p class="small">${S.outbox.length} action(s) en file · ${S.dirtyItems.size} donnée(s) de profil à envoyer · ${S.seancesDirty ? 'séances modifiées à envoyer' : 'séances à jour'}</p>
      <div class="row wrapf"><button class="btn pri" data-act="syncNow">🔄 Synchroniser maintenant</button><button class="btn" data-act="diag">🩺 Tester le serveur</button><button class="btn" data-act="hardReload">♻️ Recharger l’application</button></div></div>
    ${S.outbox.length ? h`<div class="card"><h3>File d’attente</h3>${S.outbox.slice(0, 30).map((o, i) => h`<div class="item"><div class="grow small">${i + 1}. ${o.label || describeOp(o)}${o.attempts ? h` <span class="tiny warn-t">(${o.attempts} essai(s) : ${o.lastError || ''})</span>` : ''}<div class="tiny muted">${fmtDateTime(o.at)}</div></div></div>`)}<p class="tiny muted">Envoyée dans l’ordre dès que la connexion revient. Chaque action a un identifiant unique : pas de doublon même si elle est rejouée.</p></div>` : ''}
    ${S.failed.length ? h`<div class="card bad-b"><h3>Actions en échec (${S.failed.length})</h3><p class="tiny muted">Refusées par le serveur ou mises de côté après des erreurs répétées. Rien n’a été effacé : tu peux réessayer ou abandonner.</p>${S.failed.length > 1 ? h`<button class="btn pri" data-act="failRetryAll">Tout réessayer</button>` : ''}${S.failed.slice().reverse().slice(0, 30).map((f) => h`<div class="item"><div class="grow small"><b>${f.label || describeOp(f)}</b><div class="tiny err">${f.error}</div><div class="tiny muted">${fmtDateTime(f.failedAt || f.at)}</div></div><button class="btn sm" data-act="failRetry" data-id="${f.opId}">Réessayer</button><button class="btn sm danger" data-act="failDrop" data-id="${f.opId}">Abandonner</button></div>`)}</div>` : ''}
    ${S.conflicts.length ? h`<div class="card"><h3>Conflits résolus (${S.conflicts.length})</h3><p class="tiny muted">Un autre appareil a modifié la même donnée plus récemment : sa version a été gardée. Ta version locale est conservée ici et peut être restaurée.</p>${S.conflicts.slice(0, 20).map((c, i) => h`<div class="item"><div class="grow small"><b>${c.key.split('/')[0]}</b> · ${fmtDateTime(c.at)}<div class="tiny muted">${JSON.stringify(c.local?.d || {}).slice(0, 120)}</div></div><button class="btn sm" data-act="conflictRestore" data-i="${i}">Restaurer ma version</button></div>`)}</div>` : ''}`;
}
ACT.syncNow = () => { toast('Synchronisation…'); syncAll(); };
ACT.failRetry = (el) => { retryFailed(el.dataset.id); toast('Action remise dans la file'); render(); };
ACT.failRetryAll = () => { const ids = S.failed.map((f) => f.opId); for (const id of ids) retryFailed(id); toast(`${ids.length} actions remises dans la file`); render(); };
ACT.failDrop = async (el) => { if (await ask('Abandonner définitivement cette action ?', { ok: 'Abandonner', danger: true, detail: 'Elle ne sera jamais envoyée au serveur.' })) { discardFailed(el.dataset.id); render(); } };
ACT.conflictRestore = (el) => { restoreConflict(Number(el.dataset.i)); toast('Ta version sera renvoyée au serveur'); render(); };
ACT.diag = async () => {
  try { const r = await api('GET', '/api/health'), me = await api('GET', '/api/auth/me'); openSheet(h`<h2 style="margin:0">Diagnostic</h2><p>✅ Serveur joignable (version ${r.version})</p><p>✅ Connecté : <b>${me.user.username}</b>${me.user.isAdmin ? ' (administrateur)' : ''}</p><p>${r.db ? '✅' : '❌'} Base de données</p><p>${r.adminConfigured ? '✅ Administration configurée' : 'ℹ️ Administration non configurée (secret EDIT_PASSWORD absent)'}</p><p class="small muted">Application ${APP_VERSION} · ${S.seances.items.length} séances · ${S.history.length} séances réalisées · ${S.items.size} données de profil</p><button class="btn" data-act="closeSheet">Fermer</button>`); }
  catch (e) { openSheet(h`<h2 style="margin:0">Diagnostic</h2><p class="err">${e.offline ? 'Serveur injoignable (hors ligne ?). Tes modifications restent enregistrées sur cet appareil.' : e.message}</p><button class="btn" data-act="closeSheet">Fermer</button>`); }
};
ACT.hardReload = async () => { if (!(await ask('Recharger l’application ?', { detail: 'Tes données sont conservées. Le cache des fichiers est vidé pour récupérer la dernière version.' }))) return; await persistNow(); try { for (const k of await caches.keys()) await caches.delete(k); } catch { /* rien */ } location.reload(); };

/* ═════════ Administration ═════════ */
async function loadBugs() {
  const owner = S.user?.id, admin = S.admin;
  try { const r = await api('GET', '/api/admin/bugs'); if (S.user?.id !== owner || S.admin !== admin) return; admin.bugs = r.reports; admin.error = ''; }
  catch (e) { if (S.user?.id !== owner || S.admin !== admin) return; admin.error = e.offline ? 'Connexion requise.' : e.message; }
  if (adminShows('bugs')) render();
}
/** Suivi des notifications « nouvelle mise à jour » : quand la dernière est partie et vers combien d'appareils. */
function pushStatusCard(open = false) {
  const p = S.admin.push; if (!p) return '';
  const l = p.last, when = l?.at ? new Date(l.at).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' }) : '';
  return h`<div class="card"><h3>État des envois</h3>
    <p class="small">${l ? `Dernier envoi le ${when} : ${l.sent} appareil(s) joint(s) sur ${l.targeted} appareil(s) ciblé(s)${l.gone ? `, ${l.gone} abonnement(s) expiré(s) retiré(s)` : ''}${l.pending ? `, ${l.pending} en attente de reprise` : l.errors ? `, ${l.errors} en erreur` : ''}.` : 'Aucune notification envoyée pour l’instant.'}</p>
    ${cronLine(p)}
    <p class="tiny muted">${p.devices} appareil(s) abonné(s) en tout. Version en ligne : ${p.version || APP_VERSION}. Un appareil qui ne reçoit rien : Paramètres › Notifications › « 🩺 Vérifier cet appareil ».</p>
    <p class="tiny muted">Identifiant du déploiement : ${p.build}${p.lastBuild && p.lastBuild !== p.build ? ` · dernière version annoncée : ${p.lastBuild}` : ''}</p></div>`;
}
/** La tâche planifiée (chaque minute) prévient d'une nouvelle version même si personne n'ouvre l'app : tourne-t-elle ? */
function cronLine(p) {
  const c = p.cron, age = c?.t ? Math.max(0, Math.round(((p.now || Date.now()) - c.t) / 60000)) : null;
  if (!c) return h`<div class="card flat warn-b stack"><p class="small">La tâche de reprise n’a encore jamais tourné. Le déploiement et la première visite déclenchent aussi les annonces de mise à jour.</p>
    <p class="tiny">À vérifier dans Cloudflare : Workers › ton Worker › Settings › Triggers › Cron Triggers : il doit y avoir « * * * * * » (chaque minute, déjà prévu dans wrangler.json, appliqué au prochain déploiement).</p></div>`;
  if (age > 20) return h`<p class="small warn-t">⚠️ Dernier passage de la tâche planifiée il y a ${age} min : elle devrait passer chaque minute. Vérifie les Cron Triggers du Worker dans Cloudflare.${c.error ? ` Dernière erreur : ${c.error}` : ''}</p>`;
  return h`<p class="small ok-t">✓ Tâche planifiée active : dernier passage il y a ${age ? `${age} min` : 'moins d’une minute'}${c.error ? ` (erreur : ${c.error})` : ''}. Une nouvelle version est annoncée dans la minute, même si personne n’ouvre l’app.</p>`;
}
function adminGroups() {
  const openBugs = (S.admin.bugs || []).filter((b) => b.status === 'open').length, props = (S.admin.propF || 'open') === 'open' ? (S.admin.props || []).length : 0, changed = globalChanges().length;
  const row = (role, r) => (canRole(role) ? [r] : []);
  // Chaque ligne est un outil ; « setSub » = une section de la page de sa rubrique (12/12 : une rubrique = une page).
  const people = [
    ...row('super', ['setSub', 'acces', '🔑', 'Qui a accès à quoi', 'Toutes les fonctions : qui peut les utiliser, rôles avec ou sans code, exceptions par personne']),
    ...row('users', ['setSub', 'users', '👥', 'Comptes', 'Une carte par personne : rôle, fonctions coupées, bloquer l’accès, nouveau mot de passe, renommer']),
    ...row('technical', ['setSub', 'maintMode', '🚧', 'Suspendre ou ouvrir le site', 'Fermer le site aux membres pendant une mise à jour, prévenir à la réouverture']),
    ['adminNewbie', '', '🐣', 'Voir l’app comme un nouveau membre', 'Ce que découvre quelqu’un qui arrive'],
    ['adminStatsOpen', '', '📊', 'Statistiques anonymes', 'Totaux sur tous les comptes, sans aucune donnée personnelle'],
  ];
  const inbox = [
    ...row('technical', ['setSub', 'bugs', '🐞', 'Signalements', S.admin.error ? 'Chargement impossible · ouvrir pour réessayer' : !S.admin.bugs ? 'Chargement des signalements…' : openBugs ? `${openBugs} ouvert${openBugs > 1 ? 's' : ''}` : 'Aucun signalement ouvert']),
    ...row('content', ['setSub', 'members', '📬', 'Demandes des membres', S.admin.propErr ? 'Chargement impossible · ouvrir pour réessayer' : !S.admin.props ? 'Chargement des demandes…' : props ? `${props} à traiter` : 'Idées, intentions, demandes de modification']),
    ...row('content', ['adminIdeasOpen', '', '🗳️', 'Idées à voter', 'Publier une idée et suivre son avancement']),
    ['libSub', 'common', '🌍', 'Séances partagées', 'Séances partagées par les membres : relire, masquer'],
  ];
  const edit = [
    ...row('content', ['editStart', '', '✏️', 'Modifier une page', 'Va sur l’accueil avec le crayon allumé : touche un élément (texte, bloc, bouton…), un cercle montre tout ce qu’on peut changer. Le crayon est sur chaque page.']),
    ...row('content', ['tabsEdit', '', '🧭', 'Barre du bas', 'Ordre, nom et icône des onglets du bas, pour tout le monde']),
    ...row('content', ['hintNew', '', '💡', 'Ajouter un raccourci', 'Une indication cliquable sur une page, qui mène à une autre']),
    ...row('content', ['announceNew', '', '📣', 'Écrire une annonce', 'Un message à tous, envoyé en notification']),
    ...row('content', ['setSub', 'plan', '🗺️', 'Plan et idées', 'Une seule place : le plan de tout le site, réfléchir et réunir des rubriques, choisir des idées, et tout ce qui a été modifié']),
    ...row('content', ['setSub', 'icons', '🖼️', 'Essais d’icônes sur mon compte', 'Essayer une autre icône de l’app ou des notifications, pour toi seul']),
    ...row('content', ['setSub', 'studio', '🧪', 'Brouillons et publication', 'Vérifier et publier une modification, ou annuler une publication']),
    ...row('technical', ['setSub', 'release', '🚀', 'Mises en ligne', 'Mettre la nouvelle version sur le vrai site, ou revenir en arrière']),
    ...row('technical', ['setSub', 'push', '🔔', 'Annonces de mise à jour', 'Vérifier les envois aux téléphones et les appareils abonnés']),
    ...row('technical', ['setSub', 'code', '💻', 'Propositions de code', 'Relire une correction et préparer une Pull Request GitHub']),
  ];
  const ai = [
    ...(canRole('content') || canRole('intelligence') ? [['setSub', 'assistant', '💬', 'Assistant du site', canRole('content') ? 'Décris la modification ; relis le brouillon proposé avant de publier. Modèle, test et limite de l’IA' : 'Modèle, style des réponses et limite quotidienne de l’IA']] : []),
    ...row('intelligence', ['setSub', 'lab', '🧠', 'Essais de l’assistant', 'Tester les règles de séance et analyser un problème']),
  ];
  const tech = [
    ...row('content', ['adminGlobalExport', '', '📦', 'Sauvegarder le contenu commun', 'Télécharger une copie des contenus publiés']),
    ...row('intelligence', ['setSub', 'health', '🩺', 'Santé des données', 'Vérifier les doublons et les liens entre exercices et objectifs']),
    ['setSub', 'audit', '📜', 'Journal', 'Retrouver les actions des administrateurs, avec leurs dates'],
    ...row('technical', ['setSub', 'maint', '🧰', 'Pistes de correction', 'Regrouper les signalements et préparer des pistes de correction']),
  ];
  const content = row('content', ['setSub', 'content', '🧩', 'Séances, exercices et objectifs', 'Exercices, séances prêtes, intentions par sport, aide, cotations']);
  return { people, inbox, content, edit, ai, tech, openBugs, props, changed };
}
/* 12/12 (Martin, comme le Livre de recettes) : chaque rubrique = UN réglage = UNE page. Tous ses outils y sont des
 * sections l'une sous l'autre, avec un sommaire collant ; les anciennes adresses descendent à leur section. */
const HUB_INTRO = { aPeople: 'Qui peut entrer, avec quels droits : tout ce qui concerne une personne est sur sa carte.', aInbox: 'Ce que les membres t’envoient : problèmes signalés et demandes, au même endroit.', aEdit: 'La seule porte pour changer le site : le modifier, voir son plan, le mettre en ligne. Tout se modifie directement sur le site, pour tout le monde. Chaque changement reste annulable dans « Tout ce qui a été modifié ».', aAI: 'Facultative : tout le site marche sans elle.', aTech: 'Vérifier que tout va bien : santé des données, sauvegarde du contenu, journal, pistes de correction.' };
const HUB_KEY = { aPeople: 'people', aInbox: 'inbox', aEdit: 'edit', aAI: 'ai', aTech: 'tech' };
/** Sections de chaque page : [id, titre, vue] ; une vue qui renvoie '' (rôle manquant) n'est pas montrée. */
const HUB_SECTIONS = {
  aPeople: () => [['users', '👥 Comptes', () => (canRole('users') ? vAdminUsers() : '')], ['roles', '🛡️ Rôles d’administration', () => (canRole('users') ? rolesCard() : '')], ['maintMode', '🚧 Suspendre ou ouvrir le site', () => (canRole('technical') ? vMaintMode() : '')], ['defaults', '🆕 Nouveaux comptes', () => (canRole('users') ? defaultsCard() : '')]],
  aInbox: () => [['bugs', '🐞 Signalements', () => (canRole('technical') ? vAdminBugs() : '')], ['members', '📬 Demandes des membres', () => (canRole('content') ? vAdminProposals() : '')]],
  aEdit: () => [['release', '🚀 Mises en ligne', () => (canRole('technical') ? vRelease() : '')], ['siteicon', '🖼️ Icône de l’appli', () => (canRole('content') ? siteIconCard() : '')], ['studio', '🧪 Brouillons et publication', () => (canRole('content') ? vStudio() : '')], ['changes', '📝 Tout ce qui a été modifié', () => (canRole('content') ? vAdminChanges() : '')], ['push', '🔔 Annonces de mise à jour', () => (canRole('technical') ? vAdminPush() : '')], ['code', '💻 Propositions de code', () => (canRole('technical') ? vCode() : '')]],
  aAI: () => [['assistant', '💬 Assistant du site', () => (canRole('content') || canRole('intelligence') ? vAssistant() : '')], ['lab', '🧠 Essais de l’assistant', () => (canRole('intelligence') ? vLab() : '')]],
  aTech: () => [['health', '🩺 Santé des données', () => (canRole('intelligence') ? vHealth() : '')], ['audit', '📜 Journal', () => vAudit()], ['maint', '🧰 Pistes de correction', () => (canRole('technical') ? vMaint() : '')]],
};
const TOC_ROUTE = new Set(Object.keys(TOOL_HUB));
/** Rôle(s) nécessaire(s) pour chaque outil (le serveur vérifie de toute façon). */
const TOOL_ROLE = { users: ['users'], maintMode: ['technical'], bugs: ['technical'], members: ['content'], look: ['content'], studio: ['content'], changes: ['content'], assistant: ['content', 'intelligence'], lab: ['intelligence'], health: ['intelligence'], push: ['technical'], maint: ['technical'], code: ['technical'] };
function vAdminHub(hub) {
  if (!S.user?.isAdmin) return h`<p class="small muted">Réservé aux administrateurs.</p>`;
  if (hub === 'aInbox') { if (!S.admin.bugs && !S.admin.error && canRole('technical')) lireUneFois(loadBugs); if (!S.admin.props && !S.admin.propErr && canRole('content')) lireUneFois(loadProps); }
  // Outils qui s'ouvrent ailleurs (sur la page à modifier, dans une fenêtre) : en tête de page.
  const quick = adminGroups()[HUB_KEY[hub]].filter((r) => r[0] !== 'setSub' || !HUB_SECTIONS[hub]().some(([id]) => id === r[1]));
  const secs = HUB_SECTIONS[hub]().map(([id, title, view]) => { let body = ''; try { body = view(); } catch (e) { console.error(e); body = h`<p class="small warn-t">« ${title} » n’a pas pu s’afficher : ${e.message}</p>`; } return [id, title, body]; }).filter(([, , body]) => body);
  const all = [...(quick.length ? [['tools', '⚡ Accès rapides', menuList(quick)]] : []), ...secs];
  if (!all.length) return h`<p class="small muted">Aucun outil de cette rubrique pour tes rôles.</p>`;
  if (formeOf(hub) !== 'liste') return h`<p class="small muted pagehelp">${HUB_INTRO[hub]}</p>${rubForm(hub, all.map(([id, title, body]) => ({ id, title, body })))}`;
  const rubs = all.map(([id, title, body]) => ({ id, title, body })), seen = new Set(rubSeen(hub, rubs).map((x) => x.id)); all.splice(0, all.length, ...all.filter(([id]) => seen.has(id)));
  const toc = all.length > 1 ? h`<nav class="adm-toc" aria-label="Sommaire de la page">${all.map(([id, title]) => h`<button type="button" class="chip" data-act="${TOC_ROUTE.has(id) ? 'setSub' : 'admJump'}" data-id="${id}">${title}</button>`)}</nav>` : '';
  return h`<p class="small muted pagehelp">${HUB_INTRO[hub]}</p>${toc}${all.map(([id, title, body], i) => { const r = admResume(id), premier = id === 'tools' || all.findIndex(([x]) => x !== 'tools') === i; return h`<section class="adm-sec" id="adm-${id}" aria-label="${title.replace(/^\S+\s/, '')}"><details class="adm-fold" data-detail="adm-${id}" ${r.open || premier ? 'open' : ''}><summary class="adm-sec-h"><h2 class="adm-sec-t">${title}</h2><span class="tiny muted adm-res">${r.text}</span></summary>${toc ? h`<div class="row"><button type="button" class="btn sm ghost" data-act="admTop">↑ Sommaire</button></div>` : ''}${sameTitleOnce(title, body)}</details></section>`; })}${rubAway(rubs)}`;
}
/** Bandeau d'une section d'administration : un court résumé ; ouvert d'office seulement si quelque chose attend une action (28/12). */
const ADM_RESUME = { tools: 'Ouvrent une autre page', users: 'Voir, inviter, bloquer', roles: 'Qui peut faire quoi', maintMode: 'Fermer le site pour une réparation', defaults: 'Réglages de départ des nouveaux comptes', bugs: 'Problèmes signalés', members: 'Idées et demandes des membres', release: 'Version en ligne et mises en ligne', siteicon: 'Image de l’appli', studio: 'Préparer une page avant de la publier', changes: 'Les modifications faites sur le site', push: 'Prévenir les membres d’une mise à jour', code: 'Idées de code proposées', assistant: 'Réponses et règles de l’assistant', lab: 'Tester l’assistant sans risque', health: 'Contrôle des données', audit: 'Qui a fait quoi, et quand', maint: 'Réparations conseillées' };
function admResume(id) {
  const bugs = (S.admin.bugs || []).filter((b) => b.status === 'open').length, props = (S.admin.propF || 'open') === 'open' ? (S.admin.props || []).length : 0;
  if (id === 'bugs' && bugs) return { text: `${bugs} à traiter`, open: true };
  if (id === 'members' && props) return { text: `${props} à lire`, open: true };
  return { text: ADM_RESUME[id] || '', open: false };
}
/** Le titre de la rubrique est déjà écrit au-dessus : on ne le répète pas dans sa première carte. */
const sameTitleOnce = (title, body) => raw(String(body?.s ?? body).replace(`<h3>${title}</h3>`, '<span class="grow"></span>'));
/** Descend à la section demandée (une fois par adresse : un rechargement des données ne fait pas sauter la page). */
function jumpTo(id) {
  const key = location.hash + '|' + id; if (jumped === key) return; jumped = key;
  setTimeout(() => { const el = document.getElementById('adm-' + id); if (el) { const d = el.querySelector('details.adm-fold'); if (d) openAround(d); el.scrollIntoView({ block: 'start' }); } }, 0);
}
ACT.admTop = () => { const t = document.querySelector('nav.adm-toc'); if (t) t.scrollIntoView({ block: 'center' }); };
ACT.admJump = (el) => { const sec = document.getElementById('adm-' + el.dataset.id); { const d = sec?.querySelector('details.adm-fold'); if (d) openAround(d); } if (sec) sec.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); };
let jumped = ''; // hors de S.admin : rien de l'administration ne survit à un changement de compte
addEventListener('hashchange', () => { jumped = ''; });
/** Les rôles d'administration, expliqués (le choix se fait sur la carte de chaque administrateur). */
function rolesCard() {
  const DESC = { content: 'Contenu commun (exercices, séances prêtes, textes, mise en page, annonces) et demandes des membres', intelligence: 'Assistant du site, essais de l’assistant et santé des données', users: 'Comptes : rôles, fonctions coupées, accès, mot de passe, pseudo', technical: 'Signalements, suspendre ou ouvrir le site, annonces de mise à jour, propositions de code', super: 'Tout, y compris nommer d’autres administrateurs' };
  return h`<div class="card"><p class="small">Chaque administrateur a un ou plusieurs rôles. <b>Pour les changer</b> : sur sa carte, plus haut, bouton « Rôles ». Le serveur vérifie chaque action.</p>
    <div class="setmenu">${Object.entries(ROLE_L).map(([k, l]) => h`<div class="setrow"><span class="sic">🛡️</span><span class="grow"><b>${l}</b><small>${DESC[k]}</small></span></div>`)}</div>
    <p class="tiny muted">On devient administrateur avec le mot de passe administrateur (Paramètres › Administration) ou quand un super-administrateur te nomme.</p></div>`;
}
function vAdmin() {
  if (!S.user.isAdmin) return h`<form data-submit="adminOn" class="card" autocomplete="off"><h3>🛡️ Administration</h3><p class="small muted">Saisis le mot de passe administrateur pour activer les droits d’administration sur ton compte. Il est vérifié uniquement par le serveur.</p>
    <label>Mot de passe administrateur<input type="password" name="password" autocomplete="off" required></label><button class="btn pri" type="submit">Activer</button></form>`;
  if (!S.admin.bugs && !S.admin.error && canRole('technical')) lireUneFois(loadBugs);
  if (!S.admin.props && !S.admin.propErr && canRole('content')) lireUneFois(loadProps);
  const g = adminGroups(), n = (list) => list.length;
  // 12/12 (Martin) : 6 réglages, un par partie ; chacun ouvre UNE page avec un sommaire (comme le Livre de recettes).
  // Sources : NN/G, « Progressive Disclosure » (peu d'options d'abord, le reste à un 2e niveau évident) ; rien n'est caché derrière un bloc à déplier.
  // 27/12 (maquette choisie par Martin) : l'état d'un coup d'œil, puis cinq portes dessinées, les mêmes que dans le Livre.
  const live = canRole('technical') ? releaseState() : null;
  const etats = [live, canRole('technical') ? [!g.openBugs, 'aInbox', 'Signalements', S.admin.error ? 'Lecture impossible' : !S.admin.bugs ? 'Lecture…' : g.openBugs ? `${g.openBugs} à lire` : 'Rien à lire'] : null,
    canRole('content') ? [!g.props, 'members', 'Demandes et idées des membres', S.admin.propErr ? 'Lecture impossible' : !S.admin.props ? 'Lecture…' : g.props ? `${g.props} à traiter` : 'Rien à traiter'] : null].filter(Boolean);
  const portes = [n(g.content) ? ['content', '📂', 'Contenu', 'séances, exercices, objectifs'] : null, n(g.people) ? ['aPeople', '👥', 'Personnes et accès', 'comptes, rôles, qui voit quoi'] : null, n(g.ai) ? ['aAI', '🤖', 'IA du site', 'assistant et essais'] : null,
    n(g.edit) ? ['aEdit', '✏️', 'Modifier le site', 'modifier, plan, mises en ligne'] : null, n(g.tech) ? ['aTech', '🩺', 'Santé et journal', 'données, sauvegarde, journal'] : null].filter(Boolean);
  return h`${etats.length ? h`<div class="setmenu" data-choice-group="etat">${etats.map(([ok, id, t, d]) => h`<button class="setrow" data-act="setSub" data-id="${id}"><span class="etat${d === 'Lecture…' ? ' lit' : ok ? '' : ' voir'}" role="img" aria-label="${d === 'Lecture…' ? 'en cours de lecture' : ok ? 'rien à faire' : 'à regarder'}"></span><span class="grow"><b>${t}</b><small>${d}</small></span><span class="chev">›</span></button>`)}</div>` : ''}
    <section class="portes" aria-label="Rubriques de l’administration" data-choice-group="admin">${portes.map(([id, ic, t, d]) => h`<button class="porte" data-act="setSub" data-id="${id}"><span class="rond" aria-hidden="true">${ic}</span><b>${t}</b><small>${d}</small></button>`)}</section>
    ${adminSearchCard([...g.people, ...g.inbox, ...g.content, ...g.edit, ...g.ai, ...g.tech])}
    <p class="tiny muted">Ton rôle : ${(S.user.roles || ['super']).map((r) => ROLE_L[r] || r).join(', ')}. Tout ce que tu fais ici est noté dans le Journal.</p><button class="btn sm ghost" data-act="adminOff">Quitter le rôle d’administrateur</button>`;
}
/** Administration › Icône de l'appli : l'icône de tous, puis (essais) celle de mon compte d'administrateur. */
function vAdminIcons() {
  // 12/12 : l'icône de tout le monde est sur la page « Modifier le site » ; ici, seulement les essais sur mon compte.
  return h`<p class="small muted pagehelp">Pour toi seul. L’icône de tout le monde se choisit dans Administration › Modifier le site.</p>${appIconsCard()}${notificationIconsCard()}`;
}
ACT.adminAdvanced = (el) => { S.admin.advancedOpen = !S.admin.advancedOpen; const panel = el.closest('details'); if (panel) panel.open = S.admin.advancedOpen; };
function vAdminBugs() {
  const bugs = S.admin.bugs, f = S.admin.filter || 'open';
  if (!bugs && !S.admin.error) lireUneFois(loadBugs);
  return h`<div class="card"><div class="row between"><h3>🐞 Signalements</h3><button class="btn sm" data-act="bugsReload" aria-label="Actualiser">↻</button></div><div class="chips">${[['open', 'Ouverts'], ['in_progress', 'En cours'], ['done', 'Traités'], ['ignored', 'Ignorés / doublons'], ['all', 'Tous']].map(([k, l]) => chip(f === k, l, `data-act="bugFilter" data-id="${k}"`))}</div>
      <input id="bugq" type="search" aria-label="Rechercher un signalement" placeholder="🔎 Rechercher (titre, texte, page, auteur)" value="${S.admin.bugQ || ''}" data-input="bugQ">
      <div id="bugres">${S.admin.error ? h`<p class="err small">${S.admin.error}</p>` : !bugs ? skeleton(2) : bugList()}</div></div>`;
}
function vAdminPush() {
  if (S.admin.push === undefined) { S.admin.push = null; loadAdminPush(); }
  const draft = S.admin.broadcast || {}, previous = S.admin.push?.broadcast;
  return h`<section class="card stack"><div class="row between"><h3>Annoncer la version finale</h3><button class="btn sm" data-act="adminPushReload">Actualiser</button></div>
    <p class="small">C’est toi qui choisis quand envoyer : écris le message, puis confirme.</p>
    <ul class="clean tight small"><li>📱 <b>Notification</b> : seulement les appareils qui ont autorisé les notifications de l’app${S.admin.push ? h` (<b>${S.admin.push.devices ?? 0}</b> appareil${(S.admin.push.devices ?? 0) > 1 ? 's' : ''} aujourd’hui)` : ''}. Les autres ne reçoivent rien sur leur téléphone.</li>
      <li>🔔 <b>Dans le site</b> : tous les membres la voient dans Notifications, même si les mises à jour automatiques sont coupées.</li></ul>
    ${canRole('technical') ? h`<form class="stack" data-submit="pushBroadcast"><label>Titre<input name="title" maxlength="100" required value="${draft.title || 'La nouvelle version de Mes séances est prête'}" data-input="pushBroadcastField" placeholder="Un titre court"></label>
      <label>Message<textarea name="body" rows="3" maxlength="1200" required data-input="pushBroadcastField" placeholder="Décris ce qui est prêt et ce que les utilisateurs peuvent faire.">${draft.body || ''}</textarea></label>
      <label class="chk"><input type="checkbox" name="banner" ${draft.banner === false ? '' : 'checked'} data-change="pushBroadcastBanner"> Afficher aussi un bandeau en haut du site pendant 7 jours</label>
      <button type="submit" class="btn pri" ${S.admin.broadcastSending ? 'disabled' : ''}>${S.admin.broadcastSending ? 'Envoi en cours…' : 'Préparer l’envoi à tous'}</button></form>` : ''}
    ${previous ? h`<div class="card flat"><b>Dernière annonce : ${previous.title}</b><p class="small">Version ${previous.version} · ${fmtDateTime(previous.at)}</p><p class="tiny muted">${previous.sent} appareil(s) joint(s)${previous.pending ? ` · ${previous.pending} en attente de reprise` : ''}. L’annonce reste visible dans le site pour tous.</p></div>` : ''}
    ${S.admin.pushError ? h`<p class="err small">${S.admin.pushError}</p>` : ''}</section>
    <section class="card"><h3>Mises à jour automatiques</h3><p class="small muted">L’envoi commence dès que Cloudflare confirme le déploiement. Il respecte le choix « Mises à jour » de chaque appareil. Les erreurs sont reprises par la tâche planifiée.</p></section>
    ${S.admin.push ? pushStatusCard(true) : S.admin.pushError ? '' : skeleton(1)}`;
}
async function loadAdminPush() {
  const token = accountToken(), admin = S.admin;
  try { const r = await api('GET', '/api/admin/push-status'); if (!accountMatches(token) || S.admin !== admin) return; admin.push = r; admin.pushError = ''; }
  catch (e) { if (!accountMatches(token) || S.admin !== admin) return; admin.pushError = e.offline ? 'Connexion requise pour vérifier les envois.' : e.message; }
  if (adminShows('push')) render();
}
ACT.adminPushReload = () => { S.admin.push = null; S.admin.pushError = ''; loadAdminPush(); };
INPUT.pushBroadcastField = (el) => { S.admin.broadcast = { ...(S.admin.broadcast || {}), [el.name]: el.value }; };
CHG.pushBroadcastBanner = (el) => { S.admin.broadcast = { ...(S.admin.broadcast || {}), banner: el.checked }; };
SUBMIT.pushBroadcast = async (form) => {
  if (S.admin.broadcastSending || S.admin.broadcastPreparing) return;
  const token = accountToken(), admin = S.admin, current = () => accountMatches(token) && S.admin === admin;
  const d = Object.fromEntries(new FormData(form)), title = String(d.title || '').trim(), body = String(d.body || '').trim(), banner = d.banner === 'on';
  if (!title || !body) { toast('Ajoute un titre et un message.', 4000, 'bad'); return; }
  S.admin.broadcastPreparing = true;
  const button = form.querySelector('button[type=submit]'); if (button) button.disabled = true;
  let p;
  try { p = await api('GET', '/api/admin/push-status'); if (!current()) return; admin.push = p; }
  catch (e) { if (!current()) return; admin.broadcastPreparing = false; if (button) button.disabled = false; toast(e.offline ? 'Connexion requise pour préparer l’envoi.' : e.message, 4000, 'bad'); return; }
  const confirmed = await ask('Envoyer cette annonce maintenant ?', { ok: 'Envoyer', detail: `Version ${p.version || APP_VERSION}.\n📱 Notification : ${p.devices} appareil(s) qui ont autorisé les notifications (personne d’autre).\n🔔 Dans le site : tous les membres${banner ? ', avec un bandeau pendant 7 jours' : ''}.\n\n${title}\n${body}` });
  if (!current()) return;
  S.admin.broadcastPreparing = false; if (button) button.disabled = false;
  if (!confirmed) return;
  const old = S.admin.broadcast || {}, version = p.version || APP_VERSION, build = p.build;
  const id = old.id && old.title === title && old.body === body && old.build === build ? old.id : 'final-' + uid().slice(0, 24);
  S.admin.broadcast = { id, title, body, version, build, banner }; S.admin.broadcastSending = true; render();
  try {
    const r = await api('POST', '/api/admin/push-broadcast', { id, title, body, version, build, banner, confirmed: true });
    if (!current()) return;
    toast(`Annonce publiée pour tous · ${r.sent} appareil(s) joint(s)${r.pending ? ` · ${r.pending} en attente de reprise` : ''}.`, 6000);
    S.admin.broadcast = {}; await Promise.all([loadAdminPush(), loadGlobal()]);
  } catch (e) { if (current()) toast(e.offline ? 'Connexion interrompue : réessaie, cet envoi ne sera pas doublé.' : e.message, 6000, 'bad'); }
  finally { if (current()) { admin.broadcastSending = false; render(); } }
};
function bugList() {
  const list = filterBugs(S.admin.bugs, S.admin.filter || 'open', S.admin.bugQ || '');
  if (!list.length) return h`<p class="muted small">${S.admin.bugQ ? 'Aucun signalement ne correspond.' : 'Aucun signalement.'}</p>`;
  const labels = { open: 'ouvert', in_progress: 'en cours', done: 'traité', ignored: 'ignoré / doublon' };
  return h`<p class="tiny muted">${list.length} signalement(s)${list.some((b) => b.recent) ? ` · ${list.filter((b) => b.recent).length} récent(s)` : ''}</p>${list.map((b) => h`<div class="card flat${b.recent && b.status === 'open' ? ' acc-b' : ''}"><div class="row between wrapf"><b class="brk grow">${b.title}</b><span>${b.recent ? tag('nouveau', 'acc') : ''}${tag(labels[b.status] || 'ouvert', b.status === 'done' ? 'ok' : 'warn')}</span></div>
    <p class="tiny muted">par ${b.author} · ${fmtDateTime(b.createdAt)}${b.page ? ' · page : ' + b.page : ''}</p>
    <p class="small pre">${b.description}</p>
    ${shotsView(b.images, 'bug', b.id, `« ${b.title} » — ${b.description.split('\n— État de la page —')[0].slice(0, 400)}${b.page ? ` (page ${b.page})` : ''}`)}
    ${b.appVersion || b.userAgent ? h`<p class="tiny muted">Détail technique : ${b.appVersion ? 'Version ' + b.appVersion : ''}${b.userAgent ? ' · ' + b.userAgent.slice(0, 200) : ''}${b.updatedAt && b.updatedAt !== b.createdAt ? ' · statut changé ' + fmtDateTime(b.updatedAt) : ''}</p>` : ''}
    <div class="row wrapf">${Object.entries(labels).filter(([status]) => status !== b.status).map(([status, label]) => h`<button class="btn sm" data-act="bugStatus" data-id="${b.id}" data-v="${status}">${status === 'open' ? 'Rouvrir' : status === 'done' ? 'Marquer traité' : status === 'in_progress' ? 'Prendre en cours' : 'Ignorer / doublon'}</button>`)}</div></div>`)}`;
}
INPUT.bugQ = (el) => { S.admin.bugQ = el.value.slice(0, 80); const box = $('#bugres'); if (box && S.admin.bugs) box.innerHTML = bugList().s; };
/* Propositions des utilisateurs (intentions, idées) et intentions communes. */
async function loadProps() {
  const owner = S.user?.id, admin = S.admin;
  try { const [p, ci] = await Promise.all([api('GET', '/api/admin/proposals?status=' + (admin.propF || 'open')), api('GET', '/api/community/intents')]); if (S.user?.id !== owner || S.admin !== admin) return; admin.props = p.proposals; admin.cintents = ci.intents; admin.propErr = ''; }
  catch (e) { if (S.user?.id !== owner || S.admin !== admin) return; admin.propErr = e.offline ? 'Connexion requise.' : e.message; }
  if (adminShows('members')) render();
}
function vAdminProposals() {
  const p = S.admin.props; if (!p && !S.admin.propErr) lireUneFois(loadProps);
  const capL = (id) => CAPACITIES[id]?.label || id;
  return h`<div class="card"><div class="row between"><h3>📬 Propositions ${p?.length && (S.admin.propF || 'open') === 'open' ? tag(String(p.length), 'acc') : ''}</h3><button class="btn sm" data-act="propsReload" aria-label="Actualiser">↻</button></div>
    <div class="chips">${[['open', 'À traiter'], ['done', 'Traitées']].map(([k, l]) => chip((S.admin.propF || 'open') === k, l, `data-act="propF" data-id="${k}"`))}</div>
    ${S.admin.propErr ? h`<p class="err small">${S.admin.propErr}</p>` : !p ? skeleton(1) : p.length ? p.map((x) => h`<div class="item prop"><div class="grow"><b>${x.payload?.emoji || ''} ${x.label}</b> ${tag(x.kind === 'intent' ? 'intention' : x.kind === 'category' ? 'catégorie' : 'idée')}
        <div class="tiny muted">${x.username || 'compte supprimé'} · ${relDate(x.created_at)}${x.activity ? ' · ' + (ACTIVITIES[x.activity]?.label || x.activity) : ''}</div>
        ${x.detail ? h`<p class="small">${x.detail}</p>` : ''}${Object.keys(x.payload?.caps || {}).length ? h`<div class="chips">${Object.keys(x.payload.caps).map((c) => h`<span class="chip static">${capL(c)}</span>`)}</div>` : ''}${x.status === 'done' ? h`<p class="tiny">${x.reply || 'Traitée.'}</p><p class="tiny muted">🕑 Traitée par ${x.reviewer || 'un administrateur'}${x.reviewed_at ? ' · ' + fmtDateTime(x.reviewed_at) : ''}</p>` : ''}
        ${x.status === 'open' ? h`<label class="small">Réponse à l’auteur (facultative)<textarea rows="2" maxlength="300" data-input="propReply" data-id="${x.id}" placeholder="Ex. merci, c’est ajouté pour tous">${S.admin.replies?.[x.id] || ''}</textarea></label>` : ''}</div>
      ${x.status === 'open' ? h`<div class="row tight"><button class="btn sm pri" data-act="propOpen" data-id="${x.id}">📍 Voir et décider</button><button class="btn sm pri" data-act="propDo" data-id="${x.id}" data-d="accept">${x.kind === 'intent' ? 'Ajouter pour tous' : 'Accepter'}</button><button class="btn sm ghost" data-act="propDo" data-id="${x.id}" data-d="refuse">Refuser</button></div>` : ''}</div>`) : h`<p class="small muted">Rien à traiter.</p>`}
    ${S.admin.cintents?.length ? h`<div class="openbox"><h4 class="box-t">Intentions communes (${S.admin.cintents.length})</h4>${S.admin.cintents.map((x) => h`<div class="item"><div class="grow small">${x.emoji} ${x.label} <span class="tiny muted">${x.activityId ? ACTIVITIES[x.activityId]?.label || x.activityId : 'tous sports'}</span></div><button class="btn sm ghost danger" data-act="cintentDel" data-id="${x.id}" aria-label="Retirer">✕</button></div>`)}</div>` : ''}</div>`;
}
INPUT.propReply = (el) => { S.admin.replies = { ...(S.admin.replies || {}), [el.dataset.id]: el.value.slice(0, 300) }; };
ACT.propsReload = () => { S.admin.props = null; loadProps(); };
ACT.propF = (el) => { S.admin.propF = el.dataset.id; ACT.propsReload(); };
ACT.propDo = async (el) => {
  const accept = el.dataset.d === 'accept';
  if (!(await ask(accept ? 'Accepter cette proposition ?' : 'Refuser cette proposition ?', { ok: accept ? 'Accepter' : 'Refuser', danger: !accept, detail: accept ? 'Une intention acceptée apparaît pour tous les utilisateurs.' : '' }))) return;
  try { await api('POST', '/api/admin/proposals/' + el.dataset.id, { decision: el.dataset.d, reply: (S.admin.replies?.[el.dataset.id] || '').trim() }); if (S.admin.replies) delete S.admin.replies[el.dataset.id]; toast(accept ? 'Ajoutée pour tout le monde' : 'Refusée'); } catch (e) { toast(e.message, 4000, 'bad'); }
  ACT.propsReload();
};
ACT.cintentDel = async (el) => { if (!(await ask('Retirer cette intention pour tout le monde ?', { danger: true, ok: 'Retirer' }))) return; try { await api('DELETE', '/api/admin/intents/' + el.dataset.id); } catch (e) { toast(e.message, 4000, 'bad'); } ACT.propsReload(); };

/* Comptes existants (admin) : identité et activité uniquement, jamais les données d'entraînement. */
async function loadUsers() {
  const token = accountToken(), admin = S.admin;
  try { const r = await api('GET', '/api/admin/users'); if (!accountMatches(token) || S.admin !== admin) return; if (!Array.isArray(r?.users)) throw new Error('Liste des comptes indisponible, réessaie.'); admin.users = r; admin.usersErr = ''; }
  catch (e) { if (!accountMatches(token) || S.admin !== admin) return; admin.usersErr = e.offline ? 'Connexion requise.' : e.message; }
  if (adminShows('users')) render();
}
function vAdminUsers() {
  const u = S.admin.users, q = (S.admin.userQ || '').toLowerCase();
  if (!u && !S.admin.usersErr) lireUneFois(loadUsers);
  const seen = (x) => x.lastSeen || x.lastLogin || 0, by = S.admin.userSort === 'created' ? (a, b) => (b.createdAt || 0) - (a.createdAt || 0) : (a, b) => seen(b) - seen(a);
  const list = u ? u.users.filter((x) => !q || x.username.toLowerCase().includes(q)).sort(by) : [];
  const since = (d) => (u ? u.users.filter((x) => seen(x) && Date.now() - seen(x) < d * 86400000).length : 0);
  const blocked = u ? u.users.filter((x) => x.blocked).length : 0;
  // 12/12 (Martin, comme le Livre de recettes) : UNE carte par personne avec, au même endroit, tout ce qui la concerne.
  return h`<div class="card stack"><div class="row between"><h3>Tous les comptes</h3><button class="btn sm" data-act="usersReload" aria-label="Actualiser">↻</button></div>
    ${S.admin.usersErr ? h`<p class="err small">${S.admin.usersErr}</p>` : !u ? skeleton(2) : h`
      <div class="kpis"><div class="kpi"><span>👥 Comptes</span><b>${u.total}</b></div><div class="kpi"><span>🟢 Aujourd’hui</span><b>${since(1)}</b></div><div class="kpi"><span>📅 7 jours</span><b>${since(7)}</b></div><div class="kpi"><span>🚫 Bloqués</span><b>${blocked}</b></div></div>
      <div class="chips">${chip(S.admin.userSort !== 'created', 'Dernière visite d’abord', 'data-act="userSort" data-id="seen"')}${chip(S.admin.userSort === 'created', 'Inscription la plus récente', 'data-act="userSort" data-id="created"')}</div>
      <input type="search" data-input="userQ" value="${S.admin.userQ || ''}" placeholder="🔎 Chercher un pseudo" aria-label="Chercher un compte">
      <p class="tiny muted">Sur chaque carte : pseudo, inscription, e-mail masqué, séances réalisées et dernière visite (à 10 minutes près). Les séances, performances et profils restent privés.</p>
      <div class="ulist" id="user-blocks">${list.slice(0, 100).map(personCard)}
        ${list.length > 100 ? h`<p class="tiny muted">… ${list.length - 100} autre(s) : affine la recherche.</p>` : ''}${!list.length ? h`<p class="small muted">Aucun compte trouvé.</p>` : ''}</div>`}</div>`;
}
/** Carte d'une personne : rôle, fonctions coupées, accès, mot de passe, pseudo. Jamais ses données d'entraînement. */
function personCard(x) {
  const seen = x.lastSeen || x.lastLogin || 0, me = x.id === S.user?.id, b = blockOf(x.id), canEdit = !me && (!x.isAdmin || canRole('super'));
  return h`<article class="urow person${x.blocked ? ' blocked' : ''}" data-user="${x.id}" aria-label="Compte ${x.username}">
    <div class="row"><div class="uav">${x.username.slice(0, 1).toUpperCase()}</div><div class="grow"><b class="brk">${x.username}</b> ${me ? tag('toi') : ''}${x.isAdmin ? tag('admin', 'acc') : ''}${x.blocked ? tag('accès bloqué', 'warn') : ''}${x.emailVerified ? tag('e-mail vérifié') : ''}
      <div class="tiny muted">inscrit ${relDate(x.createdAt)}${x.email ? ' · ' + x.email : ''} · ${x.sessionsDone} séance${x.sessionsDone > 1 ? 's' : ''} · dernière visite ${seen ? relDate(seen) : 'jamais'}</div></div></div>
    <div class="person-line"><span class="tiny muted">Rôle</span><b class="small">${x.isAdmin ? (x.roles || []).map((r) => ROLE_L[r]).join(', ') || 'Administrateur' : 'Membre'}</b>
      ${canRole('super') && !me ? h`<button class="btn sm ${x.isAdmin ? 'ghost' : ''}" data-act="userRole" data-id="${x.id}" data-v="${x.isAdmin ? '0' : '1'}">${x.isAdmin ? 'Retirer admin' : 'Nommer admin'}</button>${x.isAdmin ? h`<button class="btn sm" data-act="userRoles" data-id="${x.id}">Rôles</button>` : ''}` : ''}</div>
    ${!x.isAdmin ? h`<div class="person-line"><span class="tiny muted">Fonctions coupées</span>
      <label class="chk"><input type="checkbox" data-change="userBlock" data-id="${x.id}" data-k="ai" ${b.ai ? 'checked' : ''}> Assistant</label>
      <label class="chk"><input type="checkbox" data-change="userBlock" data-id="${x.id}" data-k="share" ${b.share ? 'checked' : ''}> Partage et propositions</label></div>` : ''}
    ${canEdit ? h`<div class="row wrapf">${x.isAdmin ? '' : h`<button class="btn sm ${x.blocked ? 'pri' : 'danger'}" data-act="userAccess" data-id="${x.id}" data-v="${x.blocked ? '0' : '1'}">${x.blocked ? '✅ Rendre l’accès' : '🚫 Bloquer l’accès'}</button>`}
      <button class="btn sm" data-act="userPw" data-id="${x.id}">🔑 Nouveau mot de passe</button><button class="btn sm" data-act="userRename" data-id="${x.id}">✏️ Renommer</button>${x.email ? h`<button class="btn sm" data-act="userEmailOk" data-id="${x.id}" data-v="${x.emailVerified ? '0' : '1'}">${x.emailVerified ? '↩ E-mail non vérifié' : '✉️ E-mail vérifié'}</button>` : ''}</div>` : me ? h`<p class="tiny muted">Ton propre compte se règle dans Paramètres › Mon compte.</p>` : ''}
  </article>`;
}
const userOf = (id) => S.admin.users?.users?.find((x) => x.id === id);
ACT.userAccess = async (el) => {
  const x = userOf(el.dataset.id), block = el.dataset.v === '1'; if (!x) return;
  if (!(await ask(block ? `Bloquer l’accès de ${x.username} ?` : `Rendre l’accès à ${x.username} ?`, { ok: block ? 'Bloquer' : 'Rendre l’accès', danger: block, detail: block ? 'Il est déconnecté de tous ses appareils et ne peut plus se connecter. Ses données sont gardées ; tu pourras lui rendre l’accès.' : 'Il pourra de nouveau se connecter avec son mot de passe.' }))) return;
  try { await api('POST', `/api/admin/users/${encodeURIComponent(x.id)}/access`, { blocked: block }); x.blocked = block; toast(block ? 'Accès bloqué' : 'Accès rendu'); render(); }
  catch (e) { toast(e.offline ? 'Connexion requise.' : e.message, 4500, 'bad'); }
};
/** SP3 : certifier à la main (écris à la personne, attends sa réponse) ; aucun e-mail n'est envoyé par le site. */
ACT.userEmailOk = async (el) => {
  const x = userOf(el.dataset.id), yes = el.dataset.v === '1'; if (!x) return;
  if (!(await ask(yes ? `L’adresse e-mail de ${x.username} est bien la sienne ?` : `Retirer « e-mail vérifié » à ${x.username} ?`, { ok: yes ? 'Oui, vérifiée' : 'Retirer', detail: yes ? 'Vérifie d’abord toi-même : par exemple, la personne t’a répondu depuis cette adresse. Le site n’envoie rien. Un compte vérifié peut utiliser l’assistant.' : 'L’assistant lui sera de nouveau fermé.' }))) return;
  try { const r = await api('POST', `/api/admin/users/${encodeURIComponent(x.id)}/email`, { verified: yes }); x.emailVerified = r.emailVerified; toast(yes ? 'E-mail noté vérifié' : 'Retiré'); render(); }
  catch (e) { toast(e.offline ? 'Connexion requise.' : e.message, 4500, 'bad'); }
};
ACT.userPw = (el) => {
  const x = userOf(el.dataset.id); if (!x) return;
  openSheet(h`<form data-submit="userPwGo" class="stack" autocomplete="off"><input type="hidden" name="id" value="${x.id}"><h2 style="margin:0">🔑 Nouveau mot de passe pour ${x.username}</h2>
    <p class="small muted">Pour quelqu’un qui a oublié le sien. Donne-le lui toi-même (de vive voix ou par message) : il pourra le changer ensuite dans Paramètres › Mon compte. Ses appareils devront se reconnecter.</p>
    <label>Nouveau mot de passe (8 caractères minimum)<input type="text" name="password" minlength="8" maxlength="200" required autocomplete="new-password" spellcheck="false"></label>
    <button class="btn pri" type="submit">Enregistrer le mot de passe</button><button class="btn ghost" type="button" data-act="closeSheet">Annuler</button></form>`);
};
SUBMIT.userPwGo = async (f) => {
  const d = new FormData(f), id = d.get('id'), password = String(d.get('password') || ''); f.reset(); // le mot de passe ne reste pas dans la page
  if (password.length < 8) { toast('8 caractères minimum.', 4000, 'bad'); return; }
  try { await api('POST', `/api/admin/users/${encodeURIComponent(id)}/password`, { password }); closeSheet(); toast('Nouveau mot de passe enregistré'); }
  catch (e) { toast(e.offline ? 'Connexion requise.' : e.message, 4500, 'bad'); }
};
ACT.userRename = (el) => {
  const x = userOf(el.dataset.id); if (!x) return;
  openSheet(h`<form data-submit="userRenameGo" class="stack"><input type="hidden" name="id" value="${x.id}"><h2 style="margin:0">✏️ Renommer ${x.username}</h2>
    <label>Nouveau pseudo<input name="username" required minlength="3" maxlength="24" value="${x.username}" autocomplete="off"></label><p class="tiny muted">3 à 24 caractères : lettres, chiffres, _ . -</p>
    <button class="btn pri" type="submit">Renommer</button><button class="btn ghost" type="button" data-act="closeSheet">Annuler</button></form>`);
};
SUBMIT.userRenameGo = async (f) => {
  const d = new FormData(f), id = d.get('id'), username = String(d.get('username') || '').trim();
  try { const r = await api('POST', `/api/admin/users/${encodeURIComponent(id)}/rename`, { username }); const x = userOf(id); if (x) x.username = r.username; closeSheet(); toast('Pseudo changé'); render(); }
  catch (e) { toast(e.offline ? 'Connexion requise.' : e.message, 4500, 'bad'); }
};
/* ═════════ S8 (11/12) : couper une fonction pour un compte, réglages des nouveaux comptes — sans IA ni code ═════════ */
const blockOf = (id) => globalItems().find((g) => g.kind === 'block' && g.id === id && !g.hidden)?.data || {};
CHG.userBlock = async (el) => {
  const id = el.dataset.id, next = { ai: !!blockOf(id).ai, share: !!blockOf(id).share, [el.dataset.k]: el.checked };
  try { await api('PUT', `/api/admin/global/block/${encodeURIComponent(id)}`, { data: next }); const { loadGlobal } = await import('./content.js'); await loadGlobal(); render(); toast(el.checked ? 'Fonction coupée pour ce compte' : 'Fonction rendue à ce compte'); }
  catch (e) { el.checked = !el.checked; toast(e.message || 'Impossible d’enregistrer.', 4500, 'bad'); }
};
const DEF_KEYS = [['units', 'Unités', [['metric', 'kg et km'], ['imperial', 'lb et miles']]], ['pace', 'Course', [['pace', 'Allure'], ['speed', 'Vitesse']]]];
const DEF_BOOLS = [['sound', 'Bips pour les chronos'], ['vibration', 'Vibration à la fin du repos'], ['voice', 'Coach vocal'], ['handsFree', 'Mains libres'], ['autoWarm', 'Échauffement de 5 min ajouté aux séances'], ['keepAwake', 'Écran toujours allumé pendant la séance'], ['bigMode', 'Grand affichage'], ['redMode', 'Mode rouge pour la nuit'], ['platesLb', 'Disques en livres'], ['season', 'Décor de saison sur l’accueil']];
/** L'administrateur propose l'anglais (bêta) à tous ? Coupé par défaut. */
const langEnOn = () => !!globalItems().find((g) => g.kind === 'defaults' && g.id === 'settings' && !g.hidden)?.data?.langEn;
function defaultsCard() {
  const dd = globalItems().find((g) => g.kind === 'defaults' && g.id === 'settings' && !g.hidden)?.data || {}, d = dd.settings || {}, ap = dd.appearance || {}, val = (k) => (k in d ? d[k] : DEFAULT_SETTINGS[k]);
  const sel = (k, l, opts, cur) => h`<label>${l}<select name="${k}">${opts.map(([v, t]) => h`<option value="${v}" ${cur === v ? 'selected' : ''}>${t}</option>`)}</select></label>`;
  return h`<form class="card stack" id="new-account-defaults" data-submit="defaultsSave"><h3>🆕 Réglages des nouveaux comptes</h3>
    <p class="tiny muted">Appliqués une seule fois, à la création d’un compte. Chacun peut ensuite tout changer dans ses Paramètres ; les comptes existants ne changent pas.</p>
    ${DEF_KEYS.map(([k, l, opts]) => sel(k, l, opts, d[k] || opts[0][0]))}
    <label>Durée proposée d’une séance (min)<input type="number" name="defaultMinutes" min="5" max="300" value="${d.defaultMinutes || 30}"></label>
    <section class="stack tight"><h4>▶️ Pendant la séance</h4>
      <label>Repos par défaut (secondes)<input type="number" name="defaultRest" min="0" max="600" value="${val('defaultRest')}"></label>
      ${DEF_BOOLS.map(([k, l]) => h`<label class="chk"><input type="checkbox" name="${k}" ${val(k) ? 'checked' : ''}> ${l}</label>`)}
      ${sel('soundStyle', 'Son des chronos', [['bip', 'Bip'], ['cloche', 'Cloche'], ['bois', 'Bois'], ['doux', 'Doux']], val('soundStyle'))}
      ${sel('notifSound', 'Son des notifications', [['aucun', 'Aucun'], ['doux', 'Doux'], ['bip', 'Bip'], ['cloche', 'Cloche'], ['bois', 'Bois']], val('notifSound'))}
      <label>Volume (0 à 100)<input type="number" name="volume" min="0" max="100" value="${val('volume')}"></label>
      ${sel('interfaceMode', 'Affichage des écrans', [['simple', 'Simple'], ['advanced', 'Avancé']], val('interfaceMode'))}</section>
    <label class="chk"><input type="checkbox" name="langEn" ${dd.langEn ? 'checked' : ''}> Proposer l’anglais (bêta, traduction partielle) dans les Paramètres de chacun</label>
    <section class="stack tight"><h4>🎨 Apparence</h4>${APPEAR_OPTS.map(([k, l, opts]) => sel('ap_' + k, l, opts, ap[k] || window.__sea?.DEFAULTS?.[k] || opts[0][0]))}</section>
    <button class="btn pri" type="submit">Enregistrer pour les nouveaux comptes</button></form>`;
}
SUBMIT.defaultsSave = async (f) => {
  const v = new FormData(f), settings = { units: v.get('units'), pace: v.get('pace'), defaultMinutes: Number(v.get('defaultMinutes')) || 30, defaultRest: Number(v.get('defaultRest')) || 0,
    soundStyle: v.get('soundStyle'), notifSound: v.get('notifSound'), volume: Number(v.get('volume')) || 0, interfaceMode: v.get('interfaceMode'), ...Object.fromEntries(DEF_BOOLS.map(([k]) => [k, v.get(k) === 'on'])) };
  const appearance = Object.fromEntries(APPEAR_OPTS.map(([k]) => [k, v.get('ap_' + k)]));
  try { await api('PUT', '/api/admin/global/defaults/settings', { data: { settings, appearance, langEn: v.get('langEn') === 'on' } }); const { loadGlobal } = await import('./content.js'); await loadGlobal(); render(); toast('Réglages enregistrés pour les prochains comptes'); }
  catch (e) { toast(e.message || 'Impossible d’enregistrer.', 4500, 'bad'); }
};
ACT.usersReload = () => { S.admin.users = null; loadUsers(); };
ACT.userSort = (el) => { S.admin.userSort = el.dataset.id; render(); };
INPUT.userQ = (el) => { S.admin.userQ = el.value; clearTimeout(INPUT.userQ.t); INPUT.userQ.t = setTimeout(() => whenReleased(() => { render(); const i = document.querySelector('input[data-input=userQ]'); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } }), 250); };
SUBMIT.adminOn = async (f) => {
  const token = accountToken();
  const pw = new FormData(f).get('password'); f.reset(); // la valeur saisie est effacée du formulaire immédiatement
  try { await api('POST', '/api/admin/activate', { password: pw }); if (!accountMatches(token)) return; const me = await api('GET', '/api/auth/me'); if (!accountMatches(token)) return; S.user = me.user; ls.set('sea:user', { id: me.user.id, username: me.user.username, isAdmin: me.user.isAdmin, roles: me.user.roles || [] }); buzzOk(); toast('Droits administrateur activés'); loadBugs(); render(); }
  catch (e) { if (accountMatches(token)) toast(e.offline ? 'Connexion requise.' : e.message, 4000, 'bad'); }
};
ACT.adminOff = async () => { if (!(await ask('Quitter le rôle administrateur ?', { detail: 'Il faudra de nouveau le mot de passe administrateur pour le réactiver.' }))) return; try { await api('POST', '/api/admin/deactivate', {}); S.user = { ...S.user, isAdmin: false, roles: [] }; ls.set('sea:user', { id: S.user.id, username: S.user.username, isAdmin: false, roles: [] }); render(); } catch (e) { toast(e.message); } };
ACT.bugsReload = () => { S.admin.bugs = null; S.admin.error = ''; loadBugs(); };
ACT.bugFilter = (el) => { S.admin.filter = el.dataset.id; render(); };
ACT.bugStatus = async (el) => { try { await api('POST', `/api/admin/bugs/${encodeURIComponent(el.dataset.id)}`, { status: el.dataset.v }); const b = S.admin.bugs.find((x) => x.id === el.dataset.id); if (b) b.status = el.dataset.v; render(); } catch (e) { toast(e.message); } };

/* ═════════ Signaler un bug ═════════ */
async function loadMyBugs() {
  const token = accountToken();
  try { const r = await api('GET', '/api/bugs/mine'); if (!accountMatches(token)) return; S.myBugs = r.reports; }
  catch { if (!accountMatches(token)) return; /* hors ligne : liste indisponible */ }
  if (S.tab === 'settings' && S.sub.settings === 'bug') render();
}
/** Nom d'une page en mots simples, jamais son adresse technique (« settings/horsligne » → « Avec ou sans Internet »). */
const TAB_NAMES = { home: 'Accueil', library: 'Séances', profile: 'Profil et progrès', progress: 'Profil et progrès', settings: 'Paramètres' };
export function pageName(route = '') {
  const [tab, sub] = String(route).split('/'), row = tab === 'settings' ? SUBS.find(([k]) => k === sub)?.[1] : '';
  return row || (PAGE_INTRO[`${tab}/${sub}`]?.[0] || '').replace(/^[^\p{L}]+/u, '') || TAB_NAMES[tab] || 'Une page du site';
}
function vBug() {
  const pages = [['', '—'], ['accueil', 'Accueil'], ['progres', 'Profil et progrès'], ['bibliotheque', 'Séances'], ['generateur', 'Générateur'], ['seance', 'Mode séance'], ['profil', 'Mon corps et mes sports'], ['parametres', 'Paramètres'], ['synchronisation', 'Synchronisation / hors ligne']];
  const previous = (window.__seaRoutes || []).filter((r) => !r.startsWith('#/settings/bug')).at(-1);
  const page = S.bugFrom?.owner === S.user?.id ? S.bugFrom.page : previous?.split('/').slice(1, 3).join('/') || 'settings/main';
  pages.unshift([page, `La page d’avant : ${pageName(page)}`]);
  return h`<form data-submit="bugSend" class="card"><h3>🐞 Signaler un bug</h3>
      <label>Titre court (facultatif)<input name="title" maxlength="120" placeholder="Créé à partir de ta description si tu le laisses vide"></label>
      <label>Description détaillée<textarea name="description" required minlength="5" maxlength="5000" placeholder="Ce que tu faisais, ce qui s’est passé, ce que tu attendais…"></textarea></label>
      <label>Page concernée<select name="page">${pages.map(([k, l], i) => h`<option value="${k}" ${i === 0 ? 'selected' : ''}>${l}</option>`)}</select></label>
      <label class="chk"><input type="checkbox" name="device"> Joindre les informations techniques de l’appareil (navigateur, version de l’application)</label>
      <label class="chk"><input type="checkbox" name="state"> Joindre l’état de la page (pages visitées juste avant, taille d’écran, connexion, dernières erreurs techniques ; aucune de tes données d’entraînement)</label>
      ${shotField('bug', { hint: 'Une capture de l’écran qui pose problème aide beaucoup : fais-la avec ton téléphone, puis choisis-la ici.' })}
      <p class="tiny muted">Ne mets jamais de mot de passe dans un signalement. Sans capture, envoyé hors ligne, il part dès le retour de la connexion ; avec une capture, il faut être en ligne.</p>
      <button class="btn pri" type="submit">Envoyer</button></form>
    <div class="card"><h3>Mes signalements</h3>${S.myBugs ? (S.myBugs.length ? S.myBugs.map((b) => h`<div class="item"><div class="grow"><b>${b.title}</b><div class="tiny muted">${fmtDateTime(b.createdAt)}</div></div>${tag(({ done: 'traité', in_progress: 'en cours', ignored: 'ignoré / doublon' })[b.status] || 'reçu', b.status === 'done' ? 'ok' : '')}</div>`) : h`<p class="muted small">Aucun signalement envoyé.</p>`) : h`<p class="muted small">Liste disponible en ligne.</p>`}</div>`;
}
/** État de la page joint à un signalement : aucun contenu personnel (ni séances, ni mesures, ni texte saisi). */
export function pageState() {
  const routes = (window.__seaRoutes || []).slice(-6).join(' → ') || location.hash || '/';
  const errs = (window.__seaErrs || []).slice(-5).map((e) => `• ${e}`).join('\n') || 'aucune';
  return [`Pages : ${routes}`, `Écran : ${innerWidth}×${innerHeight} (${devicePixelRatio || 1}x)`, `Connexion : ${navigator.onLine ? 'en ligne' : 'hors ligne'} · synchro ${S.sync || '?'}`,
    `Affichage : ${document.documentElement.dataset.mode || ''} · texte ${document.documentElement.dataset.size || 'm'}`, `Version : ${APP_VERSION}`, `Dernières erreurs :\n${errs}`].join('\n');
}
SUBMIT.bugSend = async (f) => {
  const d = Object.fromEntries(new FormData(f));
  const description = d.state ? `${d.description}\n\n— État de la page —\n${pageState()}`.slice(0, 5000) : d.description;
  const body = { id: uid(), title: d.title, description, page: d.page, appVersion: d.device ? APP_VERSION : '', userAgent: d.device ? navigator.userAgent.slice(0, 300) : '' };
  // Avec une capture : envoi direct (une image ne reste pas en attente sur l'appareil). Échec : le formulaire est gardé.
  if (shotsOf('bug').length) {
    const btn = f.querySelector('button[type=submit]'); if (btn) btn.disabled = true;
    try { await api('POST', '/api/bugs', { ...body, images: shotsPayload('bug') }); }
    catch (e) { if (btn) btn.disabled = false; toast(e.offline ? 'Connexion requise pour envoyer une capture : réessaie en ligne (ou retire la capture pour l’envoyer plus tard).' : e.message, 6000, 'bad'); return; }
    clearShots('bug');
  } else queue('POST', '/api/bugs', body);
  f.reset(); buzzOk(); toast('Signalement enregistré : il est envoyé aux administrateurs. Merci !'); render(); setTimeout(loadMyBugs, 2500);
};

/** Nommer ou retirer un administrateur (le serveur garde toujours au moins un administrateur). */
ACT.userRole = async (el) => {
  const make = el.dataset.v === '1', u = S.admin.users?.users?.find((x) => x.id === el.dataset.id);
  if (!(await ask(make ? `Nommer ${u?.username || 'ce compte'} administrateur ?` : `Retirer les droits d’administrateur de ${u?.username || 'ce compte'} ?`, { ok: make ? 'Oui, nommer' : 'Oui, retirer', danger: !make, detail: make ? 'Il pourra modifier le contenu de l’app pour tout le monde et traiter les idées. Il n’aura pas accès aux données privées des comptes.' : '' }))) return;
  try { await api('POST', `/api/admin/users/${encodeURIComponent(el.dataset.id)}/role`, { admin: make }); toast(make ? 'Administrateur nommé' : 'Droits retirés'); S.admin.users = null; render(); }
  catch (e) { toast(e.message, 4500, 'bad'); }
};
/* Rôles d'administration (super-administrateur seulement ; vérifié par le serveur). */
ACT.userRoles = (el) => {
  const x = S.admin.users?.users?.find((u) => u.id === el.dataset.id); if (!x) return;
  S.admin.roleEdit = { id: x.id, roles: [...(x.roles || [])] };
  const draw = () => openSheet(h`<div class="stack"><h2 style="margin:0">Rôles de ${x.username}</h2><p class="tiny muted">Chaque rôle ouvre une partie de l’administration. Le serveur vérifie chaque action.</p>
    <div class="chips">${Object.entries(ROLE_L).map(([k, l]) => chip(S.admin.roleEdit.roles.includes(k), l, `data-act="userRoleTog" data-id="${k}"`))}</div>
    <button class="btn pri" data-act="userRolesSave">Enregistrer</button><button class="btn ghost" data-act="closeSheet">Annuler</button></div>`);
  S.admin.roleDraw = draw; draw();
};
ACT.userRoleTog = (el) => { const r = S.admin.roleEdit; if (!r) return; r.roles = r.roles.includes(el.dataset.id) ? r.roles.filter((x) => x !== el.dataset.id) : [...r.roles, el.dataset.id]; S.admin.roleDraw?.(); };
ACT.userRolesSave = async () => { const r = S.admin.roleEdit; try { await api('POST', `/api/admin/users/${encodeURIComponent(r.id)}/roles`, { roles: r.roles }); closeSheet(); toast('Rôles enregistrés'); S.admin.users = null; render(); } catch (e) { toast(e.message, 5000, 'bad'); } };
