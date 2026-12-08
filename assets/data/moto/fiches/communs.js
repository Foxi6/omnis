/** OMNIS · Moto — briques communes aux fiches par gamme : sources citées et libellés répétés. */
const MP = 'https://www.motoplanete.com/';

/** Fiche technique Moto-Planète : `chemin` = '<marque>/<numéro>/<page>' (sans « /contact.html »). */
export const mp = (chemin, titre) => ({ titre: `Moto-Planète — ${titre} : fiche technique`, url: `${MP}${chemin}/contact.html` });
/** Liste Moto-Planète des modèles BMW d'une année (sert à dater une version). */
export const mpAnnee = annee => ({ titre: `Moto-Planète — BMW, gamme ${annee}`, url: `${MP}constructeurs/constructeur/5/${annee}/bmw.php` });
/** Article Wikipédia ; `page` = titre de l'adresse (avec « _ »). */
const wiki = langue => (page, titre = page.replaceAll('_', ' ')) =>
  ({ titre: `Wikipédia (${langue}) — ${titre}`, url: `https://${langue}.wikipedia.org/wiki/${page}` });
export const de = wiki('de');
export const en = wiki('en');
export const fr = wiki('fr');

export const BOXER_LIQUIDE = 'Bicylindre à plat (boxer), refroidi par air et liquide';
export const BOXER_HUILE = 'Bicylindre à plat (boxer), refroidi par air et huile';
export const CARDAN_6 = 'Boîte à 6 rapports, transmission par cardan';
export const CARDAN_5 = 'Boîte à 5 rapports, transmission par cardan';
export const CHAINE_6 = 'Boîte à 6 rapports, transmission par chaîne';
export const CHAINE_5 = 'Boîte à 5 rapports, transmission par chaîne';
export const COURROIE_6 = 'Boîte à 6 rapports, transmission par courroie';
export const COURROIE_5 = 'Boîte à 5 rapports, transmission par courroie';
