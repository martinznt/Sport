// 25/12/2026 : le 24/12, l'installation du navigateur de test a été coupée après 5 min chez GitHub. « apt-get » tournait encore
// et gardait son verrou : les deux essais suivants ont échoué en quelques secondes, et les tests d'écran n'ont pas démarré.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';

const dir = new URL('../.github/workflows/', import.meta.url);
test('chaque installation du navigateur attend le verrou de apt avant de réessayer', () => {
  let vus = 0;
  for (const f of readdirSync(dir).filter((x) => x.endsWith('.yml'))) {
    const parts = readFileSync(new URL(f, dir), 'utf8').split('playwright install --with-deps');
    for (const avant of parts.slice(0, -1)) {
      vus += 1;
      assert.match(avant.slice(-600), /DPkg::Lock::Timeout "\d+"/, `${f} : réglage d’attente posé juste avant l’installation`);
    }
  }
  assert.ok(vus >= 4, `${vus} installations trouvées`);
});
