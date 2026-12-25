// S09 — ce qui est encore fatigué : depuis quand chaque zone a travaillé (calcul pur) et le dessin.
import assert from 'node:assert/strict';
import { zoneRecency, loadedZones } from '../public/fatigue.js';
import { fatigueMapSvg } from '../public/anatomy.js';
import { LIBRARY } from '../public/library.js';
let n = 0; const t = (name, fn) => { fn(); n++; console.log('  ✓', name); };
const NOW = Date.UTC(2026, 11, 25, 12), H = 3600000;
const finger = LIBRARY.find((x) => x.risk === 'finger' && x.role === 'main'), leg = LIBRARY.find((x) => x.kind === 'legs' && x.role === 'main');
const hist = (libId, name, hoursAgo, done = true) => ({ startedAt: NOW - hoursAgo * H, data: { exercises: [{ libId, name, sets: [{ done }, { done }] }] } });
t('doigts travaillés il y a 10 h : encore chargés', () => { const z = zoneRecency([hist(finger.id, finger.name, 10)], NOW).find((x) => x.zone === 'fingers'); assert.equal(z.state, 'charge'); assert.equal(z.text, 'aujourd’hui'); });
t('jambes il y a 5 jours : reposées', () => assert.equal(zoneRecency([hist(leg.id, leg.name, 120)], NOW).find((x) => x.zone === 'knees').state, 'repose'));
t('3 jours : en train de récupérer', () => assert.equal(zoneRecency([hist(leg.id, leg.name, 72)], NOW).find((x) => x.zone === 'knees').state, 'repos'));
t('séries non faites : la zone ne compte pas', () => assert.equal(zoneRecency([hist(finger.id, finger.name, 5, false)], NOW).find((x) => x.zone === 'fingers').hours, null));
t('zones à éviter = seulement les chargées', () => assert.deepEqual(loadedZones(zoneRecency([hist(finger.id, finger.name, 5), hist(leg.id, leg.name, 100)], NOW)), ['fingers']));
t('le dessin garde le texte de chaque zone (jamais la couleur seule)', () => { const svg = fatigueMapSvg(zoneRecency([hist(finger.id, finger.name, 5)], NOW), { fingers: 'Doigts' }); assert.match(svg, /<title>Doigts : aujourd’hui<\/title>/); assert.match(svg, /fz3/); });
console.log(`\n${n} contrôles fatigue OK`);
