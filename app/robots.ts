import type { MetadataRoute } from "next";
import { siteUrl } from "./_lib/meta";

export default function robots(): MetadataRoute.Robots {
  return {
    // /styleguide is not blocked: a crawler has to read it to see its noindex.
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
