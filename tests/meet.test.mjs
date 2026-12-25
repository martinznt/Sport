// S12 — « Quand se retrouver ? » : calculs purs (libre / pris, jamais le détail).
import assert from 'node:assert/strict';
import { availFromSlots, commonSlots, cleanAvail, topPlace, myPlace, nextDayOf, cellName } from '../public/meet.js';
let n = 0; const t = (name, fn) => { fn(); n++; console.log('  ✓', name); };
t('mes créneaux deviennent 21 cases libre / pris', () => {
  const a = availFromSlots([{ d: 1, from: '18:00', to: '20:00' }, { d: 5, from: '09:30', to: '11:00' }]);
  assert.equal(a.length, 21); assert.equal(a[1 * 3 + 2], '1'); assert.equal(a[5 * 3 + 0], '1'); assert.equal(a.split('').filter((x) => x === '1').length, 2);
});
t('moins de 45 minutes dans la période : pas libre', () => assert.equal(availFromSlots([{ d: 0, from: '11:30', to: '12:10' }]), '0'.repeat(21)));
t('rien de partagé : aucun détail (lieu, heure exacte) dans la chaîne', () => assert.match(availFromSlots([{ d: 2, from: '18:07', to: '19:59', envId: 'e1' }]), /^[01]{21}$/));
t('créneaux communs : triés par nombre de présents', () => {
  const A = availFromSlots([{ d: 1, from: '18:00', to: '21:00' }, { d: 5, from: '09:00', to: '12:00' }]), B = availFromSlots([{ d: 1, from: '18:00', to: '21:00' }]), C = availFromSlots([{ d: 1, from: '17:30', to: '20:30' }, { d: 5, from: '09:00', to: '12:00' }]);
  const r = commonSlots(A, [{ username: 'bob', avail: B }, { username: 'cléo', avail: C }]);
  assert.equal(r.total, 3); assert.equal(r.slots[0].name, 'mardi soir'); assert.equal(r.slots[0].text, '3 sur 3'); assert.equal(r.slots[1].name, 'samedi matin'); assert.equal(r.slots[1].text, '2 sur 3');
});
t('personne n’a partagé : aucun créneau, on ne devine pas', () => assert.deepEqual(commonSlots(availFromSlots([{ d: 0, from: '18:00', to: '20:00' }]), [{ username: 'x', avail: '' }]).slots, []));
t('chaîne invalide ignorée', () => { assert.equal(cleanAvail('abc'), ''); assert.equal(cleanAvail('1'.repeat(21)).length, 21); });
t('salle la plus fréquentée : seulement si au moins 2 la citent', () => { assert.equal(topPlace(['Bloc Club', 'bloc club', 'Autre']), 'Bloc Club'); assert.equal(topPlace(['A', 'B']), ''); });
t('ma salle = celle de mes créneaux les plus fréquents', () => assert.equal(myPlace([{ envId: 'e1' }, { envId: 'e2' }, { envId: 'e2' }], [{ id: 'e1', name: 'Maison' }, { id: 'e2', name: 'Bloc Club' }]), 'Bloc Club'));
t('prochain mardi à partir du jeudi 2026-12-24', () => assert.equal(nextDayOf(1, '2026-12-24'), '2026-12-29'));
t('nom d’une case', () => assert.equal(cellName(5 * 3 + 0), 'samedi matin'));
console.log(`\n${n} contrôles « quand se retrouver » OK`);
