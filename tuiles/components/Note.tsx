import clsx from "clsx";
import type { ReactNode } from "react";
import styles from "./Note.module.css";

export interface NoteProps {
  title: ReactNode;
  children: ReactNode;
  /** private: "Ce qui reste privé" (wine rule). aside: any other side note (green rule). */
  tone?: "private" | "aside";
  headingLevel?: 2 | 3;
  className?: string;
}

/** An aside on a stone ground, with a glazed rule on the start edge. */
export function Note({
  title,
  children,
  tone = "aside",
  headingLevel = 3,
  className,
}: NoteProps) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <aside className={clsx(styles.note, styles[tone], className)}>
      <H className={styles.title}>{title}</H>
      <div className={styles.body}>{children}</div>
    </aside>
  );
}

/**
 * Marks a fact still to be written. Visible on purpose, so it cannot ship
 * unnoticed: `pnpm content:check` lists every one.
 */
export function Pending({
  children = "à compléter",
}: {
  children?: ReactNode;
}) {
  return (
    <mark className={styles.pending} data-pending="">
      {children}
    </mark>
  );
}
