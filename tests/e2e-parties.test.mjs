// tests/e2e-parties.test.mjs — 25/12 : les parties lancées par GitHub couvrent chaque parcours une seule fois, et tous ceux du dossier tests.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { liste, partie } from '../scripts/e2e-parties.mjs';
const l = liste(JSON.parse(fs.readFileSync(new URL('../package.json', import.meta.url), 'utf8'))), yml = fs.readFileSync(new URL('../.github/workflows/tests.yml', import.meta.url), 'utf8');
const n = Number(/partie: \[([\d, ]+)\]/.exec(yml)[1].split(',').length); assert.ok(yml.includes(`e2e-parties.mjs \${{ matrix.partie }}/${n}`), 'le nombre de parties est le même partout');
const tout = Array.from({ length: n }, (_, i) => partie(l, i + 1, n)).flat(); assert.deepEqual([...tout].sort(), [...l].sort());
const dossier = fs.readdirSync(new URL('.', import.meta.url)).filter((f) => /^e2e\.mjs$|-e2e\.mjs$/.test(f)).map((f) => 'tests/' + f); assert.deepEqual(dossier.filter((f) => !l.includes(f)), [], 'parcours oublié dans test:e2e');
console.log(`e2e-parties : ${l.length} parcours, ${n} parties, aucun oublié OK`);
