/**
 * OMNIS — galerie photo d'un modèle : grande photo, flèches, miniatures, clavier (← →),
 * légende avec le crédit. Seules les vues disponibles sont affichées.
 */
import { VUES } from '../collection.js';
import { creerImage, creerCredit } from './photos.js';
import { icone } from '../icones.js';

export const LIBELLES_VUES = {
  'profil-gauche': 'Profil gauche',
  'profil-droit': 'Profil droit',
  avant: 'Avant',
  arriere: 'Arrière',
  'trois-quarts': 'Trois-quarts',
};

/** Vues présentes, dans l'ordre de présentation : [{ vue, cle }]. */
export function vuesOrdonnees(vues) {
  return VUES.filter(v => vues?.[v]).map(v => ({ vue: v, cle: vues[v] }));
}

const TAILLES = '(min-width: 1200px) 640px, (min-width: 768px) 62vw, 100vw';

/**
 * Construit la galerie dans `conteneur` ; `photos` est l'index des photos (clé → photo).
 * Renvoie { aller(i) } pour afficher la i-ème vue (en boucle).
 */
export function creerGalerie(conteneur, vues, photos, { nom = '' } = {}) {
  const liste = vuesOrdonnees(vues).filter(v => photos[v.cle]);
  const racine = document.createElement('div');
  racine.className = 'gal';
  racine.setAttribute('role', 'group');
  racine.setAttribute('aria-roledescription', 'galerie');
  racine.setAttribute('aria-label', `Photos : ${nom}`);
  conteneur.replaceChildren(racine);

  if (!liste.length) {
    // Aucune photo libre trouvée pour ce modèle : silhouette à la place de la galerie.
    racine.innerHTML = `<div class="gal__sans-photo enc-sans-photo">${icone('moto')}<p>Photo à venir</p></div>`;
    return { aller() {} };
  }

  const cadre = document.createElement('div');
  cadre.className = 'gal__cadre';
  const scene = document.createElement('div');
  scene.className = 'gal__scene';
  scene.append(cadre);

  const legende = document.createElement('div');
  legende.className = 'gal__legende';
  const libelle = document.createElement('p');
  libelle.className = 'gal__vue';
  libelle.setAttribute('aria-live', 'polite');
  const credit = document.createElement('div');
  credit.className = 'gal__credit';
  legende.append(libelle, credit);

  const plusieurs = liste.length > 1;
  const miniatures = [];
  let courant = -1;

  const aller = i => {
    const n = (i + liste.length) % liste.length;
    if (n === courant) return;
    courant = n;
    const { vue, cle } = liste[n];
    const p = photos[cle];
    const img = creerImage(p, { sizes: TAILLES, prioritaire: true });
    img.className = 'gal__image';
    cadre.replaceChildren(img);
    libelle.textContent = plusieurs ? `${LIBELLES_VUES[vue]} · ${n + 1} / ${liste.length}` : LIBELLES_VUES[vue];
    credit.replaceChildren(creerCredit(p));
    miniatures.forEach((b, j) => (j === n ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')));
  };

  racine.append(scene, legende);

  if (plusieurs) {
    const fleche = (sens, texte) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `gal__fleche gal__fleche--${sens}`;
      b.setAttribute('aria-label', texte);
      b.innerHTML = icone(sens === 'prec' ? 'retour' : 'fleche');
      b.addEventListener('click', () => aller(courant + (sens === 'prec' ? -1 : 1)));
      return b;
    };
    scene.append(fleche('prec', 'Vue précédente'), fleche('suiv', 'Vue suivante'));

    const ol = document.createElement('ol');
    ol.className = 'gal__miniatures';
    liste.forEach(({ vue, cle }, j) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'gal__miniature';
      b.setAttribute('aria-label', LIBELLES_VUES[vue]);
      const img = creerImage(photos[cle], { sizes: '96px' });
      img.alt = '';
      b.append(img);
      b.addEventListener('click', () => aller(j));
      miniatures.push(b);
      const li = document.createElement('li');
      li.append(b);
      ol.append(li);
    });
    racine.append(ol);

    racine.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        aller(courant + (e.key === 'ArrowLeft' ? -1 : 1));
        if (miniatures.includes(document.activeElement)) miniatures[courant].focus();
      }
    });
  }

  aller(0);
  return { aller };
}
