import { Keyboard, Calculator, Mic } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { Question, Response } from '../types';
import { AR_OPTIONS, isHindi, isMarathi, parseMatch, tfLabel } from '../lib/check';
import { makeRng } from '../lib/rng';
import { Speak, speakLangFor } from './Speak';
import { canListen, firstNumber, listenOnce, logHeard, spokenNumbers } from '../lib/listen';
import { useToast } from './ui';
import { optionOrder } from '../lib/order';
import { Rich } from './Rich';
import { Keypad, isTouch } from './Keypad';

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
  const sayLang = speakLangFor(q.topicId);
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
        <div className="prompt-row">
          <Rich className="prompt" text={q.prompt} />
          {sayLang === 'mr' && <Speak text={q.prompt} />}
          {sayLang === 'hi' && <Speak lang="hi" text={[q.prompt, ...(q.type === 'mcq' ? order.map((oi) => q.options[oi]) : [])].join('। ')} />}
          {sayLang === 'en' && <Speak lang="en" text={[q.prompt, ...(q.type === 'mcq' ? order.map((oi, pos) => `${LETTERS[pos]}: ${q.options[oi]}`) : [])].join('. ')} />}
        </div>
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
          {[true, false].map((v) => {
            const cls = optClass(response === v, v === q.answer, false);
            // a clear tick or cross, because True/False buttons have no letter badge to colour
            const sign = cls.endsWith('right') ? '✓ ' : cls.endsWith('wrong') ? '✗ ' : response === v ? '● ' : '';
            return (
              <button key={String(v)} type="button" className={cls} disabled={locked} onClick={() => onChange(v)}>
                {sign && <span className="tfsign" aria-hidden="true">{sign}</span>}{tfLabel(q, v)}
              </button>
            );
          })}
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

      {q.type === 'match' && <MatchAnswer q={q} value={response} onChange={onChange} locked={locked} reveal={!!revealCorrect} />}

      {q.type === 'write' && q.marks && <div className="small muted" style={{ marginTop: -4 }}>({q.marks} mark{q.marks > 1 ? 's' : ''})</div>}
      {q.type === 'write' && (
        <div className="write-note">✍️ Write your answer in your notebook. Then compare it with the <strong>model answer</strong>.</div>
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
  const [pad, setPad] = useState(touch && q.answer.kind !== 'text');
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (!touch && !locked) ref.current?.focus();
  }, [q.id, touch, locked]);

  // say the answer instead of typing it (English subjects only; fills the box, she still presses Check)
  const toast = useToast();
  const voice = canListen() && !isMarathi(q) && !isHindi(q) && q.answer.kind !== 'expr';
  const [listening, setListening] = useState(false);
  const stop = useRef<() => void>(() => {});
  useEffect(() => () => stop.current(), [q.id]);
  const talk = () => {
    if (listening) { stop.current(); return; }
    setListening(true);
    stop.current = listenOnce({
      onWords: (alts) => {
        const kind = q.answer.kind;
        logHeard(`${q.id} · heard "${alts.slice(0, 3).join('" / "')}"`);
        if (q.answer.kind === 'number') {
          const n = firstNumber(alts, q.answer.value);
          if (n !== null) onChange(String(n));
          else toast(`Heard "${alts[0]}" — say just the number.`);
        } else if (kind === 'numbers') {
          const ns = spokenNumbers(alts[0]);
          if (ns.length) onChange(ns.join(', '));
          else toast(`Heard "${alts[0]}" — say the numbers.`);
        } else {
          onChange(alts[0]);
        }
      },
      onError: (e) => {
        if (e === 'denied') toast('Please allow the microphone for this app.');
        else if (e === 'offline') toast('Speaking needs internet — please type it.');
        else if (e === 'nothing') toast('Didn’t hear anything — tap 🎤 and speak.');
      },
      onEnd: () => setListening(false),
    });
  };

  const placeholder =
    q.answer.kind === 'numbers' ? 'e.g. 5, 8, 11, 14'
    : q.answer.kind === 'expr' ? `e.g. 3${q.answer.variable} + 2`
    : isHindi(q) ? 'उत्तर हिंदी में लिखो'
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
        {!locked && voice && (
          <button type="button" className={`btn ghost icon-only ${listening ? 'mic-on' : ''}`} onClick={talk} title="Say your answer" aria-label={listening ? 'Stop listening' : 'Say your answer'}>
            <Mic size={20} />
          </button>
        )}
      </div>
      {pad && !locked && <Keypad spec={q.answer} onKey={onKey} />}
    </div>
  );
}

const PAIR_COLOURS = ['#4f46e5', '#db2777', '#059669', '#d97706', '#0284c7', '#7c3aed', '#dc2626', '#65a30d'];

/** जोड्या जुळवा: tap a left item, then its partner on the right. */
function MatchAnswer({ q, value, onChange, locked, reveal }: {
  q: Extract<Question, { type: 'match' }>;
  value: Response;
  onChange: (r: Response) => void;
  locked?: boolean;
  reveal: boolean;
}) {
  const n = q.pairs.length;
  const order = useMemo(() => {
    let h = 7;
    for (const c of q.id) h = (h * 31 + c.charCodeAt(0)) | 0;
    let o = makeRng(h).shuffle(q.pairs.map((_, i) => i));
    if (n > 1 && o.every((v, i) => v === i)) o = [...o.slice(1), o[0]]; // never already in order
    return o;
  }, [q.id, n]);
  const m = parseMatch(value, n);
  const shown = reveal ? q.pairs.map((_, i) => i) : m;
  const [sel, setSel] = useState<number | null>(null);
  useEffect(() => setSel(null), [q.id]);

  const set = (next: number[]) => onChange(next.join(','));
  const tapLeft = (i: number) => {
    if (locked) return;
    if (m[i] >= 0) {
      const next = [...m];
      next[i] = -1;
      set(next);
      setSel(i);
      return;
    }
    setSel(sel === i ? null : i);
  };
  const tapRight = (ri: number) => {
    if (locked) return;
    const owner = m.indexOf(ri);
    if (sel === null) {
      if (owner >= 0) {
        const next = [...m];
        next[owner] = -1;
        set(next);
      }
      return;
    }
    const next = m.map((v) => (v === ri ? -1 : v));
    next[sel] = ri;
    set(next);
    const free = next.findIndex((v) => v < 0);
    setSel(free >= 0 ? free : null);
  };
  const colourOf = (leftIdx: number) => PAIR_COLOURS[leftIdx % PAIR_COLOURS.length];

  return (
    <div className="match">
      <div className="match-col">
        <div className="match-title">{q.leftTitle ?? "'अ' गट"}</div>
        {q.pairs.map(([a], i) => {
          const paired = shown[i] >= 0;
          const wrong = locked && !reveal && paired && shown[i] !== i;
          return (
            <button key={i} type="button" disabled={locked} onClick={() => tapLeft(i)}
              className={`match-item ${sel === i ? 'sel' : ''} ${paired ? 'paired' : ''} ${wrong ? 'wrong' : ''}`}
              style={paired ? { borderColor: colourOf(i), boxShadow: `inset 6px 0 0 ${colourOf(i)}` } : undefined}>
              <span className="match-num" style={paired ? { background: colourOf(i) } : undefined}>{i + 1}</span>
              <Rich inline text={a} />
            </button>
          );
        })}
      </div>
      <div className="match-col">
        <div className="match-title">{q.rightTitle ?? "'ब' गट"}</div>
        {order.map((ri) => {
          const owner = shown.indexOf(ri);
          return (
            <button key={ri} type="button" disabled={locked} onClick={() => tapRight(ri)}
              className={`match-item ${owner >= 0 ? 'paired' : ''} ${sel !== null && owner < 0 ? 'target' : ''}`}
              style={owner >= 0 ? { borderColor: colourOf(owner), boxShadow: `inset -6px 0 0 ${colourOf(owner)}` } : undefined}>
              <Rich inline text={q.pairs[ri][1]} />
              {owner >= 0 && <span className="match-num" style={{ background: colourOf(owner) }}>{owner + 1}</span>}
            </button>
          );
        })}
      </div>
      {!locked && <div className="match-help small muted">{sel !== null ? `Now tap the partner for ${sel + 1} on the right.` : 'Tap an item on the left, then its partner on the right. Tap a pair again to undo it.'}</div>}
    </div>
  );
}
