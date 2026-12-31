import { BookOpen, ChevronRight, ClipboardCheck, Layers, NotebookPen, PenLine, Shuffle, Star, Target, Zap } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { ALL_BANK, ALL_GENERATORS, SUBJECTS, cardsFor, topicHasPractice, unitHasContent, unitLabel, unitsOf } from '../content';
import type { SubjectId, Unit } from '../types';
import { update, useAppState } from '../lib/store';
import { Bar, TopBar } from '../components/ui';
import { accuracyClass } from '../lib/util';
import { MistakeList } from './Mistakes';

type Tab = 'lessons' | 'practice' | 'test' | 'cards' | 'mistakes' | 'written' | 'drills';

/** Notebook (written) questions in a unit: bank questions plus notebook recipes. */
export function writtenCount(u: Unit): number {
  const ids = new Set(u.topics.map((t) => t.id));
  return ALL_BANK.filter((q) => q.type === 'write' && ids.has(q.topicId)).length + ALL_GENERATORS.filter((g) => g.notebook && ids.has(g.topicId)).length;
}

export function Subject({ subject }: { subject: SubjectId }) {
  const s = useAppState();
  const [params, setParams] = useSearchParams();
  const subj = SUBJECTS.find((x) => x.id === subject)!;
  const mr = subject === 'marathi';
  const hi = subject === 'hindi';
  const units = unitsOf(subject).filter((u) => u.kind !== 'skills');
  const practicable = units.filter((u) => u.topics.some((t) => topicHasPractice(t.id, s.customQuestions)));
  const withCards = units.filter((u) => cardsFor(u.id).length > 0);
  const withWritten = units.map((u) => ({ u, n: writtenCount(u) })).filter((x) => x.n > 0);
  const subjMistakes = Object.values(s.mistakes).filter((e) => units.some((u) => u.topics.some((t) => t.id === e.topicId))).length;
  const word = mr ? 'lesson' : subject === 'maths' || subject === 'english' ? 'unit' : 'chapter';

  const tabs: { id: Tab; label: string; d: string; icon: typeof BookOpen; color: string; n?: number }[] = [
    { id: 'lessons', label: mr || hi ? 'पाठ · Lessons' : 'Lessons', d: `Read each ${word}`, icon: BookOpen, color: '#4f46e5' },
    { id: 'practice', label: 'Practice', d: 'Questions with hints', icon: Target, color: '#059669' },
    { id: 'test', label: 'Test', d: 'Like the exam', icon: ClipboardCheck, color: '#d97706' },
    ...(withCards.length ? [{ id: 'cards' as Tab, label: 'Revision cards', d: 'Key facts to revise', icon: Layers, color: '#0284c7' }] : []),
    { id: 'mistakes', label: 'Mistakes', d: subjMistakes ? `${subjMistakes} to fix` : 'Nothing to fix', icon: NotebookPen, color: '#dc2626', n: subjMistakes },
    ...(withWritten.length ? [{ id: 'written' as Tab, label: 'Written answers', d: 'Write, then compare', icon: PenLine, color: '#7c3aed' }] : []),
    ...(subject === 'maths' ? [{ id: 'drills' as Tab, label: 'Speed drills', d: 'Quick mental maths', icon: Zap, color: '#db2777' }] : []),
  ];
  const tab: Tab = tabs.some((t) => t.id === params.get('tab')) ? (params.get('tab') as Tab) : 'lessons';
  const toggle = (id: string) =>
    update((st) => {
      st.studyingNow = st.studyingNow.includes(id) ? st.studyingNow.filter((x) => x !== id) : [...st.studyingNow, id];
    });

  const unitBadge = (u: Unit, ready = true) => (
    <div className={`unit-num ${u.kind === 'project' || u.kind === 'grammar' ? 'project' : ready ? 'ready' : ''}`}>{u.kind === 'project' ? `P${u.number}` : u.kind === 'grammar' ? 'व्या' : u.number}</div>
  );
  const unitName = (u: Unit) => (
    <div style={{ flex: 1, minWidth: 0 }}>
      <div style={{ fontWeight: 700 }}>{u.title}</div>
      <div className="muted small">{unitLabel(u)}</div>
    </div>
  );

  return (
    <div>
      <TopBar title={mr ? 'मराठी (Marathi)' : hi ? 'हिंदी (Hindi)' : subj.name} crumb={subj.book} />
      <div className="tabcards" role="tablist" aria-label={`${subj.name} sections`}>
        {tabs.map(({ id, label, d, icon: Icon, color, n }) => (
          <button key={id} role="tab" aria-selected={tab === id} className={`tabcard ${tab === id ? 'active' : ''}`} onClick={() => setParams(id === 'lessons' ? {} : { tab: id }, { replace: true })}>
            <span className="tc-icon" style={{ background: color }}><Icon size={22} /></span>
            <span className="tc-text"><span className="tc-t">{label}{n ? <span className="navbadge weak">{n}</span> : null}</span><span className="tc-d">{d}</span></span>
          </button>
        ))}
      </div>

      {tab === 'lessons' && (
        <>
          <p className="muted small" style={{ marginTop: 0 }}>Tap ☆ to mark the {word}s you're studying in class now — they appear on the Home screen.</p>
          {hi && <p className="muted small">🔊 Tap the speaker buttons to hear Hindi read aloud. Some answers you can type in Hindi; you can also choose from options.</p>}
          {mr && <p className="muted small">🔊 Tap the speaker buttons to hear Marathi read aloud. Written answers go in your notebook — the app shows model answers to compare.</p>}
          <div className="card" style={{ padding: '4px 14px' }}>
            {units.map((u) => {
              const ready = unitHasContent(u.id, s.customQuestions);
              const stats = u.topics.map((t) => s.topicStats[t.id]).filter(Boolean);
              const att = stats.reduce((a, b) => a + b!.attempts, 0);
              const ok = stats.reduce((a, b) => a + b!.firstTry, 0);
              const acc = att ? ok / att : null;
              const star = s.studyingNow.includes(u.id);
              return (
                <div key={u.id} className="list-row">
                  {unitBadge(u, ready)}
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
        </>
      )}

      {tab === 'practice' && (
        <>
          {practicable.length > 1 && (
            <Link to={`/practice/subject/${subject}`} className="btn primary big block" style={{ marginBottom: 14 }}><Shuffle size={20} /> Mix questions from all {word}s</Link>
          )}
          <div className="card" style={{ padding: '4px 14px' }}>
            {practicable.map((u) => (
              <div key={u.id} className="list-row">
                {unitBadge(u)}
                {unitName(u)}
                <Link to={`/practice/unit/${u.id}`} className="btn primary"><Target size={18} /> Practice</Link>
              </div>
            ))}
            {practicable.length === 0 && <p className="muted">No questions yet.</p>}
          </div>
          <p className="muted small">To practice one topic, open the {word} from the Lessons tab.</p>
        </>
      )}

      {tab === 'test' && (
        <>
          {practicable.length > 1 && (
            <Link to={`/test?subject=${subject}&units=${practicable.map((u) => u.id).join(',')}`} className="btn primary big block" style={{ marginBottom: 14 }}><ClipboardCheck size={20} /> Test on the whole subject</Link>
          )}
          <div className="card" style={{ padding: '4px 14px' }}>
            {practicable.map((u) => (
              <div key={u.id} className="list-row">
                {unitBadge(u)}
                {unitName(u)}
                <Link to={`/test?subject=${subject}&units=${u.id}`} className="btn"><ClipboardCheck size={18} /> Test</Link>
              </div>
            ))}
          </div>
          <p className="muted small">For a full exam-style paper on this subject, use <Link to={`/exam?subject=${subject}`}>Exam practice</Link>.</p>
        </>
      )}

      {tab === 'cards' && (
        <div className="grid three">
          {withCards.map((u) => (
            <Link key={u.id} to={`/cards/${u.id}`} className="tile">
              <div className="icon"><Layers size={22} /></div>
              <div className="t">{u.title}</div>
              <div className="d">{unitLabel(u)} · {cardsFor(u.id).length} cards</div>
            </Link>
          ))}
        </div>
      )}

      {tab === 'mistakes' && <MistakeList subject={subject} />}

      {tab === 'written' && (
        <>
          <p className="muted small" style={{ marginTop: 0 }}>✍️ Write the answer in your notebook, then compare it with the model answer and mark yourself.</p>
          {withWritten.length > 1 && (
            <Link to={`/practice/written/${subject}`} className="btn primary big block" style={{ marginBottom: 14 }}><PenLine size={20} /> Written questions from all {word}s</Link>
          )}
          <div className="card" style={{ padding: '4px 14px' }}>
            {withWritten.map(({ u, n }) => (
              <div key={u.id} className="list-row">
                {unitBadge(u)}
                {unitName(u)}
                <span className="chip">{n}</span>
                <Link to={`/practice/written/${u.id}`} className="btn"><PenLine size={18} /> Start</Link>
              </div>
            ))}
          </div>
        </>
      )}

      {tab === 'drills' && (
        <Link to="/drills" className="tile" style={{ maxWidth: 360 }}>
          <div className="icon"><Zap size={22} /></div>
          <div className="t">Speed drills</div>
          <div className="d">Tables, squares, fractions… against the clock. You can answer by voice too.</div>
        </Link>
      )}
    </div>
  );
}
