import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { COLLECTION_MOTO, chargerDetails } from '../assets/data/moto/index.js';
import { validerCollection, sectionsDepuisCollection, entreesRechercheModeles, rubriquesDuChapitre } from '../assets/js/collection.js';
import { NOMS_ICONES } from '../assets/js/icones.js';

/* ---------- Mini-collection de référence (valide) ---------- */
const mini = () => ({
  chapitres: [{ id: 'a', numero: 1, titre: 'A', icone: 'x', photo: 'p1', resume: 'r', introduction: 'i', rubriques: ['x'] }],
  articles: [{ id: 'art', chapitre: 'a', titre: 'T', description: 'D', duree: '5 min', demo: true }],
  constructeurs: [{ id: 'honda', nom: 'Honda', pays: 'Japon' }],
  types: [{ id: 'roadster', nom: 'Roadster', description: 'd' }],
  gammes: [{ id: 'gs', nom: 'GS', description: 'd' }],
  modeles: [{ id: 'm', nom: 'M', constructeur: 'honda', type: 'roadster', gamme: 'gs', generation: 'g', annees: { debut: 2019, fin: null }, miniature: 'p1', vues: { 'profil-gauche': 'p1' } }],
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

test('validerCollection détecte une gamme inconnue', () => {
  const c = mini(); c.modeles[0].gamme = 'zzz';
  assert.ok(validerCollection(c, miniDetails()).some(e => e.includes('modèle « m » : gamme inconnue « zzz »')));
});

test('un modèle sans aucune photo libre reste valide (silhouette « Photo à venir »)', () => {
  const c = mini(); delete c.modeles[0].miniature; c.modeles[0].vues = {};
  assert.deepEqual(validerCollection(c, miniDetails()), []);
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
  const c = mini(); c.modeles[0].annees = { debut: 1994, fin: 1999 };
  assert.ok(validerCollection(c, miniDetails()).some(x => x.includes('années invalides')));
  c.modeles[0].annees = { debut: 2020, fin: 2018 };
  assert.ok(validerCollection(c, miniDetails()).some(x => x.includes('années invalides')));
  c.modeles[0].annees = { debut: 2027, fin: null };
  assert.ok(validerCollection(c, miniDetails(), 2026).some(x => x.includes('années invalides')));
});

test('une version lancée avant 2000 et encore vendue en 2000 reste valide', () => {
  const c = mini(); c.modeles[0].annees = { debut: 1998, fin: 2000 };
  assert.deepEqual(validerCollection(c, miniDetails()), []);
  c.modeles[0].annees = { debut: 1999, fin: 2004 };
  assert.deepEqual(validerCollection(c, miniDetails()), []);
});

/* ---------- Collection Moto ---------- */
test('cinq chapitres dans l’ordre du parcours, le dernier ouvre le catalogue', () => {
  assert.deepEqual(COLLECTION_MOTO.chapitres.map(c => c.id), ['quoi', 'histoire', 'quotidien', 'competition', 'famille']);
  assert.deepEqual(COLLECTION_MOTO.chapitres.map(c => c.numero), [1, 2, 3, 4, 5]);
  assert.equal(COLLECTION_MOTO.chapitres.at(-1).vue, 'catalogue');
});

test('la collection Moto ne contient que des BMW, rangées dans les gammes BMW', () => {
  assert.deepEqual(COLLECTION_MOTO.constructeurs.map(c => c.id), ['bmw']);
  assert.deepEqual(COLLECTION_MOTO.gammes.map(g => g.id), ['gs', 'r', 'rs', 'rt', 'k', 's-m', 'f', 'g', 'heritage']);
  COLLECTION_MOTO.gammes.forEach(g => assert.ok(g.nom && g.description, g.id));
  const types = COLLECTION_MOTO.types.map(t => t.id);
  ['routiere', 'enduro'].forEach(t => assert.ok(types.includes(t), t));
  COLLECTION_MOTO.modeles.forEach(m => assert.equal(m.constructeur, 'bmw', m.id));
});

test('les photos de démonstration sont retirées du disque et des données', async () => {
  const { photos } = await chargerDetails();
  assert.ok(!existsSync(new URL('../assets/img/moto/ambiance', import.meta.url)), 'dossier ambiance retiré');
  assert.ok(!Object.keys(photos).some(k => k.startsWith('ambiance-')), 'plus de photo d’ambiance');
  assert.ok(!COLLECTION_MOTO.modeles.some(m => /yamaha|honda|kawasaki|suzuki|ducati|triumph|aprilia|ktm/.test(m.id)));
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
});

/* ---------- Catalogue BMW : versions validées (docs/moto/bmw-versions.md) ---------- */
/** Identifiants des versions d'une gamme (colonne « id » du tableau, gamme telle qu'affichée). */
function versionsDeLaListe(nomGamme) {
  const md = readFileSync(new URL('../docs/moto/bmw-versions.md', import.meta.url), 'utf8');
  return md.split('\n')
    .filter(l => l.startsWith('| '))
    .map(l => l.split('|').map(c => c.trim()))
    .filter(c => c[1] === nomGamme && /^bmw-/.test(c[2]))
    .map(c => c[2]);
}

/* Gammes déjà relevées : [nom dans la liste, id de gamme, nombre de versions]. */
const GAMMES_RELEVEES = [['GS', 'gs', 12], ['R', 'r', 9], ['RT', 'rt', 6], ['RS · S · ST', 'rs', 9], ['K', 'k', 14], ['S · M', 's-m', 11], ['F', 'f', 22], ['G', 'g', 8], ['Heritage', 'heritage', 17]];
for (const [nomGamme, idGamme, nombre] of GAMMES_RELEVEES) {
  test(`chaque version ${nomGamme} de la liste validée a son modèle, rangé dans la gamme ${nomGamme}, et sa fiche`, async () => {
    const ids = versionsDeLaListe(nomGamme);
    assert.equal(ids.length, nombre);
    const { fiches } = await chargerDetails();
    const manquants = ids.filter(id => !COLLECTION_MOTO.modeles.some(m => m.id === id));
    assert.deepEqual(manquants, [], 'modèles manquants');
    assert.deepEqual(ids.filter(id => COLLECTION_MOTO.modeles.find(m => m.id === id).gamme !== idGamme), [], `gamme ${nomGamme}`);
    assert.deepEqual(ids.filter(id => !fiches[id]), [], 'fiches manquantes');
  });
}

test('chaque fiche du catalogue cite au moins une source https et sa date de relevé', async () => {
  const { fiches } = await chargerDetails();
  const fautives = Object.entries(fiches)
    .filter(([, f]) => !f.sources?.some(s => /^https:\/\//.test(s.url)) || !/^\d{4}-\d{2}-\d{2}$/.test(f.releve ?? ''))
    .map(([id]) => id);
  assert.deepEqual(fautives, []);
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

test('ni l’en-tête ni les chapitres n’ont de photo tant qu’aucune photo libre n’est choisie', () => {
  assert.equal(COLLECTION_MOTO.entete?.photo, undefined);
  COLLECTION_MOTO.chapitres.forEach(c => assert.equal(c.photo, undefined, c.id));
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
