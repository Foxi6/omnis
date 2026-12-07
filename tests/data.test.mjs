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

test('validerCategories refuse ce qui pourrait injecter du code dans les pages', () => {
  const base = { slug: 'b', titre: 'B', couleur: '#123456', icone: 'globe', etagere: 1, ordre: 1 };
  const erreurs = validerCategories([{
    ...base,
    theme: { couleur: 'red;background:url(//evil.example)', accent: '#C5A16B', encre: '#101923', papier: '#F2EBDD', feuille: 'https://evil.example/x.css' },
    sections: [{ id: 'x" onmouseover="alert(1)', titre: 'X', contenus: [{ id: 'y"><img src=x onerror=alert(1)>', titre: 'Y' }] }],
  }], NOMS_ICONES);
  assert.ok(erreurs.some(e => e.includes('id de rubrique invalide')), 'id de rubrique');
  assert.ok(erreurs.some(e => e.includes('id de contenu invalide')), 'id de contenu');
  assert.ok(erreurs.some(e => e.includes('theme.couleur')), 'couleur du thème');
  assert.ok(erreurs.some(e => e.includes('theme.feuille')), 'feuille du thème');
  assert.deepEqual(validerCategories([{ ...base, theme: { feuille: 'themes/moto.css' }, sections: [] }], NOMS_ICONES), [], 'feuille locale acceptée');
});

test('validerCategories contrôle le gabarit, l’illustration du pied de page et le rayonnage', () => {
  const base = { slug: 'c', titre: 'C', couleur: '#123456', icone: 'globe', etagere: 1, ordre: 1, sections: [] };
  assert.deepEqual(validerCategories([{ ...base, gabarit: 'encyclopedie', pied: { illustration: 'assets/img/moto/pied.svg' }, rayonnage: false }], NOMS_ICONES), []);
  const e = validerCategories([{ ...base, gabarit: 'inconnu', pied: { illustration: 'https://x/y.svg' }, rayonnage: 'non' }], NOMS_ICONES);
  assert.ok(e.some(x => x.includes('gabarit')), 'gabarit');
  assert.ok(e.some(x => x.includes('pied.illustration')), 'illustration');
  assert.ok(e.some(x => x.includes('rayonnage')), 'rayonnage');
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

test('chaque collection a sa propre illustration de bas de page (chouette sur son objet)', async () => {
  const { existsSync } = await import('node:fs');
  for (const c of CATEGORIES) {
    assert.equal(c.pied?.illustration, `assets/img/pieds/${c.slug}.webp`, `${c.slug} : illustration`);
    assert.ok(existsSync(new URL(`../${c.pied.illustration}`, import.meta.url)), `${c.slug} : fichier présent`);
  }
});

test('le thème Moto est sombre, y compris son papier (pas de flash clair à l’arrivée)', () => {
  const moto = CATEGORIES.find(c => c.slug === 'moto');
  const lum = hex => {
    const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(v => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  assert.ok(lum(moto.theme.papier) < 0.02, `papier ${moto.theme.papier} trop clair`);
  assert.equal(moto.theme.feuille, 'themes/moto.css');
});
