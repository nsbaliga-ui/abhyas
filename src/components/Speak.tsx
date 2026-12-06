import { Volume2, Square } from 'lucide-react';
import { useEffect, useState } from 'react';
import { canSpeak, speak, stopSpeaking } from '../lib/speak';
import { useToast } from './ui';

/** 🔊 button that reads Marathi text aloud. */
export function Speak({ text, label, small = true }: { text: string; label?: string; small?: boolean }) {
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
    const ok = speak(text, () => setOn(false));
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
