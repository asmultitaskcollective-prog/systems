// Draws the ASMC mark and writes the site's icons into public/.
// The mark matches the Facebook Page logo (December 2026): "AS" in white inside a teal ring
// on dark slate, with the four-stop path underneath (enquiry, follow-up, booked, paid; the
// last stop filled). Run with: npm run icons
import sharp from "sharp";
import { writeFile } from "node:fs/promises";

const TEAL = "#2dd4bf";
const WHITE = "#f1f5f9";
const font = "Inter, 'Segoe UI', 'Helvetica Neue', Arial, sans-serif";

/** The mark on a 64-unit grid. `square` fills the whole tile (for apple-touch-icon). */
export function mark({ square = false } = {}) {
  const bg = square
    ? `<rect width="64" height="64" fill="url(#asmc-bg)"/>`
    : `<circle cx="32" cy="32" r="32" fill="url(#asmc-bg)"/>`;
  const dots = [0, 1, 2, 3]
    .map((i) => `<circle cx="${24.5 + i * 5}" cy="42.5" r="1.45" fill="${i === 3 ? TEAL : "#0e1b2d"}" stroke="${TEAL}" stroke-width="0.9"/>`)
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
<defs><linearGradient id="asmc-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0b1220"/><stop offset="1" stop-color="#11243a"/></linearGradient></defs>
${bg}
<circle cx="32" cy="32" r="${square ? 24 : 26.5}" fill="none" stroke="${TEAL}" stroke-width="2.4"/>
<text x="32" y="36.2" text-anchor="middle" font-family="${font}" font-weight="800" font-size="18.5" letter-spacing="-0.4" fill="${WHITE}">AS</text>
<path d="M24.5 42.5 H39.5" stroke="${TEAL}" stroke-opacity="0.67" stroke-width="0.9"/>
${dots}
</svg>
`;
}

const png = (svg, size) => sharp(Buffer.from(svg), { density: 72 * (size / 64) * 4 }).resize(size, size).png({ compressionLevel: 9 }).toBuffer();

function ico(images) {
  // ICO container holding PNG images (supported by every current browser and Windows).
  const header = Buffer.alloc(6 + 16 * images.length);
  header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(images.length, 4);
  let offset = header.length;
  images.forEach(({ size, data }, i) => {
    const e = 6 + 16 * i;
    header.writeUInt8(size >= 256 ? 0 : size, e); header.writeUInt8(size >= 256 ? 0 : size, e + 1);
    header.writeUInt8(0, e + 2); header.writeUInt8(0, e + 3);
    header.writeUInt16LE(1, e + 4); header.writeUInt16LE(32, e + 6);
    header.writeUInt32LE(data.length, e + 8); header.writeUInt32LE(offset, e + 12);
    offset += data.length;
  });
  return Buffer.concat([header, ...images.map((im) => im.data)]);
}

const round = mark();
const square = mark({ square: true });
await writeFile("public/favicon.svg", round);
await writeFile("public/favicon.png", await png(round, 32));
await writeFile("public/apple-touch-icon.png", await png(square, 180));
await writeFile("public/favicon.ico", ico([
  { size: 16, data: await png(round, 16) },
  { size: 32, data: await png(round, 32) },
]));
await writeFile("public/logo-512.png", await png(square, 512));
console.log("Icons written to public/: favicon.svg, favicon.png, favicon.ico, apple-touch-icon.png, logo-512.png");
