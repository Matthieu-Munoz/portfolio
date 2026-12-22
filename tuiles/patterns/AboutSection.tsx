import { type Locale, pick, type Routes, site } from "../../content";
import { Facts } from "../components/Facts";
import { Section } from "../components/Layout";

/** En bref: the person, in five short facts on the stone band. */
export function AboutSection({
  locale,
  routes: r,
}: {
  locale: Locale;
  routes: Routes;
}) {
  return (
    <Section
      id={r.ids.about}
      tone="stone"
      title={pick(site.about.title, locale)}
    >
      <Facts
        items={site.about.items.map((item) => ({
          term: pick(item.term, locale),
          detail: pick(item.detail, locale),
        }))}
      />
    </Section>
  );
}
