import { BookOpen, ExternalLink, HelpCircle, Search, Target, X, PenLine } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { Question } from '../types';
import { ALL_GENERATORS, bankFor, isARGenerator } from '../content';
import { answerShape, explainFor, genIdOf, wordsIn } from '../content/explain';
import { answerText, isHindi, isMarathi } from '../lib/check';
import { fromGenerator } from '../lib/picker';
import { useAppState } from '../lib/store';
import { copyText, helpPrompt } from '../lib/util';
import { Rich } from './Rich';
import { QuestionView } from './QuestionView';
import { useToast } from './ui';
import { Speak, speakLangFor } from './Speak';

/** A different question of the same kind, with its worked solution. */
export function similarExample(q: Question, custom: Question[]): Question | null {
  const gid = genIdOf(q);
  const seed = Number(q.id.split(':').pop()) || 1;
  if (gid) {
    const g = ALL_GENERATORS.find((x) => x.id === gid);
    if (g) {
      // try a few seeds and keep one that looks different from her question
      let last: Question | null = null;
      for (let k = 1; k < 6; k++) {
        const ex = fromGenerator(g, (seed + k * 7919) % 2147483647);
        if (answerText(ex) !== answerText(q)) return ex;
        if (ex.prompt !== q.prompt) last = ex;
      }
      // True/False or fixed-order questions often share the answer; a new prompt is still a fair example
      if (last) return last;
    }
  }
  // same topic, same kind of question
  const sameKind = (t: Question['type']) => t === q.type;
  const gens = ALL_GENERATORS.filter((g) => g.topicId === q.topicId && (q.type === 'ar') === isARGenerator(g));
  for (const g of gens) {
    const ex = fromGenerator(g, seed + 11);
    if (sameKind(ex.type)) return ex;
  }
  const bank = bankFor(q.topicId, custom).filter((b) => b.id !== q.id && sameKind(b.type) && b.solution.length > 0);
  if (bank.length) return bank[Math.abs(hash(q.id)) % bank.length];
  if (gens.length) return fromGenerator(gens[0], seed + 11);
  return null;
}

function hash(s: string) {
  let h = 0;
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0;
  return h;
}

interface Props {
  q: Question;
  answerSoFar: string;
  hintsSeen: string[];
  hasLesson: boolean;
  onLesson: () => void;
  onClose: () => void;
}

export function HelpPanel({ q, answerSoFar, hintsSeen, hasLesson, onLesson, onClose }: Props) {
  const { customQuestions } = useAppState();
  const toast = useToast();
  const ex = useMemo(() => explainFor(q), [q]);
  const words = useMemo(() => wordsIn(q.type === 'ar' ? `${q.prompt} ${q.assertion} ${q.reason} assertion reason` : `${q.prompt} ${q.type === 'mcq' ? q.options.join(' ') : ''}`), [q]);
  const example = useMemo(() => similarExample(q, customQuestions), [q, customQuestions]);
  const [steps, setSteps] = useState(0);

  const openWeb = async () => {
    const ok = await copyText(helpPrompt(q, answerSoFar, hintsSeen));
    toast(ok ? 'Question copied! In Gemini, paste it (Ctrl+V, or long-press → Paste).' : 'Could not copy — please try again.');
    window.open('https://gemini.google.com/app', '_blank', 'noopener');
  };

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal wide helpbox" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label="What is this question asking?">
        <div className="tutor-head">
          <HelpCircle size={22} color="var(--primary)" />
          <strong style={{ flex: 1 }}>What is this question asking?</strong>
          {speakLangFor(q.topicId) === 'en' && <Speak lang="en" text={[ex.context, `You are given: ${ex.given}`, `You must find: ${ex.find}`, ex.start ? `How to start: ${ex.start}` : ''].filter(Boolean).join('. ')} />}
          <button className="btn small ghost" onClick={onClose} aria-label="Close"><X size={18} /></button>
        </div>

        {ex.context && <Rich className="help-context" text={ex.context} />}

        <div className="help-grid">
          <div className="help-part">
            <div className="label">📋 You are given</div>
            <Rich text={ex.given} />
          </div>
          <div className="help-part find">
            <div className="label"><Target size={15} style={{ verticalAlign: '-2px' }} /> You must find</div>
            <Rich text={ex.find} />
          </div>
        </div>

        {ex.start && (
          <div className="help-part start">
            <div className="label">👣 How to start</div>
            <Rich text={ex.start} />
          </div>
        )}

        <div className="help-part">
          <div className="label"><PenLine size={15} style={{ verticalAlign: '-2px' }} /> Your answer should look like</div>
          <div>{answerShape(q)}</div>
        </div>

        {words.length > 0 && (
          <div className="help-part">
            <div className="label"><Search size={15} style={{ verticalAlign: '-2px' }} /> Words in this question</div>
            <dl className="gloss">
              {words.map((w) => (
                <div key={w.word}><dt>{w.word}</dt><dd>{w.meaning}</dd></div>
              ))}
            </dl>
          </div>
        )}

        {example && (
          <div className="card example lesson-block" style={{ marginTop: 4 }}>
            <strong>A similar example, solved</strong>
            <div className="small muted" style={{ marginBottom: 6 }}>{isMarathi(q) || isHindi(q) ? 'Different words, same idea. Watch how it’s done, then try yours.' : 'Different numbers, same idea. Watch how it’s done, then try yours.'}</div>
            {example.type === 'input' ? (
              <>
                {example.figure && <div className="figure" dangerouslySetInnerHTML={{ __html: example.figure }} />}
                <Rich className="prompt" text={example.prompt} />
              </>
            ) : (
              <QuestionView q={example} response={null} onChange={() => {}} locked mark={null} revealCorrect={steps >= example.solution.length} />
            )}
            <div className="steps">
              {example.solution.slice(0, steps).map((s, i) => (
                <div key={i} className="step"><Rich inline text={s} /></div>
              ))}
              {steps >= example.solution.length && <div className="step"><strong>Answer: </strong><Rich inline text={answerText(example)} /></div>}
            </div>
            <div className="actions" style={{ marginTop: 10 }}>
              {steps < example.solution.length ? (
                <>
                  <button className="btn small primary" onClick={() => setSteps(steps + 1)}>{steps === 0 ? 'Show first step' : 'Next step'}</button>
                  {steps > 0 && <button className="btn small ghost" onClick={() => setSteps(example.solution.length)}>Show all</button>}
                </>
              ) : (
                <button className="btn small ghost" onClick={() => setSteps(0)}>Hide steps</button>
              )}
            </div>
          </div>
        )}

        <div className="actions">
          <button className="btn primary big" onClick={onClose}>Back to my question</button>
          {hasLesson && <button className="btn" onClick={onLesson}><BookOpen size={18} /> Read the lesson</button>}
          <span className="spacer" />
          <button className="btn ghost" onClick={openWeb} title="Copies the question and opens Gemini"><ExternalLink size={16} /> Still stuck? Ask Gemini</button>
        </div>
      </div>
    </div>
  );
}
