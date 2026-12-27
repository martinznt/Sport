// V7 lot 5 (17/12/2026) — chat d'aide, option A de docs/verification/CHAT_IA_ETUDE.md (choix de Martin) : vrais écrans,
// vrai serveur, téléphone 360 px. L'aide répond d'abord SANS IA (questions fréquentes et fonctions de l'app, citées),
// même sans compte ou sans internet ; l'assistant IA (Workers AI de Cloudflare, simulé ici) n'est appelé qu'ensuite,
// pour les comptes ; en panne ou trop de questions (429, RFC 6585), l'aide sans IA reste proposée.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';

let aiCalls = 0;
const reply = { status: 'ok', basis: 'app', sources: ['app/map'], reply: 'RÉPONSE-IA-DE-TEST : échauffe-toi progressivement.', actions: [] };
const env = makeEnv({ AI: { run: async () => { aiCalls++; return { choices: [{ message: { content: JSON.stringify(reply) } }] }; } } });
const member = new Client(env); await member.register('LotCinq');
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
const AXE = readFileSync(new URL('../node_modules/axe-core/axe.min.js', import.meta.url), 'utf8');
const axeCheck = async (page, rule, sel) => { await page.evaluate(AXE); return page.evaluate(async ([r, x]) => (await axe.run(x, { runOnly: [r] })).violations.flatMap((v) => v.nodes.map((n) => n.target[0])), [rule, sel]); };
let count = 0; const step = async (name, fn) => { await fn(); count++; console.log('  ✓', name); };
const ctxOpts = { viewport: { width: 360, height: 800 }, serviceWorkers: 'block' };
const tour = (page) => page.evaluate(async () => { const { S, putItem } = await import('/state.js'); putItem('config', 'main', { setupDone: true, tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] }); S.settings.onboarded = true; });
const ask = async (page, q) => { await page.fill('#sheet.open .chat-in input', q); await page.click('#sheet.open .chat-in button[type=submit], #sheet.open .chat-in button'); };
const lastMsg = (page) => page.evaluate(() => [...document.querySelectorAll('#sheet.open .msg.assistant')].map((m) => m.textContent).pop() || '');
const openChat = async (page) => { await page.click('button.asst-top[data-act=coachOpen]'); await page.waitForSelector('#sheet.open .chat'); };

try {
  // ——— Sans compte ———
  const gctx = await browser.newContext(ctxOpts), g = await gctx.newPage(), gerr = []; g.on('pageerror', (e) => gerr.push(e.message));
  let guestAI = 0; g.on('request', (r) => { if (r.url().includes('/api/ai/')) guestAI++; });
  await g.goto(srv.base); await g.click('[data-act=guestStart]'); await g.waitForSelector('nav.tabs'); await tour(g);
  await g.evaluate(async () => { const { closeSheet } = await import('/ui.js'); closeSheet(); });
  await step('sans compte : l’assistant s’ouvre et l’aide sans IA répond, avec sa source et un lien qui existe', async () => {
    await openChat(g);
    assert.match(await g.textContent('#sheet.open [data-coach-model]'), /sans IA/);
    await ask(g, 'Comment sauvegarder mes données ?');
    await g.waitForFunction(() => document.querySelectorAll('#sheet.open .msg.assistant').length >= 1);
    const t = await lastMsg(g);
    assert.match(t, /Aide de l’app \(sans IA\)/); assert.match(t, /Source : Aide de l’app, « Ne jamais perdre mes données \? »/); assert.match(t, /Exporter/);
    assert.equal(await g.locator('#sheet.open [data-act=chatAskAI]').count(), 0, 'pas de bouton IA sans compte');
    assert.equal(guestAI, 0, 'aucune demande à l’IA sans compte');
  });
  await step('sans compte : le bouton du lien ouvre le bon écran', async () => {
    const b = g.locator('#sheet.open [data-act=chatLink]').first(); assert.match(await b.textContent(), /Exporter/);
    await b.click(); await g.waitForFunction(() => location.hash.startsWith('#/settings/backup'));
    assert.equal(await g.locator('#sheet.open .chat').count(), 0, 'la fenêtre se ferme');
  });
  await step('sans compte : question inconnue → réponse honnête (rien d’inventé), toujours sans IA', async () => {
    await openChat(g); await ask(g, 'Quelle est la capitale du Pérou ?');
    await g.waitForFunction(() => /réservé aux comptes/.test([...document.querySelectorAll('#sheet.open .msg.assistant')].pop()?.textContent || ''));
    assert.equal(guestAI, 0);
  });
  await step('sans internet : l’aide sans IA répond quand même', async () => {
    await gctx.setOffline(true); await ask(g, 'est-ce que ça marche sans internet');
    await g.waitForFunction(() => /sans internet/i.test([...document.querySelectorAll('#sheet.open .msg.assistant')].pop()?.textContent || ''));
    await gctx.setOffline(false);
  });
  await step('assistant lisible et facile à toucher (contraste, cibles d’au moins 24 px)', async () => {
    assert.deepEqual(await axeCheck(g, 'color-contrast', '#sheet'), []); assert.deepEqual(await axeCheck(g, 'target-size', '#sheet'), []);
  });
  assert.deepEqual(gerr, [], 'aucune erreur JavaScript (sans compte)');
  await gctx.close();

  // ——— Avec un compte ———
  const ctx = await browser.newContext(ctxOpts), p = await ctx.newPage(), perr = []; p.on('pageerror', (e) => perr.push(e.message));
  await p.goto(srv.base); await p.click('[data-act=authPick][data-id=login]'); await p.fill('[name=username]', 'LotCinq'); await p.fill('[name=password]', 'motdepasse1'); await p.click('form[data-submit=login] button[type=submit]');
  await p.waitForSelector('nav.tabs'); await p.waitForFunction(async () => (await import('/state.js')).S.loaded); await tour(p);
  await p.evaluate(async () => { const { closeSheet } = await import('/ui.js'); closeSheet(); });
  await step('compte : question de l’aide → réponse sans IA d’abord, puis « Demander quand même » appelle l’IA', async () => {
    await openChat(p); await p.waitForFunction(async () => (await import('/state.js')).S.coachStatus?.chatProvider === 'cloudflare');
    await ask(p, 'Comment sauvegarder mes données ?');
    await p.waitForSelector('#sheet.open [data-act=chatAskAI]'); assert.equal(aiCalls, 0, 'pas d’IA tant que l’aide a répondu');
    await p.click('#sheet.open [data-act=chatAskAI]');
    await p.waitForFunction(() => /RÉPONSE-IA-DE-TEST/.test([...document.querySelectorAll('#sheet.open .msg.assistant')].pop()?.textContent || ''));
    assert.equal(aiCalls, 1);
  });
  await step('compte : question hors de l’aide → l’IA répond directement', async () => {
    await ask(p, 'Quelle est la capitale du Pérou ?');
    await p.waitForFunction(() => document.querySelectorAll('#sheet.open .msg.assistant').length >= 3 && !document.querySelector('#sheet.open .typing'));
    assert.equal(aiCalls, 2); assert.match(await lastMsg(p), /RÉPONSE-IA-DE-TEST/);
  });
  await step('trop de questions (429) : le délai est dit, et l’aide sans IA reste proposée avec de vrais boutons', async () => {
    await p.route('**/api/ai/chat', (r) => r.fulfill({ status: 429, headers: { 'Retry-After': '600', 'content-type': 'application/json' }, body: JSON.stringify({ error: 'Trop de questions : réessaie dans 10 minutes.', retryAfter: 600 }) }));
    await ask(p, 'Pourquoi le ciel est bleu ?');
    await p.waitForFunction(() => /En attendant, l’aide de l’app/.test([...document.querySelectorAll('#sheet.open .msg.assistant')].pop()?.textContent || ''));
    const all = await p.evaluate(() => [...document.querySelectorAll('#sheet.open .msg.assistant')].slice(-2).map((m) => m.textContent).join(' | '));
    assert.match(all, /10 minutes/);
    assert.ok(await p.locator('#sheet.open .msg.assistant').last().locator('[data-act=chatLink]').count() >= 1);
    await p.unroute('**/api/ai/chat');
  });
  await step('IA non activée sur le serveur (503) : message clair, l’aide sans IA est proposée', async () => {
    await p.route('**/api/ai/chat', (r) => r.fulfill({ status: 503, headers: { 'content-type': 'application/json' }, body: JSON.stringify({ error: 'L’assistant IA n’est pas activé sur ce site. L’aide sans IA reste disponible.', unavailable: true }) }));
    await ask(p, 'Pourquoi la mer est salée ?');
    await p.waitForFunction(() => /En attendant, l’aide de l’app/.test([...document.querySelectorAll('#sheet.open .msg.assistant')].pop()?.textContent || ''));
    assert.match(await p.evaluate(() => [...document.querySelectorAll('#sheet.open .msg.assistant')].slice(-2)[0].textContent), /pas activé/);
    await p.unroute('**/api/ai/chat');
  });
  await step('les messages de l’aide locale ne sont pas envoyés à l’IA', async () => {
    let body = null; await p.route('**/api/ai/chat', async (r) => { body = r.request().postDataJSON(); await r.continue(); });
    await ask(p, 'Qui a gagné la coupe du monde 1998 ?');
    await p.waitForFunction(() => !document.querySelector('#sheet.open .typing') && /RÉPONSE-IA-DE-TEST/.test([...document.querySelectorAll('#sheet.open .msg.assistant')].pop()?.textContent || ''));
    assert.ok(body, 'requête vue'); assert.ok(!JSON.stringify(body.messages).includes('Aide de l’app') && !JSON.stringify(body.messages).includes('En attendant'), JSON.stringify(body.messages));
    await p.unroute('**/api/ai/chat');
  });
  assert.deepEqual(perr, [], 'aucune erreur JavaScript (compte)');
  console.log(`\n${count} étapes du lot 5 OK`);
} catch (e) { console.error(e); process.exit(1); } finally { await browser.close(); await srv.close?.(); }
process.exit(0);
