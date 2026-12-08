/**
 * OMNIS · Moto — gamme K : fiches techniques (voir ../fiches-techniques.js pour les champs).
 * Chiffres relevés sur Moto-Planète et Wikipédia (de, en) le 2026-12-08 ; quand les
 * sources se contredisent sans moyen de trancher, la valeur est omise ou sa méthode de
 * pesée marquée « non précisée ». Les « À retenir » sont rédigés pour OMNIS.
 */
import { mp, de, en, CARDAN_6, CARDAN_5 } from './communs.js';

const RELEVE = '2026-12-08';
const SIX_TRAVERS = 'Six cylindres en ligne monté en travers, refroidi par liquide';
const QUATRE_TRAVERS = 'Quatre cylindres en ligne monté en travers, refroidi par liquide';
const QUATRE_LONG = 'Quatre cylindres en ligne couché dans le sens de la longueur, refroidi par liquide';
/* Moteur commun à toute la famille K 1600 (chiffres d'avant la mise à jour de 2022). */
const K1600 = {
  cylindree: { cm3: 1649 },
  architecture: SIX_TRAVERS,
  puissance: { ch: 160, kw: 118, tr: 7750 },
  couple: { nm: 175, tr: 5250 },
  transmission: CARDAN_6,
};
const WIKI_K1600 = [de('BMW_K_1600_GT', 'BMW K 1600 GT'), en('BMW_K1600', 'BMW K1600')];

export const FICHES_K = {
  'bmw-k-1600-grand-america': {
    ...K1600,
    poids: { kg: 364, mesure: 'tous pleins faits' },
    selle: { mm: 780 },
    reservoir: { l: 26.5 },
    aRetenir: [
      'Présentée en novembre 2017, elle dérive de la K 1600 B.',
      'Elle y ajoute un top-case, des plateformes repose-pieds, des arceaux de protection du moteur et une aide électrique à la marche arrière.',
      'Elle est vendue surtout en Amérique du Nord.',
    ],
    sources: [mp('bmw/6871/K-1600-Grand-America-2018', 'BMW K 1600 Grand America 2018'), ...WIKI_K1600],
    releve: RELEVE,
  },
  'bmw-k-1600-b': {
    ...K1600,
    poids: { kg: 336, mesure: 'tous pleins faits' },
    selle: { mm: 780 },
    reservoir: { l: 26.5 },
    aRetenir: [
      'Présentée en mars 2017, c’est un « bagger », de l’anglais bag (sacoche) : arrière abaissé et valises qui s’effilent vers l’arrière.',
      'Elle vise d’abord le marché nord-américain.',
      'Elle garde le six-cylindres de 160 ch des autres K 1600.',
    ],
    sources: [mp('bmw/6257/K-1600-B-2017', 'BMW K 1600 B 2017'), ...WIKI_K1600],
    releve: RELEVE,
  },
  'bmw-k-1600-gtl': {
    ...K1600,
    poids: { kg: 348, mesure: 'tous pleins faits' },
    selle: { mm: 750 },
    reservoir: { l: 26.5 },
    aRetenir: [
      'C’est la version grand tourisme de la K 1600 GT : selle d’une seule pièce, guidon plus proche du pilote et réservoir porté de 24 à 26,5 litres.',
      'Son top-case est livré de série.',
      'Elle remplace la K 1200 LT.',
    ],
    sources: [mp('bmw/2952/K-1600-GTL-2011', 'BMW K 1600 GTL 2011'), ...WIKI_K1600],
    releve: RELEVE,
  },
  'bmw-k-1600-gt': {
    ...K1600,
    poids: { kg: 319, mesure: 'tous pleins faits' },
    selle: { mm: 810, note: 'réglable jusqu’à 830 mm' },
    reservoir: { l: 24 },
    aRetenir: [
      'Elle inaugure en 2011 le six-cylindres en ligne de 1649 cm³ et 160 ch, commun à toute la famille K 1600.',
      'Elle remplace la K 1300 GT.',
      'Depuis la mise à jour de 2022, son couple passe de 175 à 180 Nm.',
    ],
    sources: [mp('bmw/2967/K-1600-GT-2011', 'BMW K 1600 GT 2011'), de('BMW_K_1600_GT'), en('BMW_K1600')],
    releve: RELEVE,
  },
  'bmw-k-1300-gt': {
    cylindree: { cm3: 1293 },
    architecture: QUATRE_TRAVERS,
    puissance: { ch: 160, kw: 118, tr: 9000 },
    poids: { kg: 255, mesure: 'à sec' },
    selle: { mm: 820 },
    reservoir: { l: 24 },
    transmission: CARDAN_6,
    aRetenir: [
      'Elle remplace la K 1200 GT fin 2008 ; la K 1600 GT lui succède en 2011.',
      'Sa roue avant est guidée par le Duolever, une suspension propre à BMW, et ses deux valises latérales sont livrées de série.',
    ],
    sources: [mp('bmw/101/K-1300-GT-2009', 'BMW K 1300 GT 2009'), de('BMW_K_1300_GT')],
    releve: RELEVE,
  },
  'bmw-k-1300-r': {
    cylindree: { cm3: 1293 },
    architecture: QUATRE_TRAVERS,
    puissance: { ch: 173, kw: 127, tr: 9250 },
    couple: { nm: 140, tr: 8250 },
    poids: { kg: 243, mesure: 'tous pleins faits' },
    selle: { mm: 820, note: 'selle basse de 790 mm en option' },
    reservoir: { l: 19 },
    transmission: CARDAN_6,
    aRetenir: [
      'Elle succède à la K 1200 R avec 173 ch, soit 10 de plus.',
      'Comme elle, elle associe un quatre-cylindres monté en travers et une suspension avant Duolever.',
    ],
    sources: [mp('bmw/100/K-1300-R-2009', 'BMW K 1300 R 2009'), de('BMW_K_1300_R'), en('BMW_K1300R')],
    releve: RELEVE,
  },
  'bmw-k-1300-s': {
    cylindree: { cm3: 1293 },
    architecture: QUATRE_TRAVERS,
    puissance: { ch: 175, kw: 129, tr: 9250 },
    couple: { nm: 140, tr: 8250 },
    poids: { kg: 254, mesure: 'tous pleins faits' },
    selle: { mm: 820 },
    reservoir: { l: 19 },
    transmission: CARDAN_6,
    aRetenir: [
      'Elle succède à la K 1200 S avec 175 ch, soit 8 de plus.',
      'Son moteur est incliné de 55° vers l’avant pour abaisser le centre de gravité.',
    ],
    sources: [mp('bmw/99/K-1300-S-2009', 'BMW K 1300 S 2009'), de('BMW_K_1300_S'), en('BMW_K1300S')],
    releve: RELEVE,
  },
  'bmw-k-1200-r-sport': {
    cylindree: { cm3: 1157 },
    architecture: QUATRE_TRAVERS,
    puissance: { ch: 163, kw: 120, tr: 10250 },
    selle: { mm: 820 },
    reservoir: { l: 19 },
    transmission: CARDAN_6,
    aRetenir: [
      'C’est une K 1200 R habillée d’un demi-carénage, avec les phares asymétriques de la R 1200 S.',
      'Elle garde les 163 ch du roadster.',
    ],
    sources: [mp('bmw/842/K-1200-R-Sport-2007', 'BMW K 1200 R Sport 2007'), de('BMW_K_1200_R_Sport')],
    releve: RELEVE,
  },
  'bmw-k-1200-gt-k44': {
    cylindree: { cm3: 1157 },
    architecture: QUATRE_TRAVERS,
    puissance: { ch: 152, kw: 112, tr: 9500 },
    couple: { nm: 130, tr: 7750 },
    poids: { kg: 282, mesure: 'tous pleins faits' },
    selle: { mm: 820, note: 'réglable jusqu’à 840 mm' },
    reservoir: { l: 24 },
    transmission: CARDAN_6,
    aRetenir: [
      'Cette deuxième génération reprend le quatre-cylindres en travers de la K 1200 S, réglé ici à 152 ch.',
      'La K 1300 GT la remplace fin 2008.',
    ],
    sources: [mp('bmw/1876/K-1200-GT-2006', 'BMW K 1200 GT 2006'), de('BMW_K_1200_GT'), en('BMW_K1200GT')],
    releve: RELEVE,
  },
  'bmw-k-1200-r': {
    cylindree: { cm3: 1157 },
    architecture: QUATRE_TRAVERS,
    puissance: { ch: 163, kw: 120, tr: 10250 },
    couple: { nm: 127, tr: 8250 },
    poids: { kg: 237, mesure: 'tous pleins faits' },
    selle: { mm: 820 },
    reservoir: { l: 19 },
    transmission: CARDAN_6,
    aRetenir: [
      'Jusqu’à la Suzuki B-King de 2007, c’était le « muscle bike » de série le plus puissant du monde, avec 163 ch.',
      'Elle passe de 0 à 100 km/h en 2,9 secondes.',
    ],
    sources: [mp('bmw/838/K-1200-R-2005', 'BMW K 1200 R 2005'), de('BMW_K_1200_R'), en('BMW_K1200R')],
    releve: RELEVE,
  },
  'bmw-k-1200-s': {
    cylindree: { cm3: 1157 },
    architecture: QUATRE_TRAVERS,
    puissance: { ch: 167, kw: 123, tr: 10250 },
    couple: { nm: 130, tr: 8250 },
    poids: { kg: 248, mesure: 'tous pleins faits' },
    transmission: CARDAN_6,
    aRetenir: [
      'Jusqu’à fin 2008, c’était la moto de série la plus puissante construite en Allemagne, avec 167 ch.',
      'C’est la première moto de série dont la roue avant est guidée par le Duolever.',
      'Son moteur est incliné de 55° vers l’avant.',
    ],
    sources: [mp('bmw/167/K-1200-S-2005', 'BMW K 1200 S 2005'), de('BMW_K_1200_S')],
    releve: RELEVE,
  },
  'bmw-k-1200-gt-k41': {
    cylindree: { cm3: 1171 },
    architecture: QUATRE_LONG,
    puissance: { ch: 130, kw: 96, tr: 8750 },
    poids: { kg: 309, mesure: 'tous pleins faits' },
    selle: { mm: 790, note: 'réglable jusqu’à 820 mm' },
    reservoir: { l: 21 },
    transmission: CARDAN_6,
    aRetenir: [
      'Présentée à l’Intermot 2002, elle reprend presque tout de la K 1200 RS : moteur, partie-cycle et freins.',
      'Son quatre-cylindres couché dans le sens de la longueur est surnommé « Flying Brick » (la brique volante).',
    ],
    sources: [mp('bmw/1872/K-1200-GT-2002', 'BMW K 1200 GT 2002'), de('BMW_K_1200_GT'), en('BMW_K1200GT')],
    releve: RELEVE,
  },
  'bmw-k-1200-lt': {
    cylindree: { cm3: 1171 },
    architecture: QUATRE_LONG,
    puissance: { ch: 98, kw: 73, tr: 6750 },
    couple: { nm: 115 },
    poids: { kg: 378, mesure: 'tous pleins faits' },
    selle: { mm: 770, note: 'réglable jusqu’à 800 mm' },
    reservoir: { l: 24 },
    transmission: CARDAN_5,
    aRetenir: [
      'Dès son lancement, elle a un régulateur de vitesse, une marche arrière assistée par le démarreur et une bulle à réglage électrique.',
      'Son top-case et ses deux valises offrent environ 120 litres de rangement.',
      'En 2004, sa puissance passe de 98 à 116 ch.',
    ],
    sources: [mp('bmw/865/K-1200-LT-1999', 'BMW K 1200 LT 1999'), de('BMW_K_1200_LT')],
    releve: RELEVE,
  },
  'bmw-k-1200-rs': {
    cylindree: { cm3: 1171 },
    architecture: QUATRE_LONG,
    puissance: { ch: 130, kw: 96, tr: 8750 },
    couple: { nm: 117, tr: 6750 },
    poids: { kg: 285, mesure: 'tous pleins faits' },
    selle: { mm: 770, note: 'réglable jusqu’à 800 mm' },
    reservoir: { l: 20.5 },
    transmission: CARDAN_6,
    aRetenir: [
      'Son quatre-cylindres de 130 ch est couché dans le sens de la longueur ; la K 1200 GT de 2002 reprend presque toute sa base.',
      'Ses successeurs les plus directs sont la K 1200 S, sportive, et la K 1200 GT de 2006, routière, toutes deux à moteur monté en travers.',
    ],
    sources: [mp('bmw/2724/K-1200-RS-2001', 'BMW K 1200 RS 2001'), de('BMW_K_1200_RS'), en('BMW_K1200RS')],
    releve: RELEVE,
  },
};
