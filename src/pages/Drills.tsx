import { Trophy, Zap } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { DRILLS, type DrillQ } from '../content/drills';
import { checkTyped } from '../lib/check';
import { makeRng } from '../lib/rng';
import { update, useAppState } from '../lib/store';
import { sounds } from '../lib/sound';
import { Keypad, isTouch } from '../components/Keypad';
import { TopBar } from '../components/ui';

const DURATION = 60_000;

export function Drills() {
  const s = useAppState();
  return (
    <div>
      <TopBar title="Speed drills" crumb="Answer as many as you can in 60 seconds" />
      <div className="grid three">
        {DRILLS.map((d) => (
          <Link key={d.id} to={`/drills/${d.id}`} className="tile">
            <div className="icon" style={{ background: 'var(--good-soft)', color: 'var(--good)' }}><Zap size={22} /></div>
            <div className="t">{d.title}</div>
            <div className="d">{d.description}</div>
            {s.drills[d.id] && <div className="chip ok" style={{ alignSelf: 'flex-start' }}><Trophy size={12} /> Best: {s.drills[d.id].best}</div>}
          </Link>
        ))}
      </div>
    </div>
  );
}

export function DrillRun() {
  const { drillId } = useParams();
  const drill = DRILLS.find((d) => d.id === drillId);
  const s = useAppState();
  const rng = useRef(makeRng());
  const [phase, setPhase] = useState<'ready' | 'run' | 'end'>('ready');
  const [q, setQ] = useState<DrillQ | null>(null);
  const [value, setValue] = useState('');
  const [score, setScore] = useState(0);
  const [misses, setMisses] = useState<{ q: DrillQ; given: string }[]>([]);
  const [flash, setFlash] = useState<string | null>(null);
  const [endAt, setEndAt] = useState(0);
  const [now, setNow] = useState(Date.now());
  const [prevBest, setPrevBest] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const touch = isTouch();

  useEffect(() => {
    if (phase !== 'run') return;
    const id = setInterval(() => setNow(Date.now()), 200);
    return () => clearInterval(id);
  }, [phase]);

  useEffect(() => {
    if (phase === 'run' && now >= endAt) {
      setPhase('end');
      sounds.done();
      update((st) => {
        const d = (st.drills[drill!.id] ??= { best: 0, plays: 0 });
        d.plays++;
        d.best = Math.max(d.best, score);
      });
    }
  }, [now, endAt, phase, score, drill]);

  if (!drill) return <div className="empty">Drill not found.</div>;

  const start = () => {
    setPrevBest(s.drills[drill.id]?.best ?? 0);
    setScore(0);
    setMisses([]);
    setValue('');
    setQ(drill.make(rng.current));
    setEndAt(Date.now() + DURATION);
    setNow(Date.now());
    setPhase('run');
    setTimeout(() => inputRef.current?.focus(), 50);
  };

  const submit = () => {
    if (!q || !value.trim()) return;
    if (checkTyped({ kind: 'number', value: q.answer, tolerance: 1e-6 }, value)) {
      sounds.correct();
      setScore((x) => x + 1);
      setFlash(null);
    } else {
      sounds.wrong();
      setMisses((m) => [...m, { q, given: value }]);
      setFlash(`${q.text} = ${q.answer}`);
    }
    setValue('');
    setQ(drill.make(rng.current));
    inputRef.current?.focus();
  };

  const left = Math.max(0, endAt - now);

  return (
    <div style={{ maxWidth: 560, margin: '0 auto' }}>
      <TopBar back="/drills" title={drill.title} crumb="Speed drill · 60 seconds" />
      {phase === 'ready' && (
        <div className="card center" style={{ padding: 28 }}>
          <Zap size={44} color="var(--good)" />
          <p>{drill.description}. Type each answer and press <strong>Enter</strong> (or ✓).</p>
          {s.drills[drill.id] && <p className="muted">Your best: <strong>{s.drills[drill.id].best}</strong></p>}
          <button className="btn primary big" onClick={start}>Start</button>
        </div>
      )}
      {phase === 'run' && q && (
        <div className="card">
          <div className="row">
            <span className="chip good">Score: {score}</span>
            <span className="spacer" />
            <span className="big-timer" style={{ color: left < 10_000 ? 'var(--bad)' : undefined }}>{Math.ceil(left / 1000)}s</span>
          </div>
          <div style={{ marginTop: 10 }} className="bar"><span style={{ width: `${(left / DURATION) * 100}%`, background: left < 10_000 ? 'var(--bad)' : 'var(--good)' }} /></div>
          <div className="drill-q">{q.text}</div>
          <div className="answer-row" style={{ justifyContent: 'center' }}>
            <input ref={inputRef} type="text" inputMode={touch ? 'none' : 'decimal'} value={value} autoComplete="off" style={{ textAlign: 'center', fontSize: '1.6rem' }}
              onChange={(e) => setValue(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && submit()} />
            <button className="btn primary big" onClick={submit}>✓</button>
          </div>
          {flash && <p className="center small" style={{ color: 'var(--bad)' }}>Oops: {flash}</p>}
          {touch && (
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <Keypad spec={{ kind: 'number', value: 0 }} onKey={(k) => setValue(k === 'del' ? value.slice(0, -1) : k === 'clear' ? '' : value + k)} />
            </div>
          )}
        </div>
      )}
      {phase === 'end' && (
        <div className="card center" style={{ padding: 28 }}>
          <Trophy size={48} color="var(--accent)" />
          <h2 style={{ marginTop: 8 }}>{score} correct!</h2>
          {score > prevBest && prevBest > 0 && <p style={{ color: 'var(--good)', fontWeight: 800 }}>New best score! (was {prevBest})</p>}
          {prevBest === 0 && <p className="muted">That's your first score — try to beat it!</p>}
          {misses.length > 0 && (
            <div style={{ textAlign: 'left', marginTop: 12 }}>
              <strong>Ones to remember:</strong>
              <ul>{misses.map((m, i) => <li key={i}>{m.q.text} = <strong>{m.q.answer}</strong> <span className="muted">(you wrote {m.given})</span></li>)}</ul>
            </div>
          )}
          <div className="actions" style={{ justifyContent: 'center' }}>
            <button className="btn primary big" onClick={start}>Play again</button>
            <Link to="/drills" className="btn big">Other drills</Link>
          </div>
        </div>
      )}
    </div>
  );
}
