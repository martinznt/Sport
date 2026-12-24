// Fonctions communes reprises du Livre de recettes (24/12) : deux unités, réglages par appareil, corbeille, écran allumé, hors connexion.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { twoUnits } from '../public/units.js';
import { received, toSend, setLocal, isLocal, cleanDevice, DEVICE_GROUPS } from '../public/appareil.js';
import { toTrash, fromTrash, expired, daysLeft, TRASH_MAX, TRASH_ITEMS } from '../public/trash.js';
import { keepScreenOn, SCREEN_MAY_SLEEP } from '../public/wakelock.js';
import { FEATURES, offlineList, onlineList } from '../public/connectivity.js';
import { cleanItem, SCHEMAS } from '../public/items.js';
import { DEFAULT_SETTINGS } from '../public/state.js';

test('deux unités : ajoutées dans les deux sens, jamais deux fois', () => {
  const cases = { '20 kg': '20 kg (44,1 lb)', '+2,5 kg': '+2,5 kg (+5,5 lb)', '5 à 10 kg': '5 à 10 kg (11 à 22 lb)', '10 km': '10 km (6,2 mi)', '12 km/h': '12 km/h (7,5 mph)', '18 °C': '18 °C (64 °F)', '5:30 min/km': '5:30 min/km (8:51 min/mi)', '176 lb': '176 lb (79,8 kg)', '1 200 kg': '1 200 kg (2 646 lb)', 'Charge (20 kg)': 'Charge (20 kg, soit 44,1 lb)', '70 kg × 5': '70 kg (154 lb) × 5' };
  for (const [a, b] of Object.entries(cases)) { assert.equal(twoUnits(a), b); assert.equal(twoUnits(b), b, 'une seule fois'); }
  for (const same of ['400 m en 80 s', 'réglette de 20 mm', '0,5 kg/semaine', '8 min', '40 kg (88 lb)', 'ex. 6a+ à 12', '', 'V6']) assert.equal(twoUnits(same), same);
  assert.equal(twoUnits('45 + 45 lb de chaque côté'), '45 + 45 lb (40,8 kg en tout) de chaque côté', 'une somme de disques donne le total');
  assert.equal(twoUnits('20 + 10 + 2,5 kg'), '20 + 10 + 2,5 kg (71,7 lb en tout)');
  assert.equal(DEFAULT_SETTINGS.twoUnits, true);
});
test('réglage gardé sur l’appareil : le compte garde sa valeur, et la reprend quand on décoche', () => {
  let s = { volume: 60, bigMode: false, units: 'metric' }, dev = null;
  [s, dev] = setLocal(s, dev, 'sons', true); assert.ok(isLocal(dev, 'sons'));
  s.volume = 10; s.units = 'imperial'; let body; [body, dev] = toSend(s, dev);
  assert.equal(body.volume, 60); assert.equal(body.units, 'imperial', 'le reste suit le compte');
  let used; [used, dev] = received({ volume: 80, units: 'imperial', bigMode: true }, dev); assert.equal(used.volume, 10); assert.equal(used.bigMode, true);
  [used, dev] = setLocal(used, dev, 'sons', false); assert.equal(used.volume, 80); assert.ok(!isLocal(dev, 'sons'));
  assert.deepEqual(cleanDevice({ only: { pirate: true, sons: 'x' } }).only, {}); assert.equal(new Set(DEVICE_GROUPS.flatMap((g) => g.keys)).size, DEVICE_GROUPS.flatMap((g) => g.keys).length);
});
test('corbeille : copie fidèle, 30 jours, limite, collections connues', () => {
  const now = 1e12, s = { id: 'a', name: 'Dos', exercises: [{ name: 'Rowing' }] }, t = toTrash('seance', 'a', s, now);
  assert.equal(t.d.name, 'Dos'); assert.deepEqual(fromTrash(t.d).data, s); assert.ok(cleanItem({ c: 'trash', id: t.id, d: t.d, u: 1 }).d.json);
  assert.equal(daysLeft(t.d, now), 30); assert.equal(toTrash('inconnu', 'a', s), null); assert.equal(toTrash('seance', 'a', { x: 'y'.repeat(100000) }), null); assert.equal(fromTrash({ json: '{cassé' }), null);
  const list = Array.from({ length: TRASH_MAX + 2 }, (_, i) => ({ id: `n${i}`, at: now - i })); assert.deepEqual(expired([...list, { id: 'vieux', at: now - 31 * 86400000 }], now), ['vieux', `n${TRASH_MAX}`, `n${TRASH_MAX + 1}`]);
  for (const c of TRASH_ITEMS) assert.ok(SCHEMAS[c], c);
});
test('écran allumé : un message clair quand le téléphone refuse, rien sinon', async () => {
  assert.equal((await keepScreenOn({})).message, SCREEN_MAY_SLEEP); assert.equal((await keepScreenOn({ wakeLock: { request: async () => { throw new Error('non'); } } })).message, SCREEN_MAY_SLEEP);
  const lock = {}; assert.deepEqual(await keepScreenOn({ wakeLock: { request: async () => lock } }), { lock, message: '' });
});
test('« Sans Internet » : chaque ligne promise a son essai', () => {
  assert.ok(offlineList().length && onlineList().length); assert.equal(new Set(FEATURES.map((f) => f.id)).size, FEATURES.length);
  for (const f of offlineList()) assert.ok(f.test && existsSync(new URL(f.test, import.meta.url)), f.id);
});
