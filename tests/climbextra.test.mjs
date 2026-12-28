// S01 / S02 / S03 / S04 — calculs purs de l'escalade (lecture, blocs qui disparaissent, méthode, endurance des doigts).
import assert from 'node:assert/strict';
import * as X from '../public/climbextra.js';
let n = 0; const t = (name, fn) => { fn(); n++; console.log('  ✓', name); };
const D = 86400000, NOW = Date.UTC(2026, 11, 25);
t('S02 durée de vie habituelle : moyenne de mes blocs finis (≥ 2), sinon rien', () => {
  assert.equal(X.typicalLifespan([{ openedAt: NOW - 30 * D, doneAt: NOW - 10 * D }]), 0);
  assert.equal(X.typicalLifespan([{ openedAt: NOW - 40 * D, doneAt: NOW - 20 * D }, { openedAt: NOW - 30 * D, archivedAt: NOW - 20 * D }]), 15);
});
t('S02 jours restants = durée habituelle − âge ; sans date : inconnu', () => {
  assert.equal(X.daysLeft({ openedAt: NOW - 25 * D }, NOW, 30), 5); assert.equal(X.daysLeft({}, NOW, 30), null); assert.equal(X.daysLeft({ openedAt: NOW }, NOW, 0, 0), null);
  assert.equal(X.daysLeft({ openedAt: NOW - 5 * D, closesAt: NOW + 3 * D }, NOW, 30), 3);
});
t('S02 liste urgente : le plus pressé en haut, les sans-date à la fin', () => {
  const l = X.urgentProjects([{ id: 'a', status: 'active', openedAt: NOW - 5 * D }, { id: 'b', status: 'active' }, { id: 'c', status: 'active', openedAt: NOW - 25 * D }, { id: 'd', status: 'done', openedAt: NOW - 29 * D }], NOW, 30);
  assert.deepEqual(l.map((x) => x.p.id), ['c', 'a', 'b']);
});
t('S02 texte', () => { assert.match(X.leftText(0), /démonté/); assert.equal(X.leftText(5), 'encore ~5 jours'); assert.match(X.leftText(null), /ouverture/); });
t('S01 « tu avais vu juste »', () => {
  const s = X.readScore([{ planHard: 'haut', realHard: 'haut', planRest: 'milieu', realRest: 'bas' }, { planHard: 'bas', realHard: 'milieu' }, { planHard: 'haut' }]);
  assert.equal(s.n, 2); assert.equal(s.right, 1); assert.match(s.text, /1 fois sur 2/); assert.match(s.text, /repos : 0 sur 1/);
});
t('S01 réponses inconnues refusées ; chrono libre (180 s par défaut)', () => { assert.equal(X.cleanThird('haut'), 'haut'); assert.equal(X.cleanThird('zzz'), ''); assert.equal(X.READ_SECONDS, 180); });
t('S03 découpe un texte dicté en cartes', () => {
  const m = X.parseMoves('Départ assis, main droite réglette, talon gauche sur l’arête puis jeté vers le bac');
  assert.deepEqual(m.map((x) => x.kind), ['depart', 'main', 'pied', 'saut']); assert.equal(m[0].text, 'Départ assis');
});
t('S03 texte vide : aucune carte ; ordre modifiable', () => { assert.deepEqual(X.parseMoves(' , . '), []); assert.deepEqual(X.moveMove([1, 2, 3], 0, 1), [2, 1, 3]); assert.deepEqual(X.moveMove([1, 2], 0, -1), [1, 2]); });
t('S04 force de fin = moyenne des 3 derniers serrages ; rapport fin / début', () => {
  const v = [40, 38, 36, 30, 26, 22, 20, 19, 19];
  assert.equal(X.endForce(v), 19.3); assert.equal(X.enduranceRatio(v), 51); assert.equal(X.enduranceRatio([40, 30]), 0);
});
t('S04 nouveau test conseillé après 8 semaines', () => { assert.equal(X.retestDue([], NOW), 'jamais'); assert.equal(X.retestDue([{ date: NOW - 30 * D }], NOW), 'non'); assert.equal(X.retestDue([{ date: NOW - 60 * D }], NOW), 'oui'); });
t('S04 conseil : deux unités et « pratique de terrain »', () => { const a = X.enduranceAdvice([{ date: NOW, endKg: 20 }]); assert.match(a, /20 kg \(44,1 lb\)|20 kg \(44.1 lb\)/); assert.match(a, /non prouvé/); assert.equal(X.enduranceAdvice([]), ''); });
t('S01 pastille sur la photo → tiers (haut de la photo = haut de la voie)', () => { assert.equal(X.thirdOfY(0.1), 'haut'); assert.equal(X.thirdOfY(0.5), 'milieu'); assert.equal(X.thirdOfY(0.9), 'bas'); });
t('S02 groupe : seuls nom, secteur et jour de fermeture sont partagés, triés du plus urgent', () => {
  const NOW = Date.UTC(2026, 11, 25, 12), D = 86400000;
  const ps = [{ id: 'a', name: 'Dévers jaune', status: 'active', sector: 'Dévers', openedAt: NOW - 20 * D, closesAt: NOW + 5 * D, photo: 'x', moves: [{ k: 1 }] }, { id: 'b', name: 'Mur bleu', status: 'active', sector: 'Dalle', openedAt: NOW - 10 * D, closesAt: NOW + 12 * D }, { id: 'c', name: 'Sans date', status: 'active' }];
  const r = X.closingsOf(ps, NOW, 0);
  assert.deepEqual(r.map((x) => x.n), ['Dévers jaune', 'Mur bleu']);
  assert.deepEqual(Object.keys(r[0]).sort(), ['d', 'n', 's']);
  assert.match(r[0].d, /^\d{4}-\d{2}-\d{2}$/); assert.equal(X.daysUntil(r[0].d, NOW), 5);
  assert.equal(X.daysUntil('2020-01-01', NOW), 0);
});
t('S02 plan des secteurs : un secteur écrit de deux façons compte une fois, le plus pressé d’abord ; fini ou sans secteur : absent', () => {
  const ps = [{ id: 'a', status: 'active', sector: 'Dalle', openedAt: NOW - D, closesAt: NOW + 20 * D }, { id: 'b', status: 'active', sector: 'Dévers', openedAt: NOW - D, closesAt: NOW + 3 * D }, { id: 'c', status: 'active', sector: 'dévers ' }, { id: 'd', status: 'done', sector: 'Toit' }, { id: 'e', status: 'active' }];
  assert.deepEqual(X.sectorPlan(ps, NOW).map((s) => [s.name, s.n, s.left]), [['Dévers', 2, 3], ['Dalle', 1, 20]]);
});
t('S03 toucher un numéro : la prise la plus proche, sinon rien (la photo haute compte)', () => {
  const h = [{ x: 0.5, y: 0.5 }, { x: 0.53, y: 0.5 }]; assert.equal(X.holdAt(h, 0.525, 0.5), 1); assert.equal(X.holdAt(h, 0.2, 0.2), -1); assert.equal(X.holdAt(h, 0.5, 0.54, 1), 0); assert.equal(X.holdAt(h, 0.5, 0.54, 2), -1); assert.equal(X.holdAt([], 0, 0), -1);
});
t('S04 courbe : du premier au dernier serrage, même échelle pour deux tests', () => {
  assert.deepEqual(X.testCurve([40, 20], 0).map((p) => [p.x, p.y]), [[0, 1], [1, 0.5]]); assert.equal(X.testCurve([20, 10], 40)[0].y, 0.5); assert.deepEqual(X.testCurve([30]), []);
});
console.log(`\n${n} contrôles escalade OK`);
