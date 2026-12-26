import { ChevronRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SUBJECTS, unitHasContent, unitLabel, unitsOf } from '../content';
import type { SubjectId } from '../types';
import { update, useAppState } from '../lib/store';
import { Bar, TopBar } from '../components/ui';
import { accuracyClass } from '../lib/util';

export function Subject({ subject }: { subject: SubjectId }) {
  const s = useAppState();
  const subj = SUBJECTS.find((x) => x.id === subject)!;
  const mr = subject === 'marathi';
  const hi = subject === 'hindi';
  const written = subject === 'science' || subject === 'ss' || hi; // subjects with chapters and written answers
  const toggle = (id: string) =>
    update((st) => {
      st.studyingNow = st.studyingNow.includes(id) ? st.studyingNow.filter((x) => x !== id) : [...st.studyingNow, id];
    });

  return (
    <div>
      <TopBar title={mr ? 'मराठी (Marathi)' : hi ? 'हिंदी (Hindi)' : subj.name} crumb={subj.book} />
      <p className="muted small" style={{ marginTop: -8 }}>Tap ☆ to mark the {mr ? 'lessons' : written ? 'chapters' : 'units'} you're studying in class now — they appear on the Home screen.</p>
      {written && <p className="muted small">✍️ Some questions are written answers: write them in your notebook, then compare with the model answer and mark yourself.</p>}
      {hi && <p className="muted small">🔊 Tap the speaker buttons to hear Hindi read aloud. Some answers you can type in Hindi; you can also choose from options.</p>}
      {mr && <p className="muted small">🔊 Tap the speaker buttons to hear Marathi read aloud. Written answers go in your notebook — the app shows model answers to compare.</p>}
      <div className="card" style={{ padding: '4px 14px' }}>
        {unitsOf(subject).filter((u) => u.kind !== 'skills').map((u) => {
          const ready = unitHasContent(u.id, s.customQuestions);
          const stats = u.topics.map((t) => s.topicStats[t.id]).filter(Boolean);
          const att = stats.reduce((a, b) => a + b!.attempts, 0);
          const ok = stats.reduce((a, b) => a + b!.firstTry, 0);
          const acc = att ? ok / att : null;
          const star = s.studyingNow.includes(u.id);
          return (
            <div key={u.id} className="list-row">
              <div className={`unit-num ${u.kind === 'project' || u.kind === 'grammar' ? 'project' : ready ? 'ready' : ''}`}>{u.kind === 'project' ? `P${u.number}` : u.kind === 'grammar' ? 'व्या' : u.number}</div>
              <Link to={`/unit/${u.id}`} style={{ flex: 1, minWidth: 0, color: 'var(--ink)' }}>
                <div style={{ fontWeight: 700 }}>{u.title}</div>
                <div className="muted small">
                  {unitLabel(u)}{u.strand && u.strand !== 'Project' ? ' · ' + u.strand : ''}{u.pages ? ` · pages ${u.pages}` : ''}
                  {!ready && ' · coming soon'}
                </div>
                {acc !== null && <div style={{ maxWidth: 220, marginTop: 6 }}><Bar value={acc} cls={accuracyClass(acc)} /></div>}
              </Link>
              <button className="btn ghost icon-only" aria-label={star ? 'Remove from studying now' : 'Mark as studying now'} onClick={() => toggle(u.id)}>
                <Star size={22} fill={star ? 'var(--accent)' : 'none'} color={star ? 'var(--accent)' : 'var(--ink-2)'} />
              </button>
              <ChevronRight size={18} className="muted" />
            </div>
          );
        })}
      </div>
    </div>
  );
}
