/**
 * Talks to Google's Gemini API straight from the browser, using a key the parent
 * pastes into Settings. The key is stored only on this device (never in the code on GitHub).
 */
export interface ChatMsg {
  role: 'user' | 'model';
  text: string;
}

export const DEFAULT_MODEL = 'gemini-flash-latest';
/** Tried in order if the chosen model name is not found (Google renames models now and then). */
const BACKUP_MODELS = ['gemini-flash-latest', 'gemini-2.5-flash', 'gemini-flash-lite-latest'];

export type TutorErrorKind = 'nokey' | 'key' | 'limit' | 'offline' | 'busy' | 'blocked' | 'other';

export class TutorError extends Error {
  constructor(public kind: TutorErrorKind, message: string) {
    super(message);
  }
}

/** A short message she can understand, for each kind of problem. */
export function friendlyError(e: unknown): { kind: TutorErrorKind; text: string } {
  const kind: TutorErrorKind = e instanceof TutorError ? e.kind : 'other';
  const text: Record<TutorErrorKind, string> = {
    nokey: 'The Gemini helper is not set up on this device yet. Ask a parent to add the Gemini key in Settings.',
    key: 'The Gemini key is not working. Ask a parent to check it in Settings.',
    limit: 'Gemini needs a short rest (too many questions in a minute). Wait one minute and try again.',
    offline: 'No internet right now. The helper needs internet. Try the hints, or read the lesson.',
    busy: 'Gemini is busy right now. Wait a moment and try again.',
    blocked: "Gemini couldn't answer that. Try asking in a different way.",
    other: 'Something went wrong talking to Gemini. Please try again.',
  };
  return { kind, text: text[kind] };
}

async function callModel(key: string, model: string, system: string, history: ChatMsg[], signal?: AbortSignal): Promise<string> {
  let res: Response;
  try {
    res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(key)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal,
      body: JSON.stringify({
        system_instruction: { parts: [{ text: system }] },
        contents: history.map((m) => ({ role: m.role, parts: [{ text: m.text }] })),
        generationConfig: { temperature: 0.4 },
      }),
    });
  } catch (e) {
    if ((e as Error)?.name === 'AbortError') throw e;
    throw new TutorError('offline', String(e));
  }

  const data: any = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg: string = data?.error?.message ?? res.statusText;
    if (res.status === 404) throw new TutorError('other', `model-not-found: ${msg}`);
    if (res.status === 429) throw new TutorError('limit', msg);
    if (res.status === 400 && /api key/i.test(msg)) throw new TutorError('key', msg);
    if (res.status === 401 || res.status === 403) throw new TutorError('key', msg);
    if (res.status >= 500) throw new TutorError('busy', msg);
    throw new TutorError('other', msg);
  }

  const parts: any[] = data?.candidates?.[0]?.content?.parts ?? [];
  const text = parts.filter((p) => !p.thought && typeof p.text === 'string').map((p) => p.text).join('').trim();
  if (!text) throw new TutorError('blocked', data?.promptFeedback?.blockReason ?? data?.candidates?.[0]?.finishReason ?? 'empty');
  return text;
}

export async function askGemini(key: string, model: string, system: string, history: ChatMsg[], signal?: AbortSignal): Promise<string> {
  if (!key.trim()) throw new TutorError('nokey', 'no key');
  const models = [model || DEFAULT_MODEL, ...BACKUP_MODELS.filter((m) => m !== model)];
  let last: unknown;
  for (const m of models) {
    try {
      return await callModel(key.trim(), m, system, history, signal);
    } catch (e) {
      last = e;
      // only move on to the next model name if this one doesn't exist
      if (!(e instanceof TutorError && e.message.startsWith('model-not-found'))) throw e;
    }
  }
  throw last;
}

/** Gemini sometimes writes markdown our text renderer doesn't know; tidy it into our small format. */
export function tidyReply(text: string): string {
  return text
    .replace(/\r/g, '')
    .split('\n')
    .map((l) => l.replace(/^#{1,6}\s+(.*)$/, '**$1**').replace(/^\s*[*•]\s+/, '- ').replace(/^\s{2,}-\s+/, '- '))
    .join('\n')
    .replace(/\\\(|\\\)/g, '$')
    .replace(/\\\[|\\\]/g, '$')
    .replace(/\$\$/g, '$')
    .replace(/(?<!\*)\*(?!\*)([^*\n]+)(?<!\*)\*(?!\*)/g, '$1')
    .replace(/\n{3,}/g, '\n\n');
}
