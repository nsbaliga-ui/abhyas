import { MessageCircleQuestion, X } from 'lucide-react';
import { useState } from 'react';
import { ANSWERS } from '../content/answers';
import { update, useAppState, type Report } from '../lib/store';
import { sendReports, sendsReports } from '../lib/reportSync';
import { topicLabel } from '../lib/util';
import type { Target } from './Report';
import { Rich } from './Rich';
import { Speak, speakLangFor } from './Speak';
import { Modal, useToast } from './ui';

const SEEN_KEY = 'abhyas:answers-seen';

export const myQuestions = (reports: Report[]) => reports.filter((r) => r.where === 'question');

function seenIds(): string[] {
  try { return JSON.parse(localStorage.getItem(SEEN_KEY) ?? '[]'); } catch { return []; }
}

/** Answers that arrived but she has not opened yet. */
export function newAnswers(reports: Report[]): number {
  const seen = new Set(seenIds());
  return myQuestions(reports).filter((r) => ANSWERS[r.id] && !seen.has(r.id)).length;
}

export function markAnswersSeen(reports: Report[]) {
  const ids = myQuestions(reports).filter((r) => ANSWERS[r.id]).map((r) => r.id);
  try { localStorage.setItem(SEEN_KEY, JSON.stringify(ids)); } catch { /* full or blocked: just show the badge again */ }
  window.dispatchEvent(new Event('abhyas:answers-seen')); // the badges update straight away
}

/** Save her question (it goes to the parent's sheet with the problem reports). */
export function saveQuestion(question: string, target?: Target): Promise<string> {
  update((st) => {
    st.reports.push({
      id: `${Date.now()}`,
      qid: target ? `ask:${target.qid}` : 'ask',
      topicId: target?.topicId ?? '',
      text: target?.text ?? '',
      answer: target?.answer ?? '',
      reason: 'Question',
      note: question.trim().slice(0, 2000),
      where: 'question',
      at: Date.now(),
    });
  });
  if (!sendsReports()) return Promise.resolve('Saved on this device for your parent to see.');
  return sendReports().then((ok) =>
    ok ? 'Sent! The answer will appear in “My questions” after the next app update.' : 'Saved! It will be sent when there is internet.',
  );
}

export function AskBox({ target, onDone }: { target?: Target; onDone?: () => void }) {
  const toast = useToast();
  const [text, setText] = useState('');
  const send = async () => {
    const t = text;
    setText('');
    onDone?.();
    toast(await saveQuestion(t, target));
  };
  return (
    <div>
      <label className="field">
        <span>{target ? 'What do you want to ask about this?' : 'What do you want to ask?'}</span>
        <textarea rows={3} value={text} maxLength={2000} onChange={(e) => setText(e.target.value)}
          placeholder="e.g. Why do we flip the sign when we divide by a negative number?" />
      </label>
      <p className="small muted" style={{ margin: '6px 0 0' }}>Ask about your school work. Don't write your name, school or other personal things.</p>
      <div className="actions">
        <button className="btn primary big" disabled={text.trim().length < 3} onClick={send}>Send question</button>
      </div>
    </div>
  );
}

/** ❓ Ask button on a question or lesson. */
export function AskButton({ target, label = 'Ask', className = 'btn small ghost' }: { target: Target; label?: string; className?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className={className} onClick={(e) => { e.stopPropagation(); setOpen(true); }} title="Ask a question about this" aria-label="Ask a question about this">
        <MessageCircleQuestion size={16} /> {label}
      </button>
      {open && (
        <Modal onClose={() => setOpen(false)}>
          <div className="row" style={{ marginBottom: 6 }}>
            <MessageCircleQuestion size={20} color="var(--primary)" />
            <h3 style={{ margin: 0, flex: 1 }}>Ask a question</h3>
            <button className="btn ghost icon-only" onClick={() => setOpen(false)} aria-label="Close"><X size={20} /></button>
          </div>
          <p className="small muted" style={{ marginTop: 0 }}>Didn't understand something? Ask here. The question you are on is sent with it, so you don't need to copy it.</p>
          <AskBox target={target} onDone={() => setOpen(false)} />
        </Modal>
      )}
    </>
  );
}

/** Her questions, newest first, with answers when they have arrived. */
export function QuestionList() {
  const { reports } = useAppState();
  const list = [...myQuestions(reports)].reverse();
  if (!list.length) return <p className="muted">No questions yet. Ask one above, or tap <strong>Ask</strong> on any question or lesson.</p>;
  return (
    <div className="stack" style={{ gap: 10 }}>
      {list.map((r) => {
        const a = ANSWERS[r.id];
        const en = speakLangFor(r.topicId) !== 'mr';
        return (
          <div key={r.id} className="card ask-item">
            <div className="small muted">{new Date(r.at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}{r.topicId ? ` · ${topicLabel(r.topicId) || r.topicId}` : ''}</div>
            <p style={{ margin: '4px 0', fontWeight: 700 }}>{r.note}</p>
            {a ? (
              <div className="ask-answer">
                <div className="prompt-row"><span className="label" style={{ flex: 1 }}>Answer</span><Speak lang={en ? 'en' : 'mr'} text={a} /></div>
                <Rich text={a} />
              </div>
            ) : (
              <p className="small muted" style={{ margin: 0 }}>{r.sent ? 'Sent · the answer will come with an app update.' : 'Waiting for internet to send it.'}</p>
            )}
          </div>
        );
      })}
    </div>
  );
}
