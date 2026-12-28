// tests/pas-autre.test.mjs — 28/12 (Martin) : pas de rubrique ni de bouton « Autre… / Plus / Outils » qui cache son contenu.
// Chaque élément est dans son sujet, avec un nom clair. Les champs « ＋ Autre… » (on écrit sa réponse) restent permis.
import assert from 'node:assert/strict';
import fs from 'node:fs';
let n = 0; const ok = (t, f) => { f(); n++; console.log('  ✓', t); };
const code = fs.readdirSync(new URL('../public/', import.meta.url)).filter((f) => f.endsWith('.js') && !/^(news|i18n|help|library-howto)\.js$/.test(f)).map((f) => [f, fs.readFileSync(new URL('../public/' + f, import.meta.url), 'utf8')]);
const interdits = [
  ['⋯ Plus</button>', 'bouton « ⋯ Plus » de la séance'], ['Autres sports, lieux et horaires', 'rubrique fourre-tout de l’étape escalade'],
  ['Autres familles (', 'bouton « Autres familles »'], ["'Autres lieux'", 'groupe « Autres lieux »'], ["'Tout le reste'", 'action « Tout le reste »'],
  ["'🧰 Outils'", 'rubrique « Outils » des pages d’administration'], ["|| 'Autres'", 'groupe « Autres » des capacités'], ['<span class="kicker">Autre</span>', 'titre « Autre » du matériel'],
];
for (const [mot, nom] of interdits) ok(`plus de ${nom}`, () => { const trouve = code.filter(([, s]) => s.includes(mot)).map(([f]) => f); assert.deepEqual(trouve, [], `${nom} encore dans ${trouve}`); });
ok('une seule liste de matériel : « Mes machines » n’a plus son propre éditeur, il ouvre la fiche du lieu', () => { const g = fs.readFileSync(new URL('../public/views-gym.js', import.meta.url), 'utf8'); assert.doesNotMatch(g, /ACT\.gymEq|ACT\.gymPreset/); assert.match(g, /ACT\.envEdit/); });
ok('trois choses différentes ne s’appellent plus toutes « Mon matériel »', () => { const n = code.filter(([, s]) => /<h3[^>]*>🧵 Mon matériel|title: 'Mon matériel'|✍️ Mon matériel/.test(s)).map(([f]) => f); assert.deepEqual(n, []); });
console.log(`\n${n} contrôles « pas de fourre-tout » OK`);
