/**
 * A picture of what is on the screen right now, to attach to a problem report.
 * Kept small (about 900 px wide, JPEG) so it can be sent over a slow connection.
 */

const KEY = 'abhyas:pending-shot';

/** Takes the picture. The 📷 button itself is left out of it. */
export async function captureScreen(): Promise<string> {
  const { toCanvas } = await import('html-to-image');
  const w = window.innerWidth;
  const h = window.innerHeight;
  const scale = Math.min(1, 900 / w);
  // "Screen size" above 100% zooms the whole page; the copy needs the same zoom
  const zoom = parseFloat(document.documentElement.style.zoom) || 1;
  const canvas = await toCanvas(document.body, {
    width: w,
    height: h,
    pixelRatio: scale,
    backgroundColor: getComputedStyle(document.documentElement).getPropertyValue('--bg').trim() || '#ffffff',
    // the visible part of the page, at the place she has scrolled to
    style: {
      transform: `translate(${-window.scrollX / zoom}px, ${-window.scrollY / zoom}px)`,
      transformOrigin: 'top left',
      ...(zoom !== 1 ? { zoom: String(zoom) } : {}),
    },
    // fixed bars do not move with the page in the picture, so they are left out
    filter: (node) => !(node instanceof HTMLElement && ['shotbtn', 'toast', 'bottomnav'].some((c) => node.classList.contains(c))),
  });
  return canvas.toDataURL('image/jpeg', 0.6);
}

/** The picture waiting to go with the next report (survives moving to the report page). */
export function setPendingShot(dataUrl: string | null) {
  try {
    if (dataUrl) sessionStorage.setItem(KEY, dataUrl);
    else sessionStorage.removeItem(KEY);
  } catch { /* too big or blocked: the report goes without a picture */ }
}

export function pendingShot(): string | null {
  try { return sessionStorage.getItem(KEY); } catch { return null; }
}
