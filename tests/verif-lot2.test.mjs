// V7 lot 2 (16-17/12/2026) — constats C-36 à C-49 de docs/verification/CONSTATS.md : séances prêtes et sources.
// Chaque test échoue sur la branche du lot 1 (avant les corrections) et passe après.
import test from 'node:test';
import assert from 'node:assert/strict';
import { CATALOG, buildSession } from '../public/catalog.js';
import { checkSession, CHECK_SOURCES } from '../public/checksession.js';
import { LIB_BY_ID } from '../public/library.js';
import { SOURCES, exerciseSources } from '../public/sources.js';

const remarks = (e, id) => checkSession(buildSession(e), {}).items.filter((x) => x.id === id && x.level !== 'ok');
const byId = (id) => CATALOG.find((e) => e.id === id);

test('C-36 : une séance qui commence par une mise en route (nage facile, footing, vélo) la compte comme échauffement', () => {
  const ids = ['swim-base', 'swim-technique', 'swim-mix', 'swim-pyramide', 'swim-longue', 'swim-seuil', 'run-long', 'run-pyramide', 'run-cotes', 'run-vitesse', 'gym-cardio'];
  const bad = ids.filter((id) => remarks(byId(id), 'warmup').length);
  assert.deepEqual(bad, []);
});

test('C-37 (Q1) : toute séance prête écrite à la main de 40 min et plus a un retour au calme', () => {
  const bad = CATALOG.filter((e) => !e.gen && Number(e.minutes) >= 40 && remarks(e, 'cool').length).map((e) => `${e.id} (${e.minutes} min)`);
  assert.deepEqual(bad, []);
});

test('C-38 : aucune séance prête ne reçoit « Ordre à revoir » du contrôle du site', () => {
  assert.deepEqual(CATALOG.filter((e) => remarks(e, 'order').length).map((e) => e.id), []);
});

test('C-40 : des intervalles courts (Tabata, côtes) ne sont pas comptés comme « beaucoup de séries »', () => {
  assert.deepEqual(CATALOG.filter((e) => remarks(e, 'sets').length).map((e) => e.id), []);
  // La règle reste active pour la musculation : 8 séries de 5 tractions sont toujours signalées.
  const s = { exercises: [{ libId: 'pullup', name: 'Tractions', sets: 8, repsMin: 5, repsMax: 5, rest: 180 }] };
  assert.ok(checkSession(s).items.some((x) => x.id === 'sets' && x.level === 'info'), 'règle des séries toujours active');
});

test('C-41 : aucune séance prête ne reçoit « Même muscle très sollicité », et aucune séance ne disparaît', () => {
  assert.deepEqual(CATALOG.filter((e) => remarks(e, 'muscle').length).map((e) => e.id), []);
  assert.equal(CATALOG.length, 513);
  assert.ok(byId('gen-climbing_route-force_doigts-2-40'), 'la séance corrigée existe toujours');
  assert.ok(byId('gen-climbing_route-endurance_doigts-2-60'), 'la séance réordonnée existe toujours');
});

test('C-42 : aucun exercice d’une séance prête n’est plus difficile que le niveau annoncé', () => {
  const bad = [];
  for (const e of CATALOG) for (const x of e.ex) { const lib = LIB_BY_ID.get(x.libId); if (lib && (lib.minLevel || 0) > e.level) bad.push(`${e.id} : ${x.libId}`); }
  assert.deepEqual(bad, []);
});

test('C-44 : la règle « sortie plus longue » cite l’étude (Frandsen 2025, PubMed) et dit qu’elle est adaptée aux minutes', () => {
  const s = CHECK_SOURCES.spike;
  assert.equal(s.url, 'https://pubmed.ncbi.nlm.nih.gov/40623829/');
  assert.match(s.label, /Frandsen/);
  assert.doesNotMatch(s.url, /galaxus/);
  assert.match(`${s.label} ${s.proof}`, /minutes/);
});

test('C-45 : la position ACSM 2026 (qui remplace celle de 2009) est citée pour les séries', () => {
  assert.ok(SOURCES.acsm2026, 'source acsm2026');
  assert.equal(SOURCES.acsm2026.url, 'https://pubmed.ncbi.nlm.nih.gov/41843416/');
  assert.equal(SOURCES.acsm2026.year, 2026);
  assert.match(CHECK_SOURCES.volume.url, /41843416/);
  assert.match(CHECK_SOURCES.rest.label, /2026/);
  const lines = exerciseSources({ name: 'Tractions', acts: ['strength'], mode: 'reps', role: 'main' });
  assert.ok(lines.some((l) => l.ids.includes('acsm2026')), 'fiche d’exercice : ACSM 2026 cité');
  assert.match(SOURCES.acsm2009.key, /2026/, 'ACSM 2009 dit qu’elle est remplacée');
});

test('C-46 à C-48 : Helgerud 2007, Tabata 1996, Donnelly 2009 renvoient à PubMed', () => {
  assert.equal(SOURCES.helgerud2007.url, 'https://pubmed.ncbi.nlm.nih.gov/17414804/');
  assert.equal(SOURCES.tabata1996.url, 'https://pubmed.ncbi.nlm.nih.gov/8897392/');
  assert.equal(SOURCES.donnelly2009.url, 'https://pubmed.ncbi.nlm.nih.gov/19127177/');
});

test('C-49 : López 2012 renvoie à l’éditeur (DOI), et plus aucune source en http non sécurisé', () => {
  assert.equal(SOURCES.lopez2012.url, 'https://doi.org/10.1080/19346182.2012.716061');
  const http = Object.entries(SOURCES).filter(([, s]) => /^http:\/\//.test(s.url || '')).map(([k]) => k);
  assert.deepEqual(http, []);
});
