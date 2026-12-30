import type { Topic, Unit } from '../../types';

// Communicate with Cambridge (revised edition), Course Book 7 — Cambridge University Press India.
// Only the units in her syllabus are listed (Unit 6 and the newspaper report are not in it); add more here as she reaches them.
export const EN_BOOK_TITLE = 'Communicate with Cambridge — Course Book 7';

const unit = (number: number, title: string, pages: string, topics: string[]): Unit => ({
  id: `en7-u${number}`,
  subject: 'english',
  kind: 'unit',
  number,
  title,
  strand: '',
  pages,
  topics: topics.map((t, i): Topic => ({ id: `en7-u${number}-${i + 1}`, code: `${number}.${i + 1}`, title: t })),
});

export const EN_UNITS: Unit[] = [
  unit(4, 'The Sporting Spirit', '82–100', [
    'A Goal Not Scored (story)',
    'Phrases',
    'Clauses',
    'Sports words',
    'The Amazing Story of Kipchoge Keino',
    'Conditional clauses (if, unless)',
    'Confusing words',
    'Nine Gold Medals (poem)',
    'Speaking: sympathy and sounds',
    'Writing: a formal letter',
  ]),
  unit(5, 'Nurture Nature', '101–122', [
    'Fire in the Forest (story)',
    'Active and passive voice',
    'Expressions with "life" and word families',
    'The World in a Wall (story)',
    'Connectors',
    'Homophones, homonyms, homographs',
    'Quotation marks',
    'My Brother Bert (poem)',
    'Speaking: encouraging others and debate',
    'Writing: an article',
  ]),
];
