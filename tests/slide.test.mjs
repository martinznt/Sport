// S08 — « Je n'ai pas pu » : décaler, raccourcir, laisser tomber ; 48 h entre deux séances de doigts ; semaine avant / après.
import assert from 'node:assert/strict';
import { agendaEvents } from '../public/agenda.js';
import { slideDay, propose, weekBeforeAfter, weekStart } from '../public/slide.js';
let n = 0; const t = (name, fn) => { fn(); n++; console.log('  ✓', name); };
// 2026-12-22 = mardi ; 2026-12-24 = jeudi
const E = (id, date, title, extra = {}) => ({ id, date, title, time: '18:00', completed: false, recurrence: null, meta: {}, ...extra });
const events = [E('a', '2026-12-22', 'Doigts', { sessionId: 'sd' }), E('b', '2026-12-24', 'Bloc', { sessionId: 'sb' }), E('c', '2026-12-26', 'Doigts 2', { sessionId: 'sd' })];
const ev = (id) => agendaEvents(events, '2026-12-21', '2026-12-28').find((x) => x.id === id);
const fingerIds = new Set(['a', 'c']), isFinger = (x) => fingerIds.has(x.id);
t('la semaine commence le lundi', () => assert.equal(weekStart('2026-12-24'), '2026-12-21'));
t('décaler une séance normale : le lendemain', () => assert.equal(slideDay(ev('b'), events, { isFinger }).day, '2026-12-25'));
t('séance de doigts : le jour libre le plus proche à 48 h au moins d’une autre séance de doigts', () => {
  assert.equal(slideDay(ev('a'), events, { isFinger }).day, '2026-12-23', 'le 23 est à 3 jours du 26 : permis');
  const more = [...events, E('d', '2026-12-24', 'Autre doigts')];
  const s = slideDay(ev('a'), more, { isFinger: (x) => ['a', 'c', 'd'].includes(x.id) }); assert.equal(s.day, '2026-12-28'); assert.equal(s.kept48, true);
});
t('sans la règle des doigts, le lendemain suffit', () => assert.equal(slideDay(ev('a'), [...events, E('d', '2026-12-24', 'Autre doigts')], { isFinger: () => false }).day, '2026-12-23'));
t('version courte : 20 min, même jour', () => { const p = propose('short', ev('b'), events); assert.equal(p.day, '2026-12-24'); assert.equal(p.patch.meta.minutes, 20); });
t('laisser tomber : marquée « pas faite », sans rattrapage', () => { const p = propose('drop', ev('b'), events); assert.equal(p.day, null); assert.equal(p.patch.meta.status, 'missed'); });
t('une séance passée se décale à partir d’aujourd’hui, pas dans le passé', () => assert.equal(slideDay(ev('a'), events, { after: '2026-12-25' }).day, '2026-12-26') );
t('avant / après : la séance change de jour', () => {
  const p = propose('shift', ev('b'), events, { isFinger }), w = weekBeforeAfter(ev('b'), events, p);
  assert.ok(w.before.some((l) => /jeu\. : Bloc/.test(l))); assert.ok(w.after.some((l) => /ven\. : Bloc/.test(l)) && !w.after.some((l) => /jeu\. : Bloc/.test(l)));
});
t('avant / après : laisser tomber retire la séance de la semaine d’après', () => { const w = weekBeforeAfter(ev('b'), events, propose('drop', ev('b'), events)); assert.ok(!w.after.some((l) => /Bloc/.test(l)) && w.before.some((l) => /Bloc/.test(l))); });
console.log(`\n${n} contrôles semaine qui glisse OK`);
