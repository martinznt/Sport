// Page « Énergie et eau » (24/12) : compteurs en totaux, sans compte ; écritures simultanées ; jetons ; estimations bornées.
import test from 'node:test';
import assert from 'node:assert/strict';
import { recordAi, countRequest, impactReport, usageOf } from '../server/impact.js';
import { impactOf, modelSize, SOURCES } from '../public/impact.js';
import { makeEnv } from './server.mjs';
import { Client } from './helpers.mjs';

test('compteurs : ajoutés sans s’effacer, mois séparés, aucun compte noté', async () => {
  const env = makeEnv(); const m = new Client(env); await m.register('ImpactA');
  await Promise.all(Array.from({ length: 5 }, () => recordAi(env, 'gemini-3.8-flash', { in: 100, out: 50 })));
  const jan = Date.UTC(2020, 0, 5); await countRequest(env, 1000, { every: 1, now: Date.now() }); await countRequest(env, 500, { every: 1, now: jan });
  const r = await impactReport(env); assert.equal(r.months.length, 1, 'plus de 12 mois : plus montré'); assert.deepEqual(r.months[0].ai.small, { calls: 5, in: 500, out: 250 }); assert.equal(r.months[0].req, 1); assert.equal(r.accounts, 1);
  const raw = (await env.DB.prepare("SELECT value FROM system_state WHERE key LIKE 'impact:%'").all()).results; assert.doesNotMatch(JSON.stringify(raw), /ImpactA/);
  const page = await m.get('/api/impact'); assert.equal(page.status, 200); assert.equal(page.data.months[0].ai.small.calls, 5); assert.equal((await new Client(env).get('/api/impact')).status, 401);
});
test('jetons : compteurs de Gemini et de Cloudflare, sinon estimation', () => {
  assert.deepEqual(usageOf({ usageMetadata: { promptTokenCount: 10, candidatesTokenCount: 5, thoughtsTokenCount: 3 } }), { in: 10, out: 8 });
  assert.deepEqual(usageOf({ usage: { prompt_tokens: 7, completion_tokens: 2 } }), { in: 7, out: 2 });
  assert.deepEqual(usageOf({}, { messages: [{ content: 'a'.repeat(40) }] }, 'b'.repeat(8)), { in: 10, out: 2 });
});
test('estimation : fourchette dans l’ordre, modèle inconnu compté comme grand, sources présentes', () => {
  const r = impactOf({ ai: { small: { calls: 1, in: 1000, out: 1000 } }, req: 100, mb: 1 }); assert.ok(r.wh.low < r.wh.mid && r.wh.mid < r.wh.high); assert.equal(modelSize('nouveau-modele'), 'large'); assert.equal(modelSize('@cf/qwen/qwen3-30b-a3b-fp8'), 'medium'); assert.ok(SOURCES.length >= 4);
});
