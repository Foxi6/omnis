/**
 * OMNIS — collections « encyclopédie » (logique pure, sans DOM) : validation des données
 * d'une collection et dérivations utilisées par le reste du site (livre 3D, recherche).
 * Forme des données : voir assets/data/moto/*.js.
 */

const IDENTIFIANT = /^[a-z0-9-]+$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const HTTPS = /^https:\/\/[^\s"'<>]+$/;
const CHEMIN_IMAGE = /^assets\/img\/[a-z0-9/-]+$/;
export const VUES = ['profil-gauche', 'profil-droit', 'avant', 'arriere', 'trois-quarts'];

/** Liste des erreurs d'une collection (tableau vide si tout est cohérent). */
export function validerCollection(collection, { fiches = {}, photos = {} } = {}, anneeCourante = new Date().getFullYear()) {
  const erreurs = [];
  const { chapitres = [], articles = [], constructeurs = [], types = [], gammes = [], modeles = [] } = collection;

  const ids = (liste, nom) => {
    const vus = new Set();
    liste.forEach(x => {
      if (!IDENTIFIANT.test(x.id ?? '')) erreurs.push(`${nom} « ${x.id} » : identifiant invalide (minuscules, chiffres, tirets)`);
      else if (vus.has(x.id)) erreurs.push(`${nom} « ${x.id} » : identifiant en double`);
      vus.add(x.id);
    });
    return vus;
  };
  const idsChapitres = ids(chapitres, 'chapitre');
  ids(articles, 'article');
  const idsConstructeurs = ids(constructeurs, 'constructeur');
  const idsTypes = ids(types, 'type');
  const idsGammes = ids(gammes, 'gamme');
  ids(modeles, 'modèle');

  const photoConnue = (cle, ref) => { if (cle && !Object.hasOwn(photos, cle)) erreurs.push(`${ref} : photo inconnue « ${cle} »`); };

  photoConnue(collection.entete?.photo, 'en-tête de la collection');

  chapitres.forEach(c => {
    if (!c.titre) erreurs.push(`chapitre « ${c.id} » : titre manquant`);
    photoConnue(c.photo, `chapitre « ${c.id} »`);
  });
  articles.forEach(a => {
    if (!idsChapitres.has(a.chapitre)) erreurs.push(`article « ${a.id} » : chapitre inconnu « ${a.chapitre} »`);
    if (!a.titre || !a.description) erreurs.push(`article « ${a.id} » : titre ou description manquant`);
    photoConnue(a.photo, `article « ${a.id} »`);
  });
  modeles.forEach(m => {
    const ref = `modèle « ${m.id} »`;
    if (!idsConstructeurs.has(m.constructeur)) erreurs.push(`${ref} : constructeur inconnu « ${m.constructeur} »`);
    if (!idsTypes.has(m.type)) erreurs.push(`${ref} : type inconnu « ${m.type} »`);
    if (!idsGammes.has(m.gamme)) erreurs.push(`${ref} : gamme inconnue « ${m.gamme} »`);
    const { debut, fin } = m.annees ?? {};
    // Une version lancée avant 2000 compte si elle était encore vendue en 2000.
    const finOk = fin === null || (Number.isInteger(fin) && fin >= debut && fin >= 2000 && fin <= anneeCourante);
    if (!Number.isInteger(debut) || debut > anneeCourante || !finOk) erreurs.push(`${ref} : années invalides (vendue entre 2000 et ${anneeCourante}, fin ≥ début ou null)`);
    photoConnue(m.miniature, ref);
    Object.entries(m.vues ?? {}).forEach(([vue, cle]) => {
      if (!VUES.includes(vue)) erreurs.push(`${ref} : vue inconnue « ${vue} »`);
      photoConnue(cle, ref);
    });
    if (!Object.hasOwn(fiches, m.id)) erreurs.push(`${ref} : fiche technique manquante`);
  });

  Object.entries(photos).forEach(([cle, p]) => {
    const ref = `photo « ${cle} »`;
    if (!CHEMIN_IMAGE.test(p.fichier ?? '')) erreurs.push(`${ref} : chemin de fichier invalide`);
    if (!Array.isArray(p.largeurs) || !p.largeurs.length || !p.largeurs.every(Number.isInteger)) erreurs.push(`${ref} : largeurs invalides`);
    if (!String(p.auteur ?? '').trim()) erreurs.push(`${ref} : photo sans auteur`);
    if (!String(p.licence ?? '').trim()) erreurs.push(`${ref} : photo sans licence`);
    if (!HTTPS.test(p.source ?? '')) erreurs.push(`${ref} : source de photo invalide (lien https attendu)`);
    if (p.licenceUrl && !HTTPS.test(p.licenceUrl)) erreurs.push(`${ref} : lien de licence invalide`);
    if (!String(p.alt ?? '').trim()) erreurs.push(`${ref} : texte alternatif manquant`);
  });

  Object.entries(fiches).forEach(([id, f]) => {
    const ref = `fiche « ${id} »`;
    if (!Array.isArray(f.sources) || !f.sources.length || !f.sources.every(s => HTTPS.test(s.url ?? ''))) erreurs.push(`${ref} : fiche sans source (au moins un lien https)`);
    if (!DATE.test(f.releve ?? '')) erreurs.push(`${ref} : date de relevé invalide (AAAA-MM-JJ)`);
    if (!Array.isArray(f.aRetenir)) erreurs.push(`${ref} : « aRetenir » doit être une liste`);
  });

  return erreurs;
}

/** Sections au format commun (livre 3D, recherche) : un chapitre documentaire = une section. */
export function sectionsDepuisCollection({ chapitres = [], articles = [] }) {
  return chapitres
    .filter(c => !c.vue)
    .map(c => ({
      id: c.id,
      titre: c.titre,
      contenus: articles
        .filter(a => a.chapitre === c.id)
        .map(a => ({ id: a.id, titre: a.titre, resume: a.description, type: 'Article', duree: a.duree })),
    }));
}

/**
 * Rubriques d'un chapitre pour le sommaire : la n-ième rubrique mène au n-ième article du
 * chapitre (une fiche par rubrique), celles du catalogue au catalogue, les autres au chapitre.
 */
export function rubriquesDuChapitre({ chapitres = [], articles = [] }, idChapitre) {
  const c = chapitres.find(x => x.id === idChapitre);
  if (!c) return [];
  const siens = articles.filter(a => a.chapitre === c.id);
  return (c.rubriques ?? []).map((titre, i) => ({
    titre,
    ancre: c.vue === 'catalogue' ? c.id : siens[i]?.id ?? `chapitre-${c.id}`,
  }));
}

/** Entrées de recherche des modèles : chacune ouvre la fiche du modèle dans le catalogue. */
export function entreesRechercheModeles({ modeles = [], constructeurs = [], types = [] }, titreCollection) {
  const nomDe = (liste, id) => liste.find(x => x.id === id)?.nom ?? '';
  return modeles.map(m => ({
    titre: m.nom,
    contexte: `${titreCollection} · Famille des motos · ${nomDe(types, m.type)}`,
    ancre: `famille/${m.id}`,
    texte: [m.nom, nomDe(constructeurs, m.constructeur), nomDe(types, m.type), m.generation, titreCollection].join(' '),
  }));
}
