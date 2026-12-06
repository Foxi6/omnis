/** OMNIS — page d'accueil : hero vivant, aperçu des collections, transition des portes. */
import { initSite, mouvementReduit, naviguer, enNavigation, preparerArrivee, auRetour } from './site.js';
import { icone } from './icones.js';
import { CATEGORIES } from './data.js';
import { rayonnageAdaptatif, brancherLivres, aleatoire } from './livre.js';
import { courbe } from './mouvement.js';

initSite();

/* ---------- Icônes des piliers ---------- */
document.querySelectorAll('[data-icone]').forEach(el => { el.innerHTML = icone(el.dataset.icone); });

/* ---------- Poussière dorée dans la lumière du temple ---------- */
const poussiere = document.querySelector('[data-poussiere]');
if (poussiere && !mouvementReduit()) {
  const rng = aleatoire(42);
  const frag = document.createDocumentFragment();
  for (let i = 0; i < 28; i++) {
    const s = document.createElement('span');
    const x = 34 + rng() * 32;
    s.style.cssText = `--x:${x.toFixed(1)}%;--y:${(48 + rng() * 40).toFixed(1)}%;--s:${(2 + rng() * 3.5).toFixed(1)}px;` +
      `--duree:${(9 + rng() * 10).toFixed(1)}s;--retard:${(-rng() * 18).toFixed(1)}s;--dx:${((rng() - 0.5) * 6).toFixed(1)}cqw;--o:${(0.35 + rng() * 0.5).toFixed(2)}`;
    frag.append(s);
  }
  poussiere.append(frag);
}

/* ---------- Léger parallaxe du hero ---------- */
const parallaxe = document.querySelector('.hero__parallaxe');
if (parallaxe && !mouvementReduit()) {
  let attente = 0;
  const maj = () => { attente = 0; const y = Math.min(window.scrollY, innerHeight); parallaxe.style.transform = `translate3d(0, ${(y * 0.28).toFixed(1)}px, 0)`; };
  window.addEventListener('scroll', () => { if (!attente) attente = requestAnimationFrame(maj); }, { passive: true });
}

/* ---------- Section finale : étoiles, colonnes, triglyphes ---------- */
const NS = 'http://www.w3.org/2000/svg';
const svgEl = (nom, attrs) => { const e = document.createElementNS(NS, nom); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); return e; };
const etoiles = document.querySelector('[data-etoiles]');
if (etoiles) {
  const rng = aleatoire(2026);
  for (let i = 0; i < 170; i++) {
    const c = svgEl('circle', { cx: (rng() * 1600).toFixed(1), cy: (Math.pow(rng(), 1.35) * 900).toFixed(1), r: (0.4 + Math.pow(rng(), 3) * 1.6).toFixed(2), opacity: (0.3 + rng() * 0.7).toFixed(2) });
    if (rng() < 0.35) { c.classList.add('scintille'); c.style.setProperty('--duree', `${(2.5 + rng() * 4).toFixed(1)}s`); c.style.setProperty('--retard', `${(-rng() * 5).toFixed(1)}s`); }
    etoiles.append(c);
  }
}
const colonnes = document.querySelector('[data-colonnes]');
if (colonnes) {
  const n = 8, x0 = 500, x1 = 1100 - 34, pas = (x1 - x0) / (n - 1);
  for (let i = 0; i < n; i++) {
    const x = x0 + i * pas;
    colonnes.append(
      svgEl('rect', { x: x.toFixed(1), y: 330, width: 34, height: 242 }),
      svgEl('rect', { x: (x - 5).toFixed(1), y: 322, width: 44, height: 9 }),
    );
    for (const dx of [9, 17, 25]) colonnes.append(svgEl('path', { d: `M${(x + dx).toFixed(1)} 334V568`, fill: 'none', 'stroke-width': 0.6, opacity: 0.45 }));
  }
}
const triglyphes = document.querySelector('[data-triglyphes]');
if (triglyphes) {
  for (let x = 488; x < 1112; x += 39) triglyphes.append(svgEl('path', { d: `M${x} 278v18M${x + 5} 278v18M${x + 10} 278v18`, fill: 'none' }));
}

/* ---------- Aperçu des collections ---------- */
const apercu = document.querySelector('[data-apercu]');
if (apercu) {
  rayonnageAdaptatif(apercu, CATEGORIES, { parEtagere: false, rangeesMin: 1, graine: 11 });
  brancherLivres(apercu);
}

/* ==========================================================================
   Transition : ouverture des portes du temple
   ========================================================================== */
function battantSVG() {
  const studs = [];
  for (let x = 30; x <= 210; x += 22.5) studs.push(`<circle cx="${x}" cy="345" r="3.2"/><circle cx="${x}" cy="375" r="3.2"/>`);
  return `<svg viewBox="0 0 240 690" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <linearGradient id="pb-bois" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#2a1a0e"/><stop offset=".45" stop-color="#3d2716"/><stop offset="1" stop-color="#22150b"/>
      </linearGradient>
      <linearGradient id="pb-panneau" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#1f140b"/><stop offset=".5" stop-color="#2e1d10"/><stop offset="1" stop-color="#1a1009"/>
      </linearGradient>
      <linearGradient id="pb-or" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#f3d9a3"/><stop offset=".5" stop-color="#c5a16b"/><stop offset="1" stop-color="#8a6a3c"/>
      </linearGradient>
      <pattern id="pb-veinage" width="12" height="690" patternUnits="userSpaceOnUse">
        <path d="M3 0 C5 120 1 260 4 400 S2 600 5 690" stroke="#000" stroke-opacity=".18" fill="none"/>
        <path d="M9 0 C7 160 11 300 8 460 S10 620 8 690" stroke="#fff" stroke-opacity=".03" fill="none"/>
      </pattern>
    </defs>
    <rect width="240" height="690" fill="url(#pb-bois)"/>
    <rect width="240" height="690" fill="url(#pb-veinage)"/>
    <g fill="none" stroke="url(#pb-or)">
      <rect x="8" y="8" width="224" height="674" stroke-width="3.5"/>
      <rect x="17" y="17" width="206" height="656" stroke-width="1" opacity=".6"/>
    </g>
    <rect x="32" y="38" width="176" height="262" rx="3" fill="url(#pb-panneau)" stroke="url(#pb-or)" stroke-width="1.6"/>
    <rect x="40" y="46" width="160" height="246" rx="2" fill="none" stroke="#c5a16b" stroke-opacity=".35"/>
    <g color="#d6b47a" fill="none" stroke="currentColor" transform="translate(120 170) scale(2.85) translate(-32 -29)">${icone('laurier').replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>
    <circle cx="120" cy="168" r="50" fill="#1a1009" stroke="url(#pb-or)" stroke-width="3"/>
    <circle cx="120" cy="168" r="43" fill="none" stroke="#c5a16b" stroke-opacity=".5"/>
    <image href="assets/img/logo-chouette-or.webp" x="80" y="133" width="80" height="73" preserveAspectRatio="xMidYMid meet"/>
    <g fill="url(#pb-or)">${studs.join('')}</g>
    <path d="M24 360H216" stroke="url(#pb-or)" stroke-width="1.2"/>
    <rect x="32" y="400" width="176" height="252" rx="3" fill="url(#pb-panneau)" stroke="url(#pb-or)" stroke-width="1.6"/>
    <path d="M120 428 L184 526 L120 624 L56 526 Z" fill="none" stroke="url(#pb-or)" stroke-width="1.6"/>
    <path d="M120 458 L164 526 L120 594 L76 526 Z" fill="none" stroke="#c5a16b" stroke-opacity=".45"/>
    <circle cx="120" cy="526" r="13" fill="none" stroke="url(#pb-or)" stroke-width="1.6"/>
    <circle cx="120" cy="526" r="4" fill="url(#pb-or)"/>
    <g fill="none" stroke="url(#pb-or)" stroke-width="3">
      <circle cx="214" cy="372" r="15"/>
    </g>
    <circle cx="214" cy="354" r="5" fill="url(#pb-or)"/>
  </svg>`;
}

function cadreSVG() {
  const assises = [];
  for (let y = 60, n = 0; y < 900; y += 58, n++) {
    assises.push(`<path d="M0 ${y}H1600" />`);
    for (let x = (n % 2) * 70; x < 1600; x += 140) assises.push(`<path d="M${x} ${y}v58" />`);
  }
  const fut = x => {
    let s = `<rect x="${x}" y="96" width="110" height="764" fill="url(#pc-colonne)"/>`;
    for (let i = 1; i < 7; i++) s += `<path d="M${x + i * 15.7} 100V856" stroke="#000" stroke-opacity=".22"/>`;
    s += `<rect x="${x - 14}" y="70" width="138" height="26" fill="url(#pc-pierre-claire)"/><rect x="${x - 6}" y="60" width="122" height="12" fill="url(#pc-pierre-claire)"/>`;
    s += `<rect x="${x - 12}" y="856" width="134" height="18" fill="url(#pc-pierre-claire)"/>`;
    return s;
  };
  const brasero = x => `
    <ellipse class="portes__feu" cx="${x}" cy="700" rx="150" ry="150" fill="url(#pc-lueur)"/>
    <path d="M${x - 46} 720 h92 l-16 26 h-60z" fill="#3a2a18" stroke="#c5a16b" stroke-width="2"/>
    <rect x="${x - 8}" y="746" width="16" height="100" fill="#2a1e12" stroke="#c5a16b" stroke-opacity=".6"/>
    <path d="M${x - 34} 846 h68 l8 14 h-84z" fill="#2a1e12" stroke="#c5a16b" stroke-opacity=".6"/>
    <path class="portes__feu" d="M${x} 720 c-26-18-20-46 0-74 c4 18 20 26 18 48 c8-8 10-18 8-26 c14 20 6 44-26 52z" fill="#ffcf7d"/>`;
  return `<svg class="portes__cadre" viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <linearGradient id="pc-mur" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#1c1712"/><stop offset=".55" stop-color="#3b3128"/><stop offset="1" stop-color="#241d17"/>
      </linearGradient>
      <linearGradient id="pc-colonne" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#2a231c"/><stop offset=".35" stop-color="#8f8068"/><stop offset=".55" stop-color="#b3a283"/><stop offset=".8" stop-color="#6a5c49"/><stop offset="1" stop-color="#2a231c"/>
      </linearGradient>
      <linearGradient id="pc-pierre-claire" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#93826a"/><stop offset=".5" stop-color="#6e604d"/><stop offset="1" stop-color="#3f362b"/>
      </linearGradient>
      <radialGradient id="pc-lueur"><stop offset="0" stop-color="#ffbf6a" stop-opacity=".55"/><stop offset="1" stop-color="#ff9a3a" stop-opacity="0"/></radialGradient>
      <clipPath id="pc-mur-clip"><path clip-rule="evenodd" d="M0 0H1600V900H0Z M520 130V868H1080V130Z"/></clipPath>
      <radialGradient id="pc-vignette" cx="50%" cy="55%" r="70%"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".8"/></radialGradient>
    </defs>
    <path fill-rule="evenodd" fill="url(#pc-mur)" d="M0 0H1600V900H0Z M560 170V860H1040V170Z"/>
    <g stroke="#000" stroke-opacity=".25" fill="none" clip-path="url(#pc-mur-clip)">${assises.join('')}</g>
    <path fill-rule="evenodd" fill="url(#pc-pierre-claire)" d="M520 130H1080V868H1040V170H560V868H520Z"/>
    <path d="M532 142H1068V868M532 868V142" fill="none" stroke="#c5a16b" stroke-opacity=".75" stroke-width="2"/>
    <path d="M552 162H1048V860M552 860V162" fill="none" stroke="#c5a16b" stroke-opacity=".4"/>
    <rect x="490" y="96" width="620" height="34" fill="url(#pc-pierre-claire)"/>
    <rect x="500" y="104" width="600" height="18" fill="none" stroke="#c5a16b" stroke-opacity=".7"/>
    <text x="800" y="119" text-anchor="middle" font-family="Cinzel, serif" font-size="15" letter-spacing="9" fill="#3a2a16">BIBLIOTHECA · OMNIS</text>
    ${fut(300)}${fut(1190)}
    ${brasero(170)}${brasero(1430)}
    <g fill="#3b332a" stroke="#000" stroke-opacity=".3">
      <rect x="430" y="860" width="740" height="14"/><rect x="380" y="874" width="840" height="14"/><rect x="330" y="888" width="940" height="14"/>
    </g>
    <rect width="1600" height="900" fill="url(#pc-vignette)"/>
  </svg>`;
}

/**
 * Avancée à travers la porte, sans éclair : la grande salle est un calque placé
 * derrière l'encadrement, cadré exactement comme le fond de la bibliothèque.
 * L'encadrement (proche) grandit vite et sort de l'écran ; la salle (lointaine)
 * grandit peu et s'immobilise sur le cadrage final. La page suivante s'affiche
 * avec la même image : le changement de page est invisible.
 * Renvoie les images clés de l'encadrement et de la salle, échantillonnées.
 */
function avanceeDansLaSalle(echelleFinale) {
  const vw = innerWidth, vh = innerHeight;
  // Géométrie de la scène (16/9, couvre l'écran) et de l'ouverture de la porte, sans transformation.
  const W = Math.max(vw, (vh * 16) / 9), H = (W * 9) / 16;
  const gauche = (vw - W) / 2, haut = (vh - H) / 2;
  const ox = gauche + 0.5 * W, oy = haut + 0.58 * H; // transform-origin de .portes__scene
  const porte = { g: gauche + 0.35 * W, h: haut + 0.189 * H, d: gauche + 0.65 * W };
  // Échelle minimale de la salle (ancrée en bas au centre) pour remplir l'ouverture à l'échelle s.
  const besoin = s => {
    const h = Math.max(0, oy + s * (porte.h - oy));
    const g = Math.max(0, ox + s * (porte.g - ox));
    const d = Math.min(vw, ox + s * (porte.d - ox));
    return Math.min(1, Math.max((vh - h) / vh, 1 - (2 * g) / vw, (2 * d) / vw - 1));
  };
  const avance = courbe(0.5, 0, 0.3, 1);
  const pose = courbe(0.3, 0.1, 0.3, 1);
  const N = 72;
  const echelles = Array.from({ length: N + 1 }, (_, n) => 1 + (echelleFinale - 1) * avance(n / N));
  let fin = echelles.findIndex(s => besoin(s) >= 1);
  if (fin <= 0) fin = N;
  const depart = Math.min(1, besoin(1) + 0.02);
  const cadre = [], salle = [];
  echelles.forEach((s, n) => {
    const base = depart + (1 - depart) * pose(Math.min(1, n / fin));
    cadre.push({ transform: `scale(${s.toFixed(4)})` });
    salle.push({ transform: `scale(${Math.max(base, besoin(s)).toFixed(4)})` });
  });
  return { cadre, salle };
}

function entrerDansLeTemple(href) {
  if (enNavigation() || document.querySelector('.portes')) return;
  if (mouvementReduit() || !Element.prototype.animate) { naviguer(href); return; }
  preparerArrivee('portes');
  const secours = setTimeout(() => naviguer(href), 4200);

  const ov = document.createElement('div');
  ov.className = 'portes';
  ov.setAttribute('aria-hidden', 'true');
  ov.innerHTML = `
    <div class="portes__salle">
      <img src="assets/img/interieur-1660.webp" srcset="assets/img/interieur-830.webp 830w, assets/img/interieur-1660.webp 1660w" sizes="max(100vw, 178vh)" alt="">
    </div>
    <div class="portes__scene">
      <div class="portes__eclat"></div>
      <div class="portes__battants">
        <div class="portes__battant portes__battant--g">${battantSVG()}</div>
        <div class="portes__battant portes__battant--d">${battantSVG()}</div>
      </div>
      ${cadreSVG()}
    </div>
    <span class="portes__passer">Cliquer pour passer</span>`;
  document.body.append(ov);
  document.body.classList.add('en-transition');

  const passer = () => { clearTimeout(secours); naviguer(href); };
  ov.addEventListener('click', passer);
  const echap = e => { if (e.key === 'Escape') passer(); };
  document.addEventListener('keydown', echap);

  const scene = document.querySelector('[data-scene-temple]');
  const heroVisible = scene && scene.getBoundingClientRect().bottom > innerHeight * 0.55 && window.scrollY < innerHeight * 0.5;
  const t0 = heroVisible ? 420 : 0;
  const animations = [];
  const anim = (el, kf, opts) => { const a = el.animate(kf, { fill: 'forwards', ...opts }); animations.push(a); return a; };

  if (heroVisible) anim(scene, [{ transform: 'scale(1)' }, { transform: 'scale(2.6)' }], { duration: 950, easing: 'cubic-bezier(.55,0,.4,1)' });
  anim(ov, [{ opacity: 0 }, { opacity: 1 }], { duration: 480, delay: t0, easing: 'ease-out' });
  const sc = ov.querySelector('.portes__scene');
  anim(sc, [{ transform: 'scale(1.16)' }, { transform: 'scale(1)' }], { duration: 760, delay: t0, easing: 'cubic-bezier(.2,.7,.3,1)' });
  const tPortes = t0 + 640;
  const [g, d] = ov.querySelectorAll('.portes__battant');
  const ouverture = { duration: 1000, delay: tPortes, easing: 'cubic-bezier(.6,.02,.3,1)' };
  anim(g, [{ transform: 'rotateY(0deg)', '--ombre': 0 }, { transform: 'rotateY(-104deg)', '--ombre': 0.55 }], ouverture);
  anim(d, [{ transform: 'rotateY(0deg)', '--ombre': 0 }, { transform: 'rotateY(104deg)', '--ombre': 0.55 }], ouverture);
  // Lumière douce dans l'ouverture (jamais d'éclair), qui s'efface quand on entre.
  anim(ov.querySelector('.portes__eclat'), [{ opacity: 0 }, { opacity: 0.55, offset: 0.4 }, { opacity: 0 }], { duration: 1700, delay: tPortes, easing: 'ease-in-out' });

  const tAvance = tPortes + 380, dAvance = 1350;
  const { cadre, salle } = avanceeDansLaSalle(3.6);
  anim(sc, cadre, { duration: dAvance, delay: tAvance });
  const arrivee = anim(ov.querySelector('.portes__salle'), salle, { duration: dAvance, delay: tAvance, fill: 'both' });
  anim(ov.querySelector('.portes__battants'), [{ opacity: 1 }, { opacity: 1, offset: 0.55 }, { opacity: 0 }], { duration: dAvance, delay: tAvance });

  arrivee.finished.then(() => { clearTimeout(secours); naviguer(href); }).catch(() => {});

  auRetour(() => {
    animations.forEach(a => a.cancel());
    scene?.getAnimations().forEach(a => a.cancel());
    ov.remove();
    document.body.classList.remove('en-transition');
    document.removeEventListener('keydown', echap);
  });
}

document.addEventListener('click', e => {
  const lien = e.target.closest('a[data-entrer]');
  if (!lien || e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  entrerDansLeTemple(lien.href);
});
