import { Keyboard, Calculator } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { Question, Response } from '../types';
import { AR_OPTIONS } from '../lib/check';
import { makeRng } from '../lib/rng';
import { Rich } from './Rich';
import { Keypad, isTouch } from './Keypad';

/** Stable shuffle per question id, so options don't jump around when coming back to a question. */
function optionOrder(q: Question): number[] {
  if (q.type !== 'mcq') return [];
  const idx = q.options.map((_, i) => i);
  if (q.fixedOrder) return idx;
  let h = 0;
  for (const c of q.id) h = (h * 31 + c.charCodeAt(0)) | 0;
  return makeRng(h).shuffle(idx);
}

export interface QuestionViewProps {
  q: Question;
  response: Response;
  onChange: (r: Response) => void;
  onSubmit?: () => void;
  locked?: boolean;
  /** After checking: mark the chosen answer right/wrong and (optionally) show the correct one */
  mark?: 'right' | 'wrong' | null;
  revealCorrect?: boolean;
  /** Wrong choices already tried (MCQ index or A&R letter) */
  eliminated?: (number | string)[];
  shakeKey?: number;
}

const LETTERS = 'ABCDEFGH';

export function QuestionView({ q, response, onChange, onSubmit, locked, mark, revealCorrect, eliminated = [], shakeKey }: QuestionViewProps) {
  const order = useMemo(() => optionOrder(q), [q]);
  const [shake, setShake] = useState(false);
  useEffect(() => {
    if (!shakeKey) return;
    setShake(true);
    const t = setTimeout(() => setShake(false), 350);
    return () => clearTimeout(t);
  }, [shakeKey]);

  const optClass = (isSel: boolean, isRight: boolean, isElim: boolean) => {
    if (revealCorrect && isRight) return 'opt right';
    if (isSel && mark === 'right') return 'opt right';
    if (isSel && mark === 'wrong') return 'opt wrong';
    if (isElim) return 'opt eliminated';
    return isSel ? 'opt selected' : 'opt';
  };

  return (
    <div className={shake ? 'shake' : ''}>
      {q.figure && <div className="figure" dangerouslySetInnerHTML={{ __html: q.figure }} />}

      {q.type === 'ar' ? (
        <div className="ar-box prompt">
          {q.prompt && <Rich text={q.prompt} />}
          <div className="ar-stmt"><b>Assertion (A): </b><Rich inline text={q.assertion} /></div>
          <div className="ar-stmt"><b>Reason (R): </b><Rich inline text={q.reason} /></div>
        </div>
      ) : (
        <Rich className="prompt" text={q.prompt} />
      )}

      {q.type === 'mcq' && (
        <div className="options">
          {order.map((oi, pos) => {
            const elim = eliminated.includes(oi);
            return (
              <button key={oi} type="button" className={optClass(response === oi, oi === q.answer, elim)} disabled={locked || elim} onClick={() => onChange(oi)}>
                <span className="key">{LETTERS[pos]}</span>
                <Rich inline text={q.options[oi]} />
              </button>
            );
          })}
        </div>
      )}

      {q.type === 'tf' && (
        <div className="tfrow">
          {[true, false].map((v) => (
            <button key={String(v)} type="button" className={optClass(response === v, v === q.answer, false)} disabled={locked} onClick={() => onChange(v)}>
              {v ? 'True' : 'False'}
            </button>
          ))}
        </div>
      )}

      {q.type === 'ar' && (
        <div className="options">
          {AR_OPTIONS.map((o) => {
            const elim = eliminated.includes(o.key);
            return (
              <button key={o.key} type="button" className={optClass(response === o.key, o.key === q.answer, elim)} disabled={locked || elim} onClick={() => onChange(o.key)}>
                <span className="key">{o.key}</span>
                <span>{o.text}</span>
              </button>
            );
          })}
        </div>
      )}

      {q.type === 'input' && (
        <TypedAnswer q={q} value={(response as string) ?? ''} onChange={onChange} onSubmit={onSubmit} locked={locked} mark={mark} />
      )}
    </div>
  );
}

function TypedAnswer({ q, value, onChange, onSubmit, locked, mark }: {
  q: Extract<Question, { type: 'input' }>;
  value: string;
  onChange: (r: Response) => void;
  onSubmit?: () => void;
  locked?: boolean;
  mark?: 'right' | 'wrong' | null;
}) {
  const touch = isTouch();
  const [pad, setPad] = useState(touch);
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (!touch && !locked) ref.current?.focus();
  }, [q.id, touch, locked]);

  const placeholder =
    q.answer.kind === 'numbers' ? 'e.g. 5, 8, 11, 14'
    : q.answer.kind === 'expr' ? `e.g. 3${q.answer.variable} + 2`
    : 'Your answer';

  const onKey = (k: string) => {
    if (locked) return;
    if (k === 'del') onChange(value.slice(0, -1));
    else if (k === 'clear') onChange('');
    else if (k === ',') onChange(value + ', ');
    else onChange(value + k);
  };

  return (
    <div>
      <div className="answer-row">
        {q.prefix && <span className="affix">{q.prefix}</span>}
        <input
          ref={ref}
          type="text"
          inputMode={pad ? 'none' : q.answer.kind === 'number' ? 'decimal' : 'text'}
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          placeholder={placeholder}
          value={value}
          disabled={locked}
          className={mark ?? ''}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') onSubmit?.();
          }}
        />
        {q.suffix && <span className="affix">{q.suffix}</span>}
        {!locked && (
          <button type="button" className="btn ghost icon-only" onClick={() => setPad(!pad)} title={pad ? 'Use keyboard' : 'Show keypad'} aria-label={pad ? 'Use keyboard' : 'Show keypad'}>
            {pad ? <Keyboard size={20} /> : <Calculator size={20} />}
          </button>
        )}
      </div>
      {pad && !locked && <Keypad spec={q.answer} onKey={onKey} />}
    </div>
  );
}
