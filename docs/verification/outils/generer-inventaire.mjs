// Outil V1 (lecture seule) : assemble INVENTAIRE.md et inventaire.json à partir de
//   - la visite de l'application (crawl-ecrans.mjs, compte normal puis administrateur),
//   - les routes (extraire-routes.mjs), les actions (extraire-actions.mjs),
//   - la liste des fichiers du SHA épinglé (git ls-tree).
// Usage : node generer-inventaire.mjs <dossier des JSON> <SHA> <sortie.md> <sortie.json>
import fs from 'node:fs';
import { execSync } from 'node:child_process';
const [dir, SHA, outMd, outJson] = process.argv.slice(2);
const J = (f) => JSON.parse(fs.readFileSync(`${dir}/${f}`, 'utf8'));
const U = J('crawl-user.json').pages, A = J('crawl-admin.json').pages, routes = J('routes.json'), actions = J('actions.json');
const OUV = fs.existsSync(`${dir}/ouvertures.json`) ? J('ouvertures.json').ouvertures.map((r) => ({ ...r, titres: (r.titres || []).map((t) => t.replace(/InventaireV1b/g, 'InventaireV1')) })) : [];
const norm = (h) => h.replace(/\/seance\/[\w-]+/, '/seance/<id>');
const esc = (s) => String(s ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ');
const FILE_OF = { home: 'public/views-home.js', progress: 'public/views-progress.js', library: 'public/views-library.js', profile: 'public/views-profile.js', settings: 'public/views-settings.js' };
const actDef = Object.fromEntries(actions.map((a) => [a.cle, a.defs[0] || '']));
const rows = []; let n = 0;
const add = (type, chemin, nom, fait, source, autres, qui, extra = {}) => { const id = 'S-' + String(++n).padStart(4, '0'); rows.push({ id, type, chemin, nom, fait, source, autres, qui, capture: 'non (V5)', ...extra }); return id; };
const realU = Object.entries(U).filter(([, v]) => !v.alias), realA = Object.entries(A).filter(([, v]) => !v.alias);
const sig = (v) => (v.titres || []).join('¦') + '#' + (v.boutons || []).length;
// ── 1. Écrans
const pageId = {}, sigFirst = {};
for (const [k, vA] of realA) {
  const vU = U[k] && !U[k].alias ? U[k] : null, [, tab, sub = ''] = k.split('/');
  const seenOnlyAdmin = !vU || sig(vU) !== sig(vA);
  const titre = (vA.titres || [])[0] || '(sans titre)';
  const same = sigFirst[sig(vA)];
  const leads = new Set();
  for (const [kk, v] of realA) for (const b of v.boutons) if ((b.to === `${tab}/${sub}`) || (sub && b.id === sub && b.act && b.act !== 'tab') || (!sub && b.act === 'tab' && b.id === tab)) leads.add(kk + ' › ' + (b.txt || b.act));
  const id = add('Écran', k, titre, `Page « ${titre} » (${vA.boutons.length} boutons, ${vA.champs.length} champs, ${vA.details.length} rubriques dépliables, dépliées pour compter)`, FILE_OF[tab] || '?', [...leads].slice(0, 8).join(' ; ') + (leads.size > 8 ? ` ; +${leads.size - 8}` : '') || 'aucun bouton trouvé par la visite', vU ? (sig(vU) === sig(vA) ? 'tout le monde' : vU.boutons.length + 8 < vA.boutons.length ? 'administrateur (un compte normal qui ouvre cette adresse voit seulement le titre et un bouton retour)' : 'tout le monde (contenu un peu différent pour un administrateur)') : 'administrateur', { observation: same ? `même titre et même nombre de boutons que ${same}` : '', titres: vA.titres, aide: vA.aide });
  if (!same) sigFirst[sig(vA)] = id; pageId[k] = id;
}

// ── 1 bis. Pages ouvertes par un bouton et absentes de la première visite
const extra = {}; // clé de page -> contenu
for (const r of OUV) if (r.resultat === 'page') { const key = norm(r.hash), known = A[key] && !A[key].alias; const t0 = (r.titres || [])[0] || '';
  if (known && (A[key].titres || [])[0] === t0) continue;
  const k2 = known ? `${key} (état « ${t0} »)` : key; if (extra[k2]) continue;
  extra[k2] = { titres: r.titres || [], boutons: (r.boutons || []).map((b) => ({ ...b, zone: 'page' })), champs: r.champs || [], details: [], depuis: r.depuis, act: r.act };
  add('Écran', k2, t0 || '(sans titre)', `Page « ${t0} » ouverte par le bouton « ${r.txt} » depuis ${r.depuis} (${(r.boutons || []).length} boutons, ${(r.champs || []).length} champs)`, FILE_OF[key.split('/')[1]] || '?', `bouton « ${r.txt} » (${r.act}) sur ${r.depuis}`, 'tout le monde (H : visite faite en administrateur)', { titres: r.titres, nouvelle: true });
}
// ── 1 ter. Fenêtres ouvertes par un bouton
const grp = new Map();
for (const r of OUV) if (r.resultat === 'fenêtre') { const k = r.depuis + '|' + r.act; const e = grp.get(k) || { rs: [], ids: new Set() }; e.rs.push(r); e.ids.add(r.id || r.txt); grp.set(k, e); }
const winBtn = new Map();
for (const e of grp.values()) {
  const r0 = e.rs[0], collapse = e.ids.size > 8, items = collapse ? [r0] : e.rs;
  for (const r of items) {
    const t0 = (r.titres || [])[0] || r.txt;
    add('Fenêtre ouverte par un bouton', r.depuis, collapse ? `${t0} (et ${e.ids.size - 1} autres du même genre)` : t0, `fenêtre ouverte par « ${r.txt} » (action ${r.act}${collapse ? `, ${e.ids.size} éléments de liste` : ''}) : ${(r.boutons || []).length} boutons, ${(r.champs || []).length} champs`, actDef['ACT.' + r.act] || '(gestionnaire non trouvé)', '', 'tout le monde (H)');
    if (!(collapse && false)) for (const b of r.boutons || []) { const kk = b.act + '|' + b.txt.slice(0, 50); if (b.act === 'closeSheet' || winBtn.has(kk) || r.act === 'catOpen' || r.act === 'srcOpen') continue; winBtn.set(kk, { b, depuis: r.depuis + ' › ' + r.act }); }
  }
}
// ── 1 quater. Lecteur de séance (écran plein, hors des pages à adresse)
const LEC = fs.existsSync(`${dir}/lecteur.json`) ? J('lecteur.json') : [];
const lecBtn = new Map();
LEC.forEach((st, i) => { add('Écran', `(lecteur de séance, état ${i + 1})`, (st.titres || [])[0] || '(sans titre)', `écran du lecteur de séance, plein écran, pas d'adresse #/ : ${st.boutons.length} boutons`, 'public/player.js', 'bouton « Commencer » de la séance express (xpGo) ou d’une séance (startPlayer)', 'tout le monde'); for (const b of st.boutons) { const k = b.act + '|' + b.txt; if (!lecBtn.has(k)) lecBtn.set(k, b); } });
// ── 2 et 3. Menus / boutons
const btn = new Map();
for (const [mode, P] of [['u', U], ['a', A]]) for (const [k, v] of Object.entries(P)) { if (v.alias) continue; for (const b of v.boutons) { const key = [b.act, b.id, b.to, b.href, b.txt, b.zone === 'barre' || b.zone === 'entete' ? b.zone : 'page'].join('¦'); const e = btn.get(key) || { b, zone: key.split('¦')[5], u: new Set(), a: new Set() }; e[mode].add(k); btn.set(key, e); } }
for (const [k, v] of Object.entries(extra)) for (const b of v.boutons) { const key = [b.act, b.id, '', '', b.txt, 'page'].join('¦'); const e = btn.get(key) || { b: { ...b, to: '', href: '' }, zone: 'page', u: new Set(), a: new Set() }; e.a.add(k); btn.set(key, e); }
const allPages = realA.length;
const byZone = (z) => [...btn.values()].filter((e) => e.zone === z);
for (const z of ['barre', 'entete', 'page']) for (const e of byZone(z).sort((x, y) => (x.b.txt || '').localeCompare(y.b.txt || '', 'fr'))) {
  const { b } = e, where = [...new Set([...e.u, ...e.a])], who = e.u.size ? 'tout le monde' : 'administrateur';
  const ou = where.length >= allPages * 0.8 ? 'presque toutes les pages' : where.length > 6 ? `${where.slice(0, 6).join(', ')} +${where.length - 6}` : where.join(', ');
  const key = b.act ? 'ACT.' + b.act : '';
  const type = z === 'barre' ? 'Menu (barre du bas)' : z === 'entete' ? 'Menu (en-tête)' : b.href ? 'Lien' : b.act ? 'Bouton' : 'Bouton sans action nommée';
  add(type, where[0] || '', b.txt || '(sans texte)', b.act ? `action « ${b.act} »${b.id ? ` (cible « ${b.id} »)` : ''}${b.to ? ` vers ${b.to}` : ''}${b.href ? ` lien ${b.href}` : ''}` : 'aucune action nommée (résumé ou lien)', actDef[key] || '(gestionnaire non trouvé par le script)', ou + (where.length > 1 ? ` (${where.length} pages)` : ''), who, { act: b.act, cible: b.id, ou: where });
}
for (const b of lecBtn.values()) add('Bouton (lecteur de séance)', '(lecteur de séance)', b.txt || '(sans texte)', `action « ${b.act} »${b.id ? ` (cible « ${b.id} »)` : ''}`, 'public/player.js (gestionnaire non trouvé par le script : géré dans le lecteur)', '', 'tout le monde', { act: b.act });
for (const { b, depuis } of winBtn.values()) add('Bouton (dans une fenêtre)', depuis, b.txt || '(sans texte)', b.act ? `action « ${b.act} »${b.id ? ` (cible « ${b.id} »)` : ''}` : 'aucune action nommée', actDef['ACT.' + b.act] || '', depuis, 'tout le monde (H)');
// ── 4. Champs / réglages
const ch = new Map();
for (const [mode, P] of [['u', U], ['a', A]]) for (const [k, v] of Object.entries(P)) { if (v.alias) continue; for (const c of v.champs) { const key = [k, c.type, c.name, c.lab].join('¦'); const e = ch.get(key) || { k, c, u: false, a: false }; e[mode] = true; ch.set(key, e); } }
for (const [k, v] of Object.entries(extra)) for (const c of v.champs) { const key = [k, c.type, c.name, c.lab].join('¦'); if (!ch.has(key)) ch.set(key, { k, c, u: false, a: true }); }
for (const e of [...ch.values()].sort((x, y) => x.k.localeCompare(y.k))) add('Champ ou réglage', e.k, e.c.lab || e.c.name || '(sans nom)', `champ ${e.c.type}${e.c.name ? ` « ${e.c.name} »` : ''}`, FILE_OF[e.k.split('/')[1]] || '?', '', e.u ? 'tout le monde' : 'administrateur');
// ── 5. Routes API
const seenR = new Set();
for (const r of routes) { const k = [r.zone, r.path, r.method].join('¦'); if (seenR.has(k)) continue; seenR.add(k); add('Route API', `${r.method} ${r.path}`, r.path, `route ${r.kind} (${r.zone})`, `${r.file}:${r.line}`, '', /\/api\/admin\//.test(r.path) ? 'administrateur' : /\/api\/(version|health|changes|move|maintenance|global|sources|auth\/(register|login)|handoff|push\/(key|message)|public)/.test(r.path) ? 'sans connexion' : 'compte connecté'); }
// ── 6. Gestionnaires d'actions jamais vus à l'écran pendant la visite
const seenActs = new Set([...btn.values()].map((e) => e.b.act).concat(OUV.map((r) => r.act), LEC.flatMap((st) => st.boutons.map((b) => b.act)), [...winBtn.values()].map((x) => x.b.act)));
const unseen = actions.filter((a) => a.cle.startsWith('ACT.') && !seenActs.has(a.cle.slice(4)));
for (const a of unseen) add('Action non vue à l\'écran', '(nécessite des données ou un état particulier)', a.cle, a.uses.length ? `utilisée dans les modèles : ${a.uses.slice(0, 2).map((u) => (!u.label || /[`{}]|=>|\)\s*$/.test(u.label) ? '(texte construit par le code)' : u.label)).join(' / ')}` : 'aucun modèle trouvé par le script (appelée autrement ?)', a.defs[0] || '(non définie)', a.uses.slice(0, 3).map((u) => u.at).join(', '), 'à voir');
// ── 7. Textes importants (titres de page et aides)
const seenT = new Set();
for (const [k, v] of realA) for (const t of [...(v.titres || []).slice(0, 3).map((x) => ['Titre', x]), ...(v.aide || []).map((x) => ['Texte d\'aide', x])]) { const key = t[0] + t[1]; if (seenT.has(key)) continue; seenT.add(key); add('Texte important', k, t[1], t[0], FILE_OF[k.split('/')[1]] || '?', '', 'selon la page'); }
// ── 8. Autres points d'entrée
for (const [nom, fait, src] of [['/sw.js', 'service worker (hors ligne, liste SHELL)', 'public/sw.js'], ['/manifest.json', 'installation PWA', 'public/manifest.json'], ['/ical/<clé>.ics', 'calendrier abonnable', 'worker.js:1219'], ['/app-icons-custom/…', 'icônes d’appli personnalisées', 'worker.js:80'], ['/ (index.html)', 'page de démarrage', 'public/index.html'], ['tâche planifiée / rappels push', 'envoi des rappels', 'server/push.js']]) add('Autre point d\'entrée', nom, nom, fait, src, '', 'selon le cas');
// ── Fichiers
const tree = execSync(`git ls-tree -r -l ${SHA}`, { encoding: 'utf8' }).trim().split('\n').map((l) => { const [meta, path] = l.split('\t'); return { path, size: Number(meta.trim().split(/\s+/)[3]) }; });
const full = new Set(['docs/passation/DECISIONS.md', 'docs/passation/REGISTRE_EXIGENCES.md', 'docs/passation/ETAT.md', 'docs/passation/CHECKLIST_RECETTES_VERS_SPORT.md']);
const part = { 'public/app.js': 'lignes 1-140', 'REPRISE.md': 'lignes 1-68 et fin du journal', 'worker.js': 'extraits de routage (lignes 410-920, 1695-1830, 2058-2245 par extraction)', 'public/state.js': 'extraits (go, parseHash)', 'public/pathlinks.js': 'lignes 1-60', 'tests/server.mjs': 'lignes 1-50', 'tests/experience-e2e.mjs': 'lignes 1-40', 'package.json': 'début', 'public/views-settings.js': 'extraits (liste SUBS, lignes 95-97)', 'public/views-progress.js': 'extraits (SUBS)', 'public/views-profile.js': 'extraits (SUBS)', 'public/views-library.js': 'extraits (lignes 72-78)', 'public/views-coach.js': 'lignes 1-30', 'public/views-home.js': 'extraits (lignes 54-56)' };
const scripted = (p) => (/^public\/[^/]+\.js$/.test(p)) || p === 'worker.js' || p === 'server/strava.js';
const files = tree.map((f, i) => { const etat = full.has(f.path) ? 'lu en entier' : part[f.path] ? 'lu en partie' : scripted(f.path) ? 'analysé par script (motifs extraits, fichier non relu)' : 'non lu'; return { id: 'F-' + String(i + 1).padStart(3, '0'), ...f, etat, detail: part[f.path] || '' }; });
const cnt = (e) => files.filter((f) => f.etat.startsWith(e)).length;
const types = {}; for (const r of rows) types[r.type] = (types[r.type] || 0) + 1;
const ui = files.filter((f) => /^public\//.test(f.path)), uiRead = (e) => ui.filter((f) => f.etat.startsWith(e)).length;
let md = `# Inventaire complet du site Sport (étape V1)\n\n`;
md += `**${rows.length} éléments listés (S-0001 à S-${String(rows.length).padStart(4, '0')}) ; ${cnt('lu en entier')} fichiers sur ${files.length} lus en entier, ${cnt('lu en partie')} lus en partie, ${cnt('analysé')} analysés par script seulement, ${cnt('non lu')} non lus.**\n\n`;
md += `Fichiers de l'interface (dossier \`public/\`) : ${ui.length} ; lus en entier : ${uiRead('lu en entier')} ; lus en partie : ${uiRead('lu en partie')} ; analysés par script : ${uiRead('analysé')} ; non lus : ${uiRead('non lu')}.\n\n`;
md += `## Épinglage\n- Dépôt : \`martinznt/Sport\`\n- Branche : \`main\`\n- SHA complet : \`${SHA}\`\n- Date de l'inventaire : 2026-12-16\n\n`;
md += `## Comment lire ce fichier (limites à connaître)\n- **Ce qui est fait (V)** : l'application locale (vrai \`worker.js\`, base de test en mémoire) a été ouverte à 360 × 800 avec un compte normal puis un compte administrateur ; ${realA.length} pages ont été visitées (${Object.keys(A).length - realA.length} adresse(s) qui renvoie(nt) vers une autre) ; toutes les rubriques repliées ont été dépliées avant de compter ; les boutons visibles ont été notés. Les routes de l'API et les gestionnaires d'actions ont été extraits du code par script.\n`;
md += `- **Ce qui n'est PAS fait** : aucun fichier n'a été relu en entier, sauf les ${cnt('lu en entier')} documents indiqués ; les fichiers « analysés par script » n'ont fourni que des motifs (actions, routes) ; le compte de test était **vide** (aucune séance, aucun objectif, aucun historique) : les écrans qui ne s'affichent qu'avec des données (historique rempli, fiches de séances prêtes, assistant, écrans qui dépendent d'un état particulier…) sont listés comme « action non vue à l'écran » mais **pas** ouverts ; le lecteur de séance n'a été lancé qu'une fois (séance express « Bloc », 30 min) et seulement ${LEC.length} états ont été notés (échauffement et début) : la suite (repos, fin, questionnaire de fin) n'a pas été vue ; les boutons qui suppriment, enregistrent, envoient ou installent n'ont volontairement **pas** été touchés ; aucune capture n'est faite (V5).\n`;
md += `- La colonne « Ce qu'il fait » reprend le texte affiché et le nom de l'action, **sans** l'avoir lue ni testée (H : à vérifier en V4/V5). « Source » du bouton = ligne de définition du gestionnaire trouvée par le script ; « Source » d'un écran = fichier probable (H).\n- Les éléments sont numérotés S-xxxx dans l'ordre : écrans, menus, boutons et liens, champs, routes de l'API, actions non vues, textes, autres points d'entrée. Les fichiers ont leurs propres numéros F-xxx (liste en fin de document), car ce ne sont pas des éléments que l'utilisateur voit.\n- Outils utilisés (relançables) : \`docs/verification/outils/\`.\n\n`;
md += `## Nombre d'éléments par type\n\n| Type | Nombre |\n|---|---|\n${Object.entries(types).map(([t, c]) => `| ${t} | ${c} |`).join('\n')}\n| **Total** | **${rows.length}** |\n\n`;
const table = (title, list) => { if (!list.length) return ''; return `## ${title}\n\n| ID | Chemin actuel | Nom affiché | Ce qu'il fait | Source | Autres endroits qui y mènent / où il apparaît | Qui le voit | Capture |\n|---|---|---|---|---|---|---|---|\n${list.map((r) => `| ${r.id} | ${esc(r.chemin)} | ${esc(r.nom)}${r.observation ? ` *(${esc(r.observation)})*` : ''} | ${esc(r.fait)} | ${esc(r.source)} | ${esc(r.autres)} | ${esc(r.qui)} | ${r.capture} |`).join('\n')}\n\n`; };
const PL = { 'Écran': 'Écrans', 'Menu (barre du bas)': 'Menu : barre du bas', 'Menu (en-tête)': 'Menu : en-tête', 'Bouton': 'Boutons', 'Bouton sans action nommée': 'Boutons sans action nommée (résumés de rubriques et autres)', 'Lien': 'Liens', 'Champ ou réglage': 'Champs et réglages', 'Route API': 'Routes de l’API', "Action non vue à l'écran": 'Actions non vues à l’écran (état ou données requis)', 'Texte important': 'Textes importants', 'Fenêtre ouverte par un bouton': 'Fenêtres ouvertes par un bouton', 'Bouton (dans une fenêtre)': 'Boutons dans les fenêtres', 'Bouton (lecteur de séance)': 'Boutons du lecteur de séance', "Autre point d'entrée": 'Autres points d’entrée' };
for (const t of Object.keys(types)) md += table(PL[t] || t, rows.filter((r) => r.type === t));
md += `## Fichiers (état de lecture)\n\n| ID | Fichier | Taille (octets) | État de lecture | Détail |\n|---|---|---|---|---|\n${files.map((f) => `| ${f.id} | ${esc(f.path)} | ${f.size} | ${f.etat} | ${esc(f.detail)} |`).join('\n')}\n`;
fs.writeFileSync(outMd, md); fs.writeFileSync(outJson, JSON.stringify({ sha: SHA, elements: rows, fichiers: files }));
console.log(rows.length, 'éléments', types, 'fichiers', files.length, { entier: cnt('lu en entier'), partie: cnt('lu en partie'), script: cnt('analysé'), nonlu: cnt('non lu') });
