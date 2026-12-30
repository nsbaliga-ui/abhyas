import { GraduationCap } from 'lucide-react';
import { useState } from 'react';
import type { Question, SubjectId } from '../types';
import { SUBJECTS, UNITS, topicHasPractice } from '../content';
import { buildTest } from '../lib/picker';
import { getState, useAppState } from '../lib/store';
import { Seg, TopBar } from '../components/ui';
import { TestResult, TestRunner, type Running } from './Test';

const EXAM_SUBJECTS: SubjectId[] = ['maths', 'science', 'ss', 'english', 'marathi', 'hindi'];

/** Topics of a subject that have questions to practice. */
function topicsOf(subject: SubjectId, custom: Question[]): string[] {
  return UNITS.filter((u) => u.subject === subject && u.kind !== 'skills')
    .flatMap((u) => u.topics.map((t) => t.id))
    .filter((t) => topicHasPractice(t, custom));
}

/** Questions from every chosen subject, shared out evenly, then mixed from easy to hard. */
export function buildExam(subjects: SubjectId[], count: number, custom: Question[]): Question[] {
  const withQs = subjects.filter((sid) => topicsOf(sid, custom).length > 0);
  if (withQs.length === 0) return [];
  const st = getState();
  const parts = withQs.map((sid, i) => {
    const share = Math.floor(count / withQs.length) + (i < count % withQs.length ? 1 : 0);
    return share ? buildTest(topicsOf(sid, custom), share, sid === 'maths', st, 0) : [];
  });
  // take one from each subject in turn, so subjects are spread through the paper
  const mixed: Question[] = [];
  for (let k = 0; mixed.length < parts.flat().length; k++) for (const p of parts) if (p[k]) mixed.push(p[k]);
  // easy → hard (stable, so subjects stay spread within each level)
  return mixed.map((q, i) => ({ q, i })).sort((a, b) => a.q.level - b.q.level || a.i - b.i).map((x) => x.q);
}

export function ExamPage() {
  const s = useAppState();
  const ready = EXAM_SUBJECTS.filter((sid) => topicsOf(sid, s.customQuestions).length > 0);
  const [subjects, setSubjects] = useState<SubjectId[]>(ready);
  const [count, setCount] = useState(20);
  const [minutes, setMinutes] = useState(0);
  const [run, setRun] = useState<Running | null>(null);
  const [result, setResult] = useState<{ run: Running; ms: number } | null>(null);

  const start = () => {
    const qs = buildExam(subjects, count, s.customQuestions);
    if (!qs.length) return;
    const names = subjects.map((sid) => (sid === 'marathi' ? 'मराठी' : sid === 'hindi' ? 'हिंदी' : sid === 'ss' ? 'Social' : SUBJECTS.find((x) => x.id === sid)?.name ?? sid));
    setRun({ title: subjects.length === ready.length ? 'Exam practice — all subjects' : `Exam practice — ${names.join(', ')}`, qs, answers: qs.map(() => null), flagged: qs.map(() => false), startedAt: Date.now(), limitMs: minutes * 60_000 });
  };

  if (result) return <TestResult run={result.run} ms={result.ms} onAgain={() => setResult(null)} />;
  if (run) return <TestRunner run={run} setRun={setRun} onSubmit={(ms) => { setResult({ run, ms }); setRun(null); }} />;

  const toggle = (sid: SubjectId) => setSubjects(subjects.includes(sid) ? subjects.filter((x) => x !== sid) : [...subjects, sid]);

  return (
    <div style={{ maxWidth: 720 }}>
      <TopBar title="Exam practice" crumb="All your subjects mixed — like revising for the exams" />
      <div className="card stack">
        <div>
          <h3>Subjects</h3>
          <div className="row" style={{ gap: 8 }}>
            {EXAM_SUBJECTS.map((sid) => {
              const subj = SUBJECTS.find((x) => x.id === sid)!;
              const ok = ready.includes(sid);
              return (
                <button key={sid} type="button" disabled={!ok} className={`btn pick ${subjects.includes(sid) ? 'primary' : ''}`} aria-pressed={subjects.includes(sid)} onClick={() => toggle(sid)}>
                  {subjects.includes(sid) ? '✓ ' : ''}{sid === 'marathi' ? 'मराठी' : sid === 'hindi' ? 'हिंदी' : subj.name}
                </button>
              );
            })}
          </div>
          <div className="row small muted" style={{ marginTop: 8, gap: 12 }}>
            <button type="button" className="btn small ghost" onClick={() => setSubjects(ready)}>Select all</button>
            <span>Questions come from every chapter that is in the app.</span>
          </div>
        </div>
        <div>
          <h3>Number of questions</h3>
          <Seg value={count} onChange={setCount} options={[10, 20, 30].map((v) => ({ v, label: String(v) }))} />
        </div>
        <div>
          <h3>Timer</h3>
          <Seg value={minutes} onChange={setMinutes} options={[{ v: 0, label: 'No timer' }, { v: 15, label: '15 min' }, { v: 30, label: '30 min' }, { v: 45, label: '45 min' }, { v: 60, label: '1 hour' }]} />
        </div>
        <p className="small muted" style={{ margin: 0 }}>No hints during the exam. At the end you see your score for each subject, and wrong answers go to your mistake notebook.</p>
        <button className="btn primary big" disabled={subjects.length === 0} onClick={start}><GraduationCap size={20} /> Start exam practice</button>
      </div>
    </div>
  );
}
