/**
 * OMNIS — fiche technique d'un modèle, expliquée pour un débutant : chaque ligne donne
 * la valeur, une phrase simple sur ce qu'elle veut dire et une jauge qui la situe parmi
 * les modèles du catalogue. Une valeur absente s'affiche « Non renseigné », sans jauge.
 */
import { valeurCaracteristique, positionJauge } from './jauges.js';

/** Caractéristiques affichées, dans l'ordre ; `unite` = unité de la jauge (valeur comparable). */
export const CARACTERISTIQUES = [
  { cle: 'cylindree', libelle: 'Cylindrée', unite: 'cm³',
    explication: 'Le volume total des cylindres du moteur : en général, plus il est grand, plus le moteur a de ressources.' },
  { cle: 'architecture', libelle: 'Moteur',
    explication: 'La disposition des cylindres, qui donne à chaque moteur son caractère et sa sonorité.' },
  { cle: 'puissance', libelle: 'Puissance', unite: 'ch',
    explication: 'Le maximum que le moteur peut fournir, atteint à haut régime : c’est elle qui fait la vitesse de pointe.' },
  { cle: 'couple', libelle: 'Couple', unite: 'Nm',
    explication: 'La force de rotation du moteur : un couple élevé donne des reprises vigoureuses sans monter dans les tours.' },
  { cle: 'poids', libelle: 'Poids', unite: 'kg',
    explication: 'Plus la moto est légère, plus elle est facile à manœuvrer, à l’arrêt comme en roulant.' },
  { cle: 'selle', libelle: 'Hauteur de selle', unite: 'mm',
    explication: 'Une selle basse permet de poser plus facilement les pieds au sol à l’arrêt.' },
  { cle: 'reservoir', libelle: 'Réservoir', unite: 'L',
    explication: 'La quantité de carburant embarquée : elle joue sur la distance parcourue entre deux pleins.' },
  { cle: 'transmission', libelle: 'Transmission',
    explication: 'La boîte de vitesses et la façon dont la force du moteur arrive à la roue arrière.' },
];

const ESPACE_FINE = ' ';

/** Nombre à la française : espace fine entre les milliers, virgule décimale. */
function nombre(n) {
  const [entier, decimales] = String(n).split('.');
  return entier.replace(/\B(?=(\d{3})+(?!\d))/g, ESPACE_FINE) + (decimales ? `,${decimales}` : '');
}
const regime = tr => (tr ? ` à ${nombre(tr)} tr/min` : '');
const texte = v => (typeof v === 'string' && v.trim() ? v : null);

/** Valeur lisible d'une caractéristique, ou null si elle n'est pas renseignée. */
export function formaterValeur(cle, fiche) {
  const v = fiche?.[cle];
  if (v == null) return null;
  switch (cle) {
    case 'architecture':
    case 'transmission':
      return texte(v);
    case 'cylindree':
      return v.cm3 != null ? `${nombre(v.cm3)} cm³` : null;
    case 'puissance': {
      const ch = valeurCaracteristique(fiche, 'puissance');
      if (v.ch != null) return `${nombre(v.ch)} ch${v.kw != null ? ` (${nombre(v.kw)} kW)` : ''}${regime(v.tr)}`;
      if (v.kw != null) return `${nombre(v.kw)} kW (≈ ${nombre(ch)} ch)${regime(v.tr)}`;
      if (v.hp != null) return `${nombre(v.hp)} hp (≈ ${nombre(ch)} ch)${regime(v.tr)}`;
      return null;
    }
    case 'couple':
      return v.nm != null ? `${nombre(v.nm)} Nm${regime(v.tr)}` : null;
    case 'poids':
      return v.kg != null ? `${nombre(v.kg)} kg${v.mesure ? ` (${v.mesure})` : ''}` : null;
    case 'selle':
      return v.mm != null ? `${nombre(v.mm)} mm${v.note ? ` (${v.note})` : ''}` : null;
    case 'reservoir':
      return v.l != null ? `${nombre(v.l)} L` : null;
    default:
      return null;
  }
}

const PHRASES = {
  cylindree: ['Une des plus petites cylindrées du catalogue.', 'Une des plus grosses cylindrées du catalogue.'],
  puissance: ['Parmi les moins puissantes du catalogue.', 'Parmi les plus puissantes du catalogue.'],
  couple: ['Un des couples les plus modestes du catalogue.', 'Un des couples les plus élevés du catalogue.'],
  poids: ['Parmi les plus légères du catalogue.', 'Parmi les plus lourdes du catalogue.'],
  selle: ['Une des selles les plus basses du catalogue.', 'Une des selles les plus hautes du catalogue.'],
  reservoir: ['Un des plus petits réservoirs du catalogue.', 'Un des plus grands réservoirs du catalogue.'],
};

/** Phrase qui situe une position de jauge (0 à 1) ; chaîne vide si la position est inconnue. */
export function phraseContexte(cle, position) {
  if (position == null || !PHRASES[cle]) return '';
  if (position <= 0.2) return PHRASES[cle][0];
  if (position >= 0.8) return PHRASES[cle][1];
  return 'Dans la moyenne du catalogue.';
}

/**
 * Courte explication quand une valeur chiffrée n'a pas de jauge faute d'autre moto à qui
 * la comparer (pour le poids : aucune autre pesée de la même façon) ; chaîne vide sinon.
 */
export function noteSansJauge(cle, fiche, bornes) {
  const c = CARACTERISTIQUES.find(x => x.cle === cle);
  if (!c?.unite || valeurCaracteristique(fiche, cle) == null) return '';
  if (bornes && bornes.min !== bornes.max) return '';
  return cle === 'poids'
    ? 'Pas de jauge : les poids ne se comparent qu’entre motos pesées de la même façon, et aucune autre moto du catalogue ne l’est ainsi.'
    : 'Pas de jauge : aucune autre moto du catalogue ne donne cette valeur.';
}

/** Années de production : « 2019 – 2023 », « Depuis 2017 » ou « 2005 ». */
export function periode({ debut, fin }) {
  if (fin == null) return `Depuis ${debut}`;
  return fin === debut ? `${debut}` : `${debut} – ${fin}`;
}

const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
function dateLisible(iso) {
  const [a, m, j] = String(iso).split('-').map(Number);
  return MOIS[m - 1] ? `${j === 1 ? '1er' : j} ${MOIS[m - 1]} ${a}` : iso;
}

function el(tag, classe, contenu) {
  const n = document.createElement(tag);
  if (classe) n.className = classe;
  if (contenu != null) n.textContent = contenu;
  return n;
}

/** Jauge : piste, repère, bornes du catalogue ; null s'il n'y a rien à comparer. */
function creerJauge({ cle, libelle, unite }, fiche, bornes) {
  const valeur = valeurCaracteristique(fiche, cle);
  const position = positionJauge(valeur, bornes);
  if (position == null || !bornes || bornes.min === bornes.max) return null;
  const bloc = el('div', 'jauge');
  const piste = el('div', 'jauge__piste');
  piste.setAttribute('role', 'img');
  piste.setAttribute('aria-label', `${libelle} : ${nombre(valeur)} ${unite}, sur une échelle de ${nombre(bornes.min)} à ${nombre(bornes.max)} ${unite} dans le catalogue`);
  const repere = el('span', 'jauge__repere');
  repere.style.left = `${(position * 100).toFixed(1)}%`;
  const rempli = el('span', 'jauge__rempli');
  rempli.style.width = `${(position * 100).toFixed(1)}%`;
  piste.append(rempli, repere);
  const echelle = el('p', 'jauge__echelle');
  echelle.setAttribute('aria-hidden', 'true');
  echelle.append(el('span', '', `${nombre(bornes.min)} ${unite}`), el('span', '', `${nombre(bornes.max)} ${unite}`));
  bloc.append(piste, echelle, el('p', 'jauge__contexte', phraseContexte(cle, position)));
  return bloc;
}

/**
 * Rend la fiche de `modele` dans `conteneur`. `bornes` : { cle: { min, max } } calculées
 * sur le catalogue (pour le poids, parmi les motos pesées de la même façon).
 */
export function creerFicheTechnique(conteneur, modele, fiche = {}, bornes = {}) {
  const section = el('section', 'fiche-tech');
  section.setAttribute('aria-labelledby', 'fiche-tech-titre');
  const titre = el('h2', 'fiche-tech__titre', 'Fiche technique');
  titre.id = 'fiche-tech-titre';
  const intro = el('p', 'fiche-tech__intro', 'Les chiffres annoncés par le constructeur, expliqués simplement. Chaque jauge situe la moto parmi celles du catalogue.');

  const lignes = el('dl', 'fiche-tech__lignes');
  for (const c of CARACTERISTIQUES) {
    const valeur = formaterValeur(c.cle, fiche);
    const ligne = el('div', 'fiche-tech__ligne');
    const dd = el('dd', `fiche-tech__valeur${valeur ? '' : ' fiche-tech__valeur--absente'}`, valeur ?? 'Non renseigné');
    ligne.append(el('dt', 'fiche-tech__libelle', c.libelle), dd, el('dd', 'fiche-tech__explication', c.explication));
    if (valeur && c.unite) {
      const jauge = creerJauge(c, fiche, bornes[c.cle]);
      if (jauge) { const dj = el('dd', 'fiche-tech__jauge'); dj.append(jauge); ligne.append(dj); }
      else {
        const note = noteSansJauge(c.cle, fiche, bornes[c.cle]);
        if (note) ligne.append(el('dd', 'fiche-tech__note', note));
      }
    }
    lignes.append(ligne);
  }
  section.append(titre, intro, lignes);

  if (fiche.aRetenir?.length) {
    const retenir = el('div', 'fiche-tech__retenir');
    const ul = el('ul');
    fiche.aRetenir.forEach(f => ul.append(el('li', '', f)));
    retenir.append(el('h3', '', 'À retenir'), ul);
    section.append(retenir);
  }

  const pied = el('footer', 'fiche-tech__sources');
  if (fiche.sources?.length) {
    const p = el('p');
    p.append(fiche.sources.length > 1 ? 'Sources : ' : 'Source : ');
    fiche.sources.forEach((s, i) => {
      if (i) p.append(' · ');
      const a = el('a', '', s.titre);
      a.href = s.url;
      a.rel = 'noopener';
      a.target = '_blank';
      p.append(a);
    });
    pied.append(p);
  }
  if (fiche.releve) pied.append(el('p', '', `Relevé le ${dateLisible(fiche.releve)}.`));
  section.append(pied);

  conteneur.replaceChildren(section);
  return section;
}
