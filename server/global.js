// global.js — contenu de l'app modifié par un administrateur pour tous les comptes : exercices, séances prêtes,
// intentions par sport, formats de séance. Règles pures (validation) ; les routes sont dans worker.js.
// Rien n'est pris tel quel : chaque champ est vérifié, borné, et les champs inconnus sont ignorés.
import { normalizeEx } from '../public/shared.js';
import { cleanParts } from '../public/format.js';

import { cleanAppearance } from '../public/appeardef.js';
import { isAlertText } from '../public/site-adds.js';
export const KINDS = ['exercise', 'catalog', 'intent', 'format', 'grading', 'style', 'text', 'announce', 'layout', 'faq', 'source', 'hint', 'appicon', 'defaults', 'block', 'tabs'];
export const ID_OK = /^[\w-]{1,64}$/;
const str = (v, n) => String(v ?? '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, n);
const strs = (a, n, len) => (Array.isArray(a) ? a.map((x) => str(x, len)).filter(Boolean).slice(0, n) : []);
const ids = (a, n) => (Array.isArray(a) ? [...new Set(a.map((x) => String(x ?? '')).filter((x) => /^[\w:.-]{1,60}$/.test(x)))].slice(0, n) : []);
const int = (v, min, max, d) => { const x = Math.round(Number(v)); return Number.isFinite(x) ? Math.min(max, Math.max(min, x)) : d; };
function caps(o) { const out = {}; if (!o || typeof o !== 'object') return out; for (const [k, v] of Object.entries(o).slice(0, 10)) { const w = Number(v); if (/^[\w:.-]{1,60}$/.test(k) && w > 0) out[k] = Math.min(1, Math.round(w * 100) / 100); } return out; }

/** Données d'un élément global, nettoyées selon leur type. Retourne null si c'est inutilisable. */
export function cleanGlobal(kind, d) {
  if (!d || typeof d !== 'object') return null;
  if (kind === 'exercise') {
    const e = normalizeEx({ ...d, name: d.name || 'Exercice' });
    const name = str(d.name, 80); if (!name) return null;
    return { name, emoji: str(d.emoji, 8) || '💪', mode: e.mode, sets: e.sets, repsMin: e.repsMin, repsMax: e.repsMax, secMin: e.secMin, secMax: e.secMax, rest: e.rest, perSide: e.perSide, unit: e.unit,
      cues: strs(d.cues, 8, 200), bad: strs(d.bad, 6, 200), why: str(d.why, 240), what: str(d.what, 240), start: str(d.start, 300), loadHow: str(d.loadHow, 300), easier: str(d.easier, 300), harder: str(d.harder, 300), group: str(d.group, 20), acts: ids(d.acts, 8), needs: ids(d.needs, 8), caps: caps(d.caps), intensity: ['low', 'mod', 'high'].includes(d.intensity) ? d.intensity : '' };
  }
  if (kind === 'catalog') {
    const name = str(d.name, 80); if (!name) return null;
    const ex = (Array.isArray(d.ex) ? d.ex : []).slice(0, 24).map((x) => ({ libId: str(x?.libId, 60), sets: int(x?.sets, 1, 20, 3), amount: int(x?.amount, 1, 7200, 10), rest: int(x?.rest, 0, 3600, 60), block: ['warmup', 'main', 'cool'].includes(x?.block) ? x.block : '' })).filter((x) => /^[\w-]{1,60}$/.test(x.libId));
    if (!ex.length) return null;
    return { name, emoji: str(d.emoji, 8) || '🗂', activity: str(d.activity, 40), level: int(d.level, 0, 2, 0), minutes: int(d.minutes, 5, 300, 30), goals: ids(d.goals, 8), works: ids(d.works, 8),
      why: str(d.why, 400), tips: strs(d.tips, 5, 200), sources: ids(d.sources, 6), ex };
  }
  if (kind === 'intent') {
    const label = str(d.label, 60); if (!label) return null;
    return { label, emoji: str(d.emoji, 8) || '🧭', activityId: str(d.activityId, 40), caps: caps(d.caps) };
  }
  if (kind === 'grading') {
    const name = str(d.name, 60); if (!name) return null;
    const levels = (Array.isArray(d.levels) ? d.levels : []).slice(0, 60).map((l, i) => ({ id: /^[\w-]{1,40}$/.test(String(l?.id || '')) ? String(l.id) : 'l' + i, label: str(l?.label, 30), color: /^#[0-9a-f]{6}$/i.test(String(l?.color || '')) ? l.color : '', order: int(l?.order ?? i, 0, 999, i) })).filter((l) => l.label);
    if (!levels.length) return null;
    const lvIds = new Set(levels.map((l) => l.id));
    const maps = (Array.isArray(d.maps) ? d.maps : []).slice(0, 150).map((m) => ({ levelId: String(m?.levelId || ''), ref: str(m?.ref, 40), refLevel: str(m?.refLevel, 40) })).filter((m) => lvIds.has(m.levelId) && /^[\w-]{1,40}$/.test(m.ref) && m.refLevel);
    return { name, activity: ['bloc', 'voie', 'autre'].includes(d.activity) ? d.activity : 'bloc', kind: ['ordered', 'colors', 'numeric'].includes(d.kind) ? d.kind : 'ordered', levels, maps };
  }
  if (kind === 'style') {
    const label = str(d.label, 40); if (!label) return null;
    return { label, activity: str(d.activity, 40) };
  }
  if (kind === 'text') { // un texte de l'app réécrit par un administrateur (même texte d'origine → même remplacement)
    const from = str(d.from, 300), to = str(d.to, 300); return from && to && !(isAlertText(from) && !isAlertText(to)) ? { from, to } : null; // un rappel de santé se reformule, il ne s'efface pas
  }
  if (kind === 'announce') { // annonce ou note de mise à jour écrite dans l'app
    const title = str(d.title, 100), body = str(d.body, 1200); if (!title) return null;
    // 8.30 : bandeau en haut de l'app (message de maintenance), jusqu'à une date (0 = jusqu'à ce qu'on le retire).
    const until = Number.isFinite(Number(d.until)) ? Math.max(0, Math.min(Number(d.until), 9e15)) : 0;
    return { title, body, update: !!d.update, emoji: str(d.emoji, 8) || (d.update ? '🆕' : d.banner ? '🛠️' : '📣'), ...(d.banner ? { banner: true, until } : {}) };
  }
  if (kind === 'defaults') { // S8 : réglages des nouveaux comptes (liste fermée ; revérifiés par cleanSettings à l'inscription)
    const s = d.settings && typeof d.settings === 'object' ? d.settings : {}, out = {};
    for (const k of ['sound', 'vibration', 'voice', 'keepAwake', 'handsFree', 'autoWarm', 'season', 'bigMode', 'showLayEdit', 'mots', 'twoUnits', 'goalLine', 'redMode', 'platesLb']) if (k in s) out[k] = !!s[k];
    if (['bip', 'cloche', 'bois', 'doux'].includes(s.soundStyle)) out.soundStyle = s.soundStyle;
    if (['aucun', 'bip', 'cloche', 'bois', 'doux'].includes(s.notifSound)) out.notifSound = s.notifSound;
    if (['simple', 'advanced'].includes(s.interfaceMode)) out.interfaceMode = s.interfaceMode;
    if ('volume' in s) out.volume = int(s.volume, 0, 100, 60);
    if (['full', 'light', 'none'].includes(s.helpLevel)) out.helpLevel = s.helpLevel;
    if (['metric', 'imperial'].includes(s.units)) out.units = s.units;
    if (['pace', 'speed'].includes(s.pace)) out.pace = s.pace;
    if ('defaultMinutes' in s) out.defaultMinutes = int(s.defaultMinutes, 5, 300, 30);
    if ('defaultRest' in s) out.defaultRest = int(s.defaultRest, 0, 600, 60);
    const appearance = cleanAppearance(d.appearance);
    return { settings: out, ...(Object.keys(appearance).length ? { appearance } : {}), ...(d.langEn ? { langEn: true } : {}) }; // langEn : l'anglais (bêta) est proposé à tous, coupé par défaut
  }
  if (kind === 'tabs') { // 11/12 soir : barre du bas pour tous (ordre, noms, icônes) ; les 4 onglets restent toujours présents
    const IDS = ['home', 'library', 'progress', 'profile'], order = ids(d.order, 4).filter((x) => IDS.includes(x));
    const labels = {}, icons = {};
    for (const k of IDS) { const l = str(d.labels?.[k], 16); if (l) labels[k] = l; const ic = str(d.icons?.[k], 8); if (ic) icons[k] = ic; }
    return { order: [...order, ...IDS.filter((x) => !order.includes(x))], labels, icons };
  }
  if (kind === 'block') return { ai: !!d.ai, share: !!d.share }; // S8 : fonctions coupées pour un compte (id = identifiant du compte)
  if (kind === 'appicon') return { appIcon: /^[a-z]{2,12}$/.test(String(d.appIcon || '')) ? String(d.appIcon) : 'gold' }; // icône de l'app pour tous (Administration)
  if (kind === 'layout') { // mise en page de base pour tous, et fonctions masquées pour tous (validées côté app par layout.js)
    // « zones » (ordre des cartes de toutes les pages, choisi au crayon) a sa propre place : plus longue, et jamais poussée dehors par les autres pages
    const pages = {}; for (const [k, v] of [...(d.pages?.zones ? [['zones', d.pages.zones]] : []), ...Object.entries(d.pages || {}).filter(([k]) => k !== 'zones').slice(0, 200)]) if (/^\w{1,20}$/.test(k) && Array.isArray(v)) pages[k] = v.slice(k === 'zones' ? -400 : 0, k === 'zones' ? undefined : 300).map((e) => ({ id: str(e?.id, 30), as: ['big', 'icon', 'off', 'fold'].includes(e?.as) ? e.as : 'off', color: /^#[0-9a-f]{6}$/i.test(String(e?.color || '')) ? e.color : '', name: str(String(e?.name || '').replace(/[<>\u0000-\u001f]/g, ''), 60) })).filter((e) => /^[\w-]{1,30}$/.test(e.id));
    const off = {}; for (const [k, v] of Object.entries(d.off || {}).slice(0, 200)) if (/^\w{1,20}$/.test(k) && Array.isArray(v)) off[k] = v.slice(0, 300).map((x) => str(x, 30)).filter((x) => /^[\w-]{1,30}$/.test(x));
    return { pages, off };
  }
  if (kind === 'hint') { // raccourci contextuel ajouté par un administrateur : sur telle page, mène à telle autre
    const route = (v) => (/^(home|progress|library|profile|settings)\/[\w-]{0,40}$/.test(String(v || '')) ? String(v) : '');
    const where = route(d.where), go = route(d.go), text = str(d.text, 120);
    return where && go && text ? { where, go, text, icon: str(d.icon, 8) || '💡', back: str(d.back, 60) || 'Retour' } : null;
  }
  if (kind === 'faq') { const q = str(d.q, 200), a = str(d.a, 1500); return q && a ? { q, a, order: int(d.order, 0, 999, 100) } : null; }
  if (kind === 'source') {
    const title = str(d.title, 300), url = str(d.url, 400); if (!title || !/^https:\/\/[^\s]+$/.test(url)) return null;
    return { title, authors: str(d.authors, 200), year: int(d.year, 1900, 2100, 2020), journal: str(d.journal, 200), url, key: str(d.key, 600) };
  }
  if (kind === 'format') {
    const name = str(d.name, 40), parts = cleanParts(d.parts); if (!name || !parts.length) return null;
    return { name, parts };
  }
  return null;
}
