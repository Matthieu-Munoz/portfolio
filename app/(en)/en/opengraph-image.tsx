import { pick, site } from "@/content";
import { shareImage, shareSize } from "@/tuiles/og";

export const size = shareSize;
export const contentType = "image/png";
export const alt = `${site.name}, ${pick(site.role, "en")}`;

export default function Image() {
  return shareImage({
    seed: site.seed,
    title: site.name,
    pitch: pick(site.seo.share, "en"),
    subtitle: `${pick(site.role, "en")}, Dijon`,
  });
}
