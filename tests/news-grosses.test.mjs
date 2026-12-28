// Rangement n° 2, étape 4 (§3.7) : de grosses mises à jour, seulement de vrais changements pour l'utilisateur.
import assert from 'node:assert/strict';
const stored = new Map();
globalThis.localStorage = { getItem: (k) => stored.get(k) ?? null, setItem: (k, v) => stored.set(k, v), removeItem: (k) => stored.delete(k) };
Object.defineProperty(globalThis, 'navigator', { value: { onLine: true }, configurable: true });
const el = () => new Proxy(function () {}, { get: (t, k) => (k === 'classList' ? { add() {}, remove() {}, contains: () => false, toggle() {} } : k === 'style' || k === 'dataset' ? {} : el()), apply: () => el() });
globalThis.document = { querySelector: () => el(), querySelectorAll: () => [], documentElement: { dataset: {} }, body: el(), addEventListener() {}, hidden: false };
globalThis.window = globalThis; globalThis.location = { origin: 'https://example.test', hash: '', pathname: '/', host: 'seances-sport.pages.dev' };
const { NEWS, GROSSES, missedGroups, groupSteps, pendingNews, latestNews, ANCIENNES } = await import('../public/news.js');
const { APP_VERSION } = await import('../public/state.js');
const { vnum, catchUpSteps } = await import('../public/catchup.js');
let n = 0; const ok = (name, fn) => { fn(); n++; console.log('  ✓', name); };
console.log('Grosses mises à jour (étape 4)');
ok('chaque nouveauté est classée : « tous » (vrai changement utile) ou « admin » (petite correction)', () => {
  const bad = NEWS.filter((x) => !['tous', 'admin'].includes(x.pour)).map((x) => x.v);
  assert.deepEqual(bad, [], 'nouveautés sans classement : ' + bad.join(', '));
  assert.ok(NEWS.some((x) => x.pour === 'tous'));
});
ok('les versions sont en ordre croissant, sans doublon : « la plus récente » est bien la dernière', () => {
  for (let i = 1; i < NEWS.length; i++) assert.ok(vnum(NEWS[i].v) > vnum(NEWS[i - 1].v), `${NEWS[i - 1].v} avant ${NEWS[i].v}`);
  assert.equal(NEWS.at(-1).v, APP_VERSION, 'la dernière nouveauté est celle de la version actuelle');
  assert.ok(latestNews().length > 0);
});
ok('chaque grosse mise à jour : au plus 7 points, un titre, une explication, dans l’ordre, et contient de vraies nouveautés', () => {
  let prev = '0';
  for (const g of GROSSES) {
    assert.ok(g.title && g.why && g.date, g.id); assert.ok(g.points.length >= 1 && g.points.length <= 7, `${g.id} : ${g.points.length} points`);
    assert.ok(vnum(g.upTo) > vnum(prev), `${g.id} dans l’ordre`);
    prev = g.upTo;
  }
  assert.ok(vnum(prev) <= vnum(APP_VERSION));
});
ok('28/12 : les anciennes mises à jour n’ont plus de visite ; elles restent, regroupées, pour l’administrateur', () => {
  assert.equal(ANCIENNES.length, GROSSES.length - 1); assert.ok(ANCIENNES.length >= 6);
  for (const g of ANCIENNES) assert.deepEqual(groupSteps(g), [], `${g.id} : plus d’étape de visite`);
  assert.ok(NEWS.every((x) => vnum(x.v) > vnum(ANCIENNES.at(-1).upTo)), 'plus de vieille fiche');
  assert.ok(groupSteps(GROSSES.at(-1)).length >= 3, 'la dernière garde sa visite');
});
ok('les petites corrections n’apparaissent jamais dans la visite, ni dans le rattrapage', () => {
  const avec = [...NEWS, { v: APP_VERSION, pour: 'admin', date: '2026-12-28', title: 'Petite', why: 'x', steps: [['home', 'dash', '.x', 'Petite correction', 'p']] }];
  const small = avec.filter((x) => x.pour === 'admin').flatMap((x) => x.steps.map((s) => s[3]));
  const steps = catchUpSteps(avec, '0', APP_VERSION).map((s) => s[3]);
  assert.ok(small.length > 0); for (const t of small) assert.ok(!steps.includes(t), 'petite correction dans la visite : ' + t);
});
ok('depuis une ancienne visite : seulement la dernière grosse mise à jour (28/12), jamais les anciennes', () => {
  const m = missedGroups('8.20.0', APP_VERSION);
  assert.equal(m[0].id, GROSSES.at(-1).id); assert.ok(m.every((g) => !ANCIENNES.includes(g)));
  assert.equal(missedGroups(APP_VERSION, APP_VERSION).length, 0, 'rien de raté : rien');
  assert.ok(missedGroups('0', APP_VERSION).length >= 1);
});
ok('une version publiée après la dernière grosse n’est pas cachée : groupe « Nouveautés récentes »', () => {
  const last = GROSSES.at(-1).upTo, next = '99.0.0';
  // 8.61.0 : des versions utiles publiées après la dernière grosse (ex. 8.61.0) sont aussi dans « Nouveautés récentes ».
  const before = NEWS.filter((n) => n.pour !== 'admin' && vnum(n.v) > vnum(last));
  NEWS.push({ v: next, pour: 'tous', date: '2027-01-01', title: 'Future nouveauté', why: 'x', steps: [['', '', '', 'T', 't']] });
  NEWS.push({ v: '99.0.1', pour: 'admin', date: '2027-01-02', title: 'Petite correction', why: 'x', steps: [['', '', '', 'P', 'p']] });
  try {
    // « maintenant » = 99.0.1 : on appelle avec la version en paramètre
    const m = missedGroups(last, '99.0.1'); assert.equal(m.length, 1); assert.equal(m[0].id, 'recent');
    assert.deepEqual(m[0].points, [...before.map((n) => n.title), 'Future nouveauté'].slice(-7), 'la petite correction n’y est pas');
    assert.ok(!m[0].points.includes('Petite correction'));
    assert.equal(groupSteps(m[0]).length, before.reduce((t, n) => t + n.steps.length, 0) + 1);
  } finally { NEWS.length -= 2; }
});
ok('la visite d’une grosse mise à jour contient les étapes de ses versions utiles, sans résumé', () => {
  const s = groupSteps(GROSSES.at(-1)); assert.ok(s.length >= 1); assert.ok(!s.some((x) => /à rattraper/.test(x[3])));
});
ok('une nouvelle visite sur l’appareil à jour : aucune étape en attente', () => {
  stored.set('sea:news-toured', JSON.stringify(APP_VERSION)); assert.equal(pendingNews().length, 0);
});
console.log(`${n} tests des grosses mises à jour OK`);
