// server/access.js — « Qui a accès à quoi » (24/12, Martin) : rôles, codes, fonctions ouvertes ou bloquées. La règle est dans
// public/access-map.js (partagée avec l'app) ; ici, l'enregistrement et la lecture. Une seule clé additive dans
// system_state (« access:v1 »). Les deux fonctions coupées par compte d'avant (assistant, partage) restent rangées
// dans global_content (kind « block ») : une seule vérité pour elles, lue et écrite aux deux endroits de l'écran.
import { ACCESS_BY_KEY, SITE_KEY, levelsFor, sanitizeAccess, accessView, blockedKeys, whoIs, activeRoles, roleIdFrom, own } from '../public/access-map.js';

export const ACCESS_KEY = 'access:v1';
/** À ajouter dans un SELECT sur « users u » : ce qu'il faut pour connaître les accès du compte sans autre requête. */
export const ACCESS_COLS = `(SELECT value FROM system_state WHERE key='${ACCESS_KEY}') AS access_json,(SELECT data_json FROM global_content WHERE kind='block' AND id=u.id AND hidden=0) AS block_json`;
const LEGACY = { ai: 'ia', share: 'share' };
const parse = (s) => { try { return JSON.parse(s || 'null'); } catch { return null; } };
const q = (env, sql, ...a) => env.DB.prepare(sql).bind(...a);
const legacyKeys = (json) => { const b = parse(json) || {}; return Object.entries(LEGACY).filter(([k]) => b[k]).map(([, key]) => key); };

/** Blocages et rôles d'un compte, d'après une ligne lue avec ACCESS_COLS. */
export function accessOf(row) {
  const cfg = sanitizeAccess(parse(row.access_json)), extra = legacyKeys(row.block_json);
  if (extra.length) cfg.userBlocks[row.id] = [...new Set([...own(cfg.userBlocks, row.id), ...extra])];
  const roles = activeRoles(cfg, row.id);
  return { blocks: blockedKeys(cfg.levels, whoIs(cfg, row.id, !!row.is_admin)), perms: [...new Set(roles.flatMap((r) => r.perms))] };
}
export async function loadAccess(env) { return sanitizeAccess(parse((await q(env, 'SELECT value FROM system_state WHERE key=?', ACCESS_KEY).first())?.value)); }
/** Lire, changer, écrire : si quelqu'un a écrit entre-temps, on recommence sur sa version (rien n'est écrasé). */
export async function changeAccess(env, fn) {
  for (let i = 0; i < 6; i++) {
    const old = (await q(env, 'SELECT value FROM system_state WHERE key=?', ACCESS_KEY).first())?.value ?? null;
    const before = sanitizeAccess(parse(old)), out = await fn(sanitizeAccess(parse(old)));
    if (out?.error) return out;
    const next = sanitizeAccess(out), text = JSON.stringify(next);
    const r = old === null ? await q(env, 'INSERT OR IGNORE INTO system_state(key,value) VALUES(?,?)', ACCESS_KEY, text).run() : await q(env, 'UPDATE system_state SET value=? WHERE key=? AND value=?', text, ACCESS_KEY, old).run();
    if (r.meta?.changes) return { before, next };
  }
  return { error: 'Quelqu’un d’autre change les accès en même temps : réessaie.', status: 409 };
}
/** Compte supprimé : plus aucune trace de lui dans les accès. */
export async function forgetAccess(env, id) {
  const cfg = await loadAccess(env), maps = ['members', 'codes', 'userBlocks', 'userAllows'];
  if (maps.some((m) => Object.hasOwn(cfg[m], id))) await changeAccess(env, (c) => { for (const m of maps) delete c[m][id]; return c; });
}
/** Ce que l'administrateur voit : les rôles, les niveaux, les exceptions et les comptes (sans e-mail ni donnée de sport). */
export async function accessAdminView(env) {
  const cfg = await loadAccess(env);
  const users = ((await q(env, 'SELECT id,username,is_admin,blocked_at FROM users ORDER BY lower(username) LIMIT 2000').all()).results || []).map((x) => ({ id: x.id, username: x.username, isAdmin: !!x.is_admin, blocked: !!x.blocked_at }));
  for (const r of (await q(env, "SELECT id,data_json FROM global_content WHERE kind='block' AND hidden=0").all()).results || []) {
    const extra = legacyKeys(r.data_json); if (extra.length) cfg.userBlocks[r.id] = [...new Set([...own(cfg.userBlocks, r.id), ...extra])];
  }
  return { ...accessView(cfg), users };
}
const bad = (error, status = 400) => ({ error, status });
/**
 * Enregistre une partie : { levels:{clé:niveau} }, { roles:[…] } (code : texte = nouveau, null = retiré, absent = gardé)
 * ou { person:{ id, roles, blocks, allows } }. tools : { hash, saveLegacy } fournis par worker.js.
 */
export async function saveAccess(env, body, { hash, saveLegacy }) {
  const b = body && typeof body === 'object' ? body : {};
  if (b.levels) {
    if (typeof b.levels !== 'object' || Array.isArray(b.levels)) return bad('Données invalides.');
    for (const [k, l] of Object.entries(b.levels)) if (!ACCESS_BY_KEY.has(k) || !levelsFor(k).some(([x]) => x === l)) return bad('Fonction ou accès inconnu.');
    return changeAccess(env, (c) => ({ ...c, levels: { ...c.levels, ...b.levels } }));
  }
  if (Array.isArray(b.roles)) {
    if (b.roles.length > 20) return bad('20 rôles au maximum.');
    for (const x of b.roles) {
      if (!String(x?.name ?? '').trim()) return bad('Donne un nom à chaque rôle.');
      if (typeof x.code === 'string' && (x.code.length < 6 || x.code.length > 200)) return bad(`Code du rôle « ${String(x.name).slice(0, 40)} » : 6 caractères au minimum.`);
    }
    const hashes = new Map();
    for (const [i, x] of b.roles.entries()) if (typeof x.code === 'string') hashes.set(i, await hash(x.code));
    return changeAccess(env, (c) => {
      const byId = new Map(c.roles.map((r) => [r.id, r])), ids = new Set();
      const roles = b.roles.map((x, i) => {
        const id = byId.has(x.id) && !ids.has(x.id) ? x.id : roleIdFrom(x.name, new Set([...ids, ...byId.keys()])), old = byId.get(id); ids.add(id);
        const r = { id, name: x.name, perms: x.perms, blocks: x.blocks, allows: x.allows, pv: old?.pv || 0, ...(old?.pw ? { pw: old.pw } : {}) };
        if (x.code === null) { delete r.pw; r.pv += 1; }
        else if (hashes.has(i)) { r.pw = hashes.get(i); r.pv += 1; } // l'ancien code ne marche plus, même pour ceux déjà entrés
        return r;
      });
      return { ...c, roles };
    });
  }
  if (b.person) {
    const { id } = b.person, t = await q(env, 'SELECT id,is_admin FROM users WHERE id=?', String(id || '')).first();
    if (!t) return bad('Compte introuvable.', 404);
    const list = (l) => (Array.isArray(l) ? l.filter((k) => typeof k === 'string') : []), blocks = list(b.person.blocks);
    if ([...blocks, ...list(b.person.allows)].some((k) => k !== SITE_KEY && !ACCESS_BY_KEY.has(k))) return bad('Fonction inconnue.');
    const err = await saveLegacy(id, Object.fromEntries(Object.entries(LEGACY).map(([k, key]) => [k, blocks.includes(key)]))); if (err) return bad(err);
    const kept = blocks.filter((k) => !Object.values(LEGACY).includes(k));
    return changeAccess(env, (c) => ({ ...c, members: { ...c.members, [id]: list(b.person.roles) }, userBlocks: { ...c.userBlocks, [id]: kept }, userAllows: { ...c.userAllows, [id]: list(b.person.allows).filter((k) => !blocks.includes(k)) } }));
  }
  return bad('Rien à enregistrer.');
}
/** Pour la personne : ses rôles, et les noms de ceux qui s'ouvrent avec un code. */
export async function myRoles(env, id) {
  const c = await loadAccess(env), given = own(c.members, id);
  return { mine: activeRoles(c, id).map((r) => ({ id: r.id, name: r.name, byCode: !given.includes(r.id) })), withCode: c.roles.filter((r) => r.pw).map((r) => ({ id: r.id, name: r.name })) };
}
/** Entrer dans un rôle : check(pw, code) compare avec l'empreinte (toujours calculée, même si le rôle n'existe pas). */
export async function enterRole(env, id, body, check) {
  const role = (await loadAccess(env)).roles.find((r) => r.id === String(body?.role || ''));
  if (!(await check(role?.pw || null, String(body?.code ?? '').slice(0, 200)))) return bad('Code incorrect.', 403);
  return changeAccess(env, (c) => ({ ...c, codes: { ...c.codes, [id]: { ...(Object.hasOwn(c.codes, id) ? c.codes[id] : {}), [role.id]: role.pv } } }));
}
export const leaveRole = (env, id, body) => changeAccess(env, (c) => { const mine = { ...(Object.hasOwn(c.codes, id) ? c.codes[id] : {}) }; delete mine[String(body?.role || '')]; return { ...c, codes: { ...c.codes, [id]: mine } }; });
