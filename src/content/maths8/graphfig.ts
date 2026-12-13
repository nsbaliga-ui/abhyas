// Coordinate-grid figures for Unit 11 (Graphs). Drawn in SVG with currentColor so they work in light and dark mode.

export const LINE_COLOURS = ['#4f46e5', '#db2777', '#059669', '#d97706'];

export interface PlotOpts {
  /** [min, max, step] in data units */
  x: [number, number, number];
  y: [number, number, number];
  /** Pixel width of the plotting area (default 300) */
  w?: number;
  /** Pixel height; default keeps x and y units the same size (good for maths grids) */
  h?: number;
  /** Straight lines y = m x + c */
  lines?: { m: number; c: number; label?: string }[];
  /** Vertical / horizontal lines */
  vlines?: { x: number; label?: string }[];
  hlines?: { y: number; label?: string }[];
  /** Joined-up graphs (e.g. distance–time) */
  polys?: { pts: [number, number][]; label?: string }[];
  points?: { x: number; y: number; label?: string }[];
  xLabel?: string;
  yLabel?: string;
  /** Show a number every k steps (default 1) */
  labelEvery?: number;
}

const f = (v: number) => Math.round(v * 10) / 10;
const minus = (v: number) => (v < 0 ? `−${Math.abs(v)}` : String(v));

export function plot(o: PlotOpts): string {
  const [x0, x1, xs] = o.x;
  const [y0, y1, ys] = o.y;
  const W = o.w ?? 300;
  const H = o.h ?? Math.round((W * (y1 - y0)) / (x1 - x0));
  const L = o.yLabel ? 52 : 34, T = 14, R = 18, B = o.xLabel ? 44 : 28;
  const px = (x: number) => f(L + ((x - x0) / (x1 - x0)) * W);
  const py = (y: number) => f(T + H - ((y - y0) / (y1 - y0)) * H);
  const every = o.labelEvery ?? 1;
  const txt = (x: number, y: number, s: string, anchor = 'middle', extra = '') =>
    `<text x="${f(x)}" y="${f(y)}" text-anchor="${anchor}" font-size="12" fill="currentColor" stroke="none"${extra}>${s}</text>`;
  let b = '';

  // grid
  b += '<g stroke-width="1" opacity="0.22">';
  for (let x = x0, i = 0; x <= x1 + 1e-9; x += xs, i++) b += `<line x1="${px(x)}" y1="${py(y0)}" x2="${px(x)}" y2="${py(y1)}"/>`;
  for (let y = y0; y <= y1 + 1e-9; y += ys) b += `<line x1="${px(x0)}" y1="${py(y)}" x2="${px(x1)}" y2="${py(y)}"/>`;
  b += '</g>';

  // axes (through 0 when 0 is on the grid)
  const ax = y0 <= 0 && y1 >= 0 ? 0 : y0;
  const ay = x0 <= 0 && x1 >= 0 ? 0 : x0;
  b += `<g stroke-width="2"><line x1="${px(x0)}" y1="${py(ax)}" x2="${px(x1)}" y2="${py(ax)}"/><line x1="${px(ay)}" y1="${py(y0)}" x2="${px(ay)}" y2="${py(y1)}"/></g>`;
  // numbers
  let k = 0;
  for (let x = x0; x <= x1 + 1e-9; x += xs, k++) {
    const v = f(x);
    if (k % every || (v === 0 && ay === 0 && ax === 0)) continue;
    b += txt(px(v), py(ax) + 16, minus(v));
  }
  k = 0;
  for (let y = y0; y <= y1 + 1e-9; y += ys, k++) {
    const v = f(y);
    if (k % every || (v === 0 && ay === 0 && ax === 0)) continue;
    b += txt(px(ay) - 6, py(v) + 4, minus(v), 'end');
  }
  if (ax === 0 && ay === 0) b += txt(px(0) - 6, py(0) + 16, '0', 'end');
  if (o.xLabel) b += txt(L + W / 2, T + H + 38, o.xLabel);
  else if (ax === 0) b += txt(px(x1) + 10, py(0) + 4, 'x', 'start', ' font-style="italic"');
  if (o.yLabel) b += txt(14, T + H / 2, o.yLabel, 'middle', ` transform="rotate(-90 14 ${f(T + H / 2)})"`);
  else if (ay === 0) b += txt(px(0), T - 3, 'y', 'middle', ' font-style="italic"');

  // straight lines, clipped to the grid
  (o.lines ?? []).forEach((ln, i) => {
    const col = LINE_COLOURS[i % LINE_COLOURS.length];
    let a = x0, z = x1;
    if (ln.m !== 0) {
      const xa = (y0 - ln.c) / ln.m, xb = (y1 - ln.c) / ln.m;
      a = Math.max(a, Math.min(xa, xb));
      z = Math.min(z, Math.max(xa, xb));
    } else if (ln.c < y0 || ln.c > y1) return;
    if (a >= z) return;
    b += `<line x1="${px(a)}" y1="${py(ln.m * a + ln.c)}" x2="${px(z)}" y2="${py(ln.m * z + ln.c)}" stroke="${col}" stroke-width="3"/>`;
    if (ln.label) {
      // spread labels of different lines along their lines so they do not sit on top of each other
      const lx = a + (z - a) * (0.82 - 0.3 * (i % 2));
      const X = px(lx), Y = py(ln.m * lx + ln.c);
      const wide = ln.label.length * 7.4;
      const right = X + 8 + wide <= L + W + R; // room on the right?
      const above = ln.m >= 0 ? (right ? 16 : -8) : right ? -8 : 16; // keep the text off the line
      b += `<text x="${f(right ? X + 8 : X - 8)}" y="${f(Y + above)}" text-anchor="${right ? 'start' : 'end'}" font-size="13" font-weight="700" fill="${col}" style="stroke:var(--surface,#fff)" stroke-width="4" paint-order="stroke">${ln.label}</text>`;
    }
  });
  (o.vlines ?? []).forEach((v, i) => {
    const col = LINE_COLOURS[(i + 1) % LINE_COLOURS.length];
    b += `<line x1="${px(v.x)}" y1="${py(y0)}" x2="${px(v.x)}" y2="${py(y1)}" stroke="${col}" stroke-width="3"/>`;
    if (v.label) b += `<text x="${f(px(v.x) + 6)}" y="${f(T + 14)}" font-size="13" font-weight="700" fill="${col}" style="stroke:var(--surface,#fff)" stroke-width="4" paint-order="stroke">${v.label}</text>`;
  });
  (o.hlines ?? []).forEach((v, i) => {
    const col = LINE_COLOURS[(i + 2) % LINE_COLOURS.length];
    b += `<line x1="${px(x0)}" y1="${py(v.y)}" x2="${px(x1)}" y2="${py(v.y)}" stroke="${col}" stroke-width="3"/>`;
    if (v.label) b += `<text x="${f(px(x1) - 4)}" y="${f(py(v.y) - 7)}" text-anchor="end" font-size="13" font-weight="700" fill="${col}" style="stroke:var(--surface,#fff)" stroke-width="4" paint-order="stroke">${v.label}</text>`;
  });
  (o.polys ?? []).forEach((p, i) => {
    const col = LINE_COLOURS[i % LINE_COLOURS.length];
    b += `<polyline points="${p.pts.map(([x, y]) => `${px(x)},${py(y)}`).join(' ')}" stroke="${col}" stroke-width="3" stroke-linejoin="round"/>`;
    if (p.label) {
      const [lx, ly] = p.pts[p.pts.length - 1];
      b += `<text x="${f(px(lx) - 4)}" y="${f(py(ly) - 8)}" text-anchor="end" font-size="13" font-weight="700" fill="${col}" style="stroke:var(--surface,#fff)" stroke-width="4" paint-order="stroke">${p.label}</text>`;
    }
  });
  (o.points ?? []).forEach((p) => {
    b += `<circle cx="${px(p.x)}" cy="${py(p.y)}" r="4.5" fill="currentColor" stroke="none"/>`;
    if (p.label) b += `<text x="${f(px(p.x) + 7)}" y="${f(py(p.y) - 7)}" font-size="13" font-weight="700" fill="currentColor" style="stroke:var(--surface,#fff)" stroke-width="4" paint-order="stroke">${p.label}</text>`;
  });

  const width = L + W + R, height = T + H + B;
  return `<svg viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto" fill="none" stroke="currentColor" stroke-linecap="round">${b}</svg>`;
}

/** A standard maths grid from −5 to 5 (or a custom range) with some lines on it. */
export const grid = (lines: PlotOpts['lines'], extra: Partial<PlotOpts> = {}) =>
  plot({ x: [-5, 5, 1], y: [-5, 5, 1], w: 280, lines, ...extra });
