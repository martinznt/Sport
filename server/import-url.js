// server/import-url.js — lire UNE page web publique à partir de son adresse (24/12, repris du Livre de recettes : src/import-url.js).
// Le serveur télécharge la page et la renvoie en texte ; rien n'est exécuté, enregistré ni copié (aucune image). Le navigateur y
// cherche ensuite les lignes d'exercices (public/webimport.js), que la personne relit et corrige avant d'enregistrer.
// Gardes : https et port 443 seulement, aucun identifiant ni adresse IP écrite, nom résolu vers des adresses PUBLIQUES seulement,
// 3 redirections au plus revérifiées à chaque saut, 2 Mo et 8 s au plus, texte ou HTML seulement, aucun cookie transmis, 20 par heure.
// Limite connue : un nom qui change de réponse entre la vérification et la lecture ne peut pas être exclu par un Worker ;
// Cloudflare refuse déjà de joindre ses propres réseaux privés.

export const MAX_BYTES = 2_000_000;
export const TIMEOUT_MS = 8000;
export const MAX_REDIRECTS = 3;
export const PER_HOUR = 20;

export class UrlError extends Error {
  constructor(code, message) { super(message); this.name = 'UrlError'; this.code = code; }
}
const bad = (code, message) => new UrlError(code, message);

const v4 = (s) => { const m = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(s); if (!m) return null; const p = m.slice(1).map(Number); return p.every((x) => x <= 255) ? p : null; };
/** Adresse IPv4 privée, réservée, de boucle, de liaison locale, de partage, multicast ou de documentation. */
export function privateV4(p) {
  const n = ((p[0] << 24) | (p[1] << 16) | (p[2] << 8) | p[3]) >>> 0;
  const nets = [['0.0.0.0', 8], ['10.0.0.0', 8], ['100.64.0.0', 10], ['127.0.0.0', 8], ['169.254.0.0', 16], ['172.16.0.0', 12], ['192.0.0.0', 24], ['192.0.2.0', 24], ['192.88.99.0', 24], ['192.168.0.0', 16], ['198.18.0.0', 15], ['198.51.100.0', 24], ['203.0.113.0', 24], ['224.0.0.0', 4], ['240.0.0.0', 4]];
  for (const [base, bits] of nets) { const b = base.split('.').map(Number); const bn = ((b[0] << 24) | (b[1] << 16) | (b[2] << 8) | b[3]) >>> 0; const mask = bits === 0 ? 0 : (~0 << (32 - bits)) >>> 0; if ((n & mask) === (bn & mask)) return true; }
  return false;
}
/** Adresse IPv6 non publique : boucle, non spécifiée, locale unique, liaison locale, multicast, v4 incluse (mappée ou compatible), documentation, NAT64. */
export function privateV6(addr) {
  let a = String(addr).toLowerCase().replace(/^\[|\]$/g, '').split('%')[0];
  if (!a.includes(':')) return true;
  const dotted = /(\d+\.\d+\.\d+\.\d+)$/.exec(a);
  if (dotted) { const q = v4(dotted[1]); if (!q) return true; a = a.replace(dotted[1], `${((q[0] << 8) | q[1]).toString(16)}:${((q[2] << 8) | q[3]).toString(16)}`); }
  const halves = a.split('::');
  if (halves.length > 2) return true;
  const head = halves[0] ? halves[0].split(':') : [];
  const tail = halves.length === 2 && halves[1] ? halves[1].split(':') : [];
  const fill = halves.length === 2 ? 8 - head.length - tail.length : 0;
  if (fill < 0 || (halves.length === 1 && head.length !== 8)) return true;
  const w = [...head, ...Array(fill).fill('0'), ...tail].map((x) => parseInt(x || '0', 16));
  if (w.length !== 8 || w.some((x) => !Number.isFinite(x) || x > 0xffff)) return true;
  if (w.every((x) => x === 0)) return true; // ::
  if (w.slice(0, 7).every((x) => x === 0) && w[7] === 1) return true; // ::1
  if ((w[0] & 0xfe00) === 0xfc00) return true; // fc00::/7
  if ((w[0] & 0xffc0) === 0xfe80) return true; // fe80::/10
  if ((w[0] & 0xff00) === 0xff00) return true; // multicast
  if (w[0] === 0x2001 && w[1] === 0x0db8) return true; // documentation
  if (w[0] === 0x2002) return true; // 6to4 (peut contenir une v4 privée)
  if (w[0] === 0x2001 && (w[1] === 0x0000 || (w[1] & 0xfff0) === 0x0010)) return true; // Teredo 2001::/32, ORCHID 2001:10::/28
  if (w[0] === 0x0100 && w.slice(1, 4).every((x) => x === 0)) return true; // 100::/64 (discard)
  if (w.slice(0, 4).every((x) => x === 0) && w[4] === 0xffff && w[5] === 0) return privateV4([w[6] >> 8, w[6] & 255, w[7] >> 8, w[7] & 255]); // ::ffff:0:a.b.c.d (SIIT)
  if (w[0] === 0x0064 && w[1] === 0xff9b) return true; // NAT64
  if (w.slice(0, 5).every((x) => x === 0) && (w[5] === 0xffff || w[5] === 0)) return privateV4([w[6] >> 8, w[6] & 255, w[7] >> 8, w[7] & 255]); // ::ffff:a.b.c.d et ::a.b.c.d
  return false;
}
export const isPrivateAddress = (a) => { const p = v4(a); return p ? privateV4(p) : privateV6(a); };

/** Vérifie l'adresse écrite (sans réseau). Renvoie l'URL nettoyée ou lève UrlError. */
export function checkUrl(input, ownHost = '') {
  let u;
  try { u = new URL(String(input).trim()); } catch { throw bad('adresse', 'Cette adresse n’est pas valide. Colle l’adresse complète, qui commence par https://'); }
  if (u.protocol !== 'https:') throw bad('https', 'Seules les adresses sécurisées (https://) sont acceptées.');
  if (u.username || u.password) throw bad('identifiants', 'Cette adresse contient un identifiant ou un mot de passe : retire-le.');
  if (u.port && u.port !== '443') throw bad('port', 'Ce site utilise un port inhabituel : il n’est pas accepté.');
  const host = u.hostname.toLowerCase().replace(/\.$/, '');
  if (!host || host.length > 253) throw bad('adresse', 'Cette adresse n’est pas valide.');
  if (host.startsWith('[') || v4(host) || /^[0-9.]+$/.test(host) || /^0x/i.test(host) || host.includes(':')) throw bad('ip', 'Les adresses faites de chiffres ne sont pas acceptées : utilise le nom du site.');
  if (host === 'localhost' || !host.includes('.') || /\.(local|localhost|internal|intranet|lan|home|corp|test|invalid|example)$/.test(host)) throw bad('interne', 'Ce nom de site est interne ou réservé : il n’est pas accepté.');
  if (/(^|\.)workers\.dev$|(^|\.)pages\.dev$/.test(host) || (ownHost && host === String(ownHost).toLowerCase())) throw bad('interne', 'Ce site est hébergé au même endroit que cette application : il n’est pas accepté.');
  u.hash = '';
  return u;
}

/** Le nom se résout-il seulement vers des adresses publiques ? (DNS-sur-HTTPS ; `fetcher` remplaçable pour les tests.) */
export async function checkResolves(host, fetcher = fetch, signal) {
  const answers = [];
  for (const type of ['A', 'AAAA']) {
    let r;
    try { r = await fetcher(`https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(host)}&type=${type}`, { headers: { Accept: 'application/dns-json' }, redirect: 'manual', signal }); } catch { throw bad('dns', 'Impossible de vérifier ce site pour le moment. Réessaie, ou colle le texte de la séance.'); }
    if (!r.ok) throw bad('dns', 'Impossible de vérifier ce site pour le moment. Réessaie, ou colle le texte de la séance.');
    let data; try { data = await r.json(); } catch { throw bad('dns', 'Impossible de vérifier ce site pour le moment.'); }
    for (const a of data.Answer || []) if ((a.type === 1 || a.type === 28) && typeof a.data === 'string') answers.push(a.data);
  }
  if (!answers.length) throw bad('dns', 'Ce site est introuvable.');
  if (answers.some(isPrivateAddress)) throw bad('prive', 'Ce nom de site mène à une adresse non publique : il n’est pas accepté.');
}

const TEXT_TYPE = /^(text\/html|application\/xhtml\+xml|text\/plain)\b/i;
function decode(bytes, contentType) {
  const m = /charset=["']?([\w-]+)/i.exec(contentType || '');
  let label = (m && m[1]) || 'utf-8';
  try { return new TextDecoder(label).decode(bytes); } catch { label = 'utf-8'; return new TextDecoder(label).decode(bytes); }
}

/** Lit une page publique. Renvoie { url, html }. `deps` : { fetch, dnsFetch } remplaçables pour les tests (aucun réseau réel). */
export async function fetchPublicPage(input, opts = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), opts.timeoutMs ?? TIMEOUT_MS);
  try { return await readPage(input, { ...opts, controller }); } finally { clearTimeout(timer); }
}
async function readPage(input, { fetch: fetcher = fetch, dnsFetch = fetch, ownHost = '', controller } = {}) {
  let url = checkUrl(input, ownHost);
  // Une seule échéance pour TOUT (résolution du nom comprise, tous les sauts, lecture du corps) : 8 secondes au plus (fetchPublicPage).
  const timedOut = () => bad('delai', 'Ce site met trop de temps à répondre (8 secondes au plus). Colle le texte de la séance à la place.');
  for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
    try { await checkResolves(url.hostname.toLowerCase().replace(/\.$/, ''), dnsFetch, controller.signal); } catch (err) { throw controller.signal.aborted ? timedOut() : err; }
    try {
      // Aucun cookie ni en-tête de la personne ou du site : seulement ce qu'un lecteur de page envoie.
      const res = await fetcher(url.href, { method: 'GET', redirect: 'manual', signal: controller.signal, headers: { Accept: 'text/html,application/xhtml+xml;q=0.9,text/plain;q=0.5', 'User-Agent': 'SeancesEntrainement/1.0 (lecture d’une page publique, usage personnel)', 'Accept-Language': 'fr,en;q=0.5' }, credentials: 'omit' });
      if ([301, 302, 303, 307, 308].includes(res.status)) {
        const loc = res.headers.get('Location');
        try { res.body?.cancel(); } catch { /* ignore */ }
        if (!loc) throw bad('redirection', 'Ce site renvoie vers une autre page sans dire laquelle.');
        if (hop === MAX_REDIRECTS) throw bad('redirections', 'Ce site renvoie trop de fois vers une autre page (3 au plus).');
        url = checkUrl(new URL(loc, url).href, ownHost); // revérifié à chaque saut
        continue;
      }
      if (res.status === 401 || res.status === 403 || res.status === 429 || res.status === 503) { try { res.body?.cancel(); } catch { /* ignore */ } throw bad('bloque', 'Ce site ne me laisse pas lire la page : colle le texte à la place.'); }
      if (!res.ok) { try { res.body?.cancel(); } catch { /* ignore */ } throw bad('statut', `Ce site a répondu « ${res.status} » : la page est introuvable ou fermée. Colle le texte à la place.`); }
      const type = res.headers.get('Content-Type') || '';
      if (!TEXT_TYPE.test(type)) { try { res.body?.cancel(); } catch { /* ignore */ } throw bad('type', 'Cette adresse ne mène pas à une page de texte (image, PDF…) : colle le texte à la place.'); }
      const declared = Number(res.headers.get('Content-Length') || 0);
      if (declared > MAX_BYTES) { try { res.body?.cancel(); } catch { /* ignore */ } throw bad('gros', 'Cette page est trop volumineuse (2 Mo au plus).'); }
      const reader = res.body?.getReader();
      if (!reader) throw bad('vide', 'Cette page est vide.');
      const chunks = []; let size = 0;
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        size += value.byteLength;
        if (size > MAX_BYTES) { await reader.cancel(); throw bad('gros', 'Cette page est trop volumineuse (2 Mo au plus).'); }
        chunks.push(value);
      }
      const bytes = new Uint8Array(size); let off = 0;
      for (const c of chunks) { bytes.set(c, off); off += c.byteLength; }
      if (!size) throw bad('vide', 'Cette page est vide.');
      return { url: url.href, html: decode(bytes, type) };
    } catch (err) {
      if (err instanceof UrlError) throw err;
      if (controller.signal.aborted) throw bad('delai', 'Ce site met trop de temps à répondre (8 secondes au plus). Colle le texte de la séance à la place.');
      throw bad('reseau', 'Impossible de joindre ce site. Colle le texte de la séance.');
    } finally { /* l'échéance globale est levée plus bas */ }
  }
  throw bad('redirections', 'Ce site renvoie trop de fois vers une autre page.');
}
