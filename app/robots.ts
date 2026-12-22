import type { MetadataRoute } from "next";
import { siteUrl } from "./_lib/meta";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/styleguide" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
