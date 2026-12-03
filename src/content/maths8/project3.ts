import type { Card, LessonBlock, Question } from '../../types';
import { ar, AR_HINTS, inTopic, mcq, num, tf } from '../helpers';

export const lessons: Record<string, LessonBlock[]> = {
  'm8-p3': [
    { type: 'text', text: 'A **tessellation** (or tiling) is a pattern of shapes that fit together with **no gaps** and **no overlaps**, like floor tiles.' },
    { type: 'text', text: '**Big idea:** EVERY quadrilateral can tessellate — even a really odd-looking one!\n- Take your quadrilateral and turn it 180° (half a turn) about the **midpoint of one of its sides**.\n- Keep doing this and the copies fill the whole page.' },
    { type: 'tiler' },
    { type: 'text', text: '**Try these with the tiler above:**\n- Press **Square**, then **Kite**, then **Trapezium**. Do they all tile?\n- Drag the corners to make a strange quadrilateral. Does it still tile?\n- Look at any point where tiles meet. How many corners meet there? Which angles are they?' },
    { type: 'text', text: '**Why does it work?**\n- The angles of a quadrilateral add up to $360^\\circ$: $a + b + c + d = 360^\\circ$.\n- At every meeting point, the four different corners $a$, $b$, $c$ and $d$ fit together.\n- A full turn is $360^\\circ$, so they fit perfectly with no gap.' },
    { type: 'tip', text: 'A regular pentagon does NOT tessellate. Each angle is $108^\\circ$, and $360 \\div 108$ is not a whole number, so there is always a gap.' },
  ],
};

export const questions: Question[] = inTopic('m8-p3', [
  num('q1', 1, 'Three angles of a quadrilateral are 80°, 95° and 110°. What is the fourth angle?', 75,
    ['The angles of a quadrilateral add up to 360°.', '80 + 95 + 110 = 285'],
    ['80 + 95 + 110 = 285', '360 − 285 = 75°'], { suffix: '°' }),
  tf('q2', 1, 'Every quadrilateral can tessellate (cover a flat surface with no gaps or overlaps).', true,
    ['Try strange shapes in the tiler!', 'Think about the angle sum of a quadrilateral.'],
    ['True. The four angles add to 360°, which is exactly a full turn, so they fit around every point.']),
  mcq('q3', 2, 'When identical quadrilateral tiles meet at a point, how many corners meet there?', ['4', '3', '5', '6'], 0,
    ['Look closely at a meeting point in the tiler.', 'One of each angle a, b, c, d meets there.'],
    ['4 corners meet: one of each angle a, b, c and d, adding to 360°.']),
  mcq('q4', 2, 'Which regular polygon does NOT tessellate on its own?', ['Regular pentagon', 'Square', 'Equilateral triangle', 'Regular hexagon'], 0,
    ['Interior angles: triangle 60°, square 90°, pentagon 108°, hexagon 120°.', 'Which angle does NOT divide exactly into 360°?'],
    ['360 ÷ 60 = 6 ✓, 360 ÷ 90 = 4 ✓, 360 ÷ 120 = 3 ✓', '360 ÷ 108 = 3.33… ✗', 'The regular pentagon does not tessellate.']),
  tf('q5', 2, 'The angles that meet at a point in a tessellation add up to 360°.', true,
    ['Angles around a point make a full turn.', 'A full turn = ?'],
    ['Angles around a point add up to 360° → True.']),
  mcq('q6', 3, 'To make a tiling from ANY quadrilateral, you can turn the shape 180° about…', ['the midpoint of one of its sides', 'one of its corners', 'the centre of the page', 'nothing — only special quadrilaterals tile'], 0,
    ['Think about how the tiler builds the pattern.', 'The new copy must share a whole side with the old one.'],
    ['A half turn about the midpoint of a side puts the copy exactly against that side.']),
  num('q7', 3, 'A quadrilateral has angles 2x, 3x, 3x and 4x. Find x.', 30,
    ['The angles add up to 360°.', '2x + 3x + 3x + 4x = 12x.'],
    ['12x = 360', 'x = 30']),
  ar('q8', 2, 'A regular hexagon tessellates.', 'Each angle of a regular hexagon is 120°, and 3 × 120° = 360°.', 'A',
    [AR_HINTS.checkA, AR_HINTS.checkR, AR_HINTS.explain],
    ['A: TRUE (think of a honeycomb).', 'R: TRUE.', 'Three corners fit exactly round a point — that is WHY it tessellates → (A)']),
  ar('q9', 2, 'Any quadrilateral will tessellate.', 'The angles of a quadrilateral add up to 360°.', 'A',
    [AR_HINTS.checkA, AR_HINTS.checkR, AR_HINTS.explain],
    ['A: TRUE.', 'R: TRUE.', 'The four corners fit round each point because they total 360° → (A)']),
  ar('q10', 3, 'A regular pentagon tessellates.', 'Each interior angle of a regular pentagon is 108°.', 'D',
    [AR_HINTS.checkA + ' Does 108° divide into 360°?', AR_HINTS.checkR],
    ['R: TRUE (540° ÷ 5 = 108°).', 'A: 360 ÷ 108 is not a whole number, so there are gaps → FALSE.', 'A false, R true → (D)']),
]);

export const cards: Card[] = [
  { front: 'Tessellation', back: 'Shapes that fit together with no gaps and no overlaps.' },
  { front: 'Angles in a quadrilateral', back: 'Add up to $360^\\circ$.' },
  { front: 'Why every quadrilateral tiles', back: 'At each meeting point the 4 different angles fit together: $a + b + c + d = 360^\\circ$.' },
  { front: 'Regular shapes that tile', back: '- Equilateral triangle (60° × 6)\n- Square (90° × 4)\n- Regular hexagon (120° × 3)' },
];
