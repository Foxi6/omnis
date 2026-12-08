import { test } from 'node:test';
import assert from 'node:assert/strict';
import { filtrerModeles, compterParOption, anneesProposees } from '../assets/js/composants/filtres.js';

/* Mini-catalogue local : indépendant des données de la collection. */
const modeles = [
  { id: 'a-trail', constructeur: 'a', type: 'trail', gamme: 'gs', annees: { debut: 2019, fin: 2023 } },
  { id: 'a-roadster', constructeur: 'a', type: 'roadster', gamme: 'r', annees: { debut: 2017, fin: null } },
  { id: 'b-roadster', constructeur: 'b', type: 'roadster', gamme: 'r', annees: { debut: 2005, fin: 2008 } },
  { id: 'b-sportive', constructeur: 'b', type: 'sportive', gamme: 's-m', annees: { debut: 2005, fin: 2006 } },
];
const ids = liste => liste.map(m => m.id);

test('filtrer par marque : b → ses deux modèles', () => {
  assert.deepEqual(ids(filtrerModeles(modeles, { constructeur: 'b' }, 2026)), ['b-roadster', 'b-sportive']);
});

test('filtrer par type et année : roadster en 2006 → seulement b-roadster', () => {
  assert.deepEqual(ids(filtrerModeles(modeles, { type: 'roadster', annee: 2006 }, 2026)), ['b-roadster']);
});

test('une année tombe dans la période de production, bornes comprises, fin absente = encore produite', () => {
  assert.ok(ids(filtrerModeles(modeles, { annee: 2023 }, 2026)).includes('a-trail'));
  assert.ok(!ids(filtrerModeles(modeles, { annee: 2024 }, 2026)).includes('a-trail'));
  assert.ok(ids(filtrerModeles(modeles, { annee: 2026 }, 2026)).includes('a-roadster'));
});

test('une combinaison impossible donne une liste vide', () => {
  assert.deepEqual(filtrerModeles(modeles, { constructeur: 'a', type: 'sportive' }, 2026), []);
});

test('sans critère, tous les modèles dans leur ordre', () => {
  assert.deepEqual(ids(filtrerModeles(modeles, {}, 2026)), ids(modeles));
});

test('le compteur d’une option ignore le critère de cette même option', () => {
  const n = compterParOption(modeles, { constructeur: 'b', type: 'sportive' }, 'type', 2026);
  assert.equal(n.get('roadster'), 1);
  assert.equal(n.get('sportive'), 1);
  assert.equal(n.get('trail'), 0);
});

test('années proposées : de l’année en cours jusqu’à 2000', () => {
  const a = anneesProposees(2026);
  assert.equal(a.length, 27);
  assert.equal(a[0], 2026);
  assert.equal(a.at(-1), 2000);
});
