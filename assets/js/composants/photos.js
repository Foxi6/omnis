/**
 * OMNIS — photos des collections : sources responsives et crédits.
 * Une photo est { fichier, largeurs, alt, auteur, licence, licenceUrl, source } ; ses
 * fichiers sont servis sous la forme <fichier>-<largeur>.webp (voir assets/data/moto/photos.js).
 */

const LARGEUR_PAR_DEFAUT = 800;

/** src (la plus grande largeur ≤ 800 px, sinon la plus petite) et srcset complet. */
export function sourcesPhoto({ fichier, largeurs }) {
  const triees = [...largeurs].sort((a, b) => a - b);
  const defaut = triees.filter(l => l <= LARGEUR_PAR_DEFAUT).pop() ?? triees[0];
  const url = l => `${fichier}-${l}.webp`;
  return { src: url(defaut), srcset: triees.map(l => `${url(l)} ${l}w`).join(', ') };
}

/** Crédit court (texte brut) : « Photo : auteur · licence ». */
export function creditPhoto({ auteur, licence }) {
  return `Photo : ${auteur} · ${licence}`;
}

/** <img> responsive d'une photo (texte alternatif des données, chargement différé par défaut). */
export function creerImage(photo, { sizes = '100vw', prioritaire = false, classe = '' } = {}) {
  const img = document.createElement('img');
  const { src, srcset } = sourcesPhoto(photo);
  img.src = src;
  img.srcset = srcset;
  img.sizes = sizes;
  img.alt = photo.alt ?? '';
  img.decoding = 'async';
  if (!prioritaire) img.loading = 'lazy';
  if (classe) img.className = classe;
  return img;
}

/** Ligne de crédit avec liens vers la licence et la page source de la photo. */
export function creerCredit(photo, classe = '') {
  const p = document.createElement('p');
  if (classe) p.className = classe;
  const lien = (texte, url) => {
    const a = document.createElement('a');
    a.href = url;
    a.textContent = texte;
    a.rel = 'noopener';
    a.target = '_blank';
    return a;
  };
  p.append(`Photo : ${photo.auteur} · `);
  p.append(photo.licenceUrl ? lien(photo.licence, photo.licenceUrl) : photo.licence);
  if (photo.source) p.append(' · ', lien('source', photo.source));
  return p;
}
