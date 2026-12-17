// tests/verif-lot4-movelocal.test.mjs — test instable account-device-e2e (relecture de nuit R4-02, puis échec reproduit
// ici le 17/12) : un invité qui crée son compte perdait parfois son brouillon de chrono. Cause : moveLocal parcourait
// localStorage en y ajoutant des clés ; l'ordre de localStorage.key(i) n'est pas garanti (norme HTML, « Web storage » :
// l'ordre peut changer quand on ajoute une clé), donc une clé pouvait être sautée. Ici, un faux stockage range ses clés
// dans un ordre qui change à chaque ajout, comme un navigateur peut le faire.
import assert from 'node:assert/strict';

const store = new Map();
const hash = (s) => { let x = store.size * 2654435761; for (const c of s) x = Math.imul(x ^ c.charCodeAt(0), 16777619) >>> 0; return x; };
const order = () => [...store.keys()].sort((a, b) => hash(a) - hash(b));
globalThis.localStorage = {
  getItem: (k) => (store.has(k) ? store.get(k) : null), setItem: (k, v) => store.set(k, String(v)), removeItem: (k) => store.delete(k),
  key: (i) => order()[i] ?? null, get length() { return store.size; },
};
Object.defineProperty(globalThis, 'navigator', { value: { onLine: true }, configurable: true });
globalThis.document = { querySelector: () => null, activeElement: null, documentElement: { dataset: {} } };
globalThis.location = { hash: '' };
const { moveLocal, clearLocal } = await import('../public/state.js');
let n = 0; const ok = async (name, fn) => { await fn(); n++; console.log('  ✓', name); };

await ok('invité → compte : chaque réglage local passe au compte, quel que soit l’ordre des clés du navigateur', async () => {
  for (let round = 0; round < 40; round++) {
    store.clear();
    const keys = Array.from({ length: 12 + round % 7 }, (_, i) => `sea:r${i}:guest`).concat('sea:timer2:guest');
    for (const k of keys) store.set(k, JSON.stringify({ v: k }));
    for (let i = 0; i < round % 5; i++) store.set(`sea:autre${i}`, '1');
    const id = 'u' + round;
    await moveLocal('guest', id); await clearLocal('guest');
    const lost = keys.filter((k) => !store.has(k.slice(0, -'guest'.length) + id));
    assert.deepEqual(lost, [], `tour ${round}`);
    assert.deepEqual([...store.keys()].filter((k) => k.endsWith(':guest')), [], 'plus rien sous l’invité');
  }
});
console.log(`\n${n} contrôle du transfert invité → compte OK`);
