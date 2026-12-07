import { test } from 'node:test';
import assert from 'node:assert/strict';
import { valeurCaracteristique, bornesCaracteristique, positionJauge } from '../assets/js/composants/jauges.js';

const fiches = {
  a: { puissance: { ch: 100, tr: 9000 }, poids: { kg: 200, mesure: 'tous pleins faits' }, selle: { mm: 800 } },
  b: { puissance: { kw: 50, tr: 8000 }, poids: { kg: 150, mesure: 'à sec' } },
  c: { puissance: { hp: 75, tr: 8250 }, poids: { kg: 180, mesure: 'tous pleins faits' }, selle: { mm: 900 } },
  d: {},
};

test('positionJauge situe une valeur entre les bornes', () => {
  assert.equal(positionJauge(150, { min: 50, max: 250 }), 0.5);
  assert.equal(positionJauge(50, { min: 50, max: 250 }), 0);
  assert.equal(positionJauge(300, { min: 50, max: 250 }), 1);
});

test('positionJauge : valeur ou bornes absentes → null ; bornes égales → milieu', () => {
  assert.equal(positionJauge(undefined, { min: 50, max: 250 }), null);
  assert.equal(positionJauge(null, { min: 50, max: 250 }), null);
  assert.equal(positionJauge(100, null), null);
  assert.equal(positionJauge(100, { min: 100, max: 100 }), 0.5);
});

test('valeurCaracteristique lit la valeur utile de chaque caractéristique, en chevaux pour la puissance', () => {
  assert.equal(valeurCaracteristique(fiches.a, 'puissance'), 100);
  assert.equal(valeurCaracteristique(fiches.b, 'puissance'), 68);
  assert.equal(valeurCaracteristique(fiches.c, 'puissance'), 76);
  assert.equal(valeurCaracteristique(fiches.a, 'selle'), 800);
  assert.equal(valeurCaracteristique(fiches.d, 'selle'), null);
  assert.equal(valeurCaracteristique(undefined, 'selle'), null);
});

test('bornesCaracteristique : minimum et maximum parmi les fiches renseignées', () => {
  assert.deepEqual(bornesCaracteristique(fiches, 'selle'), { min: 800, max: 900 });
  assert.deepEqual(bornesCaracteristique(fiches, 'puissance'), { min: 68, max: 100 });
  assert.equal(bornesCaracteristique(fiches, 'reservoir'), null);
});

test('bornes du poids : seules les fiches mesurées de la même façon sont comparées', () => {
  assert.deepEqual(bornesCaracteristique(fiches, 'poids', { mesure: 'tous pleins faits' }), { min: 180, max: 200 });
  assert.deepEqual(bornesCaracteristique(fiches, 'poids', { mesure: 'à sec' }), { min: 150, max: 150 });
});
