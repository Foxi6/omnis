/**
 * OMNIS · Moto — gamme G : fiches techniques (voir ../fiches-techniques.js pour les champs).
 * Chiffres relevés sur Moto-Planète et Wikipédia (de, en) le 2026-12-08 ; quand les
 * sources se contredisent sans moyen de trancher, la valeur est omise ou sa méthode de
 * pesée marquée « non précisée ». Les « À retenir » sont rédigés pour OMNIS.
 */
import { mp, mpAnnee, de, en, CHAINE_6, CHAINE_5 } from './communs.js';

const RELEVE = '2026-12-08';
const MONOCYLINDRE = 'Monocylindre refroidi par liquide';
/* Le monocylindre de 313 cm³ des G 310, fabriqué par TVS. */
const MOTEUR_313 = {
  cylindree: { cm3: 313 },
  architecture: MONOCYLINDRE,
  puissance: { ch: 34, kw: 25, tr: 9500 },
  couple: { nm: 28, tr: 7500 },
  reservoir: { l: 11 },
  transmission: CHAINE_6,
};
/* Le monocylindre de 652 cm³ des G 650 GS et Sertão (48 ch). */
const MOTEUR_652_GS = {
  cylindree: { cm3: 652 },
  architecture: MONOCYLINDRE,
  puissance: { ch: 48, kw: 35, tr: 6500 },
  couple: { nm: 60, tr: 5000 },
  reservoir: { l: 14 },
  transmission: CHAINE_5,
};
/* Le monocylindre Rotax de 652 cm³ des G 650 X (53 ch). */
const MOTEUR_652_X = {
  cylindree: { cm3: 652 },
  architecture: MONOCYLINDRE,
  puissance: { ch: 53, kw: 39, tr: 7000 },
  couple: { nm: 60, tr: 5250 },
  transmission: CHAINE_5,
};
const G_650_GS = [de('BMW_G_650_GS'), en('BMW_G650GS')];
const G_650_X = [de('BMW_G_650_X'), en('BMW_G650X_series', 'BMW G650X series')];
const INTERMOT_2006 = 'Présentée à l’Intermot de Cologne en 2006 avec les Xcountry et Xchallenge, elle était assemblée en Italie, chez Aprilia à Scorzè.';

export const FICHES_G = {
  'bmw-g-310-gs': {
    ...MOTEUR_313,
    poids: { kg: 169.5, mesure: 'tous pleins faits' },
    selle: { mm: 835 },
    aRetenir: [
      'Présentée à l’EICMA de 2016, elle reprend le style GS et son « bec de canard » sur la base de la G 310 R.',
      'Pensée d’abord pour les marchés émergents d’Amérique du Sud et d’Asie, elle est fabriquée en Inde par TVS, à Hosur.',
      'La mise à jour de 2020 lui apporte un phare à LED, un accélérateur électronique et la norme Euro 5.',
    ],
    sources: [mp('bmw/6356/G-310-GS-2017', 'BMW G 310 GS 2017'), de('BMW_G_310_GS'), en('BMW_G_310_GS', 'BMW G 310 GS')],
    releve: RELEVE,
  },
  'bmw-g-310-r': {
    ...MOTEUR_313,
    poids: { kg: 158.5, mesure: 'tous pleins faits' },
    selle: { mm: 785 },
    aRetenir: [
      'Présentée à l’EICMA en novembre 2015, c’est la plus petite BMW récente, accessible au permis A2.',
      'Issue du concept G 310 Stunt, elle a une culasse retournée : admission à l’avant, échappement à l’arrière. Conçue à Munich, elle est fabriquée par TVS à Hosur.',
      'Des problèmes de qualité à l’usine indienne ont retardé les livraisons jusqu’à la mi-mars 2017.',
    ],
    sources: [mp('bmw/6504/G-310-R-2017', 'BMW G 310 R 2017'), mpAnnee(2026), de('BMW_G_310_R'), en('BMW_G_310_R', 'BMW G 310 R')],
    releve: RELEVE,
  },
  'bmw-g-650-gs-sertao': {
    ...MOTEUR_652_GS,
    selle: { mm: 860 },
    aRetenir: [
      'Sertão désigne une région de savane au Brésil : c’est une G 650 GS plus tout-terrain, avec roue avant de 21 pouces à rayons, suspensions allongées et sabot moteur.',
      'Sortie en 2012, elle comble le vide laissé par la F 650 GS Dakar.',
      'Elle garde le moteur de 48 ch de la G 650 GS.',
    ],
    sources: [mp('bmw/4522/G-650-GS-Sertao-2013', 'BMW G 650 GS Sertão 2013'), mpAnnee(2012), mpAnnee(2015), ...G_650_GS],
    releve: RELEVE,
  },
  'bmw-g-650-gs': {
    ...MOTEUR_652_GS,
    poids: { kg: 192, mesure: 'tous pleins faits' },
    aRetenir: [
      'Héritière du monocylindre F 650 GS, elle est produite à Manaus, au Brésil, dès décembre 2009 pour le marché local, puis vendue en Allemagne à partir de 2011.',
      'Son moteur est fabriqué en Chine par Loncin.',
      'Par rapport à la F 650 GS, son réservoir passe de 17,3 à 14 l et ses phares deviennent asymétriques.',
    ],
    sources: [mp('bmw/3079/G-650-GS-2011', 'BMW G 650 GS 2011'), mpAnnee(2015), mpAnnee(2016), ...G_650_GS],
    releve: RELEVE,
  },
  'bmw-g-450-x': {
    cylindree: { cm3: 449.5 },
    architecture: MONOCYLINDRE,
    puissance: { ch: 41, kw: 30, tr: 7000 },
    couple: { nm: 43, tr: 6500 },
    poids: { kg: 121, mesure: 'tous pleins faits' },
    reservoir: { l: 8 },
    transmission: CHAINE_5,
    aRetenir: [
      'Présentée à l’EICMA de Milan le 6 novembre 2007, c’est une vraie enduro, faite pour concurrencer les 450 japonaises et KTM.',
      'Son pignon de sortie est placé sur l’axe du bras oscillant : la chaîne travaille presque sans variation de tension.',
      'Faute de ventes, elle s’arrête après trois ans ; son moteur, fabriqué par Kymco à Taïwan, équipe ensuite des Husqvarna.',
    ],
    sources: [mp('bmw/6739/G-450-X-2008', 'BMW G 450 X 2008'), de('BMW_G_450_X'), en('BMW_G450X')],
    releve: RELEVE,
  },
  'bmw-g-650-xmoto': {
    ...MOTEUR_652_X,
    aRetenir: [
      INTERMOT_2006,
      'C’est une supermotard : suspensions longues, jantes coulées de 17 pouces, pneus routiers et disque avant de 320 mm.',
      'La plus rare des trois : 2 692 exemplaires produits, dont 768 vendus en Allemagne.',
    ],
    sources: G_650_X,
    releve: RELEVE,
  },
  'bmw-g-650-xcountry': {
    ...MOTEUR_652_X,
    aRetenir: [
      'C’est un scrambler : une routière qui accepte les pistes faciles, sur roues à rayons de 19 et 17 pouces.',
      'La plus vendue des trois : 6 462 exemplaires produits, dont 4 529 en Allemagne.',
      'Son monocylindre Rotax de 652 cm³ donne 53 ch ; à partir de 2008, le moteur est fabriqué en Chine.',
    ],
    sources: G_650_X,
    releve: RELEVE,
  },
  'bmw-g-650-xchallenge': {
    ...MOTEUR_652_X,
    poids: { kg: 156, mesure: 'tous pleins faits' },
    aRetenir: [
      INTERMOT_2006,
      'C’est une vraie enduro : roues à rayons de 21 et 18 pouces et, comme la HP2 Enduro, un amortisseur arrière à air ; 270 mm de débattement.',
      'Jugée trop lourde face à la concurrence, elle s’est peu vendue : 3 899 exemplaires produits.',
    ],
    sources: G_650_X,
    releve: RELEVE,
  },
};
