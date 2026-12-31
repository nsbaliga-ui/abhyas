import { Target } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DRILLS } from '../content/drills';
import { UNITS, topicHasPractice, unitLabel } from '../content';
import { today, useAppState } from '../lib/store';
import { accuracyClass, fmtDuration } from '../lib/util';
import { Bar, TopBar } from '../components/ui';
import { SubjectPicker, useSubjectParam } from '../components/SubjectPicker';
import { getTopic } from '../content';

const LEVEL = ['', 'Easy', 'Medium', 'Hard'];

export function Progress() {
  const s = useAppState();
  const days = Array.from({ length: 7 }, (_, k) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - k));
    return { key: today(d), label: d.toLocaleDateString('en-IN', { weekday: 'short' }), ms: s.daily[today(d)] ?? 0 };
  });
  const maxMs = Math.max(30 * 60_000, ...days.map((d) => d.ms));
  const weekMs = days.reduce((a, d) => a + d.ms, 0);
  const [subject, setSubject] = useSubjectParam('maths');
  const mine = s.attempts.filter((a) => getTopic(a.topicId)?.unit.subject === subject);
  const totalAtt = mine.length;
  const totalOk = mine.filter((a) => a.ok).length;

  const topicRows = UNITS.filter((u) => u.subject === subject).flatMap((u) => u.topics.filter((t) => topicHasPractice(t.id, s.customQuestions)).map((t) => ({ u, t, st: s.topicStats[t.id] })));
  const weak = topicRows.filter((r) => r.st && r.st.attempts >= 5 && r.st.firstTry / r.st.attempts < 0.6);

  return (
    <div>
      <TopBar title="My progress" />
      <SubjectPicker value={subject} onChange={setSubject} />
      <div className="grid three">
        <div className="card stat"><div className="v">{fmtDuration(s.daily[today()] ?? 0)}</div><div className="l">Today</div></div>
        <div className="card stat"><div className="v">{fmtDuration(weekMs)}</div><div className="l">Last 7 days</div></div>
        <div className="card stat"><div className="v">{totalAtt ? Math.round((totalOk / totalAtt) * 100) : 0}%</div><div className="l">Right first time in this subject ({totalAtt} questions)</div></div>
      </div>

      <div className="card section">
        <h3>Study time this week</h3>
        <div className="week" role="img" aria-label="Study minutes for the last 7 days">
          {days.map((d, i) => (
            <div className="col" key={d.key} title={`${d.label}: ${fmtDuration(d.ms)}`}>
              <span className="small muted">{d.ms ? Math.round(d.ms / 60000) : ''}</span>
              <div className={`b ${i === 6 ? 'today' : ''}`} style={{ height: `${(d.ms / maxMs) * 100}%` }} />
              <span className="lbl">{d.label}</span>
            </div>
          ))}
        </div>
        <p className="small muted" style={{ marginTop: 6 }}>Minutes studied each day</p>
      </div>

      {weak.length > 0 && (
        <div className="section">
          <h2>Needs more practice</h2>
          <div className="grid two">
            {weak.map(({ u, t, st }) => (
              <div key={t.id} className="card">
                <div className="muted small">{unitLabel(u)}</div>
                <strong>{t.code} {t.title}</strong>
                <div className="row small" style={{ margin: '6px 0' }}>
                  <span className="chip weak">{Math.round((st!.firstTry / st!.attempts) * 100)}%</span>
                </div>
                <div className="actions" style={{ marginTop: 6 }}>
                  <Link to={`/learn/${t.id}`} className="btn small">Re-read lesson</Link>
                  <Link to={`/practice/topic/${t.id}`} className="btn small primary"><Target size={16} /> Practice</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="section">
        <h2>Topics</h2>
        <div className="card" style={{ padding: '4px 14px' }}>
          {topicRows.map(({ u, t, st }) => {
            const acc = st && st.attempts ? st.firstTry / st.attempts : null;
            return (
              <Link to={`/practice/topic/${t.id}`} key={t.id} className="list-row" style={{ color: 'var(--ink)' }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="muted small">{unitLabel(u)}</div>
                  <strong>{t.code} {t.title}</strong>
                  {acc !== null && <div style={{ marginTop: 6 }}><Bar value={acc} cls={accuracyClass(acc)} /></div>}
                </div>
                <div style={{ textAlign: 'right' }} className="small">
                  {st && st.attempts ? (
                    <>
                      <span className={`chip ${accuracyClass(acc)}`}>{Math.round(acc! * 100)}%</span>
                      <div className="muted">{st.attempts} done · {LEVEL[st.level]} · {fmtDuration(st.timeMs)}</div>
                    </>
                  ) : (
                    <span className="chip">Not started</span>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
        <p className="small muted">Percentages show questions right the <strong>first time without hints</strong>. Green = strong (80%+), yellow = getting there, red = needs practice.</p>
      </div>

      <div className="grid two section">
        <div className="card">
          <h3>Mock tests</h3>
          {!s.tests.some((t) => t.subject === subject) ? <p className="muted">No tests in this subject yet.</p> : s.tests.filter((t) => t.subject === subject).slice(-5).reverse().map((t, i) => (
            <div key={i} className="row small" style={{ marginTop: 6 }}>
              <span style={{ flex: 1 }}>{new Date(t.at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })} · {t.title}</span>
              <span className={`chip ${accuracyClass(t.score / t.total)}`}>{t.score}/{t.total}</span>
            </div>
          ))}
        </div>
        {subject === 'maths' && <div className="card">
          <h3>Speed drill best scores</h3>
          {Object.keys(s.drills).length === 0 ? <p className="muted">No drills yet.</p> : DRILLS.filter((d) => s.drills[d.id]).map((d) => (
            <div key={d.id} className="row small" style={{ marginTop: 6 }}>
              <span style={{ flex: 1 }}>{d.title}</span>
              <span className="chip good">{s.drills[d.id].best}</span>
            </div>
          ))}
        </div>}
      </div>
    </div>
  );
}
