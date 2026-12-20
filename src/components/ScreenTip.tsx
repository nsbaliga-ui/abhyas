import { useEffect, useState } from 'react';
import { hideTip, looksZoomedIn, screenSize, setScreenSize, smallerSize, tipHidden } from '../lib/screenfit';

/** Shown at the top when the app seems zoomed in, so it can be fixed with one tap. */
export function ScreenTip() {
  const [show, setShow] = useState(() => looksZoomedIn() && !tipHidden());
  useEffect(() => {
    const check = () => {
      // the on-screen keyboard also makes the window short — ignore that
      if (document.activeElement instanceof HTMLInputElement || document.activeElement instanceof HTMLTextAreaElement) return;
      setShow(looksZoomedIn() && !tipHidden());
    };
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);
  const next = smallerSize(screenSize());
  if (!show || next === null) return null;
  return (
    <div className="card" style={{ padding: 10, marginBottom: 12 }}>
      <div className="row" style={{ flexWrap: 'wrap' }}>
        <strong style={{ flex: 1 }}>Too big?</strong>
        <button className="btn primary small" onClick={() => setScreenSize(next)}>Make it smaller</button>
        <button className="btn small" onClick={() => { hideTip(); setShow(false); }}>It's fine</button>
      </div>
    </div>
  );
}
