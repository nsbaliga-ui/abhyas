export type Level = 1 | 2 | 3;

/** How a typed answer is checked */
export type AnswerSpec =
  | { kind: 'number'; value: number; tolerance?: number }
  | { kind: 'numbers'; values: number[] } // an ordered list, e.g. "5, 8, 11, 14"
  | { kind: 'expr'; value: string; variable: string } // e.g. "3n + 2" — checked by value, so "2 + 3n" also counts
  | { kind: 'text'; accept: string[] };

interface QBase {
  id: string;
  topicId: string;
  level: Level;
  /** Rich text: **bold**, $maths$, "- " bullet lines */
  prompt: string;
  hints: string[];
  solution: string[];
  /** Optional SVG markup drawn above the question */
  figure?: string;
  source?: 'bank' | 'gen' | 'custom';
}

export interface MCQ extends QBase {
  type: 'mcq';
  options: string[];
  answer: number;
  /** Keep the options in the written order (e.g. "First / Second / Same") */
  fixedOrder?: boolean;
}
export interface TFQ extends QBase {
  type: 'tf';
  answer: boolean;
}
export type ARChoice = 'A' | 'B' | 'C' | 'D';
export interface ARQ extends QBase {
  type: 'ar';
  assertion: string;
  reason: string;
  answer: ARChoice;
}
export interface InputQ extends QBase {
  type: 'input';
  answer: AnswerSpec;
  prefix?: string;
  suffix?: string;
}
export type Question = MCQ | TFQ | ARQ | InputQ;

export type Response = number | boolean | string | null;

export type DistOmit<T, K extends keyof any> = T extends unknown ? Omit<T, K> : never;
export type QuestionDraft = DistOmit<Question, 'id' | 'topicId' | 'level' | 'source'>;

export interface Rng {
  next(): number;
  int(min: number, max: number): number;
  pick<T>(arr: readonly T[]): T;
  shuffle<T>(arr: readonly T[]): T[];
  seed: number;
}

export interface Generator {
  id: string;
  topicId: string;
  level: Level;
  make(r: Rng): QuestionDraft;
}

export type LessonBlock =
  | { type: 'text'; text: string }
  | { type: 'example'; title: string; problem: string; steps: string[] }
  | { type: 'tip'; text: string }
  | { type: 'mistake'; text: string }
  | { type: 'figure'; svg: string; caption?: string }
  | { type: 'tiler' };

export interface Card {
  front: string;
  back: string;
}

export interface Topic {
  id: string;
  code: string;
  title: string;
}

export interface Unit {
  id: string;
  kind: 'unit' | 'project' | 'skills';
  number: number;
  title: string;
  strand: string;
  pages: string;
  topics: Topic[];
}

export interface UnitContent {
  lessons: Record<string, LessonBlock[]>;
  questions: Question[];
  generators: Generator[];
  cards: Card[];
}
