import { Flag, PartyPopper, Target, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { bankQuestion, getTopic, unitLabel } from '../content';
import { update, useAppState } from '../lib/store';
import { Rich } from '../components/Rich';
import { TopBar } from '../components/ui';
import type { SubjectId } from '../types';
import { SubjectPicker, useSubjectParam } from '../components/SubjectPicker';

export function Mistakes() {
  const s = useAppState();
  const counts: Partial<Record<SubjectId, number>> = {};
  for (const e of Object.values(s.mistakes)) {
    const sid = getTopic(e.topicId)?.unit.subject;
    if (sid) counts[sid] = (counts[sid] ?? 0) + 1;
  }
  // start on the subject with the most mistakes
  const most = (Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] as SubjectId | undefined) ?? 'maths';
  const [subject, setSubject] = useSubjectParam(most);
  return (
    <div style={{ maxWidth: 820 }}>
      <TopBar title="Mistake notebook" crumb="Questions you found tricky — get one right on your first go to clear it (hints are OK)" />
      <SubjectPicker value={subject} onChange={setSubject} counts={counts} />
      <MistakeList subject={subject} />
    </div>
  );
}

/** The notebook, for all subjects or just one (inside a subject's Mistakes tab). */
export function MistakeList({ subject }: { subject?: SubjectId }) {
  const s = useAppState();
  const entries = Object.values(s.mistakes)
    .filter((e) => !subject || getTopic(e.topicId)?.unit.subject === subject)
    .sort((a, b) => b.lastAt - a.lastAt);
  const groups = new Map<string, typeof entries>();
  for (const e of entries) groups.set(e.topicId, [...(groups.get(e.topicId) ?? []), e]);

  return (
    <div>
      <div className="row" style={{ marginBottom: 16 }}>
        <div className="card stat" style={{ flex: 1 }}><div className="v">{entries.length}</div><div className="l">to fix</div></div>
        <div className="card stat" style={{ flex: 1 }}><div className="v" style={{ color: 'var(--good)' }}>{s.mastered}</div><div className="l">fixed so far</div></div>
      </div>
      <p className="small muted" style={{ marginTop: -6 }}>A question comes here if you needed more than one try. Numbers look wrong? <Link to="/report"><Flag size={14} style={{ verticalAlign: -2 }} /> Report a problem</Link></p>
      {entries.length === 0 ? (
        <div className="card empty"><PartyPopper size={40} /><p>Nothing here right now. When you get a question wrong, it comes here so you can try it again later.</p></div>
      ) : (
        <>
          <Link to={`/practice/mistakes/${subject ?? 'all'}`} className="btn primary big block" style={{ marginBottom: 16 }}><Target size={20} /> Practice my mistakes</Link>
          {[...groups.entries()].map(([tid, list]) => {
            const t = getTopic(tid);
            return (
              <div key={tid} className="section" style={{ marginTop: 16 }}>
                <h3>{t ? `${unitLabel(t.unit)} · ${t.topic.code === unitLabel(t.unit) || t.topic.title.startsWith(t.topic.code) ? '' : t.topic.code + ' '}${t.topic.title}` : tid}</h3>
                <div className="card" style={{ padding: '4px 14px' }}>
                  {list.map((e) => {
                    const q = bankQuestion(e.qid) ?? e.q;
                    return (
                      <div key={e.qid} className="list-row">
                        <div style={{ flex: 1, minWidth: 0 }}>
                          {q.type === 'ar' ? <span><strong>A&R: </strong><Rich inline text={q.assertion} /></span> : <Rich inline text={q.prompt.split('\n')[0]} />}
                          <div className="small muted">{`Added ${new Date(e.addedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}`}</div>
                        </div>
                        <button className="btn ghost icon-only" aria-label="Remove" title="Remove from notebook"
                          onClick={() => update((st) => { delete st.mistakes[e.qid]; })}><Trash2 size={18} /></button>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </>
      )}
    </div>
  );
}
