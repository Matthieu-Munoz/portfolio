import clsx from "clsx";
import styles from "./Cote.module.css";

/**
 * Cote: a dimension line from a technical drawing, with a slash at each end
 * and its measure in the middle. Horizontal with a label, or vertical along
 * a big figure.
 */
export function Cote({
  children,
  vertical = false,
  className,
}: {
  children?: string;
  vertical?: boolean;
  className?: string;
}) {
  return (
    <div
      className={clsx(styles.cote, vertical && styles.vertical, className)}
      aria-hidden={children ? undefined : true}
    >
      <span className={styles.end} />
      {children ? <span className={styles.label}>{children}</span> : null}
      <span className={styles.end} />
    </div>
  );
}
