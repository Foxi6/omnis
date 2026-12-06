import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CATEGORIES, getCategorie, validerCategories, voisines } from '../assets/js/data.js';
import { NOMS_ICONES } from '../assets/js/icones.js';

test('les quatre collections d’OMNIS, slugs uniques', () => {
  assert.equal(CATEGORIES.length, 4);
  const slugs = CATEGORIES.map(c => c.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  assert.deepEqual(slugs.sort(), ['avion', 'militaire', 'moto', 'musique']);
});

test('les données des collections sont valides', () => {
  assert.deepEqual(validerCategories(CATEGORIES, NOMS_ICONES), []);
});

test('validerCategories détecte les erreurs', () => {
  const erreurs = validerCategories([
    { slug: 'a', titre: 'A', couleur: '#123456', icone: 'globe', etagere: 1, ordre: 1, sections: [] },
    { slug: 'a', titre: '', couleur: 'rouge', icone: 'inconnue', etagere: 1, ordre: 2, sections: [] },
  ], NOMS_ICONES);
  assert.ok(erreurs.some(e => e.includes('slug en double')));
  assert.ok(erreurs.some(e => e.includes('titre')));
  assert.ok(erreurs.some(e => e.includes('couleur')));
  assert.ok(erreurs.some(e => e.includes('icone')));
});

test('getCategorie retrouve une catégorie ou renvoie null', () => {
  assert.equal(getCategorie('moto').titre, 'Moto');
  assert.equal(getCategorie('militaire').titre, 'Équipement militaire et armes');
  assert.equal(getCategorie('inconnu'), null);
  assert.equal(getCategorie(''), null);
  assert.equal(getCategorie(null), null);
  assert.equal(getCategorie(undefined), null);
});

test('voisines donne la précédente et la suivante en boucle, dans l’ordre des rayonnages', () => {
  const ordre = [...CATEGORIES].sort((a, b) => a.etagere - b.etagere || a.ordre - b.ordre).map(c => c.slug);
  const { precedente, suivante } = voisines(ordre[0]);
  assert.equal(precedente.slug, ordre[ordre.length - 1]);
  assert.equal(suivante.slug, ordre[1]);
});
