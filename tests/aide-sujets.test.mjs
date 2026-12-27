// 27/12/2026 : les questions de l'aide sont rangées par sujet ; aucune ne se perd, chacune n'est qu'à un endroit, et la recherche les trouve.
import test from 'node:test';
import assert from 'node:assert/strict';
import { FAQ, FAQ_SUJETS, faqParSujet, faqCherche } from '../public/help.js';

test('chaque question est dans un seul sujet, aucune n’est perdue', () => {
  const all = FAQ_SUJETS.flatMap((s) => s[2]); assert.equal(new Set(all).size, all.length, 'pas de doublon');
  assert.deepEqual([...all].sort((a, b) => a - b), FAQ.map((_, i) => i), 'une nouvelle question doit être ajoutée à un sujet');
  const shown = faqParSujet(FAQ).flatMap((g) => g.list); assert.equal(shown.length, FAQ.length);
  assert.equal(faqParSujet(FAQ).some((g) => g.id === 'autres'), false);
});
test('question ajoutée ou retirée par l’administration : toujours au bon endroit', () => {
  const faq = FAQ.map((f, i) => [f[0], f[1], 'f' + i]).filter((f) => f[2] !== 'f2'); faq.push(['Une nouvelle ?', 'Oui.', 'x1']);
  const g = faqParSujet(faq); assert.equal(g.at(-1).id, 'autres'); assert.equal(g.at(-1).list[0][2], 'x1');
  assert.equal(g.find((x) => x.id === 'debut').list.some((f) => /niveau, c’est grave/.test(f[0])), false); assert.equal(g.flatMap((x) => x.list).length, faq.length);
});
test('la recherche ignore accents et majuscules, et demande tous les mots', () => {
  assert.ok(faqCherche(FAQ, 'MATERIEL').length >= 1); assert.ok(faqCherche(FAQ, 'google agenda').length >= 1);
  assert.equal(faqCherche(FAQ, 'zzzz').length, 0); assert.equal(faqCherche(FAQ, ' ').length, 0);
});
