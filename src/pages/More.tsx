import { BarChart3, ClipboardCheck, Flag, PenLine, Settings as SettingsIcon, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { TopBar } from '../components/ui';

const ITEMS = [
  { to: '/test', icon: ClipboardCheck, t: 'Mock test', d: 'Choose chapters for a test' },
  { to: '/drills', icon: Zap, t: 'Speed drills', d: 'Quick maths facts against the clock' },
  { to: '/progress', icon: BarChart3, t: 'My progress', d: 'How you are doing in each topic' },
  { to: '/my-questions', icon: PenLine, t: 'My questions', d: 'Questions you added yourself' },
  { to: '/report', icon: Flag, t: 'Report a problem', d: 'Something wrong in the app? Tell us' },
  { to: '/settings', icon: SettingsIcon, t: 'Settings', d: 'Look, colours, text size, sounds' },
];

/** Phones: everything that does not fit in the bottom bar. */
export function MorePage() {
  return (
    <div>
      <TopBar title="More" />
      <div className="grid three">
        {ITEMS.map(({ to, icon: Icon, t, d }) => (
          <Link key={to} to={to} className="tile">
            <div className="icon"><Icon size={22} /></div>
            <div className="t">{t}</div>
            <div className="d">{d}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
