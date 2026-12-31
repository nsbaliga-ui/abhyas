import { useSearchParams } from 'react-router-dom';
import type { SubjectId } from '../types';
import { SUBJECTS } from '../content';
import { SUBJECT_TABS } from './subjectTabs';

// She studies one subject at a time, so pages like Mock test, Exam practice, Mistakes and Progress
// show ONE subject, chosen with this row of buttons. The choice is kept in the page address (?subject=…),
// so the Back button and links from a subject page keep it.

const KEY = 'abhyas:last-subject';
const ids = SUBJECT_TABS.map((t) => t.id);
const isSubject = (v: string | null): v is SubjectId => !!v && (ids as string[]).includes(v);

export function lastSubject(): SubjectId | null {
  try { const v = sessionStorage.getItem(KEY); return isSubject(v) ? v : null; } catch { return null; }
}

/** The subject in the address, else the last one she picked, else `fallback`. */
export function useSubjectParam(fallback: SubjectId, allowed: SubjectId[] = ids): [SubjectId, (s: SubjectId) => void] {
  const [params, setParams] = useSearchParams();
  const fromUrl = params.get('subject');
  const last = lastSubject();
  const subject = isSubject(fromUrl) && allowed.includes(fromUrl) ? fromUrl : last && allowed.includes(last) ? last : allowed.includes(fallback) ? fallback : allowed[0] ?? fallback;
  const set = (s: SubjectId) => {
    try { sessionStorage.setItem(KEY, s); } catch { /* private mode */ }
    const next = new URLSearchParams(params);
    next.set('subject', s);
    next.delete('units');
    setParams(next, { replace: true });
  };
  return [subject, set];
}

export function SubjectPicker({ value, onChange, allowed = ids, counts }: { value: SubjectId; onChange: (s: SubjectId) => void; allowed?: SubjectId[]; counts?: Partial<Record<SubjectId, number>> }) {
  return (
    <div className="subjpick" role="tablist" aria-label="Subject">
      {SUBJECT_TABS.filter((t) => allowed.includes(t.id)).map(({ id, label, icon: Icon }) => {
        const on = id === value;
        const color = SUBJECTS.find((x) => x.id === id)?.color;
        return (
          <button key={id} type="button" role="tab" aria-selected={on} className={`btn pick ${on ? 'primary' : ''}`} style={on ? { background: color, borderColor: color } : undefined} onClick={() => onChange(id)}>
            <Icon size={18} /> {label}{counts?.[id] ? <span className="navbadge">{counts[id]}</span> : null}
          </button>
        );
      })}
    </div>
  );
}
