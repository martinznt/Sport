// body.js — profil corporel (âge, taille, poids, silhouette, zones musclées, forme, souffle, activité du quotidien)
// et son effet sur les séances proposées. Tout est facultatif et déclaré par la personne ; aucun diagnostic.
import { h, raw, chip } from './ui.js';
import { addField } from './views-choices.js';

import { SHAPES, ZONES, FITNESS, BREATH, DAILY, SEXES } from './body-rules.js';
import { PHYSIQUE } from './physique.js';
import { bodyOut } from './units.js';
export { SHAPES, ZONES, FITNESS, BREATH, DAILY, SEXES, cleanBody, bodyAdjust } from './body-rules.js';

/** Groupes d'affichage (rangement n° 2) : seulement l'ordre et les titres changent, pas les données. */
const UPPER = ['bras', 'epaules', 'dos', 'pecs', 'avantbras'], PHYS_MUSCLE = ['v', 'bras', 'pecs', 'epaules', 'jambes', 'fessiers'];
/** Formulaire (questionnaire de départ et Profil › Mon corps et mes préférences). act/inp : actions à brancher. */
// Rangement n° 2, étape 2 (§3.5) : part = 'measures' | 'form' | 'change' montre une seule rubrique de la page « Mon corps » du profil,
// avec les longues listes coupées en groupes de 7 choix au plus. Sans part (questionnaire de départ) : tout, comme avant.
export function bodyFields(b = {}, { act = 'bodyPick', inp = 'bodyInput', onChange = false, st = {}, part = '' } = {}) {
  // 8.50.0 (N-02) : poids et taille dans l'unité choisie (kg/cm ou lb/pouces), l'autre unité rappelée dessous.
  const num = (k, label, unit, min, max) => {
    const o = k === 'weight' || k === 'height' ? bodyOut(k, b[k], st) : { v: b[k] ?? '', u: unit, other: '' };
    const lo = k === 'weight' || k === 'height' ? bodyOut(k, min, st).v : min, hi = k === 'weight' || k === 'height' ? bodyOut(k, max, st).v : max;
    return h`<label class="bnum">${label}<span class="unitbox"><input type="number" inputmode="decimal" min="${lo}" max="${hi}" step="${k === 'weight' ? '0.1' : '1'}" value="${o.v}" ${raw(onChange ? `data-change="${inp}"` : `data-input="${inp}"`)} data-k="${k}"><em>${o.u}</em></span>${o.other ? h`<span class="tiny muted" data-other="${k}">${o.other}</span>` : ''}</label>`;
  };
  const one = (k, list) => h`<div class="chips" data-choice-group="${k}">${list.map(([v, l]) => chip(String(b[k]) === String(v), l, `data-act="${act}" data-k="${k}" data-v="${v}"`))}</div>`;
  const zone = ([v, l]) => chip((b.muscled || []).includes(v), l, `data-act="${act}" data-k="muscled" data-v="${v}"`);
  const phys = (v) => chip((b.physique || []).includes(v), `${PHYSIQUE[v].emoji} ${PHYSIQUE[v].label}`, `data-act="${act}" data-k="physique" data-v="${v}"`);
  const physNote = h`<p class="tiny muted">Les séances mettent ces muscles en priorité, et ton bilan te propose les mensurations qui vont avec (ex. tour d’épaules et de taille pour la forme en V). Un souhait écrit par toi compte si des muscles y sont reconnus (mollets, fessiers, bras…).</p>`;
  const care = h`<p class="tiny muted">Tout est facultatif. Ces réponses servent seulement à adapter les séances (intensité, repos, type d’exercices). Ce n’est pas un avis médical.</p>`;
  if (part === 'measures') return h`<div class="bodyf">
    <div class="grid3" data-choice-group="measures">${num('age', 'Âge', 'ans', 8, 100)}${num('height', 'Taille', 'cm', 100, 230)}${num('weight', 'Poids', 'kg', 25, 300)}</div>
    <label>Sexe <span class="tiny muted">(facultatif)</span></label>${one('sex', SEXES)}${care}</div>`;
  if (part === 'form') return h`<div class="bodyf">
    <label>Comment tu te sens en ce moment ?</label><div class="chips fit" data-choice-group="fitness">${FITNESS.map(([v, e, l]) => chip(Number(b.fitness) === v, `${e} ${l}`, `data-act="${act}" data-k="fitness" data-v="${v}"`))}</div>
    <label>Es-tu souvent essoufflé ?</label>${one('breath', BREATH)}
    <label>Au quotidien</label>${one('daily', DAILY)}
    <label>Ta silhouette</label>${one('shape', SHAPES)}
    <label>Où es-tu plutôt musclé ? <span class="tiny muted">(plusieurs choix)</span></label>
    <span class="kicker">Haut du corps</span><div class="chips" data-choice-group="muscled-haut">${ZONES.filter(([v]) => UPPER.includes(v)).map(zone)}</div>
    <span class="kicker">Tronc et jambes</span><div class="chips" data-choice-group="muscled-bas">${ZONES.filter(([v]) => !UPPER.includes(v)).map(zone)}${addField('muscled', act)}</div>${care}</div>`;
  if (part === 'change') return h`<div class="bodyf">
    <span class="kicker">Prendre du muscle</span><div class="chips" data-choice-group="physique-muscle">${Object.keys(PHYSIQUE).filter((v) => PHYS_MUSCLE.includes(v)).map(phys)}</div>
    <span class="kicker">Silhouette</span><div class="chips" data-choice-group="physique-silhouette">${Object.keys(PHYSIQUE).filter((v) => !PHYS_MUSCLE.includes(v)).map(phys)}${addField('physique', act)}</div>
    ${physNote}${care}</div>`;
  return h`<div class="bodyf">
    <div class="grid3">${num('age', 'Âge', 'ans', 8, 100)}${num('height', 'Taille', 'cm', 100, 230)}${num('weight', 'Poids', 'kg', 25, 300)}</div>
    <label>Sexe <span class="tiny muted">(facultatif)</span></label>${one('sex', SEXES)}
    <label>Ta silhouette</label>${one('shape', SHAPES)}
    <label>Où es-tu plutôt musclé ? <span class="tiny muted">(plusieurs choix)</span></label><div class="chips">${ZONES.map(([v, l]) => chip((b.muscled || []).includes(v), l, `data-act="${act}" data-k="muscled" data-v="${v}"`))}${addField('muscled', act)}</div>
    <label>Ce que tu aimerais changer <span class="tiny muted">(facultatif, plusieurs choix)</span></label><div class="chips">${Object.entries(PHYSIQUE).map(([v, p]) => chip((b.physique || []).includes(v), `${p.emoji} ${p.label}`, `data-act="${act}" data-k="physique" data-v="${v}"`))}${addField('physique', act)}</div>
    <p class="tiny muted">Les séances mettent ces muscles en priorité, et ton bilan te propose les mensurations qui vont avec (ex. tour d’épaules et de taille pour la forme en V). Un souhait écrit par toi compte si des muscles y sont reconnus (mollets, fessiers, bras…).</p>
    <label>Comment tu te sens en ce moment ?</label><div class="chips fit">${FITNESS.map(([v, e, l]) => chip(Number(b.fitness) === v, `${e} ${l}`, `data-act="${act}" data-k="fitness" data-v="${v}"`))}</div>
    <label>Es-tu souvent essoufflé ?</label>${one('breath', BREATH)}
    <label>Au quotidien</label>${one('daily', DAILY)}
    <p class="tiny muted">Tout est facultatif. Ces réponses servent seulement à adapter les séances (intensité, repos, type d’exercices). Ce n’est pas un avis médical.</p></div>`;
}
/** Applique un toucher sur un choix (bascule pour les listes). */
export function bodyToggle(b, k, v) {
  if (k === 'muscled' || k === 'physique') { const s = new Set(b[k] || []); if (s.has(v)) s.delete(v); else s.add(v); return { ...b, [k]: [...s] }; }
  return { ...b, [k]: String(b[k]) === String(v) ? undefined : v };
}
