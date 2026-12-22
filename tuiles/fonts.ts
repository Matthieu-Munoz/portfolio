import { Rubik } from "next/font/google";

/**
 * Rubik, the only family. Variable 300 to 900, Latin subset, self-hosted by
 * next/font at build time. Exposed as --font-rubik, read by
 * --font-family-rubik in tokens.css.
 */
export const rubik = Rubik({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-rubik",
  fallback: ["Arial", "sans-serif"],
  adjustFontFallback: true,
});
