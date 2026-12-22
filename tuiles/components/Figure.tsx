import { Cote } from "./Cote";
import styles from "./Figure.module.css";
import { Band, Container, type Tone } from "./Layout";
import { Weighted } from "./Weighted";

export interface FigureProps {
  /** The number, as it should read: "−97 %", "798 h", "0". Use the real minus sign. */
  value: string;
  /** What the number measures, in one or two sentences. `**` marks the black part. */
  caption: string;
  /** Where it can be checked: « Source : le dépôt Pocket ». */
  source: string;
  /** What follows the band. */
  edge?: Tone;
}

/** Chiffre: one key figure per case study, measured like a part on a drawing. */
export function Figure({ value, caption, source, edge }: FigureProps) {
  return (
    <Band as="figure" tone="figure" edge={edge}>
      <Container className={styles.inner}>
        <div className={styles.measured}>
          <Cote vertical />
          <p
            className={styles.value}
            data-long={value.length > 2 ? "" : undefined}
          >
            {value}
          </p>
        </div>
        <figcaption className={styles.caption}>
          <p className={styles.text}>
            <Weighted>{caption}</Weighted>
          </p>
          <Cote className={styles.source}>{source}</Cote>
        </figcaption>
      </Container>
    </Band>
  );
}
