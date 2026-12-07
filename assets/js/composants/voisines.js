/**
 * OMNIS — liens « Collection précédente / suivante » en bas d'une page de collection.
 */
import { voisines } from '../data.js';
import { icone } from '../icones.js';

/** Remplit `nav` avec les collections voisines de `slug` (dans l'ordre des rayonnages). */
export function remplirVoisines(nav, slug) {
  const { precedente, suivante } = voisines(slug);
  const lienVoisin = (v, sens) => v ? `
    <a class="cat-voisine cat-voisine--${sens}" href="categorie.html?c=${encodeURIComponent(v.slug)}" style="--cuir:${v.couleur}">
      <span class="cat-voisine__cuir">${icone(v.icone)}</span>
      <span><small>${sens === 'prec' ? 'Collection précédente' : 'Collection suivante'}</small><strong></strong></span>
    </a>` : '';
  nav.innerHTML = lienVoisin(precedente, 'prec') + lienVoisin(suivante, 'suiv');
  nav.querySelectorAll('.cat-voisine strong').forEach((el, i) => { el.textContent = [precedente, suivante][i].titre; });
}
