/**
 * OMNIS · Moto — gamme Heritage : fiches techniques (voir ../fiches-techniques.js pour les champs).
 * Chiffres relevés sur Moto-Planète et Wikipédia (de, en, fr) le 2026-12-08 ; quand les
 * sources se contredisent sans moyen de trancher, la valeur est omise ou sa méthode de
 * pesée marquée « non précisée ». Les « À retenir » sont rédigés pour OMNIS.
 */
import { mp, mpAnnee, de, en, fr, BOXER_HUILE, CARDAN_6, CARDAN_5 } from './communs.js';

const RELEVE = '2026-12-08';
/* Le boxer de 1 802 cm³ des R 18 (91 ch). */
const MOTEUR_1802 = {
  cylindree: { cm3: 1802 },
  architecture: BOXER_HUILE,
  puissance: { ch: 91, kw: 67, tr: 4750 },
  couple: { nm: 158, tr: 3000 },
  transmission: CARDAN_6,
};
/* Le boxer de 1 170 cm³ des R 12 nineT, R 12 S et R 12 G/S (109 ch). */
const MOTEUR_1170_R12 = {
  cylindree: { cm3: 1170 },
  architecture: BOXER_HUILE,
  puissance: { ch: 109, kw: 80, tr: 7000 },
  couple: { nm: 115, tr: 6500 },
  transmission: CARDAN_6,
};
/* Le boxer de 1 170 cm³ des R nineT dérivées, homologué Euro 4 (110 ch). */
const MOTEUR_1170_EURO4 = {
  cylindree: { cm3: 1170 },
  architecture: BOXER_HUILE,
  puissance: { ch: 110, tr: 7750 },
  couple: { nm: 116, tr: 6000 },
  transmission: CARDAN_6,
};
const R12 = de('BMW_R_12_(2024)');
const R12_EN = en('BMW_R12_(2024)');
const R18 = de('BMW_R_18');
const NINET = [de('BMW_R_nineT'), en('BMW_R_nineT')];
const R1200C = [de('BMW_R_1200_C'), en('BMW_R1200C'), fr('BMW_R_1200_C')];

export const FICHES_HERITAGE = {
  'bmw-r-12-g-s': {
    ...MOTEUR_1170_R12,
    poids: { kg: 229, mesure: 'tous pleins faits' },
    selle: { mm: 860 },
    reservoir: { l: 15.5 },
    aRetenir: [
      'Sortie au printemps 2025, elle rend hommage à la R 80 G/S de 1980, la toute première GS.',
      'Roue avant de 21 pouces, 210 mm de débattement à l’avant et un mode de conduite Enduro : c’est la R 12 du tout-terrain.',
      'C’est la seule R 12 qui n’existe pas en version bridée pour le permis A2.',
    ],
    sources: [mp('bmw/11241/1200-R-12-GS-2025', 'BMW R 12 G/S 2025'), R12],
    releve: RELEVE,
  },
  'bmw-r-12-s': {
    ...MOTEUR_1170_R12,
    poids: { kg: 220, mesure: 'tous pleins faits' },
    selle: { mm: 795 },
    reservoir: { l: 16 },
    aRetenir: [
      'Présentée un an après les R 12 et R 12 nineT, c’est une série spéciale qui rappelle la R 90 S de 1973.',
      'Elle reprend la technique de la R 12 nineT, avec des roues à rayons de série.',
      'Son shifter, qui permet de changer de rapport sans embrayer, est fourni de série.',
    ],
    sources: [mp('bmw/10969/1200-R-12-S-2025', 'BMW R 12 S 2025'), R12],
    releve: RELEVE,
  },
  'bmw-r-12-ninet': {
    ...MOTEUR_1170_R12,
    poids: { kg: 220, mesure: 'tous pleins faits' },
    selle: { mm: 795 },
    reservoir: { l: 16 },
    aRetenir: [
      'C’est le roadster de la famille R 12, présenté fin novembre 2023 pour remplacer la R nineT.',
      'Elle a deux roues de 17 pouces, une fourche réglable et 120 mm de débattement, 30 de plus que la R 12.',
      'Son réservoir de 16 l est en aluminium ; elle propose les modes de conduite Road, Rain et Dynamic.',
    ],
    sources: [mp('bmw/9864/1200-R-12-NineT-2024', 'BMW R 12 nineT 2024'), R12, R12_EN],
    releve: RELEVE,
  },
  'bmw-r-12': {
    cylindree: { cm3: 1170 },
    architecture: BOXER_HUILE,
    puissance: { ch: 95, kw: 70, tr: 6500 },
    couple: { nm: 110, tr: 6000 },
    poids: { kg: 227, mesure: 'tous pleins faits' },
    selle: { mm: 754 },
    reservoir: { l: 14 },
    transmission: CARDAN_6,
    aRetenir: [
      'Présentée fin novembre 2023 avec la R 12 nineT, elle succède à la R nineT en version custom.',
      'Elle reprend le nom d’une BMW des années 1930, que la marque a fait protéger à nouveau en 2021 et 2022.',
      'Roue avant de 19 pouces et arrière de 16 ; comme la R 18, elle propose les modes de conduite Roll et Rock.',
    ],
    sources: [mp('bmw/10169/1200-R-12-2024', 'BMW R 12 2024'), R12, R12_EN],
    releve: RELEVE,
  },
  'bmw-r-18-roctane': {
    ...MOTEUR_1802,
    poids: { kg: 374, mesure: 'tous pleins faits' },
    selle: { mm: 720 },
    reservoir: { l: 16 },
    aRetenir: [
      'Sortie en mai 2023, c’est la R 18 au style sombre : moteur peint en noir, guidon relevé et selle à deux niveaux.',
      'Roue avant de 21 pouces et arrière de 18 ; son compteur est logé dans le phare, comme sur les BMW des années 1930 à 1970.',
      'Ses valises rigides contiennent 27 litres chacune.',
    ],
    sources: [mp('bmw/9863/1800-R-18-Roctane-2023', 'BMW R 18 Roctane 2023'), R18],
    releve: RELEVE,
  },
  'bmw-r-18-transcontinental': {
    ...MOTEUR_1802,
    poids: { kg: 427, mesure: 'tous pleins faits' },
    selle: { mm: 740 },
    reservoir: { l: 24 },
    aRetenir: [
      'C’est la R 18 de grand tourisme : elle ajoute un grand top-case aux valises et au carénage de la R 18 B.',
      'Avec 427 kg tous pleins faits, c’est la plus lourde des R 18.',
      'En septembre 2025, un groupe de motards allemands en a offert une, blanche nacrée, au pape Léon XIV.',
    ],
    sources: [mp('bmw/8841/1800-R-18-Transcontinental-2022', 'BMW R 18 Transcontinental 2022'), R18],
    releve: RELEVE,
  },
  'bmw-r-18-b': {
    ...MOTEUR_1802,
    poids: { kg: 398, mesure: 'tous pleins faits' },
    selle: { mm: 720 },
    reservoir: { l: 24 },
    aRetenir: [
      'Présentée fin juillet 2021, c’est la R 18 « Bagger » : carénage fixé au guidon, valises latérales fixes et roue avant de 19 pouces.',
      'Elle peut recevoir un régulateur de vitesse adaptatif, dont le radar est logé dans le carénage, et une sono Marshall jusqu’à six haut-parleurs.',
      'Son réservoir passe à 24 l, contre 16 l pour la R 18.',
    ],
    sources: [mp('bmw/8840/1800-R-18-B-2022', 'BMW R 18 B 2022'), R18],
    releve: RELEVE,
  },
  'bmw-r-18-classic': {
    ...MOTEUR_1802,
    poids: { kg: 365, mesure: 'tous pleins faits' },
    selle: { mm: 710 },
    reservoir: { l: 16 },
    aRetenir: [
      'Présentée fin juillet 2021 avec les R 18 B et Transcontinental, c’est une R 18 de voyage : pare-brise, sacoches et selle passager, tous démontables.',
      'Sa roue avant passe à 16 pouces, avec un pneu large de 130 mm ; deux phares additionnels portent aussi les clignotants.',
      'Elle pèse 365 kg tous pleins faits, 20 kg de plus que la R 18.',
    ],
    sources: [mp('bmw/8515/1800-R-18-Classic-2021', 'BMW R 18 Classic 2021'), R18],
    releve: RELEVE,
  },
  'bmw-r-18': {
    ...MOTEUR_1802,
    poids: { kg: 345, mesure: 'tous pleins faits' },
    selle: { mm: 690 },
    reservoir: { l: 16 },
    aRetenir: [
      'Son boxer de 1 802 cm³ est le plus gros jamais monté sur une moto BMW : plus de 150 Nm entre 2 000 et 4 000 tr/min.',
      'Son style reprend la R 5 de 1936 : cadre double berceau, cardan apparent et amortisseur caché qui imite un cadre rigide.',
      'Présentée sur Internet en avril 2020 à cause du Covid-19, elle a été immatriculée à 1 339 exemplaires en Allemagne en 2021, devant la R 1250 RT.',
    ],
    sources: [mp('bmw/8343/1800-R-18-2020', 'BMW R 18 2020'), R18, en('BMW_R18'), fr('BMW_R_18')],
    releve: RELEVE,
  },
  'bmw-r-ninet-urban-gs': {
    ...MOTEUR_1170_EURO4,
    puissance: { ch: 110, kw: 81, tr: 7750 },
    poids: { kg: 221, mesure: 'tous pleins faits' },
    selle: { mm: 850 },
    reservoir: { l: 17 },
    aRetenir: [
      'Présentée à l’EICMA le 10 novembre 2016, elle rend hommage à la R 80 G/S de 1980, la toute première GS.',
      'Elle dérive du concept Lac Rose, nommé d’après le lac salé où arrivait le Paris-Dakar, et repose sur la R nineT Scrambler.',
      'Son réservoir blanc à bandes bleues et sa selle rouge reprennent les couleurs de BMW Motorsport.',
    ],
    sources: [mp('bmw/6355/1200-R-Nine-T-Urban-GS-2017', 'BMW R nineT Urban G/S 2017'), mpAnnee(2023), de('BMW_R_nineT_Urban_G/S')],
    releve: RELEVE,
  },
  'bmw-r-ninet-racer': {
    ...MOTEUR_1170_EURO4,
    poids: { kg: 220, mesure: 'tous pleins faits' },
    selle: { mm: 805 },
    reservoir: { l: 17 },
    aRetenir: [
      'C’est le café racer de la famille : tête de fourche, bracelets, commandes reculées et selle monoplace sous un capot en aluminium.',
      'Sa décoration aux couleurs de BMW Motorsport rappelle la R 90 S des années 1970 et le concept Ninety de 2013.',
      'Elle reprend la technique de la R nineT Scrambler, avec un empattement raccourci et des roues de 17 pouces.',
    ],
    sources: [mp('bmw/6268/1200-Nine-T-Racer-2017', 'BMW R nineT Racer 2017'), mpAnnee(2020), mpAnnee(2021), ...NINET],
    releve: RELEVE,
  },
  'bmw-r-ninet-pure': {
    ...MOTEUR_1170_EURO4,
    poids: { kg: 219, mesure: 'tous pleins faits' },
    selle: { mm: 805 },
    reservoir: { l: 17 },
    aRetenir: [
      'C’est la R nineT la plus simple et la moins chère : 12 850 € en France en 2017.',
      'Elle renonce à la fourche inversée de la S 1000 RR, aux étriers radiaux, au réservoir en aluminium et aux roues à rayons ; sa fourche classique mesure 43 mm.',
      'Son boxer garde ses 110 ch en passant à la norme Euro 4, mais perd un peu de couple.',
    ],
    sources: [mp('bmw/6310/1200-R-NineT-Pure-2017', 'BMW R nineT Pure 2017'), mpAnnee(2023), ...NINET],
    releve: RELEVE,
  },
  'bmw-r-ninet-scrambler': {
    ...MOTEUR_1170_EURO4,
    puissance: { ch: 110, kw: 81, tr: 7750 },
    poids: { kg: 220, mesure: 'tous pleins faits' },
    selle: { mm: 820 },
    reservoir: { l: 17 },
    aRetenir: [
      'Présentée à l’EICMA de Milan en novembre 2015, elle est vendue à partir du 17 septembre 2016.',
      'Roue avant de 19 pouces, fourche classique à soufflets et position plus droite que la R nineT ; son réservoir de 17 l est en acier.',
      'Homologuée Euro 4, elle perd 3 Nm de couple ; son double silencieux relevé est signé Akrapovič.',
    ],
    sources: [mp('bmw/5658/1200-Nine-T-Scrambler-2016', 'BMW R nineT Scrambler 2016'), de('BMW_R_nineT_Scrambler'), en('BMW_R_nineT')],
    releve: RELEVE,
  },
  'bmw-r-ninet': {
    cylindree: { cm3: 1170 },
    architecture: BOXER_HUILE,
    puissance: { ch: 110, kw: 81, tr: 7750 },
    couple: { nm: 119, tr: 6000 },
    poids: { kg: 222, mesure: 'tous pleins faits' },
    selle: { mm: 785 },
    reservoir: { l: 18 },
    transmission: CARDAN_6,
    aRetenir: [
      'Présentée le 16 octobre 2013 au musée BMW de Munich pour les 90 ans de BMW Motorrad : « nineT » rappelle ce chiffre.',
      'Pensée pour la personnalisation, elle a un cadre en quatre parties dont l’arrière se démonte, et la fourche inversée dorée de la S 1000 RR.',
      'Elle donne naissance à toute une famille (Pure, Scrambler, Racer, Urban G/S) avant d’être remplacée en 2024 par les R 12 et R 12 nineT.',
    ],
    sources: [mp('bmw/5017/R-1200-Nine-T-2014', 'BMW R nineT 2014'), ...NINET],
    releve: RELEVE,
  },
  'bmw-r-1200-cl': {
    cylindree: { cm3: 1170 },
    architecture: BOXER_HUILE,
    puissance: { ch: 61, kw: 45, tr: 5000 },
    couple: { nm: 98, tr: 3000 },
    poids: { kg: 308, mesure: 'à sec' },
    selle: { mm: 745 },
    reservoir: { l: 17.5 },
    transmission: 'Transmission par cardan',
    aRetenir: [
      'Présentée en juillet 2002 lors d’un salon BMW, puis à l’Intermot deux mois plus tard : c’est la R 1200 C de grand tourisme, avec carénage fixé au guidon, quatre phares et valises intégrées.',
      'Son pare-brise en forme de M laisse une encoche au centre, pour que le pilote voie la route sans regarder à travers.',
      'Elle reçoit poignées et selles chauffantes, un régulateur de vitesse et un alternateur de 840 W.',
    ],
    sources: [mp('bmw/1592/R-1200-CL-2002', 'BMW R 1200 CL 2002'), mpAnnee(2005), ...R1200C],
    releve: RELEVE,
  },
  'bmw-r-1200-c': {
    cylindree: { cm3: 1170 },
    architecture: BOXER_HUILE,
    puissance: { ch: 61, kw: 45, tr: 5000 },
    couple: { nm: 98, tr: 3000 },
    poids: { kg: 277, mesure: 'tous pleins faits' },
    selle: { mm: 740 },
    reservoir: { l: 17.5 },
    transmission: CARDAN_5,
    aRetenir: [
      'Premier custom de BMW, présenté à la presse en juin 1997 à Tucson, aux États-Unis ; il a été dessiné par David Robb.',
      'Il s’est fait connaître dans le film de James Bond « Demain ne meurt jamais » (1997), lors d’une poursuite dans Saïgon.',
      'Contrairement aux customs de l’époque, il garde le boxer, le Telelever, le monobras et le cardan ; BMW en a produit 40 218, R 850 C comprise.',
    ],
    sources: [mp('bmw/1587/R-1200-C-2000', 'BMW R 1200 C 2000'), ...R1200C],
    releve: RELEVE,
  },
  'bmw-r-850-c': {
    cylindree: { cm3: 848 },
    architecture: BOXER_HUILE,
    transmission: CARDAN_5,
    aRetenir: [
      'C’est la petite sœur de la R 1200 C, au même look : son boxer de 848 cm³ est obtenu en réduisant l’alésage à 87,5 mm.',
      'Faute de ventes, elle est arrêtée en 2000, après seulement 1 505 exemplaires.',
      'Les amateurs de customs voulaient plus de cylindrée, ce qui a précipité son arrêt.',
    ],
    sources: [fr('BMW_R_850_C'), de('BMW_R_1200_C'), en('BMW_R1200C')],
    releve: RELEVE,
  },
};
