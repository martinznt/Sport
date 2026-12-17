// tests/verif-lot6-sources.test.mjs — V7 lot 6, S-1 (Martin, 17/12) : « toutes les séances et programmes fondés sur des
// sources fiables ». Contrôle écrit : docs/verification/SEANCES_SOURCES.md. Règles vérifiées ici, sur les 513 séances :
// - chaque séance cite au moins une source connue ;
// - la position ACSM de 2009 n'est plus citée comme référence : la position ACSM 2026 (Currier et coll., PMID 41843416)
//   dit elle-même qu'elle la met à jour (« It updates the American College of Sports Medicine 2009 Position Stand ») ;
// - musculation : au moins 2 séries par exercice principal (ACSM 2026 : « healthy adults are advised to complete at least
//   two sets per exercise ») ;
// - « Force : charges lourdes » suit l'ACSM 2026 (charges ≥ 80 % du maximum, 2 à 3 séries suffisent, en début de séance ;
//   la durée du repos ne change pas la force de façon constante) au lieu de présenter les longs repos comme la clé.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { CATALOG } from '../public/catalog.js';
import { SOURCES } from '../public/sources.js';
import { byId } from '../public/library.js';

let n = 0; const ok = (name, fn) => { fn(); n++; console.log('  ✓', name); };
ok('chaque séance prête cite au moins une source, toutes connues', () => {
  assert.ok(CATALOG.length > 400);
  assert.deepEqual(CATALOG.filter((s) => !(s.sources || []).length || s.sources.some((k) => !SOURCES[k])).map((s) => s.id), []);
});
ok('la source ACSM 2026 existe, avec son lien PubMed', () => assert.match(SOURCES.acsm2026?.url || '', /pubmed\.ncbi\.nlm\.nih\.gov\/41843416/));
ok('aucune séance ne cite encore la position ACSM 2009 (remplacée par celle de 2026)', () => {
  assert.deepEqual(CATALOG.filter((s) => (s.sources || []).includes('acsm2009')).map((s) => s.id), []);
});
ok('aucun écran ni générateur ne cite encore la position ACSM 2009', () => {
  const dir = new URL('../public/', import.meta.url);
  const bad = readdirSync(dir).filter((f) => f.endsWith('.js') && f !== 'sources.js').filter((f) => /['"]acsm2009['"]/.test(readFileSync(new URL(f, dir), 'utf8')));
  assert.deepEqual(bad, []);
});
ok('musculation : au moins 2 séries par exercice principal (ACSM 2026)', () => {
  const bad = [];
  for (const s of CATALOG.filter((x) => ['strength', 'conditioning', 'calisthenics'].includes(x.activity))) for (const x of s.ex || []) {
    const l = byId(x.libId); if (!l || ['warmup', 'cool'].includes(x.block) || l.mode === 'time' || /^(wu|cd)-|mobil|stretch/.test(x.libId)) continue;
    if (x.sets < 2) bad.push(`${s.id} ${x.libId}`);
  }
  assert.deepEqual(bad, []);
});
ok('« Force : charges lourdes » : la règle de l’ACSM 2026, citée', () => {
  const s = CATALOG.find((x) => x.id === 'str-force'); const txt = [s.why, ...s.tips].join(' ');
  assert.ok(s.sources.includes('acsm2026')); assert.match(txt, /80 %/); assert.match(txt, /2 à 3 séries/);
  assert.doesNotMatch(s.why, /longs repos/, 'les longs repos ne sont pas la clé de la force (ACSM 2026)');
});
console.log(`\n${n} contrôles des sources des séances OK`);
