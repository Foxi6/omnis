import { test } from 'node:test';
import assert from 'node:assert/strict';
import { vuesOrdonnees, LIBELLES_VUES } from '../assets/js/composants/galerie.js';

test('vuesOrdonnees : seules les vues présentes, dans l’ordre profil gauche → trois-quarts', () => {
  assert.deepEqual(vuesOrdonnees({ 'trois-quarts': 'c', avant: 'b', 'profil-gauche': 'a' }), [
    { vue: 'profil-gauche', cle: 'a' }, { vue: 'avant', cle: 'b' }, { vue: 'trois-quarts', cle: 'c' },
  ]);
  assert.deepEqual(vuesOrdonnees({}), []);
  assert.deepEqual(vuesOrdonnees(undefined), []);
});

test('vuesOrdonnees ignore une vue inconnue ou sans photo', () => {
  assert.deepEqual(vuesOrdonnees({ dessus: 'x', avant: '' }), []);
});

test('chaque vue a un libellé lisible', () => {
  assert.equal(LIBELLES_VUES['profil-gauche'], 'Profil gauche');
  assert.equal(LIBELLES_VUES.arriere, 'Arrière');
});
