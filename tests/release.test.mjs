// tests/release.test.mjs — 17/12/2026 (Martin) : le site ne change que quand l'admin appuie sur « Mettre en ligne » ;
// « Annuler » remet la version d'avant ; notification aux admins quand une version testée est prête. GitHub simulé.
import assert from 'node:assert/strict';
import worker from '../worker.js';
import { Client, makeEnv, ok, done } from './helpers.mjs';
import { ciState, currentTests, releaseWatch } from '../server/release.js';

const s = (c) => c.repeat(40);
const GH = { 'en-ligne': s('a'), main: s('c'), checks: { [s('c')]: 'success' }, patches: [], calls: 0 };
const realFetch = globalThis.fetch;
globalThis.fetch = async (url, init = {}) => {
  const u = String(url);
  if (!u.startsWith('https://api.github.com/')) return realFetch(url, init);
  GH.calls++;
  assert.match(String(init.headers?.Authorization || ''), /^Bearer jeton-de-test$/);
  const j = (o, st = 200) => new Response(JSON.stringify(o), { status: st, headers: { 'Content-Type': 'application/json' } });
  let m;
  if ((m = u.match(/\/branches\/([\w-]+)$/))) return j({ commit: { sha: GH[m[1]], commit: { committer: { date: '2026-12-17T10:00:00Z' } } } });
  if ((m = u.match(/\/compare\/(\w+)\.\.\.(\w+)$/))) {
    const behind = GH.behind || 0;
    return j({ ahead_by: m[1] === m[2] ? 0 : 2, behind_by: behind, commits: [
      { sha: s('b'), parents: [{}], commit: { message: 'Lot 8 : créer une séance en un seul bouton\n\n- 4 groupes', committer: { date: '2026-12-17T11:00:00Z' } } },
      { sha: s('c'), parents: [{}, {}], commit: { message: 'Merge pull request #60', committer: { date: '2026-12-17T12:00:00Z' } } }] });
  }
  if ((m = u.match(/\/actions\/runs\?head_sha=(\w+)/))) { const c = GH.checks[m[1]]; return j({ workflow_runs: c ? [{ path: '.github/workflows/tests.yml', status: c === 'running' ? 'in_progress' : 'completed', conclusion: c === 'running' ? null : c }, { path: '.github/workflows/autre.yml', status: 'completed', conclusion: 'failure' }] : [] }); }
  if (u.includes('/actions/workflows/tests.yml/runs')) return j({ workflow_runs: GH.runs || [] });
  if ((m = u.match(/\/actions\/runs\/(\d+)\/jobs/))) return j({ jobs: [{ steps: GH.sansEtape?.includes(Number(m[1])) ? [] : [{ name: 'test' }] }] });
  if (u.endsWith('/git/refs/heads/en-ligne') && init.method === 'PATCH') { const b = JSON.parse(init.body); GH.patches.push(b); GH['en-ligne'] = b.sha; return j({ object: { sha: b.sha } }); }
  return j({ message: 'Not Found' }, 404);
};

const env = makeEnv({ RELEASE_TOKEN: 'jeton-de-test' });
const A = new Client(env), U = new Client(env);
await A.register('chef'); await U.register('membre');
assert.equal((await A.post('/api/admin/activate', { password: 'Adm1n-Secret!' })).status, 200);

await ok('tests GitHub lus correctement (réussis, en cours, échoués, absents)', () => {
  assert.equal(ciState([{ name: 'test', status: 'completed', conclusion: 'success' }]), 'ok');
  assert.equal(ciState([{ name: 'test', status: 'in_progress' }]), 'running');
  assert.equal(ciState([{ name: 'test', status: 'completed', conclusion: 'failure' }]), 'failed');
  assert.equal(ciState([{ name: 'autre', status: 'completed', conclusion: 'success' }]), 'none');
});
await ok('un membre ne voit pas les mises en ligne (403) ; un visiteur non plus (401)', async () => {
  assert.equal((await U.get('/api/admin/release')).status, 403);
  assert.equal((await new Client(env).get('/api/admin/release')).status, 401);
  assert.equal((await U.post('/api/admin/release/publish', { sha: s('c') })).status, 403);
});
await ok('sans clé : la page dit quoi faire, aucun appel à GitHub, mise en ligne refusée', async () => {
  const bare = makeEnv(); const B = new Client(bare); await B.register('chef2'); await B.post('/api/admin/activate', { password: 'Adm1n-Secret!' });
  const before = GH.calls, r = await B.get('/api/admin/release');
  assert.equal(r.status, 200); assert.equal(r.data.configured, false); assert.equal(r.data.repo, 'martinznt/Sport');
  assert.equal((await B.post('/api/admin/release/publish', { sha: s('c') })).status, 409); assert.equal(GH.calls, before);
});
await ok('l’admin voit la version en ligne, la version prête, ses changements et ses tests ; la clé n’est jamais renvoyée', async () => {
  const r = await A.get('/api/admin/release'); assert.equal(r.status, 200);
  assert.equal(r.data.live.sha, s('a')); assert.equal(r.data.next.sha, s('c')); assert.equal(r.data.next.ci, 'ok'); assert.equal(r.data.next.ahead, 2);
  assert.deepEqual(r.data.next.changes.map((c) => c.title), ['Lot 8 : créer une séance en un seul bouton'], 'la fusion est écartée');
  assert.doesNotMatch(JSON.stringify(r.data), /jeton-de-test/); assert.equal(r.data.canRollback, false);
});
const run = (id, o = {}) => ({ id, path: '.github/workflows/tests.yml', status: 'completed', conclusion: 'success', head_branch: 'main', head_sha: s('c'), event: 'push', run_started_at: '2026-12-25T09:00:00Z', pull_requests: [], ...o });
const pull = (n, sha = s('d')) => ({ event: 'pull_request', head_branch: 'x', head_sha: sha, display_title: `Demande ${n}`, pull_requests: [{ number: n, head: { sha }, base: { ref: 'main' } }] });
await ok('tests actuels : le dernier de main et de chaque demande ouverte, avec son adresse exacte', () => {
  const l = currentTests([run(10), run(12, { status: 'in_progress', conclusion: null }), run(11, pull(70)), run(9, { ...pull(70), conclusion: 'failure' }), run(8, { event: 'pull_request', head_branch: 'finie' }), run(20, { path: '.github/workflows/audit.yml' })], 'martinznt/Sport');
  assert.deepEqual(l.map((t) => [t.pr, t.state, t.url]), [[0, 'running', 'https://github.com/martinznt/Sport/actions/runs/12'], [70, 'ok', 'https://github.com/martinznt/Sport/actions/runs/11']]);
});
await ok('page : « échoués » et « pas lancés par GitHub » ne se confondent pas', async () => {
  GH.runs = [run(30, { conclusion: 'failure' }), run(31, { ...pull(71), conclusion: 'failure' })]; GH.sansEtape = [31];
  assert.deepEqual((await A.get('/api/admin/release')).data.tests.map((t) => t.state), ['failed', 'blocked']); GH.runs = [];
});
await ok('rien n’est mis en ligne tant que l’admin n’a pas appuyé (aucune écriture sur GitHub)', async () => {
  assert.equal(GH.patches.length, 0); assert.equal(GH['en-ligne'], s('a'));
});
await ok('tests en cours ou échoués : « Mettre en ligne » refusé', async () => {
  GH.checks[s('c')] = 'running'; let r = await A.post('/api/admin/release/publish', { sha: s('c') }); assert.equal(r.status, 409); assert.match(r.data.error, /tournent encore/);
  GH.checks[s('c')] = 'failure'; r = await A.post('/api/admin/release/publish', { sha: s('c') }); assert.equal(r.status, 409); assert.match(r.data.error, /échoué/);
  GH.checks[s('c')] = 'success'; assert.equal(GH.patches.length, 0);
});
await ok('une autre version que celle vue par l’admin : refusé (il doit recharger)', async () => {
  const r = await A.post('/api/admin/release/publish', { sha: s('d') }); assert.equal(r.status, 409); assert.match(r.data.error, /plus récente/);
  assert.equal((await A.post('/api/admin/release/publish', { sha: 'pas-un-sha' })).status, 400); assert.equal(GH.patches.length, 0);
});
await ok('« Mettre en ligne » : en-ligne avance jusqu’à la version prête, sans forcer ; noté dans l’historique', async () => {
  const r = await A.post('/api/admin/release/publish', { sha: s('c') }); assert.equal(r.status, 200, JSON.stringify(r.data));
  assert.deepEqual(GH.patches.at(-1), { sha: s('c'), force: false }); assert.equal(GH['en-ligne'], s('c'));
  const st = (await A.get('/api/admin/release')).data; assert.equal(st.next, null); assert.equal(st.canRollback, true); assert.equal(st.rollbackTo, 'aaaaaaa');
  assert.equal(st.history[0].kind, 'publish'); assert.equal(st.history[0].by, 'chef');
});
await ok('« Annuler » : le site revient à la version d’avant ; la version annulée redevient « prête »', async () => {
  const r = await A.post('/api/admin/release/rollback', {}); assert.equal(r.status, 200, JSON.stringify(r.data));
  assert.deepEqual(GH.patches.at(-1), { sha: s('a'), force: true }); assert.equal(GH['en-ligne'], s('a'));
  const st = (await A.get('/api/admin/release')).data; assert.equal(st.next.sha, s('c')); assert.equal(st.history[0].kind, 'rollback');
});
await ok('revenir à une version inconnue de l’historique : refusé', async () => {
  const r = await A.post('/api/admin/release/rollback', { to: 'eeeeeee' }); assert.equal(r.status, 400);
});
await ok('notification : une fois par version prête et testée, seulement aux administrateurs', async () => {
  const sent = []; const notify = async (ids) => sent.push(ids);
  GH.checks[s('c')] = 'running'; assert.equal(await releaseWatch(env, notify), ''); assert.equal(sent.length, 0, 'pas avant les tests');
  GH.checks[s('c')] = 'success'; assert.equal(await releaseWatch(env, notify), s('c')); assert.equal(sent.length, 1);
  const admins = (await env.DB.prepare('SELECT id FROM users WHERE is_admin=1').all()).results.map((x) => x.id);
  assert.deepEqual(sent[0], admins); assert.equal(admins.length, 1);
  assert.equal(await releaseWatch(env, notify), ''); assert.equal(sent.length, 1, 'pas deux fois pour la même version');
});
await ok('la tâche planifiée ne prévient qu’aux minutes rondes (toutes les 10 minutes)', async () => {
  const before = GH.calls; await worker.scheduled({ cron: '* * * * *', scheduledTime: Date.UTC(2026, 11, 17, 18, 3) }, env); assert.equal(GH.calls, before);
  await worker.scheduled({ cron: '* * * * *', scheduledTime: Date.UTC(2026, 11, 17, 18, 10) }, env); assert.ok(GH.calls > before);
});
await ok('notification à l’admin : texte clair qui mène à la page des mises en ligne', async () => {
  const { messageFor } = await import('../server/push.js');
  const id = (await env.DB.prepare("SELECT id FROM users WHERE username='chef'").first()).id;
  await env.DB.prepare("INSERT INTO push_subs(endpoint,user_id,types,pending,created_at) VALUES('https://push.test/1',?,'[\"admin\"]','release',?)").bind(id, Date.now()).run();
  const m = await messageFor(env, 'https://push.test/1', id, 'Europe/Paris');
  assert.match(m.title, /Nouvelle version prête/); assert.equal(m.url, '/#/settings/release');
});
globalThis.fetch = realFetch;
done('tests mise en ligne par l’admin');
