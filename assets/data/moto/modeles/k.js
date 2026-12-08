/**
 * OMNIS · Moto — gamme K : les BMW à moteur quatre ou six cylindres en ligne (voir ../modeles.js pour les champs).
 * Versions et années : liste validée docs/moto/bmw-versions.md.
 */
import { modelesBmw } from './communs.js';

const bmw = modelesBmw('k', 'gt');

export const MODELES_K = [
  bmw('bmw-k-1600-grand-america', 'BMW K 1600 Grand America', 'Six cylindres 1649 cm³', 2018, null),
  bmw('bmw-k-1600-b', 'BMW K 1600 B', 'Six cylindres 1649 cm³', 2017, null, ['trois-quarts']),
  bmw('bmw-k-1600-gtl', 'BMW K 1600 GTL', 'Six cylindres 1649 cm³', 2011, null, ['trois-quarts', 'profil-gauche', 'profil-droit']),
  bmw('bmw-k-1600-gt', 'BMW K 1600 GT', 'Six cylindres 1649 cm³', 2011, null, ['trois-quarts', 'profil-gauche', 'profil-droit', 'arriere']),
  bmw('bmw-k-1300-gt', 'BMW K 1300 GT', 'Quatre cylindres 1293 cm³', 2009, 2011, ['trois-quarts', 'profil-gauche'], 'routiere'),
  bmw('bmw-k-1300-r', 'BMW K 1300 R', 'Quatre cylindres 1293 cm³', 2009, 2016, ['trois-quarts', 'profil-droit', 'arriere'], 'roadster'),
  bmw('bmw-k-1300-s', 'BMW K 1300 S', 'Quatre cylindres 1293 cm³', 2008, 2015, ['trois-quarts', 'profil-gauche', 'profil-droit'], 'sportive'),
  bmw('bmw-k-1200-r-sport', 'BMW K 1200 R Sport', 'Quatre cylindres 1157 cm³', 2007, 2008, ['profil-droit', 'arriere'], 'routiere'),
  bmw('bmw-k-1200-gt-k44', 'BMW K 1200 GT', 'K44 · 4 cylindres transversal', 2006, 2008, ['trois-quarts', 'profil-gauche', 'profil-droit'], 'routiere'),
  bmw('bmw-k-1200-r', 'BMW K 1200 R', 'Quatre cylindres 1157 cm³', 2005, 2008, ['trois-quarts', 'profil-droit'], 'roadster'),
  bmw('bmw-k-1200-s', 'BMW K 1200 S', 'Quatre cylindres 1157 cm³', 2004, 2008, ['trois-quarts', 'profil-droit'], 'sportive'),
  bmw('bmw-k-1200-gt-k41', 'BMW K 1200 GT', 'K41 · 4 cylindres longitudinal', 2002, 2005, ['trois-quarts'], 'routiere'),
  bmw('bmw-k-1200-lt', 'BMW K 1200 LT', 'Quatre cylindres longitudinal 1171 cm³', 1998, 2009, ['trois-quarts', 'profil-gauche', 'profil-droit']),
  bmw('bmw-k-1200-rs', 'BMW K 1200 RS', 'Quatre cylindres longitudinal 1171 cm³', 1997, 2005, ['trois-quarts', 'profil-droit', 'avant', 'arriere'], 'routiere'),
];
