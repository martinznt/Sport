// webimport.js — une page web (HTML en texte) → lignes d'exercices à relire (24/12, « import par adresse » du Livre de recettes).
// La page n'est jamais affichée ni exécutée : on n'en garde que du texte. Rien n'est inventé : seules les lignes qui donnent une dose
// (séries, répétitions, durée, distance) sont proposées, avec le nom de l'exercice écrit à côté ou juste au-dessus. Pur, sans DOM.
import { parseSessionText, parseQuickList, parseExerciseLine, sessionMinutes } from './engine.js';
import { uid, normalizeSession } from './shared.js';

const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', eacute: 'é', egrave: 'è', ecirc: 'ê', agrave: 'à', acirc: 'â', ccedil: 'ç', ocirc: 'ô', icirc: 'î', ucirc: 'û', ugrave: 'ù', euml: 'ë', iuml: 'ï', Eacute: 'É', Agrave: 'À', rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”', laquo: '«', raquo: '»', ndash: '–', mdash: '—', hellip: '…', times: '×', deg: '°', bull: '•', oelig: 'œ' };
const decode = (t) => t.replace(/&(#x?[0-9a-f]+|\w+);/gi, (m, e) => {
  if (e[0] !== '#') return ENT[e] ?? m;
  const n = /^#x/i.test(e) ? parseInt(e.slice(2), 16) : Number(e.slice(1)); return n > 31 && n < 0x110000 && !(n >= 0xd800 && n < 0xe000) ? String.fromCodePoint(n) : ' ';
});
/** Texte sans balises, en un seul passage (une page piège pleine de « < » ne ralentit rien). */
function strip(t) { let out = '', i = 0; for (;;) { const a = t.indexOf('<', i); if (a < 0) return out + t.slice(i); out += t.slice(i, a) + ' '; const b = t.indexOf('>', a); if (b < 0) return out; i = b + 1; } }
const plain = (t) => decode(strip(t)).replace(/\s+/g, ' ').trim();
const DROP = new Set(['script', 'style', 'noscript', 'template', 'svg', 'nav', 'header', 'footer', 'aside', 'form', 'iframe', 'select', 'button']);
const BLOCK = new Set(['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'li', 'tr', 'p', 'div', 'td', 'th', 'br', 'dt', 'dd', 'ul', 'ol', 'table', 'section', 'article', 'main']);
function inside(html, low, tag) { const a = low.indexOf(`<${tag}`), s = a < 0 ? -1 : low.indexOf('>', a), b = low.lastIndexOf(`</${tag}`); return s > 0 && b > s ? html.slice(s + 1, b) : ''; }
/** Texte de la page, un bloc par élément : [{ tag, text }] (h1 à h6, li, tr, p). */
export function pageBlocks(html) {
  let t = String(html || '').slice(0, 2_000_000), low = t.toLowerCase();
  for (const tag of ['main', 'article']) { const x = inside(t, low, tag); if (x.length > 600 && plain(x).length > 300) { t = x; low = t.toLowerCase(); break; } }
  const out = [], absent = new Set(); let i = 0, tag = 'p', row = false, text = '';
  const push = () => { const s = decode(text).replace(/\s+/g, ' ').trim(); if (s && s.length <= 600) out.push({ tag, text: s }); text = ''; };
  for (;;) {
    const a = t.indexOf('<', i); if (a < 0) { text += t.slice(i); break; }
    text += t.slice(i, a);
    if (low.startsWith('<!--', a)) { const e = t.indexOf('-->', a); if (e < 0) break; i = e + 3; continue; }
    const b = t.indexOf('>', a); if (b < 0) break;
    i = b + 1;
    const m = /^<(\/?)([a-z][a-z0-9]*)/.exec(low.slice(a, a + 14)); if (!m) { text += ' '; continue; }
    const name = m[2], close = !!m[1];
    if (!close && DROP.has(name) && !absent.has(name)) { const e = low.indexOf(`</${name}`, i); if (e < 0) absent.add(name); else { const g = t.indexOf('>', e); if (g < 0) break; i = g + 1; } text += ' '; continue; }
    if (!BLOCK.has(name)) { if (!/^(b|i|em|strong|span|a|u|sup|sub|small|mark)$/.test(name)) text += ' '; continue; }
    if ((name === 'td' || name === 'th') && row) { text += ' '; continue; }
    push(); if (name === 'tr') row = !close; tag = close ? 'div' : name;
  }
  push();
  return out;
}
/** Formules anglaises courantes → les mêmes en français, pour le lecteur de séances. */
const toFrench = (t) => t.replace(/(\d+)\s*sets?\s*(?:of|x|×|\*)?\s*(\d+)/gi, '$1 × $2').replace(/\breps?\b|\brepetitions?\b/gi, 'répétitions').replace(/\bseconds?\b|\bsecs?\b/gi, 's').replace(/\bminutes?\b|\bmins?\b/gi, 'min')
  .replace(/\b(?:rest|recovery)\b\s*:?/gi, 'repos').replace(/\b(?:each|per)\s+(?:side|leg|arm)\b/gi, 'par côté').replace(/\bmiles?\b/gi, 'mi');
const DOSE = /\d+\s*(?:[x×*]|s[ée]ries?|tours?|fois)\s*(?:de\s*)?\d+|\d+\s*(?:à|-|–)?\s*\d*\s*(?:r[ée]p(?:[ée]titions?|s)?\b)|(?:^|\s)\d+\s*(?:min|s|sec|secondes?|minutes?|km|m)\b/i;
const STRONG = /\d+\s*(?:[x×*]|s[ée]ries?|tours?|fois)\s*(?:de\s*)?\d+|\d+\s*r[ée]p/i;
const PART = /^(?:l[’'])?(?:échauffement|warm[ -]?up|corps de (?:la )?séance|retour au calme|cool[ -]?down|étirements?|stretching)\b/i;
const FR_PART = [[/^warm/i, 'Échauffement'], [/^cool/i, 'Retour au calme'], [/^stretch/i, 'Étirements']];
const words = (t) => (t.match(/[\p{L}]{3,}/gu) || []).length;
const NOT_NAME = /^(?:repos|s[ée]ries?|r[ée]p[ée]titions?|charge|dur[ée]e|exercices?|name|sets?|reps?|rest)\b/i;

/** → { title, lines, count } : lignes prêtes pour « Coller un texte ». */
export function pageLines(html) {
  const blocks = pageBlocks(html).map((b) => ({ ...b, text: toFrench(b.text) }));
  const h1 = blocks.find((b) => b.tag === 'h1')?.text || plain(inside(String(html || ''), String(html || '').toLowerCase(), 'title')).split(/\s[|–—-]\s/)[0];
  const lines = []; let name = '', count = 0, exercises = false;
  for (const b of blocks) {
    const t = b.text.replace(/^\d{1,2}\s*[.)]\s*/, '');
    if (b.tag === 'h1') continue;
    if (PART.test(t) && t.length < 60 && !STRONG.test(t)) { const part = FR_PART.find(([re]) => re.test(t))?.[1] || t.replace(/\s*[:(].*$/, ''); lines.push(`${part} :`); name = ''; exercises = true; const rest = t.match(/:\s*(.*\d.*)$/); if (rest && DOSE.test(rest[1]) && rest[1].length <= 120) { lines.push(rest[1]); count++; } continue; }
    const strong = STRONG.test(t), dose = strong || ((b.tag === 'li' || b.tag === 'tr') && exercises && DOSE.test(t));
    if (dose && t.length <= 160) {
      const p = parseExerciseLine(t); if (!p?.understood) continue;
      // « Squats » (titre) puis « 4 séries de 8 » : le nom vient de la ligne du dessus. Une phrase longue n'est pas un exercice.
      const bare = t.replace(/\d+[\p{L}]*|[x×*]|\b(?:séries?|répétitions?|répét?|reps?|repos|de|à|min|sec|s|par|côté|jambe|bras|chaque|kg|tours?|fois|et|entre)\b/giu, ' ');
      const own = words(bare) > 0 && !NOT_NAME.test(t.trim()); if (words(bare) > 9) continue;
      if (!own && !name) continue;
      lines.push(own ? t : `${name} ${t}`); count++; name = ''; exercises = true; continue;
    }
    if (/^h[2-6]$|^dt$/.test(b.tag) || (t.length <= 60 && b.tag !== 'p' && words(t) > 0)) name = words(t) && t.length <= 70 && !NOT_NAME.test(t) ? t.replace(/\s*:$/, '') : '';
  }
  // Une partie sans exercice dessous ne sert à rien.
  const kept = lines.filter((l, i) => !/ :$/.test(l) || (lines[i + 1] && !/ :$/.test(lines[i + 1])));
  return { title: String(h1 || '').slice(0, 100), lines: [...new Set(kept)].slice(0, 60), count: Math.min(count, 60) };
}
export function pageToSession(html) { const p = pageLines(html); return { count: p.count, text: p.count ? [p.title, ...p.lines].filter(Boolean).join('\n') : '' }; }

/** « Analyser » : le format numéroté d'abord ; sinon une ligne par exercice (« Squats 4 × 8 repos 2 min »). */
export function parseAnyText(text, source = '') {
  const r = parseSessionText(text); let session = r.session;
  if (!session) {
    const rows = String(text || '').split('\n').map((l) => l.trim()).filter(Boolean), first = rows[0] || '';
    const titled = rows.length > 1 && !/ :$|:\s*$/.test(first) && !STRONG.test(first);
    const body = (titled ? rows.slice(1) : rows).filter((l) => /:\s*$/.test(l) || parseExerciseLine(l)?.understood);
    const q = parseQuickList(body.join('\n')); if (!q.exercises.length) return r;
    const skipped = rows.length - (titled ? 1 : 0) - body.length;
    session = normalizeSession({ id: uid(), name: (titled ? first : 'Séance importée').slice(0, 100), emoji: q.exercises[0].emoji || '💪', objectives: [], notes: [], exercises: q.exercises, source: 'text', createdAt: Date.now(), updatedAt: Date.now() });
    session.durationMin = sessionMinutes(session);
    r.warnings = skipped ? [`${skipped} ligne${skipped > 1 ? 's' : ''} sans série ni durée ignorée${skipped > 1 ? 's' : ''}.`] : [];
  }
  if (source) session.notes = [...(session.notes || []), { title: 'Source', text: source }];
  return { session, warnings: r.warnings };
}
