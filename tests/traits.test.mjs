// tests/traits.test.mjs — les émojis deviennent des dessins au trait, les pluriels et la ponctuation sont justes.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { cut } from '../public/traits.js';
import { DESSINS, EMOJI } from '../public/traits-data.js';
import { plurals, secText } from '../public/units.js';
let n = 0; const ok = (name, f) => { f(); n++; };

ok('le texte se découpe sans rien perdre', () => {
  for (const t of ['🎯 Objectif du jour', 'Bloc 🧗‍♂️ puis 🏋️ fin', 'rien à changer', '👩🏽‍🔬 essai', '▶ Lancer']) assert.equal(cut(t).map((p) => p.text || p.emoji).join(''), t);
  assert.deepEqual(cut('🎯 Objectif'), [{ emoji: '🎯 ', name: 'target' }, { text: 'Objectif' }]);
  assert.deepEqual(cut('🏋️ Muscu')[0], { emoji: '🏋️ ', name: 'dumbbell' }, 'avec ou sans la variante couleur');
  assert.deepEqual(cut('▶ Lancer'), [{ text: '▶ Lancer' }], 'les signes simples (▶, ✎) restent du texte');
});
ok('chaque émoji renvoie à un dessin qui existe, et le dessin ne contient que des formes', () => {
  for (const [e, name] of Object.entries(EMOJI)) assert.ok(DESSINS[name], `${e} → ${name}`);
  for (const [name, d] of Object.entries(DESSINS)) assert.match(d, /^(<(path|circle|rect|line|polyline|polygon|ellipse)\b[^<>]*\/>\s*)+$/, name);
});
ok('les émojis qui servent d’icône dans le site ont tous leur dessin (sinon un émoji en couleur traîne au milieu des traits)', () => {
  const voulus = new Set([...'▶↗🔴🟢🟡🟠▪▫✔⏯⏹✌⤵🏹🧺♂🪵🧑↘↪🕸©®™✖✎◀']), oublies = {};
  for (const f of readdirSync(new URL('../public/', import.meta.url)).filter((x) => x.endsWith('.js') && !/^(traits|news)/.test(x)))
    for (const [e] of readFileSync(new URL('../public/' + f, import.meta.url), 'utf8').matchAll(/\p{Extended_Pictographic}/gu)) if (!(e in EMOJI) && !voulus.has(e)) oublies[e] = f;
  assert.deepEqual(oublies, {}, 'à ajouter dans scripts/traits.mjs');
});
ok('un bouton qui ne montre qu’un signe a toujours un nom pour les lecteurs d’écran', () => {
  const nus = []; for (const f of readdirSync(new URL('../public/', import.meta.url)).filter((x) => x.endsWith('.js') && x !== 'sw.js'))
    for (const [b] of readFileSync(new URL('../public/' + f, import.meta.url), 'utf8').matchAll(/<button[^>]*>\s*[^A-Za-zÀ-ÿ0-9<${]{1,5}<\/button>/g)) if (!/aria-label=|title=/.test(b)) nus.push(`${f} : ${b}`);
  assert.deepEqual(nus, []);
});
ok('pluriels : jamais « séance(s) »', () => {
  assert.equal(plurals('1 séance(s) enregistrée(s)'), '1 séance enregistrée'); assert.equal(plurals('3 bloc(s)/voie(s)'), '3 blocs/voies');
  assert.equal(plurals('0 séance(s) · 12 minute(s)'), '0 séance · 12 minutes'); assert.equal(plurals('2,5 séance(s) par semaine'), '2,5 séances par semaine');
  assert.equal(plurals('Devenir plus fort(e)'), 'Devenir plus fort(e)', 'un féminin entre parenthèses n’est pas un pluriel');
});
ok('durées lisibles', () => { assert.deepEqual([45, 60, 95, 2100].map(secText), ['45 s', '1 min', '1 min 35', '35 min']); });
console.log(`${n} tests des dessins au trait et de l’écriture OK`);
