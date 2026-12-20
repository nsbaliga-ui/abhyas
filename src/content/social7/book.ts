import type { Topic, Unit } from '../../types';

// Exploring Society: India and Beyond, Grade 7 Part 2 (NCERT).
// Only the chapters she is studying now are listed; add more here as she reaches them.
export const SS_BOOK_TITLE = 'Exploring Society: India and Beyond — Grade 7, Part 2 (NCERT)';

const chapter = (number: number, title: string, strand: string, topics: string[]): Unit => ({
  id: `ss7-c${number}`,
  subject: 'ss',
  kind: 'chapter',
  number,
  title,
  strand,
  pages: '',
  topics: topics.map((t, i): Topic => ({ id: `ss7-c${number}-${i + 1}`, code: `${number}.${i + 1}`, title: t })),
});

export const SS_UNITS: Unit[] = [
  chapter(1, 'The Story of Indian Farming', 'Geography', [
    'Farming in India, then and now',
    'Climate, monsoons and crop seasons',
    'Soils of India',
    'Water and seeds',
    'Old and new ways of farming',
  ]),
  chapter(2, 'India and Her Neighbours', 'Geography', [
    'What is a neighbour?',
    'China, Pakistan and Bangladesh',
    'Nepal, Bhutan, Myanmar and Afghanistan',
    'Sri Lanka and the Maldives',
    'Thailand, Malaysia, Singapore, Indonesia, Iran and Oman',
  ]),
  chapter(3, 'Empires and Kingdoms: 6th to 10th Centuries', 'History', [
    'Harsha and Xuanzang',
    'The struggle for Kannauj',
    'The Deccan and the south',
    'Life in those times',
    'Foreign invasions: the Hunas and the Arabs',
  ]),
  chapter(6, 'The State, the Government, and You', 'Civics', [
    'State and government',
    'Democracy, republic and protecting rights',
    'Legislature, executive and judiciary',
    'You and the government',
    'Three levels of government',
  ]),
];
