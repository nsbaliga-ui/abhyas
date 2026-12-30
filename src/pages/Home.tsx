import { ArrowRight, BarChart3, BookOpen, ClipboardCheck, Layers, NotebookPen, Play, Scale, Zap, Flag, MessageCircleQuestion } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SUBJECTS, getUnit, unitHasContent, unitLabel } from '../content';
import { today, useAppState } from '../lib/store';
import { fmtDuration } from '../lib/util';
import { openBirthday } from '../lib/birthday';
import { BirthdayBanner } from '../components/Birthday';
import { newAnswers } from '../components/Ask';

function greeting() {
  const h = new Date().getHours();
  return h < 12 ? 'Good morning!' : h < 17 ? 'Good afternoon!' : 'Good evening!';
}

export function Home() {
  const s = useAppState();
  const todayMs = s.daily[today()] ?? 0;
  const start = new Date(); start.setHours(0, 0, 0, 0);
  const todayQs = s.attempts.filter((a) => a.t >= start.getTime()).length;
  const mistakes = Object.keys(s.mistakes).length;
  const current = s.studyingNow.map(getUnit).filter(Boolean);

  return (
    <div>
      <div className="row" style={{ marginBottom: 18 }}>
        <div style={{ flex: 1 }}>
          <h1 style={{ marginBottom: 2 }}>{greeting()}</h1>
          <div className="muted">{new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}</div>
        </div>
        <div className="card stat" style={{ minWidth: 130 }}>
          <div className="v">{fmtDuration(todayMs)}</div>
          <div className="l">studied today · {todayQs} questions</div>
        </div>
      </div>

      <BirthdayBanner onOpen={openBirthday} />

      {newAnswers(s.reports) > 0 && (
        <Link to="/ask" className="card row new-answer-banner" style={{ marginBottom: 16 }}>
          <div className="nab-icon"><MessageCircleQuestion size={24} /></div>
          <div style={{ flex: 1 }}>
            <strong>📩 You have {newAnswers(s.reports)} new answer{newAnswers(s.reports) > 1 ? 's' : ''} to your questions!</strong>
            <div className="small">Tap to read {newAnswers(s.reports) > 1 ? 'them' : 'it'}</div>
          </div>
          <ArrowRight />
        </Link>
      )}

      {s.lastPractice && (
        <Link to={s.lastPractice.path} className="card row" style={{ marginBottom: 16, color: 'var(--ink)' }}>
          <div style={{ width: 44, height: 44, display: 'grid', placeItems: 'center', background: 'var(--primary)', color: 'var(--primary-ink)', borderRadius: 12 }}>
            <Play size={22} />
          </div>
          <div style={{ flex: 1 }}>
            <div className="muted small">Continue practising</div>
            <strong>{s.lastPractice.title}</strong>
          </div>
          <ArrowRight />
        </Link>
      )}

      <section>
        <div className="row" style={{ marginBottom: 10 }}>
          <h2 style={{ margin: 0 }}>Studying now</h2>
          <span className="spacer" />
          <Link to="/maths" className="small">Change</Link>
        </div>
        {current.length === 0 ? (
          <div className="card muted">Pick the units you're studying in class from the <Link to="/maths">Maths</Link>, <Link to="/marathi">Marathi</Link>, <Link to="/science">Science</Link>, <Link to="/ss">Social Science</Link> or <Link to="/hindi">Hindi</Link> book (tap the ☆ star).</div>
        ) : (
          <div className="grid two">
            {current.map((u) => (
              <Link key={u!.id} to={`/unit/${u!.id}`} className="tile">
                <div className="muted small">{unitLabel(u!)} · {u!.subject === 'marathi' ? 'मराठी' : u!.subject === 'science' ? 'Science' : u!.subject === 'ss' ? 'Social Science' : u!.subject === 'hindi' ? 'हिंदी' : 'Maths'}</div>
                <div className="t">{u!.title}</div>
                <div className="d">{unitHasContent(u!.id, s.customQuestions) ? `${u!.topics.length} topic${u!.topics.length > 1 ? 's' : ''} · Learn & practise` : 'Content coming soon'}</div>
              </Link>
            ))}
          </div>
        )}
      </section>

      <section className="section">
        <h2>Practise</h2>
        <div className="grid three">
          <Link to="/mistakes" className="tile">
            <div className="icon" style={{ background: 'var(--bad-soft)', color: 'var(--bad)' }}><NotebookPen size={22} /></div>
            <div className="t">Mistake notebook</div>
            <div className="d">{mistakes ? `${mistakes} question${mistakes > 1 ? 's' : ''} to fix` : 'Nothing to fix — great!'}</div>
          </Link>
          <Link to="/unit/skills" className="tile">
            <div className="icon" style={{ background: 'var(--warn-soft)', color: 'var(--warn)' }}><Scale size={22} /></div>
            <div className="t">Assertion & Reasoning</div>
            <div className="d">Learn the method and practise</div>
          </Link>
          <Link to="/test" className="tile">
            <div className="icon"><ClipboardCheck size={22} /></div>
            <div className="t">Mock test</div>
            <div className="d">Timed test, like the exam</div>
          </Link>
          <Link to="/drills" className="tile">
            <div className="icon" style={{ background: 'var(--good-soft)', color: 'var(--good)' }}><Zap size={22} /></div>
            <div className="t">Speed drills</div>
            <div className="d">60-second mental maths</div>
          </Link>
          {current[0] && (
            <Link to={`/cards/${current[0]!.id}`} className="tile">
              <div className="icon"><Layers size={22} /></div>
              <div className="t">Revision cards</div>
              <div className="d">Key facts for quick revision</div>
            </Link>
          )}
          <Link to="/progress" className="tile">
            <div className="icon" style={{ background: 'var(--good-soft)', color: 'var(--good)' }}><BarChart3 size={22} /></div>
            <div className="t">My progress</div>
            <div className="d">See how each topic is going</div>
          </Link>
          <Link to="/ask" className="tile">
            <div className="icon"><MessageCircleQuestion size={22} /></div>
            <div className="t">Ask a question</div>
            <div className="d">Didn't understand something? Ask</div>
            {newAnswers(s.reports) > 0 && <div className="chip ok" style={{ alignSelf: 'flex-start' }}>{newAnswers(s.reports)} new answer{newAnswers(s.reports) > 1 ? 's' : ''}</div>}
          </Link>
          <Link to="/report" className="tile">
            <div className="icon" style={{ background: 'var(--bad-soft)', color: 'var(--bad)' }}><Flag size={22} /></div>
            <div className="t">Report a problem</div>
            <div className="d">Something counted wrong? Tell us</div>
          </Link>
        </div>
      </section>

      <section className="section">
        <h2>Subjects</h2>
        <div className="grid three">
          {SUBJECTS.map((sub) =>
            sub.available ? (
              <Link key={sub.id} to={sub.path!} className="tile">
                <div className="icon" style={{ background: sub.color, color: '#fff' }}><BookOpen size={22} /></div>
                <div className="t">{sub.name}</div>
                <div className="d">{sub.book}</div>
              </Link>
            ) : (
              <div key={sub.id} className="tile" style={{ opacity: 0.55 }}>
                <div className="icon" style={{ background: 'var(--surface-2)', color: 'var(--ink-2)' }}><BookOpen size={22} /></div>
                <div className="t">{sub.name}</div>
                <div className="d">Coming later</div>
              </div>
            ),
          )}
        </div>
      </section>
    </div>
  );
}
