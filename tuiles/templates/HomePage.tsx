import { type Locale, pick, routes, site } from "../../content";
import { AboutSection } from "../patterns/AboutSection";
import { Hero } from "../patterns/Hero";
import { JourneySection } from "../patterns/JourneySection";
import { MethodSection } from "../patterns/MethodSection";
import { ProjectsSection } from "../patterns/ProjectsSection";
import { SiteChrome } from "../patterns/SiteChrome";

/** The home page: hero, projects, method, career, in short, contact. `base` prefixes links (previews). */
export function HomePage({
  locale,
  base = "",
}: {
  locale: Locale;
  base?: string;
}) {
  const r = routes(locale, base);
  return (
    <SiteChrome
      locale={locale}
      current="home"
      otherHref={r.other("home")}
      base={base}
    >
      <Hero
        seed={site.seed}
        name={site.name}
        lead={pick(site.hero.lead, locale)}
        status={pick(site.hero.status, locale)}
        primary={{
          href: r.section("projects"),
          label: pick(site.hero.primary, locale),
        }}
        secondary={{
          href: r.section("contact"),
          label: pick(site.hero.secondary, locale),
        }}
        link={{ href: r.cv, label: pick(site.hero.cv, locale) }}
      />
      <ProjectsSection locale={locale} routes={r} />
      <MethodSection locale={locale} routes={r} />
      <JourneySection locale={locale} routes={r} />
      <AboutSection locale={locale} routes={r} />
    </SiteChrome>
  );
}
