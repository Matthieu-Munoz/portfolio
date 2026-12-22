import type { ReactNode } from "react";
import { ButtonLink } from "./Button";
import styles from "./ContactBand.module.css";
import { CopyButton } from "./CopyButton";
import { Band, Container } from "./Layout";
import { Pending } from "./Note";

export interface ContactBandProps {
  title: string;
  lead: ReactNode;
  /** Null until the public address is decided: shows a visible placeholder. */
  email: string | null;
  labels: {
    copy: string;
    copied: string;
    failed: string;
    write: string;
    emailPlaceholder: string;
  };
  id?: string;
  className?: string;
}

/** The wine band at the end of a page: one huge word, one address, two buttons. */
export function ContactBand({
  title,
  lead,
  email,
  labels,
  id = "contact",
  className,
}: ContactBandProps) {
  const titleId = `${id}-titre`;
  return (
    <div data-print="hide">
      <Band
        id={id}
        labelledBy={titleId}
        tone="contact"
        edge="forge"
        className={className}
      >
        <Container className={styles.inner}>
          <h2 id={titleId} className={styles.title}>
            {title}
          </h2>
          <div className={styles.row}>
            <div className={styles.words}>
              <p className={styles.lead}>{lead}</p>
              {email ? (
                <p>
                  <a href={`mailto:${email}`} className={styles.email}>
                    {email}
                  </a>
                </p>
              ) : (
                <p className={styles.email}>
                  <Pending>{labels.emailPlaceholder}</Pending>
                </p>
              )}
            </div>
            {email ? (
              <div className={styles.actions}>
                <CopyButton
                  value={email}
                  copied={labels.copied}
                  failed={labels.failed}
                >
                  {labels.copy}
                </CopyButton>
                <ButtonLink href={`mailto:${email}`} variant="inverse">
                  {labels.write}
                </ButtonLink>
              </div>
            ) : null}
          </div>
        </Container>
      </Band>
    </div>
  );
}
