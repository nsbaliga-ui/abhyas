import { useMemo, useState } from 'react';
import { birthdayInfo, playBirthdaySong, puff } from '../lib/birthday';
import { useAppState } from '../lib/store';

const COLOURS = ['#f59e0b', '#ef4444', '#10b981', '#3b82f6', '#8b5cf6', '#ec4899', '#facc15'];

export function Confetti({ burst = 0, count = 90 }: { burst?: number; count?: number }) {
  const pieces = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        left: Math.random() * 100,
        delay: Math.random() * (burst ? 0.6 : 3),
        dur: 2.8 + Math.random() * 2.5,
        size: 7 + Math.random() * 8,
        colour: COLOURS[i % COLOURS.length],
        round: Math.random() < 0.35,
        drift: (Math.random() - 0.5) * 160,
      })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [burst, count],
  );
  return (
    <div className="confetti" aria-hidden="true" key={burst}>
      {pieces.map((p, i) => (
        <span
          key={i}
          style={{
            left: `${p.left}%`, width: p.size, height: p.round ? p.size : p.size * 0.45, background: p.colour,
            borderRadius: p.round ? '50%' : 2, animationDelay: `${p.delay}s`, animationDuration: `${p.dur}s`,
            ['--drift' as string]: `${p.drift}px`, animationIterationCount: burst ? 1 : 'infinite',
          }}
        />
      ))}
    </div>
  );
}

function Cake({ candles, out, onBlow }: { candles: number; out: boolean[]; onBlow: (i: number) => void }) {
  const w = Math.max(220, candles * 26 + 60);
  const step = (w - 60) / Math.max(1, candles - 1);
  return (
    <svg viewBox={`0 0 ${w} 210`} className="cake" role="img" aria-label="Birthday cake">
      <ellipse cx={w / 2} cy={196} rx={w / 2 - 6} ry={10} fill="#00000014" />
      <rect x={14} y={120} width={w - 28} height={70} rx={14} fill="#f472b6" />
      <rect x={14} y={120} width={w - 28} height={18} rx={9} fill="#fbcfe8" />
      {Array.from({ length: Math.floor((w - 40) / 26) }, (_, i) => (
        <circle key={i} cx={30 + i * 26} cy={162} r={5} fill={COLOURS[i % COLOURS.length]} />
      ))}
      <rect x={34} y={78} width={w - 68} height={46} rx={12} fill="#a78bfa" />
      <path d={`M34 92 q ${(w - 68) / 8} 14 ${(w - 68) / 4} 0 t ${(w - 68) / 4} 0 t ${(w - 68) / 4} 0 t ${(w - 68) / 4} 0`} fill="none" stroke="#ede9fe" strokeWidth={8} strokeLinecap="round" />
      {Array.from({ length: candles }, (_, i) => {
        const x = candles === 1 ? w / 2 : 30 + i * step;
        return (
          <g key={i} onClick={() => onBlow(i)} style={{ cursor: out[i] ? 'default' : 'pointer' }}>
            <rect x={x - 12} y={10} width={24} height={72} fill="transparent" />
            <rect x={x - 4} y={44} width={8} height={36} rx={3} fill={COLOURS[(i + 2) % COLOURS.length]} />
            <line x1={x} y1={44} x2={x} y2={38} stroke="#444" strokeWidth={1.5} />
            {out[i] ? (
              <path className="smoke" d={`M${x} 36 q -6 -8 0 -14 t 0 -14`} fill="none" stroke="#9ca3af" strokeWidth={2} strokeLinecap="round" />
            ) : (
              <g className="flame">
                <ellipse cx={x} cy={28} rx={6} ry={11} fill="#fbbf24" />
                <ellipse cx={x} cy={31} rx={3} ry={6} fill="#fff7ed" />
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
}

export function BirthdayCelebration({ onClose }: { onClose: () => void }) {
  const { settings } = useAppState();
  const info = birthdayInfo();
  const name = info?.name || 'Superstar';
  const candles = Math.min(info?.age ?? 5, 16);
  const [out, setOut] = useState<boolean[]>(() => Array(candles).fill(false));
  const [burst, setBurst] = useState(0);
  const [reveal, setReveal] = useState<Record<string, boolean>>({});
  const allOut = out.every(Boolean);

  const blow = (i: number) => {
    if (out[i]) return;
    if (settings.sound) puff();
    const next = out.map((v, j) => v || j === i);
    setOut(next);
    if (next.every(Boolean)) setBurst((b) => b + 1);
  };
  const blowAll = () => {
    if (settings.sound) puff();
    setOut(Array(candles).fill(true));
    setBurst((b) => b + 1);
  };

  const days = info?.days ?? null;
  const facts = days
    ? [
        { k: 'weeks', q: `How many **weeks** is ${days.toLocaleString('en-IN')} days?`, hint: '÷ 7', a: `${Math.floor(days / 7).toLocaleString('en-IN')} weeks` },
        { k: 'hours', q: 'And how many **hours**?', hint: '× 24', a: `${(days * 24).toLocaleString('en-IN')} hours!` },
        ...(info?.age
          ? [{ k: 'pct', q: `What **percentage** of your whole life was this last year?`, hint: `1 ÷ ${info.age} × 100`, a: `About ${Math.round(1000 / info.age) / 10}% — that's percentages from Unit 10!` }]
          : []),
      ]
    : [];

  return (
    <div className="overlay bday-overlay">
      {settings.animations && <Confetti />}
      {settings.animations && burst > 0 && <Confetti burst={burst} count={140} />}
      <div className="modal bday" role="dialog" aria-modal="true" aria-label="Happy birthday">
        <div className="bday-balloons" aria-hidden="true">🎈🎉🎈</div>
        <h1 className="bday-title">Happy Birthday, {name}!</h1>
        {info?.age && <p className="bday-age">You are <strong>{info.age}</strong> today! 🎂</p>}

        <Cake candles={candles} out={out} onBlow={blow} />
        {!allOut ? (
          <p className="bday-hint">Close your eyes, make a wish… then <strong>tap the candles</strong> to blow them out! <button className="linkish" onClick={blowAll}>(blow all)</button></p>
        ) : (
          <p className="bday-wish">✨ Yay! Your wish is on its way! ✨</p>
        )}

        <div className="actions" style={{ justifyContent: 'center', marginTop: 4 }}>
          <button className="btn" onClick={playBirthdaySong}>🎵 Play Happy Birthday</button>
        </div>

        {settings.birthdayMessage.trim() && (
          <div className="bday-card">
            <div className="label">💌 A message for you</div>
            <p style={{ whiteSpace: 'pre-wrap', margin: '6px 0' }}>{settings.birthdayMessage.trim()}</p>
            {settings.birthdayFrom.trim() && <p className="bday-from">— {settings.birthdayFrom.trim()}</p>}
          </div>
        )}

        {days && (
          <div className="bday-card maths">
            <div className="label">🔢 Birthday maths</div>
            <p style={{ margin: '6px 0' }}>Today you have been alive for <strong>{days.toLocaleString('en-IN')} days</strong>! Can you work these out?</p>
            {facts.map((f) => (
              <div key={f.k} className="bday-fact">
                <span dangerouslySetInnerHTML={{ __html: f.q.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>') }} />{' '}
                {reveal[f.k] ? <strong className="bday-answer">{f.a}</strong> : (
                  <button className="btn small" onClick={() => setReveal({ ...reveal, [f.k]: true })}>Show (hint: {f.hint})</button>
                )}
              </div>
            ))}
          </div>
        )}

        <p className="muted small center" style={{ marginTop: 10 }}>Today is your special day — no pressure to study. Do a little only if you feel like it. 😊</p>
        <div className="actions" style={{ justifyContent: 'center' }}>
          <button className="btn primary big" onClick={onClose}>Let's celebrate! 🎉</button>
        </div>
      </div>
    </div>
  );
}

export function BirthdayBanner({ onOpen }: { onOpen: () => void }) {
  const info = birthdayInfo();
  if (!info?.isToday) return null;
  return (
    <div className="card bday-banner">
      <div style={{ fontSize: '2.2rem' }} aria-hidden="true">🎂</div>
      <div style={{ flex: 1 }}>
        <strong style={{ fontSize: '1.15rem' }}>Happy Birthday{info.name ? `, ${info.name}` : ''}! 🎉</strong>
        <div className="small">Have a wonderful day. Everything here can wait till you're ready!</div>
      </div>
      <button className="btn" onClick={onOpen}>Celebrate again</button>
    </div>
  );
}
