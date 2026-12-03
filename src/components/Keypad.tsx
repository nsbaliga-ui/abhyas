import { Delete } from 'lucide-react';
import type { AnswerSpec } from '../types';

/** On-screen maths keypad — handy on the tablet, so the big Android keyboard doesn't cover the question. */
export function Keypad({ spec, onKey }: { spec: AnswerSpec; onKey: (k: string) => void }) {
  const extra =
    spec.kind === 'expr' ? [spec.variable, '+', '(', ')']
    : spec.kind === 'numbers' ? [',', '/', '%', ' ']
    : ['/', '%', ' ', ''];
  const keys = ['7', '8', '9', '−', 'del', '4', '5', '6', extra[0], extra[1], '1', '2', '3', extra[2], extra[3], '0', '.', 'clear'];
  return (
    <div className="keypad" role="group" aria-label="Number keypad">
      {keys.map((k, i) =>
        k === '' || k === ' ' ? (
          <span key={i} />
        ) : k === 'del' ? (
          <button key={i} type="button" className="fn" onClick={() => onKey('del')} aria-label="Delete">
            <Delete size={20} />
          </button>
        ) : k === 'clear' ? (
          <button key={i} type="button" className="fn" onClick={() => onKey('clear')} style={{ gridColumn: 'span 3', fontSize: '0.95rem' }}>
            Clear
          </button>
        ) : (
          <button key={i} type="button" className={/[0-9.]/.test(k) ? '' : 'fn'} onClick={() => onKey(k === '−' ? '-' : k)}>
            {k}
          </button>
        ),
      )}
    </div>
  );
}

export const isTouch = () => typeof window !== 'undefined' && window.matchMedia?.('(pointer: coarse)').matches;
