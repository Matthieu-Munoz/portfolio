import { routes } from "../../content";
import { Legal, type LegalProps } from "../patterns/Legal";
import { SiteChrome } from "../patterns/SiteChrome";

/** Mentions légales. No contact band: the notice already gives the address. */
export function LegalPage({
  locale,
  contact,
  base = "",
}: LegalProps & {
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
      <Legal locale={locale} contact={contact} />
    </SiteChrome>
  );
}
