// Makes the images the site loads from the originals in images/. Run `npm run images` after changing one.
import { createHash } from "node:crypto";
import { mkdir, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const WIDTHS = [480, 720, 1080];
const FALLBACK_WIDTH = 720;
const OUT = "public/img";

// The hash changes with the picture, so browsers can keep each file for good
async function save(name, width, format, image) {
  const data = await image.toBuffer();
  const hash = createHash("sha256").update(data).digest("hex").slice(0, 8);
  const file = `${name}-${width}.${hash}.${format}`;
  await writeFile(path.join(OUT, file), data);
  return `/img/${file}`;
}

await rm(OUT, { recursive: true, force: true });
await mkdir(OUT, { recursive: true });

const entries = await Promise.all((await readdir("images")).filter((file) => /\.(webp|jpe?g|png)$/.test(file)).sort().map(async (file) => {
  const name = path.parse(file).name;
  const original = sharp(path.join("images", file));
  const { width, height } = await original.metadata();
  const widths = [...new Set(WIDTHS.map((size) => Math.min(size, width)))];
  const avif = await Promise.all(widths.map(async (size) =>
    `${await save(name, size, "avif", original.clone().resize(size).avif({ quality: 60 }))} ${size}w`));
  const fallback = Math.min(FALLBACK_WIDTH, width);
  const src = await save(name, fallback, "webp", original.clone().resize(fallback).webp({ quality: 80 }));
  return [name, { width, height, src, avif: avif.join(", ") }];
}));

await writeFile("app/images.json", JSON.stringify(Object.fromEntries(entries), null, 2) + "\n");
