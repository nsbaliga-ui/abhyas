import type { Generator, Level, Question } from '../types';
import { ALL_BANK, bankFor, generatorsFor, isARGenerator } from '../content';
import type { AppState } from './store';
import { makeRng } from './rng';

export interface Scope {
  topicIds: string[];
  onlyAR?: boolean;
}

export function fromGenerator(g: Generator, seed = Math.floor(Math.random() * 2 ** 31)): Question {
  const d = g.make(makeRng(seed));
  return { ...d, id: `gen:${g.id}:${seed}`, topicId: g.topicId, level: g.level, source: 'gen' } as Question;
}

const levelDistance = (a: Level, b: Level) => Math.abs(a - b);

function poolFor(topicId: string, s: AppState, onlyAR: boolean) {
  let bank = bankFor(topicId, s.customQuestions);
  let gens = generatorsFor(topicId);
  if (onlyAR) {
    bank = bank.filter((q) => q.type === 'ar');
    gens = gens.filter(isARGenerator);
  }
  return { bank, gens };
}

/** Weight weaker / less-practised topics more when mixing several topics. */
function topicWeight(topicId: string, s: AppState) {
  const st = s.topicStats[topicId];
  if (!st || st.attempts < 3) return 3;
  const acc = st.firstTry / st.attempts;
  return 1 + 3 * (1 - acc);
}

/**
 * Choose the next practice question.
 * - Picks a topic (weaker topics more often)
 * - Aims at the topic's current level (adaptive)
 * - Prefers bank questions she has not seen, mixes in freshly generated ones
 */
export function nextQuestion(scope: Scope, s: AppState, seenThisSession: Set<string>): Question | null {
  const rng = makeRng();
  const candidates = scope.topicIds.filter((t) => {
    const p = poolFor(t, s, !!scope.onlyAR);
    return p.bank.length + p.gens.length > 0;
  });
  if (candidates.length === 0) return null;

  const weights = candidates.map((t) => topicWeight(t, s));
  let pickW = rng.next() * weights.reduce((a, b) => a + b, 0);
  let topicId = candidates[0];
  for (let i = 0; i < candidates.length; i++) {
    pickW -= weights[i];
    if (pickW <= 0) {
      topicId = candidates[i];
      break;
    }
  }

  const level: Level = scope.onlyAR ? (rng.pick([1, 2, 3]) as Level) : s.topicStats[topicId]?.level ?? 1;
  const { bank, gens } = poolFor(topicId, s, !!scope.onlyAR);
  const everSeen = new Set(s.attempts.filter((a) => a.topicId === topicId).map((a) => a.qid));

  const fresh = bank.filter((q) => !seenThisSession.has(q.id));
  const unseen = fresh.filter((q) => !everSeen.has(q.id));
  const byLevel = (qs: Question[]) => {
    if (qs.length === 0) return [];
    const best = Math.min(...qs.map((q) => levelDistance(q.level, level)));
    return qs.filter((q) => levelDistance(q.level, level) === best);
  };
  // avoid the question types used in the last few questions, so practice feels varied
  const recent = new Set([...seenThisSession].filter((id) => id.startsWith('gen:')).slice(-5).map((id) => id.split(':')[1]));
  const freshGens = gens.filter((g) => !recent.has(g.id));
  const gensPool = freshGens.length ? freshGens : gens;
  const gensAtLevel = gensPool.length ? (() => {
    const best = Math.min(...gensPool.map((g) => levelDistance(g.level, level)));
    // also allow one level either side, so she sees a wider mix of question types
    return gensPool.filter((g) => levelDistance(g.level, level) <= Math.max(best, 1) && (levelDistance(g.level, level) === best || rng.next() < 0.35));
  })() : [];

  // unseen bank questions first (60% of the time if generators exist), else generated, else any fresh bank question
  const unseenAtLevel = byLevel(unseen);
  if (unseenAtLevel.length && (gensAtLevel.length === 0 || rng.next() < 0.4)) return rng.pick(unseenAtLevel);
  if (gensAtLevel.length) return fromGenerator(rng.pick(gensAtLevel));
  const freshAtLevel = byLevel(fresh);
  if (freshAtLevel.length) return rng.pick(freshAtLevel);
  if (bank.length) return rng.pick(bank); // everything seen this session — repeat
  return null;
}

/** Build a mock test: spread over topics, easy → hard, A&R questions at the end. */
export function buildTest(topicIds: string[], count: number, includeAR: boolean, s: AppState): Question[] {
  const rng = makeRng();
  const used = new Set<string>();
  const out: Question[] = [];
  const order = rng.shuffle(topicIds);
  const arTarget = includeAR ? Math.max(1, Math.round(count * 0.2)) : 0;
  const normal = count - arTarget;

  const pickFor = (topicId: string, level: Level, ar: boolean): Question | null => {
    const bank = bankFor(topicId, s.customQuestions).filter((q) => !used.has(q.id) && q.type !== 'write' && (q.type === 'ar') === ar);
    const gens = generatorsFor(topicId).filter((g) => isARGenerator(g) === ar);
    for (const tol of [0, 1, 2]) {
      const b = bank.filter((q) => Math.abs(q.level - level) <= tol);
      const g = gens.filter((x) => Math.abs(x.level - level) <= tol);
      if (b.length && (g.length === 0 || rng.next() < 0.5)) return rng.pick(b);
      if (g.length) return fromGenerator(rng.pick(g));
    }
    return null;
  };

  for (let i = 0; i < count; i++) {
    const ar = i >= normal;
    const level: Level = ar ? (rng.pick([1, 2, 3]) as Level) : i < normal * 0.3 ? 1 : i < normal * 0.7 ? 2 : 3;
    let q: Question | null = null;
    for (let k = 0; k < order.length && !q; k++) q = pickFor(order[(i + k) % order.length], level, ar);
    if (!q && ar) for (let k = 0; k < order.length && !q; k++) q = pickFor(order[(i + k) % order.length], level, false);
    if (q) {
      used.add(q.id);
      out.push(q);
    }
  }
  return out;
}

/** Every topic that has an A&R question somewhere. */
export function arTopicIds(custom: Question[]): string[] {
  const set = new Set<string>();
  for (const q of [...ALL_BANK, ...custom]) if (q.type === 'ar') set.add(q.topicId);
  return [...set];
}
