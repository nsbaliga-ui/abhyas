import { Camera } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { captureScreen, setPendingShot } from '../lib/screenshot';
import { useToast } from './ui';

/** 📷 at the top right: takes a picture of the screen and opens "Report a problem" with it attached. */
export function ScreenshotButton() {
  const nav = useNavigate();
  const toast = useToast();
  const [busy, setBusy] = useState(false);
  const take = async () => {
    if (busy) return;
    setBusy(true);
    try {
      setPendingShot(await captureScreen());
      nav('/report');
      toast('Screenshot taken! Now say what is wrong.');
    } catch {
      toast('Could not take the screenshot. You can still report the problem.');
      nav('/report');
    } finally {
      setBusy(false);
    }
  };
  return (
    <button type="button" className="shotbtn" onClick={take} disabled={busy} aria-label="Take a screenshot and report a problem" title="Screenshot → report a problem">
      <Camera size={20} />
    </button>
  );
}
