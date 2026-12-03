import { Eraser, Pencil, Trash2, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';

const COLORS = ['ink', '#2563eb', '#dc2626', '#16a34a'];

/**
 * Rough-work pad for the stylus. Once a pen is detected, finger/palm touches are ignored
 * so she can rest her hand on the screen while writing.
 */
export function Scratchpad({ resetKey, onClose }: { resetKey: string | number; onClose: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [tool, setTool] = useState<'pen' | 'eraser'>('pen');
  const [color, setColor] = useState(COLORS[0]);
  const drawing = useRef(false);
  const last = useRef<{ x: number; y: number } | null>(null);
  const penSeen = useRef(false);

  const resize = useCallback(() => {
    const c = canvasRef.current;
    if (!c) return;
    const dpr = window.devicePixelRatio || 1;
    const w = Math.round(c.clientWidth * dpr), h = Math.round(c.clientHeight * dpr);
    if (c.width === w && c.height === h) return;
    const copy = document.createElement('canvas');
    copy.width = c.width;
    copy.height = c.height;
    if (c.width && c.height) copy.getContext('2d')!.drawImage(c, 0, 0);
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d')!;
    if (copy.width && copy.height) ctx.drawImage(copy, 0, 0);
  }, []);

  useEffect(() => {
    resize();
    const ro = new ResizeObserver(resize);
    if (canvasRef.current) ro.observe(canvasRef.current);
    return () => ro.disconnect();
  }, [resize]);

  const clear = () => {
    const c = canvasRef.current;
    if (c) c.getContext('2d')!.clearRect(0, 0, c.width, c.height);
  };
  useEffect(clear, [resetKey]);

  const pos = (e: PointerEvent | React.PointerEvent) => {
    const c = canvasRef.current!;
    const r = c.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    return { x: (e.clientX - r.left) * dpr, y: (e.clientY - r.top) * dpr };
  };

  const strokeTo = (e: PointerEvent) => {
    const c = canvasRef.current!;
    const ctx = c.getContext('2d')!;
    const p = pos(e);
    const dpr = window.devicePixelRatio || 1;
    const ink = color === 'ink' ? getComputedStyle(document.documentElement).getPropertyValue('--ink').trim() || '#1d2333' : color;
    ctx.globalCompositeOperation = tool === 'eraser' ? 'destination-out' : 'source-over';
    ctx.strokeStyle = ink;
    const pressure = e.pointerType === 'pen' && e.pressure > 0 ? e.pressure : 0.5;
    ctx.lineWidth = (tool === 'eraser' ? 26 : 1.6 + pressure * 2.6) * dpr;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    const l = last.current ?? p;
    ctx.moveTo(l.x, l.y);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    last.current = p;
  };

  const ignore = (e: React.PointerEvent) => {
    if (e.pointerType === 'pen') penSeen.current = true;
    return penSeen.current && e.pointerType === 'touch';
  };

  return (
    <div className="card pad">
      <div className="tools">
        <button className={`btn small ${tool === 'pen' ? 'primary' : ''}`} onClick={() => setTool('pen')} aria-label="Pen"><Pencil size={16} /></button>
        <button className={`btn small ${tool === 'eraser' ? 'primary' : ''}`} onClick={() => setTool('eraser')} aria-label="Eraser"><Eraser size={16} /></button>
        {COLORS.map((c) => (
          <span key={c} role="button" aria-label={`Colour ${c}`} className={`dot ${color === c && tool === 'pen' ? 'on' : ''}`}
            style={{ background: c === 'ink' ? 'var(--ink)' : c }} onClick={() => { setColor(c); setTool('pen'); }} />
        ))}
        <span className="spacer" />
        <button className="btn small" onClick={clear}><Trash2 size={16} /> Clear</button>
        <button className="btn small ghost" onClick={onClose} aria-label="Close rough work"><X size={18} /></button>
      </div>
      <canvas
        ref={canvasRef}
        onPointerDown={(e) => {
          if (ignore(e)) return;
          (e.target as HTMLElement).setPointerCapture(e.pointerId);
          drawing.current = true;
          last.current = pos(e);
          strokeTo(e.nativeEvent);
        }}
        onPointerMove={(e) => {
          if (!drawing.current || ignore(e)) return;
          const evs = (e.nativeEvent as PointerEvent).getCoalescedEvents?.() ?? [e.nativeEvent];
          for (const ev of evs) strokeTo(ev);
        }}
        onPointerUp={() => { drawing.current = false; last.current = null; }}
        onPointerCancel={() => { drawing.current = false; last.current = null; }}
      />
      <p className="small muted" style={{ margin: '6px 2px 0' }}>Rough work — use your stylus or finger. It clears for each new question.</p>
    </div>
  );
}
