/**
 * OMNIS · Moto — gamme S · M : les sportives à quatre cylindres et leurs versions M (voir ../modeles.js pour les champs).
 * Versions et années : liste validée docs/moto/bmw-versions.md.
 */
import { modelesBmw } from './communs.js';

const bmw = modelesBmw('s-m', 'sportive');

export const MODELES_SM = [
  bmw('bmw-m-1000-xr', 'BMW M 1000 XR', 'Quatre cylindres 999 cm³', 2024, null, ['trois-quarts'], 'routiere'),
  bmw('bmw-m-1000-r', 'BMW M 1000 R', 'Quatre cylindres 999 cm³', 2022, null, ['avant', 'arriere'], 'roadster'),
  bmw('bmw-m-1000-rr', 'BMW M 1000 RR', 'K66 · quatre cylindres 999 cm³', 2021, null, ['trois-quarts', 'avant', 'arriere']),
  bmw('bmw-s-1000-r-k63', 'BMW S 1000 R', 'K63 · 2e génération', 2021, null, ['profil-droit'], 'roadster'),
  bmw('bmw-s-1000-xr-k69', 'BMW S 1000 XR', 'K69 · 2e génération', 2020, null, ['trois-quarts', 'profil-gauche', 'arriere'], 'routiere'),
  bmw('bmw-s-1000-rr-k67', 'BMW S 1000 RR', 'K67 · 3e génération', 2019, null, ['trois-quarts']),
  bmw('bmw-s-1000-xr-k49', 'BMW S 1000 XR', '1re génération', 2015, 2019, ['profil-droit'], 'routiere'),
  bmw('bmw-s-1000-rr-k46-2015', 'BMW S 1000 RR', 'K46 · 2e génération', 2015, 2018, ['trois-quarts', 'arriere']),
  bmw('bmw-s-1000-r-k47', 'BMW S 1000 R', 'K47 · 1re génération', 2013, 2020, ['trois-quarts', 'profil-droit'], 'roadster'),
  bmw('bmw-hp4', 'BMW HP4', 'K42 · quatre cylindres 999 cm³', 2012, 2014, ['trois-quarts', 'profil-gauche']),
  bmw('bmw-s-1000-rr-k46', 'BMW S 1000 RR', 'K46 · 1re génération', 2009, 2014, ['trois-quarts', 'profil-droit']),
];
