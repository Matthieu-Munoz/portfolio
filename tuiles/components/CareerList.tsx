import type { Glaze } from "../roof/roof";
import styles from "./CareerList.module.css";
import { Tile } from "./Tile";

export interface CareerEntry {
  /** "Avril 2025 – aujourd’hui". Free text: dates are often approximate. */
  period: string;
  /** The role or the diploma. */
  title: string;
  /** Employer, school or association. */
  org: string;
  place?: string;
  text?: string;
  /** vert = web work, noir = workshop, ocre = training, lie = associations. */
  glaze: Glaze;
}

/** The career in words, most recent first. A real sequence, so an ordered list. */
export function CareerList({ items }: { items: readonly CareerEntry[] }) {
  return (
    <ol role="list" className={styles.list}>
      {items.map((item) => (
        <li key={`${item.period}-${item.title}`} className={styles.entry}>
          <Tile glaze={item.glaze} className={styles.tile} />
          <p className={styles.period}>{item.period}</p>
          <h3 className={styles.title}>{item.title}</h3>
          <p className={styles.org}>
            {item.place ? `${item.org}, ${item.place}` : item.org}
          </p>
          {item.text ? <p className={styles.text}>{item.text}</p> : null}
        </li>
      ))}
    </ol>
  );
}
