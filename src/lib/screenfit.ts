// Screen size control for phones and tablets: shrinks (or restores) the whole app when the device shows it zoomed in.
// The script in index.html runs the app in a larger frame scaled down to fit, so the layout really gets more room
// (the side menu comes back on a tablet). The viewport tag is not used: some tablets ignore it.
// Kept out of the main saved state on purpose: it belongs to this device and must not travel in a backup.
// Keep the key here and in index.html in step.
const KEY = 'abhyas:screen';
const HIDE_KEY = 'abhyas:screen-tip-hidden';
export const SCREEN_SIZES = [175, 150, 125, 100, 80, 65, 50, 40, 33] as const;

export function screenSize(): number {
  const v = Number(localStorage.getItem(KEY));
  return (SCREEN_SIZES as readonly number[]).includes(v) ? v : 100;
}

export function setScreenSize(v: number) {
  if (v === 100) localStorage.removeItem(KEY);
  else localStorage.setItem(KEY, String(v));
  const outer = window.top ?? window;
  outer.history.replaceState(null, '', location.hash || '#/'); // stay on the same page
  outer.location.reload();
}

/** The next smaller size, or null when already at the smallest. */
export const smallerSize = (v: number): number | null => SCREEN_SIZES.find((x) => x < v) ?? null;

/** The page is shown much smaller than the device would normally show it (its own zoom is turned down). */
export const looksZoomedOut = () => canResizeScreen() && window.devicePixelRatio < 1.5 && window.innerWidth > 1600;

/** Laptops have Ctrl + minus, so the control is for touch screens only. */
export const canResizeScreen = () => window.matchMedia('(pointer: coarse)').matches;

/** A sideways screen with very little height: either a small phone or a tablet that is zoomed in. */
export const looksZoomedIn = () => canResizeScreen() && window.innerWidth > window.innerHeight && window.innerHeight < 420;

export const tipHidden = () => localStorage.getItem(HIDE_KEY) === '1';
export const hideTip = () => localStorage.setItem(HIDE_KEY, '1');

/** Numbers that show why the app looks too big on a device. */
export const screenInfo = () =>
  `${window.innerWidth}×${window.innerHeight} · page ${(window.top ?? window).innerWidth}×${(window.top ?? window).innerHeight} · screen ${window.screen.width}×${window.screen.height} · window ${window.outerWidth}×${window.outerHeight} · ratio ${Math.round(window.devicePixelRatio * 100) / 100} · zoom ${Math.round((window.visualViewport?.scale ?? 1) * 100) / 100} · size ${screenSize()}%`;
