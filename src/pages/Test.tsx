import { ArrowLeft, ArrowRight, CheckCircle2, Clock, Flag, PencilLine, XCircle } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import type { Question, Response } from '../types';
import { UNITS, getTopic, topicHasPractice, unitLabel } from '../content';
import { answerText, isAnswered, isCorrect, responseText } from '../lib/check';
import { buildTest } from '../lib/picker';
import { getState, recordAttempt, update, useAppState } from '../lib/store';
import { sounds } from '../lib/sound';
import { fmtClock, fmtDuration } from '../lib/util';
import { QuestionView } from '../components/QuestionView';
import { Scratchpad } from '../components/Scratchpad';
import { Modal, Seg, Solution, Switch, TopBar } from '../components/ui';
import { Rich } from '../components/Rich';
import { ReportButton, questionTarget } from '../components/Report';

interface Running {
  title: string;
  qs: Question[];
  answers: Response[];
  flagged: boolean[];
  startedAt: number;
  limitMs: number; // 0 = no limit
}

export function MockTest() {
  const s = useAppState();
  const [params] = useSearchParams();
  const available = UNITS.filter((u) => u.kind !== 'skills' && u.topics.some((t) => topicHasPractice(t.id, s.customQuestions)));
  const initial = params.get('units')?.split(',') ?? s.studyingNow.filter((id) => available.some((u) => u.id === id));
  const [units, setUnits] = useState<string[]>(initial.length ? initial : available.slice(0, 1).map((u) => u.id));
  const [count, setCount] = useState(15);
  const [minutes, setMinutes] = useState(30);
  const [withAR, setWithAR] = useState(true);
  const [run, setRun] = useState<Running | null>(null);
  const [result, setResult] = useState<{ run: Running; ms: number } | null>(null);

  const start = () => {
    const topicIds = available.filter((u) => units.includes(u.id)).flatMap((u) => u.topics.map((t) => t.id)).filter((t) => topicHasPractice(t, s.customQuestions));
    const hasMaths = available.some((u) => units.includes(u.id) && u.subject === 'maths');
    const qs = buildTest(topicIds, count, withAR && hasMaths, getState());
    const title = available.filter((u) => units.includes(u.id)).map((u) => unitLabel(u)).join(', ');
    setRun({ title, qs, answers: qs.map(() => null), flagged: qs.map(() => false), startedAt: Date.now(), limitMs: minutes * 60_000 });
  };

  if (result) return <TestResult run={result.run} ms={result.ms} onAgain={() => setResult(null)} />;
  if (run) return <TestRunner run={run} setRun={setRun} onSubmit={(ms) => { setResult({ run, ms }); setRun(null); }} />;

  return (
    <div style={{ maxWidth: 720 }}>
      <TopBar title="Mock test" crumb="Like a real exam — no hints until the end" />
      <div className="card stack">
        <div>
          <h3>Which units?</h3>
          {available.length === 0 && <p className="muted">No units with questions yet.</p>}
          <div className="stack" style={{ gap: 8 }}>
            {available.map((u) => (
              <label key={u.id} className="row" style={{ cursor: 'pointer' }}>
                <input type="checkbox" style={{ width: 22, height: 22 }} checked={units.includes(u.id)}
                  onChange={(e) => setUnits(e.target.checked ? [...units, u.id] : units.filter((x) => x !== u.id))} />
                <span><strong>{unitLabel(u)}</strong> — {u.title}</span>
              </label>
            ))}
          </div>
        </div>
        <div>
          <h3>Number of questions</h3>
          <Seg value={count} onChange={setCount} options={[10, 15, 20, 25].map((v) => ({ v, label: String(v) }))} />
        </div>
        <div>
          <h3>Time limit</h3>
          <Seg value={minutes} onChange={setMinutes} options={[{ v: 0, label: 'None' }, { v: 15, label: '15 min' }, { v: 30, label: '30 min' }, { v: 45, label: '45 min' }, { v: 60, label: '1 hour' }]} />
        </div>
        {available.some((u) => units.includes(u.id) && u.subject === 'maths') && <div className="row">
          <Switch checked={withAR} onChange={setWithAR} label="Include Assertion & Reasoning" />
          <span>Include Assertion & Reasoning questions</span>
        </div>}
        <button className="btn primary big" disabled={units.length === 0} onClick={start}>Start test</button>
      </div>

      {s.tests.length > 0 && (
        <div className="section">
          <h2>Past tests</h2>
          <div className="card" style={{ padding: '4px 14px' }}>
            {s.tests.slice(-10).reverse().map((t, i) => (
              <div className="list-row" key={i}>
                <div style={{ flex: 1 }}>
                  <strong>{t.title}</strong>
                  <div className="muted small">{new Date(t.at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })} · {fmtDuration(t.ms)}</div>
                </div>
                <span className={`chip ${t.score / t.total >= 0.8 ? 'good' : t.score / t.total >= 0.6 ? 'ok' : 'weak'}`}>{t.score}/{t.total}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function TestRunner({ run, setRun, onSubmit }: { run: Running; setRun: (r: Running) => void; onSubmit: (ms: number) => void }) {
  const [i, setI] = useState(0);
  const [now, setNow] = useState(Date.now());
  const [confirm, setConfirm] = useState(false);
  const [pad, setPad] = useState(false);
  const submitted = useRef(false);
  const q = run.qs[i];
  const left = run.limitMs ? run.limitMs - (now - run.startedAt) : 0;

  const submit = () => {
    if (submitted.current) return;
    submitted.current = true;
    onSubmit(Date.now() - run.startedAt);
  };

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  useEffect(() => {
    if (run.limitMs && left <= 0) submit();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [left]);

  const setAnswer = (r: Response) => {
    const answers = run.answers.slice();
    answers[i] = r;
    setRun({ ...run, answers });
  };
  const unanswered = run.qs.filter((qq, k) => !isAnswered(qq, run.answers[k])).length;

  return (
    <div>
      <TopBar
        title={`Mock test — ${run.title}`}
        crumb={`Question ${i + 1} of ${run.qs.length}`}
        right={
          <div className="row">
            <button className={`btn ${pad ? 'primary' : ''}`} onClick={() => setPad(!pad)}><PencilLine size={18} /> Rough work</button>
            <span className={`big-timer ${run.limitMs && left < 60_000 ? 'muted' : ''}`} style={{ color: run.limitMs && left < 120_000 ? 'var(--bad)' : undefined }}>
              <Clock size={18} style={{ verticalAlign: '-2px' }} /> {run.limitMs ? fmtClock(left) : fmtClock(now - run.startedAt)}
            </span>
          </div>
        }
      />
      <div className="card" style={{ marginBottom: 12, padding: 12 }}>
        <div className="navgrid">
          {run.qs.map((qq, k) => (
            <button key={k} onClick={() => setI(k)}
              className={`${isAnswered(qq, run.answers[k]) ? 'answered' : ''} ${k === i ? 'current' : ''} ${run.flagged[k] ? 'flagged' : ''}`}>
              {k + 1}
            </button>
          ))}
        </div>
      </div>
      <div className={`work ${pad ? 'with-pad' : ''}`}>
        <div className="card qcard">
          <QuestionView key={q.id} q={q} response={run.answers[i]} onChange={setAnswer} onSubmit={() => i < run.qs.length - 1 && setI(i + 1)} />
          <div className="actions">
            <button className="btn" disabled={i === 0} onClick={() => setI(i - 1)}><ArrowLeft size={18} /> Back</button>
            {i < run.qs.length - 1 ? (
              <button className="btn primary" onClick={() => setI(i + 1)}>Next <ArrowRight size={18} /></button>
            ) : (
              <button className="btn primary" onClick={() => setConfirm(true)}>Finish test</button>
            )}
            <button className={`btn ghost`} onClick={() => { const f = run.flagged.slice(); f[i] = !f[i]; setRun({ ...run, flagged: f }); }}>
              <Flag size={18} fill={run.flagged[i] ? 'var(--accent)' : 'none'} /> {run.flagged[i] ? 'Flagged' : 'Flag to check later'}
            </button>
            <span className="spacer" />
            <button className="btn ghost" onClick={() => setConfirm(true)}>Submit</button>
          </div>
        </div>
        {pad && <Scratchpad resetKey={q.id} onClose={() => setPad(false)} />}
      </div>
      {confirm && (
        <Modal onClose={() => setConfirm(false)}>
          <h2>Submit your test?</h2>
          <p>{unanswered > 0 ? `You have ${unanswered} unanswered question${unanswered > 1 ? 's' : ''}.` : 'You have answered every question.'}
            {run.flagged.some(Boolean) && ' Some questions are flagged.'}</p>
          <div className="actions">
            <button className="btn primary" onClick={submit}>Submit</button>
            <button className="btn" onClick={() => setConfirm(false)}>Keep working</button>
          </div>
        </Modal>
      )}
    </div>
  );
}

function TestResult({ run, ms, onAgain }: { run: Running; ms: number; onAgain: () => void }) {
  const marks = useMemo(() => run.qs.map((q, k) => isCorrect(q, run.answers[k])), [run]);
  const score = marks.filter(Boolean).length;
  const saved = useRef(false);

  useEffect(() => {
    if (saved.current) return;
    saved.current = true;
    sounds.done();
    run.qs.forEach((q, k) => isAnswered(q, run.answers[k]) && recordAttempt({ q, firstTry: marks[k], solved: marks[k], wrongOnce: !marks[k], hints: 0, ms: ms / run.qs.length, mode: 'test' }));
    update((s) => { s.tests.push({ at: Date.now(), title: run.title, score, total: run.qs.length, ms }); });
  }, [run, marks, score, ms]);

  const byTopic = new Map<string, { right: number; total: number }>();
  run.qs.forEach((q, k) => {
    const e = byTopic.get(q.topicId) ?? { right: 0, total: 0 };
    e.total++;
    if (marks[k]) e.right++;
    byTopic.set(q.topicId, e);
  });
  const pct = Math.round((score / run.qs.length) * 100);

  return (
    <div style={{ maxWidth: 820 }}>
      <TopBar title="Test results" crumb={run.title} />
      <div className="grid three">
        <div className="card stat"><div className="v">{score} / {run.qs.length}</div><div className="l">Score</div></div>
        <div className="card stat"><div className="v" style={{ color: pct >= 80 ? 'var(--good)' : pct >= 60 ? 'var(--warn)' : 'var(--bad)' }}>{pct}%</div><div className="l">Percentage</div></div>
        <div className="card stat"><div className="v">{fmtDuration(ms)}</div><div className="l">Time taken</div></div>
      </div>
      <div className="card section">
        <h3>By topic</h3>
        {[...byTopic.entries()].map(([tid, e]) => {
          const t = getTopic(tid);
          return (
            <div key={tid} className="row" style={{ marginTop: 6 }}>
              <span style={{ flex: 1 }}>{t ? `${t.topic.code} ${t.topic.title}` : tid}</span>
              <span className={`chip ${e.right / e.total >= 0.8 ? 'good' : e.right / e.total >= 0.6 ? 'ok' : 'weak'}`}>{e.right}/{e.total}</span>
            </div>
          );
        })}
        {score < run.qs.length && <p className="muted small" style={{ marginTop: 10 }}>Wrong answers have been added to your mistake notebook.</p>}
      </div>
      <div className="section">
        <h2>Check your answers</h2>
        <div className="stack">
          {run.qs.map((q, k) => <ReviewItem key={k} n={k + 1} q={q} r={run.answers[k]} ok={marks[k]} />)}
        </div>
      </div>
      <div className="actions">
        <button className="btn primary big" onClick={onAgain}>New test</button>
      </div>
    </div>
  );
}

function ReviewItem({ n, q, r, ok }: { n: number; q: Question; r: Response; ok: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="card">
      <div className="row" style={{ cursor: 'pointer', alignItems: 'flex-start' }} onClick={() => setOpen(!open)}>
        {ok ? <CheckCircle2 color="var(--good)" /> : <XCircle color="var(--bad)" />}
        <div style={{ flex: 1, minWidth: 0 }}>
          <strong>Q{n}. </strong>
          {q.type === 'ar' ? <span>Assertion: <Rich inline text={q.assertion} /></span> : <Rich inline text={q.prompt.split('\n')[0]} />}
          <div className="small muted" style={{ marginTop: 4 }}>
            Your answer: <strong><Rich inline text={responseText(q, r)} /></strong>
            {!ok && <> · Correct: <strong><Rich inline text={answerText(q)} /></strong></>}
          </div>
        </div>
        <span className="small muted">{open ? 'Hide' : 'Solution'}</span>
      </div>
      {open && (
        <div style={{ marginTop: 10 }}>
          <QuestionView q={q} response={r} onChange={() => {}} locked mark={ok ? 'right' : 'wrong'} revealCorrect />
          <Solution steps={q.solution} answer={answerText(q)} />
          <div className="actions" style={{ marginTop: 8 }}><ReportButton target={questionTarget(q, 'test')} label="Report a mistake" /></div>
        </div>
      )}
    </div>
  );
}
