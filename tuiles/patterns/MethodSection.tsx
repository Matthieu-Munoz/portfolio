import type { ReactNode } from "react";
import { type Locale, pick, type Routes, site } from "../../content";
import { Section } from "../components/Layout";
import styles from "./patterns.module.css";

/** One per habit, in order: a tile, its empty place, four tiles together. */
const SYMBOLS: readonly ReactNode[] = [
  <span key="tile" className={styles.symbolTile} />,
  <span key="empty" className={styles.symbolEmpty} />,
  <span key="four" className={styles.symbolFour}>
    <i />
    <i />
    <i />
    <i />
  </span>,
];

/** Comment je travaille: three habits on the green band, each under its symbol. */
export function MethodSection({
  locale,
  routes: r,
}: {
  locale: Locale;
  routes: Routes;
}) {
  return (
    <Section
      id={r.ids.method}
      tone="method"
      edge="ground"
      title={pick(site.method.title, locale)}
      intro={pick(site.method.intro, locale)}
    >
      <div className={styles.method}>
        {site.method.items.map((item, i) => (
          <div key={item.title.fr} className={styles.habit}>
            <div className={styles.symbol} aria-hidden="true">
              {SYMBOLS[i]}
            </div>
            <h3>{pick(item.title, locale)}</h3>
            <p>{pick(item.body, locale)}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
