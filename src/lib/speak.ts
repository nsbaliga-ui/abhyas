/**
 * Read text aloud with the device's own text-to-speech voice (works offline once the voice is installed).
 * Marathi: Android Google "Speech Services" → Marathi. If no Marathi voice exists, a Hindi voice is used (same script).
 * English: an Indian English voice if there is one, otherwise any English voice. Maths is read as words.
 */
export type SpeakLang = 'mr' | 'hi' | 'en';

const cached: Partial<Record<SpeakLang, SpeechSynthesisVoice | null>> = {};

function pickVoice(lang: SpeakLang): SpeechSynthesisVoice | null {
  const hit = cached[lang];
  if (hit) return hit;
  const voices = window.speechSynthesis?.getVoices() ?? [];
  const by = (re: RegExp) => voices.find((v) => re.test(v.lang.replace('_', '-')));
  const v = lang === 'mr' ? by(/^mr(-|$)/i) ?? by(/^hi(-|$)/i) ?? null
    : lang === 'hi' ? by(/^hi(-|$)/i) ?? by(/^mr(-|$)/i) ?? null
    : by(/^en-IN$/i) ?? by(/^en-GB$/i) ?? by(/^en-US$/i) ?? by(/^en(-|$)/i) ?? null;
  cached[lang] = v;
  return v;
}

export function canSpeak() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function hasMarathiVoice(): 'mr' | 'hi' | null {
  const v = pickVoice('mr');
  if (!v) return null;
  return /^mr/i.test(v.lang) ? 'mr' : 'hi';
}

/** Strip our formatting and English helper text so only the Marathi is read. */
export function speakable(text: string): string {
  return text
    .replace(/\$[^$]*\$/g, ' ')
    .replace(/^- /gm, '') // bullet points
    .replace(/\*\*/g, '')
    .replace(/\([^()]*[A-Za-z][^()]*\)/g, ' ') // English hints in brackets
    .replace(/[A-Za-z]+/g, ' ')
    .replace(/[_…·•|]/g, ' ')
    .replace(/-{2,}|\.{3,}/g, ' … ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Inside $…$: turn the maths notation into words a voice can read. */
export function mathWords(m: string): string {
  let s = m;
  for (let i = 0; i < 4; i++) {
    s = s
      .replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g, ' $1 over $2 ')
      .replace(/\\sqrt\{([^{}]*)\}/g, ' square root of $1 ')
      .replace(/\\(?:text|mathrm|textbf|mathbf|operatorname)\{([^{}]*)\}/g, ' $1 ');
  }
  return s
    .replace(/\^\{?\\circ\}?/g, ' degrees ')
    .replace(/\^\{?2\}?/g, ' squared ')
    .replace(/\^\{?3\}?/g, ' cubed ')
    .replace(/\^\{([^{}]*)\}|\^(\S)/g, ' to the power $1$2 ')
    .replace(/_\{([^{}]*)\}|_(\S)/g, ' $1$2 ')
    .replace(/\\times|\\cdot/g, ' times ')
    .replace(/\\div/g, ' divided by ')
    .replace(/\\pm/g, ' plus or minus ')
    .replace(/\\leq?\b/g, ' is less than or equal to ')
    .replace(/\\geq?\b/g, ' is greater than or equal to ')
    .replace(/\\neq?\b/g, ' is not equal to ')
    .replace(/\\approx/g, ' is about ')
    .replace(/\\pi/g, ' pi ')
    .replace(/\\%/g, ' percent ')
    .replace(/\\(?:left|right|,|;|!|quad|qquad)/g, ' ')
    .replace(/\\[a-zA-Z]+/g, ' ')
    .replace(/[{}]/g, ' ');
}

/** English text (with $maths$) → what the voice should say. */
export function speakableEn(text: string): string {
  return text
    .replace(/\\\$/g, ' dollars ')
    .replace(/\$([^$]*)\$/g, (_, m: string) => ` ${mathWords(m)} `)
    .replace(/\*\*/g, '')
    .replace(/^- /gm, '')
    .replace(/₹\s?/g, ' rupees ')
    .replace(/×/g, ' times ')
    .replace(/÷/g, ' divided by ')
    .replace(/√/g, ' square root of ')
    .replace(/²/g, ' squared ')
    .replace(/³/g, ' cubed ')
    .replace(/≤/g, ' is less than or equal to ')
    .replace(/≥/g, ' is greater than or equal to ')
    .replace(/≠/g, ' is not equal to ')
    .replace(/≈/g, ' is about ')
    .replace(/π/g, ' pi ')
    .replace(/°/g, ' degrees ')
    .replace(/%/g, ' percent ')
    .replace(/(^|[\s(=])[-−–](?=\s?\d)/g, '$1 minus ') // −3
    .replace(/(\d|\))\s*[-−–]\s*(?=[\d(a-z])/gi, '$1 minus ') // 7 − 3
    .replace(/[−–]/g, ' minus ')
    .replace(/\+/g, ' plus ')
    .replace(/=/g, ' equals ')
    .replace(/</g, ' is less than ')
    .replace(/>/g, ' is greater than ')
    .replace(/(\d)\s*\/\s*(\d)/g, '$1 over $2')
    .replace(/_{2,}|\.{3,}|…/g, ' blank ')
    .replace(/[|•·]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function speak(text: string, onEnd?: () => void, lang: SpeakLang = 'mr'): boolean {
  if (!canSpeak()) return false;
  const say = lang === 'en' ? speakableEn(text) : speakable(text);
  if (!say) return false;
  const synth = window.speechSynthesis;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(say);
  const v = pickVoice(lang);
  if (v) {
    u.voice = v;
    u.lang = v.lang;
  } else {
    u.lang = lang === 'mr' ? 'mr-IN' : lang === 'hi' ? 'hi-IN' : 'en-IN';
  }
  u.rate = lang === 'en' ? 0.95 : 0.85; // a little slower, for a learner
  if (onEnd) {
    u.onend = onEnd;
    u.onerror = onEnd;
  }
  synth.speak(u);
  return true;
}

export function stopSpeaking() {
  if (canSpeak()) window.speechSynthesis.cancel();
}

// voices load asynchronously in Chrome
if (canSpeak()) {
  window.speechSynthesis.onvoiceschanged = () => {
    delete cached.mr;
    delete cached.hi;
    delete cached.en;
  };
}
