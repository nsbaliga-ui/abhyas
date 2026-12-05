import { useSyncExternalStore } from 'react';
import type { Level, Question } from '../types';
import { DEFAULT_MODEL } from './gemini';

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
}

export interface Settings {
  theme: 'light' | 'dark' | 'system';
  sound: boolean;
  animations: boolean;
  breakMinutes: number; // 0 = off
  textSize: 'normal' | 'large';
  sessionLength: number; // questions per practice session
  geminiKey: string; // parent's free Gemini key; kept on this device only
  geminiModel: string;
}

export type Mode = 'practice' | 'mistakes' | 'test';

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
}

const KEY = 'abhyas:v1';
const MAX_ATTEMPTS = 4000;

export const defaultState = (): AppState => ({
  version: 1,
  settings: { theme: 'light', sound: true, animations: true, breakMinutes: 0, textSize: 'normal', sessionLength: 10, geminiKey: '', geminiModel: DEFAULT_MODEL },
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
});

function migrate(raw: any): AppState {
  const base = defaultState();
  if (!raw || typeof raw !== 'object') return base;
  return { ...base, ...raw, settings: { ...base.settings, ...(raw.settings ?? {}) } };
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
      if (p.firstTry) {
        existing.rightInRow++;
        existing.lastAt = Date.now();
        if (existing.rightInRow >= 2) {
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
  // the Gemini key stays on this device: it is not put into backup files
  const safe = { ...state, settings: { ...state.settings, geminiKey: '' } };
  return JSON.stringify({ app: 'abhyas', exportedAt: new Date().toISOString(), state: safe }, null, 1);
}

export function importBackup(text: string): boolean {
  try {
    const data = JSON.parse(text);
    if (data?.app !== 'abhyas' || !data.state) return false;
    const keep = { geminiKey: state.settings.geminiKey, geminiModel: state.settings.geminiModel };
    replaceState({ ...data.state, settings: { ...(data.state.settings ?? {}), ...keep } });
    return true;
  } catch {
    return false;
  }
}
