import type { Card, LessonBlock, Question } from '../../types';
import { ar, AR_HINTS, expr, inTopic, list, mcq, num, tf } from '../helpers';
import { grid, plot } from './graphfig';

// Unit 11 — Graphs (Learner's Book pages 235–255). Explanations and questions are our own.

export const lessons: Record<string, LessonBlock[]> = {
  'm8-u11-1': [
    { type: 'text', text: 'A **function** is a rule that turns an input into an output. In Unit 9 you wrote functions like **x → 2x + 3**.\n\nIn this unit we call the input **x** and the output **y**, so the same function is written as an **equation**:\n- x → 2x + 3 is the same as **y = 2x + 3**' },
    { type: 'tip', text: 'Every equation of the form **y = mx + c** (a number × x, plus or minus a number) is a **linear function**. Its graph is always a **straight line**.' },
    { type: 'example', title: 'Example 1 — work out y', problem: 'For y = 3x − 4, find y when x = 5.', steps: ['Swap x for 5: y = 3 × 5 − 4', 'Multiply first: 3 × 5 = 15', 'y = 15 − 4 = 11'] },
    { type: 'example', title: 'Example 2 — a table of values', problem: 'Complete the table for y = 2x + 1 when x = 0, 1, 2, 3.', steps: ['x = 0: y = 2 × 0 + 1 = 1', 'x = 1: y = 2 × 1 + 1 = 3', 'x = 2: y = 5', 'x = 3: y = 7', 'Check: y goes up by 2 each time — the same as the number in front of x.'] },
    { type: 'example', title: 'Example 3 — work out x (go backwards)', problem: 'For y = 4x + 3, find x when y = 23.', steps: ['23 = 4x + 3', 'Take 3 from both sides: 4x = 20', 'Divide by 4: x = 5'] },
    { type: 'text', text: '**From words to an equation.** Ask two questions:\n- What is the amount at the **start** (when x = 0)? → that is the number on its own, **c**.\n- How much does it change for **each 1** of x? → that goes in front of x, **m**. If it goes DOWN, m is negative.' },
    { type: 'example', title: 'Example 4 — a taxi fare', problem: 'A taxi charges ₹40 plus ₹15 per km. Write an equation for the cost y (₹) of a journey of x km.', steps: ['Start (0 km): ₹40 → c = 40', 'Each km adds ₹15 → m = 15', 'y = 15x + 40'] },
    { type: 'example', title: 'Example 5 — something going down', problem: 'A candle is 30 cm tall and burns 2 cm every hour. Write an equation for its height y after x hours.', steps: ['Start: 30 cm → c = 30', 'Each hour: −2 cm → m = −2', 'y = −2x + 30 (or y = 30 − 2x — the same thing)'] },
    { type: 'mistake', text: 'Don’t mix up the two numbers. In "₹40 plus ₹15 per km", the **per km** number (15) goes with x: y = 15x + 40, NOT y = 40x + 15.' },
    { type: 'tip', text: 'To check if a point is **on a line**, put its x into the equation. If you get its y, the point is on the line. Example: is (2, 7) on y = 3x + 1? 3 × 2 + 1 = 7 ✓ yes.' },
  ],
  'm8-u11-2': [
    { type: 'text', text: '**How to plot the graph of y = mx + c:**\n- 1. Make a table of values (choose 3 or 4 values of x, like −1, 0, 1, 2).\n- 2. Work out y for each x.\n- 3. Plot each pair (x, y) as a point — **across first, then up**.\n- 4. Join the points with a ruler and extend the line to the edges of the grid. Label it.' },
    { type: 'figure', svg: grid([{ m: 2, c: -1, label: 'y = 2x − 1' }], { points: [{ x: -1, y: -3 }, { x: 0, y: -1 }, { x: 1, y: 1 }, { x: 2, y: 3 }] }), caption: 'y = 2x − 1 through (−1, −3), (0, −1), (1, 1) and (2, 3)' },
    { type: 'tip', text: 'Plot at least **three** points. If they are not in a straight line, one of your y values is wrong — check your table.' },
    { type: 'example', title: 'Reading a graph', problem: 'On the graph of y = 2x − 1 above, what is y when x = 2? What is x when y = −3?', steps: ['x = 2: go up from 2 on the x-axis to the line, then across → y = 3', 'y = −3: go across from −3 on the y-axis to the line, then down → x = −1'] },
    { type: 'text', text: '**Horizontal and vertical lines.**\n- **y = 3** is a **horizontal** line: every point on it has y = 3, like (0, 3), (1, 3), (5, 3).\n- **x = −2** is a **vertical** line: every point on it has x = −2, like (−2, 0), (−2, 4).\n- The x-axis is the line **y = 0**. The y-axis is the line **x = 0**.' },
    { type: 'figure', svg: grid([], { hlines: [{ y: 3, label: 'y = 3' }], vlines: [{ x: -2, label: 'x = −2' }] }), caption: 'y = 3 (horizontal) and x = −2 (vertical) cross at (−2, 3)' },
    { type: 'mistake', text: '"x = 4" is NOT a horizontal line! It is vertical, because x stays 4 while y changes. Remember: **x = … is vertical, y = … is horizontal**.' },
    { type: 'tip', text: 'Where two lines **cross**, the point fits both equations. Example: y = x + 1 and y = −x + 3 cross at (1, 2), because 1 + 1 = 2 and −1 + 3 = 2.' },
  ],
  'm8-u11-3': [
    { type: 'text', text: 'In **y = mx + c**:\n- **m** is the **gradient** — how steep the line is. It tells you how much y changes when x goes up by 1.\n- **c** is the **y-intercept** — where the line crosses the y-axis, at the point (0, c).' },
    { type: 'example', title: 'Example 1', problem: 'Find the gradient and y-intercept of y = 5x − 2.', steps: ['Compare with y = mx + c.', 'm = 5 → gradient 5', 'c = −2 → y-intercept −2 (it crosses at (0, −2))'] },
    { type: 'figure', svg: grid([{ m: 2, c: 1, label: 'gradient 2' }, { m: -1, c: 3, label: 'gradient −1' }]), caption: 'A positive gradient goes UP to the right. A negative gradient goes DOWN to the right.' },
    { type: 'text', text: '**Finding the gradient from a graph:**\n- Pick two points on the line where it crosses grid corners exactly.\n- Gradient = **change in y ÷ change in x** ("up ÷ across").\n- If the line goes **down** to the right, the gradient is **negative**.' },
    { type: 'example', title: 'Example 2 — gradient from two points', problem: 'A line goes through (0, 1) and (3, 7). Find its gradient and equation.', steps: ['Change in y = 7 − 1 = 6', 'Change in x = 3 − 0 = 3', 'Gradient = 6 ÷ 3 = 2', 'It crosses the y-axis at (0, 1), so c = 1', 'y = 2x + 1'] },
    { type: 'example', title: 'Example 3 — rearrange first', problem: 'Find the gradient of x + y = 6.', steps: ['Make y the subject: take x from both sides → y = 6 − x', 'Write it as y = −x + 6', 'Gradient = −1, y-intercept = 6'] },
    { type: 'tip', text: '**Parallel lines have the same gradient.** y = 3x + 1, y = 3x − 4 and y = 3x are all parallel — only c is different. A bigger gradient (ignoring the minus sign) means a **steeper** line.' },
    { type: 'mistake', text: 'In y = 7 − 2x the gradient is **−2**, not 7. The gradient is always the number **in front of x**, with its sign.' },
  ],
  'm8-u11-4': [
    { type: 'text', text: 'Graphs show how one thing changes with another in real life. Always read:\n- the **title** and the **labels** on each axis (what is measured, and the units),\n- the **scale** — how much each square is worth (it is not always 1!).' },
    { type: 'figure', svg: plot({ x: [0, 10, 1], y: [0, 500, 50], w: 300, h: 220, lines: [{ m: 50, c: 0 }], xLabel: 'Mass of apples (kg)', yLabel: 'Cost (₹)', labelEvery: 2 }), caption: 'A conversion graph: apples cost ₹50 per kg' },
    { type: 'text', text: '**Direct proportion:** when one quantity doubles, the other doubles too. The graph is a **straight line through (0, 0)**. The apple graph above is direct proportion: 0 kg costs ₹0, and every kg adds ₹50.' },
    { type: 'tip', text: 'A straight line that does NOT start at 0 (like a taxi with a fixed charge) is **not** direct proportion. The y-intercept is the **fixed charge** and the gradient is the **rate** (cost per km, per hour, …).' },
    { type: 'figure', svg: plot({ x: [0, 6, 1], y: [0, 50, 10], w: 300, h: 200, polys: [{ pts: [[0, 0], [2, 40], [3, 40], [6, 0]] }], xLabel: 'Time (hours)', yLabel: 'Distance from home (km)' }), caption: 'A distance–time graph of a bike ride' },
    { type: 'example', title: 'Reading a distance–time graph', problem: 'Use the bike-ride graph above.', steps: ['Going UP: moving away from home. 40 km in the first 2 hours → speed = 40 ÷ 2 = 20 km/h', 'FLAT from 2 h to 3 h: stopped for 1 hour (distance not changing)', 'Going DOWN: coming home. 40 km in 3 hours'] },
    { type: 'text', text: '**Using the equation to predict.** If the line is y = 15x + 40 (a taxi), you can find the cost for 30 km without the graph: y = 15 × 30 + 40 = ₹490. Where the line crosses the x-axis (y = 0) is often when something runs out, like a tank becoming empty.' },
    { type: 'example', title: 'Comparing two plans', problem: 'Plan A: ₹100 plus ₹20 per hour. Plan B: ₹40 per hour. When do they cost the same?', steps: ['Same cost where the lines cross: 100 + 20x = 40x', '100 = 20x', 'x = 5 hours', 'Fewer than 5 hours → B is cheaper; more than 5 hours → A is cheaper'] },
  ],
};

export const questions: Question[] = [
  ...inTopic('m8-u11-1', [
    num('q1', 1, 'For y = 4x − 7, find y when x = 3.', 5, ['Put x = 3 into the equation.', 'Multiply first, then subtract.'], ['y = 4 × 3 − 7 = 12 − 7 = 5']),
    num('q2', 2, 'For y = −2x + 9, find y when x = −3.', 15, ['−2 × −3 is positive.'], ['y = −2 × (−3) + 9 = 6 + 9 = 15']),
    num('q3', 2, 'For y = 5x + 2, find x when y = 37.', 7, ['37 = 5x + 2. Take away 2 first.'], ['5x = 35', 'x = 7']),
    expr('q4', 2, 'A plumber charges ₹300 to visit plus ₹200 for each hour of work. Write an equation for the total cost y (₹) for x hours.', '200x+300', 'x', ['The fixed amount is the number on its own.', 'The amount per hour goes in front of x.'], ['Start: 300. Each hour: 200.', 'y = 200x + 300']),
    tf('q5', 1, 'The point (3, 10) lies on the line y = 3x + 1.', true, ['Put x = 3 into the equation.'], ['3 × 3 + 1 = 10 ✓ → True']),
    tf('q6', 1, 'The functions x → 2x − 5 and y = 2x − 5 mean the same thing.', true, ['x is the input, y is the output.'], ['Both say: multiply the input by 2, then subtract 5 → True']),
    mcq('q7', 2, 'A phone has 80% battery and loses 4% every hour. Which equation gives the battery y (%) after x hours?', ['y = 80 − 4x', 'y = 4x + 80', 'y = 80x − 4', 'y = 4 − 80x'], 0, ['Does the battery go up or down?', 'Start at 80, take away 4 for every hour.'], ['Start 80, −4 each hour → y = 80 − 4x']),
    ar('q8', 2, 'The table x: 0, 1, 2, 3 and y: 5, 8, 11, 14 comes from y = 3x + 5.', 'y goes up by 3 each time and is 5 when x = 0.', 'A', [AR_HINTS.checkA, AR_HINTS.checkR, AR_HINTS.explain], ['A: 3 × 0 + 5 = 5, 3 × 1 + 5 = 8 … ✓ TRUE', 'R: TRUE', 'The "+3 each time" gives 3x and "5 at x = 0" gives + 5, so R explains A → (A)']),
  ]),
  ...inTopic('m8-u11-2', [
    mcq('q1', 1, 'Which of these lines is horizontal?', ['y = −2', 'x = −2', 'y = −2x', 'y = x − 2'], 0, ['On a horizontal line, which coordinate stays the same?'], ['y = −2: y is always −2 → horizontal']),
    mcq('q2', 1, 'What is the equation of the y-axis?', ['x = 0', 'y = 0', 'y = x', 'x = y = 0'], 0, ['Every point on the y-axis looks like (0, something).'], ['x is always 0 on the y-axis → x = 0']),
    list('q3', 2, 'Complete the table for y = 3 − x when x = −1, 0, 1, 2. Type the y values in order.', [4, 3, 2, 1], ['3 − (−1) = 3 + 1.'], ['x = −1: 4', 'x = 0: 3', 'x = 1: 2', 'x = 2: 1']),
    num('q4', 1, 'The point (4, ?) lies on y = 2x − 3. Find the missing number.', 5, ['Put x = 4 into the equation.'], ['2 × 4 − 3 = 5']),
    tf('q5', 2, 'The lines y = 4 and x = 1 cross at the point (4, 1).', false, ['On y = 4, y is always 4. On x = 1, x is always 1.'], ['The crossing point must have x = 1 and y = 4: (1, 4), not (4, 1) → False']),
    mcq('q6', 2, 'Which equation matches this line?', ['y = x + 2', 'y = 2x', 'y = 2x + 1', 'y = −x + 2'], 0, ['Where does it cross the y-axis?', 'For each 1 across, how many up?'], ['Crosses at (0, 2); 1 up for each 1 across → y = x + 2'], { figure: grid([{ m: 1, c: 2 }]) }),
  ]),
  ...inTopic('m8-u11-3', [
    num('q1', 1, 'What is the gradient of y = 6x + 1?', 6, ['The gradient is the number in front of x.'], ['m = 6']),
    num('q2', 1, 'What is the y-intercept of y = 2x − 8?', -8, ['The y-intercept is the number on its own, with its sign.'], ['c = −8']),
    num('q3', 2, 'What is the gradient of y = 10 − 3x?', -3, ['Write it as y = −3x + 10.'], ['y = −3x + 10 → gradient −3']),
    mcq('q4', 2, 'Which line is parallel to y = 4x − 1?', ['y = 4x + 7', 'y = −4x − 1', 'y = x − 4', 'y = −1x + 4'], 0, ['Parallel lines have the same gradient.'], ['y = 4x + 7 also has gradient 4']),
    expr('q5', 2, 'A line has gradient −2 and y-intercept 5. Write its equation, y = …', '-2x+5', 'x', ['y = mx + c'], ['y = −2x + 5']),
    num('q6', 3, 'A line passes through (1, 3) and (4, 12). What is its gradient?', 3, ['Gradient = change in y ÷ change in x.'], ['Change in y = 12 − 3 = 9', 'Change in x = 4 − 1 = 3', 'Gradient = 9 ÷ 3 = 3']),
    ar('q7', 2, 'The line y = −5x + 2 slopes downwards from left to right.', 'The y-intercept of y = −5x + 2 is 2.', 'B', [AR_HINTS.checkA, AR_HINTS.checkR, AR_HINTS.explain], ['A: gradient −5 is negative → down to the right → TRUE', 'R: TRUE', 'But the y-intercept does not decide the direction — the gradient does → (B)']),
    ar('q8', 3, 'y = 3x + 2 is steeper than y = 2x + 3.', 'A line with a bigger y-intercept is steeper.', 'C', [AR_HINTS.checkA, AR_HINTS.checkR], ['A: gradients 3 and 2 → 3 is steeper → TRUE', 'R: steepness depends on the gradient, not the intercept → FALSE', '→ (C)']),
  ]),
  ...inTopic('m8-u11-4', [
    num('q1', 1, 'Use the graph. How much do 6 kg of apples cost?', 300, ['Find 6 on the bottom axis, go up to the line, then across.'], ['At 6 kg the cost is ₹300'], { figure: plot({ x: [0, 10, 1], y: [0, 500, 50], w: 300, h: 220, lines: [{ m: 50, c: 0 }], xLabel: 'Mass of apples (kg)', yLabel: 'Cost (₹)', labelEvery: 2 }), prefix: '₹' }),
    num('q2', 2, 'The graph shows a bike ride. For how long did the rider stop?', 1, ['Find the flat part of the graph.'], ['Flat from 2 h to 3 h → 1 hour'], { figure: plot({ x: [0, 6, 1], y: [0, 50, 10], w: 300, h: 200, polys: [{ pts: [[0, 0], [2, 40], [3, 40], [6, 0]] }], xLabel: 'Time (hours)', yLabel: 'Distance from home (km)' }), suffix: 'hours' }),
    tf('q3', 1, 'A graph of a taxi fare of ₹50 plus ₹12 per km goes through (0, 0).', false, ['What does a 0 km journey cost?'], ['0 km still costs ₹50, so the graph starts at (0, 50) → False']),
    mcq('q4', 2, 'In the equation y = 25x + 150 for the cost of hiring a hall for x hours, what does 150 mean?', ['A fixed charge before any hours', 'The cost per hour', 'The number of hours', 'The total cost for 25 hours'], 0, ['What is y when x = 0?'], ['When x = 0, y = 150: the fixed charge']),
    num('q5', 3, 'Plan A costs ₹60 plus ₹10 per hour. Plan B costs ₹25 per hour. After how many hours do they cost the same?', 4, ['Solve 60 + 10x = 25x.'], ['60 = 15x', 'x = 4 hours']),
    ar('q6', 2, 'The cost of petrol is in direct proportion to the number of litres bought.', 'The graph of cost against litres is a straight line through (0, 0).', 'A', [AR_HINTS.checkA, AR_HINTS.checkR, AR_HINTS.explain], ['A: 0 litres cost ₹0, double the litres = double the cost → TRUE', 'R: TRUE', 'A straight line through (0, 0) is exactly what direct proportion means → (A)']),
  ]),
];

export const cards: Card[] = [
  { front: 'y = mx + c', back: '- m = gradient (steepness; change in y for each 1 of x)\n- c = y-intercept (crosses the y-axis at (0, c))' },
  { front: 'Gradient from two points', back: 'change in y ÷ change in x ("up ÷ across"). Down to the right → negative.' },
  { front: 'x = 3 / y = 3', back: 'x = 3 is VERTICAL. y = 3 is HORIZONTAL.' },
  { front: 'Parallel lines', back: 'Same gradient, different y-intercept. Example: y = 2x + 1 and y = 2x − 5.' },
  { front: 'Is a point on a line?', back: 'Put its x into the equation. If you get its y, it is on the line.' },
  { front: 'Words → equation', back: 'Start value (x = 0) → c. Change for each 1 of x → m (negative if it goes down).' },
  { front: 'Direct proportion graph', back: 'A straight line through (0, 0).' },
  { front: 'Distance–time graph', back: 'Up = moving away · Flat = stopped · Down = coming back · Speed = distance ÷ time' },
];

