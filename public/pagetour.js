// pagetour.js — visite guidée de LA page affichée : « 🧭 Visite de cette page » en haut de chaque écran.
// 1) une présentation de la page (à quoi elle sert, en une ou deux phrases) ;
// 2) puis chaque bloc de la page, dans l'ordre, mis en lumière avec ce qu'il contient (les lignes d'une liste avec
//    leur description, les boutons d'une carte, le texte d'aide) — lu sur la page elle-même, donc toujours à jour ;
// 3) enfin les raccourcis du haut et la barre d'onglets du bas.
// La visite reste sur la page (rien n'est modifié, aucune action n'est lancée).
import { rubTitles } from './rubriques.js';
import { h, openSheet, closeSheet } from './ui.js';
import { S, ACT, go } from './state.js';
import { startTour, tourActive } from './tour.js';

/** Présentation de chaque page : [titre, à quoi elle sert]. Clé « onglet/sous-page ». */
export const PAGE_INTRO = {
  'home/dash': ['🏠 L’accueil', 'Ce que tu peux faire aujourd’hui : une séance proposée pour toi, ta semaine, tes prochaines séances et ce que ta dernière séance change pour la suivante.'],
  'home/cal': ['📅 Le planning', 'Ton calendrier : les séances faites (points de couleur), celles prévues et ton programme. Touche un jour pour planifier une séance avec son heure, ou dire qu’une séance n’a pas été faite.'],
  'profile/training': ['🏋️ Volume et progrès', 'Ce que tes séances ont changé : régularité, volume, records, badges. Tout est comparé à toi-même, jamais aux autres.'],
  'home/jour': ['🕒 Ma journée', 'Tes séances du jour, à l’heure. Relie le site Recettes une fois : ce que tu cuisines apparaît aussi, et l’app prévient si deux choses se chevauchent.'],
  'profile/annee': ['🖼️ Mon année', 'Une affiche avec 12 moments de ton année. Choisis ceux que tu veux, puis imprime ou enregistre en PDF.'],
  'settings/dMien': ['✏️ À ma façon', 'Tes dessins, ton écriture, tes photos, les boutons près du pouce et ton accueil. Tout peut revenir comme avant.'],
  'profile/journal': ['📝 Le journal', 'Tout ce que tu as fait, séance par séance : blocs et voies notés, notes et ressenti. Les filtres en haut trient par type.'],
  'library/home': ['📚 La bibliothèque', 'Tes séances, et toutes les façons d’en créer : par l’app (sur mesure), guidée étape par étape, toute prête, ou à la main.'],
  'library/seances': ['📋 Mes séances', 'Les séances que tu as enregistrées : lance-les ▶, modifie-les, planifie-les ou partage-les.'],
  'library/climbplan': ['✨ Créer une séance', 'Un assistant en 6 étapes : l’essentiel (sport, lieu, temps), tes objectifs, la structure, les propositions par phase, les améliorations, puis la structure finale. Chaque étape a une phrase d’aide en haut.'],
  'library/catalog': ['📖 Les séances toutes prêtes', 'Des séances toutes prêtes pour chaque sport, du niveau débutant à avancé, pour quand tu n’as pas le temps d’en créer une. Touche une séance pour voir ses exercices, puis lance-la ou garde-la.'],
  'library/exercises': ['🏋️ Les exercices', 'Tous les exercices de l’app : comment les faire, ce qu’ils travaillent, le matériel. Tu peux en créer et les classer.'],
  'library/common': ['🌍 La bibliothèque commune', 'Les séances que des membres ont choisi de partager, classées automatiquement.'],
  'profile/home': ['👤 Ton profil', 'Ce que l’app sait de toi : ton corps, tes sports, tes lieux et ton matériel, tes objectifs, tes mesures. Plus il est complet, plus tes séances sont justes.'],
  'profile/body': ['🫀 Mon corps', 'Cinq rubriques : mes mesures, ma forme, ce que je veux changer, mes préférences, les douleurs à ménager. Âge, taille, forme du moment, silhouette visée, et ce que tu aimes ou évites. Ça règle l’intensité, les repos et les muscles prioritaires.'],
  'profile/bilan': ['🩺 Mon bilan physique', 'Les tests et mesures utiles pour TES objectifs, comment faire chacun, et ce que l’app en déduit.'],
  'profile/goals': ['🎯 Mes objectifs', 'Ce que tu veux en ce moment, et tes objectifs précis (une cotation, une charge, une figure…) avec leur progression.'],
  'profile/perfs': ['🏆 Records et mesures', 'Tes records, tests et mensurations, avec leur évolution. Touche « ＋ » pour noter une nouvelle valeur.'],
  'profile/activities': ['🏅 Mes sports', 'Les sports que tu pratiques, et pour l’escalade tes cotations et tes styles.'],
  'profile/equipment': ['📍 Mes lieux', 'Tes salles, ta maison, tes falaises, avec le matériel de chacun : les séances n’utilisent que ce qui est disponible.'],
  'profile/analyse': ['🔎 Ce que l’app sait de moi', 'Tes capacités (forces et points à travailler), les tendances, et pourquoi l’app te conseille ce qu’elle te conseille.'],
  'settings/main': ['Paramètres', 'Choisis une rubrique, ou cherche le réglage par son nom avec la loupe.'],
  'settings/display': ['🎨 Affichage', 'Tous les réglages de ce que tu vois. Ça suit ton compte sur tous tes appareils.'],
  'settings/notifs': ['🔔 Notifications', 'Rappels d’entraînement, nouvelles mises à jour, réponses : choisis ce que tu reçois et quand.'],
  'library/seance': ['📋 Ta séance', 'Tout sur cette séance : son résumé, ses exercices (à modifier, remplacer, réordonner), ▶ Lancer, et 🔁 Adapter pour faire une version pour cette fois (durée, matériel, douleur, intensité) sans la modifier.'],
  'library/generate': ['🎯 Séance sur mesure', 'L’app compose une séance pour toi : choisis le sport, le temps et ce que tu veux travailler, regarde l’aperçu, puis génère.'],
  'library/search': ['🔍 Rechercher', 'Retrouve une séance, un exercice, une page ou un réglage en tapant quelques lettres.'],
  'library/import': ['📥 Importer', 'Colle le texte d’une séance (d’un ami, d’un coach, d’une note) : l’app la transforme en séance prête à lancer.'],
  'library/best': ['🏆 Top exercices pour toi', 'Par catégorie, les exercices les plus utiles pour TES points à travailler, à ton niveau et avec ton matériel.'],
  'profile/history': ['📋 Une séance faite', 'Le détail d’une séance réalisée : durée, ressenti, séries faites. Tu peux la modifier ou la supprimer si elle est fausse.'],
  'profile/understand': ['🔎 Pourquoi ces conseils', 'Ce que l’app a compris de toi et d’où ça vient (tes réponses, tes séances, tes mesures).'],
  'profile/map': ['🗺️ Mes capacités', 'Chaque capacité (tirage, doigts, gainage…) avec ton niveau estimé, sa confiance, et ce qui la fait progresser.'],
  'profile/climbing': ['🧗 Carnet d’escalade', 'Tes blocs et voies notés, tes projets, ta pyramide.'],
  'profile/public': ['🌍 Partage', 'Ce que tu choisis de montrer aux autres (rien par défaut), et le lien de partage.'],
  'settings/session': ['▶️ Pendant la séance', 'Coach vocal, bips, vibrations, repos par défaut et grand affichage.'],
  'settings/data': ['💾 Mes données', 'Sauvegarder, importer, synchroniser, et reprendre ce que tu as supprimé.'],
  'settings/sync': ['🔄 Synchronisation', 'L’état de l’envoi de tes données vers ton compte, et ce qui attend d’être envoyé.'],
  'settings/updates': ['🆕 Toutes les mises à jour', 'Chaque version de l’app : ce qui a changé et pourquoi, avec une visite de chaque nouveauté.'],
  'settings/bug': ['🐞 Signaler un bug', 'Décris ce qui ne marche pas : le message arrive directement aux administrateurs.'],
  'settings/admin': ['🛡️ Administration', 'Les outils des administrateurs, rangés en 6 grandes rubriques : membres et accès, messages des membres, contenu, modifier le site, IA, technique et sauvegardes. La recherche en haut trouve n’importe quel outil.'],
  'settings/aPeople': ['👥 Membres et accès', 'Les comptes et leurs rôles, le mode maintenance, ce que voit un nouveau membre et les statistiques anonymes.'],
  'settings/aInbox': ['📬 Messages des membres', 'Ce que les membres envoient : propositions, signalements, idées à voter, et la bibliothèque commune à relire.'],
  'settings/aEdit': ['✏️ Modifier le site', 'Tout se change directement sur le site, pour tout le monde : textes, mise en page, raccourcis, annonces, icône. Chaque changement reste annulable.'],
  'settings/aAI': ['💬 IA du site', 'L’assistant du site et le laboratoire. Facultatifs : tout le site marche sans IA.'],
  'settings/aTech': ['🛠️ Technique et sauvegardes', 'Santé des données, sauvegarde du contenu, journal des actions, notifications de mise à jour et propositions de correction.'],
  'settings/help': ['❓ Aide', 'Les questions fréquentes, la visite générale de l’app et les nouveautés.'],
};
const TAB_TEXT = 'En bas, les 3 onglets : 🏠 Accueil (aujourd’hui), 📚 Séances (tes séances et en créer), 👤 Profil et progrès (ce que l’app sait de toi, tes objectifs, ton corps, tes sports, et leur progression). En haut : ⚙️ Paramètres à droite (avec ton nom), « ? » Nouveautés et aide à gauche.';
const MAX_STEPS = 14, MAX_TEXT = 260;
const clean = (t) => String(t || '').replace(/\s+/g, ' ').trim();
const cut = (t, n = MAX_TEXT) => (t.length > n ? t.slice(0, n - 1).trim() + '…' : t);
/** Chemin CSS stable depuis #main (survit à un nouvel affichage de la même page). */
function pathOf(el) {
  const parts = [];
  for (let e = el; e && e.id !== 'main'; e = e.parentElement) { const i = [...e.parentElement.children].indexOf(e) + 1; parts.unshift(`:nth-child(${i})`); }
  return '#main > ' + parts.join(' > ');
}
const visible = (el) => { const r = el.getBoundingClientRect(); return r.height > 8 && r.width > 8 && getComputedStyle(el).visibility !== 'hidden'; };
/** Ce que contient un bloc, lu sur la page : titres des lignes et leur description, boutons, phrase d'aide. */
function describe(el) {
  const rows = [...el.querySelectorAll('.setrow, .qa, .tile, .item')].filter(visible).slice(0, 6);
  const rowText = rows.map((r) => { const b = clean(r.querySelector('b')?.textContent || r.textContent).slice(0, 60), s = clean(r.querySelector('small, .tiny')?.textContent || ''); return s && s !== b ? `${b} (${cut(s, 42)})` : b; }).filter(Boolean);
  const help = clean([...el.querySelectorAll(':scope > p, :scope > .small, :scope > .tiny, :scope p.small, :scope p.tiny')].map((p) => p.textContent).find((t) => clean(t).length > 20) || '');
  const btns = [...el.querySelectorAll(':scope button.btn, :scope .row > button.btn')].filter(visible).map((b) => clean(b.textContent)).filter((t) => t && t.length < 40).slice(0, 4);
  const chips = [...el.querySelectorAll('.chips')].filter(visible).map((c) => [...c.querySelectorAll('.chip')].map((x) => clean(x.innerText || x.textContent)).filter(Boolean).slice(0, 8).join(', ')).filter(Boolean).slice(0, 3);
  const parts = [];
  if (help) parts.push(cut(help, 170));
  if (chips.length && !rowText.length) parts.push(`Choix possibles (touche pour choisir) : ${chips.join(' — ')}.`);
  if (rowText.length) parts.push(`Dedans : ${rowText.join(' · ')}${rows.length >= 6 ? '…' : ''}.`);
  else if (btns.length) parts.push(`Boutons : ${btns.map((t) => `« ${t} »`).join(', ')}.`);
  return cut(parts.join(' ') || clean((el.innerText || el.textContent).replace(/\n+/g, ' · ')).slice(0, 160));
}
const titleOf = (el, k) => {
  const head = el.querySelector('h1, h2, h3, .kicker');
  if (head) return clean(head.textContent).slice(0, 60);
  const prev = el.previousElementSibling; if (prev?.matches('.kicker, h2, h3')) return clean(prev.textContent).slice(0, 60);
  if (el.matches('.setmenu, .quick')) return k === 1 ? '📋 Ce que tu peux ouvrir ici' : '📋 Autres rubriques';
  if (el.querySelector('input:not([type=checkbox]), select, textarea')) return '📝 À remplir';
  if (el.querySelector('.chips')) return '🔎 Tes choix et filtres';
  const b = clean(el.querySelector('b')?.textContent || ''); if (b) return b.slice(0, 60);
  const w = clean(el.innerText || el.textContent).split(/[.:!?]/)[0]; return w ? `ℹ️ ${w.slice(0, 50)}` : `Partie ${k}`;
};
/** Étapes de la page affichée (lues dans le DOM). Exportée pour les tests navigateur. */
export function pageSteps() {
  const tab = S.tab, sub = S.sub[tab] || '', key = `${tab}/${sub}`, main = document.getElementById('main');
  const intro = PAGE_INTRO[key] || [clean(main?.querySelector('h1')?.textContent) || 'Cette page', 'Voici ce que contient cette page, bloc par bloc.'];
  const rubs = tab === 'settings' ? rubTitles(sub) : []; // les rubriques réellement là : une rubrique supprimée n'est jamais annoncée
  const steps = [[tab, sub, '', intro[0], `${intro[1]}${rubs.length ? ` Ses rubriques : ${rubs.join(', ')}.` : ''} On regarde chaque partie, une par une.`]];
  if (main) {
    const cand = [...main.querySelectorAll('.hero, .steps, .quick, .setmenu, section.card, div.card, details.card, .catcard')]
      .filter((el) => visible(el) && !el.closest('.tourbar') && !el.parentElement.closest('section.card, div.card, details.card, .setmenu, .quick'));
    let k = 1;
    for (const el of cand) {
      if (steps.length >= MAX_STEPS - 2) break;
      const text = describe(el); if (!text) continue;
      steps.push([tab, sub, pathOf(el), titleOf(el, k++), text]);
    }
  }
  if (document.querySelector('.topicons .ti')) {
    const ic = [...document.querySelectorAll('.topicons .ti')].map((b) => b.getAttribute('aria-label')).filter(Boolean).slice(0, 6);
    steps.push([tab, sub, '.topicons', '🔝 Les raccourcis du haut', cut(`Toujours à portée de main : ${ic.join(' · ')}.`)]);
  }
  steps.push([tab, sub, 'nav.tabs', '🧭 Les onglets', TAB_TEXT]);
  return steps;
}
ACT.pageTour = () => { if (tourActive()) return; window.scrollTo(0, 0); setTimeout(() => startTour({ steps: pageSteps(), stay: true }), 60); };
/** 27/12 : une seule aide, toujours à la même place. Le « ? » du haut propose la visite de la page et l'aide. */
ACT.helpTop = () => openSheet(h`<div class="stack"><h2 style="margin:0">Besoin d’aide ?</h2><button class="btn pri big" data-act="helpPage">Visite de cette page</button><button class="btn big" data-act="helpAll">Nouveautés et aide</button></div>`);
ACT.helpPage = () => { closeSheet(); setTimeout(() => ACT.pageTour(), 80); };
ACT.helpAll = () => { closeSheet(); go('settings', 'news'); };
