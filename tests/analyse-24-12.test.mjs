// tests/analyse-24-12.test.mjs — corrections de l'analyse du site (docs/verification/ANALYSE_24_12.md) qui n'avaient pas encore leur test.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Client, makeEnv, ok, done } from './helpers.mjs';
const lire = (f) => readFileSync(new URL('../public/' + f, import.meta.url), 'utf8');

await ok('un nouveau compte ne partage ni ses statistiques ni ses records tant qu’il ne l’a pas choisi', async () => {
  const env = makeEnv(), a = new Client(env); await a.register('Nouveau');
  const p = await env.DB.prepare("SELECT share_stats,share_records FROM profiles WHERE user_id=(SELECT id FROM users WHERE username='Nouveau')").first();
  assert.deepEqual([p.share_stats, p.share_records], [0, 0]);
});
await ok('le Carnet est rangé sous « Mon entraînement », pas sous « Mon corps »', () => {
  const v = lire('views-profile.js'), bloc = (t) => { const i = v.indexOf(`<span class="kicker">${t}</span>`); assert.ok(i > 0, t); const j = v.indexOf('<span class="kicker">', i + 10); return v.slice(i, j > 0 ? j : i + 900); };
  assert.match(bloc('Mon entraînement'), /carnet/); assert.doesNotMatch(bloc('Mon corps'), /carnet/);
});
await ok('petits titres : plus de capitales forcées', () => { for (const r of lire('style.css').matchAll(/\.kicker\{[^}]*\}/g)) assert.doesNotMatch(r[0], /uppercase/); });
await ok('mêmes noms que dans Recettes : « Partager le site », « Nouveautés et aide »', () => { const v = lire('views-settings.js'); assert.match(v, /Partager le site/); assert.match(v, /Nouveautés et aide/); });
done();
