import "cooltipz-css/cooltipz.css";
import "leaflet/dist/leaflet.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "../styles/globals.scss";
import "../styles/app.scss";
import "../styles/components/header.scss";
import "../styles/components/socials.scss";
import "../styles/components/themetoggle.scss";
import "../styles/components/sectionTitle.scss";
import "../styles/components/projectinfo.scss";
import "../styles/components/modal.scss";
import "../styles/components/card.scss";
import "../styles/components/field.scss";
import "../styles/components/home.scss";
import "../styles/components/skills.scss";
import "../styles/components/projects.scss";
import "../styles/components/contact.scss";

import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import type { ReactNode } from "react";
import Layout from "../components/layout";
import { AppWrapper } from "../context/state";
import { data } from "../data/data";

const montserrat = Montserrat({ subsets: ["latin"] });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://matthieu-mnz.fr";
const defaultSeo = data[0].french.seo;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#fef0e7",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Matthieu Munoz - Portfolio",
  description: defaultSeo.desc,
  applicationName: "Matthieu Munoz",
  manifest: "/manifest.json",
  referrer: "strict-origin-when-cross-origin",
  alternates: {
    canonical: "/",
  },
  appleWebApp: {
    title: "Matthieu Munoz",
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
    other: [
      {
        rel: "mask-icon",
        url: "/safari-pinned-tab.svg",
        color: "#537970",
      },
    ],
  },
  openGraph: {
    type: "website",
    title: "Matthieu Munoz",
    description: defaultSeo.descShort,
    url: "/",
    images: [
      {
        url: "/socials.png",
        alt: "Matthieu Munoz - Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Matthieu Munoz",
    description: defaultSeo.descShort,
    images: ["/socials.png"],
  },
  other: {
    "msapplication-TileColor": "#fef0e7",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body className={montserrat.className}>
        <AppWrapper>
          <Layout fontClassName={montserrat.className}>{children}</Layout>
        </AppWrapper>
      </body>
    </html>
  );
}
