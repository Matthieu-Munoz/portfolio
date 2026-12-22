// PNG shots → sRGB JPEG q82 mozjpeg at exact sizes.
import { createRequire } from "node:module";
const require = createRequire(process.argv[2] + "/");
const sharp = require("sharp");
const [, , , src, out] = process.argv;
const jobs = [
  ["phone-home-light", "pocket-ce-mois", 780, 1688],
  ["phone-add-lines", "pocket-saisie", 780, 1688],
  ["desk-home", "pocket-web", 1600, 1000],
  ["phone-home-dark", "pocket-ce-mois-nuit", 780, 1688],
];
for (const [from, id, w, h] of jobs) {
  const img = sharp(`${src}/${from}.png`);
  const m = await img.metadata();
  if (m.width !== w || m.height !== h) throw new Error(`${from}: ${m.width}×${m.height}, want ${w}×${h}`);
  const info = await img
    .toColorspace("srgb")
    .withIccProfile("srgb")
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(`${out}/${id}.jpg`);
  console.log(id, info.width, info.height, info.size);
}
