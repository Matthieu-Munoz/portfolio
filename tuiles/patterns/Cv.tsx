import type { ReactNode } from "react";
import {
  type CvEntry,
  type CvSchool,
  cv,
  type Locale,
  pick,
  routes,
  site,
} from "../../content";
import { ButtonLink } from "../components/Button";
import { Container } from "../components/Layout";
import { Title } from "../components/Title";
import styles from "./Cv.module.css";

const bare = (url: string) =>
  url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

/**
 * The CV: one page on screen and on A4. Experience and commitments on the
 * left, skills, education and languages on the right. Every fact comes
 * from content/cv.ts.
 */
export function Cv({ locale }: { locale: Locale }) {
  const t = (v: { fr: string; en: string }) => pick(v, locale);
  const contacts = [
    site.email ? { href: `mailto:${site.email}`, label: site.email } : null,
    { href: site.url, label: bare(site.url) },
    { href: site.links.github, label: bare(site.links.github) },
    { href: site.links.linkedin, label: bare(site.links.linkedin) },
  ].filter((c) => c !== null);

  return (
    <div className={styles.cv}>
      <Container>
        <Title
          size="compact"
          roof={{
            seed: site.seed,
            shape: "steep",
            transitionName: "roof-site",
          }}
        >
          {site.name}
        </Title>
        <div className={styles.head}>
          <p className={styles.headline}>{t(cv.headline)}</p>
          <ButtonLink
            href={routes(locale).cvPdf}
            variant="secondary"
            download
            data-print="hide"
          >
            {t(cv.download)}
          </ButtonLink>
        </div>
        <p className={styles.summary}>{t(cv.summary)}</p>
        <ul
          role="list"
          className={styles.contacts}
          aria-label={t(cv.contactLabel)}
        >
          {contacts.map((c) => (
            <li key={c.href}>
              <a href={c.href} data-bare="">
                {c.label}
              </a>
            </li>
          ))}
        </ul>

        <div className={styles.grid}>
          <div className={styles.main}>
            <Part id="experience" title={t(cv.headings.experience)}>
              <Entries items={cv.experience} locale={locale} />
            </Part>
            <Part id="engagements" title={t(cv.headings.commitments)}>
              <Entries items={cv.commitments} locale={locale} />
            </Part>
          </div>
          <div className={styles.side}>
            <Part id="competences" title={t(cv.headings.skills)}>
              <dl className={styles.skills}>
                {cv.skills.map((g) => (
                  <div key={g.label.fr}>
                    <dt>{t(g.label)}</dt>
                    <dd>
                      {(locale === "en" && g.itemsEn
                        ? g.itemsEn
                        : g.items
                      ).join(", ")}
                    </dd>
                  </div>
                ))}
              </dl>
            </Part>
            <Part id="formation" title={t(cv.headings.education)}>
              <ol role="list" className={styles.schools}>
                {cv.education.map((s: CvSchool) => (
                  <li key={s.school}>
                    <p className={styles.period}>{t(s.period)}</p>
                    <h3 className={styles.schoolTitle}>{t(s.title)}</h3>
                    <p className={styles.org}>
                      {s.place ? `${s.school}, ${s.place}` : s.school}
                    </p>
                  </li>
                ))}
              </ol>
            </Part>
            <Part id="langues" title={t(cv.headings.languages)}>
              <dl className={styles.languages}>
                {cv.languages.map((l) => (
                  <div key={l.name.fr}>
                    <dt>{t(l.name)}</dt>
                    <dd>{t(l.level)}</dd>
                  </div>
                ))}
              </dl>
            </Part>
          </div>
        </div>
      </Container>
    </div>
  );
}

function Part({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  const titleId = `cv-${id}`;
  return (
    <section aria-labelledby={titleId} className={styles.part}>
      <h2 id={titleId} className={styles.partTitle}>
        {title}
      </h2>
      {children}
    </section>
  );
}

function Entries({
  items,
  locale,
}: {
  items: readonly CvEntry[];
  locale: Locale;
}) {
  return (
    <ol role="list" className={styles.entries}>
      {items.map((e) => (
        <li key={e.org} className={styles.entry}>
          <p className={styles.period}>{pick(e.period, locale)}</p>
          <div>
            <h3 className={styles.entryTitle}>{pick(e.title, locale)}</h3>
            <p className={styles.org}>
              {e.place ? `${e.org}, ${e.place}` : e.org}
            </p>
            <ul className={styles.points}>
              {pick(e.points, locale).map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  );
}
