// server/impact.js — compteurs de la page « Énergie et eau » (24/12, comme dans le Livre de recettes) : ce que le site fait
// vraiment, par mois, en totaux seulement (aucun compte n'est noté). Appels à l'IA et jetons, requêtes, données envoyées.
// Table system_state, clé « impact:AAAA-MM ». Les requêtes sont ajoutées par lots (une écriture pour 40 requêtes, ou par
// minute) : une petite partie peut se perdre si le serveur s'arrête avant, c'est dit sur la page.
import { modelSize } from '../public/impact.js';

const PREFIX = 'impact:';
const month = (t = Date.now()) => new Date(t).toISOString().slice(0, 7);
const int = (v) => Math.max(0, Math.round(Number(v) || 0));
/** Ajoute des nombres au mois, en une seule instruction : deux écritures en même temps ne s'effacent pas. */
async function add(env, values, now = Date.now()) {
  const keys = Object.keys(values).filter((k) => /^[a-z_]{1,20}$/.test(k) && int(values[k]) > 0); if (!keys.length) return;
  await env.DB.prepare(`INSERT INTO system_state(key,value) VALUES(?,json_object(${keys.map(() => '?,?').join(',')})) ON CONFLICT(key) DO UPDATE SET value=json_set(value,${keys.map((k) => `'$.${k}',COALESCE(json_extract(value,'$.${k}'),0)+?`).join(',')})`)
    .bind(PREFIX + month(now), ...keys.flatMap((k) => [k, int(values[k])]), ...keys.map((k) => int(values[k]))).run();
}
/** Jetons lus et générés d'une réponse (Gemini ou Workers AI) ; sans compteur, estimation à 4 caractères par jeton. */
export function usageOf(raw, input = {}, text = '') {
  const g = raw?.usageMetadata, u = raw?.usage, est = (s) => Math.ceil(String(s || '').length / 4);
  return { in: int(g?.promptTokenCount ?? u?.prompt_tokens ?? u?.input_tokens) || est((input.messages || []).map((m) => m.content).join('')), out: int(g ? (g.candidatesTokenCount || 0) + (g.thoughtsTokenCount || 0) : u?.completion_tokens ?? u?.output_tokens) || est(text) };
}
/** Un appel à l'IA. Jamais d'erreur : une mesure perdue n'empêche rien. */
export async function recordAi(env, model, use) { const s = modelSize(model); try { await add(env, { [`${s}_calls`]: 1, [`${s}_in`]: use.in, [`${s}_out`]: use.out }); } catch (e) { console.error('impact', e?.message); } }

let lot = { req: 0, bytes: 0, at: Date.now() };
/** Compte une requête ; écrit quand le lot est plein. */
export async function countRequest(env, bytes, { every = 40, now = Date.now() } = {}) {
  lot.req++; lot.bytes += int(bytes); if (lot.req < every && now - lot.at < 60000) return;
  const l = lot; lot = { req: 0, bytes: 0, at: now }; try { await add(env, { req: l.req, bytes: l.bytes }, now); } catch (e) { console.error('impact', e?.message); }
}
export async function impactReport(env, now = Date.now()) {
  const from = new Date(now); from.setUTCDate(1); from.setUTCMonth(from.getUTCMonth() - 11);
  const r = await env.DB.prepare('SELECT key,value FROM system_state WHERE key>=? AND key<=? ORDER BY key DESC').bind(PREFIX + month(from), PREFIX + '9999').all();
  const months = r.results.map((x) => { let d = {}; try { d = JSON.parse(x.value) || {}; } catch { /* mois illisible : ignoré */ }
    const ai = {}; for (const s of ['small', 'medium', 'large']) if (d[`${s}_calls`]) ai[s] = { calls: d[`${s}_calls`], in: d[`${s}_in`] || 0, out: d[`${s}_out`] || 0 };
    return { month: x.key.slice(PREFIX.length), ai, req: d.req || 0, mb: (d.bytes || 0) / 1e6 }; });
  return { months, accounts: (await env.DB.prepare('SELECT COUNT(*) AS n FROM users').first())?.n || 0 };
}
