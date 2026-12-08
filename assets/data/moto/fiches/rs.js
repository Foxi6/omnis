/**
 * OMNIS · Moto — gamme RS · S · ST : fiches techniques (voir ../fiches-techniques.js pour les champs).
 * Chiffres relevés sur Moto-Planète et Wikipédia (de, en) le 2026-12-08 ; quand les
 * sources se contredisent sans moyen de trancher, la valeur est omise ou sa méthode de
 * pesée marquée « non précisée ». Les « À retenir » sont rédigés pour OMNIS.
 */
import { mp, de, en, BOXER_LIQUIDE, BOXER_HUILE, CARDAN_6, CARDAN_5 } from './communs.js';

const RELEVE = '2026-12-08';

export const FICHES_RS = {
  'bmw-r-1300-rs': {
    cylindree: { cm3: 1300 },
    architecture: BOXER_LIQUIDE,
    puissance: { ch: 145, kw: 107, tr: 7750 },
    poids: { kg: 245, mesure: 'tous pleins faits' },
    selle: { mm: 790, note: 'réglable jusqu’à 815 mm' },
    reservoir: { l: 17 },
    transmission: CARDAN_6,
    aRetenir: [
      'Elle a la même puissance que les R 1300 R et R 1300 RT : 145 ch.',
      'Avec 245 kg tous pleins faits, elle pèse 36 kg de moins que la R 1300 RT.',
    ],
    sources: [mp('bmw/11284/R-1300-RS-2025', 'BMW R 1300 RS 2025'), de('BMW_R_1300_RT', 'BMW R 1300 RT')],
    releve: RELEVE,
  },
  'bmw-r-1250-rs': {
    cylindree: { cm3: 1254 },
    architecture: BOXER_LIQUIDE,
    puissance: { ch: 136, kw: 100, tr: 7750 },
    couple: { nm: 143, tr: 6250 },
    poids: { kg: 243, mesure: 'tous pleins faits' },
    selle: { mm: 820 },
    reservoir: { l: 18 },
    transmission: CARDAN_6,
    aRetenir: [
      'Elle remplace la R 1200 RS avec le boxer ShiftCam de 136 ch, soit 11 ch de plus.',
      'Son nom vient de la R 100 RS de 1976, première moto de série entièrement carénée au monde.',
    ],
    sources: [mp('bmw/7358/R-1250-RS-2019', 'BMW R 1250 RS 2019'), de('BMW_R_1250_RS'), en('BMW_R1250RS')],
    releve: RELEVE,
  },
  'bmw-r-1200-rs': {
    cylindree: { cm3: 1170 },
    architecture: BOXER_LIQUIDE,
    puissance: { ch: 125, kw: 92, tr: 7750 },
    couple: { nm: 125, tr: 6500 },
    poids: { kg: 236, mesure: 'tous pleins faits' },
    selle: { mm: 760, note: 'jusqu’à 840 mm selon la selle choisie' },
    reservoir: { l: 18 },
    transmission: CARDAN_6,
    aRetenir: [
      'Elle ramène en 2015 le nom RS au catalogue BMW et succède, de loin, à la R 1200 ST.',
      'C’est une moto semi-carénée, au boxer refroidi en partie par liquide.',
    ],
    sources: [mp('bmw/5351/R-1200-RS-2015', 'BMW R 1200 RS 2015'), de('BMW_R_1200_RS'), en('BMW_R1200RS')],
    releve: RELEVE,
  },
  'bmw-hp2-sport': {
    cylindree: { cm3: 1170 },
    architecture: 'Bicylindre à plat (boxer) à double arbre à cames en tête, refroidi par air et huile',
    puissance: { ch: 133, kw: 98, tr: 8750 },
    couple: { nm: 115, tr: 6000 },
    poids: { kg: 199, mesure: 'tous pleins faits' },
    selle: { mm: 830 },
    reservoir: { l: 16 },
    transmission: CARDAN_6,
    aRetenir: [
      'Elle reprend la base de la R 1200 S avec un boxer plus puissant, à deux arbres à cames en tête par cylindre : 133 ch.',
      'Grâce à un allègement poussé, elle ne pèse que 199 kg tous pleins faits.',
      'Un shifter de série permet de monter les rapports sans débrayer.',
    ],
    sources: [mp('bmw/816/HP2-Sport-1200-2008', 'BMW HP2 Sport 2008'), de('BMW_HP2_Sport'), en('BMW_HP2_Sport')],
    releve: RELEVE,
  },
  'bmw-r-1200-s': {
    cylindree: { cm3: 1170 },
    architecture: BOXER_HUILE,
    puissance: { ch: 122, kw: 90, tr: 8250 },
    couple: { nm: 112, tr: 6800 },
    poids: { kg: 213, mesure: 'tous pleins faits' },
    selle: { mm: 830 },
    reservoir: { l: 17 },
    transmission: CARDAN_6,
    aRetenir: [
      'Elle succède à la R 1100 S avec 24 ch de plus : 122 contre 98.',
      'Elle s’est moins bien vendue que la R 1100 S et n’est restée que trois ans au catalogue.',
    ],
    sources: [mp('bmw/834/R-1200-S-2006', 'BMW R 1200 S 2006'), de('BMW_R_1200_S')],
    releve: RELEVE,
  },
  'bmw-r-1200-st': {
    cylindree: { cm3: 1170 },
    architecture: BOXER_HUILE,
    puissance: { ch: 110, kw: 81, tr: 7500 },
    couple: { nm: 115, tr: 6000 },
    poids: { kg: 229, mesure: 'tous pleins faits' },
    reservoir: { l: 21 },
    transmission: CARDAN_6,
    aRetenir: [
      'Elle remplace la R 1150 RS en 2005, avec 15 ch de plus : 110 contre 95.',
      'Son avant au dessin inhabituel a surpris la presse à sa sortie.',
      'Elle n’est restée que trois ans au catalogue, de 2005 à 2007.',
    ],
    sources: [mp('bmw/349/R-1200-ST-2005', 'BMW R 1200 ST 2005'), de('BMW_R_1200_ST'), en('BMW_R1200ST')],
    releve: RELEVE,
  },
  'bmw-r-1150-rs': {
    cylindree: { cm3: 1130 },
    architecture: BOXER_HUILE,
    puissance: { ch: 95, kw: 70, tr: 7250 },
    transmission: CARDAN_6,
    aRetenir: [
      'Elle remplace la R 1100 RS en 2001 et passe à 6 rapports ; le dernier sert d’overdrive, pour rouler à bas régime.',
      'À partir de 2002, son moteur a deux bougies par cylindre (double allumage), pour mieux tourner et moins polluer.',
    ],
    sources: [mp('bmw/347/R-1150-RS-2001', 'BMW R 1150 RS 2001'), de('BMW_R_1150_RS')],
    releve: RELEVE,
  },
  'bmw-r-1100-s': {
    cylindree: { cm3: 1085 },
    architecture: BOXER_HUILE,
    puissance: { ch: 98, kw: 72, tr: 7500 },
    couple: { nm: 97, tr: 5750 },
    poids: { kg: 229, mesure: 'méthode non précisée' },
    selle: { mm: 800 },
    reservoir: { l: 18 },
    transmission: CARDAN_6,
    aRetenir: [
      'BMW l’a présentée en 1998 comme sa première vraie sportive maison depuis plus de 50 ans.',
      'Elle est restée au catalogue jusqu’en 2005 ; la R 1200 S l’a remplacée en 2006.',
    ],
    sources: [mp('bmw/826/R-1100-S-1999', 'BMW R 1100 S 1999'), de('BMW_R_1100_S'), en('BMW_R1100S')],
    releve: RELEVE,
  },
  'bmw-r-1100-rs': {
    cylindree: { cm3: 1085 },
    architecture: BOXER_HUILE,
    puissance: { ch: 90, kw: 66, tr: 7250 },
    poids: { kg: 239, mesure: 'méthode non précisée' },
    selle: { mm: 780, note: 'réglable jusqu’à 820 mm' },
    reservoir: { l: 23 },
    transmission: CARDAN_5,
    aRetenir: [
      'Lancée en 1993, elle était encore vendue en 2001, année où la R 1150 RS l’a remplacée.',
      'La hauteur de selle, le guidon et la bulle se règlent pour s’adapter au pilote.',
      'Sa boîte n’a que 5 rapports ; la R 1150 RS qui la remplace en a 6.',
    ],
    sources: [mp('bmw/2490/R-1100-RS-1999', 'BMW R 1100 RS 1999'), de('BMW_R_1100_RS'), en('BMW_R1100RS')],
    releve: RELEVE,
  },
};
