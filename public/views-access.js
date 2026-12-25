// views-access.js — Administration › Personnes et accès › « Qui a accès à quoi » (24/12, Martin ; même page que le Livre de
// recettes) : toutes les fonctions du site au même endroit, vues de trois façons (fonctions, rôles, personnes). Chaque
// choix est enregistré dès qu'on le touche. Le serveur vérifie tout (server/access.js).
// Et « Mes rôles » (Paramètres › Mon compte) : entrer dans un rôle avec son code.
import { h, raw, toast, openSheet, closeSheet, ask, skeleton, chip, tag } from './ui.js';
import { S, ACT, CHG, INPUT, SUBMIT, api, render, ls, accountToken, accountMatches, lireUneFois } from './state.js';
import { ACCESS_GROUPS, ACCESS_BY_KEY, SITE_KEY, ROLE_PERMS, defaultLevel, levelsFor, decideFull, siteClosed, whoIs, own, blockedKeys } from './access-map.js';
import { setAccess, previewStart, previewStop } from './access.js';

const VIEWS = [['fonction', 'Fonctions'], ['role', 'Rôles'], ['personne', 'Personnes']];
const STATES = [['', 'Comme tout le monde'], ['oui', 'Ouverte'], ['non', 'Bloquée']];
const SITE = { key: SITE_KEY, name: 'Le site entier', what: 'Bloqué : la personne se connecte, mais ne voit plus rien du site.' };
const A = () => (S.admin.acces ||= { view: 'fonction' });
const offline = (e) => (e.offline ? 'Connexion requise.' : e.message);
const shows = () => S.tab === 'settings' && S.sub.settings === 'acces';

async function load() {
  const token = accountToken(), a = A();
  try { const r = await api('GET', '/api/admin/acces'); if (!accountMatches(token)) return; a.data = r; a.error = ''; } catch (e) { if (!accountMatches(token)) return; a.error = offline(e); }
  if (shows()) render();
}
/** Une écriture à la fois ; en cas de refus, on relit ce qui est vraiment enregistré. */
let queue = Promise.resolve();
function save(body, done) {
  const token = accountToken();
  return (queue = queue.then(async () => {
    if (!accountMatches(token)) return false;
    try { const r = await api('PUT', '/api/admin/acces', typeof body === 'function' ? body() : body); if (!accountMatches(token)) return false; A().data = r; if (shows()) render(); if (S.admin.accDraw) S.admin.accDraw(); toast(done); return true; }
    catch (e) { toast(offline(e), 5000, 'bad'); await load(); return false; }
  }));
}
const roleOf = (id) => A().data.roles.find((r) => r.id === id);
const plain = (r) => ({ id: r.id, name: r.name, perms: r.perms, blocks: r.blocks, allows: r.allows });
const change = (x, key, st) => ({ blocks: [...x.blocks.filter((k) => k !== key), ...(st === 'non' ? [key] : [])], allows: [...x.allows.filter((k) => k !== key), ...(st === 'oui' ? [key] : [])] });
const saveRole = (id, next, done = 'Rôle enregistré') => save(() => ({ roles: A().data.roles.map((r) => (r.id === id ? { ...plain(r), ...(typeof next === 'function' ? next(r) : next) } : plain(r))) }), done);
const personOf = (d, id) => ({ id, roles: own(d.members, id), blocks: own(d.userBlocks, id), allows: own(d.userAllows, id) });
const savePerson = (id, next, done = 'Personne enregistrée') => save(() => { const p = personOf(A().data, id); return { person: { ...p, ...next(p) } }; }, done);

const stateOf = (x, key) => (x.blocks.includes(key) ? 'non' : x.allows.includes(key) ? 'oui' : '');
const select = (value, label, attrs, names) => h`<select class="acc-sel${value === 'non' ? ' is-non' : value === 'oui' ? ' is-oui' : ''}" aria-label="${label}" ${raw(attrs)}>${names.map(([k, n]) => h`<option value="${k}" ${k === value ? 'selected' : ''}>${n}</option>`)}</select>`;
const row = (it, side, note = '') => h`<div class="acc-row${it.parent ? ' is-sub' : ''}" data-acc="${it.key}"><div class="acc-txt"><b>${it.name}</b><small>${it.what}</small>${note}</div><div class="acc-side">${side}</div></div>`;
const groups = (fn) => ACCESS_GROUPS.map((g) => h`<section class="acc-group" data-acc-group="${g.id}"><h3>${g.title}</h3>${g.items.map(fn)}</section>`);
const verdict = (d, it, who) => {
  const v = it.key === SITE_KEY ? (siteClosed(who) ? { ok: false, why: 'Le site est fermé' } : { ok: true, why: 'Le site est ouvert' }) : decideFull(d.levels, it.key, who);
  return h`<small class="acc-verdict ${v.ok ? 'is-ok' : 'is-ko'}" data-acc-verdict="${v.ok ? 'oui' : 'non'}">${v.ok ? '✓' : '🔒'} ${v.why}</small>`;
};

function byFeature(d) {
  return h`<p class="small muted">Choisis qui peut utiliser chaque fonction. Le bouton 👥 l’ouvre ou la bloque pour un rôle ou une personne.</p>${groups((it) => {
    const ex = [...d.roles.map((r) => [r.name, stateOf(r, it.key)]), ...d.users.map((u) => [u.username, stateOf(personOf(d, u.id), it.key)])].filter(([, s]) => s);
    return row(it, h`${select(d.levels[it.key] || defaultLevel(it.key), `Qui a accès à : ${it.name}`, `data-change="accLevel" data-id="${it.key}"`, levelsFor(it.key))}<button type="button" class="btn sm acc-more" data-act="accExcept" data-id="${it.key}" aria-label="Exceptions pour : ${it.name}">👥${ex.length ? ` ${ex.length}` : ''}</button>`,
      ex.length ? h`<small class="acc-ex" data-acc-ex="${it.key}">${ex.map(([n, s]) => `${n} : ${s === 'oui' ? 'ouverte' : 'bloquée'}`).join(' · ')}</small>` : '');
  })}`;
}
function byRole(d) {
  const add = h`<button type="button" class="btn" data-act="accRoleEdit" data-id="">＋ Créer un rôle</button>`;
  if (!d.roles.length) return h`<p class="small muted">Aucun rôle pour l’instant. Un rôle ouvre ou bloque des fonctions pour plusieurs personnes à la fois (« Modérateurs », « Enfants »…), avec un code pour y entrer si tu veux.</p>${add}`;
  const r = roleOf(A().role) || d.roles[0], who = { admin: false, guest: false, blocks: new Set(), allows: new Set(), roles: [r] };
  const people = d.users.filter((u) => own(d.members, u.id).includes(r.id)).map((u) => u.username), entered = d.users.filter((u) => d.codes[u.id]?.[r.id] === r.pv).map((u) => u.username);
  const line = (it) => row(it, select(stateOf(r, it.key), `${it.name}, pour le rôle ${r.name}`, `data-change="accRole" data-id="${it.key}" data-role="${r.id}"`, STATES), verdict(d, it, who));
  return h`<div class="chips" role="group" aria-label="Rôle">${d.roles.map((x) => chip(x.id === r.id, x.name, `data-act="accPickRole" data-id="${x.id}"`))}</div>
    <div class="card flat stack"><div class="row between wrapf"><b>${r.name}</b><button type="button" class="btn sm" data-act="accRoleEdit" data-id="${r.id}">✏️ Nom, code et droits</button></div>
      <p class="small">${people.length ? `Donné à : ${people.join(', ')}.` : 'Donné à personne pour l’instant (vue « Personnes »).'} ${r.hasCode ? `Un code permet d’y entrer${entered.length ? ` : ${entered.join(', ')}` : ''}.` : 'Pas de code.'}</p>
      ${r.perms.length ? h`<p class="small">Administration : ${r.perms.map((k) => ROLE_PERMS.find((p) => p[0] === k)[1]).join(', ')}.</p>` : ''}</div>
    ${add}<section class="acc-group"><h3>Tout le site</h3>${line(SITE)}</section>${groups(line)}`;
}
function byPerson(d) {
  const q = (A().q || '').toLowerCase(), u = d.users.find((x) => x.id === A().person) || d.users[0];
  if (!u) return h`<p class="small muted">Aucun compte pour l’instant.</p>`;
  const p = personOf(d, u.id), who = whoIs(d, u.id, u.isAdmin), codes = d.codes[u.id] || {};
  const line = (it) => row(it, select(stateOf(p, it.key), `${it.name}, pour ${u.username}`, `data-change="accPerson" data-id="${it.key}" data-user="${u.id}"`, [['', 'Selon ses rôles'], ...STATES.slice(1)]), verdict(d, it, who));
  return h`${d.users.length > 8 ? h`<input type="search" data-input="accQ" value="${A().q || ''}" placeholder="🔎 Chercher un pseudo" aria-label="Chercher une personne">` : ''}
    <label>Personne<select data-change="accPickPerson" id="acc-person">${d.users.map((x) => h`<option value="${x.id}" ${x.id === u.id ? 'selected' : ''} ${q && !x.username.toLowerCase().includes(q) ? 'hidden' : ''}>${x.username}${x.isAdmin ? ' (administrateur)' : ''}</option>`)}</select></label>
    ${u.id !== S.user?.id ? h`<div data-choice-group="voir-comme"><button class="btn sm" data-act="viewAsStart" data-user="${u.id}">👁 Voir les écrans comme ${u.username}</button><p class="tiny muted">Tu vois ce qu’il peut ou ne peut pas ouvrir. Aucune de ses données n’est lue : tu gardes les tiennes. Un bandeau en haut permet de revenir.</p></div>` : ''}
    ${u.blocked ? h`<p class="small warn-t">Ce compte est bloqué : il ne peut pas se connecter.</p>` : ''}
    <p class="small muted">${u.isAdmin ? 'Un administrateur a toujours accès à tout, sauf à ce qui est fermé pour tout le monde.' : 'Bloquer son accès, changer son mot de passe ou son pseudo : sur sa carte.'} <button type="button" class="btn sm ghost" data-act="setSub" data-id="users">👥 Voir les comptes</button></p>
    <section class="acc-group"><h3>Ses rôles</h3>${d.roles.length ? h`<div class="chkgrid">${d.roles.map((r) => h`<label class="chk"><input type="checkbox" data-change="accGive" data-id="${r.id}" data-user="${u.id}" ${p.roles.includes(r.id) ? 'checked' : ''}> ${r.name}${codes[r.id] === r.pv && r.hasCode ? h` ${tag('entré avec le code')}` : ''}</label>`)}</div>` : h`<p class="small muted">Aucun rôle créé pour l’instant (vue « Rôles »).</p>`}</section>
    <section class="acc-group"><h3>Tout le site</h3>${line(SITE)}</section>${groups(line)}`;
}
export function vAccess() {
  const a = A(), d = a.data;
  if (!d && !a.error) lireUneFois(load);
  return h`<p class="small muted pagehelp">Chaque choix est enregistré tout de suite. Rien n’est jamais effacé : rouvrir une fonction la rend comme avant.</p>
    <div class="acc" data-access-map>${a.error ? h`<p class="err small">${a.error}</p><button class="btn" data-act="accReload">Réessayer</button>` : !d ? skeleton(3) : h`
    <div class="seg acc-views" role="group" aria-label="Voir les accès">${VIEWS.map(([k, n]) => h`<button type="button" class="${k === a.view ? 'on' : ''}" aria-pressed="${k === a.view}" data-act="accView" data-id="${k}">${n}</button>`)}</div>
    ${a.view === 'fonction' ? byFeature(d) : a.view === 'role' ? byRole(d) : byPerson(d)}`}</div>`;
}
ACT.viewAsStart = (el) => {
  const d = A().data, u = d?.users.find((x) => x.id === el.dataset.user); if (!u) return;
  previewStart(u.username, blockedKeys(d.levels, whoIs(d, u.id, u.isAdmin))); location.hash = '#/home'; render(); toast(`Tu vois maintenant les écrans de ${u.username}.`);
};
ACT.viewAsStop = () => { previewStop(); render(); toast('Retour à ton compte.'); };
ACT.accReload = () => { A().error = ''; A().data = null; render(); };
ACT.accView = (el) => { A().view = el.dataset.id; render(); };
ACT.accPickRole = (el) => { A().role = el.dataset.id; render(); };
CHG.accPickPerson = (el) => { A().person = el.value; render(); };
INPUT.accQ = (el) => { A().q = el.value; const q = el.value.toLowerCase(), first = A().data.users.find((u) => u.username.toLowerCase().includes(q)); const sel = document.getElementById('acc-person'); if (sel) for (const o of sel.options) o.hidden = !o.textContent.toLowerCase().includes(q); if (q && first && first.id !== A().person) { A().person = first.id; clearTimeout(INPUT.accQ.t); INPUT.accQ.t = setTimeout(() => { render(); const i = document.querySelector('input[data-input=accQ]'); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } }, 300); } };
CHG.accLevel = (el) => save({ levels: { [el.dataset.id]: el.value } }, `« ${ACCESS_BY_KEY.get(el.dataset.id).name} » : enregistré`);
CHG.accRole = (el) => { const { id: key, role } = el.dataset, st = el.value; saveRole(role, (r) => change(r, key, st)); };
CHG.accPerson = (el) => { const { id: key, user } = el.dataset, st = el.value; savePerson(user, (p) => change(p, key, st)); };
CHG.accGive = (el) => { const { id, user } = el.dataset, on = el.checked; savePerson(user, (p) => ({ roles: on ? [...p.roles, id] : p.roles.filter((x) => x !== id) }), 'Rôles enregistrés'); };

/** Exceptions d'une fonction : chaque rôle et chaque personne, au même endroit. */
ACT.accExcept = (el) => {
  const it = ACCESS_BY_KEY.get(el.dataset.id), names = [['', 'Règle générale'], ...STATES.slice(1)];
  const line = (name, x, attrs) => h`<div class="acc-row"><div class="acc-txt"><b>${name}</b></div><div class="acc-side">${select(stateOf(x, it.key), `${it.name}, pour ${name}`, `${attrs} data-id="${it.key}"`, names)}</div></div>`;
  const draw = () => { const d = A().data; openSheet(h`<div class="stack acc" data-acc-sheet="${it.key}"><h2 style="margin:0">${it.name}</h2><p class="small muted">${it.what}</p>
    <h3>Rôles</h3>${d.roles.length ? d.roles.map((r) => line(r.name, r, `data-change="accRole" data-role="${r.id}"`)) : h`<p class="small muted">Aucun rôle pour l’instant : crée-en un dans la vue « Rôles ».</p>`}
    <h3>Personnes</h3>${d.users.filter((u) => !u.isAdmin).map((u) => line(u.username, personOf(d, u.id), `data-change="accPerson" data-user="${u.id}"`))}
    <button class="btn" data-act="closeSheet">Fermer</button></div>`); };
  S.admin.accDraw = () => { if (document.querySelector(`#sheet [data-acc-sheet="${it.key}"]`)) draw(); else S.admin.accDraw = null; };
  draw();
};
/** Créer ou changer un rôle : nom, droits d'administration, code. */
ACT.accRoleEdit = (el) => {
  const r = roleOf(el.dataset.id);
  openSheet(h`<form class="stack" data-submit="accRoleSave" autocomplete="off"><input type="hidden" name="id" value="${r?.id || ''}"><h2 style="margin:0">${r ? `Rôle « ${r.name} »` : 'Créer un rôle'}</h2>
    <label>Nom du rôle<input name="name" maxlength="40" required value="${r?.name || ''}" placeholder="Modérateurs, Enfants, Amis…"></label>
    <label>Code pour entrer dans le rôle (facultatif)<input type="text" name="code" minlength="6" maxlength="200" autocomplete="off" spellcheck="false" placeholder="${r?.hasCode ? 'Un code existe : écris-en un nouveau pour le changer' : '6 caractères au minimum'}"></label>
    <p class="tiny muted">La personne l’écrit dans Paramètres › Mon compte. Changer le code fait sortir ceux qui étaient entrés avec l’ancien.</p>
    ${r?.hasCode ? h`<label class="chk"><input type="checkbox" name="noCode"> Retirer le code</label>` : ''}
    <fieldset class="stack"><legend>Droits d’administration</legend>${ROLE_PERMS.map(([k, n, w]) => h`<label class="chk"><input type="checkbox" name="perm" value="${k}" ${r?.perms.includes(k) ? 'checked' : ''}> <span><b>${n}</b><br><small class="muted">${w}</small></span></label>`)}</fieldset>
    <button class="btn pri" type="submit">${r ? 'Enregistrer' : 'Créer le rôle'}</button>${r ? h`<button class="btn danger" type="button" data-act="accRoleDel" data-id="${r.id}">Supprimer ce rôle</button>` : ''}<button class="btn ghost" type="button" data-act="closeSheet">Annuler</button></form>`);
};
SUBMIT.accRoleSave = async (f) => {
  const v = new FormData(f), id = v.get('id'), code = String(v.get('code') || ''), next = { name: String(v.get('name') || '').trim(), perms: v.getAll('perm'), ...(v.get('noCode') ? { code: null } : code ? { code } : {}) };
  if (!next.name) { toast('Donne un nom au rôle.', 4000, 'bad'); return; }
  const before = new Set(A().data.roles.map((r) => r.id));
  const ok = id ? await saveRole(id, next) : await save(() => ({ roles: [...A().data.roles.map(plain), { ...next, blocks: [], allows: [] }] }), 'Rôle créé');
  if (!ok) return;
  if (!id) A().role = A().data.roles.find((r) => !before.has(r.id))?.id;
  closeSheet(); render();
};
ACT.accRoleDel = async (el) => {
  const r = roleOf(el.dataset.id); if (!r || !(await ask(`Supprimer le rôle « ${r.name} » ?`, { ok: 'Supprimer', danger: true, detail: 'Les personnes gardent leur compte et leurs données ; elles perdent seulement ce que ce rôle ouvrait ou bloquait.' }))) return;
  if (await save(() => ({ roles: A().data.roles.filter((x) => x.id !== r.id).map(plain) }), 'Rôle supprimé')) closeSheet();
};

/* ───────── Paramètres › Mon compte : mes rôles ───────── */
async function refreshMe() {
  const token = accountToken(), r = await api('GET', '/api/auth/me'); if (!accountMatches(token)) return;
  S.user = r.user; ls.set('sea:user', { id: r.user.id, username: r.user.username, isAdmin: !!r.user.isAdmin, roles: r.user.roles || [] }); setAccess(r.user.id, r.user.blocks); render();
}
ACT.accessCheck = async () => { try { await refreshMe(); toast('Vérifié'); } catch (e) { toast(offline(e), 4000, 'bad'); } };
async function loadMine() { const id = S.user?.id; try { const r = await api('GET', '/api/roles'); if (S.user?.id !== id) return; S.myRoles = { id, ...r }; } catch { S.myRoles = { id, mine: [], withCode: [] }; } if (S.tab === 'settings' && S.sub.settings === 'account') render(); }
/** Montrée seulement s'il existe un rôle à moi ou un rôle à code. */
export function myRolesCard() {
  if (S.user.guest) return '';
  if (S.myRoles?.id !== S.user.id) { lireUneFois(loadMine); return ''; }
  const { mine, withCode } = S.myRoles, left = withCode.filter((r) => !mine.some((x) => x.id === r.id));
  if (!mine.length && !left.length) return '';
  return h`<div class="card stack" data-my-roles><h3>🔑 Mes rôles</h3>${mine.map((r) => h`<div class="row between"><b>${r.name}</b>${r.byCode ? h`<button class="btn sm" data-act="roleLeave" data-id="${r.id}">Quitter</button>` : h`<span class="tiny muted">donné par l’administrateur</span>`}</div>`)}
    ${left.length ? h`<form class="stack" data-submit="roleEnter" autocomplete="off"><label>Entrer dans un rôle<select name="role">${left.map((r) => h`<option value="${r.id}">${r.name}</option>`)}</select></label>
      <label>Son code<input type="password" name="code" required maxlength="200" autocomplete="off"></label><button class="btn" type="submit">Entrer</button></form>` : ''}</div>`;
}
SUBMIT.roleEnter = async (f) => {
  const v = new FormData(f), body = { role: v.get('role'), code: String(v.get('code') || '') }; f.reset(); // le code ne reste pas dans la page
  try { S.myRoles = { id: S.user.id, ...await api('POST', '/api/roles/enter', body) }; await refreshMe(); toast('Rôle ouvert'); } catch (e) { toast(offline(e), 5000, 'bad'); }
};
ACT.roleLeave = async (el) => { try { S.myRoles = { id: S.user.id, ...await api('POST', '/api/roles/leave', { role: el.dataset.id }) }; await refreshMe(); toast('Rôle quitté'); } catch (e) { toast(offline(e), 5000, 'bad'); } };
