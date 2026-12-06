/** OMNIS — bibliothèque principale : rayonnages, plaque, index des collections. */
import { initSite } from './site.js';
import { CATEGORIES, categoriesOrdonnees } from './data.js';
import { rayonnageAdaptatif, brancherLivres } from './livre.js';
import { icone } from './icones.js';

initSite();

/* ---------- Rayonnages ---------- */
const rayonnage = document.querySelector('[data-rayonnage]');
if (rayonnage) {
  rayonnageAdaptatif(rayonnage, CATEGORIES, { parEtagere: true, rangeesMin: 3, graine: 5 });
  brancherLivres(rayonnage);

  // Plaque de laiton : affiche l'ouvrage survolé ou sélectionné au clavier
  const plaque = document.querySelector('[data-plaque] span');
  const defaut = plaque?.textContent ?? '';
  let delai = 0;
  const afficher = texte => {
    if (!plaque || plaque.textContent === texte) return;
    clearTimeout(delai);
    plaque.style.opacity = '0';
    delai = setTimeout(() => { plaque.textContent = texte; plaque.style.opacity = '1'; }, 140);
  };
  const surLivre = e => {
    const lien = e.target.closest?.('a.livre');
    if (!lien) return;
    const cat = CATEGORIES.find(c => c.slug === lien.dataset.slug);
    if (cat) afficher(`${cat.titre} · ${cat.sousTitre}`);
  };
  const horsLivre = e => { if (!e.relatedTarget?.closest?.('a.livre')) afficher(defaut); };
  rayonnage.addEventListener('pointerover', surLivre);
  rayonnage.addEventListener('focusin', surLivre);
  rayonnage.addEventListener('pointerout', horsLivre);
  rayonnage.addEventListener('focusout', horsLivre);
}

/* ---------- Index des collections ---------- */
const index = document.querySelector('[data-index]');
if (index) {
  for (const c of categoriesOrdonnees()) {
    const nbContenus = c.sections.reduce((n, s) => n + s.contenus.length, 0);
    const li = document.createElement('li');
    li.innerHTML = `<a href="categorie.html?c=${encodeURIComponent(c.slug)}">
        <span class="index__cuir" style="--cuir:${c.couleur}">${icone(c.icone)}</span>
        <span><strong></strong><small></small><em>${c.sections.length} rubrique${c.sections.length > 1 ? 's' : ''} · ${nbContenus} contenu${nbContenus > 1 ? 's' : ''}</em></span>
      </a>`;
    li.querySelector('strong').textContent = c.titre;
    li.querySelector('small').textContent = c.sousTitre;
    index.append(li);
  }
}
