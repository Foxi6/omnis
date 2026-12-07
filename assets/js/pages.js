/**
 * OMNIS — contenu imprimé des livres que l'on ouvre (calcul pur, sans DOM).
 *
 * À partir des données d'une collection, compose les pages d'un vrai petit livre :
 * frontispice, avant-propos, chapitres (une rubrique = un chapitre, une fiche = un
 * paragraphe), sommaire avec numéros de page et page de titre. Le texte suit une
 * grille de lignes : chaque page en contient un nombre fixe, coupé entre les mots.
 */

export const echapper = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function romain(n) {
  const t = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
  let r = '';
  for (const [v, s] of t) while (n >= v) { r += s; n -= v; }
  return r;
}

/** Texte de l'avant-propos (valable pour toute collection). */
export function avantPropos(cat) {
  return [
    `La collection « ${cat.titre} » rassemble, sous une même reliure, les connaissances de son domaine. ${cat.description}`,
    "Chaque rubrique y est traitée comme un chapitre : on peut la lire d'une traite ou ne consulter que la fiche dont on a besoin. Les contenus sont rédigés pour être clairs sans être simplistes, et renvoient les uns aux autres, de sorte qu'une question en appelle souvent une autre.",
    "À la manière des grandes bibliothèques de l'Antiquité, OMNIS range chaque savoir à sa place, pour qu'on puisse toujours le retrouver, le comparer et le transmettre.",
    "Cet ouvrage s'enrichira au fil du temps : de nouvelles fiches viendront compléter ses rubriques, et ses pages s'ouvriront à mesure que la collection grandira.",
  ];
}

const NOMBRES = ['', 'une', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix'];

/** Paragraphe d'ouverture d'un chapitre, tiré de sa rubrique. */
export function introChapitre(section) {
  const n = (section.contenus ?? []).length;
  const titre = `« ${section.titre} »`;
  if (n === 0) return `Ce chapitre, consacré à ${titre}, est en cours de rédaction ; ses premières fiches paraîtront dans une prochaine édition.`;
  if (n === 1) return `Ce chapitre rassemble une fiche consacrée à ${titre}. Elle se lit seule, ou sert de porte d'entrée vers les autres chapitres de la collection.`;
  return `Ce chapitre rassemble ${NOMBRES[n] ?? n} fiches consacrées à ${titre}. Chacune se lit séparément ; ensemble, elles composent un premier tour d'horizon du sujet.`;
}

/** Note de l'éditeur, en fin de volume (valable pour toute collection). */
export const NOTE_EDITEUR = [
  "Chaque fiche de cet ouvrage indique sa nature et sa durée de lecture, afin que chacun choisisse son chemin, de la simple curiosité à l'étude approfondie. Les chapitres se suffisent à eux-mêmes : on peut les lire dans l'ordre ou au hasard des pages.",
  "Illustrations, cartes et documents d'époque viendront accompagner les textes au fil des éditions, pour que ce volume, comme tous ceux de la bibliothèque, reste un livre vivant.",
];

/**
 * Suite de blocs du livre : { genre: 'titre', texte, sous? } ou { genre: 'para', texte, entete? }.
 * entete : titre de fiche affiché en petites capitales au début du paragraphe.
 */
export function blocsDuLivre(cat) {
  const blocs = [{ genre: 'titre', texte: 'Avant-propos', ancre: 'avant-propos' }];
  avantPropos(cat).forEach(t => blocs.push({ genre: 'para', texte: t }));
  (cat.sections ?? []).forEach((s, i) => {
    blocs.push({ genre: 'titre', texte: `Chapitre ${romain(i + 1)}`, sous: s.titre, ancre: s.id });
    blocs.push({ genre: 'para', texte: introChapitre(s) });
    (s.contenus ?? []).forEach(c => {
      const note = [c.type, c.duree && `${c.duree} de lecture`].filter(Boolean).join(', ');
      blocs.push({ genre: 'para', entete: c.titre, texte: `${c.resume ?? ''}${note ? ` (${note}.)` : ''}` });
    });
  });
  blocs.push({ genre: 'titre', texte: "Note de l'éditeur", ancre: 'note' });
  NOTE_EDITEUR.forEach(t => blocs.push({ genre: 'para', texte: t }));
  return blocs;
}

/**
 * Répartit les blocs sur nbPages pages de `lignes` lignes de `cpl` caractères.
 * Un titre occupe 3 lignes (titre seul) ou 4 (avec sous-titre) ; un paragraphe trop
 * long se poursuit sur la page suivante, coupé entre deux mots. Si le texte s'épuise,
 * un cul-de-lampe ({ genre: 'fin' }, 2 lignes) clôt le texte s'il reste la place.
 * Renvoie { pages: [[morceau…]…], debuts: { ancre: numéro de page (0-based) } }.
 */
const LETTRINE = 14;

export function decouper(blocs, { cpl, lignes, nbPages }) {
  const pages = [[]];
  const debuts = {};
  let reste = lignes;
  const nouvellePage = () => { if (pages.length >= nbPages) return false; pages.push([]); reste = lignes; return true; };
  // Place prise en début de paragraphe : retrait (3 caractères), titre de fiche, ou
  // lettrine (sur deux lignes, environ 14 caractères) après un titre de chapitre.
  const tete = (entete, lettrine) => (lettrine ? LETTRINE : 3) + (entete ? entete.length + 2 : 0);
  const lignesDe = (texte, entete, lettrine) => Math.ceil((tete(entete, lettrine) + texte.length) / cpl);
  let apresTitre = false;

  for (const b of blocs) {
    if (b.genre === 'titre') {
      const h = b.sous ? 4 : 3;
      if (reste < h + 2 && !nouvellePage()) break;
      debuts[b.ancre] = pages.length - 1;
      pages[pages.length - 1].push({ ...b });
      reste -= h;
      apresTitre = true;
      continue;
    }
    let texte = b.texte, entete = b.entete, suite = false, lettrine = apresTitre;
    apresTitre = false;
    while (texte) {
      if (reste <= 0 && !nouvellePage()) return { pages, debuts };
      const besoin = lignesDe(texte, entete, lettrine);
      if (besoin <= reste) {
        pages[pages.length - 1].push({ genre: 'para', texte, entete, suite, lettrine });
        reste -= besoin;
        texte = '';
      } else {
        // Coupe au dernier espace qui tient dans les lignes restantes, avec deux
        // caractères de marge par ligne (les retours à la ligne varient d'un mot à l'autre).
        const max = reste * (cpl - 2) - tete(entete, lettrine);
        let coupe = texte.lastIndexOf(' ', Math.max(0, max));
        if (coupe <= 0) { if (!nouvellePage()) return { pages, debuts }; continue; }
        pages[pages.length - 1].push({ genre: 'para', texte: texte.slice(0, coupe), entete, suite, lettrine, coupe: true });
        texte = texte.slice(coupe + 1);
        entete = undefined;
        lettrine = false;
        suite = true;
        reste = 0;
      }
    }
  }
  if (reste >= 3) pages[pages.length - 1].push({ genre: 'fin' });
  while (pages.length < nbPages) pages.push([]);
  return { pages, debuts };
}

/** HTML d'une page de texte. */
function pageDeTexte(morceaux, { numero, enTete }) {
  const corps = morceaux.map(m => {
    if (m.genre === 'fin') return '<span class="page-livre__fin" aria-hidden="true"></span>';
    if (m.genre === 'titre') {
      return `<h4 class="page-livre__chapitre${m.sous ? ' a-sous-titre' : ''}">${echapper(m.texte)}${m.sous ? `<small>${echapper(m.sous)}</small>` : ''}</h4>`;
    }
    const classes = ['page-livre__para', m.suite && 'est-suite', m.coupe && 'est-coupe'].filter(Boolean).join(' ');
    return `<p class="${classes}">${m.entete ? `<b>${echapper(m.entete)}.</b> ` : ''}${echapper(m.texte)}</p>`;
  }).join('');
  return `<div class="page-livre page-livre--texte">
    <span class="page-livre__entete">${echapper(enTete)}</span>
    <div class="page-livre__corps">${corps}</div>
    <span class="page-livre__folio">${numero}</span>
  </div>`;
}

/**
 * Contenu des six faces des feuilles (recto puis verso de chaque feuille) et de la
 * page de titre. options : cpl, lignes (grille de texte), iconeHTML (icône de la
 * collection), logo (chemin du logo), annee.
 */
export function pagesDuLivre(cat, { cpl, lignes, iconeHTML = '', logo = 'assets/img/logo-chouette-or.webp', annee = new Date().getFullYear() }) {
  const titre = echapper(cat.titre);
  const { pages, debuts } = decouper(blocsDuLivre(cat), { cpl, lignes, nbPages: 4 });
  // Numérotation : frontispice = 1, pages de texte = 2 à 5, sommaire = 6.
  const numeroDe = i => i + 2;

  const frontispice = `<div class="page-livre page-livre--frontispice">
    <span class="page-livre__cadre"></span>
    <img src="${logo}" alt="">
    <small>Bibliotheca</small>
    <b>Omnis</b>
    <span class="page-livre__filet"></span>
    <em>« Omnis, une bibliothèque pour tous les savoirs. »</em>
  </div>`;

  // Le titre « Sommaire » prend 3 lignes ; une entrée de chapitre en prend 1,35 (marge
  // au-dessus), une fiche 1. Si les fiches ne tiennent pas toutes, seuls les chapitres sont listés.
  const sections = cat.sections ?? [];
  const nbFiches = sections.reduce((n, s) => n + (s.contenus?.length ?? 0), 0);
  const nbEntrees = 1 + sections.length + (debuts.note !== undefined ? 1 : 0);
  const avecFiches = nbEntrees * 1.35 + nbFiches <= lignes - 3;
  const lignesSommaire = [`<li><span>Avant-propos</span><i></i><span>${numeroDe(debuts['avant-propos'] ?? 0)}</span></li>`];
  sections.forEach((s, i) => {
    const page = debuts[s.id];
    lignesSommaire.push(`<li><span><em>${romain(i + 1)}.</em> ${echapper(s.titre)}</span><i></i><span>${page === undefined ? '—' : numeroDe(page)}</span></li>`);
    if (avecFiches) (s.contenus ?? []).forEach(c => lignesSommaire.push(`<li class="est-fiche"><span>${echapper(c.titre)}</span></li>`));
  });
  if (debuts.note !== undefined) lignesSommaire.push(`<li><span>Note de l'éditeur</span><i></i><span>${numeroDe(debuts.note)}</span></li>`);
  const sommaire = `<div class="page-livre page-livre--sommaire">
    <span class="page-livre__entete">${titre}</span>
    <h4 class="page-livre__chapitre">Sommaire</h4>
    <ol>${lignesSommaire.join('')}</ol>
    <span class="page-livre__folio">6</span>
  </div>`;

  const texte = i => pageDeTexte(pages[i], { numero: numeroDe(i), enTete: i % 2 === 0 ? 'Omnis' : cat.titre });
  const faces = [frontispice, texte(0), texte(1), texte(2), texte(3), sommaire];

  const pageTitre = `<div class="page-livre page-livre--titre">
    <span class="page-livre__cadre"></span>
    <small class="page-livre__maison">Bibliotheca Omnis</small>
    <span class="page-livre__icone">${iconeHTML}</span>
    <small>Collection</small>
    <b>${titre}</b>
    ${cat.sousTitre ? `<em>${echapper(cat.sousTitre)}</em>` : ''}
    <span class="page-livre__filet"></span>
    <img class="page-livre__marque" src="${logo}" alt="">
    <small class="page-livre__lieu">Omnis · ${romain(annee)}</small>
  </div>`;

  return { faces, pageTitre };
}
