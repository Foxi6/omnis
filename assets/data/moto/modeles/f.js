/**
 * OMNIS · Moto — gamme F : les bicylindres en ligne et les monocylindres 650 (voir ../modeles.js pour les champs).
 * Versions et années : liste validée docs/moto/bmw-versions.md.
 */
import { modelesBmw } from './communs.js';

const bmw = modelesBmw('f', 'trail');

export const MODELES_F = [
  bmw('bmw-f-450-gs', 'BMW F 450 GS', 'Bicylindre 420 cm³', 2025, null, ['profil-droit']),
  bmw('bmw-f-900-gs-adventure', 'BMW F 900 GS Adventure', 'Bicylindre 895 cm³', 2023, null),
  bmw('bmw-f-900-gs', 'BMW F 900 GS', 'Bicylindre 895 cm³', 2023, null, ['trois-quarts']),
  bmw('bmw-f-800-gs-k80', 'BMW F 800 GS', 'K80 · bicylindre 895 cm³', 2023, null),
  bmw('bmw-f-900-xr', 'BMW F 900 XR', 'Bicylindre 895 cm³', 2020, null, ['trois-quarts', 'profil-droit', 'arriere'], 'routiere'),
  bmw('bmw-f-900-r', 'BMW F 900 R', 'Bicylindre 895 cm³', 2020, null, ['profil-droit', 'avant'], 'roadster'),
  bmw('bmw-f-850-gs-adventure', 'BMW F 850 GS Adventure', 'Bicylindre 853 cm³', 2019, 2023, ['profil-droit']),
  bmw('bmw-f-850-gs', 'BMW F 850 GS', 'Bicylindre 853 cm³', 2018, 2023, ['trois-quarts', 'profil-droit', 'profil-gauche']),
  bmw('bmw-f-750-gs', 'BMW F 750 GS', 'Bicylindre 853 cm³', 2018, 2023, ['trois-quarts', 'profil-gauche', 'arriere']),
  bmw('bmw-f-800-gs-adventure', 'BMW F 800 GS Adventure', 'K75 · bicylindre 798 cm³', 2013, 2018, ['trois-quarts']),
  bmw('bmw-f-800-gt', 'BMW F 800 GT', 'K71 · bicylindre 798 cm³', 2012, 2019, ['trois-quarts', 'profil-gauche', 'arriere'], 'routiere'),
  bmw('bmw-f-700-gs', 'BMW F 700 GS', 'K70 · bicylindre 798 cm³', 2012, 2018, ['trois-quarts', 'profil-droit']),
  bmw('bmw-f-800-r', 'BMW F 800 R', 'K73 · bicylindre 798 cm³', 2009, 2019, ['trois-quarts', 'profil-gauche'], 'roadster'),
  bmw('bmw-f-800-gs-k72', 'BMW F 800 GS', 'K72 · bicylindre 798 cm³', 2008, 2018, ['trois-quarts', 'profil-droit']),
  bmw('bmw-f-650-gs-bicylindre', 'BMW F 650 GS (bicylindre)', 'K72 · bicylindre 798 cm³', 2008, 2012, ['trois-quarts', 'profil-droit', 'profil-gauche', 'arriere']),
  bmw('bmw-f-800-st', 'BMW F 800 ST', 'Bicylindre 798 cm³', 2006, 2012, ['trois-quarts', 'profil-droit'], 'routiere'),
  bmw('bmw-f-800-s', 'BMW F 800 S', 'Bicylindre 798 cm³', 2006, 2012, ['profil-droit', 'profil-gauche'], 'sportive'),
  bmw('bmw-f-650-cs', 'BMW F 650 CS Scarver', 'Monocylindre 652 cm³', 2001, 2005, ['trois-quarts', 'profil-droit'], 'roadster'),
  bmw('bmw-f-650-gs-dakar', 'BMW F 650 GS Dakar', 'R13 · monocylindre 652 cm³', 2000, 2007, ['trois-quarts', 'profil-gauche', 'arriere']),
  bmw('bmw-f-650-gs-mono', 'BMW F 650 GS (monocylindre)', 'R13 · monocylindre 652 cm³', 2000, 2007, ['trois-quarts', 'profil-droit', 'arriere']),
  bmw('bmw-f-650-st', 'BMW F 650 ST Strada', 'Monocylindre 652 cm³', 1997, 2000, [], 'roadster'),
  bmw('bmw-f-650', 'BMW F 650 Funduro', 'Monocylindre 652 cm³', 1993, 2000, ['trois-quarts', 'profil-droit']),
];
