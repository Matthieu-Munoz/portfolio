import clsx from "clsx";
import { Container } from "./Layout";
import { SeedRoof } from "./SeedRoof";
import styles from "./SiteFooter.module.css";
import { TextLink } from "./TextLink";

export interface SiteFooterProps {
  /** Written across the whole width at the bottom. */
  name: string;
  /** « Fait à Dijon, en 2026. » */
  note: string;
  links: readonly { href: string; label: string }[];
  /** The roof playground, on the home page only: once is a surprise. */
  seed?: { title: string; label: string; initial: string };
  labels: { nav: string };
  className?: string;
}

/** The forge at the bottom of every page: a few links, the name, and at home a roof to try. Always Nuit. */
export function SiteFooter({
  name,
  note,
  links,
  seed,
  labels,
  className,
}: SiteFooterProps) {
  return (
    <footer className={clsx(styles.footer, className)} data-print="hide">
      <div data-scheme="dark" className={styles.night}>
        <Container className={clsx(styles.inner, seed && styles.withRoof)}>
          {seed ? <SeedRoof {...seed} /> : null}
          <nav aria-label={labels.nav} className={styles.nav}>
            <ul role="list" className={styles.links}>
              {links.map((l) => (
                <li key={l.href}>
                  <TextLink href={l.href}>{l.label}</TextLink>
                </li>
              ))}
            </ul>
            <p className={styles.note}>{note}</p>
          </nav>
        </Container>
        <Container className={styles.wordmark}>
          <span aria-hidden="true">{name}</span>
        </Container>
      </div>
    </footer>
  );
}
