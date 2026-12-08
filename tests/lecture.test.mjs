import { test } from 'node:test';
import assert from 'node:assert/strict';
import { colonneLecture } from '../assets/js/gabarits/lecture.js';
import { COLLECTION_MOTO } from '../assets/data/moto/index.js';

/* Chapitre 1 avec deux articles, chapitre 2 sans article, chapitre 3 catalogue. */
const mini = ({ demo = true } = {}) => ({
  chapitres: [
    { id: 'a', numero: 1, titre: 'A' },
    { id: 'b', numero: 2, titre: 'B' },
    { id: 'cat', numero: 3, titre: 'Catalogue', vue: 'catalogue' },
  ],
  articles: [
    { id: 'a1', chapitre: 'a', titre: 'Premier', description: 'D1', duree: '4 min', demo },
    { id: 'a2', chapitre: 'a', titre: 'Second', description: 'D2', duree: '5 min', demo },
  ],
});

test('présentation : « Par où commencer », premier article de chaque chapitre puis le catalogue', () => {
  const r = colonneLecture(mini(), { vue: 'accueil' });
  assert.equal(r.titre, 'Par où commencer');
  assert.deepEqual(r.entrees, [
    { href: '#a1', surtitre: 'Chapitre 01', titre: 'Premier', description: null, duree: '4 min', courant: false },
    { href: '#chapitre-cat', surtitre: 'Chapitre 03', titre: 'Explorer le catalogue', description: null, duree: null, courant: false },
  ]);
});

test('chapitre : « Dans ce chapitre », ses articles dans l’ordre, aucun marqué', () => {
  const r = colonneLecture(mini(), { vue: 'chapitre', chapitre: 'a' });
  assert.equal(r.titre, 'Dans ce chapitre');
  assert.deepEqual(r.entrees, [
    { href: '#a1', surtitre: null, titre: 'Premier', description: 'D1', duree: '4 min', courant: false },
    { href: '#a2', surtitre: null, titre: 'Second', description: 'D2', duree: '5 min', courant: false },
  ]);
});

test('article : même liste que son chapitre, seul l’article ouvert est marqué', () => {
  const r = colonneLecture(mini(), { vue: 'article', chapitre: 'a', article: 'a2' });
  assert.equal(r.titre, 'Dans ce chapitre');
  assert.deepEqual(r.entrees.map(e => [e.href, e.courant]), [['#a1', false], ['#a2', true]]);
});

test('démo : vrai seulement si un article affiché est de démonstration', () => {
  assert.equal(colonneLecture(mini(), { vue: 'chapitre', chapitre: 'a' }).demo, true);
  assert.equal(colonneLecture(mini({ demo: false }), { vue: 'chapitre', chapitre: 'a' }).demo, false);
  assert.equal(colonneLecture(mini({ demo: false }), { vue: 'accueil' }).demo, false);
});

test('pas de colonne pour le catalogue, un chapitre sans article ou un chapitre inconnu', () => {
  assert.equal(colonneLecture(mini(), { vue: 'catalogue', chapitre: 'cat' }), null);
  assert.equal(colonneLecture(mini(), { vue: 'chapitre', chapitre: 'b' }), null);
  assert.equal(colonneLecture(mini(), { vue: 'chapitre', chapitre: 'zzz' }), null);
});

test('collection Moto : cinq entrées sur la présentation, la dernière mène au catalogue', () => {
  const r = colonneLecture(COLLECTION_MOTO, { vue: 'accueil' });
  assert.equal(r.entrees.length, 5);
  assert.equal(r.entrees.at(-1).titre, 'Explorer le catalogue');
  assert.ok(r.entrees.slice(0, 4).every(e => /^#[a-z0-9-]+$/.test(e.href) && e.duree));
});
