import { ImageResponse } from "next/og";
import { HANGS, splitTitle, titleWidth } from "./components/title-lines";
import {
  buildRoof,
  type RoofGlazes,
  type RoofShape,
  roofToSvg,
} from "./roof/roof";
import { palettes } from "./tokens/tokens";

/** Open Graph and Twitter card size. */
export const shareSize = { width: 1200, height: 630 } as const;

type Font = {
  name: string;
  data: ArrayBuffer;
  weight: 400 | 900;
  style: "normal";
};

/**
 * Fetches Rubik from Google Fonts, subset to the text drawn. Runs at build
 * time for static share images. Returns no fonts on failure: the image then
 * falls back to the default font rather than failing the build.
 */
async function loadRubik(text: string): Promise<Font[]> {
  const load = async (weight: 400 | 900): Promise<Font | null> => {
    const css = await fetch(
      `https://fonts.googleapis.com/css2?family=Rubik:wght@${weight}&text=${encodeURIComponent(text)}`,
    ).then((r) => r.text());
    const url = css.match(
      /src: url\((.+?)\) format\('(?:opentype|truetype)'\)/,
    )?.[1];
    if (!url) return null;
    const data = await fetch(url).then((r) => r.arrayBuffer());
    return { name: "Rubik", data, weight, style: "normal" };
  };
  try {
    const fonts = await Promise.all([load(400), load(900)]);
    return fonts.filter((f): f is Font => f !== null);
  } catch {
    return [];
  }
}

export interface ShareImageOptions {
  /** Roof seed: the project name, or the site owner's name for the home page. */
  seed: string;
  /** Outline of the roof, the project's own. Default steep, the site's. */
  shape?: RoofShape;
  /** The project's own glazes. Without them, the seed decides. */
  glazes?: RoofGlazes;
  /** Stands on the line, as on the page. Keep it under 24 characters. */
  title: string;
  /** What it is about, in black under the line. Two lines at most, 85 characters. */
  pitch?: string;
  /** One line at the bottom. */
  subtitle?: string;
}

/** The font lacks the thin space, the word joiner and the non-breaking hyphen: use plain ones. */
const plain = (text: string) =>
  text
    .replace(/\u2060/g, "")
    .replace(/\u202F/g, "\u00A0")
    .replace(/\u2011/g, "-");

/** Outlines in a 1 × 1 box, as in Roof.module.css. Others draw as a band. */
const OUTLINES: Partial<Record<RoofShape, string>> = {
  hipped: ".14,0 .86,0 1,1 0,1",
  steep: ".22,0 .78,0 1,1 0,1",
  gable: ".5,0 1,1 0,1",
  tower: ".5,0 1,.32 1,1 0,1 0,.32",
};

const ROOF = { width: 230, height: 240 };
const MARGIN = 64;
const GAP = 48;

/** The roof as an image, cut to its outline. */
function roofImage(seed: string, shape: RoofShape, glazes?: RoofGlazes) {
  const { color, glaze } = palettes.chaux;
  const roof = buildRoof(seed, { ...ROOF, tile: 24, glazes });
  const points = (OUTLINES[shape] ?? "0,0 1,0 1,1 0,1")
    .split(" ")
    .map((p) => {
      const [x, y] = p.split(",").map(Number);
      return `${x * ROOF.width},${y * ROOF.height}`;
    })
    .join(" ");
  const svg = roofToSvg(roof, glaze, color.ground)
    .replace(
      />/,
      `><defs><clipPath id="o"><polygon points="${points}"/></clipPath></defs><g clip-path="url(#o)">`,
    )
    .replace(/<\/svg>$/, "</g></svg>");
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

/**
 * The share image of a page, set like the page itself: the title in black on
 * a thick line, its tile, its small roof, one line below. Use from an
 * `opengraph-image.tsx` route:
 *
 *   export const size = shareSize;
 *   export const contentType = "image/png";
 *   export default () => shareImage({ seed: "Pocket", shape: "gable", title: "Pocket", subtitle: "Projet personnel, 2026" });
 */
export async function shareImage(options: ShareImageOptions) {
  const { seed, shape = "steep", glazes } = options;
  const title = plain(options.title);
  const subtitle = options.subtitle ? plain(options.subtitle) : undefined;
  const pitch = options.pitch ? plain(options.pitch) : undefined;
  const { color } = palettes.chaux;
  const lines = titleWidth(title) <= 4.2 ? [title] : splitTitle(title);
  const dotted = lines.findIndex((l) => l.includes("i"));
  const room = shareSize.width - MARGIN * 2 - ROOF.width - GAP;
  const em = Math.max(...lines.map(titleWidth)) + (dotted < 0 ? 0.36 : 0);
  // Two title lines leave less height for the words under them.
  const tallest = lines.length > 1 && pitch ? 176 : 210;
  const size = Math.min(tallest, Math.floor((room / em) * 0.98));
  const tile = {
    width: size * 0.2,
    height: size * 0.2,
    background: color.highlight,
    transform: "rotate(45deg)",
  };
  const fonts = await loadRubik(`${title}ı${pitch ?? ""}${subtitle ?? ""}`);
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        padding: MARGIN,
        background: color.ground,
        color: color.ink,
        fontFamily: fonts.length ? "Rubik" : undefined,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          borderBottom: `8px solid ${color.ink}`,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginLeft: -0.045 * size,
            marginBottom: -0.0675 * size,
            fontSize: size,
            fontWeight: 900,
            lineHeight: 0.82,
            letterSpacing: "-0.045em",
            whiteSpace: "pre",
          }}
        >
          {lines.map((line, i) => {
            const at = i === dotted ? line.indexOf("i") : -1;
            return (
              <div
                key={line}
                style={{
                  display: "flex",
                  alignItems: "flex-end",
                  marginBottom:
                    i < lines.length - 1 && HANGS.test(line) ? size * 0.14 : 0,
                }}
              >
                {at < 0 ? line : line.slice(0, at)}
                {at < 0 ? null : (
                  <div style={{ display: "flex", position: "relative" }}>
                    ı
                    <div
                      style={{
                        ...tile,
                        position: "absolute",
                        left: size * 0.06,
                        bottom: size * 0.635,
                      }}
                    />
                  </div>
                )}
                {at < 0 ? null : line.slice(at + 1)}
                {dotted < 0 && i === lines.length - 1 ? (
                  <div
                    style={{
                      ...tile,
                      marginLeft: size * 0.13,
                      marginBottom: size * 0.11,
                    }}
                  />
                ) : null}
              </div>
            );
          })}
        </div>
        {/* biome-ignore lint/performance/noImgElement: satori renders plain img only */}
        <img src={roofImage(seed, shape, glazes)} {...ROOF} alt="" />
      </div>
      {pitch ? (
        <div
          style={{
            display: "flex",
            marginTop: 32,
            fontSize: 44,
            fontWeight: 900,
            lineHeight: 1.15,
            letterSpacing: "-0.01em",
          }}
        >
          {pitch}
        </div>
      ) : null}
      <div
        style={{ display: "flex", marginTop: pitch ? 16 : 32, fontSize: 34 }}
      >
        {subtitle ?? ""}
      </div>
    </div>,
    { ...shareSize, fonts },
  );
}
