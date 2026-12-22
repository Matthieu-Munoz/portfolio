/**
 * Tuiles roof generator.
 *
 * Turns a seed (a project name) into a glazed-tile roof, the way the roofs of
 * Burgundy are laid: one dominant glaze, two motif glazes, one of three
 * motifs (chevrons, lozenges, zigzags). Same seed, same roof, on the server,
 * in a share image, in a test.
 *
 * Pure and dependency-free: it returns four SVG path strings, one per glaze.
 * Colours are applied by whoever renders them (CSS variables on the site, raw
 * hex in share images), so one roof works in both themes.
 *
 * Spec: docs/tuiles/04-roof.md
 */

export const GLAZES = ["ocre", "vert", "lie", "noir"] as const;
export type Glaze = (typeof GLAZES)[number];

/** Outlines a roof can take. `band` is the plain rectangle; Roof.module.css draws them. */
export const ROOF_SHAPES = [
  "band",
  "hipped",
  "steep",
  "gable",
  "tower",
  "wide",
  "arrow",
] as const;
export type RoofShape = (typeof ROOF_SHAPES)[number];

export const MOTIFS = ["chevron", "lozenge", "zigzag"] as const;
export type Motif = (typeof MOTIFS)[number];

/**
 * Glazes picked for a roof instead of the ones its seed gives: base, then the
 * two motif glazes. The same motif glaze twice draws one wider band.
 */
export type RoofGlazes = readonly [base: Glaze, c1: Glaze, c2: Glaze];

export interface RoofPlan {
  /** Which figure the motif glazes draw. */
  motif: Motif;
  /** Width of one repeat of the figure, in half-tiles. */
  period: number;
  /** Bands per cycle: one band of c1, one of c2, the rest base. */
  cycle: number;
  /** Dominant glaze, most of the tiles. From the seed: ochre two times in three, otherwise green. */
  base: Glaze;
  /** First motif glaze. */
  c1: Glaze;
  /** Second motif glaze. */
  c2: Glaze;
}

export interface RoofOptions {
  /** viewBox width in px. Overscan: the component crops it with `slice`. */
  width: number;
  /** viewBox height in px: the band height of the variant. */
  height: number;
  /** Tile diagonal in px. */
  tile: number;
  /** Glazes to lay instead of the seed's own. The motif still comes from the seed. */
  glazes?: RoofGlazes;
  /** Moves the motif sideways by whole tiles. Default 0. */
  shift?: number;
  /** Leaves one tile out, on the centre column (404 page). Default false. */
  missing?: boolean;
  /** How far down the missing tile sits, 0 (top) to 1. Default 0.5. */
  missingAt?: number;
  /** Share of the tile left as a gap, 0 to 0.5. Default 0.08. */
  gap?: number;
  /** Extra columns of tiles laid past each side, so the roof can slide on hover. Default 1. */
  overscan?: number;
  /**
   * Leaves base-glaze tiles out of `paths` (they are still counted). The Roof
   * component draws them with one SVG pattern instead, which keeps the HTML
   * two to three times lighter.
   */
  omitBase?: boolean;
}

export interface Roof {
  width: number;
  height: number;
  tile: number;
  plan: RoofPlan;
  /** One SVG path per glaze. An unused glaze gets an empty string. */
  paths: Record<Glaze, string>;
  /** Number of tiles laid per glaze, for tests and debugging. */
  counts: Record<Glaze, number>;
  /** Centre of the missing tile and the glaze it had, when `missing` was set. */
  hole: { x: number; y: number; glaze: Glaze } | null;
}

/** FNV-1a, 32 bit. Stable across runtimes; iterates code points. */
export function hashSeed(seed: string): number {
  let h = 2166136261;
  for (const ch of seed) {
    h ^= ch.codePointAt(0) ?? 0;
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Decides glazes and motif from the seed. `glazes` replaces the glazes only. */
export function planRoof(seed: string, glazes?: RoofGlazes): RoofPlan {
  const h = hashSeed(seed);
  const base: Glaze = (["ocre", "ocre", "vert"] as const)[h % 3];
  const rest = GLAZES.filter((g) => g !== base);
  const c1 = rest[(h >>> 4) % 3];
  const c2 = rest.filter((g) => g !== c1)[(h >>> 7) % 2];
  const kind = (h >>> 10) % 3;
  const motif = MOTIFS[kind];
  const step = ((h >>> 12) % 3) * 2;
  const period = motif === "lozenge" ? 8 + step : 6 + step;
  const cycle = motif === "lozenge" ? period / 2 : 4 + ((h >>> 14) % 2);
  if (glazes) {
    const [base, c1, c2] = glazes;
    return { motif, period, cycle, base, c1, c2 };
  }
  return { motif, period, cycle, base, c1, c2 };
}

const mod = (n: number, m: number) => ((n % m) + m) % m;
const num = (n: number) => {
  const r = Math.round(n * 100) / 100;
  return Object.is(r, -0) ? "0" : String(r);
};

/** Which glaze the tile at lattice point (u, v) takes. */
export function glazeAt(
  plan: RoofPlan,
  u: number,
  v: number,
  mid: number,
): Glaze {
  const { motif, period: P, cycle } = plan;
  let d: number;
  if (motif === "chevron") {
    d = Math.abs(u - mid) + v;
  } else if (motif === "lozenge") {
    d = Math.abs(mod(u, P) - P / 2) + Math.abs(mod(v, P) - P / 2);
  } else {
    d = v + Math.abs(mod(u, P) - P / 2);
  }
  // Tiles only sit where u + v is even, so d moves in steps of two: halve it
  // or one motif glaze never shows.
  const band = mod(Math.floor(d / 2), cycle);
  return band === 0 ? plan.c1 : band === 1 ? plan.c2 : plan.base;
}

/**
 * Lays the roof. Tiles are diamonds on a half-tile lattice, centred at
 * (u * r, v * r) where r = tile / 2 and u + v is even, so each row is offset
 * by half a tile from the one above, like real tiles.
 */
export function buildRoof(seed: string, options: RoofOptions): Roof {
  const {
    width,
    height,
    tile,
    glazes,
    shift = 0,
    missing = false,
    missingAt = 0.5,
    gap = 0.08,
    overscan = 1,
    omitBase = false,
  } = options;
  if (!(tile > 0) || !(width > 0) || !(height > 0)) {
    throw new RangeError("buildRoof: width, height and tile must be positive");
  }
  const plan = planRoof(seed, glazes);
  const r = tile / 2;
  const s = r * (1 - gap);
  const cols = Math.ceil(width / r) + 1;
  const rows = Math.ceil(height / r) + 1;
  // Lattice column under the horizontal centre: chevron peak and 404 hole.
  const mid = Math.round(width / 2 / r);

  let hole: Roof["hole"] = null;
  let holeU = Number.NaN;
  let holeV = Number.NaN;
  if (missing) {
    holeV = Math.round((height * missingAt) / r);
    holeU = mid + ((mid + holeV) & 1);
    hole = {
      x: holeU * r,
      y: holeV * r,
      glaze: glazeAt(plan, holeU + shift * 2, holeV, mid),
    };
  }

  const parts: Record<Glaze, string[]> = {
    ocre: [],
    vert: [],
    lie: [],
    noir: [],
  };
  const counts: Record<Glaze, number> = { ocre: 0, vert: 0, lie: 0, noir: 0 };
  const S = num(s);
  const tail = `l${S} ${S} -${S} ${S} -${S} -${S}z`;

  const ov = Math.max(1, Math.round(overscan));
  for (let v = -1; v <= rows; v++) {
    for (let u = -ov; u <= cols + ov - 1; u++) {
      if ((u + v) & 1) continue;
      if (u === holeU && v === holeV) continue;
      const glaze = glazeAt(plan, u + shift * 2, v, mid);
      counts[glaze]++;
      if (omitBase && glaze === plan.base) continue;
      parts[glaze].push(`M${num(u * r)} ${num(v * r - s)}${tail}`);
    }
  }

  return {
    width,
    height,
    tile,
    plan,
    paths: {
      ocre: parts.ocre.join(""),
      vert: parts.vert.join(""),
      lie: parts.lie.join(""),
      noir: parts.noir.join(""),
    },
    counts,
    hole,
  };
}

/**
 * One cell of the base-glaze pattern: a `tile` x `tile` square holding the
 * centre tile and the four corner quarters. Use with patternUnits
 * "userSpaceOnUse", x = 0, y = 0, width = height = tile: it lines up exactly
 * with the lattice buildRoof lays.
 */
export function baseCellPath(tile: number, gap = 0.08): string {
  const r = tile / 2;
  const s = r * (1 - gap);
  const S = num(s);
  const tail = `l${S} ${S} -${S} ${S} -${S} -${S}z`;
  return [
    [0, 0],
    [tile, 0],
    [r, r],
    [0, tile],
    [tile, tile],
  ]
    .map(([x, y]) => `M${num(x)} ${num(y - s)}${tail}`)
    .join("");
}

/** Path of one tile at a point: the one put back, or the dashed empty place (`inset`). */
export function tilePath(
  at: { x: number; y: number },
  tile: number,
  gap = 0.08,
  inset = 0,
): string {
  const s = (tile / 2) * (1 - gap) - inset;
  return `M${num(at.x)} ${num(at.y - s)}l${num(s)} ${num(s)} -${num(s)} ${num(s)} -${num(s)} -${num(s)}z`;
}

/** Path for the ground-coloured diamond that covers the missing tile. */
export function holePath(hole: { x: number; y: number }, tile: number): string {
  const r = tile / 2;
  return `M${num(hole.x)} ${num(hole.y - r)}l${num(r)} ${num(r)} -${num(r)} ${num(r)} -${num(r)} -${num(r)}z`;
}

/**
 * The mark: four tiles in a diamond, one per glaze, on a 32 x 32 grid.
 * Order: top ocre, left green, right wine, bottom black.
 */
export const MARK_TILES: ReadonlyArray<{ glaze: Glaze; d: string }> = (() => {
  const r = 8;
  const s = r * 0.88;
  const at = (x: number, y: number) =>
    `M${num(x)} ${num(y - s)}l${num(s)} ${num(s)} -${num(s)} ${num(s)} -${num(s)} -${num(s)}z`;
  return [
    { glaze: "ocre", d: at(16, 8) },
    { glaze: "vert", d: at(8, 16) },
    { glaze: "lie", d: at(24, 16) },
    { glaze: "noir", d: at(16, 24) },
  ];
})();

/** Renders a roof to a standalone SVG string with fixed colours (share images, favicons, files). */
export function roofToSvg(
  roof: Roof,
  palette: Record<Glaze, string>,
  ground?: string,
): string {
  const bg = ground
    ? `<rect width="100%" height="100%" fill="${ground}"/>`
    : "";
  const paths = GLAZES.filter((g) => roof.paths[g])
    .map((g) => `<path fill="${palette[g]}" d="${roof.paths[g]}"/>`)
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${roof.width} ${roof.height}" width="${roof.width}" height="${roof.height}">${bg}${paths}</svg>`;
}
