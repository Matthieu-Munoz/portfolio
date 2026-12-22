import { type Locale, routes } from "../../content";
import { Legal } from "../patterns/Legal";
import { SiteChrome } from "../patterns/SiteChrome";

/** Mentions légales. No contact band: the notice already gives the address. */
export function LegalPage({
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
      otherHref={r.other("legal")}
      base={base}
      contact={false}
    >
      <Legal locale={locale} />
    </SiteChrome>
  );
}
