/**
 * OMNIS · Moto — modèles du catalogue « Famille des motos ».
 *
 * DONNÉES DE DÉMONSTRATION : une dizaine de modèles pour illustrer le catalogue.
 * Ajouter un modèle = ajouter un objet ici, ses photos dans photos.js et sa fiche dans
 * fiches-techniques.js (même id). Aucun modèle n'est écrit dans le HTML.
 *
 * Champs : id (minuscules et tirets, ancre #famille/<id>), nom, constructeur (id de
 * constructeurs.js), type (id de types.js), generation (texte court), annees { debut,
 * fin } (fin : null si toujours produite), miniature (clé de photos.js), vues (clés de
 * photos.js pour 'profil-gauche', 'profil-droit', 'avant', 'arriere', 'trois-quarts' ;
 * seules les vues disponibles sont indiquées).
 */
export const MODELES = [
  { id: 'bmw-r-1250-gs', nom: 'BMW R 1250 GS', constructeur: 'bmw', type: 'trail', generation: 'R 1250 GS', annees: { debut: 2019, fin: 2023 }, miniature: 'bmw-r-1250-gs-profil-gauche', vues: { 'profil-gauche': 'bmw-r-1250-gs-profil-gauche', 'profil-droit': 'bmw-r-1250-gs-profil-droit', 'avant': 'bmw-r-1250-gs-avant', 'trois-quarts': 'bmw-r-1250-gs-trois-quarts' } },
  { id: 'yamaha-yzf-r1', nom: 'Yamaha YZF-R1', constructeur: 'yamaha', type: 'sportive', generation: 'Génération 2015', annees: { debut: 2015, fin: 2019 }, miniature: 'yamaha-yzf-r1-profil-gauche', vues: { 'profil-gauche': 'yamaha-yzf-r1-profil-gauche', 'trois-quarts': 'yamaha-yzf-r1-trois-quarts' } },
  { id: 'yamaha-tracer-9-gt', nom: 'Yamaha Tracer 9 GT', constructeur: 'yamaha', type: 'gt', generation: 'Tracer 9 GT (2025)', annees: { debut: 2025, fin: null }, miniature: 'yamaha-tracer-9-gt-profil-droit', vues: { 'profil-droit': 'yamaha-tracer-9-gt-profil-droit', 'avant': 'yamaha-tracer-9-gt-avant', 'trois-quarts': 'yamaha-tracer-9-gt-trois-quarts' } },
  { id: 'honda-cb650r', nom: 'Honda CB650R', constructeur: 'honda', type: 'roadster', generation: 'CB650R (2019)', annees: { debut: 2019, fin: 2023 }, miniature: 'honda-cb650r-profil-droit', vues: { 'profil-droit': 'honda-cb650r-profil-droit', 'avant': 'honda-cb650r-avant', 'trois-quarts': 'honda-cb650r-trois-quarts' } },
  { id: 'honda-rebel-500', nom: 'Honda Rebel 500', constructeur: 'honda', type: 'custom', generation: 'CMX500', annees: { debut: 2017, fin: null }, miniature: 'honda-rebel-500-profil-gauche', vues: { 'profil-gauche': 'honda-rebel-500-profil-gauche', 'profil-droit': 'honda-rebel-500-profil-droit', 'avant': 'honda-rebel-500-avant', 'arriere': 'honda-rebel-500-arriere', 'trois-quarts': 'honda-rebel-500-trois-quarts' } },
  { id: 'kawasaki-z900', nom: 'Kawasaki Z900', constructeur: 'kawasaki', type: 'roadster', generation: 'Z900 (2017)', annees: { debut: 2017, fin: 2024 }, miniature: 'kawasaki-z900-profil-gauche', vues: { 'profil-gauche': 'kawasaki-z900-profil-gauche', 'profil-droit': 'kawasaki-z900-profil-droit', 'avant': 'kawasaki-z900-avant', 'trois-quarts': 'kawasaki-z900-trois-quarts' } },
  { id: 'suzuki-gsx-r1000-k5', nom: 'Suzuki GSX-R1000 K5', constructeur: 'suzuki', type: 'sportive', generation: 'K5 / K6', annees: { debut: 2005, fin: 2006 }, miniature: 'suzuki-gsx-r1000-k5-profil-gauche', vues: { 'profil-gauche': 'suzuki-gsx-r1000-k5-profil-gauche', 'trois-quarts': 'suzuki-gsx-r1000-k5-trois-quarts' } },
  { id: 'ducati-scrambler-icon', nom: 'Ducati Scrambler Icon', constructeur: 'ducati', type: 'neo-retro', generation: 'Première génération', annees: { debut: 2015, fin: 2022 }, miniature: 'ducati-scrambler-icon-profil-gauche', vues: { 'profil-gauche': 'ducati-scrambler-icon-profil-gauche', 'arriere': 'ducati-scrambler-icon-arriere', 'trois-quarts': 'ducati-scrambler-icon-trois-quarts' } },
  { id: 'triumph-bonneville-t120', nom: 'Triumph Bonneville T120', constructeur: 'triumph', type: 'neo-retro', generation: 'T120 (1200 cm³)', annees: { debut: 2016, fin: null }, miniature: 'triumph-bonneville-t120-profil-gauche', vues: { 'profil-gauche': 'triumph-bonneville-t120-profil-gauche', 'trois-quarts': 'triumph-bonneville-t120-trois-quarts' } },
  { id: 'aprilia-tuono-v4', nom: 'Aprilia Tuono V4', constructeur: 'aprilia', type: 'roadster', generation: 'Tuono V4 (2021)', annees: { debut: 2021, fin: 2024 }, miniature: 'aprilia-tuono-v4-profil-droit', vues: { 'profil-gauche': 'aprilia-tuono-v4-profil-gauche', 'profil-droit': 'aprilia-tuono-v4-profil-droit', 'trois-quarts': 'aprilia-tuono-v4-trois-quarts' } },
  { id: 'ktm-690-smc-r', nom: 'KTM 690 SMC R', constructeur: 'ktm', type: 'supermotard', generation: '690 SMC R (2019)', annees: { debut: 2019, fin: 2025 }, miniature: 'ktm-690-smc-r-profil-gauche', vues: { 'profil-gauche': 'ktm-690-smc-r-profil-gauche', 'trois-quarts': 'ktm-690-smc-r-trois-quarts' } },
];
