// release.js — 17/12/2026 (Martin) : « quand une PR est fusionnée, le site ne se met pas directement à jour ; c'est
// l'admin qui le reçoit dans ses réglages avec une notification, pour choisir de mettre en ligne le site et d'annuler
// une mise à jour si elle a un problème ».
//
// Fonctionnement : `main` = travail fini et testé (adresse d'essai). `en-ligne` = branche du vrai site (Cloudflare
// déploie la production depuis elle, voir docs/MISE_EN_LIGNE.md). « Mettre en ligne » avance `en-ligne` jusqu'à `main` ;
// « Annuler » la remet sur une version d'avant. Rien d'autre n'est touché sur GitHub.
// Secret nécessaire (jamais envoyé au navigateur) : RELEASE_TOKEN, jeton GitHub limité au dépôt, droit « Contents :
// Read and write ». Facultatif : RELEASE_REPO (défaut martinznt/Sport). Sans jeton, la page explique quoi faire.
import { parseCommits } from './changes.js';

export const LIVE = 'en-ligne', NEXT = 'main';
const REPO_RE = /^[\w.-]{1,100}\/[\w.-]{1,100}$/, SHA_RE = /^[0-9a-f]{40}$/;
const MAX_LOG = 30;

export const releaseRepo = (env) => (REPO_RE.test(String(env?.RELEASE_REPO || '')) ? String(env.RELEASE_REPO) : 'martinznt/Sport');
export const releaseReady = (env) => !!String(env?.RELEASE_TOKEN || '').trim();

/** Erreur montrée à l'admin : française, sans détail technique ni jeton. */
export class ReleaseError extends Error { constructor(msg, status = 502) { super(msg); this.status = status; } }

async function gh(env, path, init = {}, fetchFn = fetch) {
  const r = await fetchFn(`https://api.github.com/repos/${releaseRepo(env)}${path}`, {
    ...init,
    headers: { Accept: 'application/vnd.github+json', Authorization: `Bearer ${String(env.RELEASE_TOKEN).trim()}`, 'User-Agent': 'seances-entrainement', 'X-GitHub-Api-Version': '2022-11-28', ...(init.body ? { 'Content-Type': 'application/json' } : {}) },
  });
  if (r.status === 401 || r.status === 403) throw new ReleaseError('GitHub refuse l’accès : vérifie la clé RELEASE_TOKEN (droits « Contents : Read and write » et « Actions : Read-only » sur ce dépôt, pas expirée).', 502);
  if (r.status === 404) throw new ReleaseError(`GitHub ne trouve pas le dépôt ou la branche « ${LIVE} ». Vérifie RELEASE_REPO et la branche.`, 502);
  if (r.status === 422) throw new ReleaseError('GitHub a refusé le changement (la version a peut-être changé entre-temps). Recharge la page.', 409);
  if (!r.ok) throw new ReleaseError('GitHub ne répond pas pour le moment. Réessaie dans une minute.', 502);
  return r.json();
}
const branch = async (env, name, f) => { const b = await gh(env, `/branches/${encodeURIComponent(name)}`, {}, f); return { sha: String(b?.commit?.sha || ''), date: Date.parse(b?.commit?.commit?.committer?.date || '') || 0 }; };

/** Tests GitHub d'un commit, lus dans GitHub Actions (le workflow .github/workflows/tests.yml, job « test »).
 *  17/12/2026 : l'API « check-runs » n'accepte pas les clés « fine-grained » (liste officielle github/docs
 *  src/github-apps/data/fpt-2022-11-28/fine-grained-pat.json) ; « actions/runs » oui, avec le droit Actions : Read-only. */
async function ciRuns(env, sha, f) {
  const r = await gh(env, `/actions/runs?head_sha=${sha}&per_page=100`, {}, f);
  return (r?.workflow_runs || []).filter((w) => String(w?.path || '').endsWith('workflows/tests.yml')).map((w) => ({ name: 'test', status: w.status, conclusion: w.conclusion }));
}
/** Tests GitHub d'un commit : 'ok' (tous réussis), 'running', 'failed' ou 'none' (aucun test trouvé). */
export function ciState(checkRuns) {
  const runs = (Array.isArray(checkRuns) ? checkRuns : []).filter((c) => c && c.name === 'test');
  if (!runs.length) return 'none';
  if (runs.some((c) => c.status !== 'completed')) return 'running';
  return runs.every((c) => c.conclusion === 'success') ? 'ok' : 'failed';
}

/** Tests à montrer (25/12, Martin : « des liens pour voir les tests actuels ») : le dernier passage de « main » et celui de chaque
 *  demande ouverte, avec son adresse exacte sur GitHub. */
export function currentTests(runs, repo) {
  const seen = new Map();
  for (const w of Array.isArray(runs) ? runs : []) {
    if (!w || !String(w.path || '').endsWith('workflows/tests.yml')) continue;
    const pr = Number((w.pull_requests || []).find((p) => p?.head?.sha === w.head_sha && p?.base?.ref === NEXT)?.number) || 0;
    if (!pr && !(w.head_branch === NEXT && w.event === 'push')) continue;
    const id = Number(w.id) || 0, key = pr || NEXT, old = seen.get(key);
    if (!id || (old && old.id > id)) continue;
    const state = w.status !== 'completed' ? 'running' : w.conclusion === 'success' ? 'ok' : w.conclusion === 'cancelled' ? 'cancelled' : 'failed';
    seen.set(key, { id, pr, title: pr ? String(w.display_title || '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, 160) : '', state, at: Date.parse(w.run_started_at || w.created_at || '') || 0, url: `https://github.com/${repo}/actions/runs/${id}` });
  }
  return [...seen.values()].sort((a, b) => (a.pr ? 1 : 0) - (b.pr ? 1 : 0) || b.pr - a.pr).slice(0, 6);
}
/** Un « échec » sans aucune étape : GitHub n'a pas lancé les tests (limite de temps gratuit). On le dit, au lieu d'un faux échec. */
async function testList(env, f) {
  let list = [];
  try { list = currentTests((await gh(env, '/actions/workflows/tests.yml/runs?per_page=40', {}, f))?.workflow_runs, releaseRepo(env)); } catch { return null; }
  return Promise.all(list.map(async (t) => {
    if (t.state !== 'failed') return t;
    try { const jobs = (await gh(env, `/actions/runs/${t.id}/jobs?per_page=20`, {}, f))?.jobs || []; return jobs.length && !jobs.some((j) => (j.steps || []).length) ? { ...t, state: 'blocked' } : t; } catch { return t; }
  }));
}

async function readLog(db) { try { const r = await db.prepare("SELECT value FROM system_state WHERE key='release_log'").first(); const v = JSON.parse(r?.value || '[]'); return Array.isArray(v) ? v : []; } catch { return []; } }
async function writeLog(db, log) {
  await db.prepare("INSERT INTO system_state(key,value) VALUES('release_log',?) ON CONFLICT(key) DO UPDATE SET value=excluded.value").bind(JSON.stringify(log.slice(-MAX_LOG))).run();
}

/** État pour la page de l'admin : version en ligne, version prête (changements, tests), historique. */
export async function releaseStatus(env, fetchFn = fetch) {
  const log = await readLog(env.DB);
  const history = log.slice().reverse().slice(0, 10).map((e) => ({ at: e.at, kind: e.kind, from: String(e.from || '').slice(0, 7), to: String(e.to || '').slice(0, 7), toSha: e.to, by: e.by || '' }));
  if (!releaseReady(env)) return { configured: false, repo: releaseRepo(env), history };
  const [live, next, tests] = await Promise.all([branch(env, LIVE, fetchFn), branch(env, NEXT, fetchFn), testList(env, fetchFn)]);
  let ahead = 0, behind = 0, changes = [];
  if (next.sha && next.sha !== live.sha) {
    const c = await gh(env, `/compare/${live.sha}...${next.sha}`, {}, fetchFn);
    ahead = Number(c?.ahead_by) || 0; behind = Number(c?.behind_by) || 0;
    changes = parseCommits((c?.commits || []).slice().reverse(), 15);
  }
  let ci = 'none';
  if (ahead) { ci = ciState(await ciRuns(env, next.sha, fetchFn)); }
  // « Annuler » revient à la version d'avant la mise en ligne qui a produit la version actuelle.
  const last = log.filter((e) => e.kind === 'publish' && e.to === live.sha).pop();
  return { configured: true, repo: releaseRepo(env), live: { sha: live.sha, short: live.sha.slice(0, 7), date: live.date },
    next: ahead ? { sha: next.sha, short: next.sha.slice(0, 7), date: next.date, ahead, behind, changes, ci } : null,
    tests, canRollback: !!last?.from, rollbackTo: last?.from ? last.from.slice(0, 7) : '', history };
}

/** Mettre en ligne la version prête (sha attendu = celui vu par l'admin, pour ne jamais publier autre chose). */
export async function publishRelease(env, { sha, by = '' } = {}, fetchFn = fetch, now = Date.now()) {
  if (!releaseReady(env)) throw new ReleaseError('La clé RELEASE_TOKEN n’est pas encore ajoutée : voir les étapes sur cette page.', 409);
  if (!SHA_RE.test(String(sha || ''))) throw new ReleaseError('Version inconnue. Recharge la page.', 400);
  const [live, next] = await Promise.all([branch(env, LIVE, fetchFn), branch(env, NEXT, fetchFn)]);
  if (next.sha !== sha) throw new ReleaseError('Une version plus récente est arrivée entre-temps. Recharge la page pour la voir avant de la mettre en ligne.', 409);
  if (live.sha === sha) throw new ReleaseError('Cette version est déjà en ligne.', 409);
  const c = await gh(env, `/compare/${live.sha}...${sha}`, {}, fetchFn);
  if (Number(c?.behind_by) > 0) throw new ReleaseError('La version en ligne contient des changements absents de la version prête : rien n’est fait. Demande de l’aide.', 409);
  const ci = ciState(await ciRuns(env, sha, fetchFn));
  if (ci !== 'ok') throw new ReleaseError(ci === 'running' ? 'Les tests de cette version tournent encore. Réessaie dans quelques minutes.' : ci === 'failed' ? 'Les tests de cette version ont échoué : elle ne peut pas être mise en ligne.' : 'Aucun test trouvé pour cette version : elle ne peut pas être mise en ligne.', 409);
  await gh(env, `/git/refs/heads/${LIVE}`, { method: 'PATCH', body: JSON.stringify({ sha, force: false }) }, fetchFn);
  const log = await readLog(env.DB); log.push({ at: now, kind: 'publish', from: live.sha, to: sha, by: String(by).slice(0, 40) }); await writeLog(env.DB, log);
  return { ok: true, from: live.sha.slice(0, 7), to: sha.slice(0, 7) };
}

/** Annuler : remettre en ligne une version déjà publiée avant (par défaut celle d'avant la dernière mise en ligne). */
export async function rollbackRelease(env, { to = '', by = '' } = {}, fetchFn = fetch, now = Date.now()) {
  if (!releaseReady(env)) throw new ReleaseError('La clé RELEASE_TOKEN n’est pas encore ajoutée : voir les étapes sur cette page.', 409);
  const log = await readLog(env.DB);
  const live = await branch(env, LIVE, fetchFn);
  const known = new Set(log.flatMap((e) => [e.from, e.to]).filter((s) => SHA_RE.test(String(s || ''))));
  let target = '';
  if (to) { target = [...known].find((s) => s === to || (String(to).length >= 7 && s.startsWith(String(to)))) || ''; if (!target) throw new ReleaseError('Cette version ne fait pas partie de l’historique des mises en ligne.', 400); }
  else { const last = log.filter((e) => e.kind === 'publish' && e.to === live.sha).pop(); target = last?.from || ''; }
  if (!target) throw new ReleaseError('Aucune version précédente connue : rien à annuler.', 409);
  if (target === live.sha) throw new ReleaseError('Cette version est déjà en ligne.', 409);
  await gh(env, `/git/refs/heads/${LIVE}`, { method: 'PATCH', body: JSON.stringify({ sha: target, force: true }) }, fetchFn);
  log.push({ at: now, kind: 'rollback', from: live.sha, to: target, by: String(by).slice(0, 40) }); await writeLog(env.DB, log);
  return { ok: true, from: live.sha.slice(0, 7), to: target.slice(0, 7) };
}

/** Tâche planifiée (toutes les 10 min) : une nouvelle version prête ET testée → une notification aux administrateurs,
 *  une seule fois par version. Renvoie le sha annoncé, sinon ''. */
export async function releaseWatch(env, notify, fetchFn = fetch) {
  if (!releaseReady(env) || !env.DB) return '';
  const [live, next] = await Promise.all([branch(env, LIVE, fetchFn), branch(env, NEXT, fetchFn)]);
  if (!next.sha || next.sha === live.sha) return '';
  const seen = await env.DB.prepare("SELECT value FROM system_state WHERE key='release_notified'").first();
  if (seen?.value === next.sha) return '';
  if (ciState(await ciRuns(env, next.sha, fetchFn)) !== 'ok') return '';
  await env.DB.prepare("INSERT INTO system_state(key,value) VALUES('release_notified',?) ON CONFLICT(key) DO UPDATE SET value=excluded.value").bind(next.sha).run();
  const admins = ((await env.DB.prepare('SELECT id FROM users WHERE is_admin=1').all()).results || []).map((x) => x.id);
  if (admins.length) await notify(admins);
  return next.sha;
}
