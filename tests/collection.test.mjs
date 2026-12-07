import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { COLLECTION_MOTO, chargerDetails } from '../assets/data/moto/index.js';
import { validerCollection, sectionsDepuisCollection, entreesRechercheModeles, rubriquesDuChapitre } from '../assets/js/collection.js';
import { NOMS_ICONES } from '../assets/js/icones.js';

/* ---------- Mini-collection de référence (valide) ---------- */
const mini = () => ({
  chapitres: [{ id: 'a', numero: 1, titre: 'A', icone: 'x', photo: 'p1', resume: 'r', introduction: 'i', rubriques: ['x'] }],
  articles: [{ id: 'art', chapitre: 'a', titre: 'T', description: 'D', duree: '5 min', demo: true }],
  constructeurs: [{ id: 'honda', nom: 'Honda', pays: 'Japon' }],
  types: [{ id: 'roadster', nom: 'Roadster', description: 'd' }],
  modeles: [{ id: 'm', nom: 'M', constructeur: 'honda', type: 'roadster', generation: 'g', annees: { debut: 2019, fin: null }, miniature: 'p1', vues: { 'profil-gauche': 'p1' } }],
});
const miniDetails = () => ({
  fiches: { m: { aRetenir: ['x'], sources: [{ titre: 's', url: 'https://exemple.org/fiche' }], releve: '2026-12-07' } },
  photos: { p1: { fichier: 'assets/img/moto/p1', largeurs: [800], alt: 'a', auteur: 'X', licence: 'CC BY 4.0', licenceUrl: 'https://creativecommons.org/licenses/by/4.0/', source: 'https://commons.wikimedia.org/wiki/File:X.jpg' } },
});

test('la mini-collection de référence est valide', () => {
  assert.deepEqual(validerCollection(mini(), miniDetails()), []);
});

test('validerCollection détecte un chapitre inconnu', () => {
  const c = mini(); c.articles[0].chapitre = 'zzz';
  assert.ok(validerCollection(c, miniDetails()).some(e => e.includes('chapitre inconnu')));
});

test('validerCollection détecte un constructeur, un type ou une photo inconnus', () => {
  const c = mini(); c.modeles[0].constructeur = 'zzz'; c.modeles[0].type = 'zzz'; c.modeles[0].vues.avant = 'p404';
  const e = validerCollection(c, miniDetails());
  assert.ok(e.some(x => x.includes('constructeur inconnu')));
  assert.ok(e.some(x => x.includes('type inconnu')));
  assert.ok(e.some(x => x.includes('photo inconnue')));
});

test('validerCollection exige l’auteur, la licence et la source de chaque photo', () => {
  const d = miniDetails(); d.photos.p1.auteur = ''; d.photos.p1.source = 'http://non-securise.org';
  const e = validerCollection(mini(), d);
  assert.ok(e.some(x => x.includes('sans auteur')));
  assert.ok(e.some(x => x.includes('source de photo invalide')));
});

test('validerCollection exige une source https et une date de relevé pour chaque fiche', () => {
  const d = miniDetails(); d.fiches.m.sources = []; d.fiches.m.releve = 'hier';
  const e = validerCollection(mini(), d);
  assert.ok(e.some(x => x.includes('sans source')));
  assert.ok(e.some(x => x.includes('date de relevé')));
});

test('validerCollection refuse les années hors 2000 – aujourd’hui ou inversées', () => {
  const c = mini(); c.modeles[0].annees = { debut: 1998, fin: null };
  assert.ok(validerCollection(c, miniDetails()).some(x => x.includes('années invalides')));
  c.modeles[0].annees = { debut: 2020, fin: 2018 };
  assert.ok(validerCollection(c, miniDetails()).some(x => x.includes('années invalides')));
});

/* ---------- Collection Moto ---------- */
test('cinq chapitres dans l’ordre du parcours, le dernier ouvre le catalogue', () => {
  assert.deepEqual(COLLECTION_MOTO.chapitres.map(c => c.id), ['quoi', 'histoire', 'quotidien', 'competition', 'famille']);
  assert.deepEqual(COLLECTION_MOTO.chapitres.map(c => c.numero), [1, 2, 3, 4, 5]);
  assert.equal(COLLECTION_MOTO.chapitres.at(-1).vue, 'catalogue');
});

test('la collection Moto couvre les neuf marques et les sept types demandés', () => {
  const marques = COLLECTION_MOTO.constructeurs.map(c => c.id);
  ['bmw', 'yamaha', 'honda', 'kawasaki', 'suzuki', 'ducati', 'triumph', 'aprilia', 'ktm'].forEach(m => assert.ok(marques.includes(m), m));
  const types = COLLECTION_MOTO.types.map(t => t.id);
  ['sportive', 'roadster', 'trail', 'gt', 'custom', 'supermotard', 'neo-retro'].forEach(t => assert.ok(types.includes(t), t));
  const representes = new Set(COLLECTION_MOTO.modeles.map(m => m.constructeur));
  assert.equal(representes.size, 9, 'chaque marque a au moins un modèle');
});

test('la collection Moto est valide avec ses photos et ses fiches', async () => {
  assert.deepEqual(validerCollection(COLLECTION_MOTO, await chargerDetails()), []);
});

test('chaque photo de la collection Moto existe sur le disque dans chacune de ses largeurs', async () => {
  const { photos } = await chargerDetails();
  const racine = new URL('../', import.meta.url);
  const manquants = Object.values(photos)
    .flatMap(p => p.largeurs.map(l => `${p.fichier}-${l}.webp`))
    .filter(chemin => !existsSync(new URL(chemin, racine)));
  assert.deepEqual(manquants, []);
  assert.ok(Object.keys(photos).length > 0);
});

test('chaque modèle a au moins deux vues photographiques', () => {
  COLLECTION_MOTO.modeles.forEach(m => assert.ok(Object.keys(m.vues).length >= 2, m.id));
});

test('sections dérivées : un chapitre par rubrique documentaire, le catalogue exclu', () => {
  const sections = sectionsDepuisCollection(COLLECTION_MOTO);
  assert.deepEqual(sections.map(s => s.id), ['quoi', 'histoire', 'quotidien', 'competition']);
  sections.forEach(s => {
    const attendus = COLLECTION_MOTO.articles.filter(a => a.chapitre === s.id).map(a => a.id);
    assert.deepEqual(s.contenus.map(c => c.id), attendus);
    assert.ok(s.contenus.length > 0, `${s.id} a des articles`);
    s.contenus.forEach(c => assert.ok(c.titre && c.resume && c.duree));
  });
});

test('une entrée de recherche par modèle, qui ouvre sa fiche dans le catalogue', () => {
  const e = entreesRechercheModeles(COLLECTION_MOTO, 'Moto');
  assert.equal(e.length, COLLECTION_MOTO.modeles.length);
  COLLECTION_MOTO.modeles.forEach((m, i) => {
    assert.equal(e[i].ancre, `famille/${m.id}`);
    assert.equal(e[i].titre, m.nom);
    assert.ok(e[i].contexte.startsWith('Moto · Famille des motos'));
  });
});

test('validerCollection détecte une photo d’en-tête inconnue', () => {
  const c = mini(); c.entete = { photo: 'p404' };
  assert.ok(validerCollection(c, miniDetails()).some(e => e.includes('en-tête') && e.includes('photo inconnue')));
});

test('la collection Moto a une photo d’en-tête', () => {
  assert.equal(COLLECTION_MOTO.entete?.photo, 'ambiance-entete');
});

test('chaque chapitre de la collection Moto a une icône dessinée', () => {
  COLLECTION_MOTO.chapitres.forEach(c => assert.ok(NOMS_ICONES.includes(c.icone), `${c.id} : icône « ${c.icone} »`));
});

test('rubriquesDuChapitre : chaque rubrique mène à l’article correspondant, dans l’ordre', () => {
  assert.deepEqual(rubriquesDuChapitre(COLLECTION_MOTO, 'histoire'), [
    { titre: 'Les origines', ancre: 'histoire-origines' },
    { titre: 'Les grandes périodes', ancre: 'histoire-periodes' },
    { titre: "L'évolution des motocyclettes", ancre: 'histoire-evolution' },
  ]);
});

test('rubriquesDuChapitre : les rubriques du catalogue mènent au catalogue ; sans article, au chapitre', () => {
  assert.ok(rubriquesDuChapitre(COLLECTION_MOTO, 'famille').every(r => r.ancre === 'famille'));
  const c = mini(); c.chapitres[0].rubriques = ['x', 'y'];
  assert.deepEqual(rubriquesDuChapitre(c, 'a'), [{ titre: 'x', ancre: 'art' }, { titre: 'y', ancre: 'chapitre-a' }]);
  assert.deepEqual(rubriquesDuChapitre(c, 'inconnu'), []);
});
