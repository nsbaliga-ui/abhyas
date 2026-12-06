import { Pencil, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import type { AnswerSpec, ARChoice, Level, Question } from '../types';
import { UNITS, getTopic, unitLabel } from '../content';
import { AR_OPTIONS, parseNumber, parseNumberList } from '../lib/check';
import { compile } from '../lib/expr';
import { update, useAppState } from '../lib/store';
import { Rich } from '../components/Rich';
import { Seg, TopBar, useToast } from '../components/ui';

export function MyQuestions() {
  const s = useAppState();
  const list = s.customQuestions;
  return (
    <div style={{ maxWidth: 820 }}>
      <TopBar title="My questions" crumb="Add questions from homework, worksheets or class tests" right={<Link to="/my-questions/new" className="btn primary"><Plus size={18} /> Add</Link>} />
      {list.length === 0 ? (
        <div className="card empty">
          <p>You haven't added any questions yet.</p>
          <p className="small">Your questions will appear in Practice and Mock tests for their topic — even for units that don't have content yet.</p>
          <Link to="/my-questions/new" className="btn primary"><Plus size={18} /> Add my first question</Link>
        </div>
      ) : (
        <div className="card" style={{ padding: '4px 14px' }}>
          {list.map((q) => {
            const t = getTopic(q.topicId);
            return (
              <div key={q.id} className="list-row">
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="small muted">{t ? `${unitLabel(t.unit)} · ${t.topic.code === unitLabel(t.unit) || t.topic.title.startsWith(t.topic.code) ? '' : t.topic.code + ' '}${t.topic.title}` : ''}</div>
                  {q.type === 'ar' ? <Rich inline text={`A: ${q.assertion}`} /> : <Rich inline text={q.prompt.split('\n')[0]} />}
                </div>
                <Link to={`/my-questions/${encodeURIComponent(q.id)}`} className="btn ghost icon-only" aria-label="Edit"><Pencil size={18} /></Link>
                <button className="btn ghost icon-only" aria-label="Delete" onClick={() => confirm('Delete this question?') && update((st) => { st.customQuestions = st.customQuestions.filter((x) => x.id !== q.id); })}>
                  <Trash2 size={18} />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

type Kind = 'mcq' | 'tf' | 'input' | 'ar';

/** Work out how to check a typed answer from what she wrote. */
function specFrom(text: string): AnswerSpec | null {
  const t = text.trim();
  if (!t) return null;
  const n = parseNumber(t);
  if (n !== null) return { kind: 'number', value: n };
  const list = parseNumberList(t);
  if (list && list.length > 1) return { kind: 'numbers', values: list };
  const v = t.match(/[a-z]/i)?.[0]?.toLowerCase();
  if (v && /^[\d\sa-z+\-−*/^().×]+$/i.test(t) && (t.match(/[a-z]/gi) ?? []).every((c) => c.toLowerCase() === v) && compile(t)) {
    return { kind: 'expr', value: t.replace(/−/g, '-'), variable: v };
  }
  return { kind: 'text', accept: t.split('|').map((x) => x.trim()).filter(Boolean) };
}

function specToText(a: AnswerSpec) {
  return a.kind === 'number' ? String(a.value) : a.kind === 'numbers' ? a.values.join(', ') : a.kind === 'expr' ? a.value : a.accept.join(' | ');
}

export function QuestionEditor() {
  const { qid } = useParams();
  const [params] = useSearchParams();
  const s = useAppState();
  const nav = useNavigate();
  const toast = useToast();
  const existing = qid !== 'new' ? s.customQuestions.find((q) => q.id === decodeURIComponent(qid!)) : undefined;

  const [topicId, setTopicId] = useState(existing?.topicId ?? params.get('topic') ?? 'm8-u9-1');
  const [kind, setKind] = useState<Kind>(existing && existing.type !== 'match' && existing.type !== 'write' ? existing.type : 'input');
  const [level, setLevel] = useState<Level>(existing?.level ?? 2);
  const [prompt, setPrompt] = useState(existing?.prompt ?? '');
  const [options, setOptions] = useState<string[]>(existing?.type === 'mcq' ? existing.options.concat(['', '', '', '']).slice(0, 4) : ['', '', '', '']);
  const [correctOpt, setCorrectOpt] = useState(existing?.type === 'mcq' ? existing.answer : 0);
  const [tfAns, setTfAns] = useState(existing?.type === 'tf' ? existing.answer : true);
  const [typed, setTyped] = useState(existing?.type === 'input' ? specToText(existing.answer) : '');
  const [assertion, setAssertion] = useState(existing?.type === 'ar' ? existing.assertion : '');
  const [reason, setReason] = useState(existing?.type === 'ar' ? existing.reason : '');
  const [arAns, setArAns] = useState<ARChoice>(existing?.type === 'ar' ? existing.answer : 'A');
  const [hints, setHints] = useState<string[]>((existing?.hints ?? []).concat(['', '', '']).slice(0, 3));
  const [solution, setSolution] = useState((existing?.solution ?? []).join('\n'));
  const [error, setError] = useState('');

  const save = () => {
    setError('');
    const base = {
      id: existing?.id ?? `custom:${Date.now().toString(36)}`,
      topicId,
      level,
      prompt: prompt.trim(),
      hints: hints.map((h) => h.trim()).filter(Boolean),
      solution: solution.split('\n').map((x) => x.trim()).filter(Boolean),
      source: 'custom' as const,
    };
    if (base.hints.length === 0) base.hints = ['Read the question carefully. What is it asking you to find?'];
    let q: Question;
    if (kind === 'mcq') {
      const opts = options.map((o) => o.trim());
      const filled = opts.filter(Boolean);
      if (!base.prompt) return setError('Please write the question.');
      if (filled.length < 2) return setError('Please write at least 2 options.');
      if (!opts[correctOpt]) return setError('The correct option is empty.');
      const answer = filled.indexOf(opts[correctOpt]);
      q = { ...base, type: 'mcq', options: filled, answer };
      if (base.solution.length === 0) base.solution = [`The answer is: ${opts[correctOpt]}`];
    } else if (kind === 'tf') {
      if (!base.prompt) return setError('Please write the statement.');
      q = { ...base, type: 'tf', answer: tfAns };
      if (base.solution.length === 0) base.solution = [`The statement is ${tfAns ? 'true' : 'false'}.`];
    } else if (kind === 'input') {
      if (!base.prompt) return setError('Please write the question.');
      const spec = specFrom(typed);
      if (!spec) return setError('Please write the correct answer.');
      q = { ...base, type: 'input', answer: spec };
      if (base.solution.length === 0) base.solution = [`The answer is ${typed.trim()}.`];
    } else {
      if (!assertion.trim() || !reason.trim()) return setError('Please write both the Assertion and the Reason.');
      q = { ...base, type: 'ar', assertion: assertion.trim(), reason: reason.trim(), answer: arAns };
      if (base.solution.length === 0) base.solution = [`The answer is (${arAns}).`];
    }
    q.solution = base.solution;
    update((st) => {
      const i = st.customQuestions.findIndex((x) => x.id === q.id);
      if (i >= 0) st.customQuestions[i] = q;
      else st.customQuestions.push(q);
    });
    toast('Question saved!');
    nav('/my-questions');
  };

  return (
    <div style={{ maxWidth: 720 }}>
      <TopBar back="/my-questions" title={existing ? 'Edit question' : 'Add a question'} />
      <div className="card stack">
        <label className="field">Topic
          <select value={topicId} onChange={(e) => setTopicId(e.target.value)}>
            {UNITS.map((u) => (
              <optgroup key={u.id} label={`${unitLabel(u)} — ${u.title}`}>
                {u.topics.map((t) => <option key={t.id} value={t.id}>{t.code} {t.title}</option>)}
              </optgroup>
            ))}
          </select>
        </label>

        <div className="field"><strong className="small">Type of question</strong>
          <Seg value={kind} onChange={setKind} options={[{ v: 'input', label: 'Type the answer' }, { v: 'mcq', label: 'Multiple choice' }, { v: 'tf', label: 'True / False' }, { v: 'ar', label: 'Assertion & Reason' }]} />
        </div>

        <div className="field"><strong className="small">How hard?</strong>
          <Seg value={level} onChange={setLevel} options={[{ v: 1, label: 'Easy' }, { v: 2, label: 'Medium' }, { v: 3, label: 'Hard' }]} />
        </div>

        {kind !== 'ar' && (
          <label className="field">{kind === 'tf' ? 'Statement' : 'Question'}
            <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder={kind === 'tf' ? 'e.g. 25% of 80 is 20.' : 'e.g. Find the 10th term of the sequence 3n + 4.'} />
          </label>
        )}

        {kind === 'mcq' && (
          <div className="field"><strong className="small">Options — tap the circle next to the correct one</strong>
            {options.map((o, i) => (
              <div key={i} className="row" style={{ flexWrap: 'nowrap' }}>
                <input type="radio" name="correct" checked={correctOpt === i} onChange={() => setCorrectOpt(i)} style={{ width: 22, height: 22 }} aria-label={`Option ${i + 1} is correct`} />
                <input type="text" value={o} placeholder={`Option ${i + 1}`} onChange={(e) => setOptions(options.map((x, k) => (k === i ? e.target.value : x)))} />
              </div>
            ))}
          </div>
        )}

        {kind === 'tf' && (
          <div className="field"><strong className="small">Correct answer</strong>
            <Seg value={tfAns ? 't' : 'f'} onChange={(v) => setTfAns(v === 't')} options={[{ v: 't', label: 'True' }, { v: 'f', label: 'False' }]} />
          </div>
        )}

        {kind === 'input' && (
          <label className="field">Correct answer
            <input type="text" value={typed} onChange={(e) => setTyped(e.target.value)} placeholder="e.g. 34   or   5, 8, 11   or   3n + 2" />
            <span className="small muted">A number, a list of numbers, or an expression like 3n + 2. For words, separate different allowed answers with | (e.g. pentagon | regular pentagon).</span>
          </label>
        )}

        {kind === 'ar' && (
          <>
            <label className="field">Assertion (A)<textarea value={assertion} onChange={(e) => setAssertion(e.target.value)} /></label>
            <label className="field">Reason (R)<textarea value={reason} onChange={(e) => setReason(e.target.value)} /></label>
            <div className="field"><strong className="small">Correct option</strong>
              {AR_OPTIONS.map((o) => (
                <label key={o.key} className="row" style={{ flexWrap: 'nowrap', fontWeight: 400 }}>
                  <input type="radio" name="ar" checked={arAns === o.key} onChange={() => setArAns(o.key)} style={{ width: 22, height: 22 }} />
                  <span><strong>({o.key})</strong> {o.text}</span>
                </label>
              ))}
            </div>
          </>
        )}

        <div className="field"><strong className="small">Hints (optional — small steps towards the answer)</strong>
          {hints.map((h, i) => (
            <input key={i} type="text" value={h} placeholder={`Hint ${i + 1}`} onChange={(e) => setHints(hints.map((x, k) => (k === i ? e.target.value : x)))} />
          ))}
        </div>

        <label className="field">Worked solution (optional — one step per line)
          <textarea value={solution} onChange={(e) => setSolution(e.target.value)} />
        </label>

        {error && <div className="feedback bad">{error}</div>}
        <div className="actions">
          <button className="btn primary big" onClick={save}>Save question</button>
          <button className="btn big" onClick={() => nav('/my-questions')}>Cancel</button>
        </div>
      </div>
    </div>
  );
}
