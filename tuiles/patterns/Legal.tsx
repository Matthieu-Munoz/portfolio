import type { ReactNode } from "react";
import { type Locale, legal, pick, site } from "../../content";
import { Container } from "../components/Layout";
import { Title } from "../components/Title";
import styles from "./Legal.module.css";

const TOKEN = /\[([^\]]+)\]\(([^)\s]+)\)|\{email\}/g;

/** Turns [text](url) into links and {email} into a mailto link. */
function rich(
  text: string,
  email: string | null,
  placeholder: string,
): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(TOKEN)) {
    const at = m.index ?? 0;
    if (at > last) out.push(text.slice(last, at));
    if (m[0] === "{email}") {
      out.push(
        email ? (
          <a key={at} href={`mailto:${email}`} data-bare="">
            {email}
          </a>
        ) : (
          placeholder
        ),
      );
    } else {
      out.push(
        <a key={at} href={m[2]}>
          {m[1]}
        </a>,
      );
    }
    last = at + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

/** Mentions légales: the title on its line, short sections, the heading beside its text. */
export function Legal({ locale }: { locale: Locale }) {
  return (
    <Container className={styles.legal}>
      <Title
        size="compact"
        roof={{
          seed: site.seed,
          shape: "steep",
          transitionName: "roof-site",
        }}
      >
        {pick(legal.title, locale)}
      </Title>
      <p className={styles.updated}>{pick(legal.updated, locale)}</p>
      {legal.sections.map((s) => (
        <section key={s.title.fr} className={styles.section}>
          <h2>{pick(s.title, locale)}</h2>
          <div className={styles.text}>
            {pick(s.body, locale).map((p) => (
              <p key={p}>
                {rich(
                  p,
                  site.email,
                  pick(site.contact.emailPlaceholder, locale),
                )}
              </p>
            ))}
          </div>
        </section>
      ))}
    </Container>
  );
}
