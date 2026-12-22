import { cv, pick, site } from "@/content";
import { shareImage, shareSize } from "@/tuiles/og";

export const size = shareSize;
export const contentType = "image/png";
export const alt = `${pick(cv.title, "fr")}, ${site.name}`;

export default function Image() {
  return shareImage({
    seed: site.seed,
    title: site.name,
    subtitle: `${pick(cv.title, "fr")}, ${pick(cv.headline, "fr")}`,
  });
}
