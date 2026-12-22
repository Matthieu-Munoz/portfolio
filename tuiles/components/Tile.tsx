import clsx from "clsx";
import { GLAZES, type Glaze } from "../roof/roof";
import styles from "./Tile.module.css";

/** One glazed tile, in front of a name or an entry. Decorative. */
export function Tile({
  glaze,
  size = "name",
  className,
}: {
  glaze: Glaze;
  /** name: 14 px. list: 12 px. */
  size?: "name" | "list";
  className?: string;
}) {
  return (
    <span
      className={clsx(styles.tile, styles[size], styles[glaze], className)}
      aria-hidden="true"
    />
  );
}

/** A list whose bullets are tiles, the four glazes in turn. */
export function TileList({ items }: { items: readonly string[] }) {
  return (
    <ul role="list" className={styles.items}>
      {items.map((item, i) => (
        <li key={item} className={styles.item}>
          <Tile glaze={GLAZES[i % GLAZES.length]} size="list" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
