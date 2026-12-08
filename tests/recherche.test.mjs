import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CATEGORIES } from '../assets/js/data.js';
import { normaliser, construireIndex, rechercher } from '../assets/js/recherche.js';

const index = construireIndex(CATEGORIES);

test('normaliser retire accents, majuscules et espaces superflus', () => {
  assert.equal(normaliser('  Géographie   Physique '), 'geographie physique');
  assert.equal(normaliser(undefined), '');
});

test('la recherche ignore accents et majuscules', () => {
  const r = rechercher(index, 'equipement');
  assert.equal(r[0].href, 'categorie.html?c=militaire');
  assert.equal(r[0].genre, 'categorie');
  assert.deepEqual(rechercher(index, 'MOTO'), rechercher(index, 'moto'));
  assert.deepEqual(rechercher(index, 'Équipement'), rechercher(index, 'equipement'));
});

test('requête vide ou blanche : aucun résultat', () => {
  assert.deepEqual(rechercher(index, ''), []);
  assert.deepEqual(rechercher(index, '   '), []);
  assert.deepEqual(rechercher(index, undefined), []);
});

test('un contenu renvoie vers sa catégorie avec une ancre', () => {
  const contenu = CATEGORIES[0].sections[0].contenus[0];
  const r = rechercher(index, contenu.titre);
  const trouve = r.find(x => x.genre === 'contenu');
  assert.ok(trouve, 'contenu trouvé');
  assert.equal(trouve.href, `categorie.html?c=${CATEGORIES[0].slug}#${contenu.id}`);
});

test('un modèle de moto se trouve par la recherche et ouvre sa fiche', () => {
  const moto = CATEGORIES.find(c => c.slug === 'moto');
  const extra = [{ titre: 'BMW R 1300 GS', contexte: 'Moto · Famille des motos · Trail', ancre: 'famille/bmw-r-1300-gs', texte: 'BMW R 1300 GS BMW Trail Moto' }];
  const r = rechercher(construireIndex([{ ...moto, extraRecherche: extra }]), '1300 gs');
  assert.ok(r.some(x => x.href.endsWith('#famille/bmw-r-1300-gs')), JSON.stringify(r));
});

test('les catégories passent avant les contenus et la limite est respectée', () => {
  const r = rechercher(index, 'a', 5);
  assert.ok(r.length <= 5);
  const premierContenu = r.findIndex(x => x.genre === 'contenu');
  const derniereCategorie = r.map(x => x.genre).lastIndexOf('categorie');
  if (premierContenu !== -1 && derniereCategorie !== -1) assert.ok(derniereCategorie < premierContenu);
});

test('plusieurs mots : tous doivent correspondre', () => {
  assert.deepEqual(rechercher(index, 'moto zzzzintrouvable'), []);
});
