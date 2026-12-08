/**
 * OMNIS · Moto — gamme G : les monocylindres (voir ../modeles.js pour les champs).
 * Versions et années : liste validée docs/moto/bmw-versions.md.
 */
import { modelesBmw } from './communs.js';

const bmw = modelesBmw('g', 'trail');

export const MODELES_G = [
  bmw('bmw-g-310-gs', 'BMW G 310 GS', 'K02 · monocylindre 313 cm³', 2017, 2025, ['trois-quarts', 'profil-droit', 'profil-gauche', 'arriere']),
  bmw('bmw-g-310-r', 'BMW G 310 R', 'K03 · monocylindre 313 cm³', 2015, null, ['profil-gauche'], 'roadster'),
  bmw('bmw-g-650-gs-sertao', 'BMW G 650 GS Sertão', 'R13 · monocylindre 652 cm³', 2012, 2014),
  bmw('bmw-g-650-gs', 'BMW G 650 GS', 'R13 · monocylindre 652 cm³', 2009, 2015, ['trois-quarts', 'profil-gauche', 'profil-droit', 'arriere']),
  bmw('bmw-g-450-x', 'BMW G 450 X', 'K16 · monocylindre 450 cm³', 2008, 2011, ['trois-quarts'], 'enduro'),
  bmw('bmw-g-650-xmoto', 'BMW G 650 Xmoto', 'K15 · monocylindre 652 cm³', 2006, 2009, ['trois-quarts'], 'supermotard'),
  bmw('bmw-g-650-xcountry', 'BMW G 650 Xcountry', 'K15 · monocylindre 652 cm³', 2006, 2009, ['trois-quarts']),
  bmw('bmw-g-650-xchallenge', 'BMW G 650 Xchallenge', 'K15 · monocylindre 652 cm³', 2006, 2009, ['trois-quarts', 'profil-gauche', 'arriere'], 'enduro'),
];
