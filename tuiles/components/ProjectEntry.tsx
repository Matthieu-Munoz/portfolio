import { planRoof } from "../roof/roof";
import styles from "./ProjectEntry.module.css";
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
  href: string;
  labels: { read: string; tools: string };
}

/** A project in words: name, role, two sentences, tools, one link. */
export function ProjectEntry({
  name,
  meta,
  summary,
  tags,
  href,
  labels,
}: ProjectEntryProps) {
  return (
    <article className={styles.entry}>
      <h3 className={styles.name}>
        <Tile glaze={planRoof(name).base} />
        {name}
      </h3>
      <p className={styles.meta}>{meta}</p>
      <p className={styles.summary}>{summary}</p>
      <TagList items={tags} label={labels.tools} />
      <p className={styles.link}>
        <TextLink href={href} tone="ink">
          {labels.read}
          <span className="visually-hidden">, {name}</span>
        </TextLink>
      </p>
    </article>
  );
}
