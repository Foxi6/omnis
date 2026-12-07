import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formaterValeur, phraseContexte, periode, noteSansJauge, CARACTERISTIQUES } from '../assets/js/composants/fiche-technique.js';
import { FICHES } from '../assets/data/moto/fiches-techniques.js';

const E = ' '; // espace fine insécable, séparateur des milliers

test('formaterValeur : cylindrée, couple et réservoir avec unités françaises', () => {
  assert.equal(formaterValeur('cylindree', { cylindree: { cm3: 1254 } }), `1${E}254 cm³`);
  assert.equal(formaterValeur('couple', { couple: { nm: 143, tr: 6250 } }), `143 Nm à 6${E}250 tr/min`);
  assert.equal(formaterValeur('couple', { couple: { nm: 112.4, tr: 11500 } }), `112,4 Nm à 11${E}500 tr/min`);
  assert.equal(formaterValeur('reservoir', { reservoir: { l: 15.4 } }), '15,4 L');
});

test('formaterValeur : puissance en ch, ou convertie depuis les kW ou les hp (≈)', () => {
  assert.equal(formaterValeur('puissance', { puissance: { ch: 136, kw: 100, tr: 7750 } }), `136 ch (100 kW) à 7${E}750 tr/min`);
  assert.equal(formaterValeur('puissance', { puissance: { kw: 70, tr: 12000 } }), `70 kW (≈ 95 ch) à 12${E}000 tr/min`);
  assert.equal(formaterValeur('puissance', { puissance: { hp: 75, tr: 8250 } }), `75 hp (≈ 76 ch) à 8${E}250 tr/min`);
  assert.equal(formaterValeur('puissance', { puissance: { ch: 175 } }), '175 ch');
});

test('formaterValeur : poids avec sa méthode de pesée, selle avec sa note, textes tels quels', () => {
  assert.equal(formaterValeur('poids', { poids: { kg: 249, mesure: 'tous pleins faits' } }), '249 kg (tous pleins faits)');
  assert.equal(formaterValeur('selle', { selle: { mm: 850, note: 'réglable de 850 à 870 mm' } }), '850 mm (réglable de 850 à 870 mm)');
  assert.equal(formaterValeur('architecture', { architecture: 'Bicylindre à plat (boxer)' }), 'Bicylindre à plat (boxer)');
});

test('formaterValeur : caractéristique absente ou incomplète → null, jamais NaN ni undefined', () => {
  assert.equal(formaterValeur('puissance', {}), null);
  assert.equal(formaterValeur('puissance', { puissance: { tr: 9000 } }), null);
  assert.equal(formaterValeur('poids', { poids: {} }), null);
  assert.equal(formaterValeur('inconnue', { inconnue: 3 }), null);
  for (const [id, f] of Object.entries(FICHES)) {
    for (const { cle } of CARACTERISTIQUES) {
      const v = formaterValeur(cle, f);
      assert.ok(v === null || (typeof v === 'string' && !/NaN|undefined|null/.test(v)), `${id} · ${cle} : ${v}`);
    }
  }
});

test('phraseContexte situe la valeur dans le catalogue, dans les mots de la caractéristique', () => {
  assert.equal(phraseContexte('poids', 0.1), 'Parmi les plus légères du catalogue.');
  assert.equal(phraseContexte('poids', 0.5), 'Dans la moyenne du catalogue.');
  assert.equal(phraseContexte('selle', 0.95), 'Une des selles les plus hautes du catalogue.');
  assert.equal(phraseContexte('puissance', null), '');
});

test('periode : années de production lisibles', () => {
  assert.equal(periode({ debut: 2019, fin: 2023 }), '2019 – 2023');
  assert.equal(periode({ debut: 2017, fin: null }), 'Depuis 2017');
  assert.equal(periode({ debut: 2005, fin: 2005 }), '2005');
});

test('noteSansJauge : explique une valeur sans jauge, rien sinon', () => {
  const ducati = { poids: { kg: 186, mesure: 'en ordre de marche' }, cylindree: { cm3: 803 } };
  assert.equal(noteSansJauge('poids', ducati, { min: 186, max: 186 }),
    'Pas de jauge : les poids ne se comparent qu’entre motos pesées de la même façon, et aucune autre moto du catalogue ne l’est ainsi.');
  assert.equal(noteSansJauge('cylindree', ducati, { min: 803, max: 803 }), 'Pas de jauge : aucune autre moto du catalogue ne donne cette valeur.');
  assert.equal(noteSansJauge('poids', ducati, { min: 146, max: 249 }), '');
  assert.equal(noteSansJauge('poids', {}, { min: 186, max: 186 }), '');
  assert.equal(noteSansJauge('architecture', { architecture: 'Bicylindre' }, null), '');
});
