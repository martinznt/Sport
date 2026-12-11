// S11 : unités d'affichage (kg/lb, km/miles, allure/vitesse). Les données restent en kg et km.
import test from 'node:test';
import assert from 'node:assert/strict';
import { fmtLoad, loadIn, loadOut, loadStepKg, fmtLoadText, fmtDist, fmtPaceMinKm, fmtDistText } from '../public/units.js';
import { vmaPaces, racePredictions, fmtPace } from '../public/sports.js';
import { makeEnv } from './server.mjs';
import { Client } from './helpers.mjs';
const IMP = { units: 'imperial' }, MET = {}, SPEED = { pace: 'speed' };

test('charges : kg par défaut, lb sur demande, aller-retour sans perte', () => {
  assert.equal(fmtLoad(80, MET), '80 kg'); assert.equal(fmtLoad(80, IMP), '176,4 lb');
  assert.deepEqual(loadOut(20, IMP), { v: 44.1, u: 'lb' });
  assert.equal(Math.round(loadIn(176.4, IMP)), 80); assert.equal(loadIn(80, MET), 80);
  assert.equal(loadStepKg(MET), 0.5); assert.ok(Math.abs(loadStepKg(IMP) * 2.20462262 - 1) < 1e-9, 'un toucher = 1 lb');
  assert.equal(fmtLoadText('+10kg', IMP), '+22 lb'); assert.equal(fmtLoadText('poids du corps', IMP), 'poids du corps'); assert.equal(fmtLoadText('80 kg', MET), '80 kg');
});

test('distances et allures : km/mi, min/km, min/mi, km/h, mph', () => {
  assert.equal(fmtDist(10, MET), '10 km'); assert.equal(fmtDist(10, IMP), '6,2 mi');
  assert.equal(fmtPaceMinKm(5.5, MET), '5:30 min/km'); assert.equal(fmtPaceMinKm(5.5, IMP), '8:51 min/mi');
  assert.equal(fmtPaceMinKm(5.5, SPEED), '10,9 km/h'); assert.equal(fmtPaceMinKm(5.5, { ...IMP, ...SPEED }), '6,8 mph');
  assert.equal(fmtDistText('Course 5 km', IMP), 'Course 3,1 mi'); assert.equal(fmtDistText('6 x 400 m', IMP), '6 x 400 m');
});

test('allures de la VMA et prévisions : suivent le réglage, inchangées sans réglage', () => {
  assert.equal(fmtPace(5.5), "5'30 /km", 'ancien format conservé');
  assert.match(vmaPaces(14)[0][2], /\/km/); assert.match(vmaPaces(14, SPEED)[0][2], /km\/h/); assert.match(vmaPaces(14, IMP)[0][2], /min\/mi/);
  assert.match(racePredictions(55 * 60, 10, SPEED)[0].pace, /km\/h/);
});

test('le serveur garde le réglage d’unités (et refuse les valeurs inconnues)', async () => {
  const env = makeEnv(), c = new Client(env); await c.register('UnitsUser');
  assert.equal((await c.post('/api/settings', { settings: { units: 'imperial', pace: 'speed' } })).status, 200);
  let s = (await c.get('/api/settings')).data.settings; assert.equal(s.units, 'imperial'); assert.equal(s.pace, 'speed');
  await c.post('/api/settings', { settings: { units: 'parsecs', pace: '??' } });
  s = (await c.get('/api/settings')).data.settings; assert.equal(s.units, 'metric'); assert.equal(s.pace, 'pace');
});
