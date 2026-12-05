import { ExternalLink, Send, Sparkles, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { Question } from '../types';
import { askGemini, friendlyError, tidyReply, type ChatMsg } from '../lib/gemini';
import { answerText } from '../lib/check';
import { optionOrder } from '../lib/order';
import { useAppState } from '../lib/store';
import { copyText, helpPrompt, questionPlain, toPlain, topicLabel } from '../lib/util';
import { Rich } from './Rich';
import { useToast } from './ui';

export type TutorStage = 'answering' | 'right' | 'revealed';

const STARTER = "I don't understand this question. What is it asking me to do?";

function correctAnswer(q: Question): string {
  if (q.type === 'mcq') {
    const pos = optionOrder(q).indexOf(q.answer);
    return `${String.fromCharCode(65 + pos)}) ${toPlain(q.options[q.answer])}`;
  }
  return toPlain(answerText(q));
}

export function tutorSystem(q: Question, stage: TutorStage, answerSoFar: string, hintsSeen: string[]): string {
  const stageText =
    stage === 'answering'
      ? 'She is STILL WORKING on this question. Do NOT tell her the final answer or which option is correct, even if she asks. Guide her one small step at a time so she finds it herself. If she says she has tried and is still stuck, you may show the working step by step but stop just before the final answer and let her finish it.'
      : stage === 'right'
        ? 'She has ALREADY ANSWERED this question correctly. Now help her understand why it is right. You may talk about the answer freely.'
        : 'She could not solve it and the app has ALREADY SHOWN her the answer and worked solution. Help her understand the method. You may talk about the answer freely.';

  return [
    'You are a kind, patient maths tutor inside a study app called Abhyas, helping a Class 7 student in India (about 12 years old, studying the Cambridge Lower Secondary Mathematics Stage 8 book). She finds some ideas hard, so go slowly.',
    '',
    'How to talk to her:',
    '- Use very simple English and short sentences. Explain any maths word you use (for example "term", "rule", "position").',
    '- Your FIRST reply should explain, in your own simple words, what the question is asking her to do: what each part means, what she has been given, what she must find. Then tell her only the very first step and ask her a small question to check she is following.',
    '- Keep every reply short: at most about 100 words. One idea at a time. End with one small question or something for her to try.',
    '- Use everyday Indian examples when they help (cricket, shopping in rupees, school, trains, cooking).',
    '- Be warm and encouraging. Never make her feel bad for not understanding.',
    '- If she shares an answer, tell her gently whether it is right, using the correct answer below.',
    '- Formatting: plain text, **bold** for key words, lines starting with "- " for lists. Write maths simply, like 3n + 2, 5 × 4, 12 ÷ 3, 2/3. Do not use LaTeX, tables or headings.',
    '- Only talk about her school studies. If she asks about anything else, kindly bring her back to the question. Never ask for her name, school, address, photos or any personal details.',
    '',
    stageText,
    '',
    `Topic: ${topicLabel(q.topicId)}`,
    'The question she sees on screen:',
    ...questionPlain(q),
    '',
    'The following comes from the app and is definitely correct. Always agree with it; never contradict it:',
    `Correct answer: ${correctAnswer(q)}`,
    'Method:',
    ...q.solution.map((s, i) => `${i + 1}. ${toPlain(s)}`),
    ...(q.type === 'ar'
      ? ['', 'A&R options: (A) Both A and R are true, and R is the correct explanation of A. (B) Both A and R are true, but R is NOT the correct explanation of A. (C) A is true but R is false. (D) A is false but R is true. Teach her to check A on its own, then R on its own, then ask "is R the reason why A is true?".']
      : []),
    '',
    answerSoFar ? `Her answer so far: ${answerSoFar}` : 'She has not given an answer yet.',
    hintsSeen.length ? `Hints she has already seen in the app (don't just repeat them, explain differently):\n${hintsSeen.map((h) => `- ${toPlain(h)}`).join('\n')}` : '',
  ].join('\n');
}

interface Props {
  q: Question;
  stage: TutorStage;
  answerSoFar: string;
  hintsSeen: string[];
  messages: ChatMsg[];
  setMessages: (m: ChatMsg[]) => void;
  onClose: () => void;
}

export function Tutor({ q, stage, answerSoFar, hintsSeen, messages, setMessages, onClose }: Props) {
  const { settings } = useAppState();
  const toast = useToast();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<{ kind: string; text: string } | null>(null);
  const [draft, setDraft] = useState('');
  const endRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const hasKey = !!settings.geminiKey.trim();

  const send = async (text: string, base: ChatMsg[] = messages) => {
    const t = text.trim();
    if (!t || busy) return;
    const history: ChatMsg[] = [...base, { role: 'user', text: t }];
    setMessages(history);
    setDraft('');
    setError(null);
    setBusy(true);
    abortRef.current?.abort();
    const ac = new AbortController();
    abortRef.current = ac;
    try {
      const reply = await askGemini(settings.geminiKey, settings.geminiModel, tutorSystem(q, stage, answerSoFar, hintsSeen), history, ac.signal);
      setMessages([...history, { role: 'model', text: tidyReply(reply) }]);
    } catch (e) {
      if ((e as Error)?.name === 'AbortError') return;
      setError(friendlyError(e));
    } finally {
      if (abortRef.current === ac) setBusy(false);
    }
  };

  // first open: ask the starter question automatically
  useEffect(() => {
    if (!hasKey) return;
    if (messages.length === 0) void send(STARTER, []);
    else if (messages[messages.length - 1].role === 'user') retry(); // panel was closed before the reply came
    return () => abortRef.current?.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'end', behavior: settings.animations ? 'smooth' : 'auto' });
  }, [messages, busy, error, settings.animations]);

  const openWeb = async () => {
    const ok = await copyText(helpPrompt(q, answerSoFar, hintsSeen));
    toast(ok ? 'Question copied! In Gemini, paste it (Ctrl+V, or long-press → Paste).' : 'Could not copy — please try again.');
    window.open('https://gemini.google.com/app', '_blank', 'noopener');
  };

  const retry = () => {
    // resend the last thing she asked
    const lastUser = [...messages].reverse().find((m) => m.role === 'user');
    if (!lastUser) return void send(STARTER, []);
    const idx = messages.lastIndexOf(lastUser);
    void send(lastUser.text, messages.slice(0, idx));
  };

  const quick = [
    'Explain it more simply',
    'Give me an example',
    'What is the next step?',
    ...(answerSoFar ? [`Is my answer ${answerSoFar} right?`] : []),
    ...(stage !== 'answering' ? ['Why is that the answer?'] : []),
  ];

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal tutor" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label="Help me understand">
        <div className="tutor-head">
          <Sparkles size={20} color="var(--primary)" />
          <strong style={{ flex: 1 }}>Help me understand</strong>
          <button className="btn small ghost" onClick={onClose} aria-label="Close"><X size={18} /></button>
        </div>

        <div className="tutor-q small">
          <Rich text={q.type === 'ar' ? `**A:** ${q.assertion}\n**R:** ${q.reason}` : q.prompt} />
        </div>

        <div className="tutor-chat">
          {!hasKey && (
            <div className="feedback info">
              <div>The Gemini helper isn't set up on this device yet. Ask a parent to add the Gemini key in <strong>Settings</strong>.</div>
              <div style={{ marginTop: 6 }}>For now, you can ask Gemini on its website — your question is copied for you.</div>
            </div>
          )}
          {messages.map((m, i) =>
            m.role === 'user' ? (
              <div key={i} className="bubble me">{m.text}</div>
            ) : (
              <div key={i} className="bubble bot"><Rich text={m.text} /></div>
            ),
          )}
          {busy && <div className="bubble bot typing"><span /><span /><span /></div>}
          {error && (
            <div className="feedback bad">
              <div>{error.text}</div>
              <div className="actions" style={{ marginTop: 8 }}>
                {error.kind !== 'nokey' && error.kind !== 'key' && <button className="btn small" onClick={retry}>Try again</button>}
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        {hasKey && messages.length > 0 && !busy && (
          <div className="chips">
            {quick.map((t) => (
              <button key={t} className="chip-btn" onClick={() => void send(t)}>{t}</button>
            ))}
          </div>
        )}

        {hasKey && (
          <form className="tutor-input" onSubmit={(e) => { e.preventDefault(); void send(draft); }}>
            <input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Type your question…" disabled={busy} enterKeyHint="send" />
            <button className="btn primary" type="submit" disabled={busy || !draft.trim()} aria-label="Send"><Send size={18} /></button>
          </form>
        )}

        <div className="tutor-foot small muted">
          {(!hasKey || error) && (
            <button className="btn small" onClick={openWeb}><ExternalLink size={16} /> Ask on Gemini website</button>
          )}
          <span>Help from Gemini (Google) needs internet and can make mistakes. Don't type your name or personal details.</span>
        </div>
      </div>
    </div>
  );
}
