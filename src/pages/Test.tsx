import { ArrowLeft, ArrowRight, CheckCircle2, Clock, Flag, PencilLine, XCircle } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import type { Question, Response } from '../types';
import { SUBJECTS, UNITS, getTopic, getUnit, topicHasPractice, unitLabel } from '../content';
import { SubjectPicker, useSubjectParam } from '../components/SubjectPicker';
import type { SubjectId } from '../types';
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
import { speakLangFor } from '../components/Speak';

export interface Running {
  title: string;
  qs: Question[];
  answers: Response[];
  flagged: boolean[];
  startedAt: number;
  limitMs: number; // 0 = no limit
}

/** Subjects whose tests can end with written answers. */
const hasWritten = (u: { subject: string }) => u.subject === 'science' || u.subject === 'ss' || u.subject === 'hindi' || u.subject === 'english';

export function MockTest() {
  const s = useAppState();
  const [params] = useSearchParams();
  const all = UNITS.filter((u) => u.kind !== 'skills' && u.topics.some((t) => topicHasPractice(t.id, s.customQuestions)));
  const withTests = [...new Set(all.map((u) => u.subject))] as SubjectId[];
  // one subject at a time: from the units in the link, else the studying-now list
  const fromLink = params.get('units')?.split(',') ?? [];
  const guess = (getUnit(fromLink[0] ?? '') ?? all.find((u) => s.studyingNow.includes(u.id)))?.subject ?? 'maths';
  const [subject, setSubject] = useSubjectParam(guess, withTests);
  const available = all.filter((u) => u.subject === subject);
  const pickFor = (sid: SubjectId) => {
    const own = all.filter((u) => u.subject === sid);
    const link = fromLink.filter((id) => own.some((u) => u.id === id));
    const studying = own.filter((u) => s.studyingNow.includes(u.id)).map((u) => u.id);
    return link.length ? link : studying.length ? studying : own.slice(0, 1).map((u) => u.id);
  };
  const [units, setUnits] = useState<string[]>(() => pickFor(subject));
  useEffect(() => { setUnits(pickFor(subject)); }, [subject]); // eslint-disable-line react-hooks/exhaustive-deps
  const [count, setCount] = useState(15);
  const [minutes, setMinutes] = useState(30);
  const [withAR, setWithAR] = useState(true);
  const [withWritten, setWithWritten] = useState(true);
  const [run, setRun] = useState<Running | null>(null);
  const [result, setResult] = useState<{ run: Running; ms: number } | null>(null);

  const start = () => {
    const topicIds = available.filter((u) => units.includes(u.id)).flatMap((u) => u.topics.map((t) => t.id)).filter((t) => topicHasPractice(t, s.customQuestions));
    const hasMaths = available.some((u) => units.includes(u.id) && u.subject === 'maths');
    const written = available.some((u) => units.includes(u.id) && hasWritten(u));
    const qs = buildTest(topicIds, count, withAR && hasMaths, getState(), written && withWritten ? 3 : 0);
    const subjName = SUBJECTS.find((x) => x.id === subject)?.name ?? '';
    const title = `${subjName}: ${available.filter((u) => units.includes(u.id)).map((u) => unitLabel(u)).join(', ')}`;
    setRun({ title, qs, answers: qs.map(() => null), flagged: qs.map(() => false), startedAt: Date.now(), limitMs: minutes * 60_000 });
  };

  if (result) return <TestResult run={result.run} ms={result.ms} onAgain={() => setResult(null)} />;
  if (run) return <TestRunner run={run} setRun={setRun} onSubmit={(ms) => { setResult({ run, ms }); setRun(null); }} />;

  return (
    <div style={{ maxWidth: 720 }}>
      <TopBar title="Mock test" crumb="Like a real exam — no hints until the end" />
      <SubjectPicker value={subject} onChange={setSubject} allowed={withTests} />
      <div className="card stack">
        <div>
          <h3>Which {subject === 'maths' || subject === 'english' ? 'units' : subject === 'marathi' || subject === 'hindi' ? 'lessons (पाठ)' : 'chapters'}?</h3>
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
        {available.some((u) => units.includes(u.id) && hasWritten(u)) && <div className="row">
          <Switch checked={withWritten} onChange={setWithWritten} label="Include written answers" />
          <span>Add written answers at the end (2 short + 1 long) — write in your notebook, mark yourself after</span>
        </div>}
        <button className="btn primary big" disabled={units.length === 0} onClick={start}>Start test</button>
      </div>

      {s.tests.some((t) => t.subject === subject) && (
        <div className="section">
          <h2>Past tests</h2>
          <div className="card" style={{ padding: '4px 14px' }}>
            {s.tests.filter((t) => t.subject === subject).slice(-10).reverse().map((t, i) => (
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

export function TestRunner({ run, setRun, onSubmit }: { run: Running; setRun: (r: Running) => void; onSubmit: (ms: number) => void }) {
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
        title={run.title.startsWith("Exam") ? run.title : `Mock test — ${run.title}`}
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
          {q.type === 'write' && (
            <div className="actions" style={{ marginTop: 0 }}>
              <button className={`btn ${run.answers[i] === 'done' ? 'primary' : ''}`} onClick={() => setAnswer(run.answers[i] === 'done' ? null : 'done')}>
                <CheckCircle2 size={18} /> {run.answers[i] === 'done' ? 'Written in my notebook' : 'I have written it'}
              </button>
              <span className="muted small">You will see the model answer after the test.</span>
            </div>
          )}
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

export function TestResult({ run, ms, onAgain }: { run: Running; ms: number; onAgain: () => void }) {
  const marks = useMemo(() => run.qs.map((q, k) => isCorrect(q, run.answers[k])), [run]);
  const auto = run.qs.map((_, k) => k).filter((k) => run.qs[k].type !== 'write');
  const written = run.qs.map((_, k) => k).filter((k) => run.qs[k].type === 'write');
  const score = auto.filter((k) => marks[k]).length;
  const total = auto.length;
  const saved = useRef(false);

  useEffect(() => {
    if (saved.current) return;
    saved.current = true;
    sounds.done();
    run.qs.forEach((q, k) => q.type !== 'write' && isAnswered(q, run.answers[k]) && recordAttempt({ q, firstTry: marks[k], solved: marks[k], wrongOnce: !marks[k], hints: 0, ms: ms / run.qs.length, mode: 'test' }));
    const subs = [...new Set(run.qs.map((q) => getTopic(q.topicId)?.unit.subject))];
    const subject = subs.length === 1 && subs[0] ? subs[0] : undefined;
    update((s) => { s.tests.push({ at: Date.now(), title: run.title, score, total, ms, ...(subject ? { subject } : {}) }); });
  }, [run, marks, score, total, ms]);

  const byTopic = new Map<string, { right: number; total: number }>();
  auto.forEach((k) => {
    const q = run.qs[k];
    const e = byTopic.get(q.topicId) ?? { right: 0, total: 0 };
    e.total++;
    if (marks[k]) e.right++;
    byTopic.set(q.topicId, e);
  });
  const pct = total ? Math.round((score / total) * 100) : 0;
  // several subjects (Exam practice): a score for each subject
  const bySubject = new Map<string, { right: number; total: number }>();
  auto.forEach((k) => {
    const sid = getTopic(run.qs[k].topicId)?.unit.subject ?? '';
    const e = bySubject.get(sid) ?? { right: 0, total: 0 };
    e.total++;
    if (marks[k]) e.right++;
    bySubject.set(sid, e);
  });

  return (
    <div style={{ maxWidth: 820 }}>
      <TopBar title="Test results" crumb={run.title} />
      <div className="grid three">
        <div className="card stat"><div className="v">{score} / {total}</div><div className="l">Score</div></div>
        <div className="card stat"><div className="v" style={{ color: pct >= 80 ? 'var(--good)' : pct >= 60 ? 'var(--warn)' : 'var(--bad)' }}>{pct}%</div><div className="l">Percentage</div></div>
        <div className="card stat"><div className="v">{fmtDuration(ms)}</div><div className="l">Time taken</div></div>
      </div>
      {bySubject.size > 1 && (
        <div className="card section">
          <h3>By subject</h3>
          {[...bySubject.entries()].map(([sid, e]) => (
            <div key={sid} className="row" style={{ marginTop: 6 }}>
              <span style={{ flex: 1, fontWeight: 650 }}>{SUBJECTS.find((x) => x.id === sid)?.name ?? sid}</span>
              <span className={`chip ${e.right / e.total >= 0.8 ? 'good' : e.right / e.total >= 0.6 ? 'ok' : 'weak'}`}>{e.right}/{e.total}</span>
            </div>
          ))}
        </div>
      )}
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
        {score < total && <p className="muted small" style={{ marginTop: 10 }}>Wrong answers have been added to your mistake notebook.</p>}
      </div>
      <div className="section">
        <h2>Check your answers</h2>
        <div className="stack">
          {auto.map((k) => <ReviewItem key={k} n={k + 1} q={run.qs[k]} r={run.answers[k]} ok={marks[k]} />)}
        </div>
      </div>
      {written.length > 0 && (
        <div className="section">
          <h2>Written answers — mark yourself</h2>
          <p className="muted small">Compare what you wrote in your notebook with the model answer. Be honest: did you get all the key points?</p>
          <div className="stack">
            {written.map((k) => <WrittenItem key={k} n={k + 1} q={run.qs[k]} ms={ms / run.qs.length} />)}
          </div>
        </div>
      )}
      <div className="actions">
        <button className="btn primary big" onClick={onAgain}>New test</button>
      </div>
    </div>
  );
}

function WrittenItem({ n, q, ms }: { n: number; q: Question; ms: number }) {
  const [done, setDone] = useState<boolean | null>(null);
  if (q.type !== 'write') return null;
  const mark = (ok: boolean) => {
    if (done !== null) return;
    setDone(ok);
    recordAttempt({ q, firstTry: ok, solved: ok, wrongOnce: !ok, hints: 0, ms, mode: 'test' });
  };
  return (
    <div className="card">
      <strong>Q{n}. </strong><Rich inline text={q.prompt} />{q.marks ? <span className="muted small"> ({q.marks} marks)</span> : null}
      <div className="model" style={{ marginTop: 10 }}>
        <div className="label">Model answer</div>
        <Rich text={q.model} />
      </div>
      <div className="actions" style={{ marginTop: 8 }}>
        {done === null ? (
          <>
            <button className="btn primary" onClick={() => mark(true)}><CheckCircle2 size={18} /> My answer matches</button>
            <button className="btn" onClick={() => mark(false)}><XCircle size={18} /> Not yet</button>
          </>
        ) : (
          <span className={`chip ${done ? 'good' : 'weak'}`}>{done ? 'Well done!' : 'Added to your mistake notebook to try again'}</span>
        )}
        <span className="spacer" />
        <ReportButton target={questionTarget(q, 'test')} label="Report a mistake" />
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
          <Solution steps={q.solution} answer={answerText(q)} speakEn={speakLangFor(q.topicId) === 'en'} />
          <div className="actions" style={{ marginTop: 8 }}><ReportButton target={questionTarget(q, 'test')} label="Report a mistake" /></div>
        </div>
      )}
    </div>
  );
}
