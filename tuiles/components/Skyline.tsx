import Link from "next/link";
import type { CSSProperties } from "react";
import type { RoofGlazes, RoofShape } from "../roof/roof";
import { Roof } from "./Roof";
import styles from "./Skyline.module.css";

export interface SkylineHouse {
  /** Project name, also the roof seed. */
  name: string;
  years: string;
  href: string;
  shape: RoofShape;
  glazes?: RoofGlazes;
  /** Share of the width. */
  width: number;
  /** Height in px, 340 at most. */
  height: number;
  transitionName?: string;
}

/**
 * Every project as a roof on one line, like a row of houses. Each roof
 * lifts on hover and leads to its case study. Not shown under
 * 56rem, where the entries say it all.
 */
export function Skyline({
  houses,
  label,
}: {
  houses: readonly SkylineHouse[];
  label: string;
}) {
  return (
    <div className={styles.skyline}>
      <div className={styles.scroller}>
        <ul role="list" className={styles.row} aria-label={label}>
          {houses.map((h) => (
            <li
              key={h.name}
              className={styles.item}
              style={
                { "--w": h.width, "--h": `${h.height}px` } as CSSProperties
              }
            >
              <Link href={h.href} className={styles.house}>
                <span className={styles.plot}>
                  <span className={styles.roof}>
                    <Roof
                      seed={h.name}
                      shape={h.shape}
                      glazes={h.glazes}
                      variant="house"
                      lay="group"
                      transitionName={h.transitionName}
                    />
                  </span>
                </span>
                <span className={styles.name}>{h.name}</span>
                <span className={styles.years}>{h.years}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
