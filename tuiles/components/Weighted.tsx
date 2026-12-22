import type { ReactNode } from "react";
import styles from "./Weighted.module.css";

/**
 * One text, two weights: « Comment **je travaille** ». What sits between
 * `**` is black (900), the rest regular (400). Text without marks comes back
 * as it is, in the weight of the element around it. Weight only, never a
 * colour. The marks live in content/, so each language chooses its words.
 */
export function Weighted({ children }: { children: string }): ReactNode {
  const parts = children.split("**");
  if (parts.length < 3) return children;
  return parts.map((part, i) =>
    part ? (
      // Odd parts sit between two marks.
      // biome-ignore lint/suspicious/noArrayIndexKey: parts of one fixed string
      <span key={i} className={i % 2 ? styles.black : styles.regular}>
        {part}
      </span>
    ) : null,
  );
}
