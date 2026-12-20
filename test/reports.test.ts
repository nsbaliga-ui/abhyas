import { afterEach, describe, expect, it, vi } from 'vitest';
import { sendReports } from '../src/lib/reportSync';
import { getState, update } from '../src/lib/store';

const add = (id: string) => update((s) => { s.reports.push({ id, qid: 'q', topicId: 't', text: 'x', answer: '', reason: 'r', note: '', where: 'app', at: 1 }); });
const answer = (body: unknown) => vi.fn(async () => ({ json: async () => body }) as Response);
afterEach(() => { vi.unstubAllGlobals(); update((s) => { s.reports = []; }); });

describe('sending problem reports', () => {
  it('sends each report once and keeps it on the device', async () => {
    const f = answer({ ok: true }); vi.stubGlobal('fetch', f);
    add('1'); add('2');
    expect(await sendReports('https://x')).toBe(true);
    expect(await sendReports('https://x')).toBe(true);
    expect(f).toHaveBeenCalledTimes(1);
    expect(getState().reports.map((r) => !!r.sent)).toEqual([true, true]);
  });
  it('keeps reports waiting when offline or refused, then sends them', async () => {
    add('1');
    vi.stubGlobal('fetch', vi.fn(async () => { throw new TypeError('offline'); }));
    expect(await sendReports('https://x')).toBe(false);
    vi.stubGlobal('fetch', answer({ ok: false }));
    expect(await sendReports('https://x')).toBe(false);
    expect(getState().reports[0].sent).toBeUndefined();
    vi.stubGlobal('fetch', answer({ ok: true }));
    expect(await sendReports('https://x')).toBe(true);
  });
  it('sends nothing without an address', async () => {
    const f = answer({ ok: true }); vi.stubGlobal('fetch', f);
    add('1');
    expect(await sendReports('')).toBe(false);
    expect(f).not.toHaveBeenCalled();
  });
});
