import type { Unit } from '../../types';

// Contents of Cambridge Lower Secondary Mathematics Learner's Book 8 (from the contents page).
// Unit 1 and 2 sub-titles and the Project 1 name were partly hidden in the photo — check them against the book.
const t = (unit: string, list: [string, string][]) => list.map(([code, title]) => ({ id: `${unit}-${code.split('.')[1]}`, code, title }));

export const BOOK_ID = 'maths8';
export const BOOK_TITLE = "Cambridge Lower Secondary Mathematics — Learner's Book 8";

export const UNITS: Unit[] = [
  { id: 'm8-u1', subject: 'maths', kind: 'unit', number: 1, title: 'Integers', strand: 'Number', pages: '9–28', topics: t('m8-u1', [['1.1', 'Factors, multiples and primes'], ['1.2', 'Multiplying and dividing integers'], ['1.3', 'Square roots and cube roots'], ['1.4', 'Indices']]) },
  { id: 'm8-u2', subject: 'maths', kind: 'unit', number: 2, title: 'Expressions, formulae and equations', strand: 'Algebra', pages: '29–64', topics: t('m8-u2', [['2.1', 'Constructing expressions'], ['2.2', 'Using expressions and formulae'], ['2.3', 'Expanding brackets'], ['2.4', 'Factorising'], ['2.5', 'Constructing and solving equations'], ['2.6', 'Inequalities']]) },
  { id: 'm8-p1', subject: 'maths', kind: 'project', number: 1, title: 'Algebra project', strand: 'Project', pages: '65', topics: [{ id: 'm8-p1', code: 'P1', title: 'Project 1' }] },
  { id: 'm8-u3', subject: 'maths', kind: 'unit', number: 3, title: 'Place value and rounding', strand: 'Number', pages: '66–79', topics: t('m8-u3', [['3.1', 'Multiplying and dividing by 0.1 and 0.01'], ['3.2', 'Rounding']]) },
  { id: 'm8-u4', subject: 'maths', kind: 'unit', number: 4, title: 'Decimals', strand: 'Number', pages: '80–103', topics: t('m8-u4', [['4.1', 'Ordering decimals'], ['4.2', 'Multiplying decimals'], ['4.3', 'Dividing by decimals'], ['4.4', 'Making decimal calculations easier']]) },
  { id: 'm8-p2', subject: 'maths', kind: 'project', number: 2, title: 'Diamond decimals', strand: 'Project', pages: '104', topics: [{ id: 'm8-p2', code: 'P2', title: 'Diamond decimals' }] },
  { id: 'm8-u5', subject: 'maths', kind: 'unit', number: 5, title: 'Angles and constructions', strand: 'Geometry and measure', pages: '105–125', topics: t('m8-u5', [['5.1', 'Parallel lines'], ['5.2', 'The exterior angle of a triangle'], ['5.3', 'Constructions']]) },
  { id: 'm8-u6', subject: 'maths', kind: 'unit', number: 6, title: 'Collecting data', strand: 'Statistics', pages: '126–136', topics: t('m8-u6', [['6.1', 'Data collection'], ['6.2', 'Sampling']]) },
  { id: 'm8-u7', subject: 'maths', kind: 'unit', number: 7, title: 'Fractions', strand: 'Number', pages: '137–170', topics: t('m8-u7', [['7.1', 'Fractions and recurring decimals'], ['7.2', 'Ordering fractions'], ['7.3', 'Subtracting mixed numbers'], ['7.4', 'Multiplying an integer by a mixed number'], ['7.5', 'Dividing an integer by a fraction'], ['7.6', 'Making fraction calculations easier']]) },
  { id: 'm8-u8', subject: 'maths', kind: 'unit', number: 8, title: 'Shapes and symmetry', strand: 'Geometry and measure', pages: '171–196', topics: t('m8-u8', [['8.1', 'Quadrilaterals and polygons'], ['8.2', 'The circumference of a circle'], ['8.3', '3D shapes']]) },
  { id: 'm8-p3', subject: 'maths', kind: 'project', number: 3, title: 'Quadrilateral tiling', strand: 'Project', pages: '197', topics: [{ id: 'm8-p3', code: 'P3', title: 'Quadrilateral tiling' }] },
  { id: 'm8-u9', subject: 'maths', kind: 'unit', number: 9, title: 'Sequences and functions', strand: 'Algebra', pages: '198–223', topics: t('m8-u9', [['9.1', 'Generating sequences'], ['9.2', 'Finding rules for sequences'], ['9.3', 'Using the nth term'], ['9.4', 'Representing simple functions']]) },
  { id: 'm8-u10', subject: 'maths', kind: 'unit', number: 10, title: 'Percentages', strand: 'Number', pages: '224–234', topics: t('m8-u10', [['10.1', 'Percentage increases and decreases'], ['10.2', 'Using a multiplier']]) },
  { id: 'm8-u11', subject: 'maths', kind: 'unit', number: 11, title: 'Graphs', strand: 'Algebra', pages: '235–255', topics: t('m8-u11', [['11.1', 'Functions'], ['11.2', 'Plotting graphs'], ['11.3', 'Gradient and intercept'], ['11.4', 'Interpreting graphs']]) },
  { id: 'm8-p4', subject: 'maths', kind: 'project', number: 4, title: 'Straight line mix-up', strand: 'Project', pages: '256', topics: [{ id: 'm8-p4', code: 'P4', title: 'Straight line mix-up' }] },
  { id: 'm8-u12', subject: 'maths', kind: 'unit', number: 12, title: 'Ratio and proportion', strand: 'Number', pages: '257–274', topics: t('m8-u12', [['12.1', 'Simplifying ratios'], ['12.2', 'Sharing in a ratio'], ['12.3', 'Ratio and direct proportion']]) },
  { id: 'm8-u13', subject: 'maths', kind: 'unit', number: 13, title: 'Probability', strand: 'Statistics and probability', pages: '275–288', topics: t('m8-u13', [['13.1', 'Calculating probabilities'], ['13.2', 'Experimental and theoretical probabilities']]) },
  { id: 'm8-p5', subject: 'maths', kind: 'project', number: 5, title: 'High fives', strand: 'Project', pages: '289', topics: [{ id: 'm8-p5', code: 'P5', title: 'High fives' }] },
  { id: 'm8-u14', subject: 'maths', kind: 'unit', number: 14, title: 'Position and transformation', strand: 'Geometry and measure', pages: '290–330', topics: t('m8-u14', [['14.1', 'Bearings'], ['14.2', 'The midpoint of a line segment'], ['14.3', 'Translating 2D shapes'], ['14.4', 'Reflecting shapes'], ['14.5', 'Rotating shapes'], ['14.6', 'Enlarging shapes']]) },
  { id: 'm8-u15', subject: 'maths', kind: 'unit', number: 15, title: 'Distance, area and volume', strand: 'Geometry and measure', pages: '331–351', topics: t('m8-u15', [['15.1', 'Converting between miles and kilometres'], ['15.2', 'The area of a parallelogram and a trapezium'], ['15.3', 'Calculating the volume of triangular prisms'], ['15.4', 'Calculating the surface area of triangular prisms and pyramids']]) },
  { id: 'm8-p6', subject: 'maths', kind: 'project', number: 6, title: 'Biggest cuboid', strand: 'Project', pages: '352', topics: [{ id: 'm8-p6', code: 'P6', title: 'Biggest cuboid' }] },
  { id: 'm8-u16', subject: 'maths', kind: 'unit', number: 16, title: 'Interpreting and discussing results', strand: 'Statistics and probability', pages: '353–387', topics: t('m8-u16', [['16.1', 'Interpreting and drawing frequency diagrams'], ['16.2', 'Time series graphs'], ['16.3', 'Stem-and-leaf diagrams'], ['16.4', 'Pie charts'], ['16.5', 'Representing data'], ['16.6', 'Using statistics']]) },
  { id: 'skills', subject: 'maths', kind: 'skills', number: 0, title: 'Exam skills', strand: 'Skills', pages: '', topics: [{ id: 'skills-ar', code: 'A&R', title: 'Assertion & Reasoning' }] },
];
