// tests/salle-materiel-e2e.mjs — 28/12 (Martin) : une seule liste de matériel. « Mes machines » (Séances › Ma salle de sport) ouvre la fiche du lieu
// (Profil › Mes lieux) dépliée sur le matériel ; les modèles de salle y sont ; rien du matériel déjà coché n'est perdu.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { startServer, makeEnv } from './server.mjs';
const require = createRequire(import.meta.url);
let chromium; try { ({ chromium } = require('playwright')); } catch { ({ chromium } = require('/opt/node22/lib/node_modules/playwright')); }
const srv = await startServer(makeEnv({}));
const browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
let n = 0; const step = async (t, f) => { await f(); n++; console.log('  ✓', t); };
try {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 780 }, serviceWorkers: 'block' }), p = await ctx.newPage(), errors = [];
  p.on('pageerror', (e) => errors.push(e.message));
  assert.equal((await ctx.request.post(srv.base + '/api/auth/register', { headers: { Origin: srv.base }, data: { username: 'SalleA', password: 'motdepasse1' } })).status(), 200);
  await p.goto(srv.base); await p.waitForSelector('.create-card');
  const eq = () => p.evaluate(async () => { const { S, itemsOf } = await import('/state.js'); return (itemsOf('env').find((e) => e.id === S.gymEnv) || itemsOf('env').find((e) => e.type === 'salle'))?.equipment || []; });
  await step('créer une salle avec un modèle, puis « Mes machines » ouvre la fiche du lieu, matériel déplié', async () => {
    await p.evaluate(() => { location.hash = '#/library/gym'; }); await p.waitForSelector('[data-act=gymCreate]'); await p.click('[data-act=gymCreate][data-id=petite]');
    await p.waitForSelector('#sheet [data-detail=envmat][open]'); assert.equal(await p.locator('#sheet h2:has-text("Les machines de")').count(), 0, 'plus de seconde fenêtre de machines');
    assert.ok(await p.locator('#sheet [data-act=envPreset]').count() >= 2, 'les modèles de salle sont dans la fiche du lieu');
    assert.ok(await p.locator('#sheet .kicker:has-text("Jambes et fessiers")').count(), 'rangé par zone, comme avant');
  });
  await step('un modèle coche ses machines et ne décoche rien d’autre ; enregistrer garde tout', async () => {
    await p.evaluate(async () => { const { S, itemsOf, putItem } = await import('/state.js'); const e = itemsOf('env').find((x) => x.type === 'salle'); putItem('env', e.id, { ...e, equipment: [...e.equipment, 'wall'] }); });
    const avant = await eq(); assert.ok(avant.includes('wall'));
    await p.evaluate(() => { location.hash = '#/profile/equipment'; }); await p.waitForSelector('[data-act=placeOpen]'); await p.locator('[data-act=placeOpen]').first().click(); await p.click('[data-act=envEdit]'); await p.waitForSelector('#sheet [data-detail=envmat]');
    await p.click('#sheet [data-detail=envmat] > summary'); await p.click('#sheet [data-act=envPreset][data-id=classique]');
    await p.click('#sheet button[type=submit]'); await p.waitForTimeout(500);
    const apres = await eq(); assert.ok(apres.includes('wall'), 'le matériel hors machines est gardé'); assert.ok(apres.length >= avant.length, 'le modèle ajoute des machines'); assert.ok(apres.includes('hacksquat'), 'machines du modèle cochées');
  });
  await step('depuis Séances, le même bouton ouvre le même lieu', async () => {
    await p.evaluate(() => { location.hash = '#/library/gym'; }); await p.waitForSelector('[data-act=gymMachines]'); await p.click('[data-act=gymMachines]');
    await p.waitForSelector('#sheet [data-detail=envmat][open]'); assert.equal(await p.locator('#sheet input[name=eq][value=hacksquat]').isChecked(), true);
  });
  assert.deepEqual(errors, []);
} catch (e) { console.error(e); process.exit(1); } finally { await browser.close(); await srv.close?.(); }
console.log(`\n${n} étapes « une seule liste de matériel » E2E OK`); process.exit(0);
