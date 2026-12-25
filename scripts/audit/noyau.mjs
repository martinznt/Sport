// scripts/audit/noyau.mjs — outils communs de l'audit automatique « audit-complet » (aucun Claude, aucun service payant).
// Même fichier dans les dépôts Sport et Livre-de-recettes. Ne touche à aucune vraie donnée : serveur local seulement.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { chromium, firefox, webkit } from 'playwright';

export const TAILLES = {
  telephone: { viewport: { width: 360, height: 800 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, userAgent: 'Mozilla/5.0 (Linux; Android 14; SM-A057F) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Mobile Safari/537.36' },
  tablette: { viewport: { width: 800, height: 1280 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
  ordinateur: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 },
};
export const MOTEURS = { chromium, firefox, webkit };

/** Options de contexte valables pour le moteur : Firefox ne connaît pas « isMobile », et WebKit ne garde pas le user-agent Android. */
export function optionsContexte(moteur, taille, extra = {}) {
  const o = { locale: 'fr-FR', timezoneId: 'Europe/Paris', serviceWorkers: 'block', bypassCSP: true, ...TAILLES[taille], ...extra };
  if (moteur === 'firefox') { delete o.isMobile; }
  if (moteur !== 'chromium') delete o.userAgent;
  return o;
}

export async function lancer(moteur) {
  const opts = moteur === 'chromium' && process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {};
  return MOTEURS[moteur].launch({ ...opts, args: moteur === 'chromium' ? ['--no-sandbox'] : [] });
}

export function lireAxe() {
  const require = createRequire(import.meta.url);
  return fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
}

export const slug = (s) => String(s || 'accueil').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/^#?\/*/, '').replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').toLowerCase().slice(0, 70) || 'accueil';

/** Suit les erreurs du navigateur pour une page : console, exceptions, requêtes échouées, réponses HTTP ≥ 400. */
export function surveiller(page) {
  const ev = { console: [], exceptions: [], reseau: [], http: [] };
  page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) ev.console.push(m.text().slice(0, 240)); });
  page.on('pageerror', (e) => { if (!/serviceWorker/.test(e.message)) ev.exceptions.push(String(e.message).slice(0, 240)); });
  page.on('requestfailed', (r) => { const t = r.failure()?.errorText || ''; if (!/ABORTED|aborted|cancel/i.test(t)) ev.reseau.push(`${r.method()} ${new URL(r.url()).pathname} ${t}`.slice(0, 200)); });
  page.on('response', (r) => { if (r.status() >= 400) ev.http.push(`${r.status()} ${r.request().method()} ${new URL(r.url()).pathname}`.slice(0, 200)); });
  return { ev, vider() { const copie = JSON.parse(JSON.stringify(ev)); for (const k of Object.keys(ev)) ev[k].length = 0; return copie; } };
}

/** Examine la page affichée : débordement, texte coupé, texte cassé, contraste et règles d'accessibilité (axe-core). */
export async function examiner(page, axeSrc, { zone = 'body' } = {}) {
  const defauts = [];
  // Un élément qui apparaît en fondu (message, carte de chiffres…) n’a pas encore sa vraie couleur : on attend la fin des animations qui finissent, puis on mesure.
  await page.evaluate(() => Promise.race([Promise.allSettled(document.getAnimations().filter((x) => Number.isFinite(x.effect?.getComputedTiming?.().endTime)).map((a) => a.finished)), new Promise((r) => setTimeout(r, 1500))]).then(() => true)).catch(() => {});
  const mesure = await page.evaluate((zone) => {
    const vw = window.innerWidth, racine = document.querySelector(zone) || document.body, out = { debord: 0, coupes: [], casse: [] };
    out.debord = Math.max(0, document.documentElement.scrollWidth - Math.max(document.documentElement.clientWidth, 1));
    const visible = (e) => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 2 && r.height > 2 && s.visibility !== 'hidden' && s.display !== 'none' && !e.closest('[hidden],details:not([open]) > :not(summary)'); };
    for (const e of racine.querySelectorAll('*')) {
      if (e.children.length > 4 || !e.firstChild || e instanceof SVGElement) continue;
      const s = getComputedStyle(e), txt = (e.textContent || '').trim();
      if (!txt || !visible(e) || e.matches('sea-e')) continue; // sea-e : un émoji remplacé par un dessin, son texte est caché exprès
      if (/hidden|clip/.test(s.overflowX) && e.scrollWidth > e.clientWidth + 3 && s.textOverflow !== 'ellipsis' && !e.title && !e.closest('svg,pre,code,canvas,.hscroll,[data-scroll-x],.bk-page-body')) out.coupes.push((e.tagName.toLowerCase() + '.' + String(e.className).split(' ')[0] + ' « ' + txt.slice(0, 40) + ' »'));
      if (/(^|\s)(undefined|NaN|\[object Object\]|Invalid Date)(\s|$)/.test(txt) && e.children.length === 0) out.casse.push(txt.slice(0, 60));
    }
    out.coupes = out.coupes.slice(0, 6); out.casse = out.casse.slice(0, 6);
    const droite = [...racine.querySelectorAll('button,a[href],input,select,textarea,[role=button]')].filter((e) => { if (!visible(e) || e.closest('.hscroll,[data-scroll-x],[aria-hidden=true]')) return false; const r = e.getBoundingClientRect(); return r.right > vw + 2 && r.left < vw; }).map((e) => (e.getAttribute('aria-label') || e.textContent || e.tagName).trim().slice(0, 30)).slice(0, 6);
    out.dehors = droite;
    return out;
  }, zone);
  if (mesure.debord > 1) defauts.push({ type: 'debordement', detail: `la page dépasse de ${mesure.debord} px (${(mesure.debord / 37.8).toFixed(1)} cm à l'écran environ)` });
  if (mesure.coupes.length) defauts.push({ type: 'texte-coupe', detail: mesure.coupes.join(' ; ') });
  if (mesure.casse.length) defauts.push({ type: 'texte-casse', detail: mesure.casse.join(' ; ') });
  if (mesure.dehors.length) defauts.push({ type: 'bouton-hors-ecran', detail: mesure.dehors.join(' ; ') });
  try {
    if (!(await page.evaluate(() => !!window.axe))) await page.evaluate(axeSrc);
    // Page jugée depuis le haut : certaines adresses descendent à leur section, et un bouton à moitié passé sous la barre du haut semblait trop petit.
    await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
    const r = await page.evaluate(async () => {
      const a = await window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] } });
      return a.violations.map((v) => ({ id: v.id, impact: v.impact, n: v.nodes.length, cibles: v.nodes.slice(0, 3).map((n) => n.target.join(' ').slice(0, 80)), contrastes: v.id === 'color-contrast' ? v.nodes.slice(0, 3).map((n) => (n.any[0] && n.any[0].data ? `${n.any[0].data.contrastRatio}:1 (${n.any[0].data.fgColor} sur ${n.any[0].data.bgColor})` : '')) : undefined }));
    });
    for (const v of r) defauts.push({ type: v.id === 'color-contrast' ? 'contraste' : 'axe:' + v.id, detail: `${v.n} élément(s), ${v.impact} : ${v.cibles.join(' | ')}${v.contrastes ? ' — ' + v.contrastes.join(' ; ') : ''}` });
  } catch (e) { defauts.push({ type: 'axe-indisponible', detail: String(e.message).slice(0, 120) }); }
  return defauts;
}

export function ecrireRapport(sortie, titre, lignes, meta) {
  fs.mkdirSync(sortie, { recursive: true });
  fs.writeFileSync(path.join(sortie, 'resultats.json'), JSON.stringify({ meta, lignes }, null, 1));
  const total = lignes.length, avec = lignes.filter((l) => l.defauts.length);
  const parType = {};
  for (const l of avec) for (const d of l.defauts) parType[d.type] = (parType[d.type] || 0) + 1;
  const md = [];
  md.push(`# ${titre}`, '', `Moteur : **${meta.moteur}** — taille : **${meta.taille}** — ${new Date().toISOString()}`, '',
    `Pages examinées : **${total}** — avec au moins un défaut : **${avec.length}** — sans défaut : **${total - avec.length}**`, '');
  if (Object.keys(parType).length) { md.push('| Type de défaut | Nombre |', '|---|---|'); for (const [k, v] of Object.entries(parType).sort((a, b) => b[1] - a[1])) md.push(`| ${k} | ${v} |`); md.push(''); }
  md.push('## Détail (80 premiers)', '');
  for (const l of avec.slice(0, 80)) { md.push(`- **${l.page}** (${l.theme}, ${l.role}) : ` + l.defauts.map((d) => `${d.type} — ${d.detail}`).join(' / ').slice(0, 600)); }
  if (avec.length > 80) md.push(`- … et ${avec.length - 80} autres (voir resultats.json)`);
  fs.writeFileSync(path.join(sortie, 'resume.md'), md.join('\n') + '\n');
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, md.join('\n') + '\n');
  return { total, avec: avec.length };
}
