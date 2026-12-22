import { type Locale, routes } from "../../content";
import { NotFound } from "../patterns/NotFound";
import { SiteChrome } from "../patterns/SiteChrome";

/** The 404 page. No contact band: one way out, back home. */
export function NotFoundPage({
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
      otherHref={r.other("home")}
      base={base}
      contact={false}
    >
      <NotFound locale={locale} routes={r} />
    </SiteChrome>
  );
}
