import { test } from 'node:test';
import assert from 'node:assert/strict';
import { creditsDeCollection } from '../assets/js/credits.js';

const photo = id => ({
  fichier: `assets/img/moto/${id}`, largeurs: [800], alt: id, auteur: 'X', licence: 'CC BY 4.0',
  licenceUrl: 'https://creativecommons.org/licenses/by/4.0/', source: `https://commons.wikimedia.org/wiki/File:${id}.jpg`,
});
const photos = Object.fromEntries(['p-entete', 'p-chap', 'p-gs1', 'p-gs2'].map(id => [id, photo(id)]));
const collection = () => ({
  entete: { photo: 'p-entete' },
  chapitres: [{ id: 'a', photo: 'p-chap' }, { id: 'b' }],
  articles: [{ id: 'art', photo: 'p-chap' }],
  modeles: [
    { id: 'gs', nom: 'R 1300 GS', miniature: 'p-gs1', vues: { 'profil-gauche': 'p-gs1', avant: 'p-gs2', arriere: 'p-absente' } },
    { id: 'rt', nom: 'R 1300 RT' },
  ],
});
const fiches = {
  gs: { sources: [
    { titre: 'a', url: 'https://fr.wikipedia.org/wiki/BMW_R_1300_GS' },
    { titre: 'b', url: 'https://en.wikipedia.org/wiki/BMW_R1300GS' },
    { titre: 'c', url: 'https://www.moto-journal.fr/essai-r-1300-gs' },
  ] },
  rt: { sources: [{ titre: 'd', url: 'https://fr.wikipedia.org/wiki/BMW_R_1300_RT' }, { titre: 'e', url: 'pas une adresse' }] },
};

test('creditsDeCollection groupe les photos par modèle, puis celles de la collection', () => {
  const { photos: groupes } = creditsDeCollection(collection(), { photos, fiches });
  assert.deepEqual(groupes.map(g => g.titre), ['R 1300 GS', 'Collection']);
  assert.deepEqual(groupes[0].photos.map(p => p.alt), ['p-gs1', 'p-gs2']);
  assert.deepEqual(groupes[1].photos.map(p => p.alt), ['p-entete', 'p-chap']);
});

test('creditsDeCollection ne cite chaque photo qu’une fois', () => {
  const c = collection();
  c.chapitres[1].photo = 'p-gs1';
  const tout = creditsDeCollection(c, { photos, fiches }).photos.flatMap(g => g.photos);
  assert.equal(new Set(tout).size, tout.length);
  assert.equal(tout.length, 4);
});

test('creditsDeCollection dédoublonne les sites par nom de domaine, triés par nom', () => {
  const { sites } = creditsDeCollection(collection(), { photos, fiches });
  assert.deepEqual(sites.map(s => s.url), ['https://www.moto-journal.fr/', 'https://en.wikipedia.org/', 'https://fr.wikipedia.org/']);
  assert.deepEqual(sites.map(s => s.nom), ['Moto Journal', 'Wikipédia (anglais)', 'Wikipédia (français)']);
});

test('creditsDeCollection : une collection sans photo ni fiche donne des listes vides', () => {
  const c = { chapitres: [{ id: 'a' }], articles: [], modeles: [{ id: 'm', nom: 'M' }] };
  assert.deepEqual(creditsDeCollection(c, { photos: {}, fiches: {} }), { photos: [], sites: [] });
});

test('creditsDeCollection nomme Moto-Planète (motoplanete.com)', () => {
  const f = { m: { sources: [{ titre: 'mp', url: 'https://www.motoplanete.com/bmw/646/R-1200-GS-2004/contact.html' }] } };
  assert.deepEqual(creditsDeCollection({ modeles: [] }, { fiches: f }).sites, [{ nom: 'Moto-Planète', url: 'https://www.motoplanete.com/' }]);
});

test('creditsDeCollection distingue par leur génération deux modèles du même nom', () => {
  const c = { modeles: [
    { id: 'k50', nom: 'R 1200 GS', generation: 'K50', miniature: 'p-gs1' },
    { id: 'k25', nom: 'R 1200 GS', generation: 'K25', miniature: 'p-gs2' },
    { id: 'gs', nom: 'R 1300 GS', generation: 'Boxer', miniature: 'p-chap' },
  ] };
  assert.deepEqual(creditsDeCollection(c, { photos }).photos.map(g => g.titre), ['R 1200 GS (K50)', 'R 1200 GS (K25)', 'R 1300 GS']);
});
