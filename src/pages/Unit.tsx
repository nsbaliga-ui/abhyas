import { BookOpen, ClipboardCheck, Layers, PenLine, Shuffle, Target, CheckCircle2 } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { cardsFor, getUnit, lessonFor, topicHasPractice, unitLabel } from '../content';
import { useAppState } from '../lib/store';
import { Bar, TopBar } from '../components/ui';
import { accuracyClass } from '../lib/util';

const LEVEL = ['', 'Easy', 'Medium', 'Hard'];

export function UnitPage() {
  const { unitId } = useParams();
  const s = useAppState();
  const u = getUnit(unitId!);
  if (!u) return <div className="empty">Unit not found.</div>;
  const practicable = u.topics.filter((t) => topicHasPractice(t.id, s.customQuestions));
  const hasCards = cardsFor(u.id).length > 0;

  return (
    <div>
      <TopBar back={u.kind === 'skills' ? '/' : `/${u.subject}`} title={u.title} crumb={`${unitLabel(u)}${u.pages ? ` · Book pages ${u.pages}` : ''}`} />

      <div className="stack">
        {u.topics.map((t) => {
          const st = s.topicStats[t.id];
          const acc = st && st.attempts ? st.firstTry / st.attempts : null;
          const lesson = lessonFor(t.id);
          const canPractise = topicHasPractice(t.id, s.customQuestions);
          return (
            <div key={t.id} className="card">
              <div className="row">
                <span className="chip primary">{t.code}</span>
                <h3 style={{ margin: 0, flex: 1 }}>{t.title}</h3>
                {s.lessonsRead[t.id] && <span className="chip good"><CheckCircle2 size={13} /> Lesson read</span>}
              </div>
              {st && st.attempts > 0 ? (
                <div className="row small muted" style={{ marginTop: 8 }}>
                  <span className={`chip ${accuracyClass(acc)}`}>{Math.round(acc! * 100)}% right first time</span>
                  <span>{st.attempts} answered</span>
                  <span>· Level: {LEVEL[st.level]}</span>
                  <div style={{ flexBasis: '100%' }}><Bar value={acc!} cls={accuracyClass(acc)} /></div>
                </div>
              ) : null}
              <div className="actions" style={{ marginTop: 12 }}>
                {lesson && <Link to={`/learn/${t.id}`} className="btn"><BookOpen size={18} /> Learn</Link>}
                {canPractise && <Link to={`/practice/topic/${t.id}`} className="btn primary"><Target size={18} /> Practice</Link>}
                {!lesson && !canPractise && <span className="muted small">Lessons and questions for this topic are coming soon.</span>}
              </div>
            </div>
          );
        })}
      </div>

      <div className="section">
        <h2>More for this {u.subject === 'marathi' ? (u.kind === 'grammar' ? 'section' : 'lesson') : u.kind === 'unit' || u.kind === 'chapter' ? u.kind : u.kind === 'project' ? 'project' : 'skill'}</h2>
        <div className="grid three">
          {practicable.length > 1 && (
            <Link to={`/practice/unit/${u.id}`} className="tile">
              <div className="icon"><Shuffle size={22} /></div>
              <div className="t">Mixed practice</div>
              <div className="d">Questions from all topics</div>
            </Link>
          )}
          {hasCards && (
            <Link to={`/cards/${u.id}`} className="tile">
              <div className="icon"><Layers size={22} /></div>
              <div className="t">Revision cards</div>
              <div className="d">{u.subject === 'marathi' || u.subject === 'hindi' ? 'Key words & answers' : u.subject === 'science' || u.subject === 'ss' || u.subject === 'english' ? 'Key words & facts' : 'Key facts & formulas'}</div>
            </Link>
          )}
          {u.kind !== 'skills' && practicable.length > 0 && (
            <Link to={`/test?units=${u.id}`} className="tile">
              <div className="icon"><ClipboardCheck size={22} /></div>
              <div className="t">Mock test</div>
              <div className="d">Test yourself on this {u.subject === 'marathi' ? 'lesson' : u.kind}</div>
            </Link>
          )}
          {u.kind === 'skills' && (
            <Link to="/practice/ar/all" className="tile">
              <div className="icon"><Target size={22} /></div>
              <div className="t">A&R from all units</div>
              <div className="d">Only Assertion & Reasoning questions</div>
            </Link>
          )}
          <Link to={`/my-questions/new?topic=${u.topics[0].id}`} className="tile">
            <div className="icon"><PenLine size={22} /></div>
            <div className="t">Add my own question</div>
            <div className="d">From homework or a worksheet</div>
          </Link>
        </div>
      </div>
    </div>
  );
}
