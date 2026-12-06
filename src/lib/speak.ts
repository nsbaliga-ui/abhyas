/**
 * Read Marathi aloud with the device's own text-to-speech voice (works offline once the voice is installed).
 * Android: Google "Speech Services" → Marathi. If no Marathi voice exists, a Hindi voice is used (same script).
 */
let cached: SpeechSynthesisVoice | null | undefined;

function pickVoice(): SpeechSynthesisVoice | null {
  if (cached !== undefined && cached !== null) return cached;
  const voices = window.speechSynthesis?.getVoices() ?? [];
  const by = (re: RegExp) => voices.find((v) => re.test(v.lang.replace('_', '-')));
  cached = by(/^mr(-|$)/i) ?? by(/^hi(-|$)/i) ?? null;
  return cached;
}

export function canSpeak() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function hasMarathiVoice(): 'mr' | 'hi' | null {
  const v = pickVoice();
  if (!v) return null;
  return /^mr/i.test(v.lang) ? 'mr' : 'hi';
}

/** Strip our formatting and English helper text so only the Marathi is read. */
export function speakable(text: string): string {
  return text
    .replace(/\$[^$]*\$/g, ' ')
    .replace(/\*\*/g, '')
    .replace(/\([^()]*[A-Za-z][^()]*\)/g, ' ') // English hints in brackets
    .replace(/[A-Za-z]+/g, ' ')
    .replace(/[_…·•|]/g, ' ')
    .replace(/-{2,}|\.{3,}/g, ' … ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function speak(text: string, onEnd?: () => void): boolean {
  if (!canSpeak()) return false;
  const say = speakable(text);
  if (!say) return false;
  const synth = window.speechSynthesis;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(say);
  const v = pickVoice();
  if (v) {
    u.voice = v;
    u.lang = v.lang;
  } else {
    u.lang = 'mr-IN';
  }
  u.rate = 0.85; // a little slower, for a learner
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
    cached = undefined;
    pickVoice();
  };
}
