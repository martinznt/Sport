// tests/site-plan.test.mjs — 23/12/2026 : « Plan du site » (Administration › Modifier le site). Règles pures + route serveur.
// Rien ne change le vrai site : seulement une couche de propositions, enregistrée dans une clé additive de system_state.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Client, makeEnv, ok, done } from './helpers.mjs';
import { MEMBER_ROUTES, ADMIN_ROUTES } from './audit/routes.mjs';
import { cleanAdds } from '../public/site-adds.js';
import { sanitizeComments } from '../public/site-comments.js';
import { REMPLACE, BASE_PLAN, PLAN_ETATS, sanitizeOverlay, emptyOverlay, buildNodes, diffPlan, layoutNodes, newPlanId, planToMarkdown, PARCOURS, OVERLAY_LIMITS } from '../public/site-plan.js';

await ok('le plan de base : identifiants uniques, adresses du site, rubriques attendues', () => {
  const nodes = buildNodes(null);
  assert.equal(new Set(nodes.map((n) => n.id)).size, nodes.length, 'identifiants uniques');
  assert.deepEqual(BASE_PLAN.rubriques.map((r) => r.titre), ['Accueil', 'Séances', 'Volume et progrès (dans Profil et progrès)', 'Profil et progrès', 'Paramètres', 'Administration']);
  for (const p of BASE_PLAN.rubriques.flatMap((r) => r.pages)) { if (p.route) assert.match(p.route, /^#\/(home|library|progress|profile|settings)\/\w+$/, p.id); else assert.ok(['seance', 'player'].includes(p.key), `${p.id} sans adresse : fiche d’une séance ou séance en cours seulement`); }
  assert.ok(nodes.every((n) => n.etat === 'actuel'), 'tout est « Site actuel » au départ');
  assert.equal(PLAN_ETATS.length, 5);
});
await ok('chaque page du plan existe vraiment dans le code (rubrique de Paramètres, Profil, Progrès)', () => {
  const settings = readFileSync(new URL('../public/views-settings.js', import.meta.url), 'utf8');
  for (const p of BASE_PLAN.rubriques.find((r) => r.titre === 'Paramètres').pages.filter((x) => x.route)) { const k = p.route.split('/')[2]; assert.ok(new RegExp(`\\['${k}'`).test(settings), `Paramètres › ${k}`); }
  const prof = readFileSync(new URL('../public/views-profile.js', import.meta.url), 'utf8');
  for (const p of BASE_PLAN.rubriques.filter((r) => /Profil et progrès/.test(r.titre)).flatMap((r) => r.pages)) assert.ok(prof.includes(`['${p.route.split('/')[2]}'`), p.route);
});
await ok('S23 : chaque page une seule fois ; les numéros ne changent pas ; ce qui était noté sur l’ancien Progrès suit la page', () => {
  const pages = BASE_PLAN.rubriques.flatMap((r) => r.pages), routes = pages.map((p) => p.route).filter(Boolean);
  assert.equal(new Set(routes).size, routes.length, 'une page = une ligne'); assert.ok(!routes.some((r) => r.startsWith('#/progress/')), 'plus d’adresse de l’ancien onglet');
  assert.equal(pages.find((p) => p.id === 'P-17').route, '#/profile/training'); assert.equal(pages.find((p) => p.id === 'P-01').route, '#/home/dash');
  const [vieux, garde] = Object.entries(REMPLACE).find(([, v]) => pages.find((p) => p.id === v).route === '#/profile/bilan');
  const o = sanitizeOverlay({ added: [{ id: 'N-aaaa11', kind: 'fonction', parent: vieux, titre: 'Idée' }], notes: { [vieux]: 'ancienne note', [garde]: 'note gardée' }, etat: { [vieux]: 'valide' }, titres: { [vieux]: 'Mon bilan à moi' }, moved: { 'P-05': vieux } });
  assert.equal(o.added[0].parent, garde); assert.equal(o.notes[garde], 'note gardée\nancienne note'); assert.equal(o.etat[garde], 'valide'); assert.equal(o.titres[garde], 'Mon bilan à moi'); assert.equal(o.moved['P-05'], garde); assert.equal(o.notes[vieux], undefined);
  assert.deepEqual(sanitizeOverlay(o), o, 'relire ne change plus rien');
});
await ok('S23 : boutons, éléments posés, rangements et commentaires de l’ancien Progrès sont sur la page d’aujourd’hui', () => {
  const a = cleanAdds({ buttons: [{ id: 'b-aaaa1', label: 'Mon lien', to: '#/library/home', page: '#/progress/records', where: 'bas' }], items: [{ id: 'i-bbbb2', kind: 'texte', body: 'Une astuce', page: '#/progress/summary' }] });
  assert.equal(a.buttons[0].page, '#/profile/perfs'); assert.equal(a.items[0].page, '#/profile/training');
  assert.equal(sanitizeComments({ list: [{ id: 'c-abcd1', page: '#/progress/journal', note: 'À revoir' }] }).list[0].page, '#/profile/journal');
});
await ok('l’audit visite toutes les pages du plan (aucune page nouvelle oubliée)', () => {
  const vues = new Set([...MEMBER_ROUTES, ...ADMIN_ROUTES]), oubli = BASE_PLAN.rubriques.flatMap((r) => r.pages).map((p) => p.route?.slice(2)).filter((r) => r && !vues.has(r));
  assert.deepEqual(oubli, []);
});
await ok('les parcours ne citent que des pages qui existent', () => {
  const ids = new Set(buildNodes(null).map((n) => n.id));
  assert.ok(PARCOURS.length >= 4);
  for (const p of PARCOURS) { assert.ok(p.pas.length >= 3, p.id); for (const id of p.pas) assert.ok(ids.has(id), `${p.id} → ${id}`); }
});
await ok('sanitizeOverlay : jamais d’erreur, valeurs inconnues écartées, tailles limitées', () => {
  for (const bad of [null, undefined, 'x', 5, [], { added: 'oups' }, { moved: [1] }]) assert.deepEqual(sanitizeOverlay(bad), emptyOverlay());
  const o = sanitizeOverlay({ added: [{ id: 'N-abcde1', kind: 'page', parent: 'R-01', titre: '  Ma page  ', etat: 'actuel' }, { id: 'pas-un-id', kind: 'page', titre: 'x' }, { id: 'N-abcde1', kind: 'page', titre: 'doublon' }, { id: 'N-zzzzz2', kind: 'machin', titre: 'x' }, { id: 'N-vide99', kind: 'page', titre: '   ' }],
    etat: { 'P-01': 'valide', 'P-02': 'nimporte', 'zzz': 'valide' }, notes: { 'P-01': 'a'.repeat(900) }, pos: { 'P-01': [1.4, 'x'], 'P-02': [30000, -30000] }, moved: { 'P-03': 'R-02', 'zz': 'R-02' } });
  assert.deepEqual(o.added.map((a) => [a.id, a.titre, a.etat]), [['N-abcde1', 'Ma page', 'proposition']], 'état « actuel » refusé pour une proposition');
  assert.deepEqual(o.etat, { 'P-01': 'valide' }); assert.equal(o.notes['P-01'].length, OVERLAY_LIMITS.note);
  assert.deepEqual(o.pos, { 'P-02': [20000, -20000] }); assert.deepEqual(o.moved, { 'P-03': 'R-02' });
  assert.equal(sanitizeOverlay({ added: Array.from({ length: 400 }, (_, i) => ({ id: `N-a${String(i).padStart(4, '0')}`, kind: 'page', titre: 't' })) }).added.length, OVERLAY_LIMITS.added);
});
await ok('buildNodes : ajouts, noms, états, notes ; un déplacement qui ferait une boucle est refusé', () => {
  const o = { added: [{ id: 'N-aaaa11', kind: 'rubrique', titre: 'Nutrition' }, { id: 'N-bbbb22', kind: 'page', parent: 'N-aaaa11', titre: 'Repas' }], titres: { 'P-01': 'Accueil perso' }, etat: { 'P-02': 'conception' }, notes: { 'P-02': 'à voir' }, moved: { 'N-aaaa11': 'N-bbbb22' } };
  const n = Object.fromEntries(buildNodes(o).map((x) => [x.id, x]));
  assert.equal(n['P-01'].titre, 'Accueil perso'); assert.equal(n['P-01'].titreBase, 'Accueil (tableau de bord)'); assert.equal(n['P-02'].etat, 'conception'); assert.equal(n['P-02'].note, 'à voir');
  assert.equal(n['N-bbbb22'].parent, 'N-aaaa11'); assert.equal(n['N-bbbb22'].etat, 'proposition');
  assert.equal(n['N-aaaa11'].parent, null, 'boucle refusée : la rubrique reste à la racine');
  const d = diffPlan(o); assert.equal(d.ajouts.length, 2); assert.equal(d.renommes.length, 1); assert.equal(d.etats.length, 1);
  assert.equal(diffPlan({ moved: { 'P-03': 'R-02' } }).deplaces.length, 1);
});
await ok('une proposition dont le parent a disparu revient à la racine ; positions : une par fiche', () => {
  const n = buildNodes({ added: [{ id: 'N-cccc33', kind: 'page', parent: 'N-introuvable', titre: 'Orpheline' }] }).find((x) => x.id === 'N-cccc33');
  assert.equal(n.parent, null);
  const pos = layoutNodes(buildNodes(null), { pos: { 'P-01': [10, 20] } });
  assert.equal(pos.size, buildNodes(null).length); assert.deepEqual(pos.get('P-01'), { x: 10, y: 20 });
});
await ok('newPlanId : identifiant accepté par le contrôle, différent à chaque fois', () => {
  const a = newPlanId(), b = newPlanId(() => 0.9);
  assert.match(a, /^N-[a-z0-9]{4,12}$/); assert.notEqual(a, b);
  assert.equal(sanitizeOverlay({ added: [{ id: a, kind: 'page', titre: 'x' }] }).added.length, 1);
});
await ok('« Copier mes propositions » : texte en français, sans rien d’autre que les propositions', () => {
  assert.match(planToMarkdown(null), /Aucune proposition/);
  const t = planToMarkdown({ added: [{ id: 'N-aaaa11', kind: 'page', parent: 'R-02', titre: 'Défis', note: 'idée' }], etat: { 'P-05': 'valide' }, titres: { 'P-01': 'Accueil perso' } });
  assert.match(t, /## À ajouter/); assert.match(t, /Défis/); assert.match(t, /## États choisis/); assert.match(t, /Valid/); assert.match(t, /## À renommer/);
});

/* Serveur : réservé aux administrateurs (rôle Contenu), enregistré à part, jamais appliqué au vrai site. */
const env = makeEnv();
const A = new Client(env), U = new Client(env), T = new Client(env);
await A.register('chef'); await U.register('membre'); await T.register('tech');
assert.equal((await A.post('/api/admin/activate', { password: 'Adm1n-Secret!' })).status, 200);
await ok('visiteur : 401 ; membre : 403 ; lecture et écriture refusées', async () => {
  assert.equal((await new Client(env).get('/api/admin/plan')).status, 401);
  assert.equal((await U.get('/api/admin/plan')).status, 403);
  assert.equal((await U.put('/api/admin/plan', { overlay: { notes: { 'P-01': 'x' } } })).status, 403);
});
await ok('l’admin lit un plan vide, enregistre, relit ; l’enregistrement est nettoyé', async () => {
  let r = await A.get('/api/admin/plan'); assert.equal(r.status, 200); assert.deepEqual(r.data.overlay, emptyOverlay());
  r = await A.put('/api/admin/plan', { overlay: { added: [{ id: 'N-aaaa11', kind: 'page', parent: 'R-02', titre: 'Défis' }, { id: 'mauvais', kind: 'page', titre: 'x' }], notes: { 'P-01': 'à revoir' }, etat: { 'P-02': 'nimporte' } } });
  assert.equal(r.status, 200); assert.equal(r.data.overlay.added.length, 1); assert.deepEqual(r.data.overlay.etat, {});
  r = await A.get('/api/admin/plan'); assert.equal(r.data.overlay.added[0].titre, 'Défis'); assert.equal(r.data.overlay.notes['P-01'], 'à revoir');
});
await ok('les propositions n’abîment rien : séances, utilisateurs et autres clés de system_state restent intacts', async () => {
  const keys = (await env.DB.prepare("SELECT key FROM system_state WHERE key LIKE 'admin:%'").all()).results.map((x) => x.key);
  assert.deepEqual(keys, ['admin:plan']);
  assert.equal((await A.get('/api/auth/me')).status, 200);
});
await ok('un corps absurde ou trop gros ne casse pas le plan', async () => {
  assert.equal((await A.put('/api/admin/plan', { overlay: 'oups' })).status, 200);
  assert.deepEqual((await A.get('/api/admin/plan')).data.overlay, emptyOverlay());
});
await ok('fichiers servis : site-plan.js et views-plan.js sont dans la liste du serveur ET du précache', () => {
  const w = readFileSync(new URL('../worker.js', import.meta.url), 'utf8').match(/PUBLIC_FILES\s*=\s*new Set\(\[([\s\S]*?)\]\)/)[1];
  const sw = readFileSync(new URL('../public/sw.js', import.meta.url), 'utf8').match(/SHELL\s*=\s*\[([\s\S]*?)\]/)[1];
  for (const f of ['/site-plan.js', '/views-plan.js']) { assert.ok(w.includes(`'${f}'`), `worker.js ${f}`); assert.ok(sw.includes(`'${f}'`), `sw.js ${f}`); }
});
done('tests du plan du site');

// Copies datées et comparaison (8.64.0)
import { sanitizeOverlay as _san, emptyOverlay as _empty, comparePlans as _cmp, newCopyId as _nid, OVERLAY_LIMITS as _L } from '../public/site-plan.js';
{
  const base = _empty(); base.notes['P-01'] = 'avant';
  const copy = { id: _nid(), at: '2026-12-23T19:00:00.000Z', label: 'Avant le grand ménage', o: { ...base, journal: [{ at: '2026-12-23T18:00', t: 'x' }], copies: [{ id: 'c-zzzz1', at: '2026-12-23T18:00', o: {} }] } };
  const now = _empty(); now.copies = [copy]; now.notes['P-01'] = 'après'; now.added.push({ id: 'N-abcd1', kind: 'page', parent: 'R-01', titre: 'Nouvelle page', note: '', etat: 'proposition' }); now.pos['P-02'] = [10, 20];
  const s = _san(now);
  if (s.copies.length !== 1 || s.copies[0].label !== 'Avant le grand ménage') throw new Error('copie gardée');
  if (s.copies[0].o.copies.length || s.copies[0].o.journal.length) throw new Error('une copie ne contient ni journal ni copies');
  const d = _cmp(s.copies[0].o, s);
  if (!d.some((x) => /Ajoutée : « Nouvelle page »/.test(x)) || !d.some((x) => /Note de P-01 : changée/.test(x)) || !d.some((x) => /P-02 déplacée/.test(x))) throw new Error('comparaison : ' + d.join(' | '));
  if (_cmp(s, s).length) throw new Error('deux plans identiques : aucune différence');
  const many = _empty(); many.copies = Array.from({ length: 9 }, (_, i) => ({ id: `c-aaa${i}x`, at: '2026-12-23T19:00:00.000Z', label: 'x', o: _empty() }));
  if (_san(many).copies.length !== _L.copies) throw new Error('au plus 5 copies');
  const big = _empty(); big.copies = Array.from({ length: 5 }, (_, i) => ({ id: `c-bbb${i}x`, at: '2026-12-23T19:00:00.000Z', label: 'g', o: { ...(() => { const o = _empty(); o.added = Array.from({ length: 200 }, (__, k) => ({ id: `N-${String(k).padStart(4, '0')}ab`, kind: 'page', parent: null, titre: 't', note: 'n'.repeat(600), etat: 'proposition' })); return o; })() } }));
  if (JSON.stringify(_san(big)).length > _L.bytes + 5000) throw new Error('le plan avec copies reste sous la limite');
  console.log('plan : copies datées et comparaison OK');
}
// La zone qui se déroule doit être déclarée au contrôle des pages (tests/audit/fixtures.mjs ignore [data-scroll-x]).
import { readFileSync as _rf } from 'node:fs';
if (!/class="plan-stage[^>]*? data-plan-stage data-scroll-x /.test(_rf('public/views-plan.js', 'utf8'))) throw new Error('plan-stage sans data-scroll-x');
console.log('plan : zone à défilement déclarée OK');
