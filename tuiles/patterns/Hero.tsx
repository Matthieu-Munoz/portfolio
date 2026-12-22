import { ButtonLink } from "../components/Button";
import { Container } from "../components/Layout";
import { Title } from "../components/Title";
import { Weighted } from "../components/Weighted";
import styles from "./patterns.module.css";

export interface HeroProps {
  seed: string;
  /** The h1, standing on the line. */
  name: string;
  /** `**` marks its opening words. */
  lead: string;
  status?: string;
  primary?: { href: string; label: string };
  secondary?: { href: string; label: string };
}

/** Home opening: the name on its line with a small roof, who and where, two ways on. */
export function Hero({
  seed,
  name,
  lead,
  status,
  primary,
  secondary,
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
          {status ? <p className={styles.status}>{status}</p> : null}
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
            </div>
          ) : null}
        </div>
      </div>
    </Container>
  );
}
