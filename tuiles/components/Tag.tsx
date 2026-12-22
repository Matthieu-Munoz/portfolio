import clsx from "clsx";
import styles from "./Tag.module.css";

/** A tool or a technology. Not clickable. */
export function Tag({
  children,
  className,
}: {
  children: string;
  className?: string;
}) {
  return <span className={clsx(styles.tag, className)}>{children}</span>;
}

/** A list of tags. Keep it under ten. */
export function TagList({
  items,
  label,
  className,
}: {
  items: readonly string[];
  label?: string;
  className?: string;
}) {
  return (
    <ul role="list" className={clsx(styles.list, className)} aria-label={label}>
      {items.map((item) => (
        <li key={item} className={styles.tag}>
          {item}
        </li>
      ))}
    </ul>
  );
}
