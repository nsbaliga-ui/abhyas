import { Flag, X } from 'lucide-react';
import { useState } from 'react';
import type { Question } from '../types';
import { answerText, isMarathi } from '../lib/check';
import { update, useAppState, type Report } from '../lib/store';
import { sendReports, sendsReports } from '../lib/reportSync';
import { copyText, questionPlain, topicLabel } from '../lib/util';
import { Modal, useToast } from './ui';

const REASONS: { key: string; en: string; mr: string }[] = [
  { key: 'answer', en: 'The answer is wrong', mr: 'उत्तर चुकीचे आहे' },
  { key: 'spelling', en: 'Spelling or typing mistake', mr: 'शुद्धलेखनाची चूक' },
  { key: 'confusing', en: 'It is confusing', mr: 'समजत नाही' },
  { key: 'meaning', en: 'A word meaning is wrong', mr: 'शब्दाचा अर्थ चुकीचा आहे' },
  { key: 'other', en: 'Something else', mr: 'दुसरे काही' },
];

export interface Target {
  qid: string;
  topicId: string;
  text: string;
  answer: string;
  where: Report['where'];
  marathi: boolean;
}

export const questionTarget = (q: Question, where: Report['where'], tried: string[] = []): Target => ({
  qid: q.id,
  topicId: q.topicId,
  // what she typed goes along, with hidden characters shown, so a wrongly refused answer can be traced
  text: [...questionPlain(q), ...(tried.length ? [`She typed: ${tried.map((t) => `"${t}" [${[...t].map((ch) => ch.charCodeAt(0).toString(16)).join(' ')}]`).join(' · ')}`] : [])].join('\n'),
  answer: q.type === 'write' ? q.model : answerText(q).replace(/\*\*/g, ''),
  where,
  marathi: isMarathi(q),
});

export const lessonTarget = (topicId: string, title: string): Target => ({
  qid: `lesson:${topicId}`,
  topicId,
  text: `Lesson: ${title}`,
  answer: '',
  where: 'lesson',
  marathi: topicId.startsWith('mr'),
});

/** ⚑ Report a mistake — saves a note on this device for a parent to check later. */
export function ReportButton({ target, label = 'Report', className = 'btn small ghost' }: { target: Target; label?: string; className?: string }) {
  const s = useAppState();
  const toast = useToast();
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState<string | null>(null);
  const [note, setNote] = useState('');
  const already = s.reports.some((r) => r.qid === target.qid);

  const save = () => {
    const rs = REASONS.find((r) => r.key === reason)!;
    update((st) => {
      st.reports.push({ id: `${Date.now()}`, qid: target.qid, topicId: target.topicId, text: target.text, answer: target.answer, reason: rs.en, note: note.trim(), where: target.where, at: Date.now() });
    });
    setOpen(false);
    setReason(null);
    setNote('');
    if (sendsReports()) void sendReports().then((ok) => toast(ok ? 'Thank you! Your report was sent.' : 'Saved! It will be sent when there is internet.'));
    else toast('Thank you! Saved for your parent to check.');
  };

  return (
    <>
      <button type="button" className={className} onClick={(e) => { e.stopPropagation(); setOpen(true); }} title="Report a mistake" aria-label="Report a mistake">
        <Flag size={16} fill={already ? 'currentColor' : 'none'} /> {already ? 'Reported' : label}
      </button>
      {open && (
        <Modal onClose={() => setOpen(false)}>
          <div className="row" style={{ marginBottom: 6 }}>
            <Flag size={20} color="var(--primary)" />
            <h3 style={{ margin: 0, flex: 1 }}>Report a mistake</h3>
            <button className="btn ghost icon-only" onClick={() => setOpen(false)} aria-label="Close"><X size={20} /></button>
          </div>
          <p className="small muted" style={{ marginTop: 0 }}>
            Found something wrong? Tell us what. {sendsReports() ? 'It is sent to your parent to be fixed.' : 'It is saved on this device so a parent can check it.'} Then carry on, or skip this {target.where === 'lesson' ? 'part' : 'question'}.
          </p>
          {already && <p className="small" style={{ color: 'var(--warn)' }}>You already reported this once. You can add another report.</p>}
          <div className="stack" style={{ gap: 8 }}>
            {REASONS.map((r) => (
              <button key={r.key} type="button" className={`opt ${reason === r.key ? 'selected' : ''}`} onClick={() => setReason(r.key)}>
                <span style={{ flex: 1, textAlign: 'left' }}>
                  {r.en}
                  {target.marathi && <span className="lang-mr" style={{ display: 'block', fontSize: '0.95em' }}>{r.mr}</span>}
                </span>
              </button>
            ))}
          </div>
          <label className="field" style={{ marginTop: 12 }}>
            <span>Anything to add? (optional — don't write your name or school)</span>
            <textarea rows={2} value={note} onChange={(e) => setNote(e.target.value)} placeholder="e.g. the book says something different" />
          </label>
          <div className="actions">
            <button className="btn primary big" disabled={!reason} onClick={save}>Save report</button>
            <button className="btn" onClick={() => setOpen(false)}>Cancel</button>
          </div>
        </Modal>
      )}
    </>
  );
}

/** The reports as text, ready to paste into a message or into Gemini to double-check. */
export function reportsText(reports: Report[]): string {
  return reports
    .map((r, i) =>
      [
        `${i + 1}. ${new Date(r.at).toLocaleDateString()} — ${topicLabel(r.topicId) || r.topicId} (${r.where})`,
        `Problem: ${r.reason}${r.note ? ` — "${r.note}"` : ''}`,
        r.text,
        r.answer ? `App's answer: ${r.answer}` : '',
        `[id: ${r.qid}]`,
      ].filter(Boolean).join('\n'),
    )
    .join('\n\n');
}

/** Send text with the phone's share sheet (WhatsApp, email…); falls back to copying it. */
export async function shareText(title: string, text: string): Promise<'shared' | 'copied' | 'cancelled' | 'failed'> {
  if (navigator.share) {
    try {
      await navigator.share({ title, text });
      return 'shared';
    } catch (e) {
      if ((e as Error)?.name === 'AbortError') return 'cancelled';
    }
  }
  return (await copyText(text)) ? 'copied' : 'failed';
}
