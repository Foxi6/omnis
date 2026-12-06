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

const echapper = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const FLEURON = `<svg class="icone" viewBox="0 0 40 14" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M20 1l4 6-4 6-4-6z" fill="currentColor"/><path d="M2 7h11M27 7h11"/><circle cx="9" cy="7" r="1.4" fill="currentColor"/><circle cx="31" cy="7" r="1.4" fill="currentColor"/></svg>`;

/* ---------- Dos de livre ---------- */
export function creerDos(cat, { taille = 'normal' } = {}) {
  const a = document.createElement('a');
  a.className = `livre${taille === 'mini' ? ' livre--mini' : ''}`;
  a.href = `categorie.html?c=${encodeURIComponent(cat.slug)}`;
  a.dataset.slug = cat.slug;
  a.setAttribute('aria-label', `${cat.titre}${cat.sousTitre ? ' — ' + cat.sousTitre : ''}`);
  a.style.setProperty('--cuir', cat.couleur);
  a.style.setProperty('--long', String(Math.max(6, [...cat.titre].length)));
  a.innerHTML = `
    <span class="livre__dos">
      <span class="livre__nerf"></span><span class="livre__nerf"></span>
      <span class="livre__fleuron">${FLEURON}</span>
      <span class="livre__cartouche"><span class="livre__titre">${echapper(cat.titre)}</span></span>
      <span class="livre__icone">${icone(cat.icone)}</span>
      <span class="livre__laurier">${icone('laurier')}</span>
      <span class="livre__nerf"></span><span class="livre__nerf"></span>
    </span>`;
  return a;
}

/** Réduit la taille des titres qui débordent de leur cartouche. */
export function ajusterTitres(racine = document) {
  racine.querySelectorAll('.livre:not(.livre--mini) .livre__titre').forEach(t => {
    t.style.fontSize = '';
    const dispo = t.parentElement.clientWidth - 4;
    if (dispo > 0 && t.scrollWidth > dispo) {
      const taille = parseFloat(getComputedStyle(t).fontSize);
      t.style.fontSize = `${Math.max(7, Math.floor(taille * dispo / t.scrollWidth * 10) / 10)}px`;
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

  const secours = setTimeout(() => naviguer(href), 2800);
  const r = lien.getBoundingClientRect();
  const T = Math.max(40, r.width), H = r.height, W = Math.round(H * 0.72);
  const vw = innerWidth, vh = innerHeight;
  const k = Math.min(Math.min(vh * 0.62, 470) / H, (vw * 0.9) / (2 * W));
  const dosHTML = lien.querySelector('.livre__dos').outerHTML;
  const titre = echapper(cat.titre);

  const ov = document.createElement('div');
  ov.className = 'ouverture';
  ov.setAttribute('aria-hidden', 'true');
  ov.style.setProperty('--papier', cat.theme?.papier ?? '#F2EBDD');
  const feuilles = [0, 1, 2].map(i => `<div class="livre3d__feuille" style="transform:translateZ(calc(var(--T) / 2 - ${1.5 + i * 0.6}px))"><div class="livre3d__recto"></div><div class="livre3d__verso"></div></div>`).join('');
  ov.innerHTML = `
    <div class="ouverture__voile"></div>
    <div class="livre3d" style="--W:${W}px;--H:${H}px;--T:${T}px;--cuir:${cat.couleur};width:${W}px;height:${H}px">
      <div class="livre3d__dos-plat"></div>
      <div class="livre3d__pages"></div>
      <div class="livre3d__dessus"></div>
      <div class="livre3d__tranche" style="--l:${T}px;--h:${H}px;--long:${Math.max(6, [...cat.titre].length)}">${dosHTML}</div>
      <div class="livre3d__page-titre">${icone(cat.icone)}<small>Collection</small><b>${titre}</b></div>
      ${feuilles}
      <div class="livre3d__plat">
        <div class="livre3d__recto"><img src="assets/img/logo-chouette-or.webp" alt=""><b>${titre}</b></div>
        <div class="livre3d__verso"></div>
      </div>
    </div>
    <div class="ouverture__papier"></div>`;
  document.body.append(ov);
  lien.classList.add('est-sorti');

  const passer = () => { clearTimeout(secours); naviguer(href); };
  ov.addEventListener('click', passer);
  const echap = e => { if (e.key === 'Escape') passer(); };
  document.addEventListener('keydown', echap);
  auRetour(() => { ov.remove(); lien.classList.remove('est-sorti'); document.removeEventListener('keydown', echap); });

  const livre = ov.querySelector('.livre3d');
  const plat = ov.querySelector('.livre3d__plat');
  const pose = (cx, cy, z, ry, s = 1) => `translate3d(${cx - W / 2}px, ${cy - H / 2}px, ${z}px) rotateY(${ry}deg) scale(${s})`;
  const x0 = r.left + T / 2, y0 = r.top + H / 2;
  const cx = vw / 2, cy = vh / 2;
  const cxOuvert = cx + (k * W) / 2;

  const voile = ov.querySelector('.ouverture__voile').animate([{ opacity: 0 }, { opacity: 1 }], { duration: 520, fill: 'forwards', easing: 'ease-out' });
  const trajet = livre.animate([
    { transform: pose(x0, y0, -W / 2, 90), offset: 0 },
    { transform: pose(x0, y0 - 6, -W / 2 + 90, 90), offset: 0.22, easing: 'cubic-bezier(.45,0,.2,1)' },
    { transform: pose((x0 + cx) / 2, (y0 + cy) / 2, 60, 52, (1 + k) / 2), offset: 0.62, easing: 'cubic-bezier(.3,0,.2,1)' },
    { transform: pose(cx, cy, 0, 0, k), offset: 1 },
  ], { duration: 760, fill: 'forwards' });
  await trajet.finished.catch(() => {});

  const ouvrir = plat.animate([{ transform: 'translateZ(calc(var(--T) / 2)) rotateY(0deg)' }, { transform: 'translateZ(calc(var(--T) / 2)) rotateY(-176deg)' }],
    { duration: 420, easing: 'cubic-bezier(.5,0,.25,1)', fill: 'forwards' });
  livre.animate([{ transform: pose(cx, cy, 0, 0, k) }, { transform: pose(cxOuvert, cy, 0, 0, k) }], { duration: 420, easing: 'cubic-bezier(.5,0,.25,1)', fill: 'forwards' });
  const tours = [...ov.querySelectorAll('.livre3d__feuille')].map((f, i) => {
    const z = 1.5 + i * 0.6;
    return f.animate([
      { transform: `translateZ(calc(var(--T) / 2 - ${z}px)) rotateY(0deg)` },
      { transform: `translateZ(calc(var(--T) / 2 - ${z}px)) rotateY(${-171 + i * 3}deg)` },
    ], { duration: 340, delay: 170 + i * 95, easing: 'cubic-bezier(.45,.05,.3,1)', fill: 'forwards' });
  });
  await Promise.all([ouvrir.finished, ...tours.map(t => t.finished)]).catch(() => {});

  const zoom = livre.animate([{ transform: pose(cxOuvert, cy, 0, 0, k) }, { transform: pose(cx, cy, 120, 0, k * 2.4) }],
    { duration: 380, easing: 'cubic-bezier(.6,0,.4,1)', fill: 'forwards' });
  ov.querySelector('.ouverture__papier').animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: 110, easing: 'ease-in', fill: 'forwards' });
  await zoom.finished.catch(() => {});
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
