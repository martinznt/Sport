// impact.js — énergie et eau (24/12, repris du Livre de recettes : public/js/core/impact.js, mêmes coefficients) : estimations à
// partir de ce que le site compte vraiment, avec des coefficients publiés et leur fourchette. Jamais présenté comme une mesure.
// Pur, partagé par le serveur (server/impact.js) et la page « Énergie et eau » (views-impact.js).

export const IMPACT_METHOD = '2026-10';

/**
 * Énergie de l'IA, en Wh pour 1 000 jetons générés (les jetons lus comptent pour 1/10 d'un jeton généré), selon la
 * taille du modèle. Ordres de grandeur tirés de chiffres publiés : Google (août 2025) — 0,24 Wh pour une requête
 * texte médiane à Gemini ; Epoch AI (février 2025) — environ 0,3 Wh pour une requête typique à GPT-4o (≈ 500 jetons
 * générés) ; les modèles de raisonnement et les grandes réponses dépensent nettement plus (facteur 3 à 10).
 */
export const AI_WH_PER_1K = {
  small: { low: 0.1, mid: 0.3, high: 1 },
  medium: { low: 0.3, mid: 0.8, high: 3 },
  large: { low: 0.6, mid: 2, high: 8 },
};

/** Taille de chaque modèle connu (les inconnus comptent comme « grands », par prudence). */
export function modelSize(model) {
  const m = String(model || '');
  if (m === 'small' || m === 'medium' || m === 'large') return m; // déjà regroupé par le serveur
  if (/haiku|flash|llama-3\.[0-9]-8b|mini/i.test(m)) return 'small';
  if (/sonnet|llama-3\.3-70b|gemini-pro|70b|30b/i.test(m)) return 'medium';
  return 'large';
}

/**
 * Eau : litres par kWh consommé dans les centres de données (refroidissement). Valeur centrale tirée des chiffres
 * publiés par Google (août 2025 : 0,26 mL d'eau pour 0,24 Wh, soit environ 1,1 L/kWh) ; haute : moyenne du secteur
 * aux États-Unis (environ 1,8 L/kWh, Shehabi et al., Lawrence Berkeley National Laboratory, 2016). L'eau utilisée
 * pour produire l'électricité n'est pas comptée (elle dépend du pays).
 */
export const WATER_L_PER_KWH = { low: 0.5, mid: 1.1, high: 1.8 };

/** Serveur et réseau : énergie d'une requête (calcul très court sur Cloudflare) et du transport des données. */
export const REQUEST_WH = { low: 0.0005, mid: 0.002, high: 0.01 };
/** Réseau : 0,006 à 0,06 kWh par Go selon les études (fixe ou mobile) ; centrale : 0,03 kWh/Go. */
export const NETWORK_WH_PER_MB = { low: 0.006, mid: 0.03, high: 0.06 };

/** Repères pour comprendre (ordres de grandeur). */
export const EQUIVALENTS = [
  { id: 'phone', wh: 15, label: 'recharge(s) complète(s) d’un téléphone', help: 'batterie d’environ 4 000 mAh sous 3,85 V' },
  { id: 'led', wh: 10, label: 'heure(s) d’une ampoule LED de 10 W', help: '' },
  { id: 'kettle', wh: 100, label: 'litre(s) d’eau portés à ébullition à la bouilloire', help: '4,18 kJ par kg et par degré, de 15 à 100 °C : environ 0,1 kWh' },
];
export const WATER_EQUIVALENTS = [
  { id: 'glass', l: 0.25, label: 'verre(s) d’eau' },
  { id: 'bottle', l: 1.5, label: 'bouteille(s) de 1,5 L' },
  { id: 'shower', l: 9, label: 'minute(s) de douche', help: 'environ 9 L par minute' },
];

/** Sources des coefficients. `neutral` : le même titre sans nom de service ni de modèle (montré aux comptes ordinaires, P2). */
export const SOURCES = [
  { title: 'Google — Measuring the environmental impact of AI inference (août 2025) : 0,24 Wh et 0,26 mL d’eau pour une requête texte médiane à Gemini', neutral: 'Étude publiée par une grande entreprise du numérique (août 2025) : 0,24 Wh et 0,26 mL d’eau pour une requête texte médiane à un assistant IA', url: 'https://cloud.google.com/blog/products/infrastructure/measuring-the-environmental-impact-of-ai-inference' },
  { title: 'Epoch AI — How much energy does ChatGPT use? (février 2025) : environ 0,3 Wh pour une requête typique', neutral: 'Epoch AI — Quelle énergie consomme un assistant IA grand public ? (février 2025) : environ 0,3 Wh pour une requête typique', url: 'https://epoch.ai/gradient-updates/how-much-energy-does-chatgpt-use' },
  { title: 'Mistral AI — analyse du cycle de vie de Mistral Large 2 (juillet 2025) : 45 mL d’eau et 1,14 g de CO₂e pour une réponse de 400 jetons, fabrication comprise', neutral: 'Analyse du cycle de vie d’un grand modèle de langage, publiée par son éditeur (juillet 2025) : 45 mL d’eau et 1,14 g de CO₂e pour une réponse de 400 jetons, fabrication comprise', url: 'https://mistral.ai/news/our-contribution-to-a-global-environmental-standard-for-ai' },
  { title: 'Shehabi et al., Lawrence Berkeley National Laboratory — United States Data Center Energy Usage Report (2016) : environ 1,8 L d’eau par kWh', url: '' },
  { title: 'Réseau : 0,006 à 0,06 kWh par Go selon les études (fixe ou mobile) — ordre de grandeur', url: '' },
];

const zero = () => ({ low: 0, mid: 0, high: 0 });
const addR = (a, b) => ({ low: a.low + b.low, mid: a.mid + b.mid, high: a.high + b.high });
const mulR = (r, k) => ({ low: r.low * k, mid: r.mid * k, high: r.high * k });

/**
 * Énergie (Wh) et eau (L) d'un ensemble de compteurs.
 * @param {{ai?: Object<string, {calls:number, in:number, out:number}>, req?: number, mb?: number}} c
 *   ai : par modèle ; req : nombre de requêtes ; mb : mégaoctets envoyés
 * @returns {{wh:{low,mid,high}, water:{low,mid,high}, parts:{ai:{low,mid,high}, server:{low,mid,high}, network:{low,mid,high}}}}
 */
export function impactOf(c = {}) {
  let ai = zero();
  for (const [model, u] of Object.entries(c.ai || {})) {
    const k = AI_WH_PER_1K[modelSize(model)];
    const tokens = Math.max(0, Number(u.out) || 0) + Math.max(0, Number(u.in) || 0) / 10;
    ai = addR(ai, mulR(k, tokens / 1000));
  }
  const server = mulR(REQUEST_WH, Math.max(0, Number(c.req) || 0));
  const network = mulR(NETWORK_WH_PER_MB, Math.max(0, Number(c.mb) || 0));
  const wh = addR(addR(ai, server), network);
  // Eau des centres de données : IA et serveur (le réseau n'en utilise presque pas pour le refroidissement).
  const dc = addR(ai, server);
  const water = { low: (dc.low / 1000) * WATER_L_PER_KWH.low, mid: (dc.mid / 1000) * WATER_L_PER_KWH.mid, high: (dc.high / 1000) * WATER_L_PER_KWH.high };
  return { wh, water, parts: { ai, server, network } };
}

/** « 1,2 Wh », « 3,4 kWh » */
export function fmtWh(wh) {
  const v = Math.max(0, Number(wh) || 0);
  if (v >= 1000) return `${(v / 1000).toLocaleString('fr-FR', { maximumFractionDigits: 1 })} kWh`;
  if (v >= 10) return `${Math.round(v).toLocaleString('fr-FR')} Wh`;
  return `${v.toLocaleString('fr-FR', { maximumFractionDigits: v < 0.1 ? 3 : 1 })} Wh`;
}

/** « 25 mL », « 1,3 L » */
export function fmtL(l) {
  const v = Math.max(0, Number(l) || 0);
  if (v >= 1) return `${v.toLocaleString('fr-FR', { maximumFractionDigits: 1 })} L`;
  return `${(v * 1000).toLocaleString('fr-FR', { maximumFractionDigits: v < 0.01 ? 1 : 0 })} mL`;
}

/** Repères pour une quantité d'énergie (les plus parlants : ceux qui donnent un nombre entre 0,1 et 1 000). */
export function equivalents(wh) {
  return EQUIVALENTS.map((e) => ({ ...e, n: wh / e.wh })).filter((e) => e.n >= 0.01);
}
