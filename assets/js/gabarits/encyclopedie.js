/**
 * OMNIS — gabarit « encyclopédie » : une collection présentée comme un beau livre.
 * Trois colonnes : sommaire des chapitres à gauche, zone centrale qui change sans quitter
 * la page (accueil, chapitre, article, catalogue), colonne de lecture à droite (lecture.js).
 * Les vues suivent l'ancre d'URL (voir routage.js) : le bouton Retour fonctionne.
 *
 * Données : assets/data/<slug>/index.js exporte COLLECTION et chargerDetails().
 * Point d'entrée appelé par categorie.js : afficher(cat, main).
 */
import { lireRoute, ancreDe } from './routage.js';
import { colonneLecture } from './lecture.js';
import { CONTENUS_EXEMPLES } from '../data.js';
import { icone } from '../icones.js';
import { remplirVoisines } from '../composants/voisines.js';
import { creerImage, creerCredit } from '../composants/photos.js';
import { rendreCatalogue } from './catalogue.js';

const FEUILLE = 'assets/css/encyclopedie.css';
const TAILLES_ENTETE = '(min-width: 1024px) 960px, 100vw';
const TAILLES_CARTE = '(min-width: 1024px) 300px, (min-width: 560px) 50vw, 100vw';

/** Rend la collection `cat` dans `main` (remplace le contenu commun de la page catégorie). */
export async function afficher(cat, main) {
  const [{ COLLECTION, chargerDetails }] = await Promise.all([
    import(`../../data/${cat.slug}/index.js`),
    chargerFeuille(FEUILLE),
  ]);
  const details = await chargerDetails();
  new Encyclopedie(cat, main, COLLECTION, details).demarrer();
}

/* ---------- Outils ---------- */

/** Ajoute la feuille du gabarit et attend son chargement (3 s au plus) pour éviter un flash. */
function chargerFeuille(href) {
  if (document.querySelector(`link[rel="stylesheet"][href="${href}"]`)) return Promise.resolve();
  return new Promise(resolve => {
    const lien = document.createElement('link');
    lien.rel = 'stylesheet';
    lien.href = href;
    lien.onload = lien.onerror = () => resolve();
    setTimeout(resolve, 3000);
    document.head.append(lien);
  });
}

/** Crée un élément ; `html` n'est utilisé que pour les icônes (chaînes du site, jamais des données). */
function el(tag, props = {}, ...enfants) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v == null || v === false) continue;
    if (k === 'class') n.className = v;
    else if (k === 'text') n.textContent = v;
    else if (k === 'html') n.innerHTML = v;
    else n.setAttribute(k, v === true ? '' : v);
  }
  n.append(...enfants.flat().filter(e => e != null && e !== false));
  return n;
}

const num = n => String(n).padStart(2, '0');
const reduitMouvement = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

class Encyclopedie {
  constructor(cat, main, collection, details) {
    this.cat = cat;
    this.main = main;
    this.collection = collection;
    this.photos = details.photos;
    this.fiches = details.fiches;
    this.details = details;
  }

  demarrer() {
    this.construireSquelette();
    this.aller(lireRoute(location.hash, this.collection), { navigation: false });
    window.addEventListener('hashchange', () => this.aller(lireRoute(location.hash, this.collection), { navigation: true }));
  }

  /* ---------- Squelette permanent : sommaire, zone centrale, colonne de lecture, voisines, crédits ---------- */
  construireSquelette() {
    const { chapitres } = this.collection;
    this.liensChapitres = new Map();

    this.listeChapitres = el('ol', { class: 'enc-sommaire__chapitres' },
      chapitres.map(c => {
        const a = el('a', { class: 'enc-chap', href: ancreDe({ vue: 'chapitre', chapitre: c.id }), title: c.titre },
          el('span', { class: 'enc-chap__num', text: num(c.numero) }),
          el('span', { class: 'enc-chap__icone', html: icone(c.icone) }),
          el('span', { class: 'enc-chap__titre', text: c.titre }));
        const li = el('li', { class: 'enc-sommaire__chapitre' }, a);
        this.liensChapitres.set(c.id, { li, a });
        return li;
      }));

    this.lienAccueil = el('a', { class: 'enc-sommaire__accueil', href: '#' },
      el('span', { class: 'enc-sommaire__accueil-icone', html: icone(this.cat.icone) }),
      el('span', { class: 'enc-sommaire__accueil-texte', text: `${this.cat.titre} — présentation` }));

    this.bascule = el('button', { class: 'enc-sommaire__bascule', type: 'button', 'aria-expanded': 'false', 'aria-controls': 'enc-sommaire-boite' },
      el('span', { class: 'enc-sommaire__bascule-libelle', text: 'Sommaire' }),
      el('span', { class: 'enc-sommaire__actuel' }),
      el('span', { class: 'enc-sommaire__chevron', 'aria-hidden': 'true' }));
    this.bascule.addEventListener('click', () => this.ouvrirSommaire(this.bascule.getAttribute('aria-expanded') !== 'true'));

    this.sommaire = el('aside', { class: 'enc-sommaire', 'aria-label': `Sommaire de la collection ${this.cat.titre}` },
      this.bascule,
      el('nav', { class: 'enc-sommaire__boite', id: 'enc-sommaire-boite', 'aria-label': 'Chapitres' },
        el('p', { class: 'enc-sommaire__titre', text: 'Sommaire' }),
        this.lienAccueil,
        this.listeChapitres,
        el('a', { class: 'enc-sommaire__retour', href: 'bibliotheque.html' },
          el('span', { html: icone('retour') }), 'Retour à la bibliothèque')));
    // Sur mobile, le sommaire se referme dès qu'un lien est suivi.
    this.sommaire.addEventListener('click', e => { if (e.target.closest('a')) this.ouvrirSommaire(false); });

    this.zone = el('div', { class: 'enc-contenu' });
    this.lecture = el('aside', { class: 'enc-lecture', 'aria-labelledby': 'enc-lecture-titre' });
    this.voisines = el('nav', { class: 'cat-voisines conteneur', 'aria-label': 'Collections voisines' });
    remplirVoisines(this.voisines, this.cat.slug);
    this.credits = el('section', { class: 'enc-credits conteneur', 'aria-label': 'Crédits photographiques' });

    this.racine = el('div', { class: 'enc' },
      el('div', { class: 'enc-grille' }, this.sommaire, this.zone, this.lecture),
      this.voisines,
      this.credits);
    this.main.replaceChildren(this.racine);
  }

  ouvrirSommaire(ouvert) {
    this.bascule.setAttribute('aria-expanded', String(ouvert));
    this.sommaire.toggleAttribute('data-ouvert', ouvert);
  }

  /* ---------- Navigation ---------- */
  aller(route, { navigation }) {
    // Ancre inconnue ou équivalente (#chapitre-famille → #famille) : on la remplace sans recharger.
    const voulue = ancreDe(route);
    let actuelle = null;
    try { actuelle = decodeURIComponent(location.hash); } catch { /* ancre mal encodée : remplacée */ }
    if (actuelle !== voulue) history.replaceState(history.state, '', `${location.pathname}${location.search}${voulue}`);
    const precedente = this.route;
    this.route = route;
    this.racine.dataset.vue = route.vue;
    this.majSommaire();
    this.majLecture();

    // D'un modèle à l'autre dans le catalogue : seules la moto et sa fiche changent.
    if (route.vue === 'catalogue' && precedente?.vue === 'catalogue' && this.catalogue) {
      this.catalogue.aller(route);
      return;
    }
    if (route.vue !== 'catalogue') { this.catalogue = null; this.modeleCourant = null; }

    let vue;
    if (route.vue === 'chapitre') vue = this.vueChapitre(this.chapitre(route.chapitre));
    else if (route.vue === 'article') vue = this.vueArticle(this.collection.articles.find(a => a.id === route.article));
    else if (route.vue === 'catalogue') vue = this.vueCatalogue(route);
    else vue = this.vueAccueil();

    this.voisines.hidden = route.vue === 'catalogue';
    this.majCredits(route.vue === 'catalogue' ? this.clesPhotosCatalogue() : this.clesPhotosCollection());
    if (!reduitMouvement()) vue.classList.add('enc-vue--fondu');
    this.zone.replaceChildren(vue);
    this.majTitre();

    if (navigation) {
      const haut = this.racine.getBoundingClientRect().top;
      // Saut direct (le fondu de la vue fait la transition) : la nouvelle vue commence en haut.
      if (haut < 0 || route.vue === 'accueil') this.racine.scrollIntoView({ block: 'start', behavior: 'instant' });
      vue.querySelector('h1')?.focus({ preventScroll: true });
    }
  }

  chapitre(id) { return this.collection.chapitres.find(c => c.id === id); }

  titreVue(route) {
    if (route.vue === 'chapitre') return this.chapitre(route.chapitre)?.titre;
    if (route.vue === 'article') return this.collection.articles.find(a => a.id === route.article)?.titre;
    if (route.vue === 'catalogue') return [this.modeleCourant?.nom, this.chapitre(route.chapitre)?.titre].filter(Boolean).join(' — ');
    return '';
  }

  majTitre() {
    document.title = [this.titreVue(this.route), this.cat.titre, 'OMNIS'].filter(Boolean).join(' — ');
  }

  majSommaire() {
    const { vue, chapitre: actif } = this.route;
    const surAccueil = vue === 'accueil';
    if (surAccueil) this.lienAccueil.setAttribute('aria-current', 'true');
    else this.lienAccueil.removeAttribute('aria-current');

    for (const [id, { a }] of this.liensChapitres) {
      if (id === actif) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    }
    const c = this.chapitre(actif);
    this.bascule.querySelector('.enc-sommaire__actuel').textContent = c ? `${num(c.numero)} · ${c.titre}` : 'Présentation';
  }

  /** Colonne de droite : quoi lire ensuite (masquée quand il n'y a rien à proposer). */
  majLecture() {
    const contenu = colonneLecture(this.collection, this.route);
    this.lecture.hidden = !contenu;
    if (!contenu) { this.lecture.replaceChildren(); return; }
    this.lecture.replaceChildren(
      el('div', { class: 'enc-lecture__tete' },
        el('h2', { class: 'enc-lecture__titre', id: 'enc-lecture-titre', text: contenu.titre }),
        contenu.demo ? this.marqueDemo() : null),
      el('ol', { class: 'enc-lecture__liste' }, contenu.entrees.map(e => el('li', {},
        el('a', { class: 'enc-lecture__entree', href: e.href, 'aria-current': e.courant ? 'page' : null },
          e.surtitre ? el('small', { class: 'enc-lecture__surtitre', text: e.surtitre }) : null,
          el('span', { class: 'enc-lecture__nom', text: e.titre }),
          e.description ? el('span', { class: 'enc-lecture__description', text: e.description }) : null,
          e.duree ? el('span', { class: 'enc-fiche__duree enc-lecture__duree', text: e.duree }) : null)))));
  }

  /* ---------- Éléments communs des vues ---------- */
  filAriane(etapes) {
    return el('nav', { class: 'fil-ariane', 'aria-label': "Fil d'Ariane" },
      el('ol', {}, [
        { texte: 'Accueil', href: 'index.html' },
        { texte: 'Bibliothèque', href: 'bibliotheque.html' },
        ...etapes,
      ].map((e, i, tout) => el('li', {}, i === tout.length - 1
        ? el('span', { 'aria-current': 'page', text: e.texte })
        : el('a', { href: e.href, text: e.texte })))));
  }

  /** Photo et sa légende ; sans photo, un cadre graphite avec l'icône `nomIcone` (décoratif). */
  figure(cle, { classe, tailles, prioritaire = false, nomIcone }) {
    const p = this.photos[cle];
    if (!p) {
      if (!nomIcone) return null;
      return el('div', { class: classe, 'aria-hidden': 'true' },
        el('div', { class: `${classe}-cadre enc-sans-photo`, html: icone(nomIcone) }));
    }
    return el('figure', { class: classe },
      el('div', { class: `${classe}-cadre` }, creerImage(p, { sizes: tailles, prioritaire })),
      el('figcaption', {}, creerCredit(p)));
  }

  marqueDemo(texte = 'démo') {
    return el('span', { class: 'enc-demo', text: texte });
  }

  /* ---------- Vue : accueil de la collection ---------- */
  vueAccueil() {
    const { chapitres, entete } = this.collection;
    const cartes = el('ol', { class: 'enc-cartes' }, chapitres.map(c => {
      const p = this.photos[c.photo];
      const catalogue = c.vue === 'catalogue';
      return el('li', { class: `enc-carte${catalogue ? ' enc-carte--catalogue' : ''}` },
        el('div', { class: 'enc-carte__photo' }, p ? creerImage(p, { sizes: TAILLES_CARTE }) : el('span', { class: 'enc-sans-photo', 'aria-hidden': 'true', html: icone(c.icone) })),
        el('div', { class: 'enc-carte__corps' },
          el('p', { class: 'enc-carte__num' }, el('span', { html: icone(c.icone) }), `Chapitre ${num(c.numero)}`),
          el('h3', { class: 'enc-carte__titre' }, el('a', { href: ancreDe({ vue: 'chapitre', chapitre: c.id }), text: c.titre })),
          el('p', { class: 'enc-carte__resume', text: c.resume }),
          el('p', { class: 'enc-carte__lien', 'aria-hidden': 'true' }, catalogue ? 'Explorer le catalogue' : 'Lire le chapitre', el('span', { html: icone('fleche') }))));
    }));

    return el('article', { class: 'enc-vue enc-accueil' },
      el('header', { class: 'enc-entete' },
        this.filAriane([{ texte: this.cat.titre }]),
        el('p', { class: 'surtitre' }, 'Collection', CONTENUS_EXEMPLES ? el('span', { class: 'enc-surtitre-demo', text: ' · en préparation' }) : null),
        el('h1', { tabindex: '-1', text: this.cat.titre }),
        el('p', { class: 'enc-entete__sous-titre', text: this.cat.sousTitre ?? '' }),
        el('p', { class: 'enc-entete__presentation', text: this.cat.description ?? '' }),
        this.figure(entete?.photo, { classe: 'enc-entete__photo', tailles: TAILLES_ENTETE, prioritaire: true, nomIcone: this.cat.icone })),
      el('section', { class: 'enc-chapitres', 'aria-labelledby': 'enc-chapitres-titre' },
        el('h2', { id: 'enc-chapitres-titre', class: 'enc-titre-section', text: 'Les chapitres' }),
        cartes));
  }

  /* ---------- Vue : chapitre ---------- */
  vueChapitre(c) {
    const premier = this.collection.articles.find(a => a.chapitre === c.id);
    return el('article', { class: 'enc-vue enc-chapitre' },
      this.filAriane([{ texte: this.cat.titre, href: '#' }, { texte: `Chapitre ${num(c.numero)}` }]),
      el('header', { class: 'enc-chapitre__entete' },
        el('p', { class: 'enc-chapitre__num' }, el('span', { html: icone(c.icone) }), `Chapitre ${num(c.numero)}`),
        el('h1', { tabindex: '-1', text: c.titre }),
        el('p', { class: 'enc-chapitre__intro', text: c.introduction }),
        premier ? el('p', { class: 'enc-chapitre__commencer' },
          el('a', { class: 'enc-bouton', href: `#${premier.id}` }, 'Commencer la lecture', el('span', { html: icone('fleche') }))) : null),
      this.figure(c.photo, { classe: 'enc-chapitre__photo', tailles: TAILLES_ENTETE, nomIcone: c.icone }),
      this.suiteChapitres(c));
  }

  /** Liens vers le chapitre précédent et le suivant (le catalogue compris). */
  suiteChapitres(c) {
    const { chapitres } = this.collection;
    const i = chapitres.indexOf(c);
    const lien = (x, sens) => x ? el('a', { class: `enc-suite__lien enc-suite__lien--${sens}`, href: ancreDe({ vue: 'chapitre', chapitre: x.id }) },
      el('small', { text: sens === 'prec' ? 'Chapitre précédent' : 'Chapitre suivant' }),
      el('span', { text: `${num(x.numero)} · ${x.titre}` })) : el('span');
    return el('nav', { class: 'enc-suite', 'aria-label': 'Autres chapitres' }, lien(chapitres[i - 1], 'prec'), lien(chapitres[i + 1], 'suiv'));
  }

  /* ---------- Vue : article ---------- */
  vueArticle(a) {
    const c = this.chapitre(a.chapitre);
    const freres = this.collection.articles.filter(x => x.chapitre === c.id);
    const suivant = freres[freres.indexOf(a) + 1];
    return el('article', { class: 'enc-vue enc-article' },
      this.filAriane([{ texte: this.cat.titre, href: '#' }, { texte: `Chapitre ${num(c.numero)}`, href: ancreDe({ vue: 'chapitre', chapitre: c.id }) }, { texte: a.titre }]),
      el('p', { class: 'enc-chapitre__num' }, el('span', { html: icone(c.icone) }), `Chapitre ${num(c.numero)} · ${c.titre}`),
      el('h1', { tabindex: '-1', text: a.titre }),
      el('p', { class: 'enc-article__chapo', text: a.description }),
      el('p', { class: 'enc-fiche__meta' },
        a.duree ? el('span', { class: 'enc-fiche__duree', text: `${a.duree} de lecture${a.demo ? ' (durée provisoire)' : ''}` }) : null,
        a.demo ? this.marqueDemo() : null),
      a.demo ? el('div', { class: 'enc-article__attente' },
        el('span', { class: 'enc-article__attente-icone', html: icone('livre') }),
        el('p', {}, el('strong', { text: 'Contenu en préparation.' }), ' Cet article sera rédigé prochainement ; son titre et sa description sont provisoires.')) : null,
      el('nav', { class: 'enc-article__suite', 'aria-label': 'Suite de la lecture' },
        el('a', { class: 'enc-retour', href: ancreDe({ vue: 'chapitre', chapitre: c.id }) }, el('span', { html: icone('retour') }), `Retour au chapitre « ${c.titre} »`),
        suivant ? el('a', { class: 'enc-bouton', href: `#${suivant.id}` }, `Article suivant : ${suivant.titre}`, el('span', { html: icone('fleche') })) : null));
  }

  /* ---------- Vue : catalogue (interface « Famille des motos ») ---------- */
  vueCatalogue(route) {
    this.catalogue = rendreCatalogue(this.collection, this.details, route, {
      chapitre: this.chapitre(route.chapitre),
      demo: CONTENUS_EXEMPLES,
      titrer: m => { this.modeleCourant = m; this.majTitre(); },
    });
    return this.catalogue.element;
  }

  /* ---------- Crédits photographiques (repliables) ---------- */
  clesPhotosCollection() {
    const { entete, chapitres, articles } = this.collection;
    return [entete?.photo, ...chapitres.map(c => c.photo), ...articles.map(a => a.photo)].filter(Boolean);
  }

  clesPhotosCatalogue() {
    return [...new Set(this.collection.modeles.flatMap(m => [m.miniature, ...Object.values(m.vues ?? {})]))];
  }

  majCredits(cles) {
    const photos = [...new Set(cles)].map(k => this.photos[k]).filter(Boolean);
    this.credits.hidden = !photos.length;
    this.credits.replaceChildren(el('details', { class: 'enc-credits__boite' },
      el('summary', {}, 'Crédits photographiques', el('span', { class: 'enc-credits__nombre', text: ` (${photos.length})` })),
      el('p', { class: 'enc-credits__intro', text: 'Photographies issues de Wikimedia Commons, réutilisées selon leur licence.' }),
      el('ul', {}, photos.map(p => el('li', {}, el('span', { class: 'enc-credits__sujet', text: p.alt }), creerCredit(p))))));
  }
}
