// 25/12/2026 : le 24/12, l'installation du navigateur de test a été coupée après 5 min chez GitHub. « apt-get » tournait encore
// et gardait son verrou : les deux essais suivants ont échoué en quelques secondes, et les tests d'écran n'ont pas démarré.
// Même jour au soir : attendre le verrou ne suffisait pas (apt-get figé sur un téléchargement pendant plus de 10 min).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, writeFileSync, mkdtempSync, chmodSync, existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = new URL('../.github/workflows/', import.meta.url), script = fileURLToPath(new URL('../scripts/ci-navigateur.sh', import.meta.url));
test('chaque installation du navigateur passe par le script qui attend et libère le verrou de apt', () => {
  let vus = 0;
  for (const f of readdirSync(dir).filter((x) => x.endsWith('.yml'))) {
    const s = readFileSync(new URL(f, dir), 'utf8');
    assert.ok(!s.includes('playwright install'), `${f} : installation directe, sans le script`);
    vus += s.split('scripts/ci-navigateur.sh').length - 1;
  }
  assert.ok(vus >= 4, `${vus} installations trouvées`);
  assert.match(readFileSync(script, 'utf8'), /DPkg::Lock::Timeout "\d+"/, 'attente du verrou');
});
test('un premier essai figé : l’apt-get resté seul est arrêté, et le deuxième essai réussit', () => {
  // Fausses commandes : « npx » échoue tant que le verrou existe ; seul « pkill apt-get » l'enlève.
  const d = mkdtempSync(join(tmpdir(), 'ci-nav-')), verrou = join(d, 'verrou'), faux = (n, t) => { writeFileSync(join(d, n), `#!/bin/bash\n${t}\n`); chmodSync(join(d, n), 0o755); };
  writeFileSync(verrou, '');
  faux('npx', `[ -e "${verrou}" ] && exit 100 || exit 0`);
  faux('sudo', `case "$1" in tee) cat > /dev/null;; pkill) case "$*" in *apt-get*) rm -f "${verrou}";; esac;; esac`);
  faux('sleep', 'exit 0');
  const r = spawnSync('bash', [script, 'webkit', '5'], { env: { ...process.env, PATH: `${d}:${process.env.PATH}` }, encoding: 'utf8' });
  assert.equal(r.status, 0, r.stdout + r.stderr);
  assert.match(r.stdout, /essai 1\/3/); assert.doesNotMatch(r.stdout, /essai 2\/3/);
  assert.ok(!existsSync(verrou));
});
