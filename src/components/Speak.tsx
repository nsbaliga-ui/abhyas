import { Volume2, Square } from 'lucide-react';
import { useEffect, useState } from 'react';
import { getTopic } from '../content';
import { canSpeak, speak, stopSpeaking, type SpeakLang } from '../lib/speak';
import { useToast } from './ui';

/** Which voice reads this topic aloud, or null where read-aloud is not offered. */
export function speakLangFor(topicId: string): SpeakLang | null {
  if (topicId.startsWith('mr')) return 'mr';
  if (topicId.startsWith('hi')) return 'hi';
  const subj = getTopic(topicId)?.unit.subject;
  return subj === 'maths' || subj === 'english' ? 'en' : null;
}

/** 🔊 button that reads text aloud. It only starts when tapped; tap again to stop. */
export function Speak({ text, label, small = true, lang = 'mr' }: { text: string; label?: string; small?: boolean; lang?: SpeakLang }) {
  const [on, setOn] = useState(false);
  const toast = useToast();
  useEffect(() => () => { if (on) stopSpeaking(); }, [on]);
  if (!canSpeak()) return null;
  const click = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (on) {
      stopSpeaking();
      setOn(false);
      return;
    }
    const ok = speak(text, () => setOn(false), lang);
    if (ok) setOn(true);
    else toast('Nothing to read here.');
  };
  return (
    <button type="button" className={`btn ghost ${small ? 'small' : ''} speak-btn`} onClick={click} aria-label={on ? 'Stop reading' : 'Read aloud'} title={on ? 'Stop' : 'Read aloud'}>
      {on ? <Square size={small ? 14 : 18} /> : <Volume2 size={small ? 16 : 20} />}
      {label && <span>{label}</span>}
    </button>
  );
}
