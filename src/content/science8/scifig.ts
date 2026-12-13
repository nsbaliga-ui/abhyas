// Small SVG diagrams for the science lessons and questions.
// Text uses currentColor so the drawings work in light and dark mode.

const f = (v: number) => Math.round(v * 10) / 10;
const rad = (d: number) => (d * Math.PI) / 180;
const svg = (w: number, h: number, body: string) =>
  `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
const halo = 'style="stroke:var(--surface,#fff)" stroke-width="4" paint-order="stroke"';
const text = (x: number, y: number, s: string, o: { anchor?: string; size?: number; bold?: boolean; fill?: string } = {}) =>
  `<text x="${f(x)}" y="${f(y)}" text-anchor="${o.anchor ?? 'middle'}" font-size="${o.size ?? 13}"${o.bold ? ' font-weight="700"' : ''} fill="${o.fill ?? 'currentColor'}" ${halo}>${s}</text>`;
const letter = (x: number, y: number, s: string) =>
  `<circle cx="${f(x)}" cy="${f(y)}" r="11" fill="var(--primary,#4f46e5)" stroke="none"/><text x="${f(x)}" y="${f(y + 4.5)}" text-anchor="middle" font-size="13" font-weight="700" fill="#fff" stroke="none">${s}</text>`;

/** A filled arrow head at a point along the line from (x1,y1) to (x2,y2). */
function head(x1: number, y1: number, x2: number, y2: number, at = 0.55, colour = 'currentColor', size = 9) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const x = x1 + (x2 - x1) * at, y = y1 + (y2 - y1) * at;
  const p = (d: number, s: number) => `${f(x + s * Math.cos(a + d))},${f(y + s * Math.sin(a + d))}`;
  return `<polygon points="${f(x + size * 0.6 * Math.cos(a))},${f(y + size * 0.6 * Math.sin(a))} ${p(Math.PI * 0.82, size)} ${p(-Math.PI * 0.82, size)}" fill="${colour}" stroke="none"/>`;
}
const ray = (x1: number, y1: number, x2: number, y2: number, colour = '#dc2626', at = 0.55, width = 3) =>
  `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${colour}" stroke-width="${width}"/>` + head(x1, y1, x2, y2, at, colour);
const dashed = (x1: number, y1: number, x2: number, y2: number) =>
  `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke-width="1.5" stroke-dasharray="6 5"/>`;

// ============================== LIGHT ==============================

export interface MirrorOpts {
  /** angle of incidence in degrees (from the normal) */
  i: number;
  /** show A–D letters instead of names (for "label the diagram") */
  letters?: boolean;
  /** show the angle values (default true) */
  values?: boolean;
  /** label the angles i and r */
  angles?: boolean;
}

/** A ray reflecting off a plane mirror, with the normal. */
export function mirror(o: MirrorOpts): string {
  const W = 320, H = 205, P = { x: 160, y: 168 }, L = 135, r = 36;
  const s = Math.sin(rad(o.i)), c = Math.cos(rad(o.i));
  const A = { x: P.x - L * s, y: P.y - L * c }, B = { x: P.x + L * s, y: P.y - L * c };
  let b = '';
  // mirror with hatching behind it
  b += `<line x1="40" y1="${P.y}" x2="280" y2="${P.y}" stroke-width="4"/>`;
  for (let x = 46; x < 280; x += 14) b += `<line x1="${x}" y1="${P.y + 2}" x2="${x - 9}" y2="${P.y + 13}" stroke-width="1.3" opacity="0.6"/>`;
  b += dashed(P.x, P.y, P.x, P.y - 150);
  b += ray(A.x, A.y, P.x, P.y) + ray(P.x, P.y, B.x, B.y);
  if (o.angles !== false) {
    const a1 = { x: P.x - r * s, y: P.y - r * c }, a2 = { x: P.x + r * s, y: P.y - r * c };
    b += `<path d="M${P.x} ${P.y - r} A${r} ${r} 0 0 0 ${f(a1.x)} ${f(a1.y)}" stroke-width="1.6"/>`;
    b += `<path d="M${P.x} ${P.y - r} A${r} ${r} 0 0 1 ${f(a2.x)} ${f(a2.y)}" stroke-width="1.6"/>`;
    const lr = r + 16, s2 = Math.sin(rad(o.i / 2)), c2 = Math.cos(rad(o.i / 2));
    const vi = o.values === false ? 'i' : `${o.i}°`, vr = o.values === false ? 'r' : `${o.i}°`;
    b += text(P.x - lr * s2, P.y - lr * c2 + 4, vi, { size: 12, bold: true });
    b += text(P.x + lr * s2, P.y - lr * c2 + 4, vr, { size: 12, bold: true });
  }
  if (o.letters) {
    b += letter((A.x + P.x) / 2 - 16, (A.y + P.y) / 2 - 4, 'A');
    b += letter((B.x + P.x) / 2 + 16, (B.y + P.y) / 2 - 4, 'B');
    b += letter(P.x + 14, P.y - 140, 'C');
    b += letter(262, P.y - 16, 'D');
  } else {
    b += text((A.x + P.x) / 2 - 10, (A.y + P.y) / 2 - 10, 'incident ray', { anchor: 'end', size: 12 });
    b += text((B.x + P.x) / 2 + 10, (B.y + P.y) / 2 - 10, 'reflected ray', { anchor: 'start', size: 12 });
    b += text(P.x + 6, P.y - 140, 'normal', { anchor: 'start', size: 12 });
    b += text(275, P.y + 30, 'mirror', { anchor: 'end', size: 12 });
  }
  return svg(W, H, b);
}

/** A ray passing through a rectangular glass block. */
export function glassBlock(o: { i?: number; letters?: boolean } = {}): string {
  const i = o.i ?? 45, W = 320, H = 250;
  const top = 80, bot = 170, P = { x: 130, y: top };
  const rr = Math.asin(Math.sin(rad(i)) / 1.5);
  const Q = { x: P.x + (bot - top) * Math.tan(rr), y: bot };
  const s = Math.sin(rad(i)), c = Math.cos(rad(i));
  const A = { x: P.x - 85 * s, y: P.y - 85 * c }, E = { x: Q.x + 85 * s, y: Q.y + 85 * c };
  let b = `<rect x="60" y="${top}" width="200" height="${bot - top}" rx="3" fill="#38bdf8" fill-opacity="0.18" stroke-width="2"/>`;
  b += dashed(P.x, top - 55, P.x, top + 45) + dashed(Q.x, bot - 45, Q.x, bot + 55);
  b += ray(A.x, A.y, P.x, P.y) + ray(P.x, P.y, Q.x, Q.y) + ray(Q.x, Q.y, E.x, E.y);
  if (o.letters) {
    b += letter((A.x + P.x) / 2 - 16, (A.y + P.y) / 2, 'A');
    b += letter((P.x + Q.x) / 2 + 18, (P.y + Q.y) / 2, 'B');
    b += letter((Q.x + E.x) / 2 + 18, (Q.y + E.y) / 2 - 4, 'C');
    b += letter(P.x + 14, top - 48, 'D');
  } else {
    b += text(250, top + 20, 'glass', { anchor: 'end', size: 12 });
    b += text(300, top - 10, 'air', { anchor: 'end', size: 12 });
    b += text(300, bot + 22, 'air', { anchor: 'end', size: 12 });
    b += text(P.x + 6, top - 44, 'normal', { anchor: 'start', size: 12 });
    b += text((P.x + Q.x) / 2 + 12, (P.y + Q.y) / 2 + 4, 'bends towards normal', { anchor: 'start', size: 11 });
    b += text(Q.x + 12, bot + 50, 'bends away from normal', { anchor: 'start', size: 11 });
  }
  return svg(W, H, b);
}

export const SPECTRUM: { name: string; hex: string }[] = [
  { name: 'red', hex: '#ef4444' },
  { name: 'orange', hex: '#f97316' },
  { name: 'yellow', hex: '#eab308' },
  { name: 'green', hex: '#22c55e' },
  { name: 'blue', hex: '#3b82f6' },
  { name: 'indigo', hex: '#4f46e5' },
  { name: 'violet', hex: '#a855f7' },
];

/** White light split into a spectrum by a prism. */
export function prism(o: { names?: boolean } = {}): string {
  const W = 340, H = 200;
  let b = `<polygon points="150,25 85,165 215,165" fill="#38bdf8" fill-opacity="0.18" stroke-width="2"/>`;
  b += ray(10, 125, 113, 104, 'currentColor', 0.5, 3);
  b += text(14, 148, 'white light', { anchor: 'start', size: 12 });
  // inside the prism: a narrow fan
  SPECTRUM.forEach((c, k) => {
    const ey = 92 + k * 3.2;
    b += `<line x1="113" y1="104" x2="${f(182)}" y2="${f(ey)}" stroke="${c.hex}" stroke-width="2"/>`;
    const sy = 52 + k * 17;
    b += `<line x1="182" y1="${f(ey)}" x2="300" y2="${sy}" stroke="${c.hex}" stroke-width="3"/>`;
    if (o.names !== false) b += text(306, sy + 4, c.name, { anchor: 'start', size: 11, fill: c.hex });
  });
  b += `<line x1="301" y1="40" x2="301" y2="165" stroke-width="3" opacity="0.5"/>`;
  b += text(150, 188, 'prism', { size: 12 });
  return svg(W + 50, H, b);
}

/** White light through one or two coloured filters. */
export function filters(cols: { name: string; hex: string }[], out: { name: string; hex: string } | null): string {
  const W = 120 + cols.length * 110, H = 110;
  let b = '';
  let x = 10;
  b += ray(x, 55, x + 60, 55, 'currentColor', 0.6);
  b += text(x + 30, 40, 'white', { size: 12 });
  x += 60;
  cols.forEach((c, k) => {
    b += `<rect x="${x}" y="20" width="18" height="70" rx="3" fill="${c.hex}" fill-opacity="0.75" stroke-width="1.5"/>`;
    b += text(x + 9, 106, `${c.name} filter`, { size: 11 });
    x += 18;
    const last = k === cols.length - 1;
    const colour = last ? (out ? out.hex : 'none') : c.hex;
    if (!last || out) b += ray(x, 55, x + 70, 55, colour, 0.6);
    else b += text(x + 35, 59, 'no light', { size: 12, bold: true });
    x += 70;
  });
  if (out) b += text(x - 20, 40, '?', { size: 15, bold: true });
  return svg(W, H, b);
}

/** Three overlapping circles of red, green and blue light. */
export function lightMix(o: { hide?: boolean } = {}): string {
  const W = 260, H = 230;
  let b = `<rect x="0" y="0" width="${W}" height="${H}" rx="10" fill="#0b0d14" stroke="none"/>`;
  b += `<g style="mix-blend-mode:screen;isolation:isolate">`;
  b += `<circle cx="100" cy="90" r="62" fill="#ff0000" stroke="none" style="mix-blend-mode:screen"/>`;
  b += `<circle cx="160" cy="90" r="62" fill="#00ff00" stroke="none" style="mix-blend-mode:screen"/>`;
  b += `<circle cx="130" cy="142" r="62" fill="#0000ff" stroke="none" style="mix-blend-mode:screen"/>`;
  b += `</g>`;
  const t = (x: number, y: number, s: string, fill = '#fff') => `<text x="${x}" y="${y}" text-anchor="middle" font-size="12" font-weight="700" fill="${fill}" stroke="none">${s}</text>`;
  b += t(78, 70, 'red') + t(182, 70, 'green') + t(130, 185, 'blue');
  if (!o.hide) b += t(130, 70, 'yellow', '#000') + t(88, 140, 'magenta') + t(172, 140, 'cyan', '#000') + t(130, 112, 'white', '#000');
  return svg(W, H, b);
}

// ============================== SPACE ==============================

export function galaxies(o: { letters?: boolean } = {}): string {
  const W = 360, H = 150;
  let b = '';
  // spiral: centre + two arms
  const cx = 60, cy = 65;
  b += `<ellipse cx="${cx}" cy="${cy}" rx="12" ry="9" fill="#facc15" stroke="none"/>`;
  for (const sgn of [1, -1]) {
    let d = '';
    for (let t = 0; t <= 3.6; t += 0.15) {
      const rr = 9 + t * 11, a = sgn * 0 + t + (sgn === -1 ? Math.PI : 0);
      d += `${d ? 'L' : 'M'}${f(cx + rr * Math.cos(a))} ${f(cy + rr * 0.62 * Math.sin(a))} `;
    }
    b += `<path d="${d}" stroke="#93c5fd" stroke-width="5" opacity="0.85"/>`;
  }
  // elliptical
  b += `<ellipse cx="180" cy="65" rx="46" ry="30" fill="#fde68a" fill-opacity="0.35" stroke="none"/><ellipse cx="180" cy="65" rx="28" ry="18" fill="#fde68a" fill-opacity="0.55" stroke="none"/><ellipse cx="180" cy="65" rx="11" ry="7" fill="#facc15" stroke="none"/>`;
  // irregular: scattered clumps
  const pts = [[285, 45], [300, 60], [318, 50], [292, 78], [312, 85], [330, 70], [275, 68], [305, 35], [322, 98], [284, 92]];
  pts.forEach(([x, y], k) => (b += `<circle cx="${x}" cy="${y}" r="${3 + (k % 3) * 2}" fill="#c4b5fd" fill-opacity="0.8" stroke="none"/>`));
  if (o.letters) b += letter(60, 130, 'A') + letter(180, 130, 'B') + letter(300, 130, 'C');
  else b += text(60, 132, 'spiral', { size: 12, bold: true }) + text(180, 132, 'elliptical', { size: 12, bold: true }) + text(300, 132, 'irregular', { size: 12, bold: true });
  return svg(W, H, b);
}

/** Meteoroid in space → meteor in the atmosphere → meteorite on the ground. */
export function meteor(o: { letters?: boolean } = {}): string {
  const W = 340, H = 230;
  let b = '';
  b += `<path d="M0 120 Q170 95 340 120 L340 190 L0 190 Z" fill="#38bdf8" fill-opacity="0.16" stroke="none"/>`;
  b += `<path d="M0 190 Q170 178 340 190 L340 230 L0 230 Z" fill="#a16207" fill-opacity="0.35" stroke="none"/>`;
  b += text(330, 112, 'atmosphere', { anchor: 'end', size: 11 });
  b += text(330, 50, 'space', { anchor: 'end', size: 11 });
  b += text(330, 222, 'ground', { anchor: 'end', size: 11 });
  // rock in space
  b += `<path d="M44 34 l12 -6 l10 8 l-2 12 l-12 4 l-9 -7 z" fill="#78716c" stroke-width="1.5"/>`;
  b += `<line x1="72" y1="56" x2="120" y2="96" stroke-width="1.5" stroke-dasharray="4 5"/>`;
  // glowing streak
  b += `<line x1="130" y1="108" x2="205" y2="168" stroke="#f97316" stroke-width="7" opacity="0.45"/><line x1="130" y1="108" x2="205" y2="168" stroke="#facc15" stroke-width="3"/>`;
  // meteorite on the ground
  b += `<path d="M232 196 l7 -5 l8 3 l1 7 l-9 3 l-7 -3 z" fill="#57534e" stroke-width="1.5"/>`;
  if (o.letters) b += letter(55, 70, 'A') + letter(150, 158, 'B') + letter(245, 175, 'C');
  else
    b += text(78, 30, 'meteoroid', { anchor: 'start', size: 12, bold: true }) +
      text(118, 162, 'meteor', { size: 12, bold: true }) + text(118, 177, '(streak of light)', { size: 10 }) +
      text(255, 186, 'meteorite', { anchor: 'start', size: 12, bold: true });
  return svg(W, H, b);
}

/** The Sun, the asteroid belt between Mars and Jupiter. */
export function asteroidBelt(): string {
  const W = 340, H = 170, cx = 30, cy = 85;
  let b = `<circle cx="${cx}" cy="${cy}" r="22" fill="#facc15" stroke="none"/>` + text(cx, cy + 40, 'Sun', { size: 11 });
  const orbit = (rx: number) => `<path d="M${cx + rx * Math.cos(-0.5)} ${f(cy + rx * Math.sin(-0.5))} A${rx} ${rx} 0 0 1 ${f(cx + rx * Math.cos(0.5))} ${f(cy + rx * Math.sin(0.5))}" stroke-width="1" opacity="0.4"/>`;
  const planets: [string, number, number, string][] = [['Earth', 95, 6, '#3b82f6'], ['Mars', 140, 5, '#ef4444'], ['Jupiter', 280, 14, '#d97706']];
  for (const [name, rx, r, col] of planets) {
    b += orbit(rx) + `<circle cx="${cx + rx}" cy="${cy}" r="${r}" fill="${col}" stroke="none"/>` + text(cx + rx, cy + r + 16, name, { size: 11 });
  }
  // the belt: lots of small rocks between Mars (140) and Jupiter (280)
  let seed = 5;
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  for (let k = 0; k < 70; k++) {
    const rr = 175 + rnd() * 50, a = -0.42 + rnd() * 0.84;
    b += `<circle cx="${f(cx + rr * Math.cos(a))}" cy="${f(cy + rr * Math.sin(a))}" r="${f(1 + rnd() * 1.8)}" fill="#a8a29e" stroke="none"/>`;
  }
  b += text(cx + 200, 18, 'asteroid belt', { size: 12, bold: true });
  return svg(W, H, b);
}

// ============================== ECOSYSTEMS ==============================

const boxW = (s: string) => Math.max(56, s.length * 7.2 + 18);

/** A food chain drawn left to right: food → eater. */
export function chain(names: string[], o: { highlight?: number; values?: string[] } = {}): string {
  if (names.length >= 4 && !o.values) return chainUp(names, o.highlight);
  const gap = 34, H = o.values ? 78 : 56;
  const widths = names.map(boxW);
  const W = widths.reduce((a, b) => a + b, 0) + gap * (names.length - 1) + 8;
  let x = 4, b = '';
  names.forEach((nm, k) => {
    const w = widths[k];
    b += `<rect x="${x}" y="12" width="${f(w)}" height="32" rx="8" stroke-width="2" ${k === o.highlight ? 'fill="var(--primary-soft,#e8e7fd)"' : 'fill="var(--surface,#fff)"'}/>`;
    b += `<text x="${f(x + w / 2)}" y="33" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor" stroke="none">${nm}</text>`;
    if (o.values) b += `<text x="${f(x + w / 2)}" y="64" text-anchor="middle" font-size="11.5" fill="currentColor" stroke="none">${o.values[k]}</text>`;
    if (k < names.length - 1) b += ray(x + w + 4, 28, x + w + gap - 4, 28, 'currentColor', 0.75, 2);
    x += w + gap;
  });
  return svg(f(W), H, b);
}

export interface WebNode { id: string; name: string; x: number; y: number }

/** A long food chain drawn bottom (producer) to top, so it stays readable on a phone. */
function chainUp(names: string[], highlight?: number): string {
  const w = Math.max(...names.map(boxW)) + 10, rowH = 58, W = w + 8, H = names.length * rowH - 16;
  let b = '';
  names.forEach((nm, k) => {
    const y = H - 34 - k * rowH;
    b += `<rect x="4" y="${y}" width="${f(w)}" height="32" rx="8" stroke-width="2" fill="${k === highlight ? 'var(--primary-soft,#e8e7fd)' : 'var(--surface,#fff)'}"/>`;
    b += `<text x="${f(4 + w / 2)}" y="${y + 21}" text-anchor="middle" font-size="13.5" font-weight="600" fill="currentColor" stroke="none">${nm}</text>`;
    if (k < names.length - 1) b += ray(4 + w / 2, y - 3, 4 + w / 2, y - rowH + 37, 'currentColor', 0.8, 2);
  });
  return svg(f(W), H, b);
}

/** A food web: arrows go from the food to the animal that eats it. */
export function web(nodes: WebNode[], eats: [string, string][], o: { highlight?: string } = {}): string {
  const W = Math.max(...nodes.map((n) => n.x)) + 70, H = Math.max(...nodes.map((n) => n.y)) + 26;
  const by = new Map(nodes.map((n) => [n.id, n]));
  let b = '';
  for (const [food, eater] of eats) {
    const a = by.get(food)!, z = by.get(eater)!;
    const dx = z.x - a.x, dy = z.y - a.y, d = Math.hypot(dx, dy);
    const sa = 16 / d, sz = 1 - 18 / d;
    b += `<line x1="${f(a.x + dx * sa)}" y1="${f(a.y + dy * sa)}" x2="${f(a.x + dx * sz)}" y2="${f(a.y + dy * sz)}" stroke-width="1.6" opacity="0.75"/>`;
    b += head(a.x, a.y, z.x, z.y, sz - 0.02, 'currentColor', 7);
  }
  for (const n of nodes) {
    const w = boxW(n.name) - 8;
    b += `<rect x="${f(n.x - w / 2)}" y="${n.y - 13}" width="${f(w)}" height="26" rx="7" stroke-width="1.6" fill="${n.id === o.highlight ? 'var(--primary-soft,#e8e7fd)' : 'var(--surface,#fff)'}"/>`;
    b += `<text x="${n.x}" y="${n.y + 4.5}" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor" stroke="none">${n.name}</text>`;
  }
  return svg(W, H, b);
}

/** Toxin building up along a food chain: dots per organism. */
export function toxinChain(levels: { name: string; count: string; dose: number }[]): string {
  const rowH = 44, W = 330, H = levels.length * rowH + 16;
  let b = '';
  levels.slice().reverse().forEach((lv, k) => {
    const y = 8 + k * rowH;
    const w = 60 + (levels.length - 1 - k) * 52;
    b += `<rect x="${f(165 - w / 2)}" y="${y}" width="${f(w)}" height="${rowH - 8}" rx="6" fill="#22c55e" fill-opacity="${0.12 + 0.06 * k}" stroke-width="1.5"/>`;
    b += `<text x="${165}" y="${y + 15}" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor" stroke="none">${lv.name}</text>`;
    b += `<text x="${165}" y="${y + 30}" text-anchor="middle" font-size="11" fill="currentColor" stroke="none">${lv.count}</text>`;
    const dots = Math.min(lv.dose, 12);
    for (let d = 0; d < dots; d++) b += `<circle cx="${f(165 + w / 2 + 10 + (d % 6) * 9)}" cy="${f(y + 12 + Math.floor(d / 6) * 10)}" r="3.4" fill="#dc2626" stroke="none"/>`;
  });
  return svg(W + 60, H, b);
}

/** Sonoran Desert food web used in 4.1 */
export const DESERT_NODES: WebNode[] = [
  { id: 'plants', name: 'desert plants', x: 175, y: 230 },
  { id: 'grasshopper', name: 'grasshopper', x: 55, y: 165 },
  { id: 'krat', name: 'kangaroo rat', x: 175, y: 165 },
  { id: 'jack', name: 'jackrabbit', x: 300, y: 165 },
  { id: 'scorpion', name: 'scorpion', x: 55, y: 100 },
  { id: 'snake', name: 'rattlesnake', x: 175, y: 100 },
  { id: 'owl', name: 'elf owl', x: 55, y: 30 },
  { id: 'roadrunner', name: 'roadrunner', x: 175, y: 30 },
  { id: 'hawk', name: 'hawk', x: 300, y: 95 },
  { id: 'coyote', name: 'coyote', x: 300, y: 25 },
];
export const DESERT_EATS: [string, string][] = [
  ['plants', 'grasshopper'], ['plants', 'krat'], ['plants', 'jack'],
  ['grasshopper', 'scorpion'], ['grasshopper', 'owl'], ['grasshopper', 'roadrunner'],
  ['scorpion', 'owl'], ['scorpion', 'roadrunner'],
  ['krat', 'snake'], ['krat', 'coyote'],
  ['jack', 'coyote'], ['jack', 'hawk'],
  ['snake', 'hawk'], ['snake', 'roadrunner'],
  ['roadrunner', 'coyote'],
];
export const desertWeb = (highlight?: string) => web(DESERT_NODES, DESERT_EATS, { highlight });
