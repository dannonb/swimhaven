// Renders a seamlessly tileable water-caustics texture to public/caustics.png.
// White light streaks on a transparent background, so CSS can tint it with any
// gradient underneath. Same formula as the live WebGL shader in WaterCanvas.tsx.
// Run: node scripts/generate-caustics.mjs
import { writeFileSync } from "node:fs";
import { deflateSync } from "node:zlib";

const SIZE = 1024;
const REPEAT = 1; // caustic cells per tile axis (integer keeps it seamless)
const TAU = Math.PI * 2;
const TIME = 23.0 + 4.2;

function caustic(u, v) {
  const px = ((u * REPEAT * TAU) % TAU) - 250;
  const py = ((v * REPEAT * TAU) % TAU) - 250;
  let ix = px;
  let iy = py;
  let c = 1;
  const inten = 0.005;
  for (let n = 0; n < 5; n++) {
    const t = TIME * (1 - 3.5 / (n + 1));
    const nx = px + Math.cos(t - ix) + Math.sin(t + iy);
    const ny = py + Math.sin(t - iy) + Math.cos(t + ix);
    ix = nx;
    iy = ny;
    // constant -250 instead of p keeps the pattern exactly periodic
    const a = -250 / (Math.sin(ix + t) / inten);
    const b = -250 / (Math.cos(iy + t) / inten);
    c += 1 / Math.hypot(a, b);
  }
  c /= 5;
  c = 1.17 - Math.pow(c, 1.4);
  return Math.min(1, Math.pow(Math.abs(c), 8));
}

const raw = Buffer.alloc(SIZE * (SIZE * 4 + 1));
for (let y = 0; y < SIZE; y++) {
  const row = y * (SIZE * 4 + 1);
  raw[row] = 0; // filter: none
  for (let x = 0; x < SIZE; x++) {
    const val = caustic(x / SIZE, y / SIZE);
    const o = row + 1 + x * 4;
    raw[o] = 255;
    raw[o + 1] = 255;
    raw[o + 2] = 255;
    raw[o + 3] = Math.round(val * 255);
  }
}

const crcTable = new Uint32Array(256).map((_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
function crc32(buf) {
  let c = 0xffffffff;
  for (const b of buf) c = crcTable[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(td));
  return Buffer.concat([len, td, crc]);
}

const ihdr = Buffer.alloc(13);
ihdr.writeUInt32BE(SIZE, 0);
ihdr.writeUInt32BE(SIZE, 4);
ihdr[8] = 8; // bit depth
ihdr[9] = 6; // RGBA
const png = Buffer.concat([
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
  chunk("IHDR", ihdr),
  chunk("IDAT", deflateSync(raw, { level: 9 })),
  chunk("IEND", Buffer.alloc(0)),
]);
writeFileSync(new URL("../public/caustics.png", import.meta.url), png);
console.log(`wrote public/caustics.png (${(png.length / 1024).toFixed(0)} KB)`);
