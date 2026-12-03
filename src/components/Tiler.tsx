import { useRef, useState } from 'react';

type P = { x: number; y: number };

const RAW: Record<string, P[]> = {
  Square: [{ x: -50, y: -50 }, { x: 50, y: -50 }, { x: 50, y: 50 }, { x: -50, y: 50 }],
  Kite: [{ x: 0, y: -70 }, { x: 45, y: -10 }, { x: 0, y: 60 }, { x: -45, y: -10 }],
  Trapezium: [{ x: -30, y: -40 }, { x: 40, y: -40 }, { x: 70, y: 40 }, { x: -60, y: 40 }],
  Parallelogram: [{ x: -40, y: -35 }, { x: 60, y: -35 }, { x: 40, y: 35 }, { x: -60, y: 35 }],
  Odd: [{ x: -55, y: -30 }, { x: 35, y: -60 }, { x: 60, y: 45 }, { x: -30, y: 30 }],
};
const PRESETS: Record<string, P[]> = Object.fromEntries(Object.entries(RAW).map(([k, v]) => [k, v.map((p) => ({ x: p.x * 1.5, y: p.y * 1.5 }))]));

const sub = (a: P, b: P) => ({ x: a.x - b.x, y: a.y - b.y });
const add = (a: P, b: P) => ({ x: a.x + b.x, y: a.y + b.y });
const cross = (a: P, b: P) => a.x * b.y - a.y * b.x;
const dot = (a: P, b: P) => a.x * b.x + a.y * b.y;

function segsCross(p1: P, p2: P, p3: P, p4: P) {
  const d1 = cross(sub(p4, p3), sub(p1, p3));
  const d2 = cross(sub(p4, p3), sub(p2, p3));
  const d3 = cross(sub(p2, p1), sub(p3, p1));
  const d4 = cross(sub(p2, p1), sub(p4, p1));
  return d1 * d2 < 0 && d3 * d4 < 0;
}

function angles(q: P[]) {
  const area = q.reduce((s, p, i) => s + cross(p, q[(i + 1) % 4]), 0);
  const sgn = Math.sign(area) || 1;
  return q.map((p, i) => {
    const prev = q[(i + 3) % 4], next = q[(i + 1) % 4];
    const e1 = sub(p, prev), e2 = sub(next, p);
    const turn = Math.atan2(cross(e1, e2), dot(e1, e2));
    return ((Math.PI - sgn * turn) * 180) / Math.PI;
  });
}

const COLORS = ['#a5b4fc', '#fcd34d'];
const ANGLE_COLORS = ['#ef4444', '#22c55e', '#3b82f6', '#a855f7'];

/**
 * Any quadrilateral tiles the plane: the shape Q and its half-turn copy (B + C − Q),
 * repeated using the two diagonals D − B and A − C as the "steps".
 */
export function Tiler() {
  const [quad, setQuad] = useState<P[]>(PRESETS.Odd);
  const [drag, setDrag] = useState<number | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const W = 640, H = 420, C = { x: W / 2, y: H / 2 };

  const [A, B, Cc, D] = quad;
  const u = sub(D, B), v = sub(A, Cc);
  const bad = segsCross(A, B, Cc, D) || segsCross(B, Cc, D, A) || Math.abs(cross(u, v)) < 200;
  const angs = angles(quad);
  const rounded = angs.slice(0, 3).map(Math.round);
  rounded.push(360 - rounded.reduce((a, b) => a + b, 0));

  const tiles: { pts: P[]; kind: number }[] = [];
  if (!bad) {
    for (let i = -12; i <= 12; i++)
      for (let j = -12; j <= 12; j++) {
        const t = add({ x: u.x * i, y: u.y * i }, { x: v.x * j, y: v.y * j });
        if (Math.abs(t.x) > W + 200 || Math.abs(t.y) > H + 200) continue;
        tiles.push({ pts: quad.map((p) => add(p, t)), kind: 0 });
        tiles.push({ pts: quad.map((p) => add(sub(add(B, Cc), p), t)), kind: 1 });
      }
  }

  const toLocal = (e: React.PointerEvent) => {
    const r = svgRef.current!.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * W - C.x, y: ((e.clientY - r.top) / r.height) * H - C.y };
  };

  const poly = (pts: P[]) => pts.map((p) => `${p.x + C.x},${p.y + C.y}`).join(' ');
  const labels = ['a', 'b', 'c', 'd'];
  const centroid = quad.reduce((s, p) => ({ x: s.x + p.x / 4, y: s.y + p.y / 4 }), { x: 0, y: 0 });

  return (
    <div className="card">
      <div className="row" style={{ marginBottom: 10 }}>
        <strong>Quadrilateral tiler</strong>
        <span className="muted small">Drag the round handles to change the shape.</span>
        <span className="spacer" />
        {Object.keys(PRESETS).map((k) => (
          <button key={k} className="btn small" onClick={() => setQuad(PRESETS[k])}>{k}</button>
        ))}
      </div>
      <svg
        ref={svgRef}
        viewBox={`0 0 ${W} ${H}`}
        style={{ width: '100%', height: 'auto', touchAction: 'none', borderRadius: 12, background: 'var(--surface-2)', display: 'block' }}
        onPointerMove={(e) => {
          if (drag === null) return;
          const p = toLocal(e);
          const clamp = (x: number, m: number) => Math.max(-m, Math.min(m, x));
          setQuad((q) => q.map((pt, i) => (i === drag ? { x: clamp(p.x, 190), y: clamp(p.y, 180) } : pt)));
        }}
        onPointerUp={() => setDrag(null)}
        onPointerLeave={() => setDrag(null)}
      >
        {tiles.map((t, i) => (
          <polygon key={i} points={poly(t.pts)} fill={COLORS[t.kind]} stroke="#334155" strokeWidth={1.2} opacity={0.9} />
        ))}
        <polygon points={poly(quad)} fill="none" stroke="#111827" strokeWidth={3.5} />
        {!bad && quad.map((p, i) => {
          const toward = sub(centroid, p);
          const len = Math.hypot(toward.x, toward.y) || 1;
          const lp = add(p, { x: (toward.x / len) * 22, y: (toward.y / len) * 22 });
          return (
            <text key={'l' + i} x={lp.x + C.x} y={lp.y + C.y + 5} textAnchor="middle" fontSize="15" fontWeight="800" fill={ANGLE_COLORS[i]}>{labels[i]}</text>
          );
        })}
        {quad.map((p, i) => (
          <circle key={i} cx={p.x + C.x} cy={p.y + C.y} r={13} fill={ANGLE_COLORS[i]} stroke="#fff" strokeWidth={3}
            style={{ cursor: 'grab' }}
            onPointerDown={(e) => { (e.target as Element).setPointerCapture?.(e.pointerId); setDrag(i); }} />
        ))}
      </svg>
      {bad ? (
        <p className="feedback bad" style={{ marginTop: 10 }}>The sides are crossing over (or the shape is too flat). Drag a corner back to make a proper quadrilateral.</p>
      ) : (
        <p style={{ marginTop: 10 }}>
          {labels.map((l, i) => (
            <span key={l} style={{ color: ANGLE_COLORS[i], fontWeight: 800, marginRight: 12 }}>{l} = {rounded[i]}°</span>
          ))}
          <span>→ a + b + c + d = <strong>360°</strong></span>
        </p>
      )}
    </div>
  );
}
