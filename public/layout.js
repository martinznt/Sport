// layout.js — mise en page personnalisable, page par page, liée au compte.
// Chaque fonction d'une page peut être : en grand (carte ou tuile), en petite icône en haut à droite, ou masquée ;
// l'ordre et une couleur par élément se choisissent en « mode édition » (icône ✏️). Rien n'est enregistré sans deux
// confirmations, et « Revenir à la mise en page de base » remet tout comme au départ (après confirmation aussi).
import { h, raw, icon, openSheet, closeSheet, ask, toast, esc, askText } from './ui.js';
import { S, ACT, item, putItem, render, go, adminSite } from './state.js';
import { globalLayout } from './global.js';
import { blockHidden } from './views-adds.js';
import { ALERT_BLOCKS, isAlertText } from './site-adds.js';
import { chooseScope, saveLayoutGlobal, resetLayoutGlobal, isAdmin as isAdminUser } from './content.js';

/** Icônes possibles en haut à droite : [emoji, nom, action]. */
export const ICONS = {
  cal: ['📅', 'Planning (calendrier, programme, rappels)', 'topCal'], notif: ['🔔', 'Notifications', 'notifOpen'], timer: ['⏱', 'Chrono', 'timerOpen'], carnet: ['🧗', 'Carnet', 'goCarnet'],
  coach: ['💬', 'Assistant', 'coachOpen'], all: ['☰', 'Menu : toutes les fonctions', 'allOpen'], recap: ['📸', 'Bilan du mois', 'recapOpen'], gen: ['🎯', 'Séance du jour', 'genOpen'],
  seances: ['📚', 'Mes séances', 'goLib'], progress: ['📈', 'Mes progrès', 'goProgressTop'], program: ['📆', 'Planning', 'topCal'], streak: ['🔥', 'Ma série', 'goProgressTop'],
  badges: ['🏅', 'Badges', 'goProgressTop'], search: ['🔍', 'Rechercher dans l’app', 'findOpen'],
};
// Symboles compris de tous : icône seule. Les autres ont leur mot dessous.
const CLEAR = new Set(['search', 'notif', 'cal', 'all', 'timer']);
const SHORT = { coach: 'Assistant', recap: 'Bilan', carnet: 'Carnet', gen: 'Séance', seances: 'Séances', progress: 'Profil et progrès', program: 'Planning', streak: 'Série', badges: 'Badges' };
// Fonctions de chaque page. k = formes possibles, tile = s'affiche en tuile dans la grille de raccourcis.
const F = (l, k, extra = {}) => ({ l, k, ...extra });
export const FEATURES = {
  home: {
    search: F('Recherche', ['icon']), hero: F('Bonjour et semaine', ['big']), gen: F('Séance du jour', ['big', 'icon'], { tile: 1 }), seances: F('Mes séances', ['big', 'icon'], { tile: 1 }),
    timer: F('Chrono', ['big', 'icon'], { tile: 1 }), carnet: F('Carnet d’escalade', ['big', 'icon'], { tile: 1 }), progress: F('Mes progrès', ['big', 'icon'], { tile: 1 }),
    cal: F('Calendrier', ['icon', 'big']), notif: F('Notifications', ['icon']), all: F('Toutes les fonctions', ['icon']), coach: F('Coach et commandes', ['icon', 'big']),
    program: F('Programme', ['big', 'icon']), finger: F('Alerte doigts', ['big'], { alert: 1 }), streak: F('Ma série', ['big', 'icon']), today: F('Que faire aujourd’hui ?', ['big']), question: F('Petite question', ['big']),
    next: F('Prochaines séances', ['big']), goals: F('Objectifs', ['big']), reco: F('Recommandations', ['big']), weekprog: F('Progression 7 jours', ['big']),
    records: F('Records', ['big']), regularity: F('Régularité', ['big']), capacities: F('Capacités', ['big']), load: F('Charge récente', ['big']), summary: F('Résumé de la semaine', ['big']),
    forme: F('Forme du jour', ['big']), weekreview: F('Ta semaine en 10 secondes (dimanche et lundi)', ['big']),
    story: F('Lettre à ouvrir, saison en cours, sauvegarde de la semaine', ['big']),
  },
  progress: {
    search: F('Recherche', ['icon']), streak: F('Ma série', ['big']), kpis: F('Chiffres clés', ['big']), wins: F('Bonnes nouvelles', ['big']), goalsdone: F('Objectifs réussis', ['big']), work: F('Ce que tu as travaillé', ['big']),
    regularity: F('Régularité', ['big']), load: F('Charge', ['big']), muscles: F('Muscles travaillés', ['big']), badges: F('Badges', ['big']), weeksum: F('Résumé de la période', ['big']),
    learned: F('Ce que l’app a appris sur toi', ['big']),
    story: F('Mon parcours (saison, lettre, année, avant / après, rapport, photos)', ['big']),
    recap: F('Bilan du mois', ['icon']), notif: F('Notifications', ['icon']), all: F('Toutes les fonctions', ['icon']), timer: F('Chrono', ['icon']),
  },
  // 8.29 : la Bibliothèque et le Profil se personnalisent aussi (ordre, masquer, couleur), pas seulement leurs icônes.
  library: {
    search: F('Recherche', ['icon']), newbtn: F('Bouton « ＋ Créer une séance »', ['big'], { ic: '＋' }), draft: F('Séance en cours de création', ['big'], { ic: '📝' }),
    'r-seances': F('Mes séances', ['big'], { row: 1, ic: '📋' }), 'r-gym': F('Ma salle de sport', ['big'], { row: 1, ic: '🏋️' }), 'r-stretch': F('Étirements', ['big'], { row: 1, ic: '🧘' }), 'r-catalog': F('Séances toutes prêtes', ['big'], { row: 1, ic: '📖' }),
    'r-exercises': F('Exercices', ['big'], { row: 1, ic: '💪' }), 'r-common': F('Séances partagées', ['big'], { row: 1, ic: '🌍' }), 'r-phases': F('Mes phases', ['big'], { row: 1, ic: '🧩' }), 'r-search': F('Chercher une séance ou un exercice', ['big'], { row: 1, ic: '🔍' }),
    gen: F('Séance du jour', ['icon']), timer: F('Chrono', ['icon']), notif: F('Notifications', ['icon']), all: F('Toutes les fonctions', ['icon']), coach: F('Assistant', ['icon']),
  },
  profile: {
    search: F('Recherche', ['icon']), hero: F('En-tête : nom, sports, chiffres', ['big'], { ic: '👤' }), sw: F('Points forts et à travailler', ['big'], { ic: '💪' }),
    bilan: F('Mon bilan physique (carte)', ['big'], { ic: '🩺' }), complete: F('Profil à compléter', ['big'], { ic: '🧩' }),
    'g-moi': F('Tuiles « Moi »', ['big'], { ic: '🙂' }), 'g-res': F('Tuiles « Mes résultats »', ['big'], { ic: '🏆' }), 'g-why': F('Tuiles « Comprendre mes conseils »', ['big'], { ic: '🔎' }), 'g-share': F('Tuiles « Partager »', ['big'], { ic: '🔗' }),
    carnet: F('Carnet', ['icon']), coach: F('Assistant', ['icon']), notif: F('Notifications', ['icon']), all: F('Toutes les fonctions', ['icon']), timer: F('Chrono', ['icon']),
  },
  settings: { search: F('Recherche', ['icon']), notif: F('Notifications', ['icon']), all: F('Toutes les fonctions', ['icon']) },
};
// 27/12 : la barre du haut est la même partout (recherche et notifications) : seules ces deux fonctions sont des icônes.
// Une ancienne mise en page qui en avait d'autres (chrono, planning, carnet…) reste lisible : elles y deviennent « masquées ».
const BAR = new Set(['search', 'notif']);
for (const feats of Object.values(FEATURES)) for (const [id, f] of Object.entries(feats)) if (!BAR.has(id)) { f.k = f.k.filter((k) => k !== 'icon'); if (!f.k.length) delete feats[id]; }
// Mise en page de base : simple au départ.
export const DEFAULTS = {
  home: [['search', 'icon'], ['hero', 'big'], ['gen', 'big'], ['seances', 'big'], ['timer', 'big'], ['carnet', 'big'], ['program', 'big'], ['finger', 'big'], ['forme', 'big'], ['weekreview', 'big'], ['story', 'big'], ['today', 'big'], ['question', 'big'], ['cal', 'icon'], ['notif', 'icon'], ['all', 'icon']],
  progress: [['search', 'icon'], ['streak', 'big'], ['kpis', 'big'], ['wins', 'big'], ['goalsdone', 'big'], ['work', 'big'], ['learned', 'big'], ['regularity', 'big'], ['badges', 'big'], ['story', 'big'], ['muscles', 'big'], ['load', 'big'], ['weeksum', 'big'], ['notif', 'icon'], ['all', 'icon']],
  library: [['search', 'icon'], ['newbtn', 'big'], ['draft', 'big'], ['r-seances', 'big'], ['r-phases', 'big'], ['r-gym', 'big'], ['r-stretch', 'big'], ['r-catalog', 'big'], ['r-exercises', 'big'], ['r-common', 'big'], ['r-search', 'big'], ['timer', 'icon'], ['notif', 'icon'], ['all', 'icon']],
  profile: [['search', 'icon'], ['hero', 'big'], ['sw', 'big'], ['bilan', 'big'], ['complete', 'big'], ['g-moi', 'big'], ['g-res', 'big'], ['g-why', 'big'], ['g-share', 'big'], ['coach', 'icon'], ['notif', 'icon'], ['all', 'icon']],
  settings: [['search', 'icon'], ['notif', 'icon'], ['all', 'icon']],
};
export const COLORS = ['', '#d4a056', '#5fa8d3', '#5cb87a', '#ef6f5e', '#a78bfa', '#f472b6', '#ffd60a'];
const OLD_DASH = { today: 'today', next: 'next', goals: 'goals', reco: 'reco', command: 'coach', progress: 'weekprog', records: 'records', regularity: 'regularity', capacities: 'capacities', load: 'load', summary: 'summary', calendar: 'cal' };

/** Un bloc peut devenir un bandeau qui se déroule sur place s'il s'affiche en grand, hors tuile et hors ligne (26/12). */
export const foldable = (f) => !!f && !f.alert && f.k.includes('big') && !f.tile && !f.row;
/** Mise en page enregistrée (validée, complétée avec les fonctions ajoutées depuis). */
export function layout(page, saved = adminSite() ? {} : savedLayouts()) { // site admin : la mise en page de base, comme tout le monde
  // Mise en page de base : celle choisie par un administrateur pour tout le monde, sinon celle de l'app.
  const gl = globalLayout(), isAlert = (id) => ALERT_BLOCKS.has(`bloc:${page}.${id}`), forcedOff = new Set((gl.off?.[page] || []).filter((id) => !isAlert(id)));
  const feats = FEATURES[page] || {}, def = gl.pages?.[page]?.length ? gl.pages[page].map((e) => [e.id, isAlert(e.id) ? 'big' : e.as, e.color]) : DEFAULTS[page] || [];
  let list = Array.isArray(saved?.[page]) ? saved[page] : null;
  if (!list && page === 'home' && !adminSite()) { // ancien tableau de bord personnalisé : on le reprend
    const old = item('config', 'dashboard')?.blocks;
    if (Array.isArray(old) && old.length) { const big = old.map((b) => OLD_DASH[b]).filter(Boolean); list = [...def.filter(([id]) => ['hero', 'gen', 'seances', 'timer', 'carnet', 'program', 'finger'].includes(id)), ...big.map((id) => [id, id === 'cal' ? 'big' : 'big']), ['cal', big.includes('cal') ? 'big' : 'icon'], ['notif', 'icon'], ['all', 'icon']].map(([id, as]) => ({ id, as })); }
  }
  list = (list || def.map(([id, as, color]) => ({ id, as, color }))).map((e) => (Array.isArray(e) ? { id: e[0], as: e[1] } : e));
  const seen = new Set(), out = [];
  for (const e of list) {
    const f = feats[e?.id]; if (!f || seen.has(e.id)) continue; seen.add(e.id);
    out.push({ id: e.id, as: e.as === 'off' || f.k.includes(e.as) || (e.as === 'fold' && foldable(f)) ? e.as : e.as === 'icon' ? 'off' : f.k[0], color: COLORS.includes(e.color) ? e.color : '', name: cleanName(e.name) });
  }
  for (const [id] of Object.entries(feats)) if (!seen.has(id)) { const d = def.find((x) => x[0] === id); out.push({ id, as: isAlert(id) ? 'big' : d ? d[1] : 'off', color: '' }); } // une alerte oubliée dans la liste s'affiche quand même
  // C-09 : un nom choisi par un administrateur pour tout le monde reste si la personne n'a pas renommé le bloc elle-même.
  const gnames = Object.fromEntries((gl.pages?.[page] || []).filter((e) => e.name).map((e) => [e.id, e.name]));
  for (const e of out) if (!e.name && gnames[e.id]) e.name = cleanName(gnames[e.id]);
  // Masqué pour tout le monde par un administrateur : jamais affiché (l'éditeur le montre, marqué).
  for (const e of out) if (forcedOff.has(e.id)) { e.as = 'off'; e.forced = true; }
  return out;
}
/** Nom d'un bloc (60 signes, texte simple). */
const cleanName = (v) => String(v || '').replace(/[<>\u0000-\u001f]/g, '').trim().slice(0, 60);
/** C-09 : nom donné à un bloc (rien = son nom d'origine). */
export const blockName = (page, id) => layout(page).find((e) => e.id === id)?.name || '';
/** Applique un nouveau nom au premier titre du bloc (ligne ou tuile : <b> ; carte : <h3>). */
export function renameBlock(content, name) {
  if (!name || !content) return content;
  const html = String(content), safe = esc(name);
  const out = /<b>[^<]*<\/b>/.test(html) ? html.replace(/<b>[^<]*<\/b>/, `<b>${safe}</b>`) : html.replace(/(<h3[^>]*>)[^<]*/, `$1${safe}`);
  return raw(out);
}
export function savedLayouts() { try { return JSON.parse(item('config', 'layout')?.lay || '{}') || {}; } catch { return {}; } }
const store = (all) => putItem('config', 'layout', { lay: JSON.stringify(all).slice(0, 9000) });

/* ───────── Barre d'icônes (en haut à droite) ───────── */
// En aperçu, la page s'affiche avec le brouillon de mise en page (pas encore enregistré).
const shown = (page) => (S.lay?.page === page && S.lay.preview ? S.lay.list : layout(page));
const editing = (page) => S.lay?.page === page && !S.lay.preview;
export const layoutEditing = () => !!S.lay && editing(S.tab);
export const layoutEditor = () => editor(S.lay.page);
export const layoutPreviewBar = () => S.lay?.preview ? h`<div class="editdock top"><span class="grow small"><b>Aperçu</b> — pas encore enregistré</span><button class="btn sm" data-act="layBack">Continuer</button><button class="btn sm pri" data-act="laySave">Enregistrer</button></div>` : '';
export function topIcons(page) {
  if (editing(page)) return h`<button class="btn sm" data-act="layQuit">✕ Quitter</button>`;
  // 11/12 (Martin) : jamais de menu fourre-tout (« ☰ toutes les fonctions ») : chaque fonction a sa place claire.
  // 8.47.0 (C-08, C-16) : l'Assistant a un bouton fixe dans l'en-tête, au même endroit sur toutes les pages ;
  // l'ancienne icône « coach » de certaines pages n'est plus ajoutée en double.
  // 8.50.0 (N-04, Martin 17/12 « sinon c'est pas très clair ») : le mot « Assistant » est écrit sous 💬, aussi à 360 px.
  // 27/12 (maquette choisie par Martin) : les mêmes icônes, à la même place, sur toutes les pages. Le chrono et le planning sont dans l'Accueil et Séances.
  const icons = ['search', 'notif'].map((id) => ({ id, ...(shown(page).find((e) => e.id === id) || {}) })).filter((e) => e.as !== 'off'); // masquée seulement si la personne l’a choisi
  const unread = S.notifUnread || 0;
  return h`<nav class="topicons" aria-label="Raccourcis"><button class="ti asst-top lbl" data-act="coachOpen" aria-label="Assistant" title="Assistant : pose une question"><span aria-hidden="true">${icon('coach', '💬')}</span><small aria-hidden="true">Assistant</small></button>${icons.map((e) => { const [ic, label, act] = ICONS[e.id]; const w = CLEAR.has(e.id) ? '' : SHORT[e.id] || label; const drawing = icon(e.id === 'notif' ? 'notifs' : e.id, ic); return h`<button class="ti ${w ? 'lbl' : ''}" data-act="${act}" data-id="${e.id}" aria-label="${label}" title="${label}" ${e.color ? raw(`style="--wc:${e.color}"`) : ''}>${w ? h`<span>${drawing}</span><small>${w}</small>` : drawing}${e.id === 'notif' && unread ? h`<i class="badge-dot">${unread > 9 ? '9+' : unread}</i>` : ''}</button>`; })}
    ${FEATURES[page] && !S.lay && S.settings?.showLayEdit ? h`<button class="ti edit lbl" data-act="layEdit" aria-label="Organiser cette page : choisir ce qui s’affiche, l’ordre et les couleurs" title="Organiser cette page"><span>${icon('edit')}</span><small>Organiser</small></button>` : ''}</nav>`;
}

/**
 * Compose une page : renderers[id]() rend chaque fonction en grand ; les tuiles consécutives sont groupées.
 * En mode édition, chaque élément reçoit ses commandes (ordre, forme, couleur), même masqué.
 */
export function composePage(page, renderers) {
  LAST[page] = renderers; // 12/12 : l'éditeur montre les vrais blocs de la page
  if (editing(page)) return editor(page);
  const feats = FEATURES[page], out = [], preview = S.lay?.page === page; let tiles = [], rows = [];
  // Tuiles consécutives → une grille ; lignes consécutives → une liste (comme dans les Paramètres).
  const flush = () => { if (tiles.length) { out.push(h`<div class="quick">${tiles}</div>`); tiles = []; } if (rows.length) { out.push(h`<div class="setmenu">${rows}</div>`); rows = []; } };
  for (const e of shown(page)) {
    const f = feats[e.id]; if (!f || !(e.as === 'big' || (e.as === 'fold' && foldable(f)))) continue;
    let content = ''; try { content = renderers[e.id]?.() || ''; } catch (err) { console.error(err); content = h`<section class="card"><p class="small warn-t">« ${f.l} » n’a pas pu s’afficher : ${err.message}</p></section>`; }
    if (!content || (!preview && blockHidden(page, e.id) && !isAlertText(String(content).replace(/<[^>]*>/g, ' ')))) continue; // réservé à d'autres (« Qui y a accès »)
    content = raw(String(content).replace(/^(\s*<[a-z][\w-]*)/i, `$1 data-block="${page}.${e.id}"`));
    if (e.name) content = renameBlock(content, e.name);
    if (e.as === 'fold' && !preview) { const key = `${page}.${e.id}`, on = (S.accBlocks || []).includes(key); content = raw(String(h`<section class="acc-item${on ? ' open' : ''}" data-block="${key}" data-acc-block="${key}"><button type="button" class="setrow acc-head" data-act="blockFold" data-id="${key}" aria-expanded="${on}"><span class="grow"><b>${e.name || f.l}</b></span><span class="chev" aria-hidden="true">${on ? '⌄' : '›'}</span></button>${on ? content : ''}</section>`)); }
    const node = e.color ? h`<div class="slot" style="--wc:${e.color}">${content}</div>` : content;
    if (f.tile) { if (rows.length) flush(); tiles.push(node); } else if (f.row) { if (tiles.length) flush(); rows.push(node); } else { flush(); out.push(node); }
  }
  flush();
  return h`${out}`;
}
/** Derniers « dessinateurs » de chaque page : l'éditeur s'en sert pour montrer les vrais blocs (aperçu). */
const LAST = {};
/** Vrai si la page a déjà été dessinée une fois (ses blocs peuvent être montrés dans l'éditeur). */
export const layoutWarm = (page) => !!LAST[page];
/** Aperçu non cliquable d'un bloc (inert : ni clic, ni focus) ; rien si la page n'a pas encore été affichée. */
function blockPreview(page, e) {
  if (e.as !== 'big' || !LAST[page]?.[e.id]) return '';
  let content = ''; try { content = LAST[page][e.id]() || ''; } catch { content = ''; }
  return content ? h`<div class="edprev" inert aria-hidden="true">${content}</div>` : '';
}
/** Éditeur sur la page (12/12, comme le Livre de recettes) : les vrais blocs, à toucher, glisser au doigt (poignée ⠿),
 *  mettre en grand, en petite icône ou masquer, et colorer. Les flèches ↑ ↓ restent pour qui préfère. */
function editor(page) {
  const list = S.lay.list, feats = FEATURES[page], n = list.length;
  const FORM = { big: 'Grand', icon: 'Icône', fold: 'Bandeau', off: 'Masqué' };
  const name = { home: 'l’Accueil', progress: 'Profil et progrès', library: 'Séances', profile: 'Profil et progrès', settings: 'les Paramètres' }[page] || 'cette page';
  return h`<section class="card editbar"><h2>Personnaliser ${name}</h2><p class="small">${page === 'settings' ? 'Choisis les raccourcis de l’en-tête des paramètres.' : 'Choisis les rubriques de la page principale de cet onglet et les raccourcis de son en-tête.'}</p>
    <ul class="clean tight small"><li><b>⠿ Glisser</b> : pose le doigt sur la poignée et fais glisser le bloc à sa nouvelle place (ou ↑ ↓)</li><li><b>Grand</b> : un bloc sur la page · <b>Icône</b> : un petit bouton en haut à droite · <b>Masqué</b> : n’apparaît plus (tu peux le remettre ici)</li><li><b>🎨</b> : la couleur</li></ul>
    <p class="tiny muted">Rien ne change tant que tu n’as pas enregistré. <b>👁 Aperçu</b> pour voir le résultat, <b>✕ Quitter</b> en haut pour sortir sans rien changer. <button class="linkish acc-t" data-act="layReset">Revenir à la mise en page de base</button>${isAdminUser() ? h` · <button class="linkish acc-t" data-act="layResetAll">Remettre la mise en page d’origine pour tout le monde</button>` : ''}</p></section>
    <div class="edlist" data-page="${page}">${list.map((e, i) => { const f = feats[e.id]; return h`<div class="edrow ${e.as}${S.lay.sel === e.id ? ' sel' : ''}" data-ed="${e.id}" data-act="laySel" data-id="${e.id}" ${e.color ? raw(`style="--wc:${e.color}"`) : ''}>
      <div class="row"><button type="button" class="edhandle" data-drag="${e.id}" aria-label="Glisser « ${f.l} » à une autre place" title="Glisser">⠿</button><span class="edic">${f.ic || ICONS[e.id]?.[0] || (f.tile ? '▢' : '▭')}</span><b class="grow small">${e.name || f.l}${e.name ? h` <span class="tiny muted">(${f.l})</span>` : ''}${e.forced ? h` <span class="tag warn">🚫 masqué pour tous</span>` : ''}</b>
        <button class="btn sm ic" data-act="layMove" data-id="${e.id}" data-d="-1" ${i === 0 ? 'disabled' : ''} aria-label="Monter">↑</button><button class="btn sm ic" data-act="layMove" data-id="${e.id}" data-d="1" ${i === n - 1 ? 'disabled' : ''} aria-label="Descendre">↓</button></div>
      <div class="row wrapf"><div class="chips choice sm">${[...f.k, ...(foldable(f) ? ['fold'] : []), 'off'].map((k) => h`<button type="button" class="chip ${e.as === k ? 'on' : ''}" data-act="layAs" data-id="${e.id}" data-v="${k}">${FORM[k]}</button>`)}</div><span class="grow"></span>
        <button type="button" class="btn sm" data-act="layName" data-id="${e.id}" aria-label="Renommer « ${f.l} »">✎ Nom</button><button type="button" class="swc cur" data-act="layPick" data-id="${e.id}" aria-label="Couleur" ${raw(e.color ? `style="background:${e.color}"` : '')}>${e.color ? '' : '🎨'}</button></div>
      ${blockPreview(page, e)}
      ${S.lay.pick === e.id ? h`<div class="swatches">${COLORS.map((c) => h`<button type="button" class="swc ${e.color === c ? 'on' : ''}" data-act="layColor" data-id="${e.id}" data-v="${c}" aria-label="${c ? 'Couleur ' + c : 'Sans couleur'}" ${raw(c ? `style="background:${c}"` : '')}>${c ? '' : '∅'}</button>`)}</div>` : ''}</div>`; })}</div>
    <div class="editdock"><button class="btn" data-act="layQuit">✕ Quitter</button><button class="btn" data-act="layPreview">👁 Aperçu</button><button class="btn pri" data-act="laySave">✓ Enregistrer</button></div>`;
}

/* ───────── Actions du mode édition ───────── */
ACT.layEdit = () => { const page = S.tab; if (!FEATURES[page]) return; S.lay = { page, returnTo: { tab: S.tab, sub: S.sub[S.tab], param: S.param }, list: layout(page).map((e) => ({ ...e })) }; render(); window.scrollTo(0, 0); };
/** Cercle d'outils (26/12) : monter, descendre, agrandir, réduire, changer la forme d'un bloc de la page affichée, tout de suite, pour tout le monde. */
export const blockInfo = (page, id) => { const f = FEATURES[page]?.[id]; const e = f && layout(page).find((x) => x.id === id); return e ? { f, e } : null; };
/** Accueil simple (7 blocs fixes) : l'ordre choisi par l'administrateur pour tout le monde (page « homesimple » de la mise en page de base). */
export const HOME_SIMPLE = ['hero', 'now', 'next', 'shortcuts', 'create', 'begin', 'install'];
/** Sans aucune séance faite, « Une autre séance » (créer, toutes prêtes, programme) passe avant une semaine encore vide. */
export const homeBase = () => (S.history?.length ? HOME_SIMPLE : ['hero', 'now', 'next', 'create', 'shortcuts', 'begin', 'install']);
export const homeSimpleEntries = (base = homeBase()) => { const saved = (globalLayout().pages?.homesimple || []).filter((e) => base.includes(e.id)); return [...saved.map((e) => ({ id: e.id, as: e.as === 'icon' ? 'icon' : 'big' })), ...base.filter((x) => !saved.some((e) => e.id === x)).map((id) => ({ id, as: 'big' }))]; };
export const homeSimpleOrder = (base = homeBase()) => homeSimpleEntries(base).map((e) => e.id);
let layFile = Promise.resolve();
/** Un changement à la fois : deux touchers rapprochés partent chacun de la mise en page laissée par le précédent, aucun n'est perdu. */
export function layQuick(page, id, op) { const r = layFile.then(() => layQuickNow(page, id, op)); layFile = r.catch(() => {}); return r; }
async function layQuickNow(page, id, op) {
  if (page === 'formes') { // id = la page (« display », « aPeople »…), op = deroule | bandeau | liste
    const { asOf } = await import('./rubriques.js'), gl = globalLayout(), rest = (gl.pages?.formes || []).filter((e) => e.id !== id);
    try { await saveLayoutGlobal({ pages: { ...(gl.pages || {}), formes: [...rest, { id, as: asOf(op) }] }, off: gl.off || {} }); } catch (e) { toast(e.message, 4500, 'bad'); return ''; }
    toast({ deroule: 'Tout sur une page, à dérouler : pour tout le monde.', bandeau: 'Bandeau à faire défiler : pour tout le monde.', liste: 'Liste de pages : pour tout le monde.' }[op], 4000); return 'ok';
  }
  if (page === 'homesimple') {
    const list = homeSimpleEntries(), i = list.findIndex((e) => e.id === id); if (i < 0) return '';
    let say = '';
    if (op === 'forme') { list[i].as = list[i].as === 'icon' ? 'big' : 'icon'; say = list[i].as === 'icon' ? 'Réduit en bandeau à dérouler' : 'Remis en grand'; }
    else if (op === 'up' || op === 'down') { const j = i + (op === 'up' ? -1 : 1); if (j < 0 || j >= list.length) return 'bord'; [list[i], list[j]] = [list[j], list[i]]; say = op === 'up' ? 'Monté' : 'Descendu'; } else return '';
    const gl = globalLayout();
    try { await saveLayoutGlobal({ pages: { ...(gl.pages || {}), homesimple: list }, off: gl.off || {} }); } catch (e) { toast(e.message, 4500, 'bad'); return ''; }
    toast(`${say} (pour tout le monde)`, 3000); return 'ok';
  }
  const list = layout(page).map((e) => ({ ...e })), i = list.findIndex((e) => e.id === id), f = FEATURES[page]?.[id]; if (i < 0 || !f) return '';
  const kinds = foldable(f) && op === 'forme' ? [...f.k, 'fold'] : f.k, at = kinds.indexOf(list[i].as); let say = '';
  if (op === 'up' || op === 'down') { const j = i + (op === 'up' ? -1 : 1); if (j < 0 || j >= list.length) return 'bord'; [list[i], list[j]] = [list[j], list[i]]; say = op === 'up' ? 'Monté' : 'Descendu'; }
  else if (op === 'bigger') { if (at < 0 || at >= kinds.length - 1) return 'bord'; list[i].as = kinds[at + 1]; say = 'Agrandi'; }
  else if (op === 'smaller') { if (at <= 0) return 'bord'; list[i].as = kinds[at - 1]; say = 'Réduit'; }
  else if (op === 'forme') { if (kinds.length < 2) return 'bord'; list[i].as = kinds[(Math.max(at, 0) + 1) % kinds.length]; say = list[i].as === 'fold' ? 'Réduit en bandeau à dérouler' : 'Forme changée'; }
  else return '';
  const gl = globalLayout(), clean = list.map(({ id, as, color, name }) => ({ id, as, ...(color ? { color } : {}), ...(name ? { name } : {}) }));
  try { await saveLayoutGlobal({ pages: { ...(gl.pages || {}), [page]: clean }, off: { ...(gl.off || {}), [page]: clean.filter((e) => e.as === 'off').map((e) => e.id) } }); } catch (e) { toast(e.message, 4500, 'bad'); return ''; }
  toast(`${say} (pour tout le monde). Retour possible : « Organiser cette page ».`, 3500); return 'ok';
}
ACT.blockFold = (el) => { const s = new Set(S.accBlocks || []); if (s.has(el.dataset.id)) s.delete(el.dataset.id); else s.add(el.dataset.id); S.accBlocks = [...s]; render(); };
const findE = (id) => S.lay?.list.find((e) => e.id === id);
ACT.layMove = (el) => { const L = S.lay.list, i = L.findIndex((e) => e.id === el.dataset.id), j = i + Number(el.dataset.d); if (i < 0 || j < 0 || j >= L.length) return; [L[i], L[j]] = [L[j], L[i]]; render(); };
ACT.layAs = (el) => { const e = findE(el.dataset.id); if (e) { e.as = el.dataset.v; render(); } };
ACT.layName = async (el) => { const e = findE(el.dataset.id), f = FEATURES[S.lay?.page]?.[el.dataset.id]; if (!e || !f) return; const v = await askText('Nouveau nom', { value: e.name || f.l, max: 60, ok: 'Garder ce nom', detail: `Nom d’origine : « ${f.l} ». Laisse vide pour le remettre.` }); if (v == null) return; e.name = cleanName(v) === f.l ? '' : cleanName(v); render(); };
ACT.layColor = (el) => { const e = findE(el.dataset.id); if (e) { e.color = el.dataset.v; S.lay.pick = ''; render(); } };
ACT.laySel = (el) => { if (!S.lay || Date.now() - lastDrop < 400) return; S.lay.sel = S.lay.sel === el.dataset.id ? '' : el.dataset.id; render(); };
/* Glisser au doigt (pointeurs : doigt, souris, stylet) : le bloc suit le doigt parmi les autres, l'ordre est enregistré
 * dans le brouillon au lâcher (comme les flèches ; rien n'est publié sans « Enregistrer »). */
let drag = null, lastDrop = 0;
document.addEventListener('pointerdown', (ev) => {
  const handle = ev.target.closest?.('[data-drag]'); if (!handle || !S.lay || ev.button > 0) return;
  const row = handle.closest('.edrow'), box = row?.parentElement; if (!row || !box) return;
  ev.preventDefault(); handle.setPointerCapture?.(ev.pointerId);
  drag = { id: handle.dataset.drag, row, box, pointer: ev.pointerId, moved: false };
  row.classList.add('dragging');
});
document.addEventListener('pointermove', (ev) => {
  if (!drag || ev.pointerId !== drag.pointer) return;
  ev.preventDefault();
  if (ev.clientY < 90) window.scrollBy(0, -12); else if (ev.clientY > innerHeight - 140) window.scrollBy(0, 12);
  const rows = [...drag.box.children].filter((r) => r !== drag.row && r.classList.contains('edrow'));
  const after = rows.find((r) => { const b = r.getBoundingClientRect(); return ev.clientY < b.top + b.height / 2; });
  if (after) { if (drag.row.nextElementSibling !== after) { drag.box.insertBefore(drag.row, after); drag.moved = true; } }
  else if (drag.box.lastElementChild !== drag.row) { drag.box.appendChild(drag.row); drag.moved = true; }
}, { passive: false });
const dropDrag = (ev) => {
  if (!drag || (ev && ev.pointerId !== drag.pointer)) return;
  const d = drag; drag = null; d.row.classList.remove('dragging'); lastDrop = Date.now();
  if (!d.moved || !S.lay) return;
  const order = [...d.box.querySelectorAll(':scope > .edrow')].map((r) => r.dataset.ed);
  const byId = new Map(S.lay.list.map((e) => [e.id, e]));
  S.lay.list = order.map((id) => byId.get(id)).filter(Boolean).concat(S.lay.list.filter((e) => !order.includes(e.id)));
  S.lay.sel = d.id; render();
};
document.addEventListener('pointerup', dropDrag); document.addEventListener('pointercancel', dropDrag);
ACT.layPick = (el) => { S.lay.pick = S.lay.pick === el.dataset.id ? '' : el.dataset.id; render(); };
ACT.layEditAt = (el) => { const [t, sub] = String(el.dataset.to).split('/'); go(t, sub); setTimeout(() => ACT.layEdit(), 150); };
const leaveLayout = () => { const back = S.lay?.returnTo; S.lay = null; if (back) go(back.tab, back.sub, back.param); else render(); window.scrollTo(0, 0); };
const changed = () => S.lay && JSON.stringify(S.lay.list.map(({ id, as, color, name }) => [id, as, color || '', name || ''])) !== JSON.stringify(layout(S.lay.page).map(({ id, as, color, name }) => [id, as, color || '', name || '']));
ACT.layQuit = async () => {
  if (changed() && !(await ask('Quitter sans enregistrer ?', { ok: 'Quitter', detail: 'Tes changements de mise en page seront perdus.' }))) return;
  leaveLayout();
};
ACT.layPreview = () => { if (!S.lay) return; S.lay.preview = true; const root = { home: 'dash', progress: 'summary', library: 'home', profile: 'home', settings: 'main' }[S.lay.page]; go(S.lay.page, root); window.scrollTo(0, 0); };
ACT.layBack = () => { if (!S.lay) return; S.lay.preview = false; const back = S.lay.returnTo; if (back) go(back.tab, back.sub, back.param); else render(); };
ACT.laySave = async () => {
  if (!S.lay) return;
  if (!isAdminUser() && !(await ask('Enregistrer cette mise en page ?', { ok: 'Oui, enregistrer', detail: 'Elle remplace la mise en page de cette page, sur tous tes appareils. Tu pourras revenir à la mise en page de base quand tu veux.' }))) return;
  const list = S.lay.list.map(({ id, as, color, name }) => ({ id, as, ...(color ? { color } : {}), ...(name ? { name } : {}) }));
  const scope = adminSite() ? ((await ask('Enregistrer cette mise en page pour tout le monde ?', { ok: 'Oui, pour tout le monde', detail: 'Elle devient la mise en page de base, et ce que tu as masqué est masqué pour tous. Ceux qui ont leur propre mise en page la gardent.' })) ? 'all' : '') : await chooseScope('Cette mise en page. Pour tout le monde : elle devient la mise en page de base, et ce que tu as masqué est masqué pour tous.');
  if (!scope) return;
  if (scope === 'all') {
    const lay = S.lay, page = lay.page, gl = globalLayout(), at = location.hash; lay.saving = true;
    try {
      await saveLayoutGlobal({ pages: { ...(gl.pages || {}), [page]: list }, off: { ...(gl.off || {}), [page]: list.filter((e) => e.as === 'off').map((e) => e.id) } });
      if (!adminSite()) { const all = savedLayouts(); delete all[page]; store(all); } // tu vois la même chose que tout le monde (depuis le site admin, ta mise en page à toi reste)
      // Si tu as changé de page pendant l'envoi, tu restes où tu es : on ne te ramène pas en arrière.
      if (S.lay === lay && location.hash === at) leaveLayout(); else { if (S.lay === lay) S.lay = null; render(); }
      toast('Mise en page enregistrée pour tout le monde ✓');
    } catch (e) { lay.saving = false; toast(e.message, 4500, 'bad'); }
    return;
  }
  const all = savedLayouts(); all[S.lay.page] = list;
  store(all); leaveLayout(); toast('Mise en page enregistrée ✓');
};
ACT.layReset = async (el) => {
  const scope = el?.dataset?.scope || (S.lay ? 'page' : 'all');
  if (!(await ask(scope === 'all' ? 'Revenir à la mise en page de base partout ?' : 'Revenir à la mise en page de base pour cette page ?', { ok: 'Oui, revenir à la base' }))) return;
  if (!(await ask('Vraiment ?', { ok: 'Oui, remettre comme au départ', danger: true, detail: 'Tes choix de place, de forme et de couleur seront effacés. Tes données (séances, historique…) ne sont pas touchées.' }))) return;
  if (scope === 'all') store({}); else { const all = savedLayouts(); delete all[S.lay.page]; store(all); }
  if (S.lay) leaveLayout(); else render();
  toast('Mise en page de base remise');
};

/** C-30 : un administrateur remet la mise en page d'origine pour tout le monde (deux confirmations). */
ACT.layResetAll = async () => {
  if (!isAdminUser()) return;
  if (!(await ask('Remettre la mise en page d’origine pour tout le monde ?', { ok: 'Oui, remettre', detail: 'L’ordre, les noms, les couleurs et les blocs masqués choisis pour tout le monde sont retirés. Les choix que chaque personne a faits pour elle-même restent.' }))) return;
  if (!(await ask('Vraiment ?', { ok: 'Oui, pour tout le monde', danger: true, detail: 'Aucune donnée (séances, historique…) n’est touchée. Le Journal garde la trace.' }))) return;
  try { await resetLayoutGlobal(); toast('Mise en page d’origine remise pour tout le monde ✓'); } catch (e) { toast(e.message, 4500, 'bad'); }
};

/* ───────── Toutes les fonctions, triées ───────── */
const ALL = [
  ['S’entraîner', [['＋', 'Créer une séance', 'newChoose'], ['📚', 'Mes séances', 'goLib'], ['🔀', 'Fusionner des séances', 'mergeOpen'], ['📖', 'Séances toutes prêtes', 'allGo', 'library/catalog'], ['⏱', 'Chrono (EMOM, AMRAP, Tabata…)', 'timerOpen'], ['👥', 'Séance à deux', 'duoJoinAsk'], ['💬', 'Assistant (questions, exercices avec tes mots)', 'coachOpen']]],
  ['Escalade', [['🧗', 'Carnet (blocs, voies)', 'goCarnet'], ['📌', 'Projets (dans Objectifs)', 'goProjects'], ['✋', 'Test de doigts (Records et mesures)', 'allGo', 'profile/perfs']]],
  ['Suivre mes progrès', [['📈', 'Résumé', 'goProgressTop'], ['📝', 'Journal (séances, blocs, notes)', 'allGo', 'profile/journal'], ['🏆', 'Records et mesures', 'allGo', 'profile/perfs'], ['🔎', 'Ce que l’app sait de moi', 'allGo', 'profile/analyse']]],
  ['Planifier', [['📅', 'Planning (calendrier, programme, rappels)', 'topCal'], ['🔔', 'Notifications', 'notifOpen']]],
  ['Profil', [['👤', 'Mon profil', 'allGo', 'profile/home'], ['🎯', 'Objectifs', 'allGo', 'profile/goals'], ['📍', 'Mes lieux (salles, matériel)', 'allGo', 'profile/equipment']]],
  ['Aider l’app', [['💡', 'Proposer une amélioration', 'ideaNew']]],
  ['Paramètres', [['🎨', 'Affichage et ambiance', 'allGo', 'settings/display'], ['▶️', 'Pendant la séance', 'allGo', 'settings/session'], ['✏️', 'Mise en page', 'layEditHome'], ['❓', 'Aide et visite', 'allGo', 'settings/help'], ['💾', 'Mes données', 'allGo', 'settings/data']]],
];
ACT.allOpen = () => openSheet(h`<div class="allf"><h2>Toutes les fonctions</h2>${ALL.map(([cat, list]) => h`<div><span class="kicker">${cat}</span><div class="allgrid">${list.map(([ic, l, act, to]) => h`<button class="allb" data-act="${act}" ${to ? raw(`data-to="${to}"`) : ''}><span>${ic}</span>${l}</button>`)}</div></div>`)}</div>`, { wide: true });
