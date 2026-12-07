/**
 * OMNIS — icônes SVG (trait or, style gravure). Aucune dépendance au DOM.
 * icone(nom, classe) renvoie une chaîne <svg> décorative (aria-hidden).
 */

const C = 32; // centre des icônes 64×64

function engrenage() {
  const n = 10, ro = 22, ri = 17.5, w = (Math.PI / n) * 0.48;
  const pts = [];
  for (let i = 0; i < n; i++) {
    const a = (i * 2 * Math.PI) / n;
    for (const [ang, r] of [[a - w * 1.55, ri], [a - w, ro], [a + w, ro], [a + w * 1.55, ri]]) {
      pts.push(`${(C + r * Math.cos(ang)).toFixed(2)} ${(C + r * Math.sin(ang)).toFixed(2)}`);
    }
  }
  return `<path d="M${pts.join('L')}Z"/><circle cx="32" cy="32" r="9"/><circle cx="32" cy="32" r="3" fill="currentColor"/>`;
}

function laurier() {
  const cx = 32, cy = 29, r = 21;
  const pt = t => [cx + r * Math.cos((t * Math.PI) / 180), cy + r * Math.sin((t * Math.PI) / 180)];
  const feuille = 'M0 0C2.6-2.6 2.6-6.4 0-9.5C-2.6-6.4-2.6-2.6 0 0Z';
  let g = '';
  const [sx, sy] = pt(96), [ex, ey] = pt(244);
  g += `<path d="M${sx.toFixed(2)} ${sy.toFixed(2)}A${r} ${r} 0 0 1 ${ex.toFixed(2)} ${ey.toFixed(2)}" stroke-width="1.6"/>`;
  for (let t = 104; t <= 240; t += 17) {
    const [x, y] = pt(t);
    const dx = -Math.sin((t * Math.PI) / 180), dy = Math.cos((t * Math.PI) / 180);
    const base = (Math.atan2(dx, -dy) * 180) / Math.PI;
    for (const tilt of [-42, 38]) {
      g += `<path d="${feuille}" transform="translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${(base + tilt).toFixed(1)})" fill="currentColor" stroke="none"/>`;
    }
  }
  const [tx, ty] = pt(246);
  g += `<path d="${feuille}" transform="translate(${tx.toFixed(2)} ${ty.toFixed(2)}) rotate(${(Math.atan2(-Math.sin((246 * Math.PI) / 180), -Math.cos((246 * Math.PI) / 180)) * 180) / Math.PI})" fill="currentColor" stroke="none"/>`;
  return `<g>${g}</g><g transform="matrix(-1 0 0 1 64 0)">${g}</g>`;
}

// Moto de profil, réutilisée par les icônes de chapitre de la collection Moto.
const MOTO = `<circle cx="14" cy="43" r="9"/><circle cx="50" cy="43" r="9"/>
        <circle cx="14" cy="43" r="5" stroke-width="1.1"/><circle cx="50" cy="43" r="5" stroke-width="1.1"/>
        <circle cx="14" cy="43" r="1.8" fill="currentColor" stroke="none"/><circle cx="50" cy="43" r="1.8" fill="currentColor" stroke="none"/>
        <path d="M4.5 38a10.5 10.5 0 0 1 13-7.5" stroke-width="1.6"/>
        <path d="M41 36.5a10.5 10.5 0 0 1 13-3" stroke-width="1.6"/>
        <path d="M14 43l8.5-12.5H30"/>
        <path d="M18 28.5c3.6-1.9 8.4-1.9 12 0"/>
        <path d="M29.5 31.5c.8-4.6 10.5-5.6 13.5-1.4l-1.4 3.4H30z" fill="currentColor" stroke="none"/>
        <path d="M50 43l-7.5-22.5"/>
        <path d="M38.5 20.5h6.5c1.6 0 2.6-1 2.8-2.4"/>
        <circle cx="46.5" cy="26" r="2.3" fill="currentColor" stroke="none"/>
        <path d="M27.5 35h11.5v8H27.5z" fill="currentColor" stroke="none"/>
        <path d="M30 37.6h6.5M30 40.4h6.5" stroke="#000" stroke-opacity=".45" stroke-width="1.1"/>
        <path d="M39 38.5l6-9.5"/>
        <path d="M23.5 47h13l2.5-2.5" stroke-width="1.6"/>`;

const ICONES = {
  sablier: {
    d: `<path d="M15 8h34M15 56h34"/><path d="M18 8v48M46 8v48" stroke-width="1.4"/>
        <path d="M21 8v3c0 10 10 13 10 21s-10 11-10 21v3M43 8v3c0 10-10 13-10 21s10 11 10 21v3"/>
        <path d="M25 16h14c-1 5-5 8-7 11-2-3-6-6-7-11z" fill="currentColor" stroke="none"/>
        <path d="M32 33v9" stroke-width="1.2" stroke-dasharray="1.6 2.2"/>
        <path d="M24 54c1-5 4-8 8-9 4 1 7 4 8 9z" fill="currentColor" stroke="none"/>`,
  },
  atome: {
    d: `<circle cx="32" cy="32" r="3.6" fill="currentColor"/>
        <ellipse cx="32" cy="32" rx="24" ry="9"/>
        <ellipse cx="32" cy="32" rx="24" ry="9" transform="rotate(60 32 32)"/>
        <ellipse cx="32" cy="32" rx="24" ry="9" transform="rotate(-60 32 32)"/>`,
  },
  colonne: {
    d: `<path d="M13 11h38"/>
        <path d="M17 11c-5 0-7 3-7 6s3 5 6 4c2-1 2-3 0-4M47 11c5 0 7 3 7 6s-3 5-6 4c-2-1-2-3 0-4"/>
        <path d="M18 18h28M20 21h24"/>
        <path d="M21 21v29M43 21v29"/><path d="M26.5 23v26M32 23v26M37.5 23v26" stroke-width="1.3"/>
        <path d="M18 50h28M14 55h36"/>`,
  },
  lyre: {
    d: `<path d="M22 50h20"/>
        <path d="M25 50c-8-6-12-14-10-24 1-6 4-10 8-12M39 50c8-6 12-14 10-24-1-6-4-10-8-12"/>
        <path d="M23 14c-1-4-6-5-8-1M41 14c1-4 6-5 8-1"/>
        <path d="M17 21h30"/>
        <path d="M27 21v28M32 21v28M37 21v28" stroke-width="1.3"/>`,
  },
  engrenage: { d: engrenage() },
  moto: { d: MOTO },
  // Chapitres de la collection Moto
  'moto-question': {
    d: `<g transform="translate(7.4 17.4) scale(.78)">${MOTO}</g>
        <path d="M25.5 10.5c0-3.9 2.9-6.5 6.5-6.5s6.5 2.6 6.5 6.5c0 5-6.5 5.4-6.5 10.6"/>
        <circle cx="32" cy="25.6" r="1.7" fill="currentColor" stroke="none"/>`,
  },
  route: {
    d: `<path d="M9 58L27 9M55 58L37 9"/>
        <path d="M18 9h28" stroke-width="1.2"/>
        <path d="M32 57v-7M32 45v-5.5M32 35.5v-4.2M32 27.5v-3.2M32 20.5v-2.4M32 15v-1.6" stroke-width="2.4"/>
        <path d="M49 40l4-1.5 1 8.5-4 1z" stroke-width="1.3"/>`,
  },
  drapeau: {
    d: `<path d="M14 7v51"/><circle cx="14" cy="5.5" r="2" fill="currentColor" stroke="none"/>
        <path d="M14 9h38v24H14"/>
        <path d="M14 9h9.5v8H14zM33 9h9.5v8H33zM23.5 17H33v8h-9.5zM42.5 17H52v8h-9.5zM14 25h9.5v8H14zM33 25h9.5v8H33z" fill="currentColor" stroke="none"/>`,
  },
  motos: {
    d: `<g transform="translate(2 4.4) scale(.55)" opacity=".6">${MOTO}</g>
        <g transform="translate(11.2 20.6) scale(.72)">${MOTO}</g>`,
  },
  avion: {
    d: `<path d="M32 5c2.3 0 3.3 3.2 3.3 6.4V23l19.2 11.2v5.2l-19.2-5.4v11.4l6.2 4.6v3.6L32 51l-9.5 2.6V50l6.2-4.6V34L9.5 39.4v-5.2L28.7 23V11.4C28.7 8.2 29.7 5 32 5z"/>
        <path d="M20.5 30.6v4.6M43.5 30.6v4.6" stroke-width="3"/>
        <path d="M32 12v8" stroke-width="1.2" stroke-dasharray="1.4 2"/>`,
  },
  casque: {
    d: `<path d="M17 34c0-12 6.5-20 15-20s15 8 15 20v9c0 4 1.5 7 3.5 10.5H36V43.5l3-3V35h-5.5v7.6L32 44.2l-1.5-1.6V35H25v5.5l3 3v10H13.5c2-3.5 3.5-6.5 3.5-10.5z"/>
        <path d="M28.5 14.6V7.5c0-2.6 1.5-4.4 3.5-4.4s3.5 1.8 3.5 4.4v7.1"/>
        <path d="M32 5v9" stroke-width="1.1"/>
        <path d="M20.5 30.5c3.3-4.8 7.2-7.2 11.5-7.2s8.2 2.4 11.5 7.2" stroke-width="1.2" opacity=".75"/>`,
  },
  globe: {
    d: `<circle cx="32" cy="27" r="16"/>
        <path d="M32 11c-6 4-8 10-8 16s2 12 8 16c6-4 8-10 8-16s-2-12-8-16z" stroke-width="1.4"/>
        <path d="M16 27h32M18.6 19h26.8M18.6 35h26.8" stroke-width="1.4"/>
        <path d="M45 8.5a23 23 0 0 1-22 41" />
        <path d="M32 49.5V54M23 56h18"/>`,
  },
  laurier: { d: laurier() },
  livre: {
    d: `<path d="M32 18c-6-4-14-5-22-4v32c8-1 16 0 22 4 6-4 14-5 22-4V14c-8-1-16 0-22 4z"/>
        <path d="M32 18v32"/>
        <path d="M16 22c4 0 8 1 11 2.5M16 29c4 0 8 1 11 2.5M16 36c4 0 8 1 11 2.5M48 22c-4 0-8 1-11 2.5M48 29c-4 0-8 1-11 2.5M48 36c-4 0-8 1-11 2.5" stroke-width="1.3"/>`,
  },
  boussole: {
    d: `<circle cx="32" cy="32" r="22"/><circle cx="32" cy="32" r="17" stroke-width="1" opacity=".55"/>
        <path d="M32 11l5 21-5 21-5-21z"/><path d="M32 11l5 21H27z" fill="currentColor" stroke="none"/>
        <path d="M11 32l21-4 21 4-21 4z" stroke-width="1.3"/>
        <circle cx="32" cy="32" r="2.4" fill="currentColor"/>`,
  },
  flambeau: {
    d: `<path d="M26.5 31h11l-3 25h-5z"/><path d="M23 26h18l-2 5H25z"/>
        <path d="M32 4c6 7 9 11 9 15a9 9 0 0 1-18 0c0-4 3-8 9-15z"/>
        <path d="M32 12c3 4 4.5 6 4.5 8a4.5 4.5 0 0 1-9 0c0-2 1.5-4 4.5-8z" fill="currentColor" stroke="none"/>`,
  },
  // Icônes d'interface (24×24)
  loupe: { vb: 24, sw: 1.8, d: `<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>` },
  fleche: { vb: 24, sw: 1.8, d: `<path d="M4 12h15M13 6l6 6-6 6"/>` },
  retour: { vb: 24, sw: 1.8, d: `<path d="M20 12H5M11 6l-6 6 6 6"/>` },
  menu: { vb: 24, sw: 1.8, d: `<path d="M3 7h18M3 12h18M3 17h18"/>` },
  fermer: { vb: 24, sw: 1.8, d: `<path d="M6 6l12 12M18 6L6 18"/>` },
};

export const NOMS_ICONES = Object.keys(ICONES);

export function icone(nom, classe = '') {
  const i = Object.hasOwn(ICONES, nom) ? ICONES[nom] : null;
  if (!i) return '';
  const vb = i.vb ?? 64;
  const sw = i.sw ?? 2;
  return `<svg class="icone ${classe}" viewBox="0 0 ${vb} ${vb}" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${i.d}</svg>`;
}
