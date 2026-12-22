import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  reactStrictMode: true,
  experimental: {
    // One root layout per language: unmatched URLs need app/global-not-found.tsx.
    globalNotFound: true,
  },
  // The agency years were a project page until December 2026; they are in the career now.
  async redirects() {
    return [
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
            value: "SAMEORIGIN",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
