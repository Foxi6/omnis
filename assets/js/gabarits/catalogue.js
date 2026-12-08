/**
 * OMNIS — catalogue « Famille des motos » du gabarit encyclopédie.
 * Gauche : recherche, filtres (gamme, type, année ; marque s'il y en a plusieurs) et liste
 * des modèles groupée par gamme ; centre : la moto et sa galerie ; droite : la fiche
 * technique. Le modèle choisi est dans l'ancre (#famille/<id>).
 */
import { filtrerModeles, compterParOption, anneesProposees, grouperParGamme } from '../composants/filtres.js';
import { bornesCaracteristique } from '../composants/jauges.js';
import { creerGalerie } from '../composants/galerie.js';
import { creerFicheTechnique, periode, CARACTERISTIQUES } from '../composants/fiche-technique.js';
import { creerImage } from '../composants/photos.js';
import { icone } from '../icones.js';
import { ancreDe } from './routage.js';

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

const pluriel = (n, mot) => `${n} ${mot}${n > 1 ? 's' : ''}`;

/**
 * Construit le catalogue pour `route` ({ vue: 'catalogue', chapitre, modele? }).
 * Renvoie { element, aller(route) } ; `titrer(modele)` est appelé à chaque sélection.
 */
export function rendreCatalogue(collection, details, route, { chapitre, titrer = () => {} } = {}) {
  const { constructeurs, types, gammes = [] } = collection;
  const { fiches, photos } = details;
  // Ordre d'affichage : par gamme, du plus récent au plus ancien.
  const groupes = grouperParGamme(collection.modeles, gammes);
  const modeles = groupes.flatMap(g => g.modeles);
  const nomDe = (liste, id) => liste.find(x => x.id === id)?.nom ?? '';
  const criteres = { constructeur: undefined, gamme: undefined, type: undefined, annee: undefined, texte: undefined };
  let selection = null;
  // Le filtre « Marque » n'a de sens qu'avec plusieurs marques au catalogue.
  const marquesPresentes = constructeurs.filter(c => modeles.some(m => m.constructeur === c.id));
  const gammesPresentes = groupes.map(g => g.gamme);
  const typesPresents = types.filter(t => modeles.some(m => m.type === t.id));

  /* ---------- Recherche et filtres ---------- */
  const recherche = el('input', { type: 'search', id: 'cat-fam-recherche', class: 'cat-fam__recherche-champ', placeholder: 'Ex. : R 1300 GS, Adventure', autocomplete: 'off', spellcheck: 'false' });
  recherche.addEventListener('input', () => { criteres.texte = recherche.value.trim() || undefined; appliquer(); });
  const zoneRecherche = el('div', { class: 'cat-fam__recherche', role: 'search' },
    el('label', { for: 'cat-fam-recherche', class: 'cat-fam__etiquette', text: 'Rechercher un modèle' }),
    el('span', { class: 'cat-fam__recherche-boite' }, el('span', { class: 'cat-fam__recherche-icone', html: icone('loupe') }), recherche));

  const puces = cle => {
    const liste = { constructeur: marquesPresentes, gamme: gammesPresentes, type: typesPresents }[cle];
    return liste.map(x => {
      const b = el('button', { type: 'button', class: 'puce', 'data-valeur': x.id, 'aria-pressed': 'false' },
        el('span', { class: 'puce__nom', text: x.nom }), el('span', { class: 'puce__nb', 'aria-hidden': 'true' }));
      b.addEventListener('click', () => { criteres[cle] = criteres[cle] === x.id ? undefined : x.id; appliquer(); });
      return b;
    });
  };
  const pucesMarques = puces('constructeur');
  const pucesGammes = puces('gamme');
  const pucesTypes = puces('type');
  const choixAnnee = el('select', { id: 'cat-fam-annee', class: 'cat-fam__annee' },
    el('option', { value: '', text: 'Toutes les années' }),
    anneesProposees().map(a => el('option', { value: String(a), text: String(a) })));
  choixAnnee.addEventListener('change', () => { criteres.annee = choixAnnee.value ? Number(choixAnnee.value) : undefined; appliquer(); });

  const resultat = el('p', { class: 'cat-fam__resultat', 'aria-live': 'polite' });
  const boutonReinit = el('button', { type: 'button', class: 'cat-fam__reinit' }, 'Réinitialiser');
  const effacer = () => { Object.keys(criteres).forEach(k => { criteres[k] = undefined; }); choixAnnee.value = ''; recherche.value = ''; };
  const reinitialiser = () => { effacer(); appliquer(); };
  boutonReinit.addEventListener('click', reinitialiser);

  const groupe = (legende, contenu) => el('fieldset', { class: 'cat-fam__groupe' }, el('legend', { text: legende }), contenu);
  // Type et année, filtres secondaires, repliés pour laisser la place à la liste.
  const affiner = el('div', { class: 'cat-fam__affiner', id: 'cat-fam-affiner' },
    groupe('Type', el('div', { class: 'puces' }, pucesTypes)),
    el('div', { class: 'cat-fam__groupe' },
      el('label', { for: 'cat-fam-annee', class: 'cat-fam__etiquette', text: 'Année' }),
      choixAnnee,
      el('p', { class: 'cat-fam__aide', text: 'Les modèles produits cette année-là (de 2000 à aujourd’hui).' })));
  affiner.hidden = true;
  const basculeAffiner = el('button', { type: 'button', class: 'cat-fam__affiner-bascule', 'aria-expanded': 'false', 'aria-controls': 'cat-fam-affiner' },
    el('span', { class: 'cat-fam__affiner-texte', text: 'Type et année' }));
  basculeAffiner.addEventListener('click', () => {
    const ouvert = basculeAffiner.getAttribute('aria-expanded') !== 'true';
    basculeAffiner.setAttribute('aria-expanded', String(ouvert));
    affiner.hidden = !ouvert;
  });
  const filtres = el('div', { class: 'cat-fam__filtres', id: 'cat-fam-filtres', role: 'group', 'aria-label': 'Filtres du catalogue' },
    marquesPresentes.length > 1 ? groupe('Marque', el('div', { class: 'puces' }, pucesMarques)) : null,
    groupe('Gamme', el('div', { class: 'puces' }, pucesGammes)),
    basculeAffiner,
    affiner,
    el('div', { class: 'cat-fam__bilan' }, resultat, boutonReinit));

  const basculeFiltres = el('button', { type: 'button', class: 'cat-fam__bascule', 'aria-expanded': 'false', 'aria-controls': 'cat-fam-filtres' },
    el('span', { html: icone('loupe') }), el('span', { class: 'cat-fam__bascule-texte', text: 'Filtres' }));
  basculeFiltres.addEventListener('click', () => {
    const ouvert = basculeFiltres.getAttribute('aria-expanded') !== 'true';
    basculeFiltres.setAttribute('aria-expanded', String(ouvert));
    filtres.toggleAttribute('data-ouvert', ouvert);
  });

  /* ---------- Liste des modèles, groupée par gamme ---------- */
  const liensModeles = new Map();
  const intertitres = [];
  const ligneModele = m => {
    const p = photos[m.miniature];
    const a = el('a', { class: 'cat-fam__modele', href: ancreDe({ vue: 'catalogue', chapitre: chapitre.id, modele: m.id }) },
      el('span', { class: 'cat-fam__vignette' }, p ? Object.assign(creerImage(p, { sizes: '88px' }), { alt: '' }) : el('span', { class: 'enc-sans-photo', html: icone('moto') })),
      el('span', { class: 'cat-fam__modele-texte' },
        el('span', { class: 'cat-fam__modele-nom', text: m.nom }),
        el('span', { class: 'cat-fam__modele-gen', text: `${m.generation} · ${periode(m.annees)}` })));
    const li = el('li', {}, a);
    liensModeles.set(m.id, { li, a });
    return li;
  };
  const liste = el('ol', { class: 'cat-fam__liste' }, groupes.flatMap(({ gamme, modeles: siens }) => {
    const nombre = el('span', { class: 'cat-fam__gamme-nb' });
    const intertitre = el('li', { class: 'cat-fam__intertitre' }, el('h3', { class: 'cat-fam__gamme' }, gamme.nom, nombre));
    intertitres.push({ intertitre, nombre, ids: siens.map(m => m.id) });
    return [intertitre, ...siens.map(ligneModele)];
  }));
  const vide = el('div', { class: 'cat-fam__vide', hidden: true },
    el('p', { text: 'Aucun modèle ne correspond à ces critères.' }),
    el('button', { type: 'button', class: 'enc-bouton' }, 'Réinitialiser les filtres'));
  vide.querySelector('button').addEventListener('click', reinitialiser);

  /* ---------- Colonnes centrale et droite ---------- */
  const zoneMoto = el('section', { class: 'cat-fam__moto', 'aria-labelledby': 'cat-fam-nom' });
  const zoneFiche = el('div', { class: 'cat-fam__fiche' });
  // Annonce le modèle choisi aux lecteurs d'écran (le focus reste dans la liste).
  const annonce = el('p', { class: 'visuellement-cache', 'aria-live': 'polite' });

  const element = el('article', { class: 'enc-vue cat-fam' },
    el('a', { class: 'enc-retour enc-retour--sommaire', href: '#' }, el('span', { html: icone('retour') }), 'Retour au sommaire'),
    el('header', { class: 'cat-fam__entete' },
      el('p', { class: 'enc-chapitre__num' }, el('span', { html: icone(chapitre.icone) }), `Chapitre ${String(chapitre.numero).padStart(2, '0')}`),
      el('h1', { tabindex: '-1', text: chapitre.titre }),
      el('p', { class: 'enc-chapitre__intro', text: chapitre.introduction })),
    el('div', { class: 'cat-fam__grille' },
      el('aside', { class: 'cat-fam__gauche', 'aria-label': 'Recherche, filtres et modèles' },
        zoneRecherche,
        basculeFiltres,
        filtres,
        el('div', { class: 'cat-fam__liste-boite' },
          el('h2', { class: 'cat-fam__liste-titre', text: 'Modèles' }),
          liste,
          vide)),
      zoneMoto,
      zoneFiche),
    annonce);

  /* ---------- Mise à jour ---------- */
  function majFiltres(trouves) {
    for (const [cle, boutons] of [['constructeur', pucesMarques], ['gamme', pucesGammes], ['type', pucesTypes]]) {
      const nombres = compterParOption(modeles, criteres, cle);
      for (const b of boutons) {
        const v = b.dataset.valeur;
        const n = nombres.get(v) ?? 0;
        const actif = criteres[cle] === v;
        b.setAttribute('aria-pressed', String(actif));
        b.disabled = n === 0 && !actif;
        b.querySelector('.puce__nb').textContent = n;
        b.setAttribute('aria-label', `${b.querySelector('.puce__nom').textContent}, ${pluriel(n, 'modèle')}`);
      }
    }
    for (const opt of choixAnnee.options) {
      if (!opt.value) continue;
      const n = filtrerModeles(modeles, { ...criteres, annee: Number(opt.value) }).length;
      opt.disabled = n === 0 && criteres.annee !== Number(opt.value);
      opt.textContent = `${opt.value} (${n})`;
    }
    const actifs = Object.entries(criteres).filter(([k, v]) => k !== 'texte' && v !== undefined).length;
    resultat.textContent = `${pluriel(trouves.length, 'modèle')} sur ${modeles.length}`;
    boutonReinit.disabled = actifs === 0 && !criteres.texte;
    basculeFiltres.querySelector('.cat-fam__bascule-texte').textContent = actifs ? `Filtres (${actifs})` : 'Filtres';
    const secondaires = [criteres.type, criteres.annee].filter(v => v !== undefined).length;
    basculeAffiner.querySelector('.cat-fam__affiner-texte').textContent = secondaires ? `Type et année (${secondaires})` : 'Type et année';
  }

  function majListe(trouves) {
    const ids = new Set(trouves.map(m => m.id));
    for (const [id, { li, a }] of liensModeles) {
      li.hidden = !ids.has(id);
      if (id === selection) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    }
    for (const { intertitre, nombre, ids: siens } of intertitres) {
      const n = siens.filter(id => ids.has(id)).length;
      intertitre.hidden = n === 0;
      nombre.textContent = ` · ${n}`;
    }
    liste.hidden = !trouves.length;
    vide.hidden = trouves.length > 0;
  }

  /** Fait défiler la liste (pas la page) jusqu'au modèle choisi s'il est hors de vue. */
  function amenerEnVue() {
    const a = liensModeles.get(selection)?.a;
    if (!a || liste.hidden) return;
    const r = a.getBoundingClientRect(), b = liste.getBoundingClientRect();
    if (liste.scrollHeight > liste.clientHeight + 1 && (r.top < b.top || r.bottom > b.bottom)) liste.scrollTop += r.top - b.top - (b.height - r.height) / 2;
    if (liste.scrollWidth > liste.clientWidth + 1 && (r.left < b.left || r.right > b.right)) liste.scrollLeft += r.left - b.left - (b.width - r.width) / 2;
  }

  function afficherModele(m) {
    if (selection) annonce.textContent = `Modèle affiché : ${m.nom}`;
    selection = m.id;
    const pays = constructeurs.find(c => c.id === m.constructeur)?.pays;
    const type = types.find(t => t.id === m.type);
    const galerie = el('div', { class: 'cat-fam__galerie' });
    zoneMoto.replaceChildren(
      el('p', { class: 'cat-fam__surtitre', text: `${nomDe(constructeurs, m.constructeur)} · ${type?.nom ?? ''}` }),
      el('h2', { id: 'cat-fam-nom', class: 'cat-fam__nom', text: m.nom }),
      el('ul', { class: 'cat-fam__meta' },
        el('li', {}, el('span', { text: 'Génération' }), m.generation),
        el('li', {}, el('span', { text: 'Production' }), periode(m.annees)),
        pays ? el('li', {}, el('span', { text: 'Pays' }), pays) : null),
      galerie,
      type ? el('aside', { class: 'cat-fam__type' },
        el('p', { class: 'cat-fam__type-surtitre', text: 'Type de moto' }),
        el('h3', { text: type.nom }),
        el('p', { text: type.description })) : null);
    creerGalerie(galerie, m.vues, photos, { nom: m.nom });

    const fiche = fiches[m.id] ?? {};
    const bornes = Object.fromEntries(CARACTERISTIQUES.filter(c => c.unite).map(c => [c.cle,
      c.cle === 'poids' ? bornesCaracteristique(fiches, 'poids', { mesure: fiche.poids?.mesure }) : bornesCaracteristique(fiches, c.cle)]));
    creerFicheTechnique(zoneFiche, m, fiche, bornes);
    majListe(filtrerModeles(modeles, criteres));
    requestAnimationFrame(amenerEnVue);
    titrer(m);
  }

  /** Remplace le modèle de l'ancre sans créer d'entrée d'historique (sélection automatique). */
  function remplacerAncre(m) {
    history.replaceState(history.state, '', `${location.pathname}${location.search}${ancreDe({ vue: 'catalogue', chapitre: chapitre.id, modele: m.id })}`);
  }

  function appliquer() {
    const trouves = filtrerModeles(modeles, criteres);
    majFiltres(trouves);
    majListe(trouves);
    // Le modèle affiché n'est plus dans la liste : on montre le premier modèle trouvé.
    if (trouves.length && !trouves.some(m => m.id === selection)) { afficherModele(trouves[0]); remplacerAncre(trouves[0]); }
  }

  function aller(r) {
    const m = modeles.find(x => x.id === r.modele);
    if (m) {
      // Modèle demandé hors des filtres (lien direct, bouton Retour) : on efface les filtres
      // pour qu'il apparaisse sélectionné dans la liste.
      if (!filtrerModeles(modeles, criteres).includes(m)) {
        effacer();
        majFiltres(modeles);
      }
      if (m.id !== selection) afficherModele(m);
      else majListe(filtrerModeles(modeles, criteres));
      return;
    }
    // Pas de modèle dans l'ancre : on garde le modèle affiché, sinon le premier de la liste.
    const choisi = modeles.find(x => x.id === selection) ?? filtrerModeles(modeles, criteres)[0] ?? modeles[0];
    if (!choisi) return;
    if (choisi.id !== selection) afficherModele(choisi);
    remplacerAncre(choisi);
  }

  // Catalogue encore vide : un message à la place des filtres, de la moto et de la fiche.
  if (!modeles.length) {
    element.querySelector('.cat-fam__grille').replaceChildren(el('div', { class: 'cat-fam__preparation' },
      el('span', { class: 'enc-sans-photo', 'aria-hidden': 'true', html: icone('motos') }),
      el('div', {},
        el('h2', { text: 'Catalogue en préparation' }),
        el('p', { text: 'Les fiches des motos arrivent gamme par gamme, avec leurs chiffres et leurs sources.' }))));
    return { element, aller() {} };
  }

  majFiltres(filtrerModeles(modeles, criteres));
  aller(route);
  return { element, aller };
}
