// views-check.js — carte « 🔎 Vérifier ma séance » (S4) : résultats de checksession.js, chacun avec sa source.
import { h } from './ui.js';
import { ctx, ACT, getSeance, saveSeance, render } from './state.js';
import { checkSession, CHECK_SOURCES, FIXABLE, repairOrder, repairAdd } from './checksession.js';
import { warmupFor } from './generator.js';
import { normalizeEx, uid } from './shared.js';
import { toast } from './ui.js';
import { fuelAdvice, FUEL_SOURCES } from './fuel.js';
import { lastValue } from './bodycomp.js';
import { LIB_BY_ID } from './library.js';

const ICON = { warn: '⚠️', info: 'ℹ️', ok: '✅' };
/** Carte repliée ; le résumé dit tout de suite s'il y a quelque chose à regarder. */
export function checkCard(session, { fix = false } = {}) {
  let r; try { const c = ctx(); r = checkSession(session, { history: c.history, now: Date.now() }); } catch { return ''; }
  const warn = r.items.filter((i) => i.level === 'warn').length;
  const sum = warn ? `${warn} point${warn > 1 ? 's' : ''} à regarder` : 'rien d’anormal';
  return h`<details class="card how checkcard" data-check="${warn ? 'warn' : 'ok'}"><summary>🔎 Vérifier ma séance <span class="tiny ${warn ? 'warn-t' : 'ok-t'}">· ${sum}</span></summary>
    <p class="tiny muted">Contrôles faits par l’app, sans IA, d’après des repères publiés. Ce sont des conseils : tu restes libre.</p>
    <ul class="clean stack tight">${r.items.map((i) => { const src = CHECK_SOURCES[i.source]; return h`<li class="small"><b>${ICON[i.level]} ${i.title}</b><br><span>${i.text}</span>${fix && FIXABLE[i.id] && i.level !== 'ok' ? h`<br><button type="button" class="btn sm" data-act="checkFix" data-id="${session.id}" data-v="${i.id}">🔧 ${FIXABLE[i.id]}</button>` : ''}${src ? h`<br><span class="tiny muted">📚 ${src.url ? h`<a href="${src.url}" target="_blank" rel="noopener">${src.label}</a>` : src.label} · ${src.proof}</span>` : ''}</li>`; })}</ul>
    <p class="tiny muted">Pas un avis médical. Une douleur, une maladie ou une reprise après blessure : demande à un professionnel de santé.</p></details>`;
}

/* ───────── 🍽️ Avant / après ta séance (fuel.js) ───────── */
/** when : 'before' (page de la séance) ou 'after' (fin de séance). minutes : durée prévue ou réelle. */
export function fuelCard(session, { when = 'before', minutes = 0 } = {}) {
  let f; try {
    const c = ctx(), w = lastValue(c, 'body_weight')?.value ?? null;
    const intense = (session?.exercises || []).some((e) => LIB_BY_ID.get(e?.libId)?.intensity === 'high');
    f = fuelAdvice({ weightKg: w, minutes, intense });
  } catch { return ''; }
  const list = (l) => h`<ul class="clean stack tight">${l.map((t) => h`<li class="small">${t}</li>`)}</ul>`;
  return h`<details class="card how fuelcard"><summary>🍽️ ${when === 'after' ? 'Après ta séance : manger et boire' : 'Avant ta séance : manger et boire'}</summary>
    ${when === 'after' ? h`${list(f.after)}<b class="small">Sur la journée</b>${list(f.day)}` : h`${list(f.before)}<b class="small">Sur la journée</b>${list(f.day)}<b class="small">Après</b>${list(f.after)}`}
    ${f.missing ? h`<p class="tiny warn-t">${f.missing}</p>` : ''}
    <p class="tiny muted">Repères généraux pour sportifs en bonne santé, pas un régime ni un avis médical. Pour un plan personnel, une maladie, une grossesse ou un trouble alimentaire : un médecin ou un diététicien.</p>
    <p class="tiny muted">📚 ${FUEL_SOURCES.map((s, i) => h`${i ? ' · ' : ''}<a href="${s.url}" target="_blank" rel="noopener">${s.label}</a>`)}</p></details>`;
}

/** Réparation en un toucher : copie corrigée, enregistrée seulement ici ; le message dit ce qui a changé. */
ACT.checkFix = (el) => {
  const s = getSeance(el.dataset.id); if (!s) return;
  const kind = el.dataset.v, lib = (id) => LIB_BY_ID.get(id);
  let next = null, msg = '';
  if (kind === 'order') { next = repairOrder(s); msg = 'Ordre corrigé : le travail le plus exigeant d’abord, l’endurance ensuite.'; }
  if (kind === 'warmup') { const w = warmupFor(s.activity || 'custom', 6); if (w.length) { next = repairAdd(s, 'warmup', w); msg = `Échauffement ajouté (${w.length} exercice${w.length > 1 ? 's' : ''}, sans matériel).`; } }
  if (kind === 'cool') {
    const list = ['cd-hips', 'cd-breath'].map(lib).filter(Boolean).map((l) => normalizeEx({ ...l, id: uid(), libId: l.id, block: 'cool', ok: l.cues, bad: l.bad, note: '' }));
    if (list.length) { next = repairAdd(s, 'cool', list); msg = 'Retour au calme ajouté (hanches, respiration).'; }
  }
  if (!next) return toast('Rien à réparer automatiquement ici.');
  saveSeance({ ...next, updatedAt: Date.now() }); render(); toast(msg, 4000);
};
