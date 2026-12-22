import clsx from "clsx";
import Link from "next/link";
import { GLAZES } from "../roof/roof";
import { buttonClass } from "./Button";
import { Container } from "./Layout";
import { Mark } from "./Mark";
import { MenuAutoClose } from "./MenuAutoClose";
import { Roof } from "./Roof";
import styles from "./SiteHeader.module.css";
import { ThemeToggle } from "./ThemeToggle";
import { Tile } from "./Tile";

export interface NavItem {
  href: string;
  label: string;
  /** Marks the link for the page being shown (aria-current="page"). */
  current?: boolean;
}

export interface SiteHeaderProps {
  name: string;
  homeHref: string;
  nav: readonly NavItem[];
  /** The other language: label is the language's own name ("English", "Français"). */
  lang: { href: string; label: string; hrefLang: string };
  /** Shown at the foot of the phone menu. */
  email?: string | null;
  labels: {
    nav: string;
    menu: string;
    close: string;
    home: string;
    toDark: string;
    toLight: string;
  };
  className?: string;
}

const MENU_ID = "menu-site";
/** Same width as in SiteHeader.module.css. */
const WIDE = "(width >= 56rem)";

/**
 * The same header on every page. One nav tree at every width: below 56rem
 * the list lives in a native popover that fills the screen (Escape and
 * focus return for free); from 56rem it sits inline. No client JS except
 * closing the popover when a link is followed, and the theme switch.
 */
export function SiteHeader({
  name,
  homeHref,
  nav,
  lang,
  email,
  labels,
  className,
}: SiteHeaderProps) {
  const brand = (size: number) => (
    <Link href={homeHref} className={styles.brand} aria-label={labels.home}>
      <Mark size={size} />
      <span>{name}</span>
    </Link>
  );
  const language = (
    <Link
      href={lang.href}
      hrefLang={lang.hrefLang}
      lang={lang.hrefLang}
      className={buttonClass("primary", undefined, "small")}
    >
      {lang.label}
    </Link>
  );
  return (
    <header className={clsx(styles.header, className)} data-print="hide">
      <Container className={styles.inner}>
        {brand(34)}
        <nav aria-label={labels.nav} className={styles.nav}>
          <button
            type="button"
            className={buttonClass("primary", styles.menuButton, "small")}
            popoverTarget={MENU_ID}
            aria-controls={MENU_ID}
          >
            {labels.menu}
          </button>
          <div id={MENU_ID} popover="auto" className={styles.menu}>
            <div className={styles.menuOnly} data-scheme="dark">
              <div className={styles.bar}>
                {brand(30)}
                <button
                  type="button"
                  className={buttonClass("secondary", undefined, "small")}
                  popoverTarget={MENU_ID}
                  popoverTargetAction="hide"
                >
                  {labels.close}
                </button>
              </div>
              <Roof seed={name} variant="menu" lay="now" />
            </div>
            <ul role="list" className={styles.list}>
              {nav.map((item, i) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={styles.link}
                    aria-current={item.current ? "page" : undefined}
                  >
                    <span className={styles.menuOnly} data-scheme="dark">
                      <Tile glaze={GLAZES[i % GLAZES.length]} />
                    </span>
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className={styles.inlineOnly}>{language}</li>
            </ul>
            <div
              className={clsx(styles.menuOnly, styles.foot)}
              data-scheme="dark"
            >
              <div className={styles.actions}>
                {language}
                <ThemeToggle
                  toDark={labels.toDark}
                  toLight={labels.toLight}
                  look="button"
                />
              </div>
              {email ? (
                <a href={`mailto:${email}`} className={styles.email}>
                  {email}
                </a>
              ) : null}
            </div>
          </div>
          <div className={styles.inlineOnly}>
            <ThemeToggle toDark={labels.toDark} toLight={labels.toLight} />
          </div>
          <MenuAutoClose id={MENU_ID} wide={WIDE} />
        </nav>
      </Container>
    </header>
  );
}
