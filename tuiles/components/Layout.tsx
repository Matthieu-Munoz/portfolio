import clsx from "clsx";
import type { ElementType, ReactNode } from "react";
import styles from "./Layout.module.css";
import { Rive } from "./Rive";
import { Weighted } from "./Weighted";

/**
 * Ground colour of a full-width block. ground: the page. stone: Pierre.
 * method: green. figure: ochre. contact: wine. forge: brown-black.
 */
export type Tone =
  | "ground"
  | "stone"
  | "method"
  | "figure"
  | "contact"
  | "forge";

/** Centres content at 1280 px with fluid side padding. */
export function Container({
  as: Tag = "div",
  className,
  children,
}: {
  as?: ElementType;
  className?: string;
  children: ReactNode;
}) {
  return <Tag className={clsx(styles.container, className)}>{children}</Tag>;
}

/**
 * A full-width block in one colour. `edge` finishes it with a row of tile
 * tips (Rive) and says what they hang over.
 */
export function Band({
  as: Tag = "section",
  tone,
  edge,
  id,
  labelledBy,
  className,
  children,
}: {
  as?: ElementType;
  tone: Tone;
  edge?: Tone;
  id?: string;
  labelledBy?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <>
      <Tag
        id={id}
        aria-labelledby={labelledBy}
        className={clsx(styles.band, styles[tone], className)}
        data-fill={tone === "ground" ? undefined : ""}
      >
        {children}
      </Tag>
      {edge ? <Rive tone={tone} onto={edge} /> : null}
    </>
  );
}

export interface SectionProps {
  /** Anchor id, also used to label the section. */
  id: string;
  /** The h2. Plain words: "Projets", "Parcours". `**` marks its black part. */
  title: string;
  /** One or two sentences, beside the title (under it on a colour). */
  intro?: string;
  tone?: Tone;
  /** See Band. */
  edge?: Tone;
  className?: string;
  children?: ReactNode;
}

/** A page section: a big h2, its intro, content. Vertical rhythm comes from here. */
export function Section({
  id,
  title,
  intro,
  tone = "ground",
  edge,
  className,
  children,
}: SectionProps) {
  const titleId = `${id}-titre`;
  return (
    <Band
      id={id}
      labelledBy={titleId}
      tone={tone}
      edge={edge}
      className={clsx(styles.section, className)}
    >
      <Container>
        <header className={styles.head}>
          <h2 id={titleId} className={styles.title}>
            <Weighted>{title}</Weighted>
          </h2>
          {intro ? <p className={styles.intro}>{intro}</p> : null}
        </header>
        {children}
      </Container>
    </Band>
  );
}

/** A heading on the left, its text on the right; one above the other when narrow. */
export function Beside({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className={styles.beside}>
      <h2 className={styles.besideTitle}>
        <Weighted>{title}</Weighted>
      </h2>
      <div className={styles.besideText}>{children}</div>
    </div>
  );
}

/** First focusable element of every page. Target: <main id="contenu">. */
export function SkipLink({
  href = "#contenu",
  children,
}: {
  href?: string;
  children: ReactNode;
}) {
  return (
    <a href={href} className={styles.skip} data-print="hide">
      {children}
    </a>
  );
}
