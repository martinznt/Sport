// Étape V5 : écrit AFFICHAGE_PAR_ELEMENT.md, une ligne par élément de l'inventaire avec son résultat d'affichage,
// à partir des relevés de donnees/ (affichage-*.json, contraste-clair.json, unites.json, fenetres.json, lecteur-v5.json).
// Usage : node docs/verification/outils/generer-affichage-par-element.mjs
import fs from 'node:fs';
const D = (f) => JSON.parse(fs.readFileSync(new URL(`./donnees/${f}`, import.meta.url), 'utf8'));
const inv = JSON.parse(fs.readFileSync(new URL('./inventaire.json', import.meta.url), 'utf8')).elements;
const aff = [...D('affichage-user.json').map((x) => ({ ...x, c: 'user' })), ...D('affichage-admin.json').map((x) => ({ ...x, c: 'admin' }))];
const contr = D('contraste-clair.json'), unites = D('unites.json'), fen = D('fenetres.json').res, lect = D('lecteur-v5.json').res;
const capt = new Set(fs.readdirSync(new URL('../captures/', import.meta.url)));
// Constats par écran (route).
const parRoute = new Map(); const add = (r, c) => { if (!parRoute.has(r)) parRoute.set(r, new Set()); parRoute.get(r).add(c); };
const vus = new Set(aff.map((x) => x.route));
const comp = D('complement.json').res;
for (const x of comp) if (x.viol && x.quoi.startsWith('#/')) { vus.add(x.quoi); if (x.viol.some((v) => v.id === 'color-contrast') && x.theme === 'light') add(x.quoi, 'C-01'); }
for (const x of contr) { const c = /#a86f2f/.test(x.couleurs) ? 'C-01' : 'C-28'; for (const r of x.listePages) add(r, c); }
for (const x of aff) for (const v of x.viol) {
  if (v.id === 'target-size') add(x.route, x.route === '#/library/catalog' ? 'C-33' : 'C-34');
  if (v.id === 'color-contrast' && x.theme === 'light' && x.c === 'admin') add(x.route, 'C-01');
}
for (const x of unites) add(x.route, /settings\/(help|updates)|profile\/activities/.test(x.route) ? 'C-32' : 'C-04');
for (const r of ['#/profile/body', '#/progress/records', '#/profile/perfs', '#/progress/analyses', '#/profile/understand']) add(r, 'C-31');
// Constats par fenêtre (action).
const parAct = new Map(), ouvertes = new Set(); const addA = (a, c) => { if (!parAct.has(a)) parAct.set(a, new Set()); parAct.get(a).add(c); };
for (const x of fen) { if (!x.ouvert) continue; ouvertes.add(x.act); for (const v of x.viol || []) {
  if (v.id === 'target-size') addA(x.act, 'C-35');
  else if (x.theme === 'dark') addA(x.act, 'C-03');
  else addA(x.act, /2\.19|2\.5|2\.6/.test(v.msg) ? 'C-28' : 'C-01'); } }
addA('catOpen', 'C-07');
ouvertes.add('timerOpen'); addA('timerOpen', 'C-01'); // rouverte par controle-complement.mjs (donnees/complement.json)
const lecteur = new Set(lect.flatMap((x) => x.viol.length ? ['C-01'] : []));
const res = (set) => (set && set.size ? [...set].sort().join(', ') : 'OK');
const lignes = inv.map((e) => {
  let r;
  const ch = e.chemin || '';
  if (e.type === 'Route API') r = 'sans affichage (route du serveur)';
  else if (e.type === "Autre point d'entrée") r = 'sans affichage (fichier ou tâche)';
  else if (e.type === "Action non vue à l'écran") r = 'non contrôlé : n\'apparaît qu\'avec des données ou un état particulier';
  else if (ch.startsWith('(lecteur')) r = `écran contrôlé (lecteur, 2 thèmes) : ${res(lecteur)}`;
  else if (ch.includes('<')) r = 'non contrôlé : adresse avec identifiant (séance précise)';
  else if (e.type === 'Fenêtre ouverte par un bouton') { const a = (e.fait.match(/action (\w+)/) || [])[1]; r = ouvertes.has(a) ? `fenêtre contrôlée (2 thèmes) : ${res(parAct.get(a))}` : a === 'adaptOpen' ? 'non contrôlé : fenêtre qui demande une séance enregistrée (compte de test vide)' : 'non contrôlé : fenêtre non rouverte par le script'; }
  else if (ch.includes(' › adaptOpen')) r = 'non contrôlé : fenêtre qui demande une séance enregistrée (compte de test vide)';
  else if (ch.includes(' › ')) { const a = ch.split(' › ')[1]; r = ouvertes.has(a) ? `dans une fenêtre contrôlée : ${res(parAct.get(a))}` : 'non contrôlé : fenêtre non rouverte par le script'; }
  else if (ch.includes('Personnaliser')) r = `${e.type === 'Écran' ? 'écran contrôlé' : 'dans un écran contrôlé'} (éditeur « Organiser », 2 thèmes) : C-01, C-29`;
  else if (ch.startsWith('#/')) { r = vus.has(ch) ? `${e.type === 'Écran' ? 'écran contrôlé' : 'dans un écran contrôlé'} (2 thèmes, 2 comptes) : ${res(parRoute.get(ch))}` : 'écran sans contrôle axe (trouvé en ouvrant un bouton) : capture seulement'; }
  else r = 'non contrôlé';
  if (e.act === 'coachOpen') r += ', C-08, C-52';
  if (e.type === 'Menu (barre du bas)') r = r.replace(': OK', ': C-01').replace(/: (C-[^,]*)/, (m) => m.includes('C-01') ? m : m + ', C-01');
  const cap = [`${e.id}-clair.jpg`, `${e.id}-sombre.jpg`].filter((f) => capt.has(f)).map((f) => `[${f.includes('clair') ? 'clair' : 'sombre'}](captures/${f})`).join(' ');
  return `| ${e.id} | ${e.type} | ${ch.replace(/\|/g, '/')} | ${String(e.nom || '').replace(/\|/g, '/').slice(0, 60)} | ${r} | ${cap || '—'} |`;
});
const cpt = {}; for (const l of lignes) { const k = l.split(' | ')[4].replace(/ :.*/, '').replace(/\(.*\)/, '').trim(); cpt[k] = (cpt[k] || 0) + 1; }
const head = `# Affichage, élément par élément (étape V5)

Une ligne par élément de \`INVENTAIRE.md\` (**${lignes.length} lignes** = ${inv.length} éléments). Fichier produit par
\`outils/generer-affichage-par-element.mjs\` à partir des relevés de \`outils/donnees/\`. Explications et méthode :
\`AFFICHAGE_ACCESSIBILITE.md\`. Numéros C-xx : \`CONSTATS.md\`.

**Comment lire la colonne « Résultat »** : axe-core contrôle **tous** les éléments d'un écran ou d'une fenêtre à la fois.
Un bouton « dans un écran contrôlé : C-01 » veut dire que **l'écran** a au moins un élément touché par C-01, pas
forcément ce bouton. « OK » veut dire : aucun défaut trouvé par les contrôles automatiques dans les deux thèmes ;
ce n'est pas une relecture humaine de chaque bouton.

Totaux : ${Object.entries(cpt).map(([k, v]) => `${k} : ${v}`).join(' ; ')}.

| ID | Type | Où | Nom | Résultat | Captures |
|---|---|---|---|---|---|
`;
fs.writeFileSync(new URL('../AFFICHAGE_PAR_ELEMENT.md', import.meta.url), head + lignes.join('\n') + '\n');
console.log(lignes.length, cpt);
