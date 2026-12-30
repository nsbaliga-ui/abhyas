import { getState, update, type Report } from './store';

/**
 * Where problem reports are sent: a Google Apps Script on the parent's own private sheet.
 * This address can only ADD reports. Reading them needs a key that is never in this repo.
 * Empty = reports stay on the device.
 */
export const REPORT_URL = 'https://script.google.com/macros/s/AKfycbwVhFozayd_yCtA0hJI5loNy7wcqVj1mIzc9AM1gwqJrk1M07Okn3vq7MwUi5WEVEI/exec';

const live = () => typeof location !== 'undefined' && location.hostname === 'nsbaliga-ui.github.io';
export const sendsReports = () => !!REPORT_URL && live();

let busy = false;

/** Send reports that have not been sent yet. They stay on the device too, and unsent ones are tried again later. */
export async function sendReports(url = sendsReports() ? REPORT_URL : ''): Promise<boolean> {
  // pictures are big: send at most 3 reports with one per trip
  const unsent = getState().reports.filter((r) => !r.sent);
  const withShot = unsent.filter((r) => r.shot).slice(0, 3);
  const waiting = [...withShot, ...unsent.filter((r) => !r.shot)].slice(0, 20);
  if (!waiting.length) return true;
  if (!url || busy) return false;
  busy = true;
  try {
    const reports = waiting.map(({ sent: _s, ...r }: Report) => r);
    // plain text body: the browser then needs no extra permission check, which Apps Script cannot answer
    const res = await fetch(url, { method: 'POST', body: JSON.stringify({ reports }) });
    const out = await res.json();
    if (!out?.ok) return false;
    const ids = new Set(waiting.map((r) => r.id));
    update((s) => {
      for (const r of s.reports) if (ids.has(r.id)) {
        r.sent = Date.now();
        if (r.shot) r.shot = 'sent'; // the picture is in the parent's Drive now; free the space here
      }
    });
  } catch {
    return false; // no internet: try again later
  } finally {
    busy = false;
  }
  return sendReports(url); // any more that were added meanwhile
}

/** Try at start-up, when the internet comes back, and when she returns to the app. */
export function startReportSync() {
  if (!sendsReports()) return;
  const go = () => void sendReports();
  go();
  window.addEventListener('online', go);
  document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' && go());
}
