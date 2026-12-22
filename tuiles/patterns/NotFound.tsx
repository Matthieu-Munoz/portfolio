import { type Locale, pick, type Routes, site } from "../../content";
import { Container } from "../components/Layout";
import { LostRoof } from "../components/LostRoof";

/** 404: a gable roof with one tile missing, which the reader can put back. */
export function NotFound({
  locale,
  routes: r,
}: {
  locale: Locale;
  routes: Routes;
}) {
  const t = (v: { fr: string; en: string }) => pick(v, locale);
  return (
    <Container>
      <LostRoof
        seed={site.lostSeed}
        title={t(site.notFound.title)}
        body={t(site.notFound.body)}
        home={{ href: r.home, label: t(site.notFound.home) }}
        labels={{
          place: t(site.notFound.place),
          placed: t(site.notFound.placed),
          remove: t(site.notFound.remove),
        }}
      />
    </Container>
  );
}
