/**
 * OMNIS — chorégraphie de l'ouverture d'un livre (calculs purs, sans DOM).
 *
 * Toute l'animation suit une seule ligne de temps : le livre sort du rayon, pivote,
 * s'ouvre, ses pages tournent puis la caméra plonge dans la page de titre. Chaque
 * geste commence avant que le précédent ne soit terminé, et chaque courbe démarre
 * et s'achève en douceur : le mouvement ne s'arrête jamais avant la fin.
 */

export const DUREE_OUVERTURE = 2300; // ms

/** Courbe de Bézier cubique (équivalent de cubic-bezier() en CSS). */
export function courbe(x1, y1, x2, y2) {
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
  const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  const X = t => ((ax * t + bx) * t + cx) * t;
  const dX = t => (3 * ax * t + 2 * bx) * t + cx;
  const Y = t => ((ay * t + by) * t + cy) * t;
  return x => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 8; i++) {
      const d = dX(t);
      if (Math.abs(d) < 1e-7) break;
      t -= (X(t) - x) / d;
    }
    if (!(t >= 0 && t <= 1) || Math.abs(X(t) - x) > 1e-5) {
      let lo = 0, hi = 1;
      t = x;
      for (let i = 0; i < 40; i++) { if (X(t) < x) lo = t; else hi = t; t = (lo + hi) / 2; }
    }
    return Y(t);
  };
}

/** Avancement (0 → 1) d'un geste qui se déroule entre debut et fin (ms). */
export const fenetre = (t, debut, fin, ease) => ease(Math.min(1, Math.max(0, (t - debut) / (fin - debut))));
const lerp = (a, b, u) => a + (b - a) * u;

const C = {
  doux: courbe(0.37, 0, 0.63, 1),     // sinusoïdale : départ et arrivée très souples
  trajet: courbe(0.45, 0, 0.25, 1),
  monte: courbe(0.4, 0, 0.25, 1),
  pivot: courbe(0.45, 0, 0.3, 1),
  ouvre: courbe(0.42, 0, 0.28, 1),
  page: courbe(0.38, 0, 0.22, 1),
  plonge: courbe(0.5, 0, 0.4, 1),
  fondu: courbe(0.25, 0.1, 0.25, 1),
  papier: courbe(0.4, 0, 0.6, 1),
};

/** Angles finaux : couverture puis feuilles (la dernière tournée repose sur les autres). */
export const ANGLE_COUVERTURE = -176;
export const angleFeuille = i => -171 + i * 3;
export const NB_FEUILLES = 3;

/**
 * État de la scène à l'instant t (ms).
 * x0, y0 : centre du livre dans le rayon ; cx, cy : centre de l'écran ;
 * W : largeur du plat ; k : échelle du livre une fois au centre.
 */
export function etatOuverture(t, { x0, y0, cx, cy, W, k }) {
  const D = DUREE_OUVERTURE;
  const uX = fenetre(t, 60, 1080, C.trajet);
  const uY = fenetre(t, 0, 1000, C.monte);
  const uZ = fenetre(t, 0, 1080, C.doux);
  const uR = fenetre(t, 180, 1080, C.pivot);
  const uS = fenetre(t, 120, 1080, C.monte);
  const uO = fenetre(t, 820, 1540, C.ouvre);   // la couverture se soulève avant que le livre soit posé
  const uP = fenetre(t, 1660, D, C.plonge);    // la plongée commence pendant que les pages tournent
  const decalage = (k * W) / 2;                // recentre la double page pendant l'ouverture

  return {
    x: lerp(x0, cx, uX) + decalage * uO - decalage * uP,
    y: lerp(y0, cy, uY) - 12 * Math.sin(Math.PI * fenetre(t, 0, 760, C.doux)),
    z: lerp(-W / 2, 0, uZ) + 80 * Math.sin(Math.PI * uZ) + 140 * uP,
    ry: 90 * (1 - uR),
    s: lerp(1, k, uS) * lerp(1, 2.5, uP),
    couverture: ANGLE_COUVERTURE * uO,
    feuilles: Array.from({ length: NB_FEUILLES }, (_, i) =>
      angleFeuille(i) * fenetre(t, 1020 + i * 125, 1660 + i * 125, C.page)),
    voile: fenetre(t, 0, 650, C.fondu),
    papier: fenetre(t, 1950, D, C.papier),
  };
}

/** Ombre portée sur une feuille ou la couverture selon son angle (max. à la verticale). */
export const ombre = (angle, force) => force * Math.abs(Math.sin((angle * Math.PI) / 180));
