import type { Question } from '../types';
import { AR_OPTIONS } from './check';
import { getTopic, unitLabel } from '../content';
import { optionOrder } from './order';

export function fmtDuration(ms: number): string {
  const mins = Math.round(ms / 60000);
  if (mins < 1) return ms > 0 ? '< 1 min' : '0 min';
  if (mins < 60) return `${mins} min`;
  const h = Math.floor(mins / 60);
  return `${h} h ${mins % 60} min`;
}

export function fmtClock(ms: number): string {
  const s = Math.max(0, Math.ceil(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

/** Turn our rich text (with $LaTeX$) into readable plain text for pasting into Claude. */
export function toPlain(s: string): string {
  return s
    .replace(/\$([^$]+)\$/g, (_m, tex: string) =>
      tex
        .replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, '($1)/($2)')
        .replace(/\\times/g, '×')
        .replace(/\\div/g, '÷')
        .replace(/\\to/g, '→')
        .replace(/\\dots/g, '…')
        .replace(/\\%/g, '%')
        .replace(/\^\\circ/g, '°')
        .replace(/\\text\{([^}]*)\}/g, '$1')
        .replace(/\\[a-zA-Z]+/g, '')
        .replace(/[{}]/g, ''),
    )
    .replace(/\*\*/g, '');
}

/** Where a question sits in the book, e.g. "Unit 9: Sequences — 9.1 Generating sequences". */
export function topicLabel(topicId: string): string {
  const t = getTopic(topicId);
  if (!t) return '';
  const same = t.topic.code === unitLabel(t.unit) && t.topic.title === t.unit.title;
  return same ? `${unitLabel(t.unit)}: ${t.unit.title}` : `${unitLabel(t.unit)}: ${t.unit.title} — ${t.topic.code} ${t.topic.title}`;
}

/** The question as plain text, with option letters matching what she sees on screen. */
export function questionPlain(q: Question): string[] {
  const lines: string[] = [];
  if (q.type === 'ar') {
    lines.push(`Assertion (A): ${toPlain(q.assertion)}`, `Reason (R): ${toPlain(q.reason)}`, 'Choose one:', ...AR_OPTIONS.map((o) => `(${o.key}) ${o.text}`));
  } else {
    lines.push(toPlain(q.prompt));
    if (q.type === 'mcq') optionOrder(q).forEach((oi, pos) => lines.push(`${String.fromCharCode(65 + pos)}) ${toPlain(q.options[oi])}`));
    if (q.type === 'tf') lines.push('(Answer True or False)');
    if (q.type === 'input' && (q.prefix || q.suffix)) lines.push(`(Answer box: ${q.prefix ?? ''} ___ ${q.suffix ?? ''})`);
  }
  if (q.figure) lines.push('(There is also a diagram with this question.)');
  return lines;
}

/** Text to paste into the Gemini website when the in-app helper can't be used. */
export function helpPrompt(q: Question, answerSoFar: string, hintsSeen: string[]): string {
  const lines = [
    `I'm a Class 7 student practising maths (Cambridge Lower Secondary Mathematics, Stage 8). Topic: ${topicLabel(q.topicId)}.`,
    `I don't understand this question. Please explain in simple words what it is asking me to do, then help me with ONE small step at a time. Don't tell me the final answer unless I ask for it.`,
    '',
    'Question:',
    ...questionPlain(q),
  ];
  if (answerSoFar) lines.push('', `My answer so far: ${answerSoFar}`);
  if (hintsSeen.length) lines.push('', 'Hints I have already seen:', ...hintsSeen.map((h) => `- ${toPlain(h)}`));
  return lines.join('\n');
}

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      return ok;
    } catch {
      return false;
    }
  }
}

export function downloadFile(name: string, text: string, type = 'application/json') {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

export const accuracyClass = (acc: number | null) =>
  acc === null ? 'none' : acc >= 0.8 ? 'good' : acc >= 0.6 ? 'ok' : 'weak';
