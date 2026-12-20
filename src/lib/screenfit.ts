// Screen size control for phones and tablets: shrinks (or restores) the whole app when the device shows it zoomed in.
// It works through the viewport meta tag, so the layout really gets more room (the side menu comes back on a tablet).
// Kept out of the main saved state on purpose: it belongs to this device and must not travel in a backup.
// index.html applies the saved value before the first paint — keep the key and the rule there in step with this file.
const KEY = 'abhyas:screen';
const HIDE_KEY = 'abhyas:screen-tip-hidden';
export const SCREEN_SIZES = [100, 80, 65, 50, 40, 33] as const;

export function screenSize(): number {
  const v = Number(localStorage.getItem(KEY));
  return (SCREEN_SIZES as readonly number[]).includes(v) ? v : 100;
}

export function setScreenSize(v: number) {
  if (v === 100) localStorage.removeItem(KEY);
  else localStorage.setItem(KEY, String(v));
  location.reload(); // browsers only apply a new starting scale reliably when the page loads
}

/** The next smaller size, or null when already at the smallest. */
export const smallerSize = (v: number): number | null => SCREEN_SIZES.find((x) => x < v) ?? null;

/** Laptops ignore the viewport tag (Ctrl + minus works there), so the control is for touch screens only. */
export const canResizeScreen = () => window.matchMedia('(pointer: coarse)').matches;

/** A sideways screen with very little height: either a small phone or a tablet that is zoomed in. */
export const looksZoomedIn = () => canResizeScreen() && window.innerWidth > window.innerHeight && window.innerHeight < 420;

export const tipHidden = () => localStorage.getItem(HIDE_KEY) === '1';
export const hideTip = () => localStorage.setItem(HIDE_KEY, '1');

/** Numbers that show why the app looks too big on a device. */
export const screenInfo = () =>
  `${window.innerWidth}×${window.innerHeight} · screen ${window.screen.width}×${window.screen.height} · window ${window.outerWidth}×${window.outerHeight} · ratio ${Math.round(window.devicePixelRatio * 100) / 100} · zoom ${Math.round((window.visualViewport?.scale ?? 1) * 100) / 100} · size ${screenSize()}%`;
