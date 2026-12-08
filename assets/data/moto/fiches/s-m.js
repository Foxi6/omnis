/**
 * OMNIS · Moto — gamme S · M : fiches techniques (voir ../fiches-techniques.js pour les champs).
 * Chiffres relevés sur Moto-Planète et Wikipédia (de, en) le 2026-12-08 ; quand les
 * sources se contredisent sans moyen de trancher, la valeur est omise ou sa méthode de
 * pesée marquée « non précisée ». Les « À retenir » sont rédigés pour OMNIS.
 */
import { mp, de, en, CHAINE_6 } from './communs.js';

const RELEVE = '2026-12-08';
/* Tous les modèles de la gamme partagent la base du quatre-cylindres de 999 cm³. */
const MOTEUR = {
  cylindree: { cm3: 999 },
  architecture: 'Quatre cylindres en ligne monté en travers, refroidi par liquide',
  transmission: CHAINE_6,
};

export const FICHES_SM = {
  'bmw-m-1000-xr': {
    ...MOTEUR,
    puissance: { ch: 201, kw: 148, tr: 12750 },
    couple: { nm: 113 },
    poids: { kg: 223, mesure: 'tous pleins faits' },
    selle: { mm: 850 },
    reservoir: { l: 20 },
    aRetenir: [
      'Dévoilée en prototype au Tourist Trophy de l’île de Man en juin 2023, elle est vendue depuis début 2024.',
      'C’est une S 1000 XR au moteur plus poussé, 201 ch, avec des ailerons qui appuient l’avant à partir de 100 km/h.',
      'La taille de son arrière ne permet pas d’y monter des valises rigides.',
    ],
    sources: [mp('bmw/10096/M-1000-XR-2024', 'BMW M 1000 XR 2024'), de('BMW_M_1000_XR')],
    releve: RELEVE,
  },
  'bmw-m-1000-r': {
    ...MOTEUR,
    puissance: { ch: 210, kw: 154, tr: 13750 },
    couple: { nm: 113, tr: 11000 },
    poids: { kg: 199, mesure: 'tous pleins faits' },
    selle: { mm: 840 },
    reservoir: { l: 16.5 },
    aRetenir: [
      'Présentée en octobre 2022, c’est une S 1000 R poussée à 210 ch, capable de 280 km/h.',
      'Ses ailerons plaquent l’avant au sol : 11 kg d’appui à 220 km/h.',
      'Elle reprend les freins M de la M 1000 RR.',
    ],
    sources: [mp('bmw/9602/M-1000-R-2023', 'BMW M 1000 R 2023'), de('BMW_S_1000_R', 'BMW S 1000 R')],
    releve: RELEVE,
  },
  'bmw-m-1000-rr': {
    ...MOTEUR,
    puissance: { ch: 212, kw: 156, tr: 14500 },
    couple: { nm: 113, tr: 11000 },
    poids: { kg: 192, mesure: 'tous pleins faits' },
    selle: { mm: 832 },
    reservoir: { l: 16 },
    aRetenir: [
      'Dévoilée en septembre 2020, c’est la première moto BMW à porter le M de la division sportive BMW M.',
      'Pensée comme base pour la compétition, elle a des ailerons, des freins de course développés avec Nissin et 212 ch.',
      'Le carbone du carénage et des roues abaisse son poids à 192 kg tous pleins faits.',
    ],
    sources: [mp('bmw/8490/M-1000-RR-2021', 'BMW M 1000 RR 2021'), de('BMW_S_1000_RR', 'BMW S 1000 RR'), en('BMW_S1000RR', 'BMW S1000RR')],
    releve: RELEVE,
  },
  'bmw-s-1000-r-k63': {
    ...MOTEUR,
    puissance: { ch: 165, kw: 121, tr: 11000 },
    couple: { nm: 114, tr: 9250 },
    poids: { kg: 199, mesure: 'tous pleins faits' },
    reservoir: { l: 16.5 },
    aRetenir: [
      'Cette deuxième génération, sortie fin 2020, reprend la base de la S 1000 RR K67 : cadre en aluminium, boucle arrière et bras oscillant.',
      'Elle abandonne les phares asymétriques de la première génération.',
      'Son guidon large et presque droit se règle sur deux positions.',
    ],
    sources: [mp('bmw/8599/S-1000-R-2021', 'BMW S 1000 R 2021'), de('BMW_S_1000_R')],
    releve: RELEVE,
  },
  'bmw-s-1000-xr-k69': {
    ...MOTEUR,
    puissance: { ch: 165, kw: 121, tr: 11000 },
    couple: { nm: 114, tr: 9250 },
    poids: { kg: 226, mesure: 'tous pleins faits' },
    reservoir: { l: 20 },
    aRetenir: [
      'Cette deuxième génération, présentée en 2019, a le même moteur de 165 ch que la S 1000 R K63.',
      'C’est la première moto à réguler le frein moteur (MSR), pour éviter que la roue arrière ne glisse quand on rétrograde.',
      'Elle respecte la norme Euro 5 sans le système ShiftCam de la S 1000 RR.',
    ],
    sources: [mp('bmw/8383/S-1000-XR-2020', 'BMW S 1000 XR 2020'), de('BMW_S_1000_XR')],
    releve: RELEVE,
  },
  'bmw-s-1000-rr-k67': {
    ...MOTEUR,
    puissance: { ch: 207, kw: 152, tr: 13500 },
    couple: { nm: 113, tr: 11000 },
    poids: { kg: 197, mesure: 'tous pleins faits' },
    selle: { mm: 824 },
    reservoir: { l: 16.5 },
    aRetenir: [
      'Présentée à l’EICMA fin 2018, elle a un moteur entièrement nouveau avec le ShiftCam, qui fait varier la levée des soupapes d’admission.',
      'Avec 207 ch pour 197 kg tous pleins faits, elle gagne 8 ch et perd 7 kg par rapport à la version de 2015.',
      'Elle abandonne les phares asymétriques.',
    ],
    sources: [mp('bmw/7354/S-1000-RR-2019', 'BMW S 1000 RR 2019'), de('BMW_S_1000_RR'), en('BMW_S1000RR')],
    releve: RELEVE,
  },
  'bmw-s-1000-xr-k49': {
    ...MOTEUR,
    puissance: { ch: 160, kw: 118, tr: 11000 },
    couple: { nm: 112, tr: 9250 },
    poids: { kg: 228, mesure: 'tous pleins faits' },
    selle: { mm: 840 },
    reservoir: { l: 20 },
    aRetenir: [
      'XR veut dire « crossover » : présentée à l’EICMA en novembre 2014, c’est une routière haute dérivée de la S 1000 R.',
      'BMW la vend comme une « Adventure Sport », entre trail et sportive.',
      'C’est le quatrième modèle à quatre cylindres de la série S, assemblé comme les autres à Berlin.',
    ],
    sources: [mp('bmw/5453/S-1000-XR-2015', 'BMW S 1000 XR 2015'), de('BMW_S_1000_XR'), en('BMW_S1000XR')],
    releve: RELEVE,
  },
  'bmw-s-1000-rr-k46-2015': {
    ...MOTEUR,
    puissance: { ch: 199, kw: 146, tr: 13500 },
    couple: { nm: 113, tr: 10500 },
    poids: { kg: 204, mesure: 'tous pleins faits' },
    selle: { mm: 815 },
    reservoir: { l: 17.5 },
    aRetenir: [
      'La mise à jour de 2015 lui donne 199 ch, soit 6 de plus, avec une culasse, une admission et un échappement revus pour la norme Euro 4.',
      'Son cadre est revu : 15 mm d’empattement en plus et une colonne de direction plus droite.',
      'La suspension pilotée DDC de la HP4 et le contrôle de traction DTC sont proposés en option.',
    ],
    sources: [mp('bmw/6348/S-1000-RR-2015', 'BMW S 1000 RR 2015'), de('BMW_S_1000_RR'), en('BMW_S1000RR')],
    releve: RELEVE,
  },
  'bmw-s-1000-r-k47': {
    ...MOTEUR,
    puissance: { ch: 160, kw: 118, tr: 11000 },
    couple: { nm: 112, tr: 9250 },
    poids: { kg: 207, mesure: 'tous pleins faits' },
    selle: { mm: 814 },
    reservoir: { l: 17.5 },
    aRetenir: [
      'Présentée à l’EICMA en novembre 2013, c’est une S 1000 RR sans carénage, que BMW appelle « Dynamic Roadster ».',
      'Son moteur, moins pointu que celui de la RR, donne 10 Nm de plus jusqu’à 7 500 tr/min.',
      'Son masque avant à deux phares différents, que BMW appelle « Split Face », est sa signature.',
    ],
    sources: [mp('bmw/4953/S-1000-R-2014', 'BMW S 1000 R 2014'), de('BMW_S_1000_R'), en('BMW_S1000R')],
    releve: RELEVE,
  },
  'bmw-hp4': {
    ...MOTEUR,
    puissance: { ch: 193, kw: 142, tr: 13000 },
    couple: { nm: 112, tr: 9750 },
    poids: { kg: 199, mesure: 'tous pleins faits' },
    selle: { mm: 820 },
    reservoir: { l: 17.5 },
    aRetenir: [
      'Présentée en juillet 2012, c’est une S 1000 RR plus exclusive, produite jusqu’en 2014 à Berlin.',
      'C’est la première moto de série dotée d’une suspension pilotée (DDC), qui règle l’amortissement selon la situation.',
      'Son échappement en titane la fait maigrir de 4,5 kg.',
    ],
    sources: [mp('bmw/4317/S-1000-RR-HP4-2013', 'BMW S 1000 RR HP4 2013'), de('BMW_HP4')],
    releve: RELEVE,
  },
  'bmw-s-1000-rr-k46': {
    ...MOTEUR,
    puissance: { ch: 193, kw: 142, tr: 13000 },
    couple: { nm: 112, tr: 9750 },
    poids: { kg: 204, mesure: 'tous pleins faits' },
    selle: { mm: 820 },
    reservoir: { l: 17.5 },
    aRetenir: [
      'C’est la première superbike de BMW, conçue pour le championnat du monde Superbike 2009 : 1 000 exemplaires ont d’abord été construits pour l’homologuer.',
      'Ses deux phares de formes différentes sont sa signature.',
      'Elle a été la première moto de série à proposer en option un shifter, pour monter les rapports sans débrayer.',
    ],
    sources: [mp('bmw/371/S-1000-RR-2009', 'BMW S 1000 RR 2009'), de('BMW_S_1000_RR'), en('BMW_S1000RR')],
    releve: RELEVE,
  },
};
