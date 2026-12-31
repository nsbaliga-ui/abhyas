import { useSyncExternalStore } from 'react';
import type { Level, Question, SubjectId } from '../types';

export interface TopicStat {
  attempts: number;
  firstTry: number; // correct on the first try, without hints
  correct: number; // eventually correct (before seeing the solution)
  level: Level;
  streakRight: number;
  streakWrong: number;
  timeMs: number;
  lastAt: number;
}

export interface Attempt {
  t: number;
  qid: string;
  topicId: string;
  ok: boolean; // correct first try
  hints: number;
  ms: number;
  mode: Mode;
}

export interface MistakeEntry {
  qid: string;
  topicId: string;
  q: Question; // snapshot (needed for generated questions)
  addedAt: number;
  lastAt: number;
  rightInRow: number;
}

export interface TestRecord {
  at: number;
  title: string;
  score: number;
  total: number;
  ms: number;
  /** set when every question came from one subject */
  subject?: SubjectId;
}

export interface Settings {
  theme: 'light' | 'dark' | 'system';
  /** Classic, or Vision: warm frosted glass (like the billing app's Vision look) */
  look: 'classic' | 'vision';
  sound: boolean;
  animations: boolean;
  breakMinutes: number; // 0 = off
  textSize: 'normal' | 'large' | 'xl';
  sessionLength: number; // questions per practice session
  // birthday surprise — typed in by a parent, kept on this device only
  birthdayName: string;
  birthdayDate: string; // yyyy-mm-dd
  birthdayMessage: string;
  birthdayFrom: string;
}

export type Mode = 'practice' | 'mistakes' | 'test';

/** Something she thinks is wrong in a question or lesson — kept on this device for a parent to check. */
export interface Report {
  id: string;
  qid: string; // question id, or "lesson:<topicId>"
  topicId: string;
  text: string; // the question as plain text (so it still makes sense if the question changes)
  answer: string; // the answer the app gave
  reason: string;
  note: string;
  where: 'practice' | 'test' | 'lesson' | 'app' | 'question';
  /** For app problems: a snapshot of recent answers and counts, so the problem can be traced. */
  diag?: string;
  /** A screenshot (JPEG data URL) — removed from the device once it has been sent. */
  shot?: string;
  /** When it reached the parent's sheet (see reportSync.ts). */
  sent?: number;
  at: number;
}

export interface AppState {
  version: 1;
  settings: Settings;
  studyingNow: string[];
  topicStats: Record<string, TopicStat>;
  attempts: Attempt[];
  mistakes: Record<string, MistakeEntry>;
  mastered: number;
  customQuestions: Question[];
  tests: TestRecord[];
  drills: Record<string, { best: number; plays: number }>;
  daily: Record<string, number>; // yyyy-mm-dd → ms studied
  lessonsRead: Record<string, number>;
  lastPractice?: { path: string; title: string };
  birthdaySeen?: number; // year the birthday celebration was last shown automatically
  reports: Report[];
  /** The last finished practice session, as shown on the end screen. */
  lastSession?: { at: number; title: string; mode: Mode; total: number; firstTry: number; solved: number; addedOrKept: number; qids: string[] };
}

const KEY = 'abhyas:v1';
const MAX_ATTEMPTS = 4000;

export const defaultState = (): AppState => ({
  version: 1,
  settings: { theme: 'light', look: 'classic', sound: true, animations: true, breakMinutes: 0, textSize: 'normal', sessionLength: 10, birthdayName: '', birthdayDate: '', birthdayMessage: '', birthdayFrom: '' },
  studyingNow: ['m8-u9', 'm8-u10', 'm8-p3'],
  topicStats: {},
  attempts: [],
  mistakes: {},
  mastered: 0,
  customQuestions: [],
  tests: [],
  drills: {},
  daily: {},
  lessonsRead: {},
  reports: [],
});

function migrate(raw: any): AppState {
  const base = defaultState();
  if (!raw || typeof raw !== 'object') return base;
  const { geminiKey: _k, geminiModel: _m, ...settings } = raw.settings ?? {};
  const out: AppState = { ...base, ...raw, settings: { ...base.settings, ...settings } };
  // one right answer now clears a mistake: tidy up ones already answered right under the old "twice" rule
  for (const [id, e] of Object.entries(out.mistakes ?? {})) {
    if (e.rightInRow >= 1) {
      delete out.mistakes[id];
      out.mastered = (out.mastered ?? 0) + 1;
    }
  }
  return out;
}

function load(): AppState {
  try {
    const txt = localStorage.getItem(KEY);
    return txt ? migrate(JSON.parse(txt)) : defaultState();
  } catch {
    return defaultState();
  }
}

let state: AppState = typeof localStorage !== 'undefined' ? load() : defaultState();
const listeners = new Set<() => void>();

function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // storage full: drop the oldest half of the attempt log and try again
    state.attempts = state.attempts.slice(Math.floor(state.attempts.length / 2));
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* give up silently — the app still works for this session */
    }
  }
}

export function getState() {
  return state;
}

export function update(fn: (s: AppState) => void) {
  const draft = structuredClone(state);
  fn(draft);
  state = draft;
  save();
  listeners.forEach((l) => l());
}

export function replaceState(next: AppState) {
  state = migrate(next);
  save();
  listeners.forEach((l) => l());
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

export function useAppState(): AppState {
  return useSyncExternalStore(subscribe, getState);
}

export const today = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

export const emptyStat = (): TopicStat => ({
  attempts: 0, firstTry: 0, correct: 0, level: 1, streakRight: 0, streakWrong: 0, timeMs: 0, lastAt: 0,
});

/**
 * Record one finished question.
 * firstTry: right on the first go without hints. solved: got there before seeing the solution.
 */
export function recordAttempt(p: {
  q: Question;
  firstTry: boolean;
  solved: boolean;
  wrongOnce: boolean;
  hints: number;
  ms: number;
  mode: Mode;
}) {
  update((s) => {
    const ms = Math.min(p.ms, 5 * 60_000);
    const st = (s.topicStats[p.q.topicId] ??= emptyStat());
    st.attempts++;
    if (p.firstTry) st.firstTry++;
    if (p.solved) st.correct++;
    st.timeMs += ms;
    st.lastAt = Date.now();

    // adaptive difficulty: 3 clean answers in a row → harder; 2 misses in a row → easier
    if (p.mode !== 'mistakes') {
      if (p.firstTry) {
        st.streakRight++;
        st.streakWrong = 0;
        if (st.streakRight >= 3 && st.level < 3) {
          st.level = (st.level + 1) as Level;
          st.streakRight = 0;
        }
      } else if (p.wrongOnce || !p.solved) {
        st.streakWrong++;
        st.streakRight = 0;
        if (st.streakWrong >= 2 && st.level > 1) {
          st.level = (st.level - 1) as Level;
          st.streakWrong = 0;
        }
      } else {
        st.streakRight = 0; // solved with hints: stay on this level
      }
    }

    s.attempts.push({ t: Date.now(), qid: p.q.id, topicId: p.q.topicId, ok: p.firstTry, hints: p.hints, ms, mode: p.mode });
    if (s.attempts.length > MAX_ATTEMPTS) s.attempts.splice(0, s.attempts.length - MAX_ATTEMPTS);

    // mistake notebook
    const existing = s.mistakes[p.q.id];
    if (p.mode === 'mistakes' && existing) {
      // fixed = right on her first go (hints are fine); a wrong try first keeps it in the notebook
      if (p.solved && !p.wrongOnce) {
        existing.rightInRow++;
        existing.lastAt = Date.now();
        if (existing.rightInRow >= 1) {
          delete s.mistakes[p.q.id];
          s.mastered++;
        }
      } else {
        existing.rightInRow = 0;
        existing.lastAt = Date.now();
      }
    } else if (p.wrongOnce || !p.solved) {
      s.mistakes[p.q.id] = {
        qid: p.q.id,
        topicId: p.q.topicId,
        q: p.q,
        addedAt: existing?.addedAt ?? Date.now(),
        lastAt: Date.now(),
        rightInRow: 0,
      };
    }
  });
}

export function addStudyTime(ms: number) {
  update((s) => {
    const d = today();
    s.daily[d] = (s.daily[d] ?? 0) + ms;
  });
}

export function exportBackup(): string {
  return JSON.stringify({ app: 'abhyas', exportedAt: new Date().toISOString(), state }, null, 1);
}

export function importBackup(text: string): boolean {
  try {
    const data = JSON.parse(text);
    if (data?.app !== 'abhyas' || !data.state) return false;
    replaceState(data.state);
    return true;
  } catch {
    return false;
  }
}
