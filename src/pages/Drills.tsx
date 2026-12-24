import { Mic, MicOff, Trophy, Zap } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { DRILLS, type DrillQ } from '../content/drills';
import { checkTyped } from '../lib/check';
import { makeRng } from '../lib/rng';
import { update, useAppState } from '../lib/store';
import { sounds } from '../lib/sound';
import { Keypad, isTouch } from '../components/Keypad';
import { TopBar } from '../components/ui';
import { canListen, firstNumber, listenOnce, logHeard } from '../lib/listen';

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
  // speaking answers: once the mic is on it keeps listening until the drill ends or she taps it off
  const [mic, setMic] = useState(false);
  const [heard, setHeard] = useState<string | null>(null);
  const micOn = useRef(false);
  const fails = useRef(0);
  const stopRec = useRef<() => void>(() => {});
  const qRef = useRef<DrillQ | null>(null);
  qRef.current = q;
  const onWords = useRef<(alts: string[]) => void>(() => {});

  const micOff = () => {
    micOn.current = false;
    setMic(false);
    stopRec.current();
  };
  const listen = () => {
    if (!micOn.current) return;
    stopRec.current = listenOnce({
      onWords: (alts) => onWords.current(alts),
      onError: (e) => {
        if (e === 'denied') { micOff(); setHeard('Please allow the microphone for this app, then tap 🎤 again.'); }
        else if (e === 'offline') { micOff(); setHeard('Speaking needs internet. Use the number pad for now.'); }
        else if (e === 'other' && ++fails.current >= 3) { micOff(); setHeard('The microphone is not working right now. Use the number pad.'); }
      },
      onEnd: () => { if (micOn.current) setTimeout(listen, 50); },
    });
  };
  const toggleMic = () => {
    if (micOn.current) { micOff(); setHeard(null); return; }
    micOn.current = true;
    fails.current = 0;
    setMic(true);
    setHeard('Listening… say the answer.');
    listen();
  };
  useEffect(() => () => { micOn.current = false; stopRec.current(); }, []);
  useEffect(() => { if (phase !== 'run' && micOn.current) micOff(); }, [phase]);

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

  const submit = (given = value) => {
    const q = qRef.current;
    if (!q || !given.trim()) return;
    if (checkTyped({ kind: 'number', value: q.answer, tolerance: 1e-6 }, given)) {
      if (!micOn.current) sounds.correct();
      setScore((x) => x + 1);
      setFlash(null);
    } else {
      if (!micOn.current) sounds.wrong();
      setMisses((m) => [...m, { q, given }]);
      setFlash(`${q.text} = ${q.answer}`);
    }
    setValue('');
    const next = drill.make(rng.current);
    qRef.current = next;
    setQ(next);
    if (!micOn.current) inputRef.current?.focus();
  };
  onWords.current = (alts) => {
    if (phase !== 'run') return;
    fails.current = 0;
    const n = firstNumber(alts, qRef.current?.answer);
    logHeard(`drill ${qRef.current?.text} · heard "${alts.slice(0, 3).join('" / "')}" → ${n ?? '?'}`);
    if (n === null) { setHeard(`Heard "${alts[0]}". Say just the number.`); return; }
    setHeard(`You said ${n}`);
    submit(String(n));
  };

  const left = Math.max(0, endAt - now);

  return (
    <div style={{ maxWidth: 560, margin: '0 auto' }}>
      <TopBar back="/drills" title={drill.title} crumb="Speed drill · 60 seconds" />
      {phase === 'ready' && (
        <div className="card center" style={{ padding: 28 }}>
          <Zap size={44} color="var(--good)" />
          <p>{drill.description}. Type each answer and press <strong>Enter</strong> (or ✓).</p>
          {canListen() && <p className="small muted">Or speak: after Start, tap <Mic size={14} style={{ verticalAlign: -2 }} /> once and just say each answer. It needs internet.</p>}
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
            <button className="btn primary big" onClick={() => submit()}>✓</button>
            {canListen() && (
              <button type="button" className={`btn big ${mic ? 'mic-on' : ''}`} onClick={toggleMic} aria-label={mic ? 'Stop speaking answers' : 'Speak answers'} title={mic ? 'Stop listening' : 'Speak your answers'}>
                {mic ? <MicOff size={22} /> : <Mic size={22} />}
              </button>
            )}
          </div>
          {heard && <p className="center small muted" style={{ margin: '4px 0 0' }}>{heard}</p>}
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
