import type { NextConfig } from "next";

const dev = process.env.NODE_ENV === "development";

/**
 * Everything comes from the site itself. Inline scripts and styles stay
 * allowed: the pages are static, so Next cannot give its own inline scripts a
 * nonce, and no page shows anything a visitor or a third party wrote.
 * What the policy buys: no outside script, no data sent elsewhere, no framing.
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const nextConfig: NextConfig = {
  output: "standalone",
  poweredByHeader: false,
  reactStrictMode: true,
  experimental: {
    // One root layout per language: unmatched URLs need app/global-not-found.tsx.
    globalNotFound: true,
  },
  // The agency years were a project page until December 2026; they are in the career now.
  async redirects() {
    return [
      // One address for the site: www answered with a copy of every page.
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.matthieu-mnz.fr" }],
        destination: "https://matthieu-mnz.fr/:path*",
        permanent: true,
      },
      {
        source: "/projets/digitale-deluxe",
        destination: "/#parcours",
        permanent: true,
      },
      {
        source: "/en/projects/digitale-deluxe",
        destination: "/en#career",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            // This host only: other subdomains are not the portfolio's to decide for.
            key: "Strict-Transport-Security",
            value: "max-age=31536000",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Cross-Origin-Opener-Policy",
            value: "same-origin",
          },
        ],
      },
      {
        // Not on the PDFs: the browser's own PDF viewer would inherit it.
        source: "/((?!files/).*)",
        headers: [{ key: "Content-Security-Policy", value: csp }],
      },
    ];
  },
};

export default nextConfig;
