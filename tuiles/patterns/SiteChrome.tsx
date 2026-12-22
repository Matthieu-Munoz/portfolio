import { type ReactNode, ViewTransition } from "react";
import { type Locale, pick, routes, site } from "../../content";
import { ContactBand } from "../components/ContactBand";
import { SkipLink } from "../components/Layout";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";

export interface SiteChromeProps {
  locale: Locale;
  /** Which nav link is the current page. */
  current?: "home" | "cv";
  /** Same page in the other language. */
  otherHref: string;
  /** URL prefix, for previews. */
  base?: string;
  /** The contact band closes every page but the legal notice and the 404. */
  contact?: boolean;
  children: ReactNode;
}

/**
 * Skip link, header, <main>, contact band, footer. Every page sits inside it.
 *
 * The whole page, header included, is one view transition boundary that
 * enters and exits with each page, so every navigation animates (React only
 * runs a view transition when a boundary changes). The new page dissolves in
 * over the old one (`page-in` over `page-out`), so what both pages share,
 * the header first, never moves; shared roofs travel above it. See base.css. The boundary lives in the page, not the layout: a layout
 * persists across navigations and never enters or exits.
 */
export function SiteChrome({
  locale,
  current,
  otherHref,
  base = "",
  contact = true,
  children,
}: SiteChromeProps) {
  const r = routes(locale, base);
  const t = <T extends { fr: string; en: string }>(v: T) => pick(v, locale);
  return (
    <>
      <SkipLink>{t(site.ui.skip)}</SkipLink>
      <ViewTransition enter="page-in" exit="page-out" default="none">
        <div data-page="">
          <SiteHeader
            name={site.name}
            homeHref={r.home}
            nav={[
              { href: r.section("projects"), label: t(site.nav.projects) },
              { href: r.section("journey"), label: t(site.nav.journey) },
              { href: r.section("contact"), label: t(site.nav.contact) },
              { href: r.cv, label: t(site.nav.cv), current: current === "cv" },
            ]}
            lang={{
              href: otherHref,
              label: t(site.ui.otherLanguage),
              hrefLang: locale === "fr" ? "en" : "fr",
            }}
            email={site.email}
            labels={{
              nav: t(site.ui.navLabel),
              menu: t(site.ui.menu),
              close: t(site.ui.close),
              home: t(site.ui.home),
              toDark: t(site.ui.toDark),
              toLight: t(site.ui.toLight),
            }}
          />
          <main id="contenu" tabIndex={-1}>
            {children}
          </main>
          {contact ? (
            <ContactBand
              id={r.ids.contact}
              title={t(site.contact.title)}
              lead={t(site.contact.lead)}
              email={site.email}
              labels={{
                copy: t(site.contact.copy),
                copied: t(site.contact.copied),
                failed: t(site.contact.failed),
                write: t(site.contact.write),
                emailPlaceholder: t(site.contact.emailPlaceholder),
              }}
            />
          ) : null}
          <SiteFooter
            name={site.name}
            note={t(site.footer.note)}
            links={[
              { href: site.links.github, label: "GitHub" },
              { href: site.links.linkedin, label: "LinkedIn" },
              { href: r.legal, label: t(site.footer.legal) },
            ]}
            seed={
              current === "home"
                ? {
                    title: t(site.footer.roofTitle),
                    label: t(site.footer.roofLabel),
                    initial: t(site.footer.roofSeed),
                  }
                : undefined
            }
            labels={{ nav: t(site.footer.nav) }}
          />
        </div>
      </ViewTransition>
    </>
  );
}
