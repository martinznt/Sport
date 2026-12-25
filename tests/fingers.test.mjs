// S10 — doigt par doigt : états, rappels, durée, lien avec le suivi des douleurs.
import assert from 'node:assert/strict';
import { nextFinger, reminders, activeFingers, stateOf, painLevel, fingerLabel, sideOf, DAY } from '../public/fingers.js';
let n = 0; const t = (name, fn) => { fn(); n++; console.log('  ✓', name); };
const NOW = Date.UTC(2026, 11, 25), mk = (hand, finger, state, daysAgo = 0) => ({ hand, finger, state, since: NOW - daysAgo * DAY, date: NOW - daysAgo * DAY });
t('un état inconnu est refusé', () => assert.equal(nextFinger(null, 'd', 'index', 'nimporte'), null));
t('garder le même état garde la date de début', () => assert.equal(nextFinger(mk('d', 'index', 'gene', 6), 'd', 'index', 'gene', NOW).since, NOW - 6 * DAY));
t('changer d’état repart de aujourd’hui', () => assert.equal(nextFinger(mk('d', 'index', 'gene', 6), 'd', 'index', 'douleur', NOW).since, NOW));
t('« Plus rien » n’est pas à surveiller', () => assert.equal(activeFingers([mk('d', 'index', 'ok')]).length, 0));
t('le rappel dit quel doigt, quelle main, depuis quand', () => {
  const r = reminders([mk('d', 'annulaire', 'douleur', 3)], NOW)[0]; assert.match(r.text, /annulaire.*droit.*douleur.*3 jours/i); assert.equal(r.consult, false);
});
t('au-delà de 2 semaines : conseil de consulter', () => { const r = reminders([mk('g', 'pouce', 'gene', 15)], NOW)[0]; assert.equal(r.consult, true); assert.match(r.advice, /médecin|kiné/); });
t('la peau abîmée a son conseil et reste « non prouvé »', () => assert.match(reminders([mk('g', 'index', 'peau', 1)], NOW)[0].advice, /non prouvé/));
t('niveau de douleur pour le suivi existant', () => { assert.equal(painLevel('gene'), 3); assert.equal(painLevel('douleur'), 5); assert.equal(painLevel('peau'), 0); });
t('stateOf retrouve le bon doigt de la bonne main', () => { const l = [mk('d', 'index', 'gene'), mk('g', 'index', 'peau')]; assert.equal(stateOf(l, 'g', 'index').state, 'peau'); assert.ok(!stateOf(l, 'g', 'pouce')); });
t('côté : gauche, droite ou les deux', () => { assert.equal(sideOf([mk('d', 'index', 'gene')]), 'droite'); assert.equal(sideOf([mk('d', 'index', 'gene'), mk('g', 'index', 'gene')]), 'deux'); assert.ok(fingerLabel('d', 'index').length > 5); });
console.log(`\n${n} contrôles doigt par doigt OK`);
