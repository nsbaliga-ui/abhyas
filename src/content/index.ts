import type { Card, Generator, LessonBlock, Question, Topic, Unit, UnitContent } from '../types';
import { UNITS, BOOK_TITLE } from './maths8/book';
import * as u9 from './maths8/unit9';
import { generators as u9gen } from './maths8/unit9-gen';
import * as u10 from './maths8/unit10';
import * as p3 from './maths8/project3';
import * as skills from './maths8/skills';
import { generators as u9engine } from './maths8/unit9-engine';
import { generators as u10engine } from './maths8/unit10-engine';
import { generators as p3engine } from './maths8/project3-engine';

// ---- To add a new unit: create maths8/unitN.ts (lessons, questions, generators, cards) and register it here. ----
const CONTENT: Record<string, UnitContent> = {
  'm8-u9': { lessons: u9.lessons, questions: u9.questions, generators: [...u9gen, ...u9engine], cards: u9.cards },
  'm8-u10': { lessons: u10.lessons, questions: u10.questions, generators: [...u10.generators, ...u10engine], cards: u10.cards },
  'm8-p3': { lessons: p3.lessons, questions: p3.questions, generators: p3engine, cards: p3.cards },
  skills: { lessons: skills.lessons, questions: skills.questions, generators: [], cards: skills.cards },
};

export interface Subject {
  id: string;
  name: string;
  available: boolean;
  path?: string;
  book?: string;
  color: string;
}

export const SUBJECTS: Subject[] = [
  { id: 'maths', name: 'Mathematics', available: true, path: '/maths', book: BOOK_TITLE, color: '#4f46e5' },
  { id: 'marathi', name: 'Marathi', available: false, color: '#db2777' },
  { id: 'science', name: 'Science', available: false, color: '#059669' },
  { id: 'ss', name: 'Social Science', available: false, color: '#d97706' },
  { id: 'english', name: 'English', available: false, color: '#0284c7' },
  { id: 'hindi', name: 'Hindi', available: false, color: '#dc2626' },
];

export { UNITS, BOOK_TITLE };

const topicIndex = new Map<string, { unit: Unit; topic: Topic }>();
for (const unit of UNITS) for (const topic of unit.topics) topicIndex.set(topic.id, { unit, topic });

export const getUnit = (id: string) => UNITS.find((u) => u.id === id);
export const getTopic = (id: string) => topicIndex.get(id);

export const unitLabel = (u: Unit) =>
  u.kind === 'unit' ? `Unit ${u.number}` : u.kind === 'project' ? `Project ${u.number}` : 'Skills';

export const lessonFor = (topicId: string): LessonBlock[] | undefined => {
  const t = getTopic(topicId);
  return t ? CONTENT[t.unit.id]?.lessons[topicId] : undefined;
};

export const cardsFor = (unitId: string): Card[] => CONTENT[unitId]?.cards ?? [];

export const ALL_BANK: Question[] = Object.values(CONTENT).flatMap((c) => c.questions);
export const ALL_GENERATORS: Generator[] = Object.values(CONTENT).flatMap((c) => c.generators);

const bankById = new Map(ALL_BANK.map((q) => [q.id, q]));
export const bankQuestion = (id: string) => bankById.get(id);

export function bankFor(topicId: string, custom: Question[]): Question[] {
  return [...ALL_BANK.filter((q) => q.topicId === topicId), ...custom.filter((q) => q.topicId === topicId)];
}

/** A&R recipes have ids ending in -ar, -ar2, … */
export const isARGenerator = (g: Generator) => /-ar\d*$/.test(g.id);

export const generatorsFor = (topicId: string) => ALL_GENERATORS.filter((g) => g.topicId === topicId);

export function topicHasPractice(topicId: string, custom: Question[]) {
  return bankFor(topicId, custom).length > 0 || generatorsFor(topicId).length > 0;
}

export function unitHasContent(unitId: string, custom: Question[] = []) {
  const u = getUnit(unitId);
  if (!u) return false;
  return !!CONTENT[unitId] || u.topics.some((t) => topicHasPractice(t.id, custom));
}
