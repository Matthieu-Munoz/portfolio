import styles from "./Facts.module.css";

/** Short facts side by side, each under its own thick line: « En bref ». */
export function Facts({
  items,
}: {
  items: readonly { term: string; detail: string }[];
}) {
  return (
    <dl className={styles.facts}>
      {items.map((item) => (
        <div key={item.term} className={styles.fact}>
          <dt className={styles.term}>{item.term}</dt>
          <dd className={styles.detail}>{item.detail}</dd>
        </div>
      ))}
    </dl>
  );
}
