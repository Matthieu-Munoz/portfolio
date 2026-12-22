import Link from "next/link";
import {
  type Block,
  type CaseStudy,
  type L,
  type Locale,
  type Project,
  pick,
  type Routes,
  site,
} from "../../content";
import { buttonClass } from "../components/Button";
import { Fiche } from "../components/Fiche";
import { Figure } from "../components/Figure";
import { Band, Beside, Container, type Tone } from "../components/Layout";
import { Note, Pending } from "../components/Note";
import { Roof } from "../components/Roof";
import { PhoneShot, WideShot } from "../components/Shot";
import { TagList } from "../components/Tag";
import { TextLink } from "../components/TextLink";
import { TileList } from "../components/Tile";
import { Title } from "../components/Title";
import { Weighted } from "../components/Weighted";
import { type CaseSection, caseSections } from "./case-sections";
import styles from "./patterns.module.css";

interface Props {
  locale: Locale;
  project: Project;
  study: CaseStudy;
  routes: Routes;
}

/** Back link, the name on its line beside the project's own roof, lead and facts. */
export function CaseStudyHeader({ locale, project, study, routes: r }: Props) {
  const t = (v: L) => pick(v, locale);
  return (
    <Container as="header" className={styles.caseHeader}>
      <p className={styles.back}>
        <TextLink href={r.section("projects")} tone="ink">
          {t(site.caseStudy.back)}
        </TextLink>
      </p>
      <Title
        size="case"
        roof={{
          seed: project.name,
          shape: project.roof.shape,
          transitionName: `roof-${project.slug}`,
        }}
      >
        {project.name}
      </Title>
      <div className={styles.caseIntro}>
        <p className={styles.lead}>
          <Weighted>{t(study.lead)}</Weighted>
        </p>
        <section aria-label={t(site.caseStudy.facts)}>
          <Fiche
            items={study.facts.map((f) => {
              const term = t(f.term);
              if (!f.detail) return { term, detail: <Pending /> };
              const detail = t(f.detail);
              // The written address, before typography touches its hyphens.
              const address = f.detail[locale];
              const href = [project.url, project.repo].find((u) =>
                u?.includes(address),
              );
              return {
                term,
                detail: href ? (
                  <a href={href} data-bare="">
                    {address}
                  </a>
                ) : (
                  <Weighted>{detail}</Weighted>
                ),
              };
            })}
          />
        </section>
      </div>
    </Container>
  );
}

/** What goes beside, or under, the heading of a block of words. */
function Words({ block, locale }: { block: Block; locale: Locale }) {
  const t = (v: L) => pick(v, locale);
  switch (block.type) {
    case "text":
      return pick(block.body, locale).map((p) => <p key={p}>{p}</p>);
    case "decisions":
      return block.items.map((d) => (
        <div key={d.question.fr} className={styles.decision}>
          <h3>{t(d.question)}</h3>
          <p>{d.answer ? t(d.answer) : <Pending />}</p>
        </div>
      ));
    case "tools":
      return <TagList items={block.items} />;
    case "pending":
      return (
        <p>
          <Pending>{t(block.note)}</Pending>
        </p>
      );
    default:
      return null;
  }
}

function SectionView({
  section,
  next,
  locale,
}: {
  section: CaseSection;
  /** Ground of what follows: a coloured band ends in tile tips over it. */
  next: Tone;
  locale: Locale;
}) {
  const t = (v: L) => pick(v, locale);
  const edge = next === section.tone ? undefined : next;
  switch (section.kind) {
    case "wide": {
      const { src, width, height, alt, caption } = section.image;
      return (
        <WideShot
          src={src}
          width={width}
          height={height}
          alt={t(alt)}
          caption={caption ? t(caption) : undefined}
          edge={edge}
        />
      );
    }
    case "figure": {
      const { value, caption, sourceLabel } = section.figure;
      return (
        <Figure
          value={pick(
            {
              fr: value,
              en: value.replace(/\s%/, "%").replace(/(\d),(\d)/, "$1.$2"),
            },
            locale,
          )}
          caption={t(caption)}
          source={t(sourceLabel)}
          edge={edge}
        />
      );
    }
    case "list": {
      const { list, phones } = section;
      const words = list ? (
        <>
          {list.intro ? <p>{t(list.intro)}</p> : null}
          <TileList items={pick(list.items, locale)} />
        </>
      ) : null;
      if (!phones.length && list)
        return (
          <Band tone="stone" className={styles.caseBand}>
            <Container>
              <Beside title={t(list.title)}>{words}</Beside>
            </Container>
          </Band>
        );
      return (
        <Band tone="stone" className={styles.caseBand}>
          <Container className={styles.phones}>
            <div className={styles.phoneRow}>
              {phones.map((p) => (
                <PhoneShot
                  key={p.src}
                  src={p.src}
                  width={p.width}
                  height={p.height}
                  alt={t(p.alt)}
                  caption={p.caption ? t(p.caption) : undefined}
                />
              ))}
            </div>
            {list ? (
              <div className={styles.phoneWords}>
                <h2>
                  <Weighted>{t(list.title)}</Weighted>
                </h2>
                {words}
              </div>
            ) : null}
          </Container>
        </Band>
      );
    }
    case "words": {
      const { block, tools } = section;
      if (block.type === "private")
        return (
          <Container className={styles.caseBand}>
            <Note title={t(block.title)} tone="private" headingLevel={2}>
              {pick(block.body, locale).map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Note>
          </Container>
        );
      return (
        <Container as="section" className={styles.caseBand}>
          <Beside title={t(block.title)}>
            <Words block={block} locale={locale} />
            {tools ? (
              <TagList items={tools.items} label={t(tools.title)} />
            ) : null}
          </Beside>
        </Container>
      );
    }
  }
}

/** The case study body: full-width bands, in reading order. */
export function CaseStudyBody({
  locale,
  study,
}: {
  locale: Locale;
  study: CaseStudy;
}) {
  const sections = caseSections(study.blocks);
  return sections.map((s, i) => (
    <SectionView
      // biome-ignore lint/suspicious/noArrayIndexKey: blocks are static and never reordered
      key={i}
      section={s}
      next={sections[i + 1]?.tone ?? "ground"}
      locale={locale}
    />
  ));
}

/**
 * « Projet suivant »: the whole band is one link, with a button drawn in it
 * and a roof that reaches the edge of the page on hover.
 */
export function NextProject({
  locale,
  project,
  routes: r,
}: {
  locale: Locale;
  project: Project;
  routes: Routes;
}) {
  return (
    <Link href={r.project(project.slug)} className={styles.next}>
      <Container as="span" className={styles.nextInner}>
        <span className={styles.nextWords}>
          <span className={styles.nextLabel}>
            {pick(site.caseStudy.next, locale)}
          </span>
          <span className={styles.nextName}>{project.name}</span>
          <span className={styles.nextMeta}>
            {`${pick(project.role, locale)}, ${pick(project.years, locale)}`}
          </span>
        </span>
        <span className={buttonClass("primary", styles.nextButton, "large")}>
          {pick(site.projects.read, locale)}
          <svg
            width="30"
            height="22"
            viewBox="0 0 30 22"
            aria-hidden="true"
            focusable="false"
          >
            <path
              d="M0 11H26M17 2L26 11L17 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
            />
          </svg>
        </span>
      </Container>
      <Roof
        seed={project.name}
        variant="next"
        shape="arrow"
        transitionName={`roof-${project.slug}`}
      />
    </Link>
  );
}
