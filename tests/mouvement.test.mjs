import { test } from 'node:test';
import assert from 'node:assert/strict';
import { courbe, etatOuverture, DUREE_OUVERTURE, ANGLE_COUVERTURE, angleFeuille, NB_FEUILLES } from '../assets/js/mouvement.js';

const P = { x0: 300, y0: 500, cx: 720, cy: 450, W: 216, k: 1.4 };
const D = DUREE_OUVERTURE;
const PAS = 1000 / 60; // une image à 60 i/s

test('courbe reproduit cubic-bezier : bornes, symétrie et monotonie', () => {
  const e = courbe(0.42, 0, 0.58, 1);
  assert.equal(e(0), 0);
  assert.equal(e(1), 1);
  assert.ok(Math.abs(e(0.5) - 0.5) < 1e-4);
  let avant = 0;
  for (let x = 0.01; x <= 1; x += 0.01) { const y = e(x); assert.ok(y >= avant - 1e-9); avant = y; }
});

test('départ depuis le rayon, arrivée sur la page de titre plein écran', () => {
  const a = etatOuverture(0, P);
  assert.equal(a.x, P.x0); assert.equal(a.y, P.y0); assert.equal(a.ry, 90); assert.equal(a.s, 1);
  assert.ok(a.couverture === 0); assert.equal(a.voile, 0); assert.equal(a.papier, 0);
  const z = etatOuverture(D, P);
  assert.ok(Math.abs(z.x - P.cx) < 1e-6); assert.ok(Math.abs(z.y - P.cy) < 1e-6);
  assert.equal(z.ry, 0); assert.equal(z.couverture, ANGLE_COUVERTURE); assert.equal(z.papier, 1);
  z.feuilles.forEach((f, i) => assert.equal(f, angleFeuille(i)));
});

test('aucun arrêt : le mouvement continue d’une image à l’autre jusqu’à la fin', () => {
  // Somme normalisée des déplacements entre deux images : jamais nulle (pas de « TAC TAC TAC »).
  const quantite = (a, b) =>
    Math.abs(b.x - a.x) / P.W + Math.abs(b.y - a.y) / P.W + Math.abs(b.z - a.z) / P.W +
    Math.abs(b.ry - a.ry) / 90 + Math.abs(b.s - a.s) + Math.abs(b.couverture - a.couverture) / 176 +
    b.feuilles.reduce((s, f, i) => s + Math.abs(f - a.feuilles[i]) / 171, 0) + Math.abs(b.papier - a.papier);
  let precedent = etatOuverture(3 * PAS, P);
  for (let t = 4 * PAS; t <= D - PAS; t += PAS) {
    const e = etatOuverture(t, P);
    assert.ok(quantite(precedent, e) > 0.006, `mouvement presque arrêté vers ${Math.round(t)} ms`);
    precedent = e;
  }
});

test('les gestes se chevauchent : ouverture avant la fin du trajet, plongée pendant les pages', () => {
  const pendantTrajet = etatOuverture(950, P);
  assert.ok(pendantTrajet.couverture < 0, 'la couverture se soulève déjà');
  assert.ok(pendantTrajet.ry > 0, 'le livre pivote encore');
  const pendantPages = etatOuverture(1800, P);
  assert.ok(pendantPages.s > etatOuverture(1660, P).s, 'la plongée a commencé');
  assert.ok(pendantPages.feuilles[NB_FEUILLES - 1] > angleFeuille(NB_FEUILLES - 1), 'la dernière page tourne encore');
});

test('les pages ne traversent jamais la couverture ni la page précédente', () => {
  for (let t = 0; t <= D; t += 5) {
    const e = etatOuverture(t, P);
    let limite = Math.abs(e.couverture);
    e.feuilles.forEach(f => { assert.ok(Math.abs(f) <= limite + 1e-9, `croisement vers ${t} ms`); limite = Math.abs(f); });
  }
});
