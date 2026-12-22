import { cv, pick, site } from "@/content";
import { shareImage, shareSize } from "@/tuiles/og";

export const size = shareSize;
export const contentType = "image/png";
export const alt = `${pick(cv.title, "en")}, ${site.name}`;

export default function Image() {
  return shareImage({
    seed: site.seed,
    title: site.name,
    pitch: pick(site.seo.share, "en"),
    subtitle: `${pick(cv.title, "en")}, ${pick(cv.headline, "en")}`,
  });
}
