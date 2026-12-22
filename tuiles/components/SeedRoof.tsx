"use client";

import { useId, useState } from "react";
import { Roof } from "./Roof";
import styles from "./SeedRoof.module.css";

/**
 * « Votre toit »: type a name, get its roof. The only roof drawn in the
 * browser; it is served with the roof of `initial`, so it stands there
 * without JavaScript too.
 */
export function SeedRoof({
  title,
  label,
  initial,
}: {
  title: string;
  label: string;
  initial: string;
}) {
  const id = useId();
  const [seed, setSeed] = useState(initial);
  return (
    <div className={styles.seed}>
      <h2 className={styles.title}>{title}</h2>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      <input
        id={id}
        type="text"
        value={seed}
        onChange={(e) => setSeed(e.target.value)}
        maxLength={40}
        autoComplete="off"
        spellCheck={false}
        className={styles.input}
      />
      <Roof seed={seed.trim() || initial} variant="seed" shape="wide" />
    </div>
  );
}
