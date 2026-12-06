/**
 * OMNIS — composant livre.
 *  - creerDos(cat)            : dos de livre cliquable (vrai lien, vrai texte)
 *  - disposerRayonnage(...)   : garnit des étagères (livres-catégories + livres décoratifs)
 *  - ouvrirLivre(lien)        : animation sortie → pivot → ouverture → pages → page catégorie
 *  - brancherLivres(racine)   : intercepte le clic sur les livres
 */
import { icone } from './icones.js';
import { getCategorie, categoriesOrdonnees } from './data.js';
import { mouvementReduit, naviguer, enNavigation, preparerArrivee, auRetour } from './site.js';
import { DUREE_OUVERTURE, NB_FEUILLES, etatOuverture, ombre } from './mouvement.js';
import { pagesDuLivre, avantPropos, NOTE_EDITEUR } from './pages.js';

/** Chasse moyenne d'un caractère du texte imprimé, en em (Inter, texte français justifié). */
const CHASSE_MOYENNE = 0.5;
/** Paragraphe témoin (environ 25 lignes) mesuré pour calibrer le nombre de caractères par ligne. */
const TEMOIN = [...avantPropos({ titre: 'Omnis', description: '' }), ...NOTE_EDITEUR].join(' ');

const echapper = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/** Longueur qui fixe la taille du titre de tranche : celle du mot le plus long (le titre passe à la ligne entre les mots). */
export const longueurTitre = titre => Math.max(6, ...String(titre).trim().split(/\s+/).map(m => [...m].length));

const FLEURON = `<svg class="icone" viewBox="0 0 40 14" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M20 1l4 6-4 6-4-6z" fill="currentColor"/><path d="M2 7h11M27 7h11"/><circle cx="9" cy="7" r="1.4" fill="currentColor"/><circle cx="31" cy="7" r="1.4" fill="currentColor"/></svg>`;

/* ---------- Dos de livre ---------- */
export function creerDos(cat, { taille = 'normal' } = {}) {
  const a = document.createElement('a');
  a.className = `livre${taille === 'mini' ? ' livre--mini' : ''}`;
  a.href = `categorie.html?c=${encodeURIComponent(cat.slug)}`;
  a.dataset.slug = cat.slug;
  a.setAttribute('aria-label', `${cat.titre}${cat.sousTitre ? ' — ' + cat.sousTitre : ''}`);
  a.style.setProperty('--cuir', cat.couleur);
  a.style.setProperty('--long', String(longueurTitre(cat.titre)));
  // Dos à nerfs : roulettes dorées en tête et en queue, caissons filetés, pièce de titre.
  a.innerHTML = `
    <span class="livre__dos">
      <span class="livre__roulette"></span>
      <span class="livre__nerf"></span>
      <span class="livre__caisson livre__caisson--fleuron"><span class="livre__fleuron">${FLEURON}</span></span>
      <span class="livre__nerf"></span>
      <span class="livre__cartouche"><span class="livre__titre">${echapper(cat.titre)}</span></span>
      <span class="livre__nerf"></span>
      <span class="livre__caisson livre__caisson--icone"><span class="livre__icone">${icone(cat.icone)}</span></span>
      <span class="livre__nerf"></span>
      <span class="livre__caisson livre__caisson--laurier"><span class="livre__laurier">${icone('laurier')}</span></span>
      <span class="livre__nerf"></span>
      <span class="livre__roulette"></span>
    </span>`;
  return a;
}

/* Ornements dorés de la couverture (viewBox aux proportions du plat : 72 × 100). */
const COIN = `<path d="M0 9C0 4 4 0 9 0M2.6 9C2.6 5.5 5.5 2.6 9 2.6"/><path d="M5 5l2.4 1-1 1.4-1.4 1z" fill="currentColor" stroke="none"/><circle cx="12" cy="1.3" r=".7" fill="currentColor" stroke="none"/><circle cx="1.3" cy="12" r=".7" fill="currentColor" stroke="none"/>`;
const ORNEMENTS_COUVERTURE = `<svg class="couverture__ornements" viewBox="0 0 72 100" preserveAspectRatio="none" aria-hidden="true" fill="none" stroke="currentColor" stroke-width=".5">
  <rect x="3" y="3" width="66" height="94" stroke-width=".7"/>
  <rect x="4.6" y="4.6" width="62.8" height="90.8" stroke-width=".3" opacity=".7"/>
  <g transform="translate(6.5 6.5)">${COIN}</g>
  <g transform="translate(65.5 6.5) scale(-1 1)">${COIN}</g>
  <g transform="translate(6.5 93.5) scale(1 -1)">${COIN}</g>
  <g transform="translate(65.5 93.5) scale(-1 -1)">${COIN}</g>
  <path d="M36 3.2l2 2.2-2 2.2-2-2.2zM36 92.4l2 2.2-2 2.2-2-2.2z" fill="currentColor" stroke="none"/>
  <path d="M22 5.4h10M40 5.4h10M22 94.6h10M40 94.6h10" stroke-width=".35"/>
</svg>`;

/** Réduit la taille des titres dont un mot déborde du cartouche (titre vertical sur les mini-livres). */
export function ajusterTitres(racine = document) {
  racine.querySelectorAll('.livre .livre__titre').forEach(t => {
    t.style.fontSize = '';
    const vertical = t.closest('.livre--mini') !== null;
    const dispo = (vertical ? t.parentElement.clientHeight : t.parentElement.clientWidth) - 4;
    const besoin = vertical ? t.scrollHeight : t.scrollWidth;
    if (dispo > 0 && besoin > dispo) {
      const taille = parseFloat(getComputedStyle(t).fontSize);
      t.style.fontSize = `${Math.max(7, Math.floor(taille * dispo / besoin * 10) / 10)}px`;
    }
  });
}

/* ---------- Livres décoratifs ---------- */
export function aleatoire(graine) {
  let s = (graine >>> 0) || 0x9e3779b9;
  return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
}
const CUIRS_DECO = ['#3b2417', '#2a1a12', '#4a2a1c', '#561e1e', '#1f2e26', '#22283a', '#3a3226', '#2b2f33', '#4b3a22', '#1b1f2a', '#5b4325', '#352018', '#2d1f2f', '#40301d'];

function creerDecoratif(rng, hRangee, largeur) {
  const el = document.createElement('span');
  el.className = 'livre-deco';
  el.setAttribute('aria-hidden', 'true');
  const h = Math.round(hRangee * (0.72 + rng() * 0.24));
  el.style.cssText = `--l:${largeur}px;--h:${h}px;--cuir:${CUIRS_DECO[(rng() * CUIRS_DECO.length) | 0]};` +
    `--bande:${rng() < 0.72 ? Math.round(3 + rng() * 6) : 0}px;--or-a:${(0.25 + rng() * 0.55).toFixed(2)}`;
  return el;
}

/* ---------- Rayonnage ---------- */
/**
 * Garnit `conteneur` d'étagères (.etagere). Les dimensions des livres viennent des
 * variables CSS --livre-l / --livre-h du conteneur (responsive).
 * options.parEtagere : respecte le champ `etagere` des données quand la largeur le permet.
 * options.rangeesMin : nombre minimal d'étagères (complétées de livres décoratifs).
 */
export function disposerRayonnage(conteneur, categories, { parEtagere = true, rangeesMin = 1, graine = 7 } = {}) {
  const st = getComputedStyle(conteneur);
  const l = parseFloat(st.getPropertyValue('--livre-l')) || 124;
  const h = parseFloat(st.getPropertyValue('--livre-h')) || 300;
  const gap = 3;
  conteneur.innerHTML = '';

  const sonde = document.createElement('div');
  sonde.className = 'etagere';
  conteneur.append(sonde);
  const cs = getComputedStyle(sonde);
  const largeur = sonde.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
  sonde.remove();

  const capacite = Math.max(1, Math.floor(((largeur - 30) / (l + gap)) * 0.8));
  const ordonnees = categoriesOrdonnees(categories);
  let groupes;
  if (parEtagere) {
    const parNum = new Map();
    ordonnees.forEach(c => { if (!parNum.has(c.etagere)) parNum.set(c.etagere, []); parNum.get(c.etagere).push(c); });
    groupes = [...parNum.values()];
    if (groupes.some(g => g.length > capacite)) groupes = [ordonnees];
  } else groupes = [ordonnees];

  const rangees = [];
  groupes.forEach(g => { for (let i = 0; i < g.length; i += capacite) rangees.push(g.slice(i, i + capacite)); });
  while (rangees.length < rangeesMin) rangees.push([]);

  const rng = aleatoire(graine);
  rangees.forEach((cats, n) => {
    const et = document.createElement('div');
    et.className = 'etagere';
    if (!cats.length) et.classList.add('etagere--decor');
    let reste = largeur - cats.length * (l + gap) - 4;
    const nbGroupes = cats.length + 1;
    const poids = Array.from({ length: nbGroupes }, (_, i) => (i === 0 || i === nbGroupes - 1 ? 1.25 : 0.75) + rng() * 0.8);
    const total = poids.reduce((s, p) => s + p, 0);
    for (let gi = 0; gi < nbGroupes; gi++) {
      let budget = (reste * poids[gi]) / total;
      const decos = [];
      while (budget >= 16 + gap) {
        let lg = Math.round(16 + rng() * 28);
        if (lg + gap > budget) lg = Math.floor(budget - gap);
        if (lg < 14) break;
        decos.push(creerDecoratif(rng, h, lg));
        budget -= lg + gap;
      }
      // un livre penché en fin de rangée, de temps en temps
      if (gi === nbGroupes - 1 && decos.length > 2 && rng() < 0.6) {
        const d = decos[decos.length - 1];
        d.classList.add('penche');
        d.style.setProperty('--angle', `${(-5 - rng() * 5).toFixed(1)}deg`);
        decos.splice(decos.length - 2, 1);
      }
      et.append(...decos);
      if (gi < cats.length) et.append(creerDos(cats[gi]));
    }
    et.dataset.rangee = String(n + 1);
    conteneur.append(et);
  });
  ajusterTitres(conteneur);
}

/** Relance la disposition quand la largeur ou la taille des livres change. */
export function rayonnageAdaptatif(conteneur, categories, options) {
  let cle = '';
  const relancer = () => {
    const st = getComputedStyle(conteneur);
    const nouvelle = `${Math.round(conteneur.clientWidth / 8)}|${st.getPropertyValue('--livre-l')}`;
    if (nouvelle === cle) return;
    cle = nouvelle;
    disposerRayonnage(conteneur, categories, options);
  };
  relancer();
  let attente = 0;
  new ResizeObserver(() => { cancelAnimationFrame(attente); attente = requestAnimationFrame(relancer); }).observe(conteneur);
  document.fonts?.ready.then(() => ajusterTitres(conteneur));
}

/* ---------- Ouverture d'un livre ---------- */
export async function ouvrirLivre(lien) {
  if (enNavigation() || document.querySelector('.ouverture')) return;
  const href = lien.href;
  const cat = getCategorie(lien.dataset.slug);
  preparerArrivee('livre');
  if (!cat || mouvementReduit() || !Element.prototype.animate) { naviguer(href); return; }

  const D = DUREE_OUVERTURE;
  const secours = setTimeout(() => naviguer(href), D + 1300);
  const r = lien.getBoundingClientRect();
  const T = Math.max(40, r.width), H = r.height, W = Math.round(H * 0.72);
  const vw = innerWidth, vh = innerHeight;
  const k = Math.min(Math.min(vh * 0.62, 470) / H, (vw * 0.9) / (2 * W));
  const dosHTML = lien.querySelector('.livre__dos').outerHTML;
  const titre = echapper(cat.titre);
  const zFeuille = i => T / 2 - (1.5 + i * 0.6);
  const OMBRE = '<i class="livre3d__ombre"></i>';

  // Grille du texte imprimé (mêmes proportions que .page-livre dans omnis.css).
  const lh = W * 0.034 * 1.45;
  const lignes = Math.max(6, Math.floor((H * 0.815 - lh * 2.2) / lh));
  const cpl = Math.max(20, Math.round((W * 0.75) / (W * 0.034 * CHASSE_MOYENNE)));
  const { faces, pageTitre } = pagesDuLivre(cat, { cpl, lignes, iconeHTML: icone(cat.icone) });

  const ov = document.createElement('div');
  ov.className = 'ouverture';
  ov.setAttribute('aria-hidden', 'true');
  ov.style.setProperty('--papier', cat.theme?.papier ?? '#F2EBDD');
  const feuilles = Array.from({ length: NB_FEUILLES }, (_, i) => `<div class="livre3d__feuille" style="transform:translateZ(${zFeuille(i)}px)"><div class="livre3d__recto">${faces[2 * i]}${OMBRE}</div><div class="livre3d__verso">${faces[2 * i + 1]}${OMBRE}</div></div>`).join('');
  ov.innerHTML = `
    <div class="ouverture__voile"></div>
    <div class="livre3d" style="--W:${W}px;--H:${H}px;--T:${T}px;--lh:${lh.toFixed(3)}px;--lignes:${lignes};--cuir:${cat.couleur};width:${W}px;height:${H}px">
      <div class="livre3d__dos-plat"></div>
      <div class="livre3d__pages"></div>
      <div class="livre3d__dessus"></div>
      <div class="livre3d__tranche" style="--l:${T}px;--h:${H}px;--long:${longueurTitre(cat.titre)}">${dosHTML}</div>
      <div class="livre3d__page-titre">${pageTitre}</div>
      ${feuilles}
      <div class="livre3d__plat">
        <div class="livre3d__recto">
          ${ORNEMENTS_COUVERTURE}
          <img class="couverture__chouette" src="assets/img/logo-chouette-or.webp" alt="">
          <span class="couverture__medaillon">${icone('laurier', 'couverture__laurier')}${icone(cat.icone, 'couverture__icone')}</span>
          <b class="couverture__titre">${titre}</b>
          ${OMBRE}
        </div>
        <div class="livre3d__verso">
          <div class="garde"><div class="ex-libris"><img src="assets/img/logo-chouette-or.webp" alt=""><small>Ex libris</small><b>Omnis</b></div></div>
          ${OMBRE}
        </div>
      </div>
    </div>
    <div class="ouverture__papier"></div>`;
  document.body.append(ov);
  lien.classList.add('est-sorti');

  // Calibrage : la chasse réelle de la police et les retours à la ligne entre les mots
  // fixent le nombre de caractères par ligne. On le mesure sur un paragraphe témoin
  // posé dans une vraie page, puis on recompose le texte si l'estimation s'en écarte.
  const corps = ov.querySelector('.page-livre--texte .page-livre__corps');
  if (corps) {
    const temoin = document.createElement('p');
    temoin.className = 'page-livre__para';
    temoin.style.visibility = 'hidden';
    temoin.textContent = TEMOIN;
    corps.prepend(temoin);
    const nl = Math.round(temoin.offsetHeight / lh);
    temoin.remove();
    const cplMesure = Math.floor((TEMOIN.length + 3) / Math.max(1, nl - 0.5)) - 1;
    if (nl > 3 && cplMesure !== cpl) {
      const recompose = pagesDuLivre(cat, { cpl: Math.max(20, cplMesure), lignes, iconeHTML: icone(cat.icone) }).faces;
      ov.querySelectorAll('.livre3d__feuille').forEach((feuille, i) => {
        feuille.querySelector('.livre3d__recto > .page-livre').outerHTML = recompose[2 * i];
        feuille.querySelector('.livre3d__verso > .page-livre').outerHTML = recompose[2 * i + 1];
      });
    }
  }

  const passer = () => { clearTimeout(secours); naviguer(href); };
  ov.addEventListener('click', passer);
  const echap = e => { if (e.key === 'Escape') passer(); };
  document.addEventListener('keydown', echap);
  auRetour(() => { ov.remove(); lien.classList.remove('est-sorti'); document.removeEventListener('keydown', echap); });

  /* Une seule ligne de temps : la chorégraphie (mouvement.js) est échantillonnée image
     par image, puis confiée au navigateur. Tous les éléments partent au même instant et
     les gestes se chevauchent : aucun à-coup entre la sortie, l'ouverture et les pages. */
  const livre = ov.querySelector('.livre3d');
  const plat = ov.querySelector('.livre3d__plat');
  const lesFeuilles = [...ov.querySelectorAll('.livre3d__feuille')];
  const pose = e => `translate3d(${(e.x - W / 2).toFixed(2)}px, ${(e.y - H / 2).toFixed(2)}px, ${e.z.toFixed(2)}px) rotateY(${e.ry.toFixed(3)}deg) scale(${e.s.toFixed(4)})`;
  const params = { x0: r.left + T / 2, y0: r.top + H / 2, cx: vw / 2, cy: vh / 2, W, k };

  const N = Math.round(D / (1000 / 60));
  const images = { livre: [], plat: [], ombrePlat: [], feuilles: lesFeuilles.map(() => []), ombres: lesFeuilles.map(() => []), voile: [], papier: [] };
  for (let n = 0; n <= N; n++) {
    const e = etatOuverture((n / N) * D, params);
    images.livre.push({ transform: pose(e) });
    images.plat.push({ transform: `translateZ(${T / 2}px) rotateY(${e.couverture.toFixed(3)}deg)` });
    images.ombrePlat.push({ opacity: ombre(e.couverture, 0.42) });
    e.feuilles.forEach((a, i) => {
      images.feuilles[i].push({ transform: `translateZ(${zFeuille(i)}px) rotateY(${a.toFixed(3)}deg)` });
      images.ombres[i].push({ opacity: ombre(a, 0.3) });
    });
    images.voile.push({ opacity: e.voile });
    images.papier.push({ opacity: e.papier });
  }
  const jouer = (el, frames) => el.animate(frames, { duration: D, fill: 'forwards' });
  const ombres = el => [...el.querySelectorAll(':scope > * > .livre3d__ombre')];
  const anims = [
    jouer(livre, images.livre),
    jouer(plat, images.plat),
    ...ombres(plat).map(o => jouer(o, images.ombrePlat)),
    ...lesFeuilles.flatMap((f, i) => [jouer(f, images.feuilles[i]), ...ombres(f).map(o => jouer(o, images.ombres[i]))]),
    jouer(ov.querySelector('.ouverture__voile'), images.voile),
    jouer(ov.querySelector('.ouverture__papier'), images.papier),
  ];
  await Promise.all(anims.map(a => a.finished)).catch(() => {});
  clearTimeout(secours);
  naviguer(href);
}

/** Délègue le clic sur les livres d'une zone (respecte Ctrl/Cmd/Maj/clic milieu). */
export function brancherLivres(racine = document) {
  racine.addEventListener('click', e => {
    const lien = e.target.closest('a.livre[data-slug]');
    if (!lien || e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    ouvrirLivre(lien);
  });
}
