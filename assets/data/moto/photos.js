/**
 * OMNIS · Moto — photographies (Wikimedia Commons, licences libres).
 *
 * Chaque photo garde son auteur, sa licence et le lien vers sa page source : ces
 * informations sont affichées dans les légendes et les crédits, comme l'exigent les
 * licences. Fichiers : `<fichier>-<largeur>.webp` pour chaque largeur listée.
 *
 * Champs : fichier (chemin sans largeur ni extension), largeurs, alt, auteur, licence,
 * licenceUrl, source (page Commons).
 * Clés : `<id-modele>-<vue>` pour les modèles, `ambiance-<nom>` pour les photos d'ambiance.
 * Relevé le 2026-12-07 ; photos converties en WebP (sans métadonnées), non retouchées.
 */
export const PHOTOS = {
  'bmw-r-1250-gs-profil-gauche': {
    fichier: 'assets/img/moto/modeles/bmw-r-1250-gs/profil-gauche', largeurs: [400, 800, 1600],
    alt: 'BMW R 1250 GS, vue de profil, côté gauche',
    auteur: 'Cjp24', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:BMW_R_1250_GS_HP_(1).jpg',
  },
  'bmw-r-1250-gs-profil-droit': {
    fichier: 'assets/img/moto/modeles/bmw-r-1250-gs/profil-droit', largeurs: [400, 800, 1600],
    alt: 'BMW R 1250 GS, vue de profil, côté droit',
    auteur: 'Cjp24', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:BMW_R_1250_GS_(1).jpg',
  },
  'bmw-r-1250-gs-avant': {
    fichier: 'assets/img/moto/modeles/bmw-r-1250-gs/avant', largeurs: [400, 800, 1600],
    alt: 'BMW R 1250 GS, vue de face',
    auteur: 'Retired electrician', licence: 'CC0', licenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
    source: 'https://commons.wikimedia.org/wiki/File:Moscow,_Pyatnitskaya_71,_BMW_GS_May_2023_03(DXO).jpg',
  },
  'bmw-r-1250-gs-trois-quarts': {
    fichier: 'assets/img/moto/modeles/bmw-r-1250-gs/trois-quarts', largeurs: [400, 800, 1600],
    alt: 'BMW R 1250 GS, vue de trois-quarts avant',
    auteur: 'Lothar Spurzem', licence: 'CC BY-SA 3.0 de', licenceUrl: 'https://creativecommons.org/licenses/by-sa/3.0/de/deed.en',
    source: 'https://commons.wikimedia.org/wiki/File:BMW_R_1250_GS_(2024-04-29_Sp).JPG',
  },
  'yamaha-yzf-r1-trois-quarts': {
    fichier: 'assets/img/moto/modeles/yamaha-yzf-r1/trois-quarts', largeurs: [400, 800, 1600],
    alt: 'Yamaha YZF-R1, vue de trois-quarts avant',
    auteur: 'Rainmaker47', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:2015_Yamaha_YZF-R1.JPG',
  },
  'yamaha-yzf-r1-profil-gauche': {
    fichier: 'assets/img/moto/modeles/yamaha-yzf-r1/profil-gauche', largeurs: [400, 800, 1600],
    alt: 'Yamaha YZF-R1, vue de profil, côté gauche',
    auteur: 'Daniel Hartwig from San Mateo, CA, USA', licence: 'CC BY 2.0', licenceUrl: 'https://creativecommons.org/licenses/by/2.0',
    source: 'https://commons.wikimedia.org/wiki/File:Quail_Motorcycle_Gathering_2015_(17132911274).jpg',
  },
  'yamaha-tracer-9-gt-trois-quarts': {
    fichier: 'assets/img/moto/modeles/yamaha-tracer-9-gt/trois-quarts', largeurs: [400, 800, 1440],
    alt: 'Yamaha Tracer 9 GT, vue de trois-quarts avant',
    auteur: 'AVMOTO', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Yamaha_Tracer_9_GT_2025.jpg',
  },
  'yamaha-tracer-9-gt-profil-droit': {
    fichier: 'assets/img/moto/modeles/yamaha-tracer-9-gt/profil-droit', largeurs: [400, 800, 1600],
    alt: 'Yamaha Tracer 9 GT, vue de profil, côté droit',
    auteur: 'Chanokchon', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:2026_Yamaha_Tracer_9_GT.jpg',
  },
  'yamaha-tracer-9-gt-avant': {
    fichier: 'assets/img/moto/modeles/yamaha-tracer-9-gt/avant', largeurs: [400, 800, 1600],
    alt: 'Yamaha Tracer 9 GT+, vue de face légèrement de côté',
    auteur: 'Chanokchon', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:2026_Yamaha_Tracer_9_GT%2B.jpg',
  },
  'honda-cb650r-profil-droit': {
    fichier: 'assets/img/moto/modeles/honda-cb650r/profil-droit', largeurs: [400, 800, 1233],
    alt: 'Honda CB650R, vue de profil, côté droit',
    auteur: 'Chanokchon', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:2021_Honda_CB650R.png',
  },
  'honda-cb650r-trois-quarts': {
    fichier: 'assets/img/moto/modeles/honda-cb650r/trois-quarts', largeurs: [400, 800, 1600],
    alt: 'Honda CB650R, vue de trois-quarts avant',
    auteur: 'Captainmorlypogi1959', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Honda_CB650R_Motorcycle_2021.jpg',
  },
  'honda-cb650r-avant': {
    fichier: 'assets/img/moto/modeles/honda-cb650r/avant', largeurs: [400, 800, 1600],
    alt: 'Honda CB650R, vue de face légèrement de côté',
    auteur: 'オーバードライブ83', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:2019_Honda_CB650R_(20190428).jpg',
  },
  'honda-rebel-500-profil-gauche': {
    fichier: 'assets/img/moto/modeles/honda-rebel-500/profil-gauche', largeurs: [400, 800, 1600],
    alt: 'Honda Rebel 500, vue de profil, côté gauche',
    auteur: 'オーバードライブ83', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:2017_Honda_CMX500_Rebel_(20170430).jpg',
  },
  'honda-rebel-500-profil-droit': {
    fichier: 'assets/img/moto/modeles/honda-rebel-500/profil-droit', largeurs: [400, 800, 1600],
    alt: 'Honda Rebel 500, vue de profil, côté droit',
    auteur: 'Kgbo', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Honda_Rebel_in_Brisbane.jpg',
  },
  'honda-rebel-500-avant': {
    fichier: 'assets/img/moto/modeles/honda-rebel-500/avant', largeurs: [400, 800, 1600],
    alt: 'Honda Rebel 500, vue de face',
    auteur: 'Tokumeigakarinoaoshima', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Honda_Rebel_500_(2BL-PC60)_front.jpg',
  },
  'honda-rebel-500-arriere': {
    fichier: 'assets/img/moto/modeles/honda-rebel-500/arriere', largeurs: [400, 800, 1600],
    alt: 'Honda Rebel 500, vue arrière',
    auteur: 'Tokumeigakarinoaoshima', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Honda_Rebel_500_(2BL-PC60)_rear.jpg',
  },
  'honda-rebel-500-trois-quarts': {
    fichier: 'assets/img/moto/modeles/honda-rebel-500/trois-quarts', largeurs: [400, 800, 1600],
    alt: 'Honda Rebel 500, vue de trois-quarts avant',
    auteur: 'Luchs Later', licence: 'CC BY 2.0', licenceUrl: 'https://creativecommons.org/licenses/by/2.0',
    source: 'https://commons.wikimedia.org/wiki/File:Honda_CMX500_Rebel_Portray.jpg',
  },
  'kawasaki-z900-profil-gauche': {
    fichier: 'assets/img/moto/modeles/kawasaki-z900/profil-gauche', largeurs: [400, 800, 1600],
    alt: 'Kawasaki Z900, vue de profil, côté gauche',
    auteur: 'T.doi.z900', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:KawasakiZ900.jpg',
  },
  'kawasaki-z900-profil-droit': {
    fichier: 'assets/img/moto/modeles/kawasaki-z900/profil-droit', largeurs: [400, 800, 1600],
    alt: 'Kawasaki Z900, vue de profil, côté droit',
    auteur: 'Tokyorider23o', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Z900_2019_color_model.jpg',
  },
  'kawasaki-z900-trois-quarts': {
    fichier: 'assets/img/moto/modeles/kawasaki-z900/trois-quarts', largeurs: [400, 800, 1600],
    alt: 'Kawasaki Z900, vue de trois-quarts avant',
    auteur: 'THEJECUTIVO', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Z9002020.jpg',
  },
  'kawasaki-z900-avant': {
    fichier: 'assets/img/moto/modeles/kawasaki-z900/avant', largeurs: [400, 800, 1600],
    alt: 'Kawasaki Z900, vue de face',
    auteur: 'サフィル', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Kawasaki_Z900_FrontView.jpg',
  },
  'suzuki-gsx-r1000-k5-profil-gauche': {
    fichier: 'assets/img/moto/modeles/suzuki-gsx-r1000-k5/profil-gauche', largeurs: [400, 800, 1600],
    alt: 'Suzuki GSX-R1000 K5, vue de profil, côté gauche',
    auteur: 'YannR', licence: 'CC BY-SA 3.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    source: 'https://commons.wikimedia.org/wiki/File:Gsxr1000k5.jpg',
  },
  'suzuki-gsx-r1000-k5-trois-quarts': {
    fichier: 'assets/img/moto/modeles/suzuki-gsx-r1000-k5/trois-quarts', largeurs: [400, 800, 1600],
    alt: 'Suzuki GSX-R1000 K5, vue de trois-quarts avant',
    auteur: 'Ernos5', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Gsxr1000k5blackerik.jpg',
  },
  'ducati-scrambler-icon-profil-gauche': {
    fichier: 'assets/img/moto/modeles/ducati-scrambler-icon/profil-gauche', largeurs: [400, 800, 1600],
    alt: 'Ducati Scrambler Icon, vue de profil, côté gauche',
    auteur: 'Daniel Hartwig from San Mateo, CA, USA', licence: 'CC BY 2.0', licenceUrl: 'https://creativecommons.org/licenses/by/2.0',
    source: 'https://commons.wikimedia.org/wiki/File:Quail_Motorcycle_Gathering_2015_(17753469802).jpg',
  },
  'ducati-scrambler-icon-trois-quarts': {
    fichier: 'assets/img/moto/modeles/ducati-scrambler-icon/trois-quarts', largeurs: [400, 800, 1600],
    alt: 'Ducati Scrambler Icon, vue de trois-quarts avant',
    auteur: 'Frank Schwichtenberg', licence: 'CC BY-SA 3.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    source: 'https://commons.wikimedia.org/wiki/File:Ducati_Scrambler_Icon_803_CC_%E2%80%93_Hamburger_Motorrad_Tage_2015_01.jpg',
  },
  'ducati-scrambler-icon-arriere': {
    fichier: 'assets/img/moto/modeles/ducati-scrambler-icon/arriere', largeurs: [400, 800, 1600],
    alt: 'Ducati Scrambler Icon, vue de trois-quarts arrière',
    auteur: 'Daniel Hartwig from San Mateo, CA, USA', licence: 'CC BY 2.0', licenceUrl: 'https://creativecommons.org/licenses/by/2.0',
    source: 'https://commons.wikimedia.org/wiki/File:Ducati_scrambler_(1)_(19188657624).jpg',
  },
  'triumph-bonneville-t120-profil-gauche': {
    fichier: 'assets/img/moto/modeles/triumph-bonneville-t120/profil-gauche', largeurs: [400, 800, 1600],
    alt: 'Triumph Bonneville T120, vue de profil, côté gauche',
    auteur: 'Addvisor', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Triumph_Bonneville_(CH)_01.jpg',
  },
  'triumph-bonneville-t120-trois-quarts': {
    fichier: 'assets/img/moto/modeles/triumph-bonneville-t120/trois-quarts', largeurs: [400, 800, 1600],
    alt: 'Triumph Bonneville T120, vue de trois-quarts avant',
    auteur: 'Vauxford', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:2021_Triumph_Bonneville_T120.jpg',
  },
  'aprilia-tuono-v4-profil-droit': {
    fichier: 'assets/img/moto/modeles/aprilia-tuono-v4/profil-droit', largeurs: [400, 800, 1365],
    alt: 'Aprilia Tuono V4, vue de profil, côté droit',
    auteur: 'O-Lionel-O', licence: 'CC0', licenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
    source: 'https://commons.wikimedia.org/wiki/File:Tuono_V4_1100_2021_grise.jpg',
  },
  'aprilia-tuono-v4-trois-quarts': {
    fichier: 'assets/img/moto/modeles/aprilia-tuono-v4/trois-quarts', largeurs: [400, 800, 1600],
    alt: 'Aprilia Tuono V4 Factory (2023), vue de trois-quarts avant',
    auteur: 'DesmoV4', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Aprilia_Tuono_V4_Factory_2023.jpg',
  },
  'aprilia-tuono-v4-profil-gauche': {
    fichier: 'assets/img/moto/modeles/aprilia-tuono-v4/profil-gauche', largeurs: [400, 800, 1307],
    alt: 'Aprilia Tuono V4 Factory en livrée blanche (2023), vue de profil, côté gauche',
    auteur: 'O-Lionel-O', licence: 'CC0', licenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
    source: 'https://commons.wikimedia.org/wiki/File:Factory_speed_white_2023.jpg',
  },
  'ktm-690-smc-r-profil-gauche': {
    fichier: 'assets/img/moto/modeles/ktm-690-smc-r/profil-gauche', largeurs: [400, 800, 1600],
    alt: 'KTM 690 SMC R, vue de profil, côté gauche',
    auteur: 'KTM AG', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:KTM_690_SMC_R_90.jpg',
  },
  'ktm-690-smc-r-trois-quarts': {
    fichier: 'assets/img/moto/modeles/ktm-690-smc-r/trois-quarts', largeurs: [400, 800, 1600],
    alt: 'KTM 690 SMC R, vue de trois-quarts avant',
    auteur: 'Tim Gotzkowsky', licence: 'CC BY 3.0', licenceUrl: 'https://creativecommons.org/licenses/by/3.0',
    source: 'https://commons.wikimedia.org/wiki/File:Ktm_Smc_690_R_Closeup_(59868938).jpeg',
  },
  'ambiance-entete': {
    fichier: 'assets/img/moto/ambiance/entete', largeurs: [800, 1600],
    alt: 'Une moto routière BMW arrêtée au bord d\'une route de campagne, sous un ciel bleu',
    auteur: 'Jon \'ShakataGaNai\' Davis', licence: 'CC BY-SA 3.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    source: 'https://commons.wikimedia.org/wiki/File:BMW_on_a_country_road.jpg',
  },
  'ambiance-quoi': {
    fichier: 'assets/img/moto/ambiance/quoi', largeurs: [800, 1600],
    alt: 'Une Ducati 748 rouge photographiée en studio sur fond noir',
    auteur: 'Stefan Krause, Germany', licence: 'CC BY-SA 3.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    source: 'https://commons.wikimedia.org/wiki/File:Ducati_748_Studio.jpg',
  },
  'ambiance-histoire': {
    fichier: 'assets/img/moto/ambiance/histoire', largeurs: [800, 1600],
    alt: 'La Hildebrand & Wolfmüller de 1894, première moto produite en série, au musée de Neckarsulm',
    auteur: 'Zweiradmuseum Neckarsulm', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Hildebrand_und_Wolfm%C3%BCller.jpg',
  },
  'ambiance-quotidien': {
    fichier: 'assets/img/moto/ambiance/quotidien', largeurs: [800, 1600],
    alt: 'Un motard dans la circulation de Manhattan, entre les taxis jaunes',
    auteur: 'Frank Schulenburg', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Motorcyclist_in_Midtown_Manhattan-L1002704.jpg',
  },
  'ambiance-competition': {
    fichier: 'assets/img/moto/ambiance/competition', largeurs: [800, 1600],
    alt: 'Gábor Talmácsi en course sur une Aprilia de Grand Prix',
    auteur: 'Richard Mushet', licence: 'CC BY-SA 2.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/2.0',
    source: 'https://commons.wikimedia.org/wiki/File:Gabor_Talmacsi-Aprilla-1.jpg',
  },
  'ambiance-famille': {
    fichier: 'assets/img/moto/ambiance/famille', largeurs: [800, 1600],
    alt: 'Une rangée de motos exposées au Barber Vintage Motorsports Museum, en Alabama',
    auteur: 'Nheyob', licence: 'CC0', licenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
    source: 'https://commons.wikimedia.org/wiki/File:Barber_Vintage_Motorsports_Museum_(Birmingham,_Alabama)_-_Buell_motorcycle_display.jpg',
  },
};
