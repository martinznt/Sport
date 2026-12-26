// Une fusion mal résolue laisse des marques « <<<<<<< » : une feuille de style ne le signale pas, la page est juste abîmée (vu dans Recettes le 26/12).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
test('aucune marque de fusion oubliée dans le site, le serveur, les scripts et les tests', () => {
  const root = new URL('../', import.meta.url), bad = [], look = (f) => { if (/^(<{7}|>{7}) /m.test(readFileSync(new URL(f, root), 'utf8'))) bad.push(f); };
  for (const dir of ['public', 'server', 'scripts', 'tests']) for (const f of readdirSync(new URL(dir, root), { recursive: true })) if (/\.(js|mjs|css|html|json|webmanifest)$/.test(f)) look(`${dir}/${f}`);
  for (const f of ['worker.js', 'package.json', 'wrangler.json']) look(f);
  assert.deepEqual(bad, []);
});
