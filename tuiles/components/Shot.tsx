import Image from "next/image";
import { Band, Container, type Tone } from "./Layout";
import styles from "./Shot.module.css";

export interface ShotProps {
  src: string;
  width: number;
  height: number;
  /** What the picture shows, for this page. */
  alt: string;
  caption?: string;
}

/** A wide screenshot on the forge band, as large as the page allows. */
export function WideShot({
  src,
  width,
  height,
  alt,
  caption,
  edge,
}: ShotProps & { edge?: Tone }) {
  return (
    <Band as="figure" tone="forge" edge={edge}>
      <Container className={styles.wide}>
        <Image
          src={src}
          width={width}
          height={height}
          alt={alt}
          sizes="(width >= 85rem) 80rem, 100vw"
          className={styles.image}
        />
        {caption ? (
          <figcaption className={styles.wideCaption}>{caption}</figcaption>
        ) : null}
      </Container>
    </Band>
  );
}

/** A phone screenshot in a black frame. */
export function PhoneShot({ src, width, height, alt, caption }: ShotProps) {
  return (
    <figure className={styles.phone}>
      <Image
        src={src}
        width={width}
        height={height}
        alt={alt}
        sizes="20rem"
        className={styles.framed}
      />
      {caption ? (
        <figcaption className={styles.phoneCaption}>{caption}</figcaption>
      ) : null}
    </figure>
  );
}
