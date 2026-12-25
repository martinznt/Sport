// tests/audit-mesure-e2e.mjs — 25/12/2026 : la mesure « bouton recouvert » de l'audit. Une ligne qui dépasse de moins d'un point en bas de
// l'écran n'est pas recouverte (fausse alerte vue avec Firefox) ; un bouton vraiment caché est toujours trouvé.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { pageAnomalies } from './audit/fixtures.mjs';
import { examiner, lireAxe } from '../scripts/audit/noyau.mjs';

const browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
try {
  const p = await browser.newPage({ viewport: { width: 400, height: 600 } }), voir = async (html) => { await p.setContent(`<body style="margin:0"><main id="main">${html}</main>`); return (await pageAnomalies(p)).filter((x) => x.startsWith('recouvert')); };
  // Firefox vise au point exact, Chromium arrondit le bord des lignes : on reprend ici la lecture de Firefox (relevée le 25/12 avec Firefox 153).
  await p.addInitScript(() => { const vise = document.elementFromPoint.bind(document); document.elementFromPoint = (x, y) => { const t = vise(x, y), r = t?.getBoundingClientRect(); return t && y < r.top ? t.previousElementSibling || t : t; }; });
  await p.goto('about:blank');
  const ligne = (n, haut) => `<button data-act="${n}" style="display:block;width:100%;height:${haut}px;border:0">${n}</button>`;
  assert.deepEqual(await voir(ligne('dessus', 599.6) + ligne('dessous', 60)), []); console.log('  ✓ une ligne qui dépasse à peine n’est pas « recouverte »');
  assert.equal((await voir(`${ligne('cache', 60)}<div style="position:absolute;top:0;left:0;width:400px;height:60px;background:#fff"></div>`)).length, 1); console.log('  ✓ un bouton vraiment caché est trouvé');
  // 25/12 : les cartes de chiffres de « Utilisateurs » apparaissent en fondu ; jugées trop tôt, leur texte semblait trop pâle.
  const q = await browser.newPage(), fondu = async (couleur) => { await q.setContent(`<html lang="fr"><title>Essai</title><style>@keyframes r{from{opacity:0}}p{color:${couleur};animation:r 1s linear both}</style><main><h1>Essai</h1><p>Texte en fondu</p></main>`); return (await examiner(q, lireAxe())).map((x) => x.type); };
  assert.deepEqual(await fondu('#555'), []); assert.deepEqual(await fondu('#aaa'), ['contraste']); console.log('  ✓ un texte en fondu est jugé une fois affiché, et un texte vraiment pâle est trouvé');
} finally { await browser.close(); }
console.log('3 étapes OK');

process.exit(0); // le serveur local garde le programme ouvert : on le ferme, sinon les essais suivants attendent
