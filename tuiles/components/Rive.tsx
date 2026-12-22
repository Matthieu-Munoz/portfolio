import clsx from "clsx";
import { useId } from "react";
import type { Tone } from "./Layout";
import styles from "./Rive.module.css";

/**
 * Rive: the lower edge of a coloured band, a row of tile tips like the last
 * course of a roof. `tone` is the band above, `onto` what follows it.
 */
export function Rive({ tone, onto = "ground" }: { tone: Tone; onto?: Tone }) {
  const id = useId();
  return (
    <div
      className={clsx(styles.rive, styles[tone], styles[`onto-${onto}`])}
      data-roof=""
      aria-hidden="true"
    >
      <svg width="100%" height="100%" focusable="false" aria-hidden="true">
        <defs>
          <pattern id={id} width="56" height="28" patternUnits="userSpaceOnUse">
            <path d="M0 0H56L28 28Z" fill="currentColor" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id})`} />
      </svg>
    </div>
  );
}
