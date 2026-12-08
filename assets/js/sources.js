/**
 * OMNIS — page « Sources et crédits » d'une collection (sources.html?c=<slug>).
 * Liste les sites d'où viennent les informations des fiches, puis les crédits des
 * photographies (auteur, licence, page source), groupés par modèle (voir credits.js).
 * Seules les collections à gabarit ont des données (assets/data/<slug>/index.js).
 */
import { initSite } from './site.js';
import { getCategorie } from './data.js';
import { creditsDeCollection } from './credits.js';
import { creerCredit } from './composants/photos.js';

initSite();

const $ = sel => document.querySelector(sel);
const corps = $('[data-sources-corps]');

function el(tag, props = {}, ...enfants) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v === undefined || v === null || v === false) continue;
    if (k === 'text') e.textContent = v;
    else if (k === 'class') e.className = v;
    else e.setAttribute(k, v);
  }
  e.append(...enfants.flat(Infinity).filter(x => x !== null && x !== undefined && x !== false));
  return e;
}

function introuvable(texte) {
  corps.replaceChildren(el('div', { class: 'sources__vide' },
    el('p', { text: texte }),
    el('a', { class: 'btn-or', href: 'bibliotheque.html', text: 'Retour à la bibliothèque' })));
}

const cat = getCategorie(new URLSearchParams(location.search).get('c'));
if (!cat) introuvable('Cette collection n’existe pas dans la bibliothèque.');
else afficher(cat);

async function afficher(c) {
  document.title = `Sources et crédits — ${c.titre} — OMNIS`;
  document.body.style.setProperty('--cat-couleur', c.theme?.couleur ?? c.couleur);
  if (c.theme?.accent) document.body.style.setProperty('--cat-accent', c.theme.accent);
  const lien = $('[data-sources-collection]');
  lien.href = `categorie.html?c=${encodeURIComponent(c.slug)}`;
  lien.textContent = c.titre;
  $('[data-sources-surtitre]').textContent = `Collection ${c.titre}`;
  // Seules les collections à gabarit ont un dossier de données.
  if (!c.gabarit) { introuvable('Aucune source n’est encore citée pour cette collection.'); return; }

  let credits;
  try {
    const { COLLECTION, chargerDetails } = await import(`../data/${c.slug}/index.js`);
    credits = creditsDeCollection(COLLECTION, await chargerDetails());
  } catch (e) {
    console.error('Sources indisponibles', e);
    introuvable('Les sources de cette collection n’ont pas pu être chargées.');
    return;
  }

  const lienExterne = (texte, url) => el('a', { href: url, rel: 'noopener', target: '_blank', text: texte });
  corps.replaceChildren(
    el('section', { class: 'sources__section', 'aria-labelledby': 'sources-infos' },
      el('h2', { id: 'sources-infos', text: 'Sources des informations' }),
      credits.sites.length
        ? [el('p', { class: 'sources__texte', text: 'Les chiffres et les faits des fiches viennent de ces sites ; chaque fiche cite les pages précises consultées et la date du relevé.' }),
            el('ul', { class: 'sources__sites' }, credits.sites.map(s => el('li', {}, lienExterne(s.nom, s.url))))]
        : el('p', { class: 'sources__texte', text: 'Aucune fiche n’est encore publiée : les sites consultés apparaîtront ici avec elles.' })),
    el('section', { class: 'sources__section', 'aria-labelledby': 'sources-photos' },
      el('h2', { id: 'sources-photos', text: 'Crédits photographiques' }),
      credits.photos.length
        ? [el('p', { class: 'sources__texte', text: 'Photographies issues de Wikimedia Commons, réutilisées selon leur licence.' }),
            credits.photos.map(g => el('div', { class: 'sources__groupe' },
              el('h3', { text: g.titre }),
              el('ul', { class: 'sources__photos' }, g.photos.map(p => el('li', {}, el('span', { class: 'sources__sujet', text: p.alt }), creerCredit(p))))))]
        : el('p', { class: 'sources__texte', text: 'Aucune photographie pour l’instant.' })),
  );
}
