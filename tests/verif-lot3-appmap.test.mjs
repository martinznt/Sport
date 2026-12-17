// tests/verif-lot3-appmap.test.mjs — relecture de nuit R3-01 (P1) : le plan du site donné à l'assistant (APP_MAP) doit
// décrire le rangement réel (lot 3, 8.46.0) : chaque endroit « Onglet › Page » nommé existe dans cet onglet, et aucune
// page déplacée n'est encore annoncée à son ancien endroit. Source du rangement : l'index de la recherche (finder.js,
// une entrée par page avec son adresse) et les déplacements (catchup.js, MOVED).
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { APP_MAP } from '../server/assistant.js';
import { FEATURE_INDEX, SETTINGS_INDEX } from '../public/finder.js';
import { MOVED } from '../public/catchup.js';

let n = 0; const ok = (name, fn) => { fn(); n++; console.log('  ✓', name); };
const TAB = { Accueil: 'home', Séances: 'library', Progrès: 'progress', Profil: 'profile', Paramètres: 'settings' };
const NAME = Object.fromEntries(Object.entries(TAB).map(([k, v]) => [v, k]));
const clean = (s) => s.replace(/[«»]/g, '').replace(/[\p{Extended_Pictographic}\uFE0F＋]/gu, '').replace(/\s+/g, ' ').trim().toLowerCase();
// Page (titre) → onglet où elle est maintenant, d'après l'index de la recherche.
const where = new Map();
for (const f of [...FEATURE_INDEX, ...SETTINGS_INDEX]) if (f.to) where.set(clean(f.title), f.to.split('/')[0]);
const moved = [...where.entries()].filter(([, tab]) => tab).filter(([t]) => [...FEATURE_INDEX, ...SETTINGS_INDEX].some((f) => clean(f.title) === t && Object.values(MOVED).some(([tb, sb]) => f.to === `${tb}/${sb}`)));
const SRC = readdirSync(new URL('../public/', import.meta.url)).filter((f) => f.endsWith('.js')).map((f) => readFileSync(new URL('../public/' + f, import.meta.url), 'utf8')).join('\n');
// Raccourcis réels d'un onglet (blocs « Organiser » de layout.js, ex. la tuile « Carnet d’escalade » de l'Accueil).
const LAYOUT = readFileSync(new URL('../public/layout.js', import.meta.url), 'utf8');
const shortcuts = (tab) => { const m = LAYOUT.match(new RegExp('\\n  ' + tab + ': \\{([\\s\\S]*?)\\n  \\}')); return m ? [...m[1].matchAll(/F\('([^']+)'/g)].map((x) => clean(x[1])) : []; };
const paths = [...APP_MAP.matchAll(/(Accueil|Séances|Progrès|Profil|Paramètres)\s*›\s*(« [^»]+ »|[^,;:()«».›]+)/g)].map((m) => ({ tab: TAB[m[1]], name: m[1], page: m[2].trim() }));

ok('chaque « Onglet › Page » du plan nomme une page qui existe dans l’app', () => {
  assert.ok(paths.length >= 10, 'le plan nomme des endroits');
  const missing = paths.filter((p) => !where.has(clean(p.page)) && !SRC.includes(p.page.replace(/[«»]/g, '').trim()));
  assert.deepEqual(missing.map((p) => `${p.name} › ${p.page}`), []);
});
ok('chaque « Onglet › Page » connu de l’app est dans le bon onglet', () => {
  const wrong = paths.filter((p) => where.has(clean(p.page)) && where.get(clean(p.page)) !== p.tab && !shortcuts(p.tab).includes(clean(p.page))).map((p) => `${p.name} › ${p.page} (en réalité : ${NAME[where.get(clean(p.page))]})`);
  assert.deepEqual(wrong, []);
});
ok('les pages déplacées au lot 3 ne sont plus annoncées à leur ancien endroit', () => {
  assert.ok(moved.length >= 5, 'pages déplacées connues : ' + moved.map(([t]) => t));
  const bad = [];
  for (const line of APP_MAP.split('\n')) {
    const head = line.match(/^- (Accueil|Séances|Progrès|Profil|Paramètres)\b[^:]*:/);
    for (const [title, tab] of moved) {
      const re = new RegExp(title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      if (head && TAB[head[1]] !== tab && re.test(clean(line.slice(head[0].length)))) bad.push(`ligne « ${head[1]} » cite ${title}`);
      for (const old of Object.keys(TAB)) if (TAB[old] !== tab && new RegExp(title + '[^.]*dans (le |les )?' + old, 'i').test(clean(line))) bad.push(`« ${title} … dans ${old} »`);
    }
  }
  assert.deepEqual(bad, []);
});
ok('recherche (R3-02) : l’endroit affiché sous un résultat est l’onglet où la page se trouve', () => {
  const bad = [...FEATURE_INDEX, ...SETTINGS_INDEX].filter((f) => f.to && TAB[f.sub] && TAB[f.sub] !== f.to.split('/')[0]).map((f) => `${f.title} : ${f.sub} → ${f.to}`);
  assert.deepEqual(bad, []);
});
console.log(`\n${n} contrôles du plan du site donné à l’assistant OK`);
