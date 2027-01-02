import { CheckCircle2, Copy, Lightbulb, BookOpen, PencilLine, XCircle, ArrowRight, Eye, PartyPopper, HelpCircle, Flag, Repeat, MailOpen } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import type { Question, Response } from '../types';
import { ALL_BANK, ALL_GENERATORS, SUBJECTS, bankQuestion, getTopic, getUnit, lessonFor, topicHasPractice, unitLabel, unitsOf } from '../content';
import type { SubjectId } from '../types';
import { fromGenerator } from '../lib/picker';
import { makeRng } from '../lib/rng';
import { ANSWERS } from '../content/answers';
import { answerText, isAnswered, isCorrect, isHindi, isMarathi, matchRightCount, responseText } from '../lib/check';
import { Speak, speakLangFor } from '../components/Speak';
import { ReportButton, questionTarget } from '../components/Report';
import { AskButton } from '../components/Ask';
import { Rich } from '../components/Rich';
import { nextQuestion, arTopicIds, type Scope } from '../lib/picker';
import { getState, recordAttempt, update, useAppState, type Mode } from '../lib/store';
import { sounds } from '../lib/sound';
import { QuestionView } from '../components/QuestionView';
import { Scratchpad } from '../components/Scratchpad';
import { Hints, Modal, Solution, TopBar, useToast } from '../components/ui';
import { copyText, questionPlain } from '../lib/util';
import { HelpPanel, similarExample } from '../components/HelpPanel';
import { Block, blockVoice } from './Lesson';
import { AR_OPTIONS } from '../lib/check';

const LEVEL = ['', 'Easy', 'Medium', 'Hard'];

interface Setup {
  title: string;
  crumb: string;
  back: string;
  mode: Mode;
  scope?: Scope;
  queue?: Question[];
}

function useSetup(kind: string, id: string, runKey: number): Setup | null {
  const s = getState();
  return useMemo(() => {
    if (kind === 'topic') {
      const t = getTopic(id);
      if (!t) return null;
      return { title: t.topic.title, crumb: t.topic.code === unitLabel(t.unit) || t.topic.title.startsWith(t.topic.code) ? unitLabel(t.unit) : `${unitLabel(t.unit)} · ${t.topic.code}`, back: `/unit/${t.unit.id}`, mode: 'practice', scope: { topicIds: [id] } };
    }
    if (kind === 'unit') {
      const u = getUnit(id);
      if (!u) return null;
      return { title: `${u.title} — mixed`, crumb: unitLabel(u), back: `/unit/${u.id}`, mode: 'practice', scope: { topicIds: u.topics.map((t) => t.id) } };
    }
    if (kind === 'ar') {
      return { title: 'Assertion & Reasoning', crumb: 'All units', back: '/unit/skills', mode: 'practice', scope: { topicIds: arTopicIds(s.customQuestions), onlyAR: true } };
    }
    if (kind === 'subject') {
      const subj = SUBJECTS.find((x) => x.id === id);
      if (!subj) return null;
      const topicIds = unitsOf(id as SubjectId).filter((u) => u.kind !== 'skills').flatMap((u) => u.topics.map((t) => t.id)).filter((t) => topicHasPractice(t, s.customQuestions));
      return { title: `${subj.name} — all mixed`, crumb: subj.name, back: `/${id}?tab=practice`, mode: 'practice', scope: { topicIds } };
    }
    if (kind === 'mistakes') {
      const subj = SUBJECTS.find((x) => x.id === id);
      const entries = Object.values(s.mistakes)
        .filter((e) => !subj || getTopic(e.topicId)?.unit.subject === subj.id)
        .sort((a, b) => a.lastAt - b.lastAt).slice(0, s.settings.sessionLength);
      return { title: 'Fix my mistakes', crumb: subj ? `${subj.name} · mistake notebook` : 'Mistake notebook', back: subj ? `/${subj.id}?tab=mistakes` : '/mistakes', mode: 'mistakes', queue: entries.map((e) => bankQuestion(e.qid) ?? e.q) };
    }
    if (kind === 'written') {
      // notebook questions of one unit, or of a whole subject
      const unit = getUnit(id);
      const subj = SUBJECTS.find((x) => x.id === (unit ? unit.subject : id));
      if (!subj) return null;
      const topicIds = new Set((unit ? [unit] : unitsOf(subj.id as SubjectId)).flatMap((u) => u.topics.map((t) => t.id)));
      const rng = makeRng();
      const qs = [
        ...ALL_BANK.filter((q) => q.type === 'write' && topicIds.has(q.topicId)),
        ...s.customQuestions.filter((q) => q.type === 'write' && topicIds.has(q.topicId)),
        ...ALL_GENERATORS.filter((g) => g.notebook && topicIds.has(g.topicId)).map((g) => fromGenerator(g)),
      ];
      return { title: unit ? `${unit.title} — written answers` : `${subj.name} — written answers`, crumb: unit ? unitLabel(unit) : subj.name, back: `/${subj.id}?tab=written`, mode: 'practice', queue: rng.shuffle(qs).slice(0, s.settings.sessionLength) };
    }
    return null;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kind, id, runKey]);
}

type Status = 'answering' | 'right' | 'revealed';

export function Practice() {
  const { kind = '', id = '' } = useParams();
  const [runKey, setRunKey] = useState(0);
  const setup = useSetup(kind, id, runKey);
  const nav = useNavigate();
  const s = useAppState();
  const toast = useToast();

  const seen = useRef(new Set<string>());
  const [q, setQ] = useState<Question | null>(null);
  const [num, setNum] = useState(0);
  const [results, setResults] = useState<{ firstTry: boolean; solved: boolean; fixed: boolean; qid: string }[]>([]);
  const [response, setResponse] = useState<Response>(null);
  /** what she typed in wrong tries, so a problem report shows it */
  const [tried, setTried] = useState<string[]>([]);
  const [wrong, setWrong] = useState(0);
  const [hints, setHints] = useState(0);
  const [status, setStatus] = useState<Status>('answering');
  const [eliminated, setEliminated] = useState<(number | string)[]>([]);
  const [shakeKey, setShakeKey] = useState(0);
  const [showSol, setShowSol] = useState(false);
  const [pad, setPad] = useState(false);
  const [done, setDone] = useState(false);
  const [arHelp, setArHelp] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [lessonOpen, setLessonOpen] = useState(false);
  const [showModel, setShowModel] = useState(false); // notebook questions: model answer shown
  const started = useRef(Date.now());

  const sessionLength = s.settings.sessionLength;
  const [extra, setExtra] = useState(0); // "Another like this" questions added to this session
  const total = (setup?.queue ? setup.queue.length : sessionLength) + extra;

  const show = useCallback((next: Question) => {
      seen.current.add(next.id);
      setQ(next);
      setResponse(null);
      setWrong(0);
      setTried([]);
      setHints(0);
      setStatus('answering');
      setEliminated([]);
      setShowSol(false);
      setHelpOpen(false);
      setLessonOpen(false);
      setShowModel(false);
      started.current = Date.now();
  }, []);

  const load = useCallback(
    (index: number) => {
      if (!setup) return;
      let next: Question | null = null;
      if (setup.queue) next = setup.queue[index] ?? null;
      else if (setup.scope) next = nextQuestion(setup.scope, getState(), seen.current);
      if (!next) {
        setDone(true);
        return;
      }
      show(next);
    },
    [setup, show],
  );

  // start / restart session
  useEffect(() => {
    if (!setup) return;
    seen.current = new Set();
    setNum(0);
    setExtra(0);
    setResults([]);
    setDone(false);
    load(0);
    if (setup.mode === 'practice') {
      const path = `/practice/${kind}/${id}`;
      update((st) => { st.lastPractice = { path, title: setup.title }; });
    }
  }, [setup, load, kind, id]);

  if (!setup) return <div className="empty">Nothing to practice here.</div>;
  if (setup.queue && setup.queue.length === 0)
    return (
      <div>
        <TopBar back={setup.back} title={setup.title} crumb={setup.crumb} />
        <div className="card empty"><PartyPopper size={40} /><p>Your mistake notebook is empty. Well done!</p></div>
      </div>
    );

  const maxTries = q?.type === 'tf' ? 1 : 3;
  const finish = (solved: boolean) => {
    if (!q) return;
    // Opening "What is this asking?" only explains the question, so it does not cancel first time.
    const firstTry = solved && wrong === 0 && hints === 0;
    recordAttempt({ q, firstTry, solved, wrongOnce: wrong > 0 || !solved, hints, ms: Date.now() - started.current, mode: setup.mode });
    setResults((r) => [...r, { firstTry, solved, fixed: solved && wrong === 0, qid: q.id }]);
  };

  const check = () => {
    if (!q || status !== 'answering' || !isAnswered(q, response)) return;
    if (isCorrect(q, response)) {
      sounds.correct();
      setStatus('right');
      finish(true);
      return;
    }
    sounds.wrong();
    setShakeKey((k) => k + 1);
    if (q.type === 'input') setTried((t) => [...t, String(response)]);
    const w = wrong + 1;
    setWrong(w);
    if (q.type === 'mcq' || q.type === 'ar') {
      setEliminated((e) => [...e, response as number | string]);
      setResponse(null);
    }
    if (w >= maxTries) {
      setStatus('revealed');
      setShowSol(true);
      // record with the updated wrong count
      recordAttempt({ q, firstTry: false, solved: false, wrongOnce: true, hints, ms: Date.now() - started.current, mode: setup.mode });
      setResults((r) => [...r, { firstTry: false, solved: false, fixed: false, qid: q.id }]);
    } else if (hints < q.hints.length) {
      setHints((h) => Math.max(h, w));
    }
  };

  /** Notebook questions: she compares with the model answer and marks herself. */
  const selfMark = (gotIt: boolean) => {
    if (!q || status !== 'answering') return;
    if (gotIt) {
      sounds.correct();
      setStatus('right');
      finish(true);
    } else {
      setStatus('revealed');
      setShowSol(true);
      finish(false);
    }
  };

  const reveal = () => {
    if (!q || status !== 'answering') return;
    setStatus('revealed');
    setShowSol(true);
    finish(false);
  };

  const next = () => {
    const n = num + 1;
    if (n >= total) {
      sounds.done();
      setDone(true);
      update((st) => {
        st.lastSession = {
          at: Date.now(), title: setup.title, mode: setup.mode, total: results.length,
          firstTry: results.filter((r) => r.firstTry).length, solved: results.filter((r) => r.solved).length,
          addedOrKept: results.filter((r) => !r.fixed).length, qids: results.map((r) => r.qid),
        };
      });
      return;
    }
    setNum(n);
    load(n - extra);
  };

  /** One more question of the same kind (new numbers, or another fact or word), added to this session. */
  const anotherLike = () => {
    if (!q) return;
    let ex = similarExample(q, s.customQuestions);
    // a generated question: keep trying new numbers until it is one she has not had in this session
    for (let k = 0; ex && seen.current.has(ex.id) && k < 5; k++) ex = similarExample(ex, s.customQuestions);
    // nothing new of exactly this kind: another question from the same topic
    if (!ex || seen.current.has(ex.id)) ex = nextQuestion({ topicIds: [q.topicId] }, getState(), seen.current);
    if (!ex || seen.current.has(ex.id)) {
      toast('No other question like this one yet.');
      return;
    }
    setExtra((e) => e + 1);
    setNum(num + 1);
    show(ex);
  };

  const copyQuestion = async () => {
    if (!q) return;
    const ok = await copyText(questionPlain(q).join('\n'));
    toast(ok ? 'Question copied! You can paste it anywhere.' : 'Could not copy — please try again.');
  };

  const openHelp = () => {
    setHelpOpen(true);
  };

  if (done) {
    const ft = results.filter((r) => r.firstTry).length;
    const solved = results.filter((r) => r.solved).length;
    const fixed = results.filter((r) => r.fixed).length;
    const hinted = results.filter((r) => r.fixed && !r.firstTry).length;
    const retried = results.filter((r) => r.solved && !r.fixed).length;
    const notebook = results.length - fixed;

    return (
      <div style={{ maxWidth: 640 }}>
        <TopBar back={setup.back} title={setup.title} crumb={setup.crumb} />
        <div className="card center celebrate" style={{ padding: 28 }}>
          <PartyPopper size={48} color="var(--accent)" />
          <h2 style={{ marginTop: 8 }}>Session complete!</h2>
          {setup.mode === 'mistakes' ? (
            <>
              <p style={{ fontSize: '1.2rem' }}><strong>{fixed}</strong> of {results.length} fixed and removed from your notebook</p>
              {results.length - fixed > 0 && <p className="muted">{results.length - fixed} still in your notebook. Try them again later — get them right on your first go.</p>}
            </>
          ) : (
            <>
              <p style={{ fontSize: '1.2rem' }}><strong>{ft}</strong> of {results.length} right first time</p>
              <p className="muted">{hinted > 0 && `${hinted} more right after using a hint. `}
                {retried > 0 && `${retried} right after another try. `}
                {results.length - solved > 0 && `${results.length - solved} not solved. `}</p>
              {notebook > 0 && <p className="muted"><strong>{notebook}</strong> {notebook === 1 ? 'question' : 'questions'} went into your mistake notebook (every question that needed more than one try).</p>}
            </>
          )}
          <div className="actions" style={{ justifyContent: 'center' }}>
            {(setup.mode !== 'mistakes' || Object.keys(s.mistakes).length > 0) && (
              <button className="btn primary big" onClick={() => setRunKey((k) => k + 1)}>{setup.mode === 'mistakes' ? 'Keep fixing' : `${sessionLength} more questions`}</button>
            )}
            <button className="btn big" onClick={() => nav(setup.back)}>Done</button>
          </div>
          <div style={{ marginTop: 14 }}>
            <Link to="/report" className="btn small ghost"><Flag size={16} /> Something counted wrong? Report it</Link>
          </div>
        </div>
      </div>
    );
  }

  if (!q) return null;
  const topic = getTopic(q.topicId);
  const level = s.topicStats[q.topicId]?.level ?? 1;
  const mark = status === 'right' ? 'right' : null;
  const lesson = lessonFor(q.topicId);
  const hasLesson = !!lesson;
  const asked = s.reports.find((r) => r.where === 'question' && r.qid === `ask:${q.id}` && ANSWERS[r.id]);
  const answered = asked ? ANSWERS[asked.id] : null;

  return (
    <div>
      <TopBar
        back={setup.back}
        title={setup.title}
        crumb={setup.crumb}
        right={
          <button className={`btn ${pad ? 'primary' : ''}`} onClick={() => setPad(!pad)}>
            <PencilLine size={18} /> Rough work
          </button>
        }
      />
      <div className={`work ${pad ? 'with-pad' : ''}`}>
        <div>
          <div className="card qcard">
            <div className="qhead">
              <span className="chip primary">Question {num + 1} of {total}</span>
              {topic && kind !== 'topic' && <span className="chip">{topic.topic.code} {topic.topic.title}</span>}
              {setup.mode === 'practice' && <span className="chip">{LEVEL[level]}</span>}
              {q.source === 'custom' && <span className="chip ok">My question</span>}
              <span className="spacer" />
              <button className="btn small ghost" onClick={copyQuestion} title="Copy this question" aria-label="Copy this question"><Copy size={16} /> Copy</button>
              <AskButton key={`ask${q.id}`} target={questionTarget(q, 'practice')} />
              <ReportButton key={q.id} target={questionTarget(q, 'practice', tried)} />
              {q.type === 'ar' && (
                <button className="btn small ghost" onClick={() => setArHelp(true)}><HelpCircle size={16} /> How to solve A&R</button>
              )}
            </div>

            {answered && (
              <div className="feedback info answered-note">
                <div className="title"><MailOpen size={20} /> You asked about this question — here is the answer</div>
                <Rich text={answered} />
              </div>
            )}
            <QuestionView
              q={q}
              response={response}
              onChange={(r) => status === 'answering' && setResponse(r)}
              onSubmit={check}
              locked={status !== 'answering'}
              mark={mark}
              revealCorrect={status === 'revealed'}
              eliminated={eliminated}
              shakeKey={shakeKey}
            />

            {status === 'answering' && wrong > 0 && (
              <div className="feedback bad">
                <div className="title"><XCircle size={20} /> Not quite.</div>
                {q.type === 'match' && <div>{matchRightCount(q, response)} of {q.pairs.length} pairs are right. Change the others. </div>}
                {hints > 0 ? 'Read the hint below and try again.' : 'Have another go!'} ({maxTries - wrong} {maxTries - wrong === 1 ? 'try' : 'tries'} left)
              </div>
            )}
            {status === 'right' && (
              <div className="feedback good">
                <div className="title"><CheckCircle2 size={22} /> {wrong === 0 && hints === 0 ? 'Correct — brilliant!' : 'Correct — well done for sticking with it!'}</div>
                {wrong === 0 && hints > 0 && setup.mode !== 'mistakes' && <p className="muted" style={{ margin: '4px 0 0' }}>You used a hint, so this one counts as “right with a hint”, not “right first time”.</p>}
                {setup.mode === 'mistakes' && (wrong === 0
                  ? <div>Fixed! This one is out of your mistake notebook.</div>
                  : <div>It stays in your notebook because the first try was wrong. Get it right on your first go next time to clear it.</div>)}
              </div>
            )}
            {status === 'revealed' && (
              <div className="feedback info">
                <div className="title"><Eye size={20} /> Here's the answer</div>
                <div>This question has gone into your mistake notebook so you can try it again later.</div>
              </div>
            )}

            <Hints hints={q.hints} shown={hints} />
            {q.type === 'write' && (showModel || status !== 'answering') && (
              <div className="model">
                <div className="row" style={{ gap: 6 }}><span className="label">Model answer</span>{(isMarathi(q) || isHindi(q)) && <Speak lang={isHindi(q) ? 'hi' : 'mr'} text={q.model} />}</div>
                <Rich className={isMarathi(q) || isHindi(q) ? 'lang-mr' : ''} text={q.model} />
                {q.modelEn && <Rich className="lang-en" text={q.modelEn} />}
              </div>
            )}
            {showSol && (q.type !== 'write' || q.solution.length > 0) && <Solution steps={q.solution} answer={q.type === 'write' ? undefined : answerText(q)} speakEn={speakLangFor(q.topicId) === 'en'} />}

            <div className="actions">
              {status === 'answering' ? (
                <>
                  {q.type === 'write' ? (
                    !showModel ? (
                      <button className="btn primary big" onClick={() => setShowModel(true)}>Show model answer</button>
                    ) : (
                      <>
                        <button className="btn primary big" onClick={() => selfMark(true)}><CheckCircle2 size={18} /> My answer matches</button>
                        <button className="btn big" onClick={() => selfMark(false)}><XCircle size={18} /> Not yet</button>
                      </>
                    )
                  ) : (
                    <button className="btn primary big" onClick={check} disabled={!isAnswered(q, response)}>Check</button>
                  )}
                  {q.type === 'write' && showModel ? null : hints < q.hints.length ? (
                    <button className="btn" onClick={() => setHints(hints + 1)}><Lightbulb size={18} /> Hint ({q.hints.length - hints} left)</button>
                  ) : (
                    <button className="btn" onClick={reveal}><Eye size={18} /> Show solution</button>
                  )}
                  <span className="spacer" />
                  {hasLesson && <button className="btn ghost" onClick={() => setLessonOpen(true)}><BookOpen size={18} /> Read the lesson</button>}
                  <button className="btn ghost" onClick={openHelp}><HelpCircle size={18} /> What is this asking?</button>
                </>
              ) : (
                <>
                  <button className="btn primary big" onClick={next}>{num + 1 >= total ? 'Finish' : 'Next question'} <ArrowRight size={18} /></button>
                  {q.type !== 'write' && <button className="btn" onClick={anotherLike}><Repeat size={18} /> Another like this</button>}
                  {status === 'right' && !showSol && q.solution.length > 0 && <button className="btn" onClick={() => setShowSol(true)}>See worked solution</button>}
                  <span className="spacer" />
                  {hasLesson && <button className="btn ghost" onClick={() => setLessonOpen(true)}><BookOpen size={18} /> Read the lesson</button>}
                  <button className="btn ghost" onClick={openHelp}><HelpCircle size={18} /> What is this asking?</button>
                </>
              )}
            </div>
          </div>
        </div>
        {pad && <Scratchpad resetKey={q.id} onClose={() => setPad(false)} />}
      </div>

      {helpOpen && (
        <HelpPanel
          q={q}
          answerSoFar={isAnswered(q, response) ? responseText(q, response) : ''}
          hintsSeen={q.hints.slice(0, hints)}
          hasLesson={hasLesson}
          onLesson={() => { setHelpOpen(false); setLessonOpen(true); }}
          onClose={() => setHelpOpen(false)}
        />
      )}

      {lessonOpen && lesson && (
        <Modal onClose={() => setLessonOpen(false)} wide>
          <div className="tutor-head">
            <BookOpen size={20} color="var(--primary)" />
            <strong style={{ flex: 1 }}>Lesson: {topic ? `${topic.topic.code} ${topic.topic.title}` : ''}</strong>
          </div>
          {lesson.map((b, i) => <Block key={i} b={b} say={topic ? blockVoice(topic.topic.id) : undefined} />)}
          <div className="actions" style={{ justifyContent: 'center' }}>
            <button className="btn primary big" onClick={() => setLessonOpen(false)}>Back to my question</button>
          </div>
        </Modal>
      )}

      {arHelp && (
        <Modal onClose={() => setArHelp(false)}>
          <h2>Solving Assertion & Reasoning</h2>
          <ol>
            <li><strong>Is A true?</strong> Work it out with numbers.</li>
            <li><strong>Is R true?</strong> Check it on its own.</li>
            <li><strong>Both true?</strong> Read "A <em>because</em> R". Is R the real reason?</li>
          </ol>
          <div className="stack small">
            {AR_OPTIONS.map((o) => <div key={o.key}><strong>({o.key})</strong> {o.text}</div>)}
          </div>
          <div className="actions">
            <button className="btn primary" onClick={() => setArHelp(false)}>Got it</button>
            <Link to="/learn/skills-ar" className="btn">Full lesson</Link>
          </div>
        </Modal>
      )}
    </div>
  );
}
