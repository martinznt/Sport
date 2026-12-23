// Le numéro de version doit apparaître dans le bandeau de mise à jour, « Quoi de neuf ? » et la page des nouveautés.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
const app = readFileSync('public/app.js', 'utf8'), set = readFileSync('public/views-settings.js', 'utf8');
assert.match(app, /L’app a été mise à jour · version \$\{APP_VERSION\}/, 'bandeau : numéro de version absent');
assert.match(app, /depuis ta dernière visite \(version \$\{APP_VERSION\}\)/, 'bandeau groupé : numéro absent');
assert.match(app, /\(version \$\{g\.upTo\}\)/, '« Quoi de neuf ? » : numéro absent');
assert.match(set, /version \$\{g\.upTo\}/, 'page des nouveautés : numéro absent');
console.log('version-visible : OK');
