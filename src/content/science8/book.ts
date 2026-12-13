import type { Unit } from '../../types';

// Cambridge Lower Secondary Science, Learner's Book 8 (Cambridge University Press, 2nd edition).
// Only the chapters she is studying now are listed; add more here as she reaches them.
export const SC_BOOK_TITLE = "Cambridge Lower Secondary Science — Learner's Book 8";

export const SC_UNITS: Unit[] = [
  {
    id: 'sc8-c4',
    subject: 'science',
    kind: 'chapter',
    number: 4,
    title: 'Ecosystems',
    strand: 'Biology',
    pages: '',
    topics: [
      { id: 'sc8-c4-1', code: '4.1', title: 'The Sonoran Desert' },
      { id: 'sc8-c4-2', code: '4.2', title: 'Different ecosystems' },
      { id: 'sc8-c4-3', code: '4.3', title: 'Intruders in an ecosystem' },
      { id: 'sc8-c4-4', code: '4.4', title: 'Bioaccumulation' },
    ],
  },
  {
    id: 'sc8-c6',
    subject: 'science',
    kind: 'chapter',
    number: 6,
    title: 'Light',
    strand: 'Physics · Earth and space',
    pages: '',
    topics: [
      { id: 'sc8-c6-1', code: '6.1', title: 'Reflection' },
      { id: 'sc8-c6-2', code: '6.2', title: 'Refraction' },
      { id: 'sc8-c6-3', code: '6.3', title: 'Making rainbows' },
      { id: 'sc8-c6-4', code: '6.4', title: 'Colours of light' },
      { id: 'sc8-c6-5', code: '6.5', title: 'Galaxies' },
      { id: 'sc8-c6-6', code: '6.6', title: 'Rocks in space' },
    ],
  },
];
