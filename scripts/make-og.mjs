// Generates public/og-image.jpg (1200x630), a branded placeholder a real photo
// based card can replace later. Navy background, the orange "A" mark, the name,
// tagline, phone, and Google rating. Run with: node scripts/make-og.mjs
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import sharp from "sharp";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

// Fonts are not guaranteed on the build machine, so the "A" mark is drawn as a
// stroke (font-independent). The text uses a generic sans-serif stack.
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#1F2D4F"/>
  <rect x="0" y="0" width="1200" height="14" fill="#E97B36"/>
  <rect x="0" y="616" width="1200" height="14" fill="#E97B36"/>

  <!-- Logo mark -->
  <rect x="100" y="96" width="104" height="104" rx="24" fill="#E97B36"/>
  <path d="M132 176 L152 124 L172 176 M139 162 L165 162" fill="none" stroke="#FFFFFF"
    stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>

  <text x="100" y="330" font-family="Arial, Helvetica, sans-serif" font-size="104" font-weight="700" fill="#FFFFFF">Allancroft</text>
  <text x="100" y="398" font-family="Arial, Helvetica, sans-serif" font-size="42" font-weight="600" fill="#E97B36">Auto Repair in Beaconsfield &amp; the West Island</text>
  <text x="100" y="486" font-family="Arial, Helvetica, sans-serif" font-size="36" fill="#FFFFFF">&#9733; 4.3 stars &#183; 53 reviews on Google</text>
  <text x="100" y="556" font-family="Arial, Helvetica, sans-serif" font-size="48" font-weight="700" fill="#FFFFFF">(514) 697-4471</text>
</svg>`;

await sharp(Buffer.from(svg))
  .jpeg({ quality: 88, mozjpeg: true })
  .toFile(join(root, "public", "og-image.jpg"));

console.log("Wrote public/og-image.jpg (1200x630)");
