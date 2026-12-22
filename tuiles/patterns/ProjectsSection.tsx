import {
  coverOf,
  type Locale,
  pick,
  type Routes,
  site,
  sortedProjects,
} from "../../content";
import { Section } from "../components/Layout";
import { ProjectEntry } from "../components/ProjectEntry";
import { Skyline } from "../components/Skyline";
import styles from "./patterns.module.css";

/** Projets: every project as a roof on one line, then the same ones as cards, the first one wide. */
export function ProjectsSection({
  locale,
  routes: r,
}: {
  locale: Locale;
  routes: Routes;
}) {
  const all = sortedProjects();
  return (
    <Section
      id={r.ids.projects}
      title={pick(site.projects.title, locale)}
      intro={pick(site.projects.intro, locale)}
      className={styles.projects}
    >
      <Skyline
        label={pick(site.projects.skyline, locale)}
        houses={all.map((p) => ({
          name: p.name,
          years: pick(p.years, locale),
          href: r.project(p.slug),
          transitionName: `roof-${p.slug}`,
          ...p.roof,
        }))}
      />
      <div className={styles.entries}>
        {all.map((p, i) => {
          const cover = coverOf(p.slug);
          return (
            <ProjectEntry
              key={p.slug}
              wide={i === 0}
              shot={
                cover && {
                  src: cover.src,
                  width: cover.width,
                  height: cover.height,
                  alt: pick(cover.alt, locale),
                  caption: p.coverNote && pick(p.coverNote, locale),
                }
              }
              visit={{ href: p.visit.href, label: pick(p.visit.label, locale) }}
              name={p.name}
              glaze={p.roof.glazes[0]}
              meta={`${pick(p.role, locale)}, ${pick(p.years, locale)}`}
              summary={pick(p.summary, locale)}
              tags={p.stack}
              href={r.project(p.slug)}
              labels={{
                read: pick(site.projects.read, locale),
                tools: pick(site.ui.tools, locale),
              }}
            />
          );
        })}
      </div>
    </Section>
  );
}
