// Une couleur du site qui n'existe pas prend sa couleur de secours : un fond noir restait noir en mode clair (25/12, zones de fatigue, mains, « quand se retrouver »).
import assert from 'node:assert/strict'; import fs from 'node:fs';
const css = fs.readFileSync(new URL('../public/style.css', import.meta.url), 'utf8');
const dossier = new URL('../public/', import.meta.url);
const js = fs.readdirSync(dossier).filter((f) => f.endsWith('.js')).map((f) => fs.readFileSync(new URL(f, dossier), 'utf8')).join('\n'); // certaines sont posées sur l'élément (style="--c:…")
const definies = new Set([...`${css}\n${js}`.matchAll(/(--[\w-]+)['"]?\s*[:,]/g)].map((m) => m[1]));
const absentes = [...css.matchAll(/var\((--[\w-]+)\s*,\s*(?:#|rgb)/g)].map((m) => m[1]).filter((v) => !definies.has(v));
assert.deepEqual([...new Set(absentes)], [], 'couleurs utilisées mais jamais définies : le mode clair garderait la couleur de secours');
console.log('✓ couleurs : aucune couleur de secours à la place d’une couleur du site');
