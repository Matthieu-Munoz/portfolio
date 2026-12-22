import clsx from "clsx";
import type { ReactNode } from "react";
import styles from "./Fiche.module.css";

export interface FicheItem {
  term: string;
  detail: ReactNode;
}

/** Fiche: the facts of a project (role, period, team, link) as a description list. */
export function Fiche({
  items,
  className,
}: {
  items: readonly FicheItem[];
  className?: string;
}) {
  return (
    <dl className={clsx(styles.fiche, className)}>
      {items.map((item) => (
        <div key={item.term} className={styles.row}>
          <dt className={styles.term}>{item.term}</dt>
          <dd className={styles.detail}>{item.detail}</dd>
        </div>
      ))}
    </dl>
  );
}
