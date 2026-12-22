import clsx from "clsx";
import { type CSSProperties, Fragment } from "react";
import type { Glaze } from "../roof/roof";
import styles from "./CareerDrawing.module.css";
import { Cote } from "./Cote";

export interface CareerBar {
  label: string;
  /** Years with decimals: April 2025 is 2025.25. */
  from: number;
  /** null: still going on. The bar ends in a point. */
  to: number | null;
  glaze: Glaze;
  /** Learning alone after `to`, until this date: a hatched stretch. */
  selfTaughtUntil?: number;
  /** Writes the label above the bar, when the bar is too short for it. */
  above?: boolean;
  /** Dimension line under the bar: « 4 ans ». */
  measure?: string;
}

export interface CareerDrawingProps {
  /** First and last year on the axis. */
  from: number;
  to: number;
  /** Years written under the axis. */
  years: readonly number[];
  /** One group of rows each. `stacked` gives every bar its own row. */
  lanes: readonly {
    label: string;
    bars: readonly CareerBar[];
    stacked?: boolean;
  }[];
  /** The dashed line across the drawing. */
  marker: { at: number; label: string };
  scale: { label: string; name: string };
  /** Says what the drawing shows; the list under it has the details. */
  label: string;
}

/** The career drawn to scale, like a part in a design office: one year, one length. */
export function CareerDrawing({
  from,
  to,
  years,
  lanes,
  marker,
  scale,
  label,
}: CareerDrawingProps) {
  const at = (year: number) =>
    `${(((year - from) / (to - from)) * 100).toFixed(3)}%`;
  const span = (a: number, b: number | null) =>
    ({ "--at": at(a), "--long": at(from + (b ?? to) - a) }) as CSSProperties;

  const row = (bars: readonly CareerBar[], key?: string) => (
    <div key={key} className={styles.row}>
      {bars.map((b) => (
        <Fragment key={b.label}>
          {b.above ? (
            <span className={styles.above} style={span(b.from, b.to)}>
              {b.label}
            </span>
          ) : null}
          <div
            className={clsx(
              styles.bar,
              styles[b.glaze],
              b.to === null && styles.ongoing,
            )}
            style={span(b.from, b.to)}
          >
            {b.above ? null : <span>{b.label}</span>}
          </div>
          {b.to !== null && b.selfTaughtUntil ? (
            <div
              className={clsx(styles.bar, styles.selfTaught)}
              style={span(b.to, b.selfTaughtUntil)}
            />
          ) : null}
        </Fragment>
      ))}
    </div>
  );
  const notes = (bars: readonly CareerBar[]) => {
    const under = bars.filter((b) => b.measure);
    return under.length ? (
      <div className={styles.notes}>
        {under.map((b) => (
          <div key={b.label} className={styles.note} style={span(b.from, b.to)}>
            <Cote>{b.measure}</Cote>
          </div>
        ))}
      </div>
    ) : null;
  };

  return (
    // biome-ignore lint/a11y/noNoninteractiveTabindex: it scrolls sideways on narrow screens, so the keyboard needs to reach it
    <section className={styles.scroller} aria-label={label} tabIndex={0}>
      <div className={styles.sheet} aria-hidden="true">
        <div className={styles.drawing}>
          <div
            className={styles.marker}
            style={{ "--at": at(marker.at) } as CSSProperties}
          >
            {marker.label}
          </div>
          {lanes.map((lane) => (
            <div
              key={lane.label}
              className={clsx(styles.lane, lane.stacked && styles.stacked)}
            >
              <p className={styles.laneName}>{lane.label}</p>
              {lane.stacked
                ? lane.bars.map((b) => row([b], b.label))
                : row(lane.bars)}
              {notes(lane.bars)}
            </div>
          ))}
        </div>
        <div className={styles.axis}>
          {years.map((y) => (
            <span
              key={y}
              className={styles.year}
              data-end={y === from ? "start" : y === to ? "end" : undefined}
              style={{ "--at": at(y) } as CSSProperties}
            >
              {y}
            </span>
          ))}
        </div>
        <div className={styles.scale} style={span(from, from + 1)}>
          <Cote>{scale.label}</Cote>
        </div>
      </div>
      <p className="visually-hidden">{scale.name}</p>
    </section>
  );
}
