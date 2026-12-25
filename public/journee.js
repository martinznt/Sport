// journee.js — « Aujourd'hui » : la cuisine et le sport sur une seule journée (25/12/2026, idée C05).
// MÊME FICHIER dans Sport et Recettes. Lit l'agenda de l'autre site (fichier .ics), trouve ce qui se chevauche, et prépare un seul
// fichier d'agenda pour le téléphone, avec un rappel qui sonne si la personne le demande.
const MIN = 60000, JOURS = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'], p2 = (n) => String(n).padStart(2, '0');
export const cleJour = (d) => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
export const jourDe = (k) => { const [y, m, d] = String(k).split('-').map(Number); return new Date(y, m - 1, d); };
export const jourPlus = (k, n) => { const d = jourDe(k); return cleJour(new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)); };
export const heure = (d) => `${p2(d.getHours())} h ${p2(d.getMinutes())}`;

const lisible = (t) => t.replace(/\\n/gi, ' ').replace(/\\([\\;,])/g, '$1').replace(/[\u0000-\u001f]/g, ' ').trim();
/** L'instant qui montre `y-m-j h:mi` à une horloge du fuseau `zone`. Fuseau inconnu : l'heure de l'appareil. */
function dansFuseau(y, m, d, H, M, zone) {
  try {
    const but = Date.UTC(y, m - 1, d, H, M), f = new Intl.DateTimeFormat('en-US', { timeZone: zone, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' }); let t = but;
    for (let i = 0; i < 2; i++) { const p = Object.fromEntries(f.formatToParts(t).map((x) => [x.type, Number(x.value)])); t += but - Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute); }
    return new Date(t);
  } catch { return new Date(y, m - 1, d, H, M); }
}
function date(valeur, params) {
  const m = /^(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2})\d{2}(Z)?)?$/.exec(valeur.trim()); if (!m) return null; const [y, mo, d, H, M] = [m[1], m[2], m[3], m[4] || 0, m[5] || 0].map(Number), zone = /TZID="?([^";:]+)/.exec(params)?.[1];
  if (!m[4]) return { d: new Date(y, mo - 1, d), entier: true };
  return { d: m[6] ? new Date(Date.UTC(y, mo - 1, d, H, M)) : zone ? dansFuseau(y, mo, d, H, M, zone) : new Date(y, mo - 1, d, H, M), entier: false };
}
const duree = (t) => { const m = /^P(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?)?/.exec(t); return m ? ((Number(m[1]) || 0) * 1440 + (Number(m[2]) || 0) * 60 + (Number(m[3]) || 0)) * MIN : 0; };
/** Les événements d'un fichier .ics, répétitions de chaque semaine comprises, du jour `de` au jour `a` compris. Texte illisible : liste vide. */
export function lireIcs(texte, de, a) {
  const lignes = String(texte || '').slice(0, 3e6).replace(/\r?\n[ \t]/g, '').split(/\r?\n/), out = []; let e = null, dedans = 0;
  const fin = jourDe(jourPlus(a, 1)), debut = jourDe(de);
  const garder = (x, d) => { const f = x.entier ? new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1) : new Date(d.getTime() + x.duree); if (d < fin && (f > debut || (d >= debut && d <= f))) out.push({ id: `${x.uid}@${cleJour(d)}`, titre: x.titre, debut: d, fin: f, entier: x.entier }); };
  for (const l of lignes) {
    if (l === 'BEGIN:VEVENT') { e = { uid: '', titre: '', d: null, f: null, dur: null, regle: '', sauf: [] }; dedans = 0; continue; }
    if (!e) continue;
    if (l === 'END:VEVENT') {
      const x = e; e = null; if (!x.d || !x.titre || out.length > 4000) continue; const b = { uid: x.uid, titre: x.titre, entier: x.d.entier, duree: x.f ? Math.max(0, x.f.d - x.d.d) : x.dur || 0 };
      if (!/FREQ=WEEKLY/.test(x.regle)) { garder(b, x.d.d); continue; }
      const jusqua = date(/UNTIL=([0-9TZ]+)/.exec(x.regle)?.[1] || '', ''), par = /BYDAY=([A-Z,]+)/.exec(x.regle)?.[1].split(',').map((j) => JOURS.indexOf(j)) || [x.d.d.getDay()], pas = Number(/INTERVAL=(\d+)/.exec(x.regle)?.[1]) || 1, s0 = jourDe(cleJour(x.d.d)); s0.setDate(s0.getDate() - ((s0.getDay() + 6) % 7));
      for (let k = de < cleJour(x.d.d) ? cleJour(x.d.d) : jourPlus(de, -1), n = 0; k <= a && n < 800; k = jourPlus(k, 1), n++) {
        const j = jourDe(k); if (!par.includes(j.getDay()) || Math.floor(Math.round((j - s0) / 864e5) / 7) % pas || x.sauf.includes(k)) continue;
        const d = new Date(j.getFullYear(), j.getMonth(), j.getDate(), x.d.d.getHours(), x.d.d.getMinutes()); if (d < x.d.d || (jusqua && d > (jusqua.entier ? jourDe(jourPlus(cleJour(jusqua.d), 1)) : jusqua.d))) continue; garder(b, d);
      }
      continue;
    }
    if (l.startsWith('BEGIN:')) { dedans++; continue; } if (l.startsWith('END:')) { dedans--; continue; } if (dedans) continue;
    const m = /^([A-Z-]+)((?:;[^:]*)?):(.*)$/.exec(l); if (!m) continue; const [, k, p, v] = m;
    if (k === 'UID') e.uid = v.slice(0, 120); else if (k === 'SUMMARY') e.titre = lisible(v).slice(0, 140); else if (k === 'DTSTART') e.d = date(v, p); else if (k === 'DTEND') e.f = date(v, p); else if (k === 'DURATION') e.dur = duree(v); else if (k === 'RRULE') e.regle = v;
    else if (k === 'EXDATE') for (const x of v.split(',')) { const d = date(x, p); if (d) e.sauf.push(cleJour(d.d)); }
  }
  return out.sort((x, y) => x.debut - y.debut);
}
/** Ce qui se passe en même temps : paires { a, b, minutes }. Une attente (four, repos) ne prend pas les mains : pas une alerte. */
export function chevauchements(liste) {
  const l = liste.filter((e) => !e.entier && !e.attente && !e.fait && e.fin > e.debut).sort((x, y) => x.debut - y.debut), out = [];
  l.forEach((a, i) => { for (const b of l.slice(i + 1)) { if (b.debut >= a.fin) break; if (a.site !== b.site || a.site === undefined) out.push({ a, b, minutes: Math.round((Math.min(a.fin, b.fin) - b.debut) / MIN) }); } }); return out;
}
/** La première heure libre pour `minutes`, à partir de `depuis`, le même jour et avant 23 h ; sinon null. */
export function creneauLibre(liste, minutes, depuis) {
  let t = new Date(Math.ceil(depuis / (15 * MIN)) * 15 * MIN); const bout = new Date(t.getFullYear(), t.getMonth(), t.getDate(), 23, 0);
  for (const e of liste.filter((x) => !x.entier && !x.attente && !x.fait && x.fin > x.debut).sort((x, y) => x.debut - y.debut)) { if (e.fin <= t) continue; if (e.debut - t >= minutes * MIN) break; t = new Date(Math.ceil(e.fin / (15 * MIN)) * 15 * MIN); }
  return bout - t >= minutes * MIN ? t : null;
}
const plie = (l) => { const c = new TextEncoder(), out = []; let s = '', n = 0; for (const x of l) { const b = c.encode(x).length; if (n + b > 75) { out.push(s); s = ` ${x}`; n = 1 + b; } else { s += x; n += b; } } out.push(s); return out.join('\r\n'); };
const echappe = (t) => String(t ?? '').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
const local = (d) => `${d.getFullYear()}${p2(d.getMonth() + 1)}${p2(d.getDate())}T${p2(d.getHours())}${p2(d.getMinutes())}00`, jour8 = (d) => cleJour(d).replaceAll('-', '');
/** Un seul fichier d'agenda. `rappel` : minutes avant (0 : à l'heure), null : aucun rappel. Le téléphone sonne avec son propre agenda. */
export function ecrireIcs(liste, { rappel = null, nom = 'Ma journée', now = new Date() } = {}) {
  const l = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Ma journee//FR', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', `X-WR-CALNAME:${echappe(nom)}`], z = now.toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  for (const e of liste) {
    l.push('BEGIN:VEVENT', `UID:${echappe(e.id)}@ma-journee`, `DTSTAMP:${z}`, ...(e.entier ? [`DTSTART;VALUE=DATE:${jour8(e.debut)}`] : [`DTSTART:${local(e.debut)}`, `DTEND:${local(e.fin > e.debut ? e.fin : new Date(+e.debut + 5 * MIN))}`]), `SUMMARY:${echappe(e.titre)}`);
    if (rappel !== null && !e.entier) l.push('BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${echappe(e.titre)}`, `TRIGGER:-PT${Math.max(0, Math.round(rappel))}M`, 'END:VALARM'); l.push('END:VEVENT');
  }
  return [...l, 'END:VCALENDAR'].map(plie).join('\r\n') + '\r\n';
}
