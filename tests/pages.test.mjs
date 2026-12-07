import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CATEGORIES } from '../assets/js/data.js';
import { romain, blocsDuLivre, decouper, pagesDuLivre } from '../assets/js/pages.js';

const GRILLE = { cpl: 42, lignes: 22 };

test('chiffres romains', () => {
  assert.equal(romain(4), 'IV');
  assert.equal(romain(9), 'IX');
  assert.equal(romain(2026), 'MMXXVI');
});

test('le livre commence par l’avant-propos et compte un chapitre par rubrique', () => {
  for (const cat of CATEGORIES) {
    const blocs = blocsDuLivre(cat);
    assert.equal(blocs[0].texte, 'Avant-propos');
    const chapitres = blocs.filter(b => b.genre === 'titre' && b.sous);
    assert.deepEqual(chapitres.map(c => c.sous), cat.sections.map(s => s.titre));
  }
});

test('découpage : aucune page ne déborde et le texte est coupé entre les mots, sans perte', () => {
  const cat = CATEGORIES[0];
  const blocs = blocsDuLivre(cat);
  const { pages } = decouper(blocs, { ...GRILLE, nbPages: 40 });
  const lignesDe = m => m.genre === 'fin' ? 2 : m.genre === 'titre' ? (m.sous ? 4 : 3)
    : Math.ceil(((m.lettrine ? 14 : 3) + (m.entete ? m.entete.length + 2 : 0) + m.texte.length) / GRILLE.cpl);
  pages.forEach((p, i) => assert.ok(p.reduce((s, m) => s + lignesDe(m), 0) <= GRILLE.lignes, `page ${i} déborde`));
  // Recoller les morceaux redonne exactement les paragraphes d'origine.
  const recolles = [];
  pages.flat().forEach(m => {
    if (m.genre !== 'para') return;
    if (m.suite) recolles[recolles.length - 1] += ` ${m.texte}`; else recolles.push(m.texte);
  });
  assert.deepEqual(recolles, blocs.filter(b => b.genre === 'para').map(b => b.texte));
  assert.equal(pages.flat().at(-1).genre, 'fin', 'le texte se termine par un cul-de-lampe');
});

test('une collection courte garnit tout de même ses pages', () => {
  const cat = CATEGORIES.find(c => c.slug === 'moto');
  const { pages } = decouper(blocsDuLivre(cat), { ...GRILLE, nbPages: 4 });
  assert.ok(pages.every(p => p.length > 0), 'aucune page blanche');
});

test('découpage : pages remplies, nombre de pages respecté', () => {
  const { pages, debuts } = decouper(blocsDuLivre(CATEGORIES[2]), { ...GRILLE, nbPages: 4 });
  assert.equal(pages.length, 4);
  assert.ok(pages[0].length > 0 && pages[1].length > 0, 'les premières pages sont garnies');
  const ordre = Object.values(debuts);
  assert.deepEqual(ordre, [...ordre].sort((a, b) => a - b), 'chapitres dans l’ordre des pages');
});

test('pages du livre : six faces, sommaire complet, texte échappé', () => {
  const cat = { ...CATEGORIES[1], titre: 'Avions <b>&</b> co', sections: CATEGORIES[1].sections };
  const { faces, pageTitre } = pagesDuLivre(cat, GRILLE);
  assert.equal(faces.length, 6);
  const sommaire = faces[5];
  cat.sections.forEach(s => assert.ok(sommaire.includes(s.titre.replace(/'/g, '&#39;')), `sommaire : ${s.titre}`));
  assert.ok(!pageTitre.includes('<b>&</b>'));
  assert.ok(pageTitre.includes('Avions &lt;b&gt;&amp;&lt;/b&gt; co'));
});

test('sommaire du livre : les fiches sont listées si elles tiennent, sinon les chapitres seuls', () => {
  const fiches = sommaire => (sommaire.match(/class="est-fiche"/g) ?? []).length;
  // Grille réelle du livre (20 lignes, quelle que soit la taille) : 17 lignes pour la liste.
  const grille = { cpl: 36, lignes: 20 };
  for (const slug of ['avion', 'militaire', 'musique']) {
    const cat = CATEGORIES.find(c => c.slug === slug);
    const total = cat.sections.reduce((n, s) => n + s.contenus.length, 0);
    assert.equal(fiches(pagesDuLivre(cat, grille).faces[5]), total, `${slug} : fiches conservées`);
  }
  const moto = CATEGORIES.find(c => c.slug === 'moto');
  const sommaire = pagesDuLivre(moto, grille).faces[5];
  assert.equal(fiches(sommaire), 0);
  moto.sections.forEach(s => assert.ok(sommaire.includes(s.titre.replace(/'/g, '&#39;')), `sommaire : ${s.titre}`));
  assert.ok(fiches(pagesDuLivre(moto, { cpl: 36, lignes: 30 }).faces[5]) > 0, 'grande page : fiches listées');
});
