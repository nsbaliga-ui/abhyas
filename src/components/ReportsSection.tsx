import { Check, Copy, Flag, Trash2 } from 'lucide-react';
import { update, useAppState } from '../lib/store';
import { copyText, topicLabel } from '../lib/util';
import { reportsText } from './Report';
import { useToast } from './ui';

/** Settings: the mistakes she reported, for a parent to check. */
export function ReportsSection() {
  const { reports } = useAppState();
  const toast = useToast();
  const copyAll = async () => {
    const ok = await copyText(`Mistakes reported in Abhyas (please check each one):\n\n${reportsText(reports)}`);
    toast(ok ? `Copied ${reports.length} report${reports.length === 1 ? '' : 's'}.` : 'Could not copy — please try again.');
  };
  const remove = (id: string) => update((st) => { st.reports = st.reports.filter((r) => r.id !== id); });
  const clearAll = () => {
    if (confirm('Remove all reported mistakes from this list?')) update((st) => { st.reports = []; });
  };

  return (
    <div className="card section stack" id="reports">
      <div>
        <h3><Flag size={18} style={{ verticalAlign: -3 }} /> Reported mistakes (for parents){reports.length > 0 && <span className="chip weak" style={{ marginLeft: 8 }}>{reports.length}</span>}</h3>
        <p className="small muted">
          When she taps <strong>Report</strong> on a question or lesson, it appears here (saved on this device only). Check each one against the textbook, or tap
          <strong> Copy all</strong> and paste into Gemini or a message so it can be fixed in the app. Tick one when it’s dealt with.
        </p>
      </div>
      {reports.length === 0 ? (
        <p className="muted" style={{ margin: 0 }}>Nothing reported yet.</p>
      ) : (
        <>
          <div className="stack" style={{ gap: 10 }}>
            {[...reports].reverse().map((r) => (
              <div key={r.id} className="report-item">
                <div className="row" style={{ alignItems: 'flex-start' }}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div className="small muted">{new Date(r.at).toLocaleString()} · {topicLabel(r.topicId) || r.topicId} · {r.where}</div>
                    <div style={{ fontWeight: 700, marginTop: 2 }}>{r.reason}{r.note && <span style={{ fontWeight: 400 }}> — “{r.note}”</span>}</div>
                    <div className="report-q">{r.text}</div>
                    {r.answer && <div className="small" style={{ marginTop: 4 }}>App’s answer: <strong>{r.answer}</strong></div>}
                  </div>
                  <button className="btn small" onClick={() => remove(r.id)} title="Done — remove from the list"><Check size={16} /> Done</button>
                </div>
              </div>
            ))}
          </div>
          <div className="actions" style={{ marginTop: 0 }}>
            <button className="btn primary" onClick={copyAll}><Copy size={18} /> Copy all</button>
            <button className="btn ghost" onClick={clearAll}><Trash2 size={18} /> Clear all</button>
          </div>
        </>
      )}
    </div>
  );
}
