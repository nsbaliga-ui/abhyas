import type { Question } from '../types';
import { AR_OPTIONS } from './check';
import { getTopic, unitLabel } from '../content';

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

export function claudePrompt(q: Question, answerSoFar: string, hintsSeen: string[]): string {
  const t = getTopic(q.topicId);
  const where = t ? `${unitLabel(t.unit)}: ${t.unit.title} — ${t.topic.code} ${t.topic.title}` : '';
  const lines = [
    `I'm a Class 7 student practising maths (Cambridge Lower Secondary Mathematics, Stage 8). Topic: ${where}.`,
    `Please be my tutor: give me ONE small hint at a time and ask me a guiding question. Don't tell me the final answer unless I ask for it. Keep it simple.`,
    '',
    'Question:',
  ];
  if (q.type === 'ar') {
    lines.push(`Assertion (A): ${toPlain(q.assertion)}`, `Reason (R): ${toPlain(q.reason)}`, ...AR_OPTIONS.map((o) => `(${o.key}) ${o.text}`));
  } else {
    lines.push(toPlain(q.prompt));
    if (q.type === 'mcq') q.options.forEach((o, i) => lines.push(`${String.fromCharCode(65 + i)}) ${toPlain(o)}`));
    if (q.type === 'tf') lines.push('(True or False?)');
  }
  if (q.figure) lines.push('(There is also a diagram in my app.)');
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
