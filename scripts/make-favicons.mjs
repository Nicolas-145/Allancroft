// Generates the raster favicon set from public/favicon.svg (the orange "A" mark).
// Outputs: public/favicon.ico (16/32/48 PNG-in-ICO) and public/apple-touch-icon.png.
// Run with: node scripts/make-favicons.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import sharp from "sharp";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const svg = readFileSync(join(root, "public", "favicon.svg"));

// Wrap several PNGs into a single .ico (sharp cannot emit .ico directly).
// PNG-in-ICO is supported by every modern browser and Windows Vista and later.
function pngsToIco(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(images.length, 4);

  const entries = Buffer.alloc(16 * images.length);
  let offset = 6 + 16 * images.length;
  images.forEach((img, i) => {
    const e = i * 16;
    entries.writeUInt8(img.size >= 256 ? 0 : img.size, e + 0); // width
    entries.writeUInt8(img.size >= 256 ? 0 : img.size, e + 1); // height
    entries.writeUInt8(0, e + 2); // palette count
    entries.writeUInt8(0, e + 3); // reserved
    entries.writeUInt16LE(1, e + 4); // color planes
    entries.writeUInt16LE(32, e + 6); // bits per pixel
    entries.writeUInt32LE(img.data.length, e + 8); // bytes
    entries.writeUInt32LE(offset, e + 12); // offset
    offset += img.data.length;
  });

  return Buffer.concat([header, entries, ...images.map((i) => i.data)]);
}

const sizes = [16, 32, 48];
const pngs = await Promise.all(
  sizes.map(async (size) => ({
    size,
    data: await sharp(svg).resize(size, size).png().toBuffer(),
  })),
);
writeFileSync(join(root, "public", "favicon.ico"), pngsToIco(pngs));

await sharp(svg)
  .resize(180, 180)
  .png()
  .toFile(join(root, "public", "apple-touch-icon.png"));

console.log("Wrote public/favicon.ico and public/apple-touch-icon.png");
