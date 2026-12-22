import { useId } from "react";
import { MARK_TILES } from "../roof/roof";
import styles from "./Mark.module.css";

export interface MarkProps {
  /** Rendered size in px. 28 in the header, 20 in the footer. */
  size?: number;
  /** Accessible name. Leave empty when the mark sits next to the name in text. */
  title?: string;
  className?: string;
}

/** Four tiles, one per glaze. The site's logo and favicon. */
export function Mark({ size = 32, title, className }: MarkProps) {
  const id = useId();
  const tiles = MARK_TILES.map((t) => (
    <path key={t.glaze} d={t.d} className={styles[t.glaze]} />
  ));
  const cls = [styles.mark, className].filter(Boolean).join(" ");
  if (title) {
    return (
      <svg
        viewBox="0 0 32 32"
        width={size}
        height={size}
        className={cls}
        role="img"
        aria-labelledby={id}
        focusable="false"
      >
        <title id={id}>{title}</title>
        {tiles}
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 32 32"
      width={size}
      height={size}
      className={cls}
      aria-hidden="true"
      focusable="false"
    >
      {tiles}
    </svg>
  );
}
