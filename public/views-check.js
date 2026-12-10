// views-check.js — carte « 🔎 Vérifier ma séance » (S4) : résultats de checksession.js, chacun avec sa source.
import { h } from './ui.js';
import { ctx } from './state.js';
import { checkSession, CHECK_SOURCES } from './checksession.js';

const ICON = { warn: '⚠️', info: 'ℹ️', ok: '✅' };
/** Carte repliée ; le résumé dit tout de suite s'il y a quelque chose à regarder. */
export function checkCard(session) {
  let r; try { const c = ctx(); r = checkSession(session, { history: c.history, now: Date.now() }); } catch { return ''; }
  const warn = r.items.filter((i) => i.level === 'warn').length;
  const sum = warn ? `${warn} point${warn > 1 ? 's' : ''} à regarder` : 'rien d’anormal';
  return h`<details class="card how checkcard" data-check="${warn ? 'warn' : 'ok'}"><summary>🔎 Vérifier ma séance <span class="tiny ${warn ? 'warn-t' : 'ok-t'}">· ${sum}</span></summary>
    <p class="tiny muted">Contrôles faits par l’app, sans IA, d’après des repères publiés. Ce sont des conseils : tu restes libre.</p>
    <ul class="clean stack tight">${r.items.map((i) => { const src = CHECK_SOURCES[i.source]; return h`<li class="small"><b>${ICON[i.level]} ${i.title}</b><br><span>${i.text}</span>${src ? h`<br><span class="tiny muted">📚 ${src.url ? h`<a href="${src.url}" target="_blank" rel="noopener">${src.label}</a>` : src.label} · ${src.proof}</span>` : ''}</li>`; })}</ul>
    <p class="tiny muted">Pas un avis médical. Une douleur, une maladie ou une reprise après blessure : demande à un professionnel de santé.</p></details>`;
}
