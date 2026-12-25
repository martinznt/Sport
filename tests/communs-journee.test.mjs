/* 25 déc. 2026 : « Ma journée », le repas de la séance, « Mon année », l'accueil du moment, le cadre photo : les règles, sans écran. Même fichier dans Recettes. */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as J from '../public/journee.js';
import * as R from '../public/repas.js';
import { choisirMoments, lignes } from '../public/affiche.js';
import { aPlat, carre } from '../public/photo-cadre.js';
import * as M from '../public/mien.js';

const ics = (...l) => ['BEGIN:VCALENDAR', ...l.flat(), 'END:VCALENDAR'].join('\r\n'), ev = (...l) => ['BEGIN:VEVENT', ...l, 'END:VEVENT'];
const h = (d) => `${J.cleJour(d)} ${J.heure(d)}`;

test('lire un agenda : heure, journée entière, ligne coupée, rappel ignoré, texte illisible', () => {
  const l = J.lireIcs(ics(ev('UID:a', 'DTSTART:20261225T180000', 'DTEND:20261225T193000', 'SUMMARY:Bloc\\, dé', ' vers', 'BEGIN:VALARM', 'SUMMARY:non', 'END:VALARM'), ev('UID:b', 'DTSTART;VALUE=DATE:20261225', 'SUMMARY:Repos'), ev('UID:c', 'DTSTART:20261226T100000', 'SUMMARY:Demain')), '2026-12-25', '2026-12-25');
  assert.deepEqual(l.map((x) => [x.titre, x.entier]), [['Repos', true], ['Bloc, dévers', false]]); assert.equal(h(l[1].fin), '2026-12-25 19 h 30');
  for (const t of ['', null, '<html>', 'BEGIN:VEVENT\nDTSTART:rien\nSUMMARY:x\nEND:VEVENT']) assert.deepEqual(J.lireIcs(t, '2026-12-25', '2026-12-25'), []);
});
test('chaque semaine : jours, une semaine sur deux, dates enlevées, fin', () => {
  const t = ics(ev('UID:a', 'DTSTART:20261201T180000', 'DURATION:PT1H30M', 'RRULE:FREQ=WEEKLY;INTERVAL=2;BYDAY=TU,FR;UNTIL=20261231T235900', 'EXDATE:20261215T180000', 'SUMMARY:Voie'));
  assert.deepEqual(J.lireIcs(t, '2026-12-01', '2027-01-31').map((x) => h(x.debut)), ['2026-12-01 18 h 00', '2026-12-04 18 h 00', '2026-12-18 18 h 00', '2026-12-29 18 h 00']); assert.equal(J.lireIcs(t, '2026-12-18', '2026-12-18').length, 1);
});
test('fuseau écrit dans l’agenda : le bon instant, été comme hiver', () => {
  const un = (j) => J.lireIcs(ics(ev('UID:a', `DTSTART;TZID=Europe/Paris:${j}T180000`, 'SUMMARY:x')), '2026-01-01', '2026-12-31')[0].debut.toISOString(); assert.equal(un('20261225'), '2026-12-25T17:00:00.000Z'); assert.equal(un('20260701'), '2026-07-01T16:00:00.000Z');
});
test('écrire puis relire : mêmes titres et heures ; le rappel seulement s’il est demandé ; lignes de 75 octets au plus', () => {
  const d = new Date(2026, 11, 25, 18), liste = [{ id: '1', titre: 'Pâte; à tarte, étape 1 \\ fin '.repeat(4).trim(), debut: d, fin: new Date(+d + 36e5) }, { id: '2', titre: 'Marché', debut: J.jourDe('2026-12-25'), fin: J.jourDe('2026-12-25'), entier: true }];
  const t = J.ecrireIcs(liste, { rappel: 30 }); assert.ok(t.split('\r\n').every((x) => new TextEncoder().encode(x).length <= 75)); assert.equal(t.split('TRIGGER:-PT30M').length, 2); assert.ok(!J.ecrireIcs(liste).includes('VALARM'));
  const r = J.lireIcs(t, '2026-12-25', '2026-12-25'); assert.equal(r[0].titre, 'Marché'); assert.equal(r[1].titre, liste[0].titre.slice(0, 140)); assert.equal(+r[1].debut, +d);
});
test('chevauchements : entre les deux sites seulement, jamais une attente ; une heure libre après', () => {
  const e = (site, a, b, o = {}) => ({ site, titre: site, debut: new Date(2026, 11, 25, ...a), fin: new Date(2026, 11, 25, ...b), ...o }), s = e('Sport', [18, 0], [19, 30]), c = e('Recettes', [19, 0], [19, 45]);
  assert.equal(J.chevauchements([s, c])[0].minutes, 30); for (const o of [{ attente: true }, { entier: true }, { fait: true }]) assert.equal(J.chevauchements([s, { ...c, ...o }]).length, 0); assert.equal(J.chevauchements([s, e('Sport', [18, 0], [19, 0])]).length, 0);
  assert.equal(J.heure(J.creneauLibre([s, e('Recettes', [20, 0], [20, 30])], 45, s.fin)), '20 h 30'); assert.equal(J.creneauLibre([], 120, new Date(2026, 11, 25, 22)), null);
});
test('trois compositions : trois parts, rien de lourd avant, rapide = 15 min au plus, mes recettes d’abord', () => {
  const mien = { id: 'r1', rid: 'r1', t: 'Mon riz', r: 'plat', m: 12, s: ['complet'], q: ['avant', 'apres'] }, lourd = { ...mien, id: 'r2', rid: 'r2', t: 'Tartiflette', l: 1 };
  for (const moment of ['avant', 'apres']) for (const rapide of [false, true]) for (const c of R.compositions({ plats: [mien, lourd], moment, rapide })) { assert.equal(c.parts.length, 3); for (const p of c.parts) { assert.ok(p.choix, `${moment} ${c.cle} ${p.r}`); for (const x of [p.choix, ...p.autres]) { if (moment === 'avant') assert.ok(!x.l); if (rapide) assert.ok(x.m <= 15); } } }
  assert.equal(R.compositions({ plats: [mien] })[0].parts[1].choix.t, 'Mon riz');
});
test('les adresses d’un site à l’autre se relisent ; quelle séance avant un repas', () => {
  const d = new Date(2026, 11, 25, 18, 30), now = new Date(2026, 11, 25, 12), u = new URL(R.versRecettes({ activite: 'escalade', minutes: 90, intensite: 'forte', debut: d }).replace('#/sport', 'x'));
  assert.deepEqual(Object.fromEntries(u.searchParams), { activite: 'escalade', duree: '90', intensite: 'forte', debut: '2026-12-25T18:30' }); assert.equal(+R.heureRepas(R.versSport(d).split('/repas/')[1], now), +d);
  for (const x of ['', null, '2026-13-99', '2020-01-01T10:00', '<b>']) assert.equal(R.heureRepas(x, now), null);
  assert.equal(R.seanceAvant(d, { now }).minutes, 90); assert.equal(R.seanceAvant(new Date(+now + 40 * 6e4), { now }).minutes, 0); assert.equal(R.seanceAvant(new Date(2026, 11, 25, 22), { now }).intensite, 'douce');
  assert.deepEqual(R.deuxPlats({ debut: d, now }).map((x) => x.m), ['avant', 'apres']); assert.deepEqual(R.deuxPlats({ debut: d, now: new Date(+d + 1) }).map((x) => x.m), ['apres']); assert.match(R.deuxPlats({ debut: d, now: new Date(+d - 36e5) })[0].quand, /légère/);
});
test('l’affiche : 12 moments au plus, un par mois d’abord, dans l’ordre ; titres coupés entre les mots', () => {
  const l = Array.from({ length: 40 }, (_, i) => ({ id: i, titre: `T${i}`, at: new Date(2026, i % 12, 1 + (i % 20)), poids: i % 7 })), p = choisirMoments(l, 2026); assert.equal(p.length, 12); assert.equal(new Set(p.map((x) => x.at.getMonth())).size, 12); assert.ok(p.every((x, i) => !i || p[i - 1].at <= x.at)); assert.deepEqual(choisirMoments(l, 2020), []);
  assert.deepEqual(lignes('Tarte au citron meringuée', 16), ['Tarte au citron', 'meringuée']); assert.equal(lignes('un deux trois quatre cinq six', 8).length, 2); assert.ok(lignes('Anticonstitutionnellement', 10)[0].endsWith('…'));
});
test('le cadre : à plat ou pas, le carré du milieu', () => {
  assert.equal(aPlat(2, -3).ok, true); assert.match(aPlat(30, 2).dit, /Baisse/); assert.match(aPlat(1, 20).dit, /gauche/); assert.equal(aPlat(null, 1), null); assert.deepEqual(carre(640, 480), { x: 80, y: 0, c: 480 });
});
test('le moment proposé : ce qui est en cours d’abord, puis ce qui est prévu bientôt', () => {
  assert.equal(M.momentPropose({ heure: 10, prevu: null, encours: true }).m, 'fais'); assert.equal(M.momentPropose({ heure: 10, prevu: 10, encours: false }).m, 'fais'); for (let i = 0; i < 24; i++) { const x = M.momentPropose({ heure: i, prevu: null, encours: false }); assert.ok(!x || M.MOMENTS.some(([k]) => k === x.m)); }
});
