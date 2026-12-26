/**
 * "What is this question asking?" — built-in, offline explanations.
 * Every kind of question gets: what you are given, what you must find, and a first step.
 * Written by hand, so it is always correct. No AI involved.
 */
import type { Question } from '../types';
import { isHindi, isMarathi, tfLabel } from '../lib/check';
import { HI_GEN_EXPLAIN, HI_TOPIC_CONTEXT } from './hindi7/explain-hi';
import { SS_GEN_EXPLAIN } from './social7/explain-ss';
import { marathiExplain, MR_GEN_EXPLAIN, MR_TOPIC_CONTEXT } from './marathi7/explain-mr';

export interface Explain {
  given: string;
  find: string;
  start?: string;
}

/** For question recipes (generated questions), keyed by recipe id. */
export const GEN_EXPLAIN: Record<string, Explain> = {
  // ---------- 9.1 Generating sequences ----------
  'g91-next': { given: 'The first few numbers of a **sequence** (a number pattern).', find: 'The number that comes **straight after** the last one shown.', start: 'Find how much the numbers go up (or down) by each time.' },
  'g91-write': { given: 'The **first term** (the starting number) and the **term-to-term rule** (what to do to get the next number).', find: 'The first **four** numbers of the sequence, including the starting number.', start: 'Write the first term. Use the rule on it to get the 2nd term. Keep going.' },
  'g91-twostep': { given: 'The **first term** and a rule with **two steps** (for example "multiply, then add").', find: 'The first **four** numbers of the sequence.', start: 'Do BOTH steps of the rule, in order, every time you make the next number.' },
  'g91-pos': { given: 'A **position-to-term rule**: it turns a position (1st, 2nd, 3rd…) straight into the number at that place.', find: 'The number at the position asked for (for example the 100th).', start: 'Put the position number into the rule where it says "position", then work it out.' },
  'g91-back': { given: 'The rule for moving forward, and a term that is further along the sequence.', find: 'The **1st term** (the starting number).', start: 'Go backwards: do the opposite of the rule, one step at a time, until you reach the 1st term.' },
  'e91-nets': { given: 'The runs after the 1st over, and how many runs are added every over.', find: 'The total runs after a later over.', start: 'Write the totals over by over: 1st over, 2nd over, 3rd over… or count how many times the runs are added.' },
  'e91-savings': { given: 'How much money there is now, and how much is added every week.', find: 'The total money after some weeks.', start: 'Each week the same amount is added. How many times is it added?' },
  'e91-missing': { given: 'A sequence with one number missing (the gap ___).', find: 'The number that goes in the gap.', start: 'Find the pattern from the numbers you can see, then fill the gap so the pattern still works.' },
  'e91-nonlinear': { given: 'A sequence where the jumps between numbers are NOT the same each time.', find: 'The next number.', start: 'Check if each number is multiplied by the same amount, or if the jumps grow in a pattern.' },
  'e91-islinear': { given: 'A sequence and a sentence saying whether it is **linear**.', find: 'Whether the sentence is True or False.', start: 'Linear means the numbers go up or down by the SAME amount every time. Check the jumps.' },
  'e91-pattern': { given: 'Pictures of patterns made of matchsticks, getting bigger each time.', find: 'How many matchsticks a later pattern needs.', start: 'Count the matchsticks in each picture. How many more does each new pattern need?' },
  'e91-stadium': { given: 'The number of seats in the 1st row, and how many more seats each row has.', find: 'The number of seats in a row far back.', start: 'Row 2 adds once, row 3 adds twice… how many times is it added to reach the row asked for?' },
  'e91-firstover': { given: 'A starting number and an "add" rule.', find: 'The **first** number in the sequence that is bigger than the target.', start: 'Work out roughly how many steps you need, then check the numbers just before and after the target.' },
  'e91-twostep5': { given: 'The first term and a rule with two steps.', find: 'The **5th** term.', start: 'Use both steps of the rule to make the 2nd, 3rd, 4th and then 5th term.' },
  'e91-ar': { given: 'An **Assertion (A)** and a **Reason (R)** about a sequence.', find: 'Which option (A, B, C or D) correctly describes them.', start: 'Check A on its own. Then check R on its own. Then ask: is R the reason why A is true?' },

  // ---------- 9.2 Finding rules ----------
  'g92-tt': { given: 'A sequence.', find: 'Its **term-to-term rule**: what you do to one number to get the next.', start: 'Subtract each number from the one after it. Is the difference always the same?' },
  'g92-box': { given: 'A sequence and its position-to-term rule with one number hidden in a box □.', find: 'The number that should go in the box.', start: 'Use position 1: the rule must give the 1st term. What number makes that work?' },
  'g92-50th': { given: 'A sequence.', find: 'First its position-to-term rule, then the number at the position asked for.', start: 'The difference between terms tells you the times table to use. Compare the sequence with that times table.' },
  'g92-geo': { given: 'A sequence where the jumps get bigger and bigger.', find: 'The term-to-term rule.', start: 'Try dividing each number by the one before it.' },
  'e92-posmcq': { given: 'A sequence and four possible rules.', find: 'The position-to-term rule that makes exactly this sequence.', start: 'Test each rule with position 1 and position 2. Which one gives the first two numbers?' },
  'e92-scoreboard': { given: 'The total runs after each over, going up at the same rate.', find: 'A rule for the total runs after n overs (using the letter n).', start: 'How many runs are added each over? That number goes in front of n.' },
  'e92-pens': { given: 'The total cost for 1, 2, 3 and 4 pens (including delivery).', find: 'The cost for a bigger number of pens.', start: 'Find how much one extra pen adds. Then find the fixed delivery part.' },
  'e92-tf': { given: 'A sequence and a rule that someone says fits it.', find: 'Whether the rule is right (True or False).', start: 'Put position 1, 2, 3 into the rule. Do you get the sequence?' },
  'e92-special': { given: 'A famous kind of sequence.', find: 'Its name.', start: 'Think about 1 × 1, 2 × 2, 3 × 3… or 1, 1+2, 1+2+3… Which matches?' },
  'e92-ar': { given: 'An Assertion (A) and a Reason (R) about a rule for a sequence.', find: 'Which option (A, B, C or D) is correct.', start: 'Test A using position 1. Check R on its own. Then decide if R explains A.' },
  'e92-geonext': { given: 'A sequence that multiplies each time.', find: 'The rule, and then the next number.', start: 'Divide the 2nd number by the 1st to find what it is multiplied by.' },

  // ---------- 9.3 nth term ----------
  'g93-kth': { given: 'The **nth term**: a rule using the letter n, where n is the position.', find: 'The number at the position asked for.', start: 'Replace n with the position number and work it out.' },
  'g93-first4': { given: 'The nth term of a sequence.', find: 'The first four numbers.', start: 'Put n = 1, then n = 2, n = 3 and n = 4 into the rule.' },
  'g93-find': { given: 'A sequence.', find: 'Its **nth term**: a rule using n, like 3n + 2.', start: 'The difference goes in front of n. Then work out what to add or subtract to get the 1st term.' },
  'g93-find-down': { given: 'A sequence that goes DOWN.', find: 'Its nth term, using n.', start: 'The difference is negative, so the rule has −(something)n. Then fix the starting number.' },
  'g93-which': { given: 'The nth term and a number that is in the sequence.', find: '**Which position** that number is at (the value of n).', start: 'Make the rule equal to the number, then work backwards to find n.' },
  'g93-isin': { given: 'The nth term and a number.', find: 'Whether that number is in the sequence (True or False).', start: 'Make the rule equal to the number and solve. If n is a whole number, it is in the sequence.' },
  'g93-ar': { given: 'An Assertion (A) and a Reason (R) about an nth term.', find: 'Which option (A, B, C or D) is correct.', start: 'Work out A with numbers. Check R by looking at the number in front of n.' },
  'e93-whichmcq': { given: 'A sequence and four possible nth terms.', find: 'The nth term that makes this sequence.', start: 'Put n = 1 and n = 2 into each option. Which gives the first two numbers?' },
  'e93-notebooks': { given: 'A cost rule using n (the number of notebooks).', find: 'The cost for the number of notebooks asked for.', start: 'Replace n with that number and work it out.' },
  'e93-diff': { given: 'The nth term.', find: 'How much the sequence goes up or down by each time.', start: 'Look at the number in front of n.' },
  'e93-meet': { given: 'Two sequences, each with its own nth term.', find: 'The position n where both give the same number.', start: 'Write the two rules equal to each other, then solve for n (or try values of n).' },
  'e93-termtf': { given: 'An nth term and a claim about one of its terms.', find: 'Whether the claim is True or False.', start: 'Work out that term yourself and compare.' },
  'e93-firstover': { given: 'An nth term and a target number.', find: 'The first term that is bigger than the target.', start: 'Find roughly which n reaches the target, then check the terms around it.' },
  'e93-ar2': { given: 'An Assertion (A) and a Reason (R) about whether a number is in a sequence.', find: 'Which option (A, B, C or D) is correct.', start: 'Solve rule = number. Is n a whole number? Then check R separately.' },

  // ---------- 9.4 Functions ----------
  'g94-fwd': { given: 'A **function machine**: an input goes in, the steps are done in order, an output comes out.', find: 'The output.', start: 'Start with the input and do each step from left to right.' },
  'g94-back': { given: 'A function machine and its output.', find: 'The input that went in.', start: 'Work backwards from the output: do the OPPOSITE of each step, from right to left.' },
  'g94-eq': { given: 'A function written like y = 2x + 3, and a value of x.', find: 'The value of y.', start: 'Replace x with the number and work it out.' },
  'g94-eq-back': { given: 'A function and a value of y.', find: 'The value of x that gives it.', start: 'Work backwards: undo the adding or subtracting first, then undo the multiplying.' },
  'g94-table': { given: 'A table of inputs (x) and outputs (y).', find: 'The function rule that turns every x into its y.', start: 'How much does y go up when x goes up by 1? That number multiplies x.' },
  'g94-match': { given: 'A function machine picture and four rules.', find: 'The rule that does the same as the machine.', start: 'Follow the machine with x. Remember to do the steps in the order shown.' },
  'e94-mapping': { given: 'A function written with an arrow, like x → 2x (x turns into 2x).', find: 'The output for the input given.', start: 'Replace x with the input number.' },
  'e94-shopcost': { given: 'A cost rule y = … where x is how many kg you buy.', find: 'The cost for the kg asked for.', start: 'Replace x with the number of kg.' },
  'e94-autofare': { given: 'A fixed starting charge, a charge per km, and the total paid.', find: 'How many km the journey was.', start: 'Take away the starting charge first, then divide by the charge per km.' },
  'e94-table': { given: 'A function and the inputs 1, 2, 3, 4.', find: 'The four outputs.', start: 'Put each input into the function one at a time.' },
  'e94-inverse': { given: 'A function machine.', find: 'Its **inverse**: the machine that undoes it.', start: 'Reverse the order of the steps AND swap each step for its opposite (+ ↔ −, × ↔ ÷).' },
  'e94-same': { given: 'Two functions that look a bit alike.', find: 'Whether they always give the same output (True or False).', start: 'Try one input, like x = 3, in both. Different answers means False.' },
  'e94-ar': { given: 'An Assertion (A) and a Reason (R) about working a function backwards.', find: 'Which option (A, B, C or D) is correct.', start: 'Check A by putting the input back into the function. Then check the order of steps in R.' },
  'e94-cap': { given: 'A points rule and the total points.', find: 'The number of wins.', start: 'Take away the bonus first, then divide.' },

  // ---------- 10.1 Percentages ----------
  'g101-of': { given: 'A percentage and an amount.', find: 'That percentage **of** the amount.', start: 'Percent means "out of 100". Find 1% or 10% first, then build up.' },
  'g101-outof': { given: 'A part and a total ("out of").', find: 'The part as a percentage of the total.', start: 'Write it as a fraction (part ÷ total), then multiply by 100.' },
  'g101-change': { given: 'A starting price and a percentage it goes up or down by.', find: 'The **new** price.', start: 'Find the percentage of the price. Then add it (increase) or take it away (decrease).' },
  'g101-pctchange': { given: 'An old price and a new price.', find: 'The **percentage increase or decrease**.', start: 'Find the change (new − old). Then change ÷ OLD price × 100.' },
  'e101-save': { given: 'A price and a percentage off in a sale.', find: 'How much money you **save** (not the new price).', start: 'The saving is the percentage of the price.' },
  'e101-sale': { given: 'A price and a percentage off.', find: 'The **sale price** (what you pay).', start: 'Find the saving first, then take it away from the price.' },
  'e101-rise': { given: 'A price and a percentage it goes up by.', find: 'The new, higher price.', start: 'Find the percentage of the price, then add it on.' },
  'e101-gst': { given: 'A price before tax and the GST percentage.', find: 'The total price including tax.', start: 'Find the GST (the percentage of the price), then add it on.' },
  'e101-matches': { given: 'Matches played and matches won.', find: 'The percentage of matches won.', start: 'won ÷ played × 100.' },
  'e101-boundaries': { given: 'Total runs and the runs from boundaries.', find: 'What percentage of the runs were boundaries.', start: 'boundary runs ÷ total runs × 100.' },
  'e101-strikerate': { given: 'The strike-rate formula, the runs and the balls faced.', find: 'The strike rate.', start: 'Follow the formula: runs ÷ balls, then × 100.' },
  'e101-compare': { given: 'Two test scores out of different totals.', find: 'Which test was better.', start: 'Change both scores into percentages, then compare.' },
  'e101-reverse': { given: 'How much was saved and the percentage off.', find: 'The **original** price (before the sale).', start: 'The saving is that percentage of the original price. Find 1% first.' },
  'e101-tf': { given: 'A sentence about a percentage change.', find: 'Whether it is True or False.', start: 'Work it out yourself. Remember: a decrease makes the amount smaller.' },
  'e101-ar': { given: 'An Assertion (A) and a Reason (R) about a discount.', find: 'Which option (A, B, C or D) is correct.', start: 'Work out A carefully: is it the discount or the sale price? Then check R.' },

  // ---------- 10.2 Multipliers ----------
  'g102-mult': { given: 'A percentage increase or decrease.', find: 'The **multiplier**: one number you multiply by to make that change.', start: 'Increase: 100% + the percentage. Decrease: 100% − the percentage. Then write it as a decimal.' },
  'g102-apply': { given: 'An amount and a percentage change.', find: 'The new amount, using a multiplier.', start: 'Find the multiplier first, then amount × multiplier.' },
  'g102-read': { given: 'A multiplier.', find: 'What change it makes (increase or decrease, and by what percent).', start: 'Write it as a percentage. More than 100% is an increase; less than 100% is a decrease.' },
  'g102-repeat': { given: 'An amount that grows by the same percentage each year.', find: 'The amount after a number of years.', start: 'Multiply by the multiplier once for EACH year.' },
  'g102-ar': { given: 'An Assertion (A) and a Reason (R) about multipliers.', find: 'Which option (A, B, C or D) is correct.', start: 'Check the multiplier in A carefully (3% is 0.03, not 0.3). Then check R.' },
  'e102-mcq': { given: 'A percentage increase or decrease and four multipliers.', find: 'The correct multiplier.', start: 'Increase: 1 + the percent as a decimal. Decrease: 1 − the percent as a decimal.' },
  'e102-shop': { given: 'A price and a percentage off.', find: 'The new price, using a multiplier.', start: 'For a decrease, the multiplier is less than 1.' },
  'e102-crowd': { given: 'A crowd size and a percentage it got smaller by.', find: 'The new crowd size, using a multiplier.', start: 'Decrease multiplier = 1 − percent as a decimal.' },
  'e102-pctfrom': { given: 'A multiplier.', find: 'The percentage change it gives.', start: 'Multiplier × 100 gives the new percentage. Compare it with 100%.' },
  'e102-twochanges': { given: 'Two percentage changes, one after the other.', find: 'ONE multiplier that does both.', start: 'Find each multiplier, then multiply them together.' },
  'e102-deal': { given: 'Two different offers on the same item.', find: 'Which shop is cheaper.', start: 'Work out the final price at each shop, then compare.' },
  'e102-tf': { given: 'A sentence about a multiplier.', find: 'Whether it is True or False.', start: 'Change the percentage to a decimal carefully: 2% = 0.02.' },
  'e102-ar2': { given: 'An Assertion (A) and a Reason (R) about two percentage changes.', find: 'Which option (A, B, C or D) is correct.', start: 'Multiply the two multipliers to check A. Does R show why?' },

  // ---------- Project 3 ----------
  'ep3-fourth': { given: 'Three angles of a **quadrilateral** (a shape with 4 sides).', find: 'The fourth angle.', start: 'The 4 angles of a quadrilateral always add up to 360°.' },
  'ep3-algebra': { given: 'The four angles of a quadrilateral, written using x.', find: 'The value of x.', start: 'Add them all up and make it equal to 360°.' },
  'ep3-point': { given: 'Some angles of tiles that meet at one point.', find: 'The missing angle.', start: 'Angles all the way round a point add up to 360°.' },
  'ep3-regular': { given: 'A shape and a claim that it **tessellates** (fits together with no gaps or overlaps).', find: 'Whether it is True or False.', start: 'Do copies of its angle fit exactly into 360°?' },
  'ep3-parallelogram': { given: 'One angle of a parallelogram.', find: 'The angle next to it.', start: 'Angles next to each other in a parallelogram add up to 180°.' },
  'ep3-ar': { given: 'An Assertion (A) and a Reason (R) about tessellating.', find: 'Which option (A, B, C or D) is correct.', start: 'Check A using angles at a point (360°). Then check R on its own.' },

  // ---------- Units 9 & 10: extra easy recipes ----------
  'x91-down': { given: 'A sequence that goes down.', find: 'The next term.', start: 'Find how much it goes down by each time, then take that away again.' },
  'x92-ttmcq': { given: 'The first few terms of a sequence.', find: 'The term-to-term rule.', start: 'How do you get from one term to the next?' },
  'x92-gap': { given: 'A sequence with one term missing.', find: 'The missing term.', start: 'Find the rule from two terms next to each other.' },
  'x92-times': { given: 'A position-to-term rule like term = 4 × position.', find: 'The term at a position.', start: 'Put the position number into the rule.' },
  'x92-tf': { given: 'A sequence and a claimed term-to-term rule.', find: 'Whether it is True or False.', start: 'Subtract the 1st term from the 2nd term.' },
  'x93-multiples': { given: 'A times-table sequence like 6, 12, 18, …', find: 'The nth term.', start: 'Each term is the number × its position, so the nth term is that number × n.' },
  'x93-diff': { given: 'An nth term rule and a position.', find: 'That term.', start: 'Put the position in place of n.' },
  'x93-tf': { given: 'An nth term and the first three terms someone wrote.', find: 'Whether they are right (True or False).', start: 'Put n = 1, 2 and 3 into the rule yourself.' },
  'x94-onestep': { given: 'A one-step function and its output.', find: 'The input.', start: 'Work backwards with the opposite operation.' },
  'x94-tablemcq': { given: 'A table of inputs and outputs.', find: 'The function that makes the table.', start: 'Test each option with every x in the table.' },
  'x94-tf': { given: 'A function and a claim about one output.', find: 'Whether it is True or False.', start: 'Work out the output yourself: multiply first, then add.' },
  'x94-machine': { given: 'A function machine with two steps and an input.', find: 'The output.', start: 'Do the steps in order.' },
  'x101-ten': { given: 'A simple percentage of a number.', find: 'The answer, worked out in your head.', start: '10% = divide by 10. Build other percentages from 10%.' },
  'x101-marks': { given: 'A quiz score out of 10, 20, 25 or 50.', find: 'The score as a percentage.', start: 'Make the "out of" into 100, and do the same to the score.' },
  'x101-frac': { given: 'A percentage.', find: 'The fraction that is the same.', start: 'Write it over 100, then simplify.' },
  'x101-up10': { given: 'A price and an easy percentage change.', find: 'The new price.', start: 'Find the percentage of the price, then add it on (up) or take it away (down).' },
  'x102-decimal': { given: 'A percentage.', find: 'The same amount as a decimal.', start: 'Divide by 100.' },
  'x102-updown': { given: 'A multiplier and a claim about it.', find: 'Whether it is True or False.', start: 'More than 1 makes it bigger. Less than 1 makes it smaller.' },
  'x102-mult': { given: 'A percentage increase or decrease.', find: 'The multiplier.', start: 'Increase: 100% + p%. Decrease: 100% − p%. Then write it as a decimal.' },
  'x102-use': { given: 'A number and a multiplier.', find: 'The answer.', start: 'Split the multiplier, e.g. 1.2 = 1 + 0.2.' },

  // ---------- Science 8: Chapter 4 Ecosystems ----------
  's41-role': { given: 'A food chain.', find: 'The organism with a certain job (producer, primary consumer, …).', start: 'The first one is the producer; count the steps along the arrows.' },
  's41-level': { given: 'A food chain with one organism highlighted.', find: 'What kind of organism it is in the chain.', start: 'Count its position: 1st producer, 2nd primary consumer, 3rd secondary, 4th tertiary.' },
  's41-effect': { given: 'A food chain where one population suddenly falls.', find: 'What happens to the organism next to it.', start: 'Its prey: fewer predators → goes up. Its predator: less food → goes down.' },
  's41-adapt': { given: 'Some organisms and some adaptations.', find: 'Which adaptation belongs to which organism.', start: 'Think about the problem each one faces: heat, cold, little water, or light.' },
  's41-web': { given: 'The Sonoran Desert food web.', find: 'What an animal eats, or what eats it.', start: 'Arrows INTO an animal = its food. Arrows OUT = what eats it.' },
  's41-tf': { given: 'A sentence about food chains or desert adaptations.', find: 'Whether it is True or False.', start: 'Check each part of the sentence carefully.' },
  's42-biotic': { given: 'A factor that affects an ecosystem.', find: 'Whether it is biotic or abiotic.', start: 'Is it to do with living things (biotic) or not (abiotic)?' },
  's42-which': { given: 'Four descriptions of things in a place.', find: 'The one that matches the word (population, community, habitat or ecosystem).', start: 'Population = one species; community = all species; habitat = place; ecosystem = living + non-living.' },
  's42-terms': { given: 'Some ecology words and some meanings.', find: 'Which meaning goes with which word.', start: 'Match the ones you are surest of first.' },
  's42-tf': { given: 'A sentence about ecosystems.', find: 'Whether it is True or False.', start: 'Biotic = living, abiotic = non-living.' },
  's43-grow': { given: 'A starting number of animals and how fast they multiply each year.', find: 'How many there are after some years.', start: 'Multiply by 2 (or 3) once for every year.' },
  's43-why': { given: 'A question about invasive species.', find: 'The best answer.', start: 'Think about predators, competition and what each species needs.' },
  's43-tf': { given: 'A sentence about invasive species.', find: 'Whether it is True or False.', start: 'Remember the cane toad, rabbit, water hyacinth and buffelgrass stories.' },
  's44-conc': { given: 'How much poison is in each organism at the bottom, and how many each animal eats.', find: 'How much poison is in the top animal.', start: 'Multiply step by step up the chain.' },
  's44-most': { given: 'A food chain with a poison in it.', find: 'Which organism has the most (or least) poison.', start: 'Poison builds up at each step: most at the top, least at the producer.' },
  's44-tf': { given: 'A sentence about bioaccumulation.', find: 'Whether it is True or False.', start: 'The poison is not removed, and each animal eats many from below.' },
  // ---------- Science 8: Chapter 6 Light ----------
  's61-angle': { given: 'An angle of incidence (or reflection).', find: 'The other angle.', start: 'Law of reflection: they are equal.' },
  's61-surface': { given: 'The angle between a ray and the mirror surface.', find: 'The angle of reflection.', start: 'Angles are measured from the normal: 90° minus the angle to the mirror.' },
  's61-between': { given: 'An angle at a mirror.', find: 'The angle between the two rays, or the angle of incidence.', start: 'The normal is exactly in the middle: total = 2 × angle of incidence.' },
  's61-image': { given: 'How far someone stands from a plane mirror.', find: 'A distance to the image.', start: 'The image is as far behind the mirror as the person is in front.' },
  's61-word': { given: 'Four words.', find: 'The one that looks the same in a mirror.', start: 'A mirror flips each letter AND reverses the order.' },
  's61-label': { given: 'A reflection diagram with letters.', find: 'The name of each part.', start: 'Ray in = incident, ray out = reflected, dashed line = normal.' },
  's61-tf': { given: 'A sentence about reflection.', find: 'Whether it is True or False.', start: 'Remember: i = r, measured from the normal.' },
  's62-bend': { given: 'Light going from one material into another.', find: 'Which way it bends, or what happens to its speed.', start: 'Density order: air < water < glass < diamond. Denser = slower = towards the normal.' },
  's62-label': { given: 'A glass block diagram with letters.', find: 'The name of each part.', start: 'Ray in = incident, ray inside = refracted, ray out = emergent, dashed line = normal.' },
  's62-why': { given: 'An everyday example of light bending.', find: 'The best answer.', start: 'Light bending as it changes material = refraction.' },
  's62-tf': { given: 'A sentence about refraction.', find: 'Whether it is True or False.', start: 'Into denser: slower, towards the normal.' },
  's63-between': { given: 'Two colours of the spectrum.', find: 'The colour between them.', start: 'Say ROY G BIV.' },
  's63-more': { given: 'Two colours of light going through a prism.', find: 'Which one bends more (or less).', start: 'Red bends least, violet most — follow ROY G BIV.' },
  's63-tf': { given: 'A sentence about prisms and rainbows.', find: 'Whether it is True or False.', start: 'White light is a mixture; each colour bends a different amount.' },
  's64-seen': { given: 'A coloured object and a coloured light.', find: 'The colour the object looks.', start: 'Which colours are in the light? Which of those can the object reflect?' },
  's64-filter': { given: 'White light and one or two filters.', find: 'The colour of light that comes out.', start: 'Each filter only lets its own colours through.' },
  's64-mix': { given: 'Two or three coloured lights shining together.', find: 'The colour they make.', start: 'R + G = yellow, R + B = magenta, G + B = cyan, all three = white.' },
  's64-tf': { given: 'A sentence about coloured light.', find: 'Whether it is True or False.', start: 'Objects reflect, filters transmit — only their own colours.' },
  's65-ly': { given: 'A distance in light-years.', find: 'The distance in km, or how long the light took.', start: '1 light-year ≈ 9.5 trillion km, and light takes 1 year to travel it.' },
  's65-type': { given: 'A question about galaxies.', find: 'The best answer.', start: 'Spiral = arms, elliptical = smooth oval, irregular = no shape.' },
  's65-tf': { given: 'A sentence about galaxies.', find: 'Whether it is True or False.', start: 'A galaxy is billions of stars held by gravity. A light-year is a distance.' },
  's66-term': { given: 'A description of something in space.', find: 'Its name.', start: 'Meteoroid = in space, meteor = the light, meteorite = on the ground.' },
  's66-tf': { given: 'A sentence about rocks in space.', find: 'Whether it is True or False.', start: 'Think about where each kind of space rock is found.' },
  's66-order': { given: 'One step in what happens after an asteroid impact.', find: 'The step that comes next.', start: 'Impact → dust → less sunlight → plants die → animals die.' },

  // ---------- Social Science: written next to each recipe, in social7/kit.ts ----------
  ...SS_GEN_EXPLAIN,
  // ---------- Hindi: written next to each recipe, in hindi7/kit.ts ----------
  ...HI_GEN_EXPLAIN,
  // ---------- Unit 11: Graphs ----------
  'g111-eval': { given: 'A function like y = 3x + 2 and a value of x.', find: 'The value of y.', start: 'Put the x number in place of x, then work it out: multiply first, then add or subtract.' },
  'g111-xfromy': { given: 'A function and a value of **y**.', find: 'The value of x that gives that y.', start: 'Work backwards: undo the + or − first, then undo the ×.' },
  'g111-table': { given: 'A function and a table of x values.', find: 'The missing y values in the table.', start: 'Do one x at a time: put it into the function and work out y.' },
  'g111-machine': { given: 'A function machine (steps like × 3 then + 1).', find: 'The equation y = … for the machine.', start: 'The first step happens to x first: × 3 then + 1 gives y = 3x + 1.' },
  'g111-arrow': { given: 'A mapping like x → 2x − 1 and an input.', find: 'The output.', start: 'The arrow means "goes to". Put the input in place of x.' },
  'g111-onpoint': { given: 'A point (x, y) and a function.', find: 'Whether the point is on the line (True or False).', start: 'Put the x of the point into the function. Do you get the y of the point?' },
  'g111-words': { given: 'A rule in words, like "multiply by 4 and subtract 3".', find: 'The rule as an equation y = …', start: 'Write what happens to x in order: 4x, then − 3.' },
  'g111-wordsx': { given: 'A rule in words and the output.', find: 'The input x.', start: 'Write the equation, then work backwards from the output.' },
  'g111-story-eval': { given: 'A real-life rule, like a taxi cost, and a value.', find: 'The total, using the rule.', start: 'Find which number is x in the story, then put it into the rule.' },
  'g111-fromtable': { given: 'A table of x and y values.', find: 'The equation y = mx + c that fits the table.', start: 'How much does y go up when x goes up by 1? That is the number in front of x.' },
  'g111-ar': { given: 'An Assertion (A) and a Reason (R) about a function.', find: 'Which option (A, B, C or D) is correct.', start: 'Test A with a number. Then decide if R is true and if it explains A.' },
  'g112-readx': { given: 'A graph of a straight line and a value of x.', find: 'The y value on the line.', start: 'Go up (or down) from x to the line, then across to the y-axis.' },
  'g112-ready': { given: 'A graph of a straight line and a value of y.', find: 'The x value on the line.', start: 'Go across from y to the line, then up or down to the x-axis.' },
  'g112-whichpoint': { given: 'An equation and four points.', find: 'The point that is on the line.', start: 'Test each point: put its x into the equation and see if you get its y.' },
  'g112-whichgraph': { given: 'An equation and a graph with some lines.', find: 'Which line matches the equation.', start: 'Find where each line crosses the y-axis, and whether it goes up or down.' },
  'g112-twolines': { given: 'A graph with two lines and their colours.', find: 'Which equation belongs to which line.', start: 'Check one point on each line using the equations.' },
  'g112-hv': { given: 'A horizontal or vertical line on a grid.', find: 'Its equation.', start: 'Flat (horizontal) lines are y = a number. Upright (vertical) lines are x = a number.' },
  'g112-hvtf': { given: 'A sentence about a line like x = 3 or y = −2.', find: 'Whether it is True or False.', start: 'x = 3 is upright (every point has x = 3). y = −2 is flat.' },
  'g112-meet': { given: 'Two lines on a graph.', find: 'The point where they cross.', start: 'Find the crossing point, then read x first, then y.' },
  'g112-missing': { given: 'An equation and a point with one number missing.', find: 'The missing number.', start: 'Put the number you know into the equation.' },
  'g112-plotcheck': { given: 'Two plotted points that should be on a line.', find: 'Which point is plotted wrong.', start: 'Test each point with the equation.' },
  'g112-ar': { given: 'An Assertion (A) and a Reason (R) about plotting a line.', find: 'Which option (A, B, C or D) is correct.', start: 'Check A with the equation. Then check R on its own.' },
  'g113-read': { given: 'An equation y = mx + c.', find: 'The gradient or the y-intercept.', start: 'In y = mx + c, m (the number in front of x) is the gradient and c is the y-intercept.' },
  'g113-rearr': { given: 'An equation not written as y = mx + c.', find: 'The gradient or the y-intercept.', start: 'First rearrange it to y = … Then read m and c.' },
  'g113-gradgraph': { given: 'A straight line on a grid.', find: 'Its gradient.', start: 'Pick two points on the line. Gradient = up ÷ across (going down means negative).' },
  'g113-intgraph': { given: 'A straight line on a grid.', find: 'Its y-intercept.', start: 'Look where the line crosses the y-axis (the upright axis).' },
  'g113-build': { given: 'A gradient and a y-intercept.', find: 'The equation of the line.', start: 'Put them into y = mx + c.' },
  'g113-twopts': { given: 'Two points on a line.', find: 'The equation of the line.', start: 'Gradient = change in y ÷ change in x. Then use one point to find c.' },
  'g113-parallel': { given: 'An equation and four other equations.', find: 'The line that is parallel to it.', start: 'Parallel lines have the SAME gradient (number in front of x).' },
  'g113-steepest': { given: 'Some equations.', find: 'The steepest line.', start: 'Look at the gradient only. Ignore the + c. Bigger number (ignoring the sign) means steeper.' },
  'g113-updown': { given: 'A sentence about a line going up or down.', find: 'Whether it is True or False.', start: 'Positive gradient: up from left to right. Negative gradient: down.' },
  'g113-match': { given: 'A graph with some lines.', find: 'The line that matches the equation.', start: 'Check the y-intercept first, then the gradient.' },
  'g113-ar': { given: 'An Assertion (A) and a Reason (R) about gradient or intercept.', find: 'Which option (A, B, C or D) is correct.', start: 'Rearrange to y = mx + c if needed, then check A. Then check R.' },
  'g114-conv': { given: 'A conversion graph (for example, kilometres and miles).', find: 'The converted amount.', start: 'Find the value on one axis, go to the line, then read the other axis.' },
  'g114-proportion': { given: 'A sentence about whether a graph shows direct proportion.', find: 'Whether it is True or False.', start: 'Direct proportion: a straight line that goes through (0, 0).' },
  'g114-plan': { given: 'A real-life graph of cost or amount.', find: 'A value you read from the graph.', start: 'Read the axis labels first so you know what each axis means.' },
  'g114-dt': { given: 'A distance–time graph.', find: 'A distance, a time or a speed.', start: 'Flat part means stopped. Speed = distance ÷ time.' },
  'g114-predict': { given: 'A real-life rule that grows steadily.', find: 'The value at a later time.', start: 'Use the rule, or continue the line on the graph.' },
  'g114-empty': { given: 'Something that goes down steadily, like a tank emptying.', find: 'When it becomes zero.', start: 'Start amount ÷ how much it drops each time.' },
  'g114-compare': { given: 'Two real-life rules (like two phone plans).', find: 'Where they cost the same, or which is cheaper.', start: 'Make a table for both and see where they are equal.' },
  'g114-meaning': { given: 'A real-life graph and its equation.', find: 'What the gradient or intercept means in the story.', start: 'Intercept = the starting value. Gradient = how much it changes for each 1 unit.' },
  'g114-ar': { given: 'An Assertion (A) and a Reason (R) about a real-life graph.', find: 'Which option (A, B, C or D) is correct.', start: 'Check A using the graph or rule. Then check R on its own.' },

  // ---------- Marathi grammar ----------
  ...MR_GEN_EXPLAIN,
};

/** What the topic is about, in one simple sentence (used when a question has no recipe of its own). */
const TOPIC_CONTEXT: Record<string, string> = {
  'm8-u9-1': 'This question is about a **sequence**: a list of numbers that follows a pattern.',
  'm8-u9-2': 'This question is about finding the **rule** behind a sequence.',
  'm8-u9-3': 'This question uses the **nth term**: a rule with the letter n that gives the number at any position.',
  'm8-u9-4': 'This question is about a **function**: a rule that turns an input into an output.',
  'm8-u10-1': 'This question is about **percentages**: "per cent" means "out of 100".',
  'm8-u10-2': 'This question is about using a **multiplier** to change an amount by a percentage.',
  'm8-u11-1': 'This question is about a **function**: a rule like y = 2x + 1 that turns x into y.',
  'm8-u11-2': 'This question is about **plotting a graph**: points (x, y) of a function on a grid make a straight line.',
  'm8-u11-3': 'This question is about **gradient** (steepness) and **y-intercept** (where the line crosses the y-axis) in y = mx + c.',
  'm8-u11-4': 'This question is about reading **real-life graphs**, like conversion graphs and distance–time graphs.',
  'sc8-c4-1': 'This question is about **food chains and webs** and how desert organisms are **adapted**.',
  'sc8-c4-2': 'This question is about **ecosystems**: habitats, populations, communities and biotic/abiotic factors.',
  'sc8-c4-3': 'This question is about **invasive species**: organisms brought into a new place that spread and cause harm.',
  'sc8-c4-4': 'This question is about **bioaccumulation**: poisons building up along a food chain.',
  'sc8-c6-1': 'This question is about **reflection**: light bouncing off a mirror (angle of incidence = angle of reflection).',
  'sc8-c6-2': 'This question is about **refraction**: light bending when it goes into a different material.',
  'sc8-c6-3': 'This question is about **dispersion**: a prism or raindrops splitting white light into colours.',
  'sc8-c6-4': 'This question is about **coloured light**: mixing lights, filters and coloured objects.',
  'sc8-c6-5': 'This question is about **galaxies** and **light-years**.',
  'ss7-c1-1': 'This question is about what **agriculture** is and how farming began in India.',
  'ss7-c1-2': 'This question is about **climate, the two monsoons** and the crop seasons **kharif, rabi and zaid**.',
  'ss7-c1-3': 'This question is about the **soils of India** and how to look after them.',
  'ss7-c1-4': 'This question is about **irrigation** (how crops get water) and **seeds**.',
  'ss7-c1-5': 'This question is about **traditional, modern and sustainable** farming.',
  'ss7-c2-1': 'This question is about **land and sea neighbours** of India.',
  'ss7-c2-2': 'This question is about India\'s links with **China, Pakistan and Bangladesh**.',
  'ss7-c2-3': 'This question is about India\'s links with **Nepal, Bhutan, Myanmar and Afghanistan**.',
  'ss7-c2-4': 'This question is about India\'s links with **Sri Lanka and the Maldives**.',
  'ss7-c2-5': 'This question is about our **wider sea neighbours**, from Thailand to Oman.',
  'ss7-c3-1': 'This question is about King **Harsha** and the traveller **Xuanzang**.',
  'ss7-c3-2': 'This question is about the **three powers** that fought for Kannauj, and Kashmir.',
  'ss7-c3-3': 'This question is about the kingdoms of the **Deccan and the south**.',
  'ss7-c3-4': 'This question is about **how people lived**: rule, trade, society, religion and science.',
  'ss7-c3-5': 'This question is about the **Hunas** and the **Arabs**.',
  'ss7-c6-1': 'This question is about the difference between a **state** and a **government**.',
  'ss7-c6-2': 'This question is about **democracy**, **republic** and protecting rights.',
  'ss7-c6-3': 'This question is about the three organs: **legislature, executive, judiciary**.',
  'ss7-c6-4': 'This question is about how **citizens and the government** work together.',
  'ss7-c6-5': 'This question is about the **three levels** of government and sharing power.',
  'sc8-c6-6': 'This question is about **asteroids, meteors and meteorites**, and what happens when big rocks hit the Earth.',
  'm8-p3': 'This question is about the angles of **quadrilaterals** (4-sided shapes) and **tessellating** (fitting shapes together with no gaps).',
  'skills-ar': 'This is an **Assertion & Reasoning** question.',
};

/** Used for bank and own questions, based on the question type. */
function byType(q: Question): Explain {
  switch (q.type) {
    case 'ar':
      return {
        given: 'Two sentences: an **Assertion (A)** and a **Reason (R)**.',
        find: 'Which option (A, B, C or D) correctly describes them.',
        start: 'Step 1: Is A true? Step 2: Is R true (on its own)? Step 3: If both are true, read "A because R". Does R really explain A?',
      };
    case 'match':
      return {
        given: 'Two lists (गट अ and गट ब). Each item on the left has one partner on the right.',
        find: 'The correct partner for every item on the left.',
        start: 'Start with the pair you are surest about. Then fewer choices are left for the hard ones.',
      };
    case 'write':
      return {
        given: 'A question to answer in your own words.',
        find: 'A short answer, written in your notebook.',
        start: 'Find the part of the lesson that talks about this. Use words from the question to start your answer.',
      };
    case 'tf':
      return {
        given: 'A sentence that might be true or false.',
        find: 'Whether the sentence is **True** or **False**.',
        start: 'Test it with real numbers. If you find even one case where it does not work, it is False.',
      };
    case 'mcq':
      return {
        given: 'A question and some answer choices.',
        find: 'The **one** correct choice.',
        start: 'Try to work out the answer yourself first, then look for it in the choices. You can also test each choice.',
      };
    case 'input': {
      const k = q.answer.kind;
      return {
        given: 'The facts written in the question. Underline the numbers you are given.',
        find:
          k === 'numbers' ? 'A **list of numbers**.'
          : k === 'expr' ? `A **rule** using the letter ${q.answer.variable}.`
          : 'A **number**.',
        start: 'Read the last sentence again: it tells you exactly what to find. Then look for the facts you need.',
      };
    }
  }
}

/** How her answer should look when she types or chooses it. */
export function answerShape(q: Question): string {
  switch (q.type) {
    case 'ar':
      return 'Choose one of A, B, C or D.';
    case 'tf':
      return `Choose ${tfLabel(q, true)} or ${tfLabel(q, false)}.`;
    case 'match':
      return 'Tap an item on the left, then its partner on the right. Do this for every pair, then tap Check.';
    case 'write':
      return `Write the answer${isMarathi(q) ? ' in Marathi' : isHindi(q) ? ' in Hindi' : ''} in your notebook. Then tap "Show model answer", compare, and mark yourself honestly.`;
    case 'mcq':
      return 'Choose one of the options.';
    case 'input': {
      const a = q.answer;
      const unit = q.prefix || q.suffix ? ` (the ${[q.prefix, q.suffix].filter(Boolean).join(' / ')} is already in the box)` : '';
      if (a.kind === 'numbers') return `Type the numbers in order with commas between them, like 5, 8, 11, 14${unit}.`;
      if (a.kind === 'expr') return `Type a rule using ${a.variable}, like 3${a.variable} + 2 or 20 − 4${a.variable}.`;
      if (a.kind === 'text') return isHindi(q) ? 'Type a word or short answer in Hindi (हिंदी). Small marks like ँ/ं and the nukta dot do not matter.' : 'Type a word or short answer.';
      return `Type just the number${unit}. Negative numbers start with −, decimals use a point (2.5).`;
    }
  }
}

export function genIdOf(q: Question): string | null {
  const m = /^gen:(.+):(\d+)$/.exec(q.id);
  return m ? m[1] : null;
}

export function explainFor(q: Question): Explain & { context?: string } {
  const gid = genIdOf(q);
  const own = gid ? GEN_EXPLAIN[gid] : undefined;
  if (isMarathi(q)) {
    const mr = own ?? marathiExplain(q);
    return { ...(mr ?? byType(q)), context: MR_TOPIC_CONTEXT[q.topicId] };
  }
  if (isHindi(q)) return { ...(own ?? byType(q)), context: HI_TOPIC_CONTEXT[q.topicId] };
  return { ...(own ?? byType(q)), context: own ? undefined : TOPIC_CONTEXT[q.topicId] };
}

/** Words she may not know, with a simple meaning. Shown when they appear in the question. */
export const GLOSSARY: { word: string; match: RegExp; meaning: string }[] = [
  { word: 'gradient', match: /gradient/i, meaning: 'How steep a line is: how much y goes up when x goes up by 1. In y = 3x + 2 the gradient is 3.' },
  { word: 'y-intercept', match: /intercept/i, meaning: 'Where the line crosses the y-axis. In y = 3x + 2 it is 2, at the point (0, 2).' },
  { word: 'parallel', match: /parallel/i, meaning: 'Lines that never meet, like railway tracks. They have the same gradient.' },
  { word: 'coordinates', match: /coordinates?/i, meaning: 'A pair (x, y) giving a point: x across first, then y up.' },
  { word: 'direct proportion', match: /proportion/i, meaning: 'When one amount doubles, so does the other. Its graph is a straight line through (0, 0).' },
  { word: 'sequence', match: /sequence/i, meaning: 'A list of numbers that follows a pattern, like 2, 4, 6, 8, …' },
  { word: 'term', match: /\bterms?\b/i, meaning: 'One number in a sequence. In 2, 4, 6, … the 1st term is 2, the 2nd term is 4.' },
  { word: 'term-to-term rule', match: /term-to-term/i, meaning: 'What you do to one term to get the NEXT term. For 2, 4, 6, … it is "add 2".' },
  { word: 'position-to-term rule', match: /position-to-term/i, meaning: 'A rule that uses the position (1st, 2nd, 3rd…) to get the term directly. Example: term = 2 × position.' },
  { word: 'position', match: /\bposition\b/i, meaning: 'Where a term is in the list: 1st, 2nd, 3rd, …' },
  { word: 'nth term', match: /\bnth\b/i, meaning: 'A rule using n (the position) to find any term. If the nth term is 2n + 1, the 5th term is 2 × 5 + 1 = 11.' },
  { word: 'linear', match: /\blinear\b/i, meaning: 'Goes up or down by the SAME amount every time, like 3, 7, 11, 15 (always +4).' },
  { word: 'difference', match: /difference/i, meaning: 'How much the numbers change by from one term to the next.' },
  { word: 'function', match: /function/i, meaning: 'A rule that turns an input into an output. Example: "multiply by 2, then add 1".' },
  { word: 'input / output', match: /\b(input|output)s?\b/i, meaning: 'Input = the number that goes IN. Output = the number that comes OUT after the rule.' },
  { word: 'inverse', match: /inverse/i, meaning: 'The opposite: it undoes the original. The inverse of "× 2 then + 3" is "− 3 then ÷ 2".' },
  { word: 'x → 2x', match: /→/, meaning: 'The arrow means "turns into". x → 2x means "the input becomes 2 times the input".' },
  { word: 'percentage', match: /percent|%/i, meaning: '"Per cent" means "out of 100". 25% = 25 out of 100 = 0.25.' },
  { word: 'increase / decrease', match: /increase|decrease/i, meaning: 'Increase = goes up (bigger). Decrease = goes down (smaller).' },
  { word: 'multiplier', match: /multiplier/i, meaning: 'One number you multiply by to make a percentage change. +10% → × 1.1, −10% → × 0.9.' },
  { word: 'discount / off', match: /discount|\boff\b|sale/i, meaning: 'Money taken off the price. "20% off" means you pay 20% less.' },
  { word: 'original price', match: /original/i, meaning: 'The price BEFORE any change.' },
  { word: 'GST', match: /\bGST\b/, meaning: 'A tax added on top of the price in India.' },
  { word: 'quadrilateral', match: /quadrilateral/i, meaning: 'Any flat shape with 4 straight sides. Its angles add up to 360°.' },
  { word: 'tessellate', match: /tessellat/i, meaning: 'Shapes fit together with no gaps and no overlaps, like floor tiles.' },
  { word: 'adjacent', match: /adjacent/i, meaning: 'Next to each other.' },
  { word: 'parallelogram', match: /parallelogram/i, meaning: 'A quadrilateral with two pairs of parallel sides. Angles next to each other add up to 180°.' },
  { word: 'assertion / reason', match: /\b(assertion|reason)\b/i, meaning: 'Assertion = a statement. Reason = a statement that might explain it.' },
];

export function wordsIn(text: string) {
  return GLOSSARY.filter((g) => g.match.test(text));
}
