import clsx from "clsx";
import { type CSSProperties, useId, ViewTransition } from "react";
import {
  baseCellPath,
  buildRoof,
  GLAZES,
  type Glaze,
  holePath,
  type RoofGlazes,
  type RoofShape,
  tilePath,
} from "../roof/roof";
import { type RoofVariant, roofVariants, tileGap } from "../tokens/tokens";
import styles from "./Roof.module.css";

/** Where the 404 roof misses a tile: a little under the middle, where it is widest. */
const HOLE_AT = 0.62;
/** Dashed outline of the empty place, in drawing units. */
const DASH_INSET = 4;

/** Glaze of the tile a roof misses, for whatever stands for it elsewhere. */
export function missingGlaze(seed: string, variant: RoofVariant): Glaze {
  const roof = buildRoof(seed, {
    ...roofVariants[variant],
    missing: true,
    missingAt: HOLE_AT,
    gap: tileGap,
  });
  return roof.hole?.glaze ?? roof.plan.base;
}

export interface RoofProps {
  /** What the roof is generated from. Use the project name, exactly as in content/. */
  seed: string;
  /** Tile size and drawing size. See docs/tuiles/04-roof.md for where each goes. */
  variant?: RoofVariant;
  /** Outline. A project keeps the same one everywhere (`project.roof.shape`). */
  shape?: RoofShape;
  /** A project's own glazes (`project.roof.glazes`). Without them, the seed decides. */
  glazes?: RoofGlazes;
  /** Moves the motif sideways by whole tiles. */
  shift?: number;
  /** Leaves one tile out (404): `"open"` shows its empty place, `"placed"` the tile put back. */
  missing?: "open" | "placed";
  /**
   * Lays the roof course by course.
   * - `true` (or `"entry"`): on arrival on the site. A page's top roof.
   * - `"now"`: whenever it appears, for instance when the menu opens.
   * - `"group"`: with the block around it that sets `view-timeline: --roofs`,
   *   as it scrolls into view (the skyline).
   */
  lay?: boolean | "entry" | "now" | "group";
  /**
   * Name shared with another Roof on the next page so the browser moves one
   * into the other (skyline into case study). Use `roof-<slug>`.
   */
  transitionName?: string;
  className?: string;
}

/**
 * Glazed tiles generated from a seed. Decorative: hidden from assistive
 * technology, in forced colours and in print. Never put text on it.
 *
 * It fills the width of the box around it, and its height too when that box
 * sets `--roof-height: 100%`; otherwise it takes its variant's height.
 */
export function Roof({
  seed,
  variant = "sample",
  shape = "band",
  glazes,
  shift = 0,
  missing,
  lay = false,
  transitionName,
  className,
}: RoofProps) {
  const id = useId();
  const { width, height, tile } = roofVariants[variant];
  const roof = buildRoof(seed, {
    width,
    height,
    tile,
    glazes,
    shift,
    missing: Boolean(missing),
    missingAt: HOLE_AT,
    gap: tileGap,
    omitBase: true,
  });
  const patternId = `${id}-base`;

  const style = {
    "--roof-h": `${height}px`,
    "--roof-span": width,
    "--roof-band": height,
    "--roof-tile-n": tile,
  } as CSSProperties;

  const box = (
    <div
      className={clsx(styles.roof, styles[shape], className)}
      style={style}
      data-roof=""
      data-lay={lay === true ? "entry" : lay || undefined}
      aria-hidden="true"
    >
      <svg
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="xMidYMid slice"
        focusable="false"
        aria-hidden="true"
        className={styles.svg}
      >
        <defs>
          <pattern
            id={patternId}
            patternUnits="userSpaceOnUse"
            x="0"
            y="0"
            width={tile}
            height={tile}
          >
            <path
              className={styles[roof.plan.base]}
              d={baseCellPath(tile, tileGap)}
            />
          </pattern>
        </defs>
        <rect width={width} height={height} fill={`url(#${patternId})`} />
        {GLAZES.filter((g) => roof.paths[g]).map((g) => (
          <path key={g} className={styles[g]} d={roof.paths[g]} />
        ))}
        {roof.hole ? (
          <>
            <path className={styles.hole} d={holePath(roof.hole, tile)} />
            {missing === "placed" ? (
              <path
                className={clsx(styles[roof.hole.glaze], styles.placed)}
                d={tilePath(roof.hole, tile, tileGap)}
              />
            ) : (
              <path
                className={styles.empty}
                d={tilePath(roof.hole, tile, tileGap, DASH_INSET)}
              />
            )}
          </>
        ) : null}
      </svg>
    </div>
  );

  return transitionName ? (
    <ViewTransition name={transitionName} share="roof" default="none">
      {box}
    </ViewTransition>
  ) : (
    box
  );
}
