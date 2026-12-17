// V7 lot 3 (17/12/2026) — mise en page commune : le serveur gardait seulement les blocs sans tiret (« r-catalog » perdu)
// et ne connaissait pas le nom d'un bloc (C-09). Échoue sur la branche du lot 2.
import test from 'node:test';
import assert from 'node:assert/strict';
import { cleanGlobal } from '../server/global.js';

test('C-09 : un bloc « r-catalog » renommé reste dans la mise en page commune, nom en texte simple (60 signes)', () => {
  const d = cleanGlobal('layout', { pages: { library: [{ id: 'r-catalog', as: 'big', name: '<b>Séances</b> toutes prêtes' }, { id: 'r-search', as: 'off' }] }, off: { library: ['r-search'] } });
  assert.deepEqual(d.pages.library.map((e) => e.id), ['r-catalog', 'r-search']);
  assert.equal(d.pages.library[0].name, 'bSéances/b toutes prêtes');
  assert.deepEqual(d.off.library, ['r-search']);
  assert.equal(cleanGlobal('layout', { pages: { library: [{ id: 'x', as: 'big', name: 'n'.repeat(90) }] } }).pages.library[0].name.length, 60);
});
