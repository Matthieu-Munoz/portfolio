import { ButtonLink } from "../components/Button";
import { Container } from "../components/Layout";
import { TextLink } from "../components/TextLink";
import { Title } from "../components/Title";
import { Weighted } from "../components/Weighted";
import styles from "./patterns.module.css";

export interface HeroProps {
  seed: string;
  /** The h1, standing on the line. */
  name: string;
  /** `**` marks its opening words. */
  lead: string;
  /** Availability. `**` marks its opening words. */
  status?: string;
  primary?: { href: string; label: string };
  secondary?: { href: string; label: string };
  /** A quieter third way, as a link beside the buttons. */
  link?: { href: string; label: string };
}

/** Home opening: the name on its line with a small roof, who and where, the ways on. */
export function Hero({
  seed,
  name,
  lead,
  status,
  primary,
  secondary,
  link,
}: HeroProps) {
  return (
    <Container className={styles.hero}>
      <Title
        size="name"
        roof={{ seed, shape: "steep", transitionName: "roof-site" }}
      >
        {name}
      </Title>
      <div className={styles.heroText}>
        <p className={styles.lead}>
          <Weighted>{lead}</Weighted>
        </p>
        <div className={styles.heroSide}>
          {primary || secondary ? (
            <div className={styles.actions}>
              {primary ? (
                <ButtonLink href={primary.href}>{primary.label}</ButtonLink>
              ) : null}
              {secondary ? (
                <ButtonLink href={secondary.href} variant="secondary">
                  {secondary.label}
                </ButtonLink>
              ) : null}
              {link ? (
                <TextLink href={link.href} tone="ink">
                  {link.label}
                </TextLink>
              ) : null}
            </div>
          ) : null}
          {status ? (
            <p className={styles.status}>
              <Weighted>{status}</Weighted>
            </p>
          ) : null}
        </div>
      </div>
    </Container>
  );
}
