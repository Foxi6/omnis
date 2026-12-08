import { test } from 'node:test';
import assert from 'node:assert/strict';
import { COLLECTION_MOTO } from '../assets/data/moto/index.js';
import { lireRoute, ancreDe } from '../assets/js/gabarits/routage.js';

/* Collection Moto avec un modèle de test : le routage ne dépend pas du contenu du catalogue. */
const c = { ...COLLECTION_MOTO, modeles: [{ id: 'modele-test' }] };

test('sans ancre : accueil de la collection', () => {
  assert.deepEqual(lireRoute('', c), { vue: 'accueil' });
  assert.deepEqual(lireRoute('#', c), { vue: 'accueil' });
});

test('#chapitre-histoire ouvre le chapitre Histoire', () => {
  assert.deepEqual(lireRoute('#chapitre-histoire', c), { vue: 'chapitre', chapitre: 'histoire' });
});

test('un chapitre inconnu ramène à l’accueil', () => {
  assert.deepEqual(lireRoute('#chapitre-xyz', c), { vue: 'accueil' });
});

test('#famille ouvre le catalogue sans modèle choisi', () => {
  assert.deepEqual(lireRoute('#famille', c), { vue: 'catalogue', chapitre: 'famille' });
  assert.deepEqual(lireRoute('#chapitre-famille', c), { vue: 'catalogue', chapitre: 'famille' });
});

test('#famille/<modèle> sélectionne le modèle ; un modèle inconnu est ignoré', () => {
  assert.deepEqual(lireRoute('#famille/modele-test', c), { vue: 'catalogue', chapitre: 'famille', modele: 'modele-test' });
  // Ancien lien de partage vers une moto retirée : le catalogue s'ouvre sans modèle choisi.
  assert.deepEqual(lireRoute('#famille/honda-cb650r', c), { vue: 'catalogue', chapitre: 'famille' });
  assert.deepEqual(lireRoute('#famille/inexistant', c), { vue: 'catalogue', chapitre: 'famille' });
});

test('#<article> ouvre l’article et son chapitre (liens de la recherche)', () => {
  assert.deepEqual(lireRoute('#histoire-origines', c), { vue: 'article', chapitre: 'histoire', article: 'histoire-origines' });
});

test('une ancre mal encodée ou inconnue ramène à l’accueil sans exception', () => {
  assert.deepEqual(lireRoute('#%E0%A4%A', c), { vue: 'accueil' });
  assert.deepEqual(lireRoute('#n-importe-quoi', c), { vue: 'accueil' });
  assert.deepEqual(lireRoute('#__proto__', c), { vue: 'accueil' });
});

test('ancreDe(lireRoute(h)) redonne h pour les ancres valides', () => {
  ['', '#chapitre-histoire', '#famille', '#famille/modele-test', '#histoire-origines'].forEach(h => {
    assert.equal(ancreDe(lireRoute(h, c)), h);
  });
});
