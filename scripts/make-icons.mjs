// Generates the app icons (PNG + SVG) with no external tools.
// Run: npm run icons
import { deflateSync } from 'node:zlib';
import { writeFileSync, mkdirSync } from 'node:fs';

const BG = [79, 70, 229];
const FG = [255, 255, 255];
const ACCENT = [245, 158, 11];

// Letter "A" (outer outline + triangular hole), coordinates in 0..1
const OUTER = [[0.30, 0.78], [0.46, 0.22], [0.54, 0.22], [0.70, 0.78], [0.61, 0.78], [0.565, 0.62], [0.435, 0.62], [0.39, 0.78]];
const HOLE = [[0.455, 0.535], [0.545, 0.535], [0.50, 0.375]];
const DOT = { x: 0.73, y: 0.27, r: 0.065 };

function inPoly(x, y, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

function sample(u, v, { maskable }) {
  // returns [r,g,b,a]
  const pad = maskable ? 0 : 0.04;
  const radius = maskable ? 0 : 0.2;
  // rounded square background
  const lo = pad, hi = 1 - pad;
  if (u < lo || u > hi || v < lo || v > hi) return [0, 0, 0, 0];
  const cx = Math.min(Math.max(u, lo + radius), hi - radius);
  const cy = Math.min(Math.max(v, lo + radius), hi - radius);
  if (radius > 0 && (u - cx) ** 2 + (v - cy) ** 2 > radius ** 2) return [0, 0, 0, 0];
  // content scaled into safe zone for maskable icons
  const s = maskable ? 0.72 : 1;
  const x = (u - 0.5) / s + 0.5, y = (v - 0.5) / s + 0.5;
  if ((x - DOT.x) ** 2 + (y - DOT.y) ** 2 < DOT.r ** 2) return [...ACCENT, 255];
  if (inPoly(x, y, OUTER) && !inPoly(x, y, HOLE)) return [...FG, 255];
  return [...BG, 255];
}

function render(size, opts) {
  const SS = 4;
  const raw = Buffer.alloc((size * 4 + 1) * size);
  for (let py = 0; py < size; py++) {
    raw[py * (size * 4 + 1)] = 0;
    for (let px = 0; px < size; px++) {
      let r = 0, g = 0, b = 0, a = 0;
      for (let sy = 0; sy < SS; sy++) for (let sx = 0; sx < SS; sx++) {
        const c = sample((px + (sx + 0.5) / SS) / size, (py + (sy + 0.5) / SS) / size, opts);
        r += c[0] * c[3]; g += c[1] * c[3]; b += c[2] * c[3]; a += c[3];
      }
      const o = py * (size * 4 + 1) + 1 + px * 4;
      raw[o] = a ? Math.round(r / a) : 0;
      raw[o + 1] = a ? Math.round(g / a) : 0;
      raw[o + 2] = a ? Math.round(b / a) : 0;
      raw[o + 3] = Math.round(a / (SS * SS));
    }
  }
  return png(size, size, raw);
}

const CRC = new Int32Array(256).map((_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c;
});
function crc32(buf) {
  let c = -1;
  for (const byte of buf) c = CRC[(c ^ byte) & 0xff] ^ (c >>> 8);
  return (c ^ -1) >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(td));
  return Buffer.concat([len, td, crc]);
}
function png(w, h, raw) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8; ihdr[9] = 6; ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

mkdirSync('public/icons', { recursive: true });
writeFileSync('public/icons/icon-192.png', render(192, { maskable: false }));
writeFileSync('public/icons/icon-512.png', render(512, { maskable: false }));
writeFileSync('public/icons/maskable-512.png', render(512, { maskable: true }));

const pts = (p) => p.map(([x, y]) => `${(x * 100).toFixed(1)},${(y * 100).toFixed(1)}`).join(' ');
writeFileSync('public/favicon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
<rect x="4" y="4" width="92" height="92" rx="20" fill="rgb(${BG})"/>
<path fill-rule="evenodd" fill="#fff" d="M${pts(OUTER)}Z M${pts(HOLE)}Z"/>
<circle cx="${DOT.x * 100}" cy="${DOT.y * 100}" r="${DOT.r * 100}" fill="rgb(${ACCENT})"/>
</svg>
`);
console.log('Icons written to public/');
