import { test } from 'node:test';
import assert from 'node:assert/strict';
import { COLLECTION_MOTO } from '../assets/data/moto/index.js';
import { filtrerModeles, compterParOption, anneesProposees } from '../assets/js/composants/filtres.js';

const { modeles } = COLLECTION_MOTO;
const ids = liste => liste.map(m => m.id);

test('filtrer par marque : Honda → ses deux modèles', () => {
  assert.deepEqual(ids(filtrerModeles(modeles, { constructeur: 'honda' }, 2026)), ['honda-cb650r', 'honda-rebel-500']);
});

test('filtrer par type et année : sportive en 2005 → seulement la GSX-R1000', () => {
  assert.deepEqual(ids(filtrerModeles(modeles, { type: 'sportive', annee: 2005 }, 2026)), ['suzuki-gsx-r1000-k5']);
});

test('une année tombe dans la période de production, bornes comprises, fin absente = encore produite', () => {
  assert.ok(ids(filtrerModeles(modeles, { annee: 2023 }, 2026)).includes('bmw-r-1250-gs'));
  assert.ok(!ids(filtrerModeles(modeles, { annee: 2024 }, 2026)).includes('bmw-r-1250-gs'));
  assert.ok(ids(filtrerModeles(modeles, { annee: 2026 }, 2026)).includes('honda-rebel-500'));
});

test('une combinaison impossible donne une liste vide', () => {
  assert.deepEqual(filtrerModeles(modeles, { constructeur: 'bmw', type: 'custom' }, 2026), []);
});

test('sans critère, tous les modèles dans leur ordre', () => {
  assert.deepEqual(ids(filtrerModeles(modeles, {}, 2026)), ids(modeles));
});

test('compter par marque parmi les roadsters : Honda 1, Kawasaki 1, Aprilia 1, BMW 0', () => {
  const n = compterParOption(modeles, { type: 'roadster' }, 'constructeur', 2026);
  assert.equal(n.get('honda'), 1);
  assert.equal(n.get('kawasaki'), 1);
  assert.equal(n.get('aprilia'), 1);
  assert.equal(n.get('bmw'), 0);
});

test('le compteur d’une option ignore le critère de cette même option', () => {
  const n = compterParOption(modeles, { constructeur: 'honda', type: 'custom' }, 'type', 2026);
  assert.equal(n.get('roadster'), 1);
  assert.equal(n.get('custom'), 1);
  assert.equal(n.get('trail'), 0);
});

test('années proposées : de l’année en cours jusqu’à 2000', () => {
  const a = anneesProposees(2026);
  assert.equal(a.length, 27);
  assert.equal(a[0], 2026);
  assert.equal(a.at(-1), 2000);
});
