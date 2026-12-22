import clsx from "clsx";
import Image from "next/image";
import { planRoof } from "../roof/roof";
import styles from "./ProjectEntry.module.css";
import type { ShotProps } from "./Shot";
import { TagList } from "./Tag";
import { TextLink } from "./TextLink";
import { Tile } from "./Tile";

export interface ProjectEntryProps {
  /** Project name: its tile takes the main glaze of its roof. */
  name: string;
  /** Role and years: "Lead développeur, depuis 2025". */
  meta: string;
  /** One or two sentences: what it is, what I did. */
  summary: string;
  tags: readonly string[];
  /** The case study. A click anywhere on the card goes there. */
  href: string;
  /** A wide screenshot, 16:10. `caption` only when it needs a word of context. */
  shot?: ShotProps;
  /** The one outside link: the live site, or the public code. */
  visit?: { href: string; label: string };
  /** The whole row, the picture beside the words. One per list. */
  wide?: boolean;
  labels: { read: string; tools: string };
}

/** A project: its screenshot, name, role, two sentences, tools, two links. */
export function ProjectEntry({
  name,
  meta,
  summary,
  tags,
  href,
  shot,
  visit,
  wide = false,
  labels,
}: ProjectEntryProps) {
  return (
    <article className={clsx(styles.entry, wide && styles.wide)}>
      {shot ? (
        <figure className={styles.shot}>
          <Image
            src={shot.src}
            width={shot.width}
            height={shot.height}
            alt={shot.alt}
            sizes={
              wide
                ? "(width >= 85rem) 46rem, (width >= 56rem) 58vw, 100vw"
                : "(width >= 85rem) 39rem, (width >= 56rem) 50vw, 100vw"
            }
          />
          {shot.caption ? <figcaption>{shot.caption}</figcaption> : null}
        </figure>
      ) : null}
      <div className={styles.words}>
        <h3 className={styles.name}>
          <Tile glaze={planRoof(name).base} />
          {name}
        </h3>
        <p className={styles.meta}>{meta}</p>
        <p className={styles.summary}>{summary}</p>
        <TagList items={tags} label={labels.tools} />
        <p className={styles.links}>
          <TextLink href={href} tone="ink" className={styles.read}>
            {labels.read}
            <span className="visually-hidden">, {name}</span>
          </TextLink>
          {visit ? (
            <TextLink href={visit.href} className={styles.visit}>
              {visit.label}
              <span className="visually-hidden">, {name}</span>
            </TextLink>
          ) : null}
        </p>
      </div>
    </article>
  );
}
