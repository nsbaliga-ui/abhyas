import { ChevronLeft, Lightbulb } from 'lucide-react';
import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { Rich } from './Rich';
import { Speak } from './Speak';

export function TopBar({ title, crumb, back, right }: { title: string; crumb?: string; back?: string | true; right?: ReactNode }) {
  const nav = useNavigate();
  return (
    <div className="topbar">
      {back && (
        <button className="btn ghost icon-only" aria-label="Back" onClick={() => (back === true ? nav(-1) : nav(back))}>
          <ChevronLeft size={24} />
        </button>
      )}
      <div style={{ flex: 1, minWidth: 0 }}>
        {crumb && <div className="crumb">{crumb}</div>}
        <h1>{title}</h1>
      </div>
      {right}
    </div>
  );
}

export function Modal({ children, onClose, wide }: { children: ReactNode; onClose: () => void; wide?: boolean }) {
  return (
    <div className="overlay" onClick={onClose}>
      <div className={`modal ${wide ? 'wide' : ''}`} onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        {children}
      </div>
    </div>
  );
}

const ToastCtx = createContext<(msg: string) => void>(() => {});
export const useToast = () => useContext(ToastCtx);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [msg, setMsg] = useState<string | null>(null);
  const show = useCallback((m: string) => {
    setMsg(m);
    window.clearTimeout((show as any)._t);
    (show as any)._t = window.setTimeout(() => setMsg(null), 3500);
  }, []);
  return (
    <ToastCtx.Provider value={show}>
      {children}
      {msg && <div className="toast" role="status">{msg}</div>}
    </ToastCtx.Provider>
  );
}

export function Hints({ hints, shown }: { hints: string[]; shown: number }) {
  return (
    <>
      {hints.slice(0, shown).map((h, i) => (
        <div className="hint" key={i}>
          <div className="label"><Lightbulb size={14} style={{ verticalAlign: '-2px' }} /> Hint {i + 1}</div>
          <Rich text={h} />
        </div>
      ))}
    </>
  );
}

export function Solution({ steps, answer, speakEn }: { steps: string[]; answer?: string; speakEn?: boolean }) {
  return (
    <div className="solution">
      <div className="prompt-row"><strong style={{ flex: 1 }}>Worked solution</strong>{speakEn && <Speak lang="en" text={[...steps, answer ? `Answer: ${answer}` : ''].join('. ')} />}</div>
      <ol>
        {steps.map((s, i) => (
          <li key={i}><Rich inline text={s} /></li>
        ))}
      </ol>
      {answer && <p style={{ marginTop: 8 }}><strong>Answer: </strong><Rich inline text={answer} /></p>}
    </div>
  );
}

export function Bar({ value, cls }: { value: number; cls?: string }) {
  return (
    <div className={`bar ${cls ?? ''}`} role="progressbar" aria-valuenow={Math.round(value * 100)} aria-valuemin={0} aria-valuemax={100}>
      <span style={{ width: `${Math.max(0, Math.min(1, value)) * 100}%` }} />
    </div>
  );
}

export function Switch({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <label className="switch" aria-label={label}>
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span />
    </label>
  );
}

export function Seg<T extends string | number>({ value, options, onChange }: { value: T; options: { v: T; label: string }[]; onChange: (v: T) => void }) {
  return (
    <div className="seg">
      {options.map((o) => (
        <button key={String(o.v)} type="button" className={o.v === value ? 'on' : ''} onClick={() => onChange(o.v)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}
