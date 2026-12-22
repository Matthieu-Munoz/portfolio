import clsx from "clsx";
import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import styles from "./TextLink.module.css";

export interface TextLinkProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  href: string;
  children: ReactNode;
  /** text: inside a paragraph. ink: alone on its line, bold, in the text colour. */
  tone?: "text" | "ink";
  /** View transition types for internal links, for instance to style one kind of navigation apart. */
  transitionTypes?: string[];
}

/**
 * A text link. Styling comes from base.css: a 2 px line under the words, an
 * ochre glaze on hover. Green by day and ochre by night inside a text; `tone="ink"`
 * for a link that stands alone. Internal paths use next/link.
 * External links open in the same tab: the reader decides.
 */
export function TextLink({
  href,
  children,
  tone = "text",
  transitionTypes,
  className,
  ...rest
}: TextLinkProps) {
  const cls = clsx(tone === "ink" && styles.ink, className) || undefined;
  if (href.startsWith("/") && !href.startsWith("//")) {
    return (
      <Link
        href={href}
        transitionTypes={transitionTypes}
        className={cls}
        {...rest}
      >
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={cls} {...rest}>
      {children}
    </a>
  );
}
