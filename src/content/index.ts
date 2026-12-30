import type { Card, Generator, LessonBlock, Question, SubjectId, Topic, Unit, UnitContent } from '../types';
import { UNITS as MATHS_UNITS, BOOK_TITLE } from './maths8/book';
import { MR_UNITS, MR_BOOK_TITLE } from './marathi7/book';
import { SC_UNITS, SC_BOOK_TITLE } from './science8/book';
import * as sc4 from './science8/ch4';
import { generators as sc4gen } from './science8/ch4-engine';
import * as sc6 from './science8/ch6';
import { generators as sc6gen } from './science8/ch6-engine';
import { SS_UNITS, SS_BOOK_TITLE } from './social7/book';
import { HI_UNITS, HI_BOOK_TITLE } from './hindi7/book';
import * as hi5 from './hindi7/ch5';
import * as hi7 from './hindi7/ch7';
import { EN_UNITS, EN_BOOK_TITLE } from './english7/book';
import * as en4 from './english7/u4';
import * as en5 from './english7/u5';
import * as ss1 from './social7/ch1';
import * as ss2 from './social7/ch2';
import * as ss3 from './social7/ch3';
import * as ss6 from './social7/ch6';
import * as mr8 from './marathi7/lesson8';
import * as mr9 from './marathi7/lesson9';
import * as mr10 from './marathi7/lesson10';
import * as mrgr from './marathi7/grammar';
import * as u9 from './maths8/unit9';
import { generators as u9gen } from './maths8/unit9-gen';
import * as u10 from './maths8/unit10';
import * as p3 from './maths8/project3';
import * as u11 from './maths8/unit11';
import { generators as u11engine } from './maths8/unit11-engine';
import * as skills from './maths8/skills';
import { generators as u9engine } from './maths8/unit9-engine';
import { generators as u10engine } from './maths8/unit10-engine';
import { generators as easy910 } from './maths8/easy-9-10';
import { generators as p3engine } from './maths8/project3-engine';

// ---- To add a new unit: create maths8/unitN.ts (lessons, questions, generators, cards) and register it here. ----
const CONTENT: Record<string, UnitContent> = {
  'm8-u9': { lessons: u9.lessons, questions: u9.questions, generators: [...u9gen, ...u9engine, ...easy910.filter((g) => g.topicId.startsWith('m8-u9-'))], cards: u9.cards },
  'm8-u10': { lessons: u10.lessons, questions: u10.questions, generators: [...u10.generators, ...u10engine, ...easy910.filter((g) => g.topicId.startsWith('m8-u10-'))], cards: u10.cards },
  'm8-u11': { lessons: u11.lessons, questions: u11.questions, generators: u11engine, cards: u11.cards },
  'm8-p3': { lessons: p3.lessons, questions: p3.questions, generators: p3engine, cards: p3.cards },
  skills: { lessons: skills.lessons, questions: skills.questions, generators: [], cards: skills.cards },
  // Marathi (Sulabhbharati 7)
  'mr7-l8': { lessons: mr8.lessons, questions: mr8.questions, generators: [], cards: mr8.cards },
  'mr7-l9': { lessons: mr9.lessons, questions: mr9.questions, generators: [], cards: mr9.cards },
  'mr7-l10': { lessons: mr10.lessons, questions: mr10.questions, generators: [], cards: mr10.cards },
  'mr7-gr': { lessons: mrgr.lessons, questions: mrgr.questions, generators: mrgr.generators, cards: mrgr.cards },
  // Science (Cambridge Lower Secondary Science 8)
  'sc8-c4': { lessons: sc4.lessons, questions: sc4.questions, generators: sc4gen, cards: sc4.cards },
  'sc8-c6': { lessons: sc6.lessons, questions: sc6.questions, generators: sc6gen, cards: sc6.cards },
  // Social Science (NCERT Exploring Society, Grade 7 Part 2)
  'ss7-c1': { lessons: ss1.lessons, questions: ss1.questions, generators: ss1.generators, cards: ss1.cards },
  'ss7-c2': { lessons: ss2.lessons, questions: ss2.questions, generators: ss2.generators, cards: ss2.cards },
  'ss7-c3': { lessons: ss3.lessons, questions: ss3.questions, generators: ss3.generators, cards: ss3.cards },
  'ss7-c6': { lessons: ss6.lessons, questions: ss6.questions, generators: ss6.generators, cards: ss6.cards },
  // Hindi (NCERT Malhar, Class 7)
  'hi7-c5': { lessons: hi5.lessons, questions: hi5.questions, generators: hi5.generators, cards: hi5.cards },
  'hi7-c7': { lessons: hi7.lessons, questions: hi7.questions, generators: hi7.generators, cards: hi7.cards },
  // English (Communicate with Cambridge, Course Book 7)
  'en7-u4': { lessons: en4.lessons, questions: en4.questions, generators: en4.generators, cards: en4.cards },
  'en7-u5': { lessons: en5.lessons, questions: en5.questions, generators: en5.generators, cards: en5.cards },
};

export const UNITS: Unit[] = [...MATHS_UNITS, ...MR_UNITS, ...SC_UNITS, ...SS_UNITS, ...EN_UNITS, ...HI_UNITS];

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
  { id: 'marathi', name: 'Marathi', available: true, path: '/marathi', book: MR_BOOK_TITLE, color: '#db2777' },
  { id: 'science', name: 'Science', available: true, path: '/science', book: SC_BOOK_TITLE, color: '#059669' },
  { id: 'ss', name: 'Social Science', available: true, path: '/ss', book: SS_BOOK_TITLE, color: '#d97706' },
  { id: 'english', name: 'English', available: true, path: '/english', book: EN_BOOK_TITLE, color: '#0284c7' },
  { id: 'hindi', name: 'Hindi', available: true, path: '/hindi', book: HI_BOOK_TITLE, color: '#dc2626' },
];

export { BOOK_TITLE, MR_BOOK_TITLE, SC_BOOK_TITLE, SS_BOOK_TITLE, HI_BOOK_TITLE, EN_BOOK_TITLE };

export const unitsOf = (subject: SubjectId) => UNITS.filter((u) => u.subject === subject);
export const subjectOf = (u: Unit) => SUBJECTS.find((s) => s.id === u.subject)!;

const topicIndex = new Map<string, { unit: Unit; topic: Topic }>();
for (const unit of UNITS) for (const topic of unit.topics) topicIndex.set(topic.id, { unit, topic });

export const getUnit = (id: string) => UNITS.find((u) => u.id === id);
export const getTopic = (id: string) => topicIndex.get(id);

export const unitLabel = (u: Unit) =>
  u.subject === 'marathi' || u.subject === 'hindi'
    ? u.kind === 'grammar' ? 'व्याकरण' : `पाठ ${u.number}`
    : u.kind === 'chapter' ? `Chapter ${u.number}`
    : u.kind === 'unit' ? `Unit ${u.number}` : u.kind === 'project' ? `Project ${u.number}` : 'Skills';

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
