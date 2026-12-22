"use client";

import { useState } from "react";
import { ButtonLink } from "./Button";
import styles from "./LostRoof.module.css";
import { missingGlaze, Roof } from "./Roof";
import { Tile } from "./Tile";
import { Title } from "./Title";

/**
 * The 404 roof and its loose tile. The tile goes back in the roof and on the
 * title's i at once. One button does both ways, so focus never gets lost,
 * and the status line says what happened.
 */
export function LostRoof({
  seed,
  title,
  body,
  home,
  labels,
}: {
  seed: string;
  title: string;
  body: string;
  home: { href: string; label: string };
  labels: { place: string; placed: string; remove: string };
}) {
  const [placed, setPlaced] = useState(false);
  const glaze = missingGlaze(seed, "lost");
  return (
    <div className={styles.lost}>
      <div className={styles.words}>
        <Title size="lost" tile={placed ? glaze : "empty"}>
          {title}
        </Title>
        <p className={styles.body}>{body}</p>
        <p>
          <ButtonLink href={home.href}>{home.label}</ButtonLink>
        </p>
        <div className={styles.repair}>
          <p role="status">{placed ? labels.placed : null}</p>
          <button
            type="button"
            className={styles.place}
            onClick={() => setPlaced(!placed)}
          >
            {placed ? null : <Tile glaze={glaze} className={styles.loose} />}
            <span className={styles.placeText}>
              {placed ? labels.remove : labels.place}
            </span>
          </button>
        </div>
      </div>
      <div className={styles.roof}>
        <Roof
          seed={seed}
          variant="lost"
          shape="gable"
          missing={placed ? "placed" : "open"}
          lay
        />
      </div>
    </div>
  );
}
