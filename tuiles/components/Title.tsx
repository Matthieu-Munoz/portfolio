import clsx from "clsx";
import type { CSSProperties } from "react";
import type { Glaze, RoofGlazes, RoofShape } from "../roof/roof";
import { Roof } from "./Roof";
import styles from "./Title.module.css";
import { HANGS, splitTitle, titleWidth } from "./title-lines";

/** name: home. case: case studies. compact: CV, legal. lost: 404. */
export type TitleSize = "name" | "case" | "compact" | "lost";

export interface TitleProps {
  /** The words. A name, or four words at most. */
  children: string;
  as?: "h1" | "h2";
  size?: TitleSize;
  /** The roof standing on the same line. A project's own seed, shape and glazes. */
  roof?: {
    seed: string;
    shape: RoofShape;
    glazes?: RoofGlazes;
    transitionName?: string;
  };
  /** Glaze of the title's tile. `"empty"`: its dashed place (404). */
  tile?: Glaze | "empty";
  className?: string;
}

/** Room a closing tile takes after the last letter, in em. */
const CLOSING_TILE = 0.36;
/** Up to this width, a case study title keeps one line. */
const ONE_LINE = 4.2;

/**
 * The page title: big black letters standing on a thick line, one glazed
 * tile, and beside them a small roof standing on the same line.
 *
 * The tile is the dot of the first i. Without an i it closes the title. The
 * page keeps the real words, once: CSS draws a dotless i over the real one.
 * Print and forced colours show plain letters. The label spares screen
 * readers the pieces the word is cut into.
 */
export function Title({
  children: title,
  as: Tag = "h1",
  size = "case",
  roof,
  tile = "ocre",
  className,
}: TitleProps) {
  const halves = splitTitle(title);
  const lines =
    size === "case" && titleWidth(title) <= ONE_LINE ? [title] : halves;
  const dotted = title.includes("i");
  const extra = dotted ? 0 : CLOSING_TILE;
  const widest = Math.max(
    ...lines.map(
      (l, i) => titleWidth(l) + (i === lines.length - 1 ? extra : 0),
    ),
  );

  const mark = (
    <span
      className={clsx(
        styles.tile,
        dotted ? styles.dot : styles.closing,
        styles[tile],
      )}
    />
  );
  const dottedLine = lines.findIndex((l) => l.includes("i"));

  return (
    <div
      className={clsx(styles.line, styles[size], className)}
      style={
        {
          "--title-em": widest.toFixed(2),
          "--title-em-whole": (titleWidth(title) + extra).toFixed(2),
        } as CSSProperties
      }
    >
      <Tag className={styles.title} aria-label={title}>
        {lines.map((l, i) => {
          const at = i === dottedLine ? l.indexOf("i") : -1;
          // In the same string as the letters: Chrome leaves a space that
          // stands alone out of a PDF, and the two names would run together.
          const end = i < lines.length - 1 ? " " : "";
          return (
            <span
              key={l}
              className={clsx(styles.row, HANGS.test(l) && styles.hanging)}
            >
              {at < 0 ? (
                `${l}${end}`
              ) : (
                <>
                  {l.slice(0, at)}
                  <span className={styles.i}>
                    <span className={styles.letter}>i</span>
                    {mark}
                  </span>
                  {`${l.slice(at + 1)}${end}`}
                </>
              )}
              {!dotted && i === lines.length - 1 ? mark : null}
            </span>
          );
        })}
      </Tag>
      {roof ? (
        <div className={styles.roof}>
          <Roof
            seed={roof.seed}
            shape={roof.shape}
            glazes={roof.glazes}
            variant={size === "lost" ? "compact" : size}
            transitionName={roof.transitionName}
            lay
          />
        </div>
      ) : null}
    </div>
  );
}
