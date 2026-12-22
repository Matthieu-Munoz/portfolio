import { type Locale, routes } from "../../content";
import { Cv } from "../patterns/Cv";
import { SiteChrome } from "../patterns/SiteChrome";

/** The CV, on screen and on A4. `base` prefixes links (previews). */
export function CvPage({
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
      current="cv"
      otherHref={r.other("cv")}
      base={base}
    >
      <Cv locale={locale} />
    </SiteChrome>
  );
}
