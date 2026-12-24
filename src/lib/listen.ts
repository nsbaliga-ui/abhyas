/**
 * Speaking answers: the browser's speech recognition (on Android this is Google voice typing, so it needs internet).
 * Only English is used. Nothing is recorded or kept by the app: we only get the words back.
 */

/* eslint-disable @typescript-eslint/no-explicit-any */
const Ctor = (): any =>
  typeof window === 'undefined' ? null : (window as any).SpeechRecognition ?? (window as any).webkitSpeechRecognition ?? null;

export const canListen = () => !!Ctor();

export type ListenError = 'denied' | 'offline' | 'nothing' | 'other';

/**
 * Listen for one answer. Calls onWords with the possible readings (best first), then onEnd.
 * Returns a function that stops listening.
 */
export function listenOnce(opts: {
  onWords: (alternatives: string[]) => void;
  onError?: (e: ListenError) => void;
  onEnd?: () => void;
}): () => void {
  const C = Ctor();
  if (!C) {
    opts.onError?.('other');
    opts.onEnd?.();
    return () => {};
  }
  const rec = new C();
  rec.lang = 'en-IN';
  rec.continuous = false;
  rec.interimResults = false;
  rec.maxAlternatives = 5;
  let done = false;
  rec.onresult = (e: any) => {
    const res = e.results?.[e.results.length - 1];
    if (!res) return;
    const alts: string[] = [];
    for (let i = 0; i < res.length; i++) if (res[i]?.transcript) alts.push(String(res[i].transcript).trim());
    if (alts.length) opts.onWords(alts);
  };
  rec.onerror = (e: any) => {
    const code = String(e?.error ?? '');
    if (code !== 'no-speech' && code !== 'aborted') logHeard(`error: ${code || 'unknown'}`);
    opts.onError?.(
      code === 'not-allowed' || code === 'service-not-allowed' ? 'denied'
      : code === 'network' ? 'offline'
      : code === 'no-speech' || code === 'aborted' ? 'nothing'
      : 'other',
    );
  };
  rec.onend = () => {
    if (done) return;
    done = true;
    opts.onEnd?.();
  };
  try {
    rec.start();
  } catch {
    done = true;
    opts.onError?.('other');
    opts.onEnd?.();
  }
  return () => {
    try { rec.abort(); } catch { /* already stopped */ }
  };
}

const UNITS: Record<string, number> = {
  zero: 0, nought: 0, oh: 0, o: 0, one: 1, won: 1, wan: 1, two: 2, to: 2, too: 2, tu: 2, three: 3, tree: 3, free: 3,
  four: 4, for: 4, fore: 4, five: 5, six: 6, sex: 6, sicks: 6, sax: 6, seven: 7, eight: 8, ate: 8, nine: 9, nein: 9,
  ten: 10, then: 10, tin: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14,
  fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19,
};
const TENS: Record<string, number> = { twenty: 20, twenny: 20, thirty: 30, forty: 40, fourty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90 };

const digitOf = (w: string): number | null => (/^\d$/.test(w) ? Number(w) : w in UNITS && UNITS[w] < 10 ? UNITS[w] : null);

/** "forty two", "minus 7", "3.5", "three point five", "point eight five", "1,250" → number (or null). */
export function spokenNumber(said: string): number | null {
  let s = said.toLowerCase();
  // "9 times 6 is 54": keep only what comes after the last "is" / "equals"
  const tail = s.match(/.*\b(?:is|equals|equal to|makes|=)\s+(.+)$/);
  if (tail && /\d|[a-z]/.test(s.slice(0, s.length - tail[1].length).replace(/\b(the answer|answer|it|is|equals|equal to|makes)\b/g, '').replace(/[\s=]/g, ''))) s = tail[1];
  s = s
    .replace(/\bfor tea\b/g, 'forty').replace(/\bfif tea\b/g, 'fifty').replace(/\bsix tea\b/g, 'sixty')
    .replace(/[−–]/g, '-')
    .replace(/(\d),(?=\d{3}\b)/g, '$1')
    .replace(/\b(the answer is|answer is|answer|it is|it's|is|equals|equal to|equal|is equal to|=)\b/g, ' ')
    .replace(/[?!.](?!\d)/g, ' ')
    .replace(/-(?=[a-z])/g, ' ') // forty-two
    .replace(/\s+/g, ' ')
    .trim();
  if (!s) return null;

  // digits, perhaps with words around them: "minus 7", "3 point 5", "point 85"
  s = s.replace(/(\d+)\s+point\s+(\d+)/g, '$1.$2').replace(/(^|\s)point\s+(\d+)/g, '$10.$2');
  const nums = s.match(/-?\d+(\.\d+)?/g);
  if (nums && nums.length === 1) {
    let n = Number(nums[0]);
    if (n > 0 && /\b(minus|negative)\s*$/.test(s.slice(0, s.indexOf(nums[0])))) n = -n;
    const rest = s.replace(nums[0], ' ').replace(/\b(minus|negative|percent|rupees?|cm|m|kg|g)\b/g, ' ').trim();
    if (!rest) return n;
  }
  if (nums && nums.length > 1) return null;

  // all words
  const words = s.split(' ');
  let i = 0;
  let sign = 1;
  if (words[0] === 'minus' || words[0] === 'negative') { sign = -1; i++; }
  let total = 0, part = 0, any = false;
  // last: what came before, so "seven eight" or "seven and 8" is refused rather than added up
  let last: 'none' | 'unit' | 'tens' | 'big' | 'and' = 'none';
  for (; i < words.length && words[i] !== 'point'; i++) {
    const w = words[i];
    if (w === 'a' && last === 'none') continue;
    if (w === 'and') { if (last !== 'big') return null; last = 'and'; continue; }
    const v = w in UNITS ? UNITS[w] : /^\d+$/.test(w) ? Number(w) : null;
    if (v !== null) {
      if (last === 'unit' || (last === 'tens' && v >= 10)) return null;
      part += v; any = true; last = 'unit';
    } else if (w in TENS) {
      if (last === 'unit' || last === 'tens') return null;
      part += TENS[w]; any = true; last = 'tens';
    } else if (w === 'hundred') { part = (part || 1) * 100; any = true; last = 'big'; }
    else if (w === 'thousand') { total += (part || 1) * 1000; part = 0; any = true; last = 'big'; }
    else return null;
  }
  let frac = '';
  if (words[i] === 'point') {
    for (i++; i < words.length; i++) {
      const d = digitOf(words[i]);
      if (d === null) {
        if (/^\d+$/.test(words[i])) { frac += words[i]; continue; }
        return null;
      }
      frac += d;
    }
    if (!frac) return null;
    any = true;
  }
  if (!any) return null;
  const n = Number(`${total + part}${frac ? '.' + frac : ''}`);
  return Number.isFinite(n) ? sign * n : null;
}

/**
 * The number she said. The voice typing gives several guesses; if one of them is the expected answer, that one is
 * taken (the guesses are all of the same sound, so this only fixes mishearing). Otherwise the first guess that is a number.
 */
export const firstNumber = (alts: string[], expected?: number) => {
  const ns = alts.map(spokenNumber);
  if (expected !== undefined && ns.some((n) => n !== null && Math.abs(n - expected) < 1e-9)) return expected;
  return ns.find((n) => n !== null) ?? null;
};

/** The last few things the microphone heard, kept on this device and added to "Report a problem" so mishearing can be traced. */
const LOG_KEY = 'abhyas:voice-log';
export function logHeard(entry: string) {
  try {
    const list: string[] = JSON.parse(localStorage.getItem(LOG_KEY) ?? '[]');
    const t = new Date().toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
    list.push(`${t} · ${entry.slice(0, 160)}`);
    localStorage.setItem(LOG_KEY, JSON.stringify(list.slice(-12)));
  } catch { /* storage blocked: no log */ }
}
export function heardLog(): string[] {
  try { return JSON.parse(localStorage.getItem(LOG_KEY) ?? '[]'); } catch { return []; }
}

/** All the numbers in what was said, for answers like "5, 8, 11, 14". */
export function spokenNumbers(said: string): number[] {
  const out: number[] = [];
  for (const chunk of said.toLowerCase().replace(/\band\b|,/g, ' , ').split(/\s*,\s*|\s+(?=\d)|(?<=\d)\s+/)) {
    const n = spokenNumber(chunk);
    if (n !== null) out.push(n);
  }
  return out;
}
