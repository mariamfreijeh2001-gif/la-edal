/**
 * Build-time responsive variants for every raster under public/assets
 * (campaigns, products, packaging): WebP at each configured width, written to
 * public/assets/_opt/<relative path>/<width>.webp, plus a manifest the custom
 * image loader reads. Replaces the runtime optimiser so the server never
 * encodes on request. Idempotent: existing up-to-date variants are kept.
 */
import { promises as fs } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve("public/assets");
const OUT = path.join(ROOT, "_opt");
const MANIFEST = path.resolve("src/generated/image-manifest.json");
const WIDTHS = [256, 384, 390, 640, 750, 768, 828, 1024, 1080, 1280, 1536, 1920];
const QUALITY = 78;

async function walk(dir) {
  const out = [];
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { if (p !== OUT && e.name !== "icons" && e.name !== "brand") out.push(...(await walk(p))); }
    else if (/\.(webp|jpe?g|png)$/i.test(e.name)) out.push(p);
  }
  return out;
}

const manifest = {};
let written = 0;
for (const file of await walk(ROOT)) {
  const rel = path.relative(ROOT, file).split(path.sep).join("/");
  const meta = await sharp(file).metadata();
  const widths = WIDTHS.filter((w) => w <= (meta.width ?? 0));
  if (!widths.includes(meta.width)) widths.push(meta.width); // the original size is always available
  const dir = path.join(OUT, rel);
  await fs.mkdir(dir, { recursive: true });
  const src = await fs.stat(file);
  for (const w of widths) {
    const target = path.join(dir, `${w}.webp`);
    const existing = await fs.stat(target).catch(() => null);
    if (existing && existing.mtimeMs >= src.mtimeMs) continue;
    await sharp(file).resize({ width: w, withoutEnlargement: true }).webp({ quality: QUALITY, effort: 4 }).toFile(target);
    written++;
  }
  manifest[`/assets/${rel}`] = widths.sort((a, b) => a - b);
}
await fs.mkdir(path.dirname(MANIFEST), { recursive: true });
await fs.writeFile(MANIFEST, JSON.stringify(manifest, null, 0) + "\n");
console.log(`image variants: ${Object.keys(manifest).length} sources, ${written} files written`);
