import { BarChart3, BookOpen, FlaskConical, Flag, Landmark, BookA, Languages, ClipboardCheck, House, NotebookPen, PenLine, Settings as SettingsIcon, Zap, Coffee, GraduationCap, MessageCircleQuestion, LayoutGrid } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { getTopic, getUnit } from './content';
import type { SubjectId } from './types';
import { newAnswers } from './components/Ask';
import { ExamPage } from './pages/Exam';
import { MorePage } from './pages/More';
import { addStudyTime, update, useAppState } from './lib/store';
import { birthdayInfo } from './lib/birthday';
import { ScreenTip } from './components/ScreenTip';
import { BirthdayCelebration } from './components/Birthday';
import { Modal } from './components/ui';
import { Home } from './pages/Home';
import { Subject } from './pages/Subject';
import { UnitPage } from './pages/Unit';
import { Lesson } from './pages/Lesson';
import { Practice } from './pages/Practice';
import { MockTest } from './pages/Test';
import { Mistakes } from './pages/Mistakes';
import { Cards } from './pages/Cards';
import { Drills, DrillRun } from './pages/Drills';
import { Progress } from './pages/Progress';
import { MyQuestions, QuestionEditor } from './pages/MyQuestions';
import { SettingsPage } from './pages/Settings';
import { ReportProblem } from './pages/ReportProblem';
import { AskPage } from './pages/Ask';

/** Subjects: always in the bar at the top. */
export const SUBJECT_TABS: { id: SubjectId; to: string; label: string; icon: typeof BookOpen }[] = [
  { id: 'maths', to: '/maths', label: 'Maths', icon: BookOpen },
  { id: 'science', to: '/science', label: 'Science', icon: FlaskConical },
  { id: 'ss', to: '/ss', label: 'Social', icon: Landmark },
  { id: 'marathi', to: '/marathi', label: 'मराठी', icon: Languages },
  { id: 'hindi', to: '/hindi', label: 'हिंदी', icon: BookA },
];

/** Side menu (big screens). `bottom` = also in the bottom bar on phones. */
const NAV = [
  { to: '/', label: 'Home', icon: House, bottom: true },
  { to: '/exam', label: 'Exam practice', short: 'Exam', icon: GraduationCap, bottom: true },
  { to: '/mistakes', label: 'Mistakes', icon: NotebookPen, bottom: true },
  { to: '/ask', label: 'Ask a question', short: 'Ask', icon: MessageCircleQuestion, bottom: true },
  { to: '/test', label: 'Mock test', icon: ClipboardCheck, bottom: false },
  { to: '/drills', label: 'Speed drills', icon: Zap, bottom: false },
  { to: '/progress', label: 'My progress', icon: BarChart3, bottom: false },
  { to: '/my-questions', label: 'My questions', icon: PenLine, bottom: false },
  { to: '/report', label: 'Report a problem', icon: Flag, bottom: false },
  { to: '/settings', label: 'Settings', icon: SettingsIcon, bottom: false },
  { to: '/more', label: 'More', icon: LayoutGrid, bottom: true, phoneOnly: true },
];

/** Which subject the page belongs to, so its tab at the top lights up. */
function subjectOfPath(path: string): SubjectId | null {
  const m = path.match(/^\/(maths|science|ss|marathi|hindi)\b/);
  if (m) return m[1] as SubjectId;
  const unit = path.match(/^\/(?:unit|cards|practice\/unit|practice\/written)\/([^/?]+)/);
  if (unit) return getUnit(decodeURIComponent(unit[1]))?.subject ?? null;
  const topic = path.match(/^\/(?:learn|practice\/topic)\/([^/?]+)/);
  if (topic) return getTopic(decodeURIComponent(topic[1]))?.unit.subject ?? null;
  const subj = path.match(/^\/practice\/(?:subject|mistakes|written)\/(maths|science|ss|marathi|hindi)/);
  if (subj) return subj[1] as SubjectId;
  return null;
}

function Badge({ n, tone = 'weak' }: { n: number; tone?: string }) {
  return n > 0 ? <span className={`navbadge ${tone}`}>{n}</span> : null;
}


function useThemeSettings() {
  const { settings } = useAppState();
  useEffect(() => {
    const root = document.documentElement;
    const apply = () => {
      const dark = settings.theme === 'dark' || (settings.theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
      root.dataset.theme = dark ? 'dark' : 'light';
      root.classList.toggle('skin-vision', settings.look === 'vision');
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#1a1d27' : settings.look === 'vision' ? '#b89d84' : '#4f46e5');
    };
    apply();
    root.dataset.text = settings.textSize;
    root.classList.toggle('no-anim', !settings.animations);
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, [settings.theme, settings.look, settings.textSize, settings.animations]);
}

/** Counts study time while the app is visible and she has touched it in the last 2 minutes. Also drives the break reminder. */
function useStudyClock(breakMinutes: number, onBreak: () => void) {
  const lastInput = useRef(Date.now());
  const sinceBreak = useRef(0);
  useEffect(() => {
    const mark = () => (lastInput.current = Date.now());
    const evs = ['pointerdown', 'keydown', 'scroll'];
    evs.forEach((e) => window.addEventListener(e, mark, { passive: true }));
    const TICK = 15_000;
    const id = window.setInterval(() => {
      if (document.visibilityState !== 'visible') return;
      if (Date.now() - lastInput.current > 120_000) return;
      addStudyTime(TICK);
      sinceBreak.current += TICK;
      if (breakMinutes > 0 && sinceBreak.current >= breakMinutes * 60_000) {
        sinceBreak.current = 0;
        onBreak();
      }
    }, TICK);
    return () => {
      evs.forEach((e) => window.removeEventListener(e, mark));
      window.clearInterval(id);
    };
  }, [breakMinutes, onBreak]);
}

const breakSetter: { fn: () => void } = { fn: () => {} };
const triggerBreak = () => breakSetter.fn();

export function App() {
  const s = useAppState();
  useThemeSettings();
  const [showBreak, setShowBreak] = useState(false);
  breakSetter.fn = () => setShowBreak(true);
  useStudyClock(s.settings.breakMinutes, triggerBreak);
  const loc = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [loc.pathname]);
  const [, setSeenTick] = useState(0);
  useEffect(() => {
    const bump = () => setSeenTick((t) => t + 1);
    window.addEventListener('abhyas:answers-seen', bump);
    return () => window.removeEventListener('abhyas:answers-seen', bump);
  }, []);
  const mistakes = Object.keys(s.mistakes).length;
  const answers = newAnswers(s.reports);
  const here = subjectOfPath(loc.pathname);
  const badge = (to: string) => (to === '/mistakes' ? <Badge n={mistakes} /> : to === '/ask' ? <Badge n={answers} tone="new" /> : null);

  // birthday: open the celebration by itself the first time the app is opened that day
  const [bday, setBday] = useState(false);
  useEffect(() => {
    const info = birthdayInfo();
    if (info?.isToday && s.birthdaySeen !== info.year) setBday(true);
    const open = () => setBday(true);
    window.addEventListener('abhyas:birthday', open);
    return () => window.removeEventListener('abhyas:birthday', open);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const closeBday = () => {
    setBday(false);
    const info = birthdayInfo();
    if (info?.isToday) update((st) => { st.birthdaySeen = info.year; });
  };

  return (
    <div className="shell">
      <nav className="sidebar" aria-label="Main">
        <div className="brand">
          <img src="favicon.svg" alt="" /> Abhyas
        </div>
        {NAV.filter((n) => !n.phoneOnly).map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `navlink ${isActive ? 'active' : ''}`}>
            <Icon size={20} /> {label}
            {badge(to)}
          </NavLink>
        ))}
      </nav>
      <main className="main">
        <nav className="subjectbar" aria-label="Subjects">
          {SUBJECT_TABS.map(({ id, to, label, icon: Icon }) => (
            <NavLink key={id} to={to} className={`subj subj-${id} ${here === id ? 'active' : ''}`}>
              <Icon size={18} /> <span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="container">
          <ScreenTip />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/maths" element={<Subject key="maths" subject="maths" />} />
            <Route path="/marathi" element={<Subject key="marathi" subject="marathi" />} />
            <Route path="/science" element={<Subject key="science" subject="science" />} />
            <Route path="/ss" element={<Subject key="ss" subject="ss" />} />
            <Route path="/hindi" element={<Subject key="hindi" subject="hindi" />} />
            <Route path="/unit/:unitId" element={<UnitPage />} />
            <Route path="/learn/:topicId" element={<Lesson />} />
            <Route path="/practice/:kind/:id" element={<Practice />} />
            <Route path="/test" element={<MockTest />} />
            <Route path="/mistakes" element={<Mistakes />} />
            <Route path="/cards/:unitId" element={<Cards />} />
            <Route path="/drills" element={<Drills />} />
            <Route path="/drills/:drillId" element={<DrillRun />} />
            <Route path="/progress" element={<Progress />} />
            <Route path="/my-questions" element={<MyQuestions />} />
            <Route path="/my-questions/:qid" element={<QuestionEditor />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/report" element={<ReportProblem />} />
            <Route path="/ask" element={<AskPage />} />
            <Route path="/exam" element={<ExamPage />} />
            <Route path="/more" element={<MorePage />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </div>
      </main>
      <nav className="bottomnav" aria-label="Main">
        {NAV.filter((n) => n.bottom).map(({ to, label, short, icon: Icon }) => (
          <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => (isActive ? 'active' : '')}>
            <span className="bn-icon"><Icon size={22} />{badge(to)}</span> <span>{short ?? label}</span>
          </NavLink>
        ))}
      </nav>
      {bday && <BirthdayCelebration onClose={closeBday} />}
      {showBreak && (
        <Modal onClose={() => setShowBreak(false)}>
          <div className="center">
            <Coffee size={44} color="var(--accent)" />
            <h2 style={{ marginTop: 8 }}>Time for a short break!</h2>
            <p className="muted">You have been studying for {s.settings.breakMinutes} minutes. Stand up, stretch, drink some water and rest your eyes for 5 minutes.</p>
            <button className="btn primary big" style={{ marginTop: 12 }} onClick={() => setShowBreak(false)}>OK</button>
          </div>
        </Modal>
      )}
    </div>
  );
}
