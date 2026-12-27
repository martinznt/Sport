// server/coach.js — S21 « Un coach qui lit mon carnet » (25/12/2026). Lien secret en lecture seule : seule l'empreinte du jeton est
// gardée ; la personne choisit ce qui est visible ; le coach peut laisser une note si c'est permis ; le lien se coupe d'une touche.
// Jamais de poids ni de douleurs sans que la personne les ait cochés.
export const COACH_SCOPES = ['seances', 'blocs', 'tests', 'poids', 'douleurs'];
export const COACH_DAYS = 30;
/** Lien « pour mes amis » : toujours et seulement ceci, jamais de note. */
export const FRIEND_SCOPE = ['seances', 'blocs'];
const TOKEN_RE = /^[A-Za-z0-9_-]{40,64}$/;
const q = (env, sql, ...a) => env.DB.prepare(sql).bind(...a.map((x) => (x === undefined ? null : x)));
const sha = async (t) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)))].map((b) => b.toString(16).padStart(2, '0')).join('');
const b64u = (bytes) => { let s = ''; for (const x of bytes) s += String.fromCharCode(x); return btoa(s).replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', ''); };
const parse = (s) => { try { return JSON.parse(s || 'null'); } catch { return null; } };
const esc = (s) => String(s ?? '').replace(/[<>&"']/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&#39;' })[c]);
export const cleanScope = (v) => [...new Set((Array.isArray(v) ? v : []).filter((k) => COACH_SCOPES.includes(k)))];
const day = (ms) => new Date(ms).toISOString().slice(0, 10);

export async function coachInfo(env, uid) {
  const r = await q(env, 'SELECT scope_json,can_write,created_at,expires_at FROM coach_links WHERE user_id=?', uid).first();
  const notes = ((await q(env, 'SELECT id,ref,text,at FROM coach_notes WHERE user_id=? ORDER BY at DESC LIMIT 30', uid).all()).results || []);
  const f = await q(env, 'SELECT expires_at FROM friend_links WHERE user_id=?', uid).first();
  return { ok: true, friend: { active: !!f && f.expires_at > Date.now(), expiresAt: f?.expires_at || 0 }, active: !!r && r.expires_at > Date.now(), scope: r ? cleanScope(parse(r.scope_json)) : [], canWrite: !!r?.can_write, createdAt: r?.created_at || 0, expiresAt: r?.expires_at || 0, notes };
}
export async function coachCreate(env, uid, body, origin) {
  if (body?.kind === 'amis') {
    const token = b64u(crypto.getRandomValues(new Uint8Array(32))), now = Date.now(), end = now + COACH_DAYS * 86400000;
    await q(env, 'INSERT INTO friend_links(user_id,token_hash,created_at,expires_at) VALUES(?,?,?,?) ON CONFLICT(user_id) DO UPDATE SET token_hash=excluded.token_hash,created_at=excluded.created_at,expires_at=excluded.expires_at', uid, await sha(token), now, end).run();
    return { ok: true, url: `${origin}/coach/${token}`, scope: FRIEND_SCOPE, canWrite: false, expiresAt: end };
  }
  const scope = cleanScope(body?.scope), token = b64u(crypto.getRandomValues(new Uint8Array(32))), now = Date.now();
  await q(env, 'INSERT INTO coach_links(user_id,token_hash,scope_json,can_write,created_at,expires_at) VALUES(?,?,?,?,?,?) ON CONFLICT(user_id) DO UPDATE SET token_hash=excluded.token_hash,scope_json=excluded.scope_json,can_write=excluded.can_write,created_at=excluded.created_at,expires_at=excluded.expires_at',
    uid, await sha(token), JSON.stringify(scope), body?.canWrite ? 1 : 0, now, now + COACH_DAYS * 86400000).run();
  return { ok: true, url: `${origin}/coach/${token}`, scope, canWrite: !!body?.canWrite, expiresAt: now + COACH_DAYS * 86400000 };
}
export const coachStop = (env, uid, kind = '') => q(env, kind === 'amis' ? 'DELETE FROM friend_links WHERE user_id=?' : 'DELETE FROM coach_links WHERE user_id=?', uid).run();

async function linkOf(env, token) {
  if (!TOKEN_RE.test(token || '')) return null;
  const r = await q(env, 'SELECT user_id,scope_json,can_write,expires_at FROM coach_links WHERE token_hash=?', await sha(token)).first();
  if (!r) { const f = await q(env, 'SELECT user_id,expires_at FROM friend_links WHERE token_hash=?', await sha(token)).first(); return f && f.expires_at > Date.now() ? { uid: f.user_id, scope: FRIEND_SCOPE, canWrite: false, friend: true } : null; }
  return r.expires_at > Date.now() ? { uid: r.user_id, scope: cleanScope(parse(r.scope_json)), canWrite: !!r.can_write } : null;
}
const items = async (env, uid, c, n) => ((await q(env, "SELECT id,data_json FROM user_items WHERE user_id=? AND collection=? AND deleted=0 ORDER BY updated_at DESC LIMIT ?", uid, c, n).all()).results || []).map((r) => ({ id: r.id, ...(parse(r.data_json) || {}) }));
export async function coachData(env, link) {
  const out = {}, uid = link.uid;
  if (link.scope.includes('seances')) out.seances = ((await q(env, 'SELECT session_name,started_at,duration_seconds FROM history WHERE user_id=? ORDER BY started_at DESC LIMIT 30', uid).all()).results || []).map((r) => ({ name: r.session_name, day: day(r.started_at), min: Math.round(r.duration_seconds / 60) }));
  if (link.scope.includes('blocs')) out.blocs = (await items(env, uid, 'ascent', 40)).map((a) => ({ name: a.name, grade: a.grade?.label || a.gradeText || '', result: a.result, day: a.date ? day(a.date) : '' }));
  if (link.scope.includes('tests')) out.tests = (await items(env, uid, 'fingertest', 20)).map((t) => ({ day: t.date ? day(t.date) : '', side: t.side || '', kg: Math.max(Number(t.endKg) || 0, ...(t.values || []).map((x) => Number(x.v) || 0)) }));
  if (link.scope.includes('poids')) { const b = (await items(env, uid, 'config', 20)).find((x) => x.id === 'body'); out.poids = b?.weight || null; }
  if (link.scope.includes('douleurs')) out.douleurs = (await items(env, uid, 'pain', 20)).map((p) => ({ zone: ZONES[p.zone] || 'autre zone', level: Number(p.level) || 0, side: ['gauche', 'droite'].includes(p.side) ? p.side : p.side === 'deux' ? 'des deux côtés' : '', day: p.date ? day(p.date) : '', healed: !!p.healed }));
  out.semaine = await weekOf(env, link);
  return out;
}
/** La semaine en une ligne (depuis lundi) : seulement avec ce qui est partagé. */
async function weekOf(env, { uid, scope }) {
  const d = new Date(); d.setUTCHours(0, 0, 0, 0); d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7)); const from = d.getTime(), w = {};
  if (scope.includes('seances')) { const r = await q(env, 'SELECT COUNT(*) AS n, COALESCE(SUM(duration_seconds),0) AS s FROM history WHERE user_id=? AND started_at>=?', uid, from).first(); w.seances = r?.n || 0; w.minutes = Math.round((r?.s || 0) / 60); }
  if (scope.includes('blocs')) { const a = (await items(env, uid, 'ascent', 300)).filter((x) => (x.date || 0) >= from), ok = a.filter((x) => ['send', 'flash', 'onsight', 'top'].includes(x.result)); w.blocs = ok.length; w.essais = a.length; }
  return w;
}
const ZONES = { fingers: 'doigts', shoulders: 'épaules', elbows: 'coudes', wrists: 'poignets', back: 'dos', knees: 'genoux', ankles: 'chevilles', hips: 'hanches', neck: 'cou', other: 'autre zone' };
const both = (kg) => `${Math.round(kg * 10) / 10} kg (${Math.round(kg * 22.0462) / 10} lb)`;
const RES = { onsight: 'à vue', flash: 'flash', send: 'réussi', work: 'travaillé', top: 'réussi', attempt: 'essayé', fail: 'raté' };
export function coachPage(data, link, token, done) {
  const sec = (t, body) => `<h2>${esc(t)}</h2>${body}`, li = (a) => `<li>${a.map(esc).join(' · ')}</li>`;
  const parts = [];
  const w = data.semaine || {}, wk = [w.seances != null ? `${w.seances} séance${w.seances > 1 ? 's' : ''}${w.minutes ? ` (${w.minutes} min)` : ''}` : '', w.blocs != null ? `${w.blocs} bloc${w.blocs > 1 ? 's' : ''} ou voie${w.blocs > 1 ? 's' : ''} réussi${w.blocs > 1 ? 's' : ''} sur ${w.essais} noté${w.essais > 1 ? 's' : ''}` : ''].filter(Boolean);
  if (wk.length) parts.push(sec('Cette semaine', `<p>${esc(wk.join(' · '))}</p>`));
  if (data.seances) parts.push(sec('Séances', data.seances.length ? `<ul>${data.seances.map((s) => li([s.day, s.name, s.min ? s.min + ' min' : ''])).join('')}</ul>` : '<p>Rien pour l’instant.</p>'));
  if (data.blocs) parts.push(sec('Blocs et voies', data.blocs.length ? `<ul>${data.blocs.map((b) => li([b.day, b.name, b.grade, RES[b.result] || ''])).join('')}</ul>` : '<p>Rien pour l’instant.</p>'));
  if (data.tests) parts.push(sec('Tests des doigts', data.tests.length ? `<ul>${data.tests.map((t) => li([t.day, t.side === 'g' ? 'gauche' : t.side === 'd' ? 'droite' : '', t.kg ? both(t.kg) : ''])).join('')}</ul>` : '<p>Rien pour l’instant.</p>'));
  if (data.poids !== undefined) parts.push(sec('Poids', `<p>${data.poids ? esc(both(data.poids)) : 'Pas noté.'}</p>`));
  if (data.douleurs) parts.push(sec('Douleurs', data.douleurs.length ? `<ul>${data.douleurs.map((d) => li([d.day, d.zone, d.side, d.healed ? 'guéri' : d.level ? `gêne ${d.level} sur 10` : ''].filter(Boolean))).join('')}</ul>` : '<p>Aucune.</p>'));
  const refs = [...(data.seances || []).slice(0, 20).map((s) => `${s.name} · ${s.day}`), ...(data.blocs || []).slice(0, 20).map((b) => [b.name || 'Bloc', b.grade, b.day].filter(Boolean).join(' · '))].map((x) => x.slice(0, 80));
  const form = link.canWrite ? `<h2>Laisser une note</h2>${done ? '<p><b>Note envoyée.</b></p>' : ''}<form method="post" action="/coach/${esc(token)}"><label>Sous quelle séance ou quel bloc ?<br><select name="ref"><option value="">Note générale</option>${refs.map((x) => `<option>${esc(x)}</option>`).join('')}</select></label><p><label>Ta note<br><textarea name="text" rows="4" maxlength="500" required></textarea></label></p><button>Envoyer</button></form>` : '';
  return `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Carnet en lecture seule</title><style>body{font:16px/1.5 system-ui,sans-serif;max-width:40rem;margin:1rem auto;padding:0 1rem}li{margin:.3rem 0}input,textarea,select{width:100%;font:inherit}button{font:inherit;padding:.6rem 1rem}</style></head><body><h1>Carnet en lecture seule</h1><p>Tu vois seulement ce que la personne a choisi de montrer. Ce n’est pas un avis médical.</p>${parts.join('') || '<p>Rien n’est partagé pour l’instant.</p>'}${form}</body></html>`;
}
const HTML = { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' };
export async function coachPublic(request, env, url, SEC) {
  const m = url.pathname.match(/^\/coach\/([A-Za-z0-9_-]{40,64})$/), headers = { ...SEC, ...HTML };
  if (!m) return new Response('Introuvable', { status: 404, headers: SEC });
  const link = await linkOf(env, m[1]);
  if (!link) return new Response('Lien inconnu, arrêté ou expiré.', { status: 404, headers });
  let done = false;
  if (request.method === 'POST') {
    if (!link.canWrite) return new Response('Les notes ne sont pas permises.', { status: 403, headers });
    const f = await request.formData().catch(() => null), text = String(f?.get('text') || '').trim().slice(0, 500), ref = String(f?.get('ref') || '').trim().slice(0, 80);
    if (!text) return new Response('Écris une note.', { status: 400, headers });
    const n = (await q(env, 'SELECT COUNT(*) AS n FROM coach_notes WHERE user_id=?', link.uid).first())?.n || 0;
    if (n >= 200) return new Response('Trop de notes.', { status: 429, headers });
    await q(env, 'INSERT INTO coach_notes(id,user_id,ref,text,at) VALUES(?,?,?,?,?)', b64u(crypto.getRandomValues(new Uint8Array(9))), link.uid, ref, text, Date.now()).run(); done = true;
  } else if (request.method !== 'GET' && request.method !== 'HEAD') return new Response('Méthode refusée.', { status: 405, headers });
  return new Response(coachPage(await coachData(env, link), link, m[1], done), { status: 200, headers });
}
