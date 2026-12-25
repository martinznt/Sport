// views-fingers.js — S10 : les mains dessinées, doigt par doigt (gêne, douleur, peau abîmée), et les rappels.
import { h, openSheet, closeSheet, toast, buzzOk, medicalNote } from './ui.js';
import { S, ACT, ctx, putItem, itemsOf } from './state.js';
import { uid } from './shared.js';
import { painTrend } from './coachbrain.js';
import { exCaps } from './brain.js';
import { FINGERS, HANDS, STATES, STATE_LABEL, fingerId, fingerLabel, nextFinger, stateOf, activeFingers, reminders, painLevel, sideOf, summaryText } from './fingers.js';

const view = { hand: 'd', finger: '' };
export const fingerEntries = () => itemsOf('finger');
const SHORT = { pouce: 'Pouce', index: 'Index', majeur: 'Majeur', annulaire: 'Annul.', auriculaire: 'Auric.' };

/** Rappel sur un exercice qui sollicite les doigts : seulement si un doigt est signalé. */
export function fingerCue(ex) {
  const list = reminders(fingerEntries()); if (!list.length) return '';
  let heavy = ex?.risk === 'finger'; if (!heavy) { try { heavy = (exCaps(ex, ctx())?.force_doigts || 0) >= 0.8; } catch { heavy = false; } }
  if (!heavy) return '';
  return h`<p class="small warn-t fgcue">🖐 ${list.slice(0, 2).map((r) => r.text).join(' · ')}. ${list[0].advice}</p>`;
}
/** Ce que le suivi des douleurs sait déjà des doigts : on le tient à jour pour que les séances ménagent les doigts. */
function syncPain() {
  const list = fingerEntries(), lvl = Math.max(0, ...activeFingers(list).map((e) => painLevel(e.state)));
  const open = painTrend(ctx().pains, Date.now()).find((t) => t.zone === 'fingers' && !t.healed && t.last > 0);
  if (lvl > 0) putItem('pain', 'pn-' + uid().slice(0, 14), { zone: 'fingers', level: lvl, side: sideOf(list), when: '', date: Date.now(), note: 'Doigt par doigt : ' + activeFingers(list).filter((e) => painLevel(e.state) > 0).map((e) => fingerLabel(e.hand, e.finger).toLowerCase()).join(', ').slice(0, 240), healed: false });
  else if (open) putItem('pain', 'pn-' + uid().slice(0, 14), { zone: 'fingers', level: 0, side: '', when: '', date: Date.now(), note: '', healed: true });
}
function handView(entries) {
  const [hk, hName] = HANDS.find(([k]) => k === view.hand), order = hk === 'd' ? FINGERS : [...FINGERS].reverse();
  return h`<div class="fghand ${hk}" role="group" aria-label="Main ${hName}">${order.map(([f]) => {
    const e = stateOf(entries, hk, f), st = e?.state && e.state !== 'ok' ? e.state : '', on = view.finger === f;
    return h`<button type="button" class="fg fg-${f} ${st} ${on ? 'on' : ''}" data-act="fgPick" data-f="${f}" aria-pressed="${on}" aria-label="${fingerLabel(hk, f)}${st ? ' : ' + STATE_LABEL[st].toLowerCase() : ''}"><span class="fgname">${SHORT[f]}</span><span class="fgmark" aria-hidden="true">${st === 'douleur' ? '●' : st === 'gene' ? '◐' : st === 'peau' ? '✚' : ''}</span></button>`;
  })}<div class="fgpalm" aria-hidden="true"></div></div>`;
}
function sheet(from = '') {
  const entries = fingerEntries(), rem = reminders(entries);
  const sel = view.finger ? stateOf(entries, view.hand, view.finger) : null, cur = sel && sel.state !== 'ok' ? sel.state : 'ok';
  openSheet(h`<div class="stack fgsheet"><h2 style="margin:0">🖐 Mes doigts</h2>
    <p class="tiny muted">Touche le doigt exact, puis dis ce qu’il a. Tu peux le changer ou l’effacer quand ça passe.</p>
    <div class="chips" role="group" aria-label="Quelle main">${HANDS.map(([k, , lab]) => { const n = activeFingers(entries.filter((e) => e.hand === k)).length; return h`<button type="button" class="chip ${view.hand === k ? 'on' : ''}" data-act="fgHand" data-k="${k}" aria-pressed="${view.hand === k}">${lab}${n ? ` (${n})` : ''}</button>`; })}</div>
    ${handView(entries)}
    ${view.finger ? h`<div class="card flat stack"><b>${fingerLabel(view.hand, view.finger)}</b><div class="chips" role="radiogroup" aria-label="État du doigt">${STATES.map(([k, l]) => h`<button type="button" role="radio" aria-checked="${cur === k}" class="chip ${cur === k ? 'on' : ''}" data-act="fgSet" data-s="${k}">${l}</button>`)}</div></div>` : h`<p class="small muted center">Aucun doigt choisi.</p>`}
    ${rem.length ? h`<div class="card flat stack"><b>À surveiller</b>${rem.map((r) => h`<p class="small ${r.consult ? 'warn-t' : ''}">${r.text}.<br><span class="tiny muted">${r.advice}</span></p>`)}</div>` : h`<p class="small muted center">Aucun doigt à signaler 👍</p>`}
    ${medicalNote()}
    <button class="btn" data-act="closeSheet">${from === 'quiz' ? 'C’est noté' : 'Fermer'}</button></div>`);
}
/** Une carte pour la page « Douleurs à ménager » (Profil). */
export function fingersCard() {
  const rem = reminders(fingerEntries());
  return h`<section class="card stack"><div class="row between wrapf" data-choice-group="fingers-open"><h3 style="margin:0">🖐 Doigt par doigt</h3><button class="btn sm pri" data-act="fgOpen">Ouvrir les mains</button></div>
    <p class="tiny muted">Gêne, douleur ou peau abîmée : touche le doigt exact. Les rappels s’affichent sur les exercices qui sollicitent les doigts.</p>
    ${rem.length ? rem.map((r) => h`<p class="small ${r.consult ? 'warn-t' : ''}">${r.text}</p>`) : h`<p class="small muted">Aucun doigt à signaler 👍</p>`}</section>`;
}
Object.assign(ACT, {
  fgOpen: (el) => { view.finger = ''; sheet(el?.dataset?.from || ''); },
  fgHand: (el) => { view.hand = el.dataset.k === 'g' ? 'g' : 'd'; view.finger = ''; sheet(); },
  fgPick: (el) => { view.finger = FINGERS.some(([k]) => k === el.dataset.f) ? el.dataset.f : ''; sheet(); },
  fgSet: (el) => {
    if (!view.finger) return;
    const prev = stateOf(fingerEntries(), view.hand, view.finger), d = nextFinger(prev, view.hand, view.finger, el.dataset.s);
    if (!d) return;
    putItem('finger', fingerId(view.hand, view.finger), d); syncPain(); buzzOk();
    toast(d.state === 'ok' ? `${fingerLabel(view.hand, view.finger)} : plus rien, noté.` : `${fingerLabel(view.hand, view.finger)} : ${STATE_LABEL[d.state].toLowerCase()}, noté.`);
    sheet();
  },
  fgCopy: async () => { try { await navigator.clipboard.writeText(summaryText(fingerEntries())); toast('Copié'); } catch { toast('Copie refusée'); } },
});
