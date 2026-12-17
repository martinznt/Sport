// tests/verif-lot5-help.test.mjs — V7 lot 5 : l'aide du chat répond sans IA à partir de l'aide existante.
import assert from 'node:assert/strict';
import { FAQ } from '../public/help.js';
import { FEATURE_INDEX, SETTINGS_INDEX } from '../public/finder.js';
import { helpIndex, localAnswer, words } from '../public/helpchat.js';

const idx = helpIndex(FAQ, [...FEATURE_INDEX, ...SETTINGS_INDEX]);
let n = 0; const ok = (name, fn) => { fn(); n++; console.log('  ✓', name); };
ok('mots utiles : accents, mots-outils et pluriels ignorés', () => assert.deepEqual(words('Où sont mes séances enregistrées ?'), ['seance', 'enregi']));
ok('une question de l’aide, posée autrement, retrouve sa réponse écrite (sans IA)', () => {
  const r = localAnswer('mes séances sont enregistrées où ?', idx); assert.ok(r?.faq); assert.equal(r.faq.q, 'Où sont mes séances enregistrées ?');
  assert.equal(r.faq.a, FAQ.find((x) => x[0] === r.faq.q)[1], 'la réponse est reprise telle quelle');
});
ok('« ça marche sans internet » → la réponse de l’aide sur le hors connexion', () => assert.match(localAnswer('est-ce que ça marche sans internet', idx).faq.q, /sans internet/));
ok('une fonction de l’app → un lien pour y aller', () => { const r = localAnswer('chrono tabata', idx); assert.ok(r.links.some((l) => /Chrono/.test(l.title))); });
ok('les unités → le réglage', () => { const r = localAnswer('changer les unités en livres', idx); assert.ok(r.links.some((l) => /Unités/i.test(l.title) || /units|display/.test(l.to)), JSON.stringify(r)); });
ok('« passer en livres » ne mène pas au mot de passe (mot courant « passer » ignoré)', () => { const r = localAnswer('Comment passer en livres ?', idx); assert.ok(r && /Unités/.test(r.links[0]?.title), JSON.stringify(r)); assert.ok(!r.links.some((l) => /mot de passe/i.test(l.title))); });
ok('« conseils simples » ou « facile à suivre » ne reprennent pas une réponse hors sujet', () => { for (const q of ['Quels conseils simples pourrais-tu me donner ?', 'Et comment garder cela facile à suivre ?']) assert.equal(localAnswer(q, idx)?.faq ?? null, null, q); });
ok('rien de proche : pas de réponse inventée (l’IA ou « je ne sais pas » prennent le relais)', () => {
  assert.equal(localAnswer('quelle est la capitale du Pérou', idx), null); assert.equal(localAnswer('', idx), null); assert.equal(localAnswer('bonjour', idx), null);
});
console.log(`\n${n} contrôles de l’aide sans IA OK`);
