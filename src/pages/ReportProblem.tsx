import { screenInfo } from '../lib/screenfit';
import { CheckCircle2, Flag, Send } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { getTopic } from '../content';
import { getState, update, type AppState } from '../lib/store';
import { TopBar, useToast } from '../components/ui';
import { sendReports, sendsReports } from '../lib/reportSync';
import { shareText } from '../components/Report';
import { heardLog } from '../lib/listen';
import { pendingShot, setPendingShot } from '../lib/screenshot';
import { Camera, X } from 'lucide-react';

const PROBLEMS = [
  'My mistakes are counted wrong',
  'My score or "right first time" is wrong',
  'A mistake did not go away after I fixed it',
  'A question or answer is wrong',
  'The microphone does not hear me or gets my answer wrong',
  'The app is stuck or not working',
  'Something else',
];

/** A snapshot of what the app counted, so the problem can be traced later. */
export function diagnostics(s: AppState): string {
  const fmt = (t: number) => new Date(t).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
  const lines = [
    `App updated: ${fmt(new Date(__BUILD_TIME__).getTime())} · Screen: ${screenInfo()}`,
    `Mistake notebook: ${Object.keys(s.mistakes).length} to fix · ${s.mastered} fixed so far`,
  ];
  const ls = s.lastSession;
  if (ls) {
    lines.push(
      `Last session (${fmt(ls.at)}, ${ls.mode}, "${ls.title}"): ${ls.total} questions · ${ls.firstTry} right first time · ${ls.solved} solved · ${ls.addedOrKept} needed more than one try`,
      `  still in notebook now: ${ls.qids.filter((id) => s.mistakes[id]).length} of them`,
    );
  }
  lines.push('Last 15 answers (newest first):');
  for (const a of s.attempts.slice(-15).reverse()) {
    const t = getTopic(a.topicId);
    lines.push(`  ${fmt(a.t)} · ${a.mode} · ${a.ok ? 'right first time' : 'not first time'}${a.hints ? ` · ${a.hints} hint(s)` : ''} · ${s.mistakes[a.qid] ? 'IN notebook' : 'not in notebook'} · ${t ? t.topic.code : a.topicId} · ${a.qid}`);
  }
  const heard = heardLog();
  if (heard.length) lines.push(`Microphone, last ${heard.length} (newest last):`, ...heard.map((h) => `  ${h}`));
  return lines.join('\n');
}

export function ReportProblem() {
  const toast = useToast();
  const [problem, setProblem] = useState<string | null>(null);
  const [note, setNote] = useState('');
  const [saved, setSaved] = useState<string | null>(null);

  const [sent, setSent] = useState<boolean | null>(null);
  const [shot, setShot] = useState<string | null>(() => pendingShot());

  const save = () => {
    const s = getState();
    const diag = diagnostics(s);
    const reason = problem ?? 'Something else';
    const text = `${reason}${note.trim() ? `\nWhat happened: ${note.trim()}` : ''}`;
    update((st) => {
      st.reports.push({ id: `${Date.now()}`, qid: 'app', topicId: '', text: shot ? `${text}\n(screenshot attached)` : text, answer: '', reason, note: note.trim(), where: 'app', at: Date.now(), diag, ...(shot ? { shot } : {}) });
      // only the newest 3 unsent pictures are kept on the device
      const unsentShots = st.reports.filter((r) => r.shot && r.shot !== 'sent' && !r.sent);
      for (const r of unsentShots.slice(0, -3)) delete r.shot;
    });
    setSaved(`Abhyas problem report\n${new Date().toLocaleString('en-IN')}\nProblem: ${text}\n\n${diag}`);
    setSent(null);
    if (sendsReports()) void sendReports().then(setSent);
    setProblem(null);
    setNote('');
    setShot(null);
    setPendingShot(null);
  };

  const send = async () => {
    if (!saved) return;
    const r = await shareText('Abhyas problem report', saved);
    if (r === 'copied') toast('Copied! Paste it in a message to your parent.');
    else if (r === 'failed') toast('Could not share — your parent can see it in Settings.');
  };

  if (saved) {
    return (
      <div style={{ maxWidth: 640 }}>
        <TopBar title="Report a problem" back="/" />
        <div className="card center" style={{ padding: 28 }}>
          <CheckCircle2 size={44} color="var(--good)" />
          <h2>Thank you! Saved.</h2>
          <p className="muted">{!sendsReports() ? 'Your parent will see it in Settings.' : sent ? 'It was sent to your parent.' : sent === null ? 'Sending…' : 'It will be sent when there is internet.'} The app also saved what it counted, so the problem can be found and fixed.</p>
          <div className="actions" style={{ justifyContent: 'center' }}>
            {!sendsReports() && <button className="btn primary big" onClick={send}><Send size={18} /> Send it to Papa now</button>}
            <Link to="/" className="btn big">Done</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 640 }}>
      <TopBar title="Report a problem" crumb="Tell us what is wrong — it gets fixed" back="/" />
      <div className="card stack">
        <h3 style={{ margin: 0 }}><Flag size={18} style={{ verticalAlign: -3 }} /> What is wrong?</h3>
        <div className="stack" style={{ gap: 8 }}>
          {PROBLEMS.map((p) => (
            <button key={p} type="button" className={`opt ${problem === p ? 'selected' : ''}`} onClick={() => setProblem(p)}>
              <span style={{ flex: 1, textAlign: 'left' }}>{p}</span>
            </button>
          ))}
        </div>
        <label className="field">
          <span>What happened? (optional, but it helps a lot — don't write your name or school)</span>
          <textarea rows={4} value={note} onChange={(e) => setNote(e.target.value)}
            placeholder="e.g. I got 8 right but it said 5. Or: the Marathi question about … was marked wrong." />
        </label>
        {shot ? (
          <div className="shot-preview">
            <div className="row" style={{ gap: 6 }}><Camera size={18} /> <strong>Screenshot attached</strong><span className="spacer" />
              <button type="button" className="btn small ghost" onClick={() => { setShot(null); setPendingShot(null); }}><X size={16} /> Remove</button></div>
            <img src={shot} alt="Screenshot of the app" />
          </div>
        ) : (
          <p className="small muted" style={{ margin: 0 }}><Camera size={15} style={{ verticalAlign: -2 }} /> Tip: go to the screen with the problem and tap the 📷 button at the top right — a picture of it is added here.</p>
        )}
        <p className="small muted" style={{ margin: 0 }}>When you save, the app also notes your last 15 answers and your mistake notebook count, so it can be checked.</p>
        <div className="actions" style={{ marginTop: 0 }}>
          <button className="btn primary big" disabled={!problem && !note.trim() && !shot} onClick={save}><Send size={18} /> Save and send report</button>
        </div>
        {!problem && !note.trim() && !shot && <p className="small muted" style={{ margin: 0 }}>Tap what is wrong above, or write what happened, then save.</p>}
      </div>
    </div>
  );
}
