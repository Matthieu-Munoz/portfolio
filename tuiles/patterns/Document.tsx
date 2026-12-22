import type { ReactNode } from "react";
import type { Locale } from "../../content/types";
import { rubik } from "../fonts";
import { entryScript } from "../motion";
import { themeBootScript } from "../theme";
import "../styles/tokens.css";
import "../styles/base.css";

/**
 * The <html> shell every Tuiles root layout returns. Puts the color-scheme
 * meta and its boot script first in <head>, so a stored theme applies before
 * paint, marks the first load for the entry motion, and loads tokens and
 * base styles once. `data-scroll-behavior="smooth"` lets Next turn smooth
 * scrolling off while it routes, so only in-page anchors glide.
 */
export function TuilesDocument({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  return (
    <html
      lang={locale}
      className={rubik.variable}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      {/* biome-ignore lint/style/noHeadElement: App Router root layouts own <head> */}
      <head>
        <meta name="color-scheme" content="light dark" />
        <script
          // biome-ignore lint/security/noDangerouslySetInnerHtml: static scripts from our own code, run before first paint
          dangerouslySetInnerHTML={{
            __html: `${themeBootScript};${entryScript}`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
