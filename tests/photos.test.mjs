import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sourcesPhoto, creditPhoto } from '../assets/js/composants/photos.js';

const p = (largeurs) => ({ fichier: 'assets/img/moto/x/vue', largeurs, alt: 'a', auteur: 'Jane Doe', licence: 'CC BY-SA 4.0' });

test('sourcesPhoto : toutes les largeurs dans srcset, la plus grande ≤ 800 px par défaut', () => {
  assert.deepEqual(sourcesPhoto(p([400, 800, 1600])), {
    src: 'assets/img/moto/x/vue-800.webp',
    srcset: 'assets/img/moto/x/vue-400.webp 400w, assets/img/moto/x/vue-800.webp 800w, assets/img/moto/x/vue-1600.webp 1600w',
  });
});

test('sourcesPhoto : une seule largeur, ou toutes au-dessus de 800 px → la plus petite', () => {
  assert.equal(sourcesPhoto(p([1233])).src, 'assets/img/moto/x/vue-1233.webp');
  assert.equal(sourcesPhoto(p([1440, 1000])).src, 'assets/img/moto/x/vue-1000.webp');
});

test('creditPhoto : auteur et licence, sans balisage', () => {
  assert.equal(creditPhoto(p([800])), 'Photo : Jane Doe · CC BY-SA 4.0');
});
