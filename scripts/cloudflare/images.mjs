// Pre-generates the image sizes next/image asks for in the static build.
// Widths must match images.deviceSizes + images.imageSizes in next.config.ts;
// file names must match src/lib/static-image-loader.ts. Never upscales.

import { readdirSync, statSync, mkdirSync } from "node:fs";
import { join, relative, dirname, extname } from "node:path";
import sharp from "sharp";

export const WIDTHS = [64, 128, 256, 384, 640, 828, 1080, 1290];
const RASTER = new Set([".png", ".jpg", ".jpeg", ".webp"]);
// Not rendered through next/image.
const SKIP = new Set(["_next", "_img", "og", "icon.png", "apple-icon.png"]);

function walk(dir, root, out = []) {
  for (const e of readdirSync(dir)) {
    if (dir === root && SKIP.has(e)) continue;
    const p = join(dir, e);
    if (statSync(p).isDirectory()) walk(p, root, out);
    else if (RASTER.has(extname(e).toLowerCase())) out.push(p);
  }
  return out;
}

export async function generateImages(root) {
  const files = walk(root, root);
  const jobs = [];
  for (const file of files) {
    const rel = "/" + relative(root, file);
    const base = rel.slice(0, rel.lastIndexOf("."));
    for (const w of WIDTHS) {
      const target = join(root, "_img", `${base}.w${w}.webp`);
      jobs.push(async () => {
        mkdirSync(dirname(target), { recursive: true });
        await sharp(file).resize({ width: w, withoutEnlargement: true }).webp({ quality: 75 }).toFile(target);
      });
    }
  }
  let i = 0;
  const workers = Array.from({ length: 8 }, async () => {
    while (i < jobs.length) await jobs[i++]();
  });
  await Promise.all(workers);
  return jobs.length;
}
