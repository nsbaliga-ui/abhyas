import type { Card, Generator, LessonBlock, Question } from '../../types';
import { mcq4 } from '../science8/scikit';
import { stack, table } from '../social7/figs';
import { bank, fib, fibGen, matchGen, mc, mcGen, mt, no, oddGen, pairGen, recipe, tfGen, wr, yes, type Pair } from './kit';

// Unit 5 — Nurture Nature. The stories and the poem are retold in our own words; she reads the full texts in her book.
// "My Brother Bert" (Ted Hughes) is still under copyright, so only a few words of it are quoted.

const T = (n: number) => `en7-u5-${n}`;

// ============================== WORD LISTS ==============================

const WORDS1: Pair[] = [
  ['fire line', 'a strip of land cleared to stop a fire'], ['furnaces', '(here) the two big fires'], ['speckled', 'with small patches of light'],
  ['upwind', 'in the direction the wind comes from'], ['smart', '(of eyes) sting, hurt'], ['hind', 'a female deer'], ['fawn', 'a baby deer'],
  ['frisky', 'playful'], ['nipping', 'giving small sharp bites'], ['turned on him', 'suddenly attacked him'], ['panting', 'breathing fast and hard'],
  ['boulders', 'large rocks'], ['blundering shove', 'a clumsy, unplanned push'], ['shovelled', 'pushed with great force'],
  ['heeled over', 'tilted far to one side'], ['savage', 'wild and violent'], ['tepid', 'slightly warm'],
];

const WORDS4: Pair[] = [
  ['intricate', 'complicated'], ['self-effacing', 'modest, not drawing attention'], ['weird-looking', 'strange in appearance'],
  ['bulbous', 'round and swollen'], ['unassuming', 'shy, modest'], ['bluebottles', 'a kind of fly'], ['impeccable', 'perfect, well-mannered'],
  ['enraptured', 'delighted, thrilled'], ['manoeuvred', 'moved skilfully and carefully'], ['dawdling', 'doing something too slowly'],
  ['surreptitiously', 'secretly'], ['oblivious', 'totally unaware'], ['impending', 'about to happen (something bad)'], ['glibly', 'smoothly, without careful thought'],
  ['hoisted', 'raised, lifted'], ['scuttled', 'ran with quick short steps'], ['confetti', 'small bits of coloured paper thrown at celebrations'],
  ['bewildered', 'confused, puzzled'], ['chaos', 'complete confusion'], ['pandemonium', 'wild and noisy confusion'], ['mystified', 'completely puzzled'],
  ['imploring', 'begging'], ['impassioned', 'full of strong feeling'], ['quashed', 'rejected, not allowed'], ['prudent', 'wise, sensible'],
  ['siesta', 'an afternoon nap'], ['phobia', 'a strong fear'], ['repercussion', 'a result of an action (often bad)'],
];

const WORDS8: Pair[] = [
  ['appalling', 'very bad, shocking'], ['aardvark', 'an African animal with a long nose that eats insects'], ['pangolin', 'a scaly animal that eats ants with a sticky tongue'],
  ['ocelot', 'a wild cat with spots, from America'], ['dingo', 'a wild Australian dog'], ['rumpus', 'a lot of noise and fuss'],
  ['bandicoot', 'a small Australian animal with a long nose and tail'], ['caper', 'to jump about playfully'],
];

// ============================== LESSONS ==============================

export const lessons: Record<string, LessonBlock[]> = {
  // ---------------------------------------------------------------- 5.1
  [T(1)]: [
    { type: 'text', text: '**The story at a glance**\n- **Writer:** Norah Burke\n- **Place:** a forest on fire (in India)\n- **Main characters:** a **hind** (mother deer) and her newborn **fawn**\n- **Big idea:** a mother’s **love and instinct** to protect her baby, even in great danger.\n\nRead the full story in your book (pages 102–104).' },
    { type: 'text', text: '**Unit 5 opener: the 4 Rs**\n- **Reduce** the waste we make\n- **Reuse** things\n- **Recycle** what can be made into something new\n- **Rot**: turn plant and food waste into **compost** for plants' },
    { type: 'figure', svg: stack([
      ['1. The fire', 'A forest fire spreads fast. Forest Department men see the smoke and act.', '#be123c'],
      ['2. The counter-fire', 'On a FIRE LINE (a cleared strip), the men light a counter-fire. When two fires meet, nothing is left to burn, so both go out.', '#b45309'],
      ['3. The hind', 'A spotted deer rests alone, away from the herd, because she has just given birth to a fawn.', '#059669'],
      ['4. The warning', 'She smells smoke; her eyes sting; she sneezes and stamps in warning. The wind changes.', '#0284c7'],
      ['5. The escape', 'The fawn is weak and wobbly and keeps lying down. She bites and nips him to make him move. He is now scared of HER.', '#4f46e5'],
      ['6. Trapped', 'Smoke ahead and fire behind: they are caught between the two fires.', '#7c3aed'],
      ['7. The pool', 'A dry river-bed with a deep pool! She shoves the fawn down the bank, then pushes him to the water’s edge.', '#0f766e'],
      ['8. Safe', 'A burning tree falls into the pool with a hiss. At last the fires die down. They rest, drink the warm water, then rejoin the herd.', '#16a34a'],
    ]), caption: 'The story, step by step' },
    { type: 'text', text: '**Why was the mother so rough?**\n- The fawn was **newborn**: weak, slow, and he did not understand the danger.\n- If he lay down, the fire would kill him.\n- Her rough bites were really **love**: they forced him to keep moving.\n\n**Fact box:** some forest fires start **naturally**, when **lightning** strikes dry trees or grass.' },
    { type: 'figure', svg: table(['Word', 'Meaning'], WORDS1.map(([a, b]) => [`**${a}**`, b])), caption: 'Word meanings' },
    { type: 'tip', text: '**Hind** = mother deer. **Fawn** = baby deer. (Fawn is also a light brown colour!)' },
    { type: 'mistake', text: 'The **counter-fire** was lit to **stop** the fire, not to make it bigger. Two fires meet → nothing left to burn → both go out.' },
    { type: 'example', title: 'Exam practice: think and answer', problem: 'How did the hind save her baby?', steps: ['She **noticed the smoke** early and woke the fawn.', 'She **forced him to keep moving** with rough bites when he wanted to lie down.', 'When they were trapped, she found a **pool in the dry river-bed**.', 'She **pushed him down the bank** and to the edge of the water, where the fire could not reach them.'] },
  ],
  // ---------------------------------------------------------------- 5.2
  [T(2)]: [
    { type: 'text', text: '**Active and passive voice**\n- **Active:** the subject **does** the action.\n  *The hind **shovelled** her fawn forward.*\n- **Passive:** the action is **done to** the subject.\n  *The fawn **was shovelled** forward **by** the hind.*\n\nOnly verbs that have an **object** (transitive verbs) can change to passive.' },
    { type: 'figure', svg: table(['Tense', 'Active', 'Passive'], [
      ['Simple present', 'Ravi **writes** a letter.', 'A letter **is written** by Ravi.'],
      ['Simple present (plural)', 'The cat **catches** mice.', 'Mice **are caught** by the cat.'],
      ['Simple past', 'The boy **opened** the window.', 'The window **was opened** by the boy.'],
      ['Simple past (plural)', 'He **fed** the dogs.', 'The dogs **were fed** by him.'],
      ['With can / will', 'People **can eat** salt.', 'Salt **can be eaten** by people.'],
    ]), caption: 'Active → passive' },
    { type: 'text', text: '**How to change active → passive (3 steps)**\n1. The **object** moves to the front and becomes the subject.\n2. Use **is / are / was / were / be** + **past participle** (opened, written, eaten).\n3. The old subject goes to the end after **by** (often you can leave it out).\n\n**Pronouns change too:** he → **him**, she → **her**, they → **them**, I → **me**, we → **us**.' },
    { type: 'text', text: '**When do we use the passive?**\n- When the doer is **unknown**: *My bag **was stolen**.*\n- When the doer is **not important**: *Rice **is grown** in Punjab.*\n- In science and news: *The monument **was restored** last year.*' },
    { type: 'tip', text: '**Is it passive?** Look for **is/are/was/were/be + past participle**, and often **by**.' },
    { type: 'mistake', text: 'Match the helping verb to the **new** subject.\n- *The **dogs** **were** fed* (plural) ✓\n- *The **dog** **was** fed* (singular) ✓\n- *The dogs **was** fed* ✗' },
  ],
  // ---------------------------------------------------------------- 5.3
  [T(3)]: [
    { type: 'figure', svg: table(['Expression', 'Meaning', 'Example'], [
      ['**for dear life**', 'very tightly or fast, out of fear', 'On the roller coaster she held on **for dear life**.'],
      ['**the life and soul of the party**', 'the liveliest, most fun person', 'Mohit is always **the life and soul of the party**.'],
      ['**the light of his/her life**', 'the person someone loves most', 'His daughter was **the light of his life**.'],
      ['**a new lease of life**', 'a fresh start, new energy', 'The new job gave her **a new lease of life**.'],
      ['**risk life and limb**', 'do something very dangerous', 'I **risked life and limb** to get here on time!'],
      ['**the time of your life**', 'a wonderful time', 'She **had the time of her life** at the fair.'],
      ['**scare the life out of**', 'frighten very much', 'That noise **scared the life out of me**!'],
      ['**show signs of life**', 'start moving or becoming active', 'After the rain, the dry plant **showed signs of life**.'],
    ]), caption: 'Expressions with "life"' },
    { type: 'text', text: '**Words in the same semantic field**\nWords that are about the **same subject** belong to one **semantic field** (a word family by meaning).\n- **Winter:** blizzard, fur coat, cold, sweater, snow\n- **Desert:** sand, camel, cactus, oasis, dune\n- **Water:** river, wave, splash, wet, stream\n- **Mountain:** peak, summit, valley, climb, slope\n- **Forest fire:** smoke, flames, sparks, ash, blaze' },
    { type: 'tip', text: 'These expressions are **idioms**: don’t read them word by word. "A new lease of life" has nothing to do with renting a house!' },
    { type: 'mistake', text: '"For dear life" does not mean "for my dear one". It means **holding on very tightly, out of fear**.' },
  ],
  // ---------------------------------------------------------------- 5.4
  [T(4)]: [
    { type: 'text', text: '**The story at a glance**\n- **Writer:** **Gerald Durrell**. This is from his book *My Family and Other Animals*.\n- As a boy he lived with his family in a villa on the Greek island of **Corfu**. He did not go to school; he explored nature and made friends with animals.\n- Later he ran a **zoo** on the island of **Jersey**.\n- **Mood:** funny and lively (**humour**).\n\nRead the full story in your book (pages 109–112).' },
    { type: 'figure', svg: table(['Character', 'Who'], [['**The narrator**', 'Gerry, the young animal lover'], ['**Larry, Leslie**', 'his older brothers'], ['**Margo**', 'his sister'], ['**Mother**', 'his mother'], ['**Roger**', 'the family **dog**'], ['**Lugaretzia**', 'the family’s **maid**']]), caption: 'People (and a dog) in the story' },
    { type: 'text', text: '**The wall and its scorpions**\n- An old, crumbling brick wall around the garden, covered in moss and full of cracks: a "rich hunting ground".\n- Hundreds of small creatures lived in it. The **shyest** and **most dangerous** were the **scorpions**: you hardly saw one unless you looked for it.\n- They looked like **polished chocolate**: flat oval bodies, crab-like claws, and a tail like a string of beads ending in a sting like a **rose-thorn**.\n- If you did nothing silly, they just wanted to **get away and hide**.\n- They ate **bluebottles, grasshoppers, moths** and **lacewing flies**, and sometimes each other!\n- **Fact box:** scorpions **glow under UV light** because of a chemical in their skin.' },
    { type: 'figure', svg: stack([
      ['1. The find', 'Gerry finds a fat female scorpion "wearing a fawn fur coat": a mass of tiny babies on her back. He is thrilled.', '#059669'],
      ['2. The matchbox', 'He puts them in a MATCHBOX and leaves it on the drawing-room mantelpiece so they get air, then goes to lunch… and forgets.', '#0284c7'],
      ['3. Larry opens it', 'Larry picks up the matchbox (to light a cigarette) and opens it. The angry scorpion climbs onto his hand.', '#b45309'],
      ['4. Pandemonium', 'Larry roars and flicks her down the table. Babies scatter like confetti. Leslie leaps up; Margo screams and throws water, which drenches MOTHER.', '#be123c'],
      ['5. Roger', 'Roger the dog thinks the family is being attacked, decides the stranger (Lugaretzia) is to blame, and bites her ankle!', '#7c3aed'],
      ['6. The rescue', 'Leslie wants to kill them all, but Gerry and Mother stop him. Gerry collects the babies with a teaspoon and releases the family on the garden wall.', '#4f46e5'],
      ['7. Results', 'Larry gets a phobia of matchboxes. Lugaretzia limps around in bandages for weeks. Worst of all: Mother decides Gerry needs more EDUCATION.', '#db2777'],
    ]), caption: 'The story, step by step' },
    { type: 'figure', svg: table(['Word', 'Meaning'], WORDS4.map(([a, b]) => [`**${a}**`, b])), caption: 'Word meanings' },
    { type: 'tip', text: 'The ending is a joke: after all that chaos, the "worst" result **for Gerry** is having to study more!' },
    { type: 'mistake', text: 'Margo threw the water at the **scorpion**, but it missed and soaked **Mother**. Roger bit **Lugaretzia**, not the scorpion.' },
  ],
  // ---------------------------------------------------------------- 5.5
  [T(5)]: [
    { type: 'text', text: '**Connectors** join words, phrases or sentences, and also show **how the ideas are related**.\n*However, I placed the matchbox on the mantelpiece, **so that** the scorpions should get air, **and** joined the family.*' },
    { type: 'figure', svg: table(['Idea', 'Connectors', 'Example'], [
      ['**Adding**', 'and, both … and, as well as, also, in addition to, not only … but also, moreover', 'She is **not only** a dancer **but also** a choreographer.'],
      ['**Contrast** (opposite idea)', 'but, however, although, even though, in spite of, despite, on the other hand, nonetheless', '**Although** it rained, we played.'],
      ['**Reason**', 'because, as, since', 'We stayed in **because** it was cold.'],
      ['**Result**', 'so, therefore, so that (purpose)', 'The train was late, **so** we missed the meeting.'],
      ['**Choice**', 'either … or, neither … nor', 'Choose **either** the red shirt **or** the blue one.'],
      ['**Time**', 'once, when, before, after, then', '**Once** you finish your milk, you can play.'],
    ]), caption: 'Kinds of connectors' },
    { type: 'tip', text: '**in spite of / despite** + a noun or -ing word: *despite the rain*, *in spite of having friends*.\n**although / even though** + a full clause: *although it was raining*.' },
    { type: 'mistake', text: 'Pairs stay together: **either … or**, **neither … nor**, **not only … but also**, **both … and**. Don’t mix them (✗ *neither … or*).' },
  ],
  // ---------------------------------------------------------------- 5.6
  [T(6)]: [
    { type: 'figure', svg: table(['', 'Spelling', 'Sound', 'Example'], [
      ['**Homophones**', 'different', '**same**', 'peace / piece, meet / meat, eye / I'],
      ['**Homonyms**', '**same**', '**same**', 'bat (animal) / bat (for cricket)'],
      ['**Homographs**', '**same**', 'different', 'lead (to guide) / lead (a metal)'],
    ]), caption: 'Three kinds of confusing words' },
    { type: 'figure', svg: table(['Homophones', 'Example'], [
      ['whey / way / weigh', 'Little Miss Muffet ate curds and **whey**.'], ['sees / seize / seas', 'He **sees** many things overseas.'],
      ['eye / I / aye', 'He poked his **eye** by accident.'], ['right / write / rite', 'Free speech is my fundamental **right**.'],
      ['site / sight / cite', 'The **site** after the flood was a painful **sight**.'], ['paws / pause', 'The lion **paused** before it pounced.'],
      ['meet / meat', 'Bring the **meat** when we **meet**.'], ['lyre / liar', 'He plays the flute and the **lyre**.'],
    ]), caption: 'Homophones from the book' },
    { type: 'text', text: '**Homonyms** (same spelling, same sound, different meaning)\n- **ring:** jewellery / the sound of a bell\n- **lie:** to rest flat / to say something untrue\n- **bark:** a dog’s sound / the outer layer of a tree\n- **well:** healthy / a deep hole for water\n- **right:** correct / the opposite of left\n\n**Homographs** (same spelling, different sound and meaning)\n- **lead** (leed) = to guide / **lead** (led) = a heavy metal\n- **tear** (tair) = to rip / **tear** (teer) = a drop from the eye\n- **read** (reed) = present / **read** (red) = past\n- **wind** = moving air / **wind** (wynd) = to turn a key\n- **live** (liv) = to be alive / **live** (lyv) = happening now' },
    { type: 'tip', text: 'Homo**phone** = same **sound** (like a tele**phone**). Homo**graph** = same **writing** (like a **graph** you draw).' },
    { type: 'mistake', text: 'Homophones are spelled **differently**. If the spelling is the same, it’s a homonym or a homograph.' },
  ],
  // ---------------------------------------------------------------- 5.7
  [T(7)]: [
    { type: 'text', text: '**Double quotation marks " "** show **direct speech**: the exact words someone said.\n- Margo screamed, **"Look out! They’re coming!"**\n- The end punctuation (**. ! ?**) goes **inside** the closing marks.\n- Put a **comma** after *said* when the speaker comes first: *Maya said, "…"*\n- When the speech comes first, end it with a **comma** inside: *"I can’t wait," said Maya.*' },
    { type: 'text', text: '**Single quotation marks \' \'** are used **inside** direct speech:\n- for a **title** or a group of words: *She said, "I love the poem \'The Road Not Taken\'."*\n- for a **quote within a quote**: *"My teacher said, \'Practice makes perfect\', and I believe that," said Ayaan.*' },
    { type: 'figure', svg: table(['✗ Wrong', '✓ Right'], [
      ['Riya said, "Help me".', 'Riya said, "Help me."'],
      ['The teacher announced "Your test is on Friday."', 'The teacher announced, "Your test is on Friday."'],
      ['She said, "We will watch "Final Destination" this weekend."', 'She said, "We will watch \'Final Destination\' this weekend."'],
      ['"I am tired." said Ravi.', '"I am tired," said Ravi.'],
    ]), caption: 'Common mistakes' },
    { type: 'tip', text: '**Double outside, single inside.** Speech in " ", a title or quote within the speech in \' \'.' },
    { type: 'mistake', text: 'Don’t put a full stop **outside** the closing marks: ✗ *"Help me".* ✓ *"Help me."*' },
  ],
  // ---------------------------------------------------------------- 5.8
  [T(8)]: [
    { type: 'text', text: '**The poem at a glance**\n- **Poet:** **Ted Hughes**\n- **Speaker:** Bert’s brother or sister\n- **Subject:** Bert’s hobby of keeping **pets**, which grows and grows until the house is full of **wild, strange animals**\n- **Mood:** **funny**, full of **exaggeration** and made-up words\n\nRead the poem in your book (pages 120–121).' },
    { type: 'figure', svg: stack([
      ['It began small', 'Bert used to take a MOUSE to school, hidden in his shirt.', '#059669'],
      ['It grew and GREW', 'The speaker whispers: don’t tell anyone! Bert has brought home a gigantic GORILLA.', '#be123c'],
      ['What if…?', 'What if it fights with his grizzly bear? What if the lion under his bed roars?', '#b45309'],
      ['The bedroom zoo', 'Four ostriches lay football-sized eggs in his closet; an aardvark lives in his bottom drawer; pangolins nest behind the wallpaper.', '#0284c7'],
      ['More and more', 'Fifty kinds of bats hang on his hat-stand like old hats; a platypus in a shoebox; an ocelot; a wombat, dingo, gecko and grampus; a bandicoot peeps out of an old boot.', '#4f46e5'],
      ['The worry', 'If they all join in the noise, it would be a dreadful day. And what would the NEIGHBOURS say?', '#7c3aed'],
    ]), caption: 'The poem, part by part' },
    { type: 'text', text: '**Poetic devices**\n- **Imagery:** word pictures that help us **see** the scene: bats hanging on a hat-stand **like old hats**, ostriches laying **football** eggs in a closet, a bandicoot peering from a **battered old boot**.\n- **Humour and exaggeration:** no one could keep a lion under the bed!\n- **Made-up words for fun:** "**iller**" is wrong grammar (the correct forms are **ill, worse, worst**), and "jungle-cattypus" is invented to rhyme with "platypus".\n- **Rhyme:** pairs of lines rhyme (shirt / hirt-, bear / scare…).' },
    { type: 'figure', svg: table(['Animal', 'Where it is / what it does'], [['Gorilla', 'gigantic; might quarrel with the grizzly bear'], ['Lion', 'under the bed'], ['Ostriches', 'lay football eggs in the bedroom closet'], ['Aardvark', 'in his bottom drawer'], ['Pangolins', 'caper out of nests behind the wallpaper'], ['Bats', 'fifty sorts, hang on the hat-stand like old hats'], ['Platypus', 'jumps out of a shoebox'], ['Bandicoot', 'peers from a battered old boot']]), caption: 'Imagery: Bert’s animals' },
    { type: 'figure', svg: table(['Word', 'Meaning'], WORDS8.map(([a, b]) => [`**${a}**`, b])), caption: 'Word meanings' },
    { type: 'text', text: '**Think about it: wild animals as pets**\n- Pet owners must give **food, space, safety** and care, and think of **neighbours**.\n- **Wild animals** need their natural homes. They can be dangerous, noisy and unhappy in a house.\n- So it is **not wise** to keep wild animals as pets.' },
    { type: 'tip', text: 'The first pet was the smallest (a **mouse**); the biggest is the **gorilla**. The poem grows just like Bert’s hobby!' },
    { type: 'mistake', text: '"Iller" is **not** a real word. The poet uses it on purpose for fun. In your exam write **ill → worse → worst**.' },
  ],
  // ---------------------------------------------------------------- 5.9
  [T(9)]: [
    { type: 'text', text: '**Encouraging others**\nA word of encouragement at the right time helps people do better.\n- "That’s a good effort."\n- "That’s a real improvement."\n- "Keep up the good work."\n- "You can do it!"\n- "Don’t give up. I believe in you."' },
    { type: 'text', text: '**Debate**\n- A **debate** is held between **two teams** on one topic (the **motion**).\n- One side speaks **for** the motion (**affirmative**); the other speaks **against** it (**negative**) and **refutes** (argues against) it.\n- Speakers take turns: affirmative, negative, affirmative, negative…\n- Present your points **clearly and logically**; your tone should **convince the judges**.\n- Refute **politely**: no shouting or waving your hands.\n- **Criticise the idea, never the person.**\n\n**Sample topics:** Fields are more important than factories. Books are better than screens. Animals should not be kept in zoos.' },
    { type: 'text', text: '**Pronunciation: consonant clusters (revision)**\nSay every consonant sound clearly: **thr**ift, **sp**end, i**nstr**ument, bri**nk**, **str**e**ngth**, **thr**ough, wi**dth**.' },
    { type: 'tip', text: 'Encourage = **praise the effort** + **give hope**.' },
    { type: 'mistake', text: 'In a debate, "You are stupid" attacks the **person**. Say instead: "I disagree with this point because…"' },
  ],
  // ---------------------------------------------------------------- 5.10
  [T(10)]: [
    { type: 'text', text: '**What is an article?**\nA piece of writing that shares your **thoughts on a topic**, in a **logical** order, in **clear paragraphs**. It is written for a magazine, newspaper or school magazine.' },
    { type: 'figure', svg: stack([
      ['1. Heading (title)', 'short and catchy', '#4f46e5'],
      ['2. Byline', 'By: your name', '#0284c7'],
      ['3. Introduction (para 1)', 'start with a striking slogan, a question, an amazing fact or a figure', '#059669'],
      ['4. Content (paras 2 and 3)', 'one new point in each paragraph; use connectors (however, therefore, although, in order to)', '#b45309'],
      ['5. Conclusion (para 4)', 'sum up and give solutions or a message', '#be123c'],
    ]), caption: 'Format of an article' },
    { type: 'example', title: 'Sample opening and plan', problem: 'Write an article on "The Secret Life of Ants".', steps: [
      '**Heading:** Tiny Workers, Giant Teamwork',
      '**Byline:** By Riya Sharma, Class 7',
      '**Introduction:** Did you know an ant can carry about 20 times its own weight? Imagine you lifting a car!',
      '**Para 2:** ant colonies: a queen, workers and soldiers, each with a job.',
      '**Para 3:** how they talk using smells, find food and build nests. However, they also protect the soil and help plants.',
      '**Conclusion:** next time you see a line of ants, don’t step on it: watch and learn about teamwork.',
    ] },
    { type: 'tip', text: 'Remember **H-B-I-C-C**: **H**eading, **B**yline, **I**ntroduction, **C**ontent, **C**onclusion.' },
    { type: 'mistake', text: 'An article has **no** "Dear Sir" and **no** "Yours sincerely": that is a letter. It has a **heading** and a **byline**.' },
  ],
};

// ============================== RECIPE DATA ==============================

// ---- passive voice: [doer, doer as object, present (he/she form), past, past participle, object, object is plural?]
type PV = [string, string, string, string, string, string, boolean];
const PASSIVE: PV[] = [
  ['The boy', 'the boy', 'opens', 'opened', 'opened', 'the window', false],
  ['Ravi', 'Ravi', 'writes', 'wrote', 'written', 'a letter', false],
  ['The hind', 'the hind', 'pushes', 'pushed', 'pushed', 'her fawn', false],
  ['The farmer', 'the farmer', 'grows', 'grew', 'grown', 'the rice', false],
  ['She', 'her', 'cleans', 'cleaned', 'cleaned', 'the room', false],
  ['He', 'him', 'feeds', 'fed', 'fed', 'the dogs', true],
  ['The cat', 'the cat', 'catches', 'caught', 'caught', 'the mice', true],
  ['Mother', 'Mother', 'cooks', 'cooked', 'cooked', 'the food', false],
  ['The teacher', 'the teacher', 'checks', 'checked', 'checked', 'the notebooks', true],
  ['Larry', 'Larry', 'opens', 'opened', 'opened', 'the matchbox', false],
  ['Margo', 'Margo', 'throws', 'threw', 'thrown', 'the glass of water', false],
  ['Roger', 'Roger', 'bites', 'bit', 'bitten', 'the maid', false],
  ['The wind', 'the wind', 'spreads', 'spread', 'spread', 'the fire', false],
  ['The coach', 'the coach', 'trains', 'trained', 'trained', 'the players', true],
  ['Arif', 'Arif', 'kicks', 'kicked', 'kicked', 'the ball', false],
  ['The girl', 'the girl', 'draws', 'drew', 'drawn', 'the pictures', true],
  ['The principal', 'the principal', 'gives', 'gave', 'given', 'the prizes', true],
  ['The baker', 'the baker', 'bakes', 'baked', 'baked', 'the cakes', true],
  ['Grandfather', 'Grandfather', 'tells', 'told', 'told', 'the story', false],
  ['The guard', 'the guard', 'catches', 'caught', 'caught', 'the thief', false],
];
const capF = (s: string) => s[0].toUpperCase() + s.slice(1);

/** Active and passive forms of one row, in the past or present. */
function voices(p: PV, past: boolean) {
  const [doer, doerObj, pres, pst, pp, obj, plural] = p;
  const be = past ? (plural ? 'were' : 'was') : (plural ? 'are' : 'is');
  const wrongBe = past ? (plural ? 'was' : 'were') : (plural ? 'is' : 'are');
  const otherTense = past ? (plural ? 'are' : 'is') : (plural ? 'were' : 'was');
  const active = `${doer} ${past ? pst : pres} ${obj}.`;
  const passive = `${capF(obj)} ${be} ${pp} by ${doerObj}.`;
  const wrong = [
    `${capF(obj)} ${wrongBe} ${pp} by ${doerObj}.`,
    `${capF(obj)} ${otherTense} ${pp} by ${doerObj}.`,
    `${doer} ${be === 'are' || be === 'were' ? (past ? 'was' : 'is') : be} ${pp} by ${obj}.`,
    ...(pst !== pp ? [`${capF(obj)} ${be} ${pst} by ${doerObj}.`] : [`${capF(obj)} ${be} ${pres} by ${doerObj}.`]),
  ];
  return { active, passive, wrong, be, pp };
}

const VOICE_SENT: [string, string, string][] = [
  ['The window was opened by the boy.', 'Passive', '"was opened" + "by".'],
  ['The boy opened the window.', 'Active', 'The subject (the boy) does the action.'],
  ['Rice is grown in Punjab.', 'Passive', '"is grown": the rice does not grow itself here, someone grows it.'],
  ['The hind shovelled her fawn forward.', 'Active', 'The hind does the action.'],
  ['The fawn was shovelled forward by the hind.', 'Passive', '"was shovelled" + "by".'],
  ['Salt can be eaten by humans.', 'Passive', '"can be eaten".'],
  ['Larry opened the matchbox.', 'Active', 'Larry does the action.'],
  ['The scorpions were released on the wall.', 'Passive', '"were released".'],
  ['Margo threw a glass of water.', 'Active', 'Margo does the action.'],
  ['The monument was restored last year.', 'Passive', '"was restored".'],
  ['The use of recycled paper is encouraged in schools.', 'Passive', '"is encouraged".'],
  ['Roger bit Lugaretzia in the ankle.', 'Active', 'Roger does the action.'],
  ['Soyabean is called "yellow pearl" by the Chinese.', 'Passive', '"is called" + "by".'],
  ['The children planted ten trees.', 'Active', 'The children do the action.'],
];

const LIFE: Pair[] = [
  ['for dear life', 'very tightly, out of fear'], ['the life and soul of the party', 'the liveliest, most fun person'], ['the light of his life', 'the person he loves most'],
  ['a new lease of life', 'a fresh start, new energy'], ['risk life and limb', 'do something very dangerous'], ['the time of her life', 'a wonderful time'],
  ['scare the life out of me', 'frighten me very much'], ['show signs of life', 'start to move or become active'],
];
const LIFE_FILL: [string, string, string[], string][] = [
  ['On the roller coaster, Ethel hung on to her seat ____.', 'for dear life', ['for the time of her life', 'as the light of her life', 'with signs of life'], 'She was terrified, so she held on tightly.'],
  ['Mohit tells jokes and makes everyone laugh. He is always ____.', 'the life and soul of the party', ['the light of his life', 'for dear life', 'risking life and limb'], 'The most fun person at a party.'],
  ['From the moment she was born, the baby was ____.', 'the light of his life', ['the life and soul of the party', 'for dear life', 'a new lease of life'], 'The person he loves most.'],
  ['After the operation, Grandpa got ____ and started walking again.', 'a new lease of life', ['the light of his life', 'for dear life', 'the life and soul of the party'], 'A fresh start, new energy.'],
  ['I ____ to get here on time, and now the meeting is cancelled!', 'risked life and limb', ['had the time of my life', 'was the light of my life', 'showed signs of life'], 'Did something dangerous.'],
  ['Sana went to the fair and ____.', 'had the time of her life', ['risked life and limb', 'held on for dear life', 'was the light of his life'], 'A wonderful time.'],
  ['The loud bang ____ me!', 'scared the life out of', ['gave a new lease of life to', 'was the light of', 'had the time of'], 'Frightened very much.'],
];
const FIELD: Pair[] = [
  ['blizzard', 'winter'], ['sweater', 'winter'], ['snowman', 'winter'], ['fur coat', 'winter'],
  ['camel', 'desert'], ['cactus', 'desert'], ['oasis', 'desert'], ['sand dune', 'desert'],
  ['wave', 'sea'], ['shell', 'sea'], ['tide', 'sea'], ['coral', 'sea'],
  ['peak', 'mountain'], ['summit', 'mountain'], ['valley', 'mountain'],
  ['smoke', 'forest fire'], ['flames', 'forest fire'], ['ash', 'forest fire'], ['sparks', 'forest fire'],
];

const CONNECT: [string, string, string[], string][] = [
  ['I have never visited Australia ____ having many friends there.', 'in spite of', ['even though', 'because', 'so'], '"in spite of" + -ing word (having).'],
  ['____ you have finished your milk, you can go out to play.', 'Once', ['Moreover', 'Although', 'Despite'], '"Once" = as soon as (time).'],
  ['I want ice cream. ____, I am afraid I will catch a cold.', 'On the other hand', ['Similarly', 'Because', 'And so'], 'A contrasting thought.'],
  ['We had a lovely holiday, ____ you trying to ruin it.', 'despite', ['nonetheless', 'although', 'because'], '"despite" + noun/-ing.'],
  ['You have to choose ____ the red shirt or the blue one.', 'either', ['neither', 'both', 'not only'], 'either … or.'],
  ['The train was delayed, ____ we missed the meeting.', 'so', ['because', 'although', 'but'], 'Result: so.'],
  ['She is a good dancer, ____ a better singer.', 'but', ['so', 'because', 'and so'], 'Contrast.'],
  ['He is ____ a dancer and a choreographer.', 'both', ['either', 'neither', 'not'], 'both … and.'],
  ['She is not only clever ____ hard-working.', 'but also', ['and also not', 'or', 'nor'], 'not only … but also.'],
  ['____ it was raining, we went for a walk.', 'Although', ['Because', 'So', 'Despite'], 'Although + a full clause.'],
  ['We stayed indoors ____ it was very cold.', 'because', ['although', 'but', 'so'], 'Reason: because.'],
  ['He neither called ____ wrote to me.', 'nor', ['or', 'and', 'but'], 'neither … nor.'],
  ['The hind pushed the fawn into the pool ____ he would be safe.', 'so that', ['although', 'despite', 'but'], 'Purpose: so that.'],
  ['____ being tired, she finished her homework.', 'Despite', ['Although', 'Because', 'So'], 'Despite + -ing.'],
  ['In addition to being a dancer, she is ____ a choreographer.', 'also', ['but', 'or', 'nor'], 'in addition to … also.'],
  ['He was ill. ____, he went to school.', 'However', ['Because', 'So that', 'Either'], 'Contrast at the start of a sentence.'],
];
const CONNECT_KIND: Pair[] = [
  ['and', 'adding'], ['as well as', 'adding'], ['moreover', 'adding'], ['in addition to', 'adding'],
  ['but', 'contrast'], ['however', 'contrast'], ['although', 'contrast'], ['in spite of', 'contrast'], ['despite', 'contrast'],
  ['because', 'reason'], ['since', 'reason'], ['so', 'result'], ['therefore', 'result'],
];

const HOMOPHONE: [string, string, string[], string][] = [
  ['Little Miss Muffet was eating her curds and ____.', 'whey', ['way', 'weigh'], 'whey = the watery part of milk.'],
  ['He ____ many things when he travels overseas.', 'sees', ['seize', 'seas'], 'sees = looks at.'],
  ['He poked his ____ by accident.', 'eye', ['I', 'aye'], 'eye = what we see with.'],
  ['To voice my opinion is my fundamental ____.', 'right', ['write', 'rite'], 'right = something you are allowed.'],
  ['The flooded village was a painful ____.', 'sight', ['site', 'cite'], 'sight = something seen.'],
  ['The building ____ was closed after the flood.', 'site', ['sight', 'cite'], 'site = a place.'],
  ['The lion made a short ____ before it pounced.', 'pause', ['paws'], 'pause = a short stop.'],
  ['Please bring the ____ for the barbecue.', 'meat', ['meet'], 'meat = food from animals.'],
  ['Let us ____ this evening.', 'meet', ['meat'], 'meet = come together.'],
  ['He plays both the flute and the ____.', 'lyre', ['liar'], 'lyre = an old string instrument.'],
  ['The world needs ____, not war.', 'peace', ['piece'], 'peace = no fighting.'],
  ['May I have a ____ of cake?', 'piece', ['peace'], 'piece = a part.'],
  ['Please ____ the gift in pretty paper.', 'wrap', ['rap'], 'wrap = cover.'],
  ['I ____ the answer now!', 'know', ['no'], 'know = understand.'],
  ['A ____ ran out of the burning forest.', 'deer', ['dear'], 'deer = the animal.'],
  ['She wrote a letter to her ____ friend.', 'dear', ['deer'], 'dear = loved.'],
];
const HOMOPHONES = HOMOPHONE;

const HOMONYM: [string, string, string[], string][] = [
  ['She wore a **ring** on her finger.', 'a piece of jewellery', ['the sound of a bell'], 'On a finger → jewellery.'],
  ['I heard the **ring** of the school bell.', 'the sound of a bell', ['a piece of jewellery'], 'A bell → sound.'],
  ['Please **lie** down and rest.', 'to rest flat', ['to say something untrue'], 'Down and rest → recline.'],
  ['Never **lie** to your parents.', 'to say something untrue', ['to rest flat'], 'To parents → untruth.'],
  ['The **bark** of the dog was very loud.', 'the sound a dog makes', ['the outer layer of a tree'], 'Dog → sound.'],
  ['The tree’s **bark** was rough.', 'the outer layer of a tree', ['the sound a dog makes'], 'Tree → outer layer.'],
  ['The **well** is dry in summer.', 'a deep hole for water', ['in good health'], 'Dry → a water hole.'],
  ['I am feeling **well** today.', 'in good health', ['a deep hole for water'], 'Feeling → health.'],
  ['A **bat** flew out of the cave.', 'a flying animal', ['used to hit the ball in cricket'], 'Flew → animal.'],
  ['He hit a six with his new **bat**.', 'used to hit the ball in cricket', ['a flying animal'], 'Hit a six → cricket.'],
  ['Turn **right** at the signal.', 'the opposite of left', ['correct'], 'Turn → direction.'],
  ['Your answer is **right**.', 'correct', ['the opposite of left'], 'Answer → correct.'],
];
const HOMOGRAPH: [string, string, string, string][] = [
  ['Did you ____ the book I gave you? Yes, I ____ it long back.', 'read', 'reed (present) and red (past)', 'read'],
  ['Will you please ____ the way? ____ is a heavy metal.', 'lead', 'leed (guide) and led (metal)', 'lead'],
  ['You must not ____ pages from your notebook. A ____ rolled down her cheek.', 'tear', 'tair (rip) and teer (drop from the eye)', 'tear'],
  ['The ____ blew hard. Please ____ the clock.', 'wind', 'wind (air) and wynd (turn)', 'wind'],
  ['I ____ in Pune. We watched the match ____ on TV.', 'live', 'liv (stay) and lyv (happening now)', 'live'],
  ['Please ____ the door. The shop is ____ to my house.', 'close', 'cloze (shut) and cloce (near)', 'close'],
];

// ---- quotation marks
const SPEECH: [string, string][] = [
  ['Maya', 'I can’t wait for the holidays to begin.'], ['The teacher', 'Your test is on Friday.'], ['Ravi', 'I am tired.'],
  ['Mother', 'Dinner is ready.'], ['Arif', 'The goalkeeper is hurt!'], ['Larry', 'It’s that boy again!'], ['Priya', 'Where is my bag?'],
  ['Leslie', 'Hit them with a book!'], ['The coach', 'Keep up the good work.'], ['Sana', 'Can I come with you?'],
];
const TITLES: [string, string, string][] = [
  ['Ananya', 'Today I read', 'The Gift of the Magi'], ['She', 'I love the poem', 'The Road Not Taken'], ['Rahul', 'We plan to watch', 'Finding Nemo'],
  ['He', 'Please get me the book', 'Charlotte’s Web'], ['Meera', 'My favourite song is', 'Vande Mataram'], ['The librarian', 'Return the book', 'Matilda'],
];

const ANIMALS: Pair[] = [
  ['the gorilla', 'gigantic; might quarrel with the grizzly bear'], ['the lion', 'lives under the bed'], ['the ostriches', 'lay football eggs in the bedroom closet'],
  ['the aardvark', 'comes out of the bottom drawer'], ['the pangolins', 'caper out of nests behind the wallpaper'], ['the bats', 'hang on the hat-stand like old hats'],
  ['the bandicoot', 'peers out of a battered old boot'], ['the mouse', 'went to school in Bert’s shirt'],
];

const ENCOURAGE: [string, string, string[], string][] = [
  ['Your friend’s drawing is much better than last time. What do you say?', '“That’s a real improvement!”', ['“It’s still not great.”', '“Mine is better.”', '“Why bother?”'], 'Praise the progress.'],
  ['Your brother is nervous before a match. What do you say?', '“You can do it! You’ve practised so hard.”', ['“You’ll probably lose.”', '“Don’t play then.”', '“I’m sure you’ll make mistakes.”'], 'Give confidence.'],
  ['A classmate is trying hard but still making mistakes. What do you say?', '“That’s a good effort. Keep going!”', ['“You’re hopeless.”', '“Just give up.”', '“Ha, wrong again!”'], 'Praise the effort.'],
  ['Which phrase is a word of encouragement?', '“Keep up the good work.”', ['“That’s your fault.”', '“I don’t care.”', '“Stop it now.”'], 'It pushes someone to keep doing well.'],
  ['You are nervous on the morning of an exam. What might your teacher say to encourage you?', '“You’ve prepared well. Stay calm and do your best.”', ['“This exam is very hard.”', '“Many students fail this.”', '“Hurry, you are late.”'], 'Calm and confident.'],
];
const DEBATE: [string, boolean, string][] = [
  ['A debate is held between two teams.', true, 'One for, one against the motion.'],
  ['The affirmative side speaks against the motion.', false, 'Affirmative = FOR; negative = against.'],
  ['To refute means to argue against a point.', true, 'You show why the other side is wrong.'],
  ['In a debate it is fine to make fun of the other speaker.', false, 'Criticise the idea, never the person.'],
  ['Shouting helps you win a debate.', false, 'Refute politely; present your points clearly and logically.'],
  ['The topic of a debate is called the motion.', true, 'For or against the motion.'],
  ['Speakers usually take turns: affirmative, negative, affirmative…', true, 'That is the usual order.'],
];

const ARTICLE_TOPICS = [
  'The migration of birds in winter', 'Plants that trap and eat insects', 'The secret life of ants', 'Amazing underwater creatures', 'Why we must follow the 4 Rs: reduce, reuse, recycle, rot', 'How to stop forest fires',
];

// ============================== RECIPES ==============================

export const generators: Generator[] = [
  // 5.1 Fire in the Forest
  matchGen('en5-words1', T(1), 1, 'words from the story', 'Match each word with its meaning.', WORDS1, 'Word', 'Meaning'),
  pairGen('en5-words1q', T(1), 2, 'words from the story', (x) => `What does "${x}" mean?`, WORDS1),
  tfGen('en5-tf1', T(1), 1, 'Fire in the Forest', [
    ['The fire was spreading quickly when the officials noticed it.', true, 'They saw the smoke and went into action.'],
    ['The counter-fire was lit to make the fire larger.', false, 'It was lit to STOP the fire: when two fires meet, both go out.'],
    ['The deer stayed away from the herd because she was injured.', false, 'She had just given birth to her fawn.'],
    ['The deer could smell the smoke before she saw it.', true, 'Her eyes stung and she sneezed.'],
    ['The fawn was strong and ran fast.', false, 'He was newborn, weak and wobbly.'],
    ['They found a pool in a dry river-bed.', true, 'The pool saved them.'],
    ['A burning tree fell into the pool.', true, 'It fell with a hiss and a cloud of steam.'],
    ['After the fire, the hind and fawn rejoined the herd.', true, 'When the fawn was strong enough.'],
    ['Some forest fires start when lightning strikes dry grass.', true, 'From the fact box.'],
  ]),
  mcGen('en5-mc1', T(1), 2, 'Fire in the Forest', [
    ['Why had the hind separated from the herd?', 'She had just given birth to a baby', ['She was hurt in the fire', 'The herd had left her behind', 'She was looking for water'], 'The fawn was newborn.'],
    ['Why did the fawn not obey his mother?', 'He was newborn and did not understand the danger', ['He was angry with her', 'He wanted to play with the fire', 'He was looking for the herd'], 'Weak, slow and tired.'],
    ['Why was the hind stamping her feet?', 'To give a warning about the fire', ['To dance with joy', 'To scare a tiger away', 'To dig for water'], 'She smelt smoke.'],
    ['Why did the hind bite her fawn?', 'To make him keep moving away from the fire', ['Because she was angry with him', 'Because she was hungry', 'To teach him to fight'], 'Rough but loving.'],
    ['Who lit the counter-fire?', 'The Forest Department men', ['The hind', 'The villagers', 'Lightning'], 'Along the fire line.'],
    ['What is a fire line?', 'A strip of land cleared to stop a fire', ['A line of firefighters', 'A row of burning trees', 'A river in the forest'], 'Nothing there to burn.'],
    ['Where did the deer find safety?', 'In a pool in a dry river-bed', ['In a cave', 'On a hill', 'In a village'], 'Among the boulders.'],
    ['What is a hind?', 'A female deer', ['A baby deer', 'A male deer', 'A deer’s tail'], 'Hind = mother; fawn = baby.'],
    ['How did the fawn feel when his mother bit him?', 'Frightened of his mother', ['Happy and playful', 'Brave and strong', 'Angry with the fire'], 'She had "turned on him".'],
  ]),
  fibGen('en5-fib1', T(1), 2, 'Fire in the Forest', [
    ['A baby deer is called a ____.', ['fawn'], 'Fawn is also a light brown colour.'],
    ['A female deer is called a ____.', ['hind', 'doe'], 'The mother in the story.'],
    ['The men lit a ____ along the edge of the fire line.', ['counter-fire', 'counter fire', 'counterfire'], 'Fire to fight fire.'],
    ['The water in the pool was ____, slightly warm.', ['tepid'], 'Warmed by the fires.'],
    ['Large rocks are called ____.', ['boulders'], 'In the river-bed.'],
    ['The 4 Rs are reduce, reuse, recycle and ____.', ['rot'], 'Turning waste into compost.'],
  ]),
  // 5.2 Active and passive
  recipe('en5-to-passive', T(2), 2,
    { given: 'A sentence in the active voice.', find: 'The same sentence in the passive voice.', start: 'Move the object to the front. Use is/are/was/were + past participle. Put the doer after "by".' },
    (r) => {
      const p = r.pick(PASSIVE), past = r.pick([true, false]);
      const v = voices(p, past);
      return mcq4(`Change to the passive voice: "${v.active}"`, v.passive, r.shuffle(v.wrong), ['Is the new subject singular or plural? Is the sentence past or present?'], [`${v.be} + ${v.pp}`, `→ ${v.passive}`]);
    }),
  recipe('en5-to-active', T(2), 2,
    { given: 'A sentence in the passive voice.', find: 'The same sentence in the active voice.', start: 'Who did the action? (Look after "by".) Make that the subject.' },
    (r) => {
      const p = r.pick(PASSIVE), past = r.pick([true, false]);
      const v = voices(p, past);
      const [doer, , pres, pst, pp, obj] = p;
      const wrong = [`${capF(obj)} ${past ? pst : pres} ${p[1]}.`, `${doer} ${past ? pres : pst} ${obj}.`, `${doer} ${past ? 'was' : 'is'} ${pp} ${obj}.`];
      return mcq4(`Change to the active voice: "${v.passive}"`, v.active, wrong, ['The doer comes after "by". Make the doer the subject.'], [`The doer is "${p[1]}".`, `→ ${v.active}`]);
    }),
  recipe('en5-which-voice', T(2), 1,
    { given: 'One sentence.', find: 'Is it in the active or the passive voice?', start: 'Look for is/are/was/were/be + past participle.' },
    (r) => {
      const [s, k, why] = r.pick(VOICE_SENT);
      return mcq4(`Active or passive? "${s}"`, k, [k === 'Active' ? 'Passive' : 'Active'], ['Does the subject DO the action, or is it DONE TO the subject?'], [why, `→ ${k}`]);
    }),
  recipe('en5-be', T(2), 2,
    { given: 'A passive sentence with the helping verb missing.', find: 'is, are, was or were.', start: 'Singular or plural subject? Past or present?' },
    (r) => {
      const p = r.pick(PASSIVE), past = r.pick([true, false]);
      const v = voices(p, past);
      const hint = past ? 'yesterday' : 'every day';
      return mcq4(`Fill in: "${capF(p[5])} ____ ${p[4]} by ${p[1]} ${hint}."`, v.be, ['is', 'are', 'was', 'were'].filter((x) => x !== v.be), ['"yesterday" → past; "every day" → present. Then: one thing or many?'], [`${p[6] ? 'Plural' : 'Singular'} subject, ${past ? 'past' : 'present'} → ${v.be}.`]);
    }),
  // 5.3 Life expressions and semantic fields
  matchGen('en5-life', T(3), 1, 'expressions with "life"', 'Match each expression with its meaning.', LIFE, 'Expression', 'Meaning'),
  mcGen('en5-life-fill', T(3), 2, 'expressions with "life"', LIFE_FILL, 'Read the whole sentence: is the person scared, happy, loved, or in danger?'),
  pairGen('en5-life-q', T(3), 2, 'expressions with "life"', (x) => `What does "${x}" mean?`, LIFE),
  pairGen('en5-field', T(3), 1, 'semantic fields', (x) => `"${x}" belongs to which topic?`, FIELD, 'Picture where you would find it.'),
  oddGen('en5-field-odd', T(3), 2, 'semantic fields', [
    ['a winter word', ['blizzard', 'sweater', 'snowman', 'fur coat'], ['camel', 'cactus', 'sunburn']],
    ['a desert word', ['camel', 'cactus', 'oasis', 'sand dune'], ['iceberg', 'coral', 'snowman']],
    ['a sea word', ['wave', 'shell', 'tide', 'coral'], ['cactus', 'summit', 'sweater']],
    ['a mountain word', ['peak', 'summit', 'valley', 'slope'], ['oasis', 'coral', 'tide']],
  ]),
  // 5.4 The World in a Wall
  matchGen('en5-words4', T(4), 1, 'words from the story', 'Match each word with its meaning.', WORDS4, 'Word', 'Meaning'),
  pairGen('en5-words4q', T(4), 2, 'words from the story', (x) => `What does "${x}" mean?`, WORDS4),
  pairGen('en5-who4', T(4), 1, 'characters in the story', (x) => `Who is ${x}?`, [
    ['Larry', 'the narrator’s brother'], ['Margo', 'the narrator’s sister'], ['Roger', 'the family dog'], ['Lugaretzia', 'the family’s maid'], ['Gerald Durrell', 'the writer (the narrator)'],
  ], 'Brothers: Larry and Leslie. Sister: Margo. Dog: Roger. Maid: Lugaretzia.'),
  tfGen('en5-tf4', T(4), 1, 'The World in a Wall', [
    ['The scorpions were the shyest creatures in the wall.', true, 'You hardly saw one unless you looked for it.'],
    ['The narrator was afraid of scorpions.', false, 'He grew very fond of them.'],
    ['The narrator kept the scorpions in a matchbox.', true, 'On the drawing-room mantelpiece.'],
    ['Larry opened the matchbox on purpose to see the scorpions.', false, 'He did not know they were inside.'],
    ['Margo’s glass of water hit the scorpion.', false, 'It missed and drenched Mother.'],
    ['Roger bit Lugaretzia.', true, 'He thought she was attacking the family.'],
    ['Leslie wanted to kill the scorpions.', true, 'Mother and the narrator stopped him.'],
    ['The narrator released the scorpions on the garden wall.', true, 'He carried them out on a saucer.'],
    ['After this, Larry developed a phobia of matchboxes.', true, 'He opened them very carefully.'],
    ['Scorpions glow under UV light.', true, 'From the fact box.'],
  ]),
  mcGen('en5-mc4', T(4), 2, 'The World in a Wall', [
    ['Why did the narrator call the scorpions "self-effacing"?', 'You could hardly see one unless you looked for it', ['They carried babies on their backs', 'They liked to live outdoors', 'They were happy to play with him'], 'Self-effacing = not drawing attention.'],
    ['Why did the narrator smuggle the scorpions into the house?', 'He wanted to watch the babies grow up', ['He wanted to show them to Mother', 'He wanted to scare Larry', 'He wanted to sell them'], 'To keep in his bedroom.'],
    ['What did the "fawn fur coat" turn out to be?', 'Tiny baby scorpions on the mother’s back', ['Moss from the wall', 'A piece of cloth', 'Dust and sand'], 'A mass of babies clinging to her.'],
    ['Where did the narrator leave the matchbox?', 'On the mantelpiece in the drawing-room', ['In his bedroom drawer', 'On the dining table', 'In the garden'], 'So they would get air.'],
    ['Why did Larry pick up the matchbox?', 'To light a cigarette', ['To find the scorpions', 'To play a trick', 'To throw it away'], 'He did not know what was inside.'],
    ['Why did Roger bite Lugaretzia?', 'He thought the stranger was attacking the family', ['She stepped on his tail', 'She took his food', 'She hit him with a book'], 'She was the only stranger in the room.'],
    ['What was the "worst repercussion" for the narrator?', 'Mother decided he needed more education', ['He was not allowed pets', 'He was stung', 'He had to clean the house'], 'The funny ending.'],
    ['Who wrote this story?', 'Gerald Durrell', ['Norah Burke', 'Ted Hughes', 'David Roth'], 'From "My Family and Other Animals".'],
    ['Where did the Durrell family live?', 'On the Greek island of Corfu', ['In London', 'In a forest in India', 'On a farm in Kenya'], 'In a villa.'],
  ]),
  fibGen('en5-fib4', T(4), 2, 'The World in a Wall', [
    ['The narrator put the scorpions in a ____.', ['matchbox', 'match box'], 'Larry later opened it.'],
    ['The family dog was called ____.', ['Roger'], 'He bit Lugaretzia.'],
    ['Margo threw a glass of ____ at the scorpion.', ['water'], 'It drenched Mother.'],
    ['Larry developed a ____ about matchboxes.', ['phobia', 'fear'], 'A strong fear.'],
    ['An afternoon nap is called a ____.', ['siesta'], 'The family needed one.'],
    ['Wild and noisy confusion is ____.', ['pandemonium', 'chaos'], 'What happened at lunch.'],
  ]),
  // 5.5 Connectors
  mcGen('en5-conn', T(5), 2, 'connectors', CONNECT, 'Ask how the two ideas are linked: adding, opposite, reason, result, choice or time?'),
  pairGen('en5-conn-kind', T(5), 2, 'connectors', (x) => `What kind of connector is "${x}"?`, CONNECT_KIND.map(([a, b]): Pair => [a, b === 'adding' ? 'Adding an idea' : b === 'contrast' ? 'Showing contrast' : b === 'reason' ? 'Giving a reason' : 'Showing a result']), 'Adding, contrast, reason or result?'),
  tfGen('en5-tf5', T(5), 1, 'connectors', [
    ['Connectors show how ideas are related.', true, 'They don’t just join; they link the meaning.'],
    ['"Neither" goes with "or".', false, 'neither … nor; either … or.'],
    ['"Despite" is followed by a noun or an -ing word.', true, 'despite the rain / despite being tired.'],
    ['"However" shows a contrast.', true, 'It introduces an opposite idea.'],
    ['"So" gives a reason.', false, '"So" gives a RESULT; "because" gives a reason.'],
    ['"Not only" goes with "but also".', true, 'not only … but also.'],
  ]),
  matchGen('en5-conn-pair', T(5), 1, 'connector pairs', 'Match the two parts that go together.', [
    ['either', 'or'], ['neither', 'nor'], ['not only', 'but also'], ['both', 'and'], ['in addition to', 'also'],
  ], 'First word', 'Partner'),
  // 5.6 Homophones, homonyms, homographs
  recipe('en5-homophone', T(6), 1,
    { given: 'A sentence with a missing word, and words that sound the same.', find: 'The spelling with the right meaning.', start: 'They all sound alike, so think of the MEANING in this sentence.' },
    (r) => {
      const [s, right, wrong, why] = r.pick(HOMOPHONES);
      return mcq4(`Choose the correct word: ${s}`, right, wrong, ['Same sound, different spelling and meaning.'], [why]);
    }),
  recipe('en5-homonym', T(6), 2,
    { given: 'A sentence with one word in bold. The word has two meanings.', find: 'Which meaning it has in this sentence.', start: 'Look at the other words in the sentence for clues.' },
    (r) => {
      const [s, right, wrong, why] = r.pick(HOMONYM);
      return mcq4(`What does the bold word mean here? ${s}`, right, wrong, ['The other words in the sentence give the clue.'], [why]);
    }),
  recipe('en5-homograph', T(6), 3,
    { given: 'Two sentences with the same missing word.', find: 'One word that fits both, though it is said differently.', start: 'Find a word spelled the same, with two sounds and two meanings.' },
    (r) => {
      const [s, right, say] = r.pick(HOMOGRAPH);
      const others = r.shuffle(HOMOGRAPH.filter((h) => h[1] !== right).map((h) => h[1]));
      return mcq4(`Which ONE word fits both blanks? ${s}`, right, others, ['A homograph: same spelling, different sound.'], [`"${right}" fits both: ${say}.`]);
    }),
  pairGen('en5-hkind', T(6), 2, 'homophones, homonyms and homographs', (x) => `${x}: which kind?`, [
    ['peace / piece', 'Homophones'], ['meet / meat', 'Homophones'], ['eye / I', 'Homophones'], ['whey / way', 'Homophones'], ['sight / site', 'Homophones'],
    ['bat (animal) / bat (cricket)', 'Homonyms'], ['ring (jewellery) / ring (bell)', 'Homonyms'], ['bark (dog) / bark (tree)', 'Homonyms'],
    ['lead (to guide) / lead (metal)', 'Homographs'], ['tear (rip) / tear (from the eye)', 'Homographs'], ['wind (air) / wind (a clock)', 'Homographs'],
  ], 'Spelling different → homophones. Same spelling, same sound → homonyms. Same spelling, different sound → homographs.'),
  // 5.7 Quotation marks
  recipe('en5-quote', T(7), 2,
    { given: 'Four ways of writing what someone said.', find: 'The one with the quotation marks and punctuation correct.', start: 'Double marks around the spoken words. The end mark goes INSIDE. A comma after "said".' },
    (r) => {
      const [who, words] = r.pick(SPEECH);
      const end = words.slice(-1), body = words.slice(0, -1);
      if (r.pick([true, false])) {
        const right = `${who} said, "${words}"`;
        return mcq4('Which is punctuated correctly?', right, [`${who} said, "${body}"${end}`, `${who} said, ${words}`, `${who} said, '${words}'`], ['The end punctuation goes inside the closing marks.'], [right]);
      }
      const comma = end === '.' ? ',' : end;
      const who2 = who.startsWith('The ') ? 'the ' + who.slice(4) : who;
      const right = `"${body}${comma}" said ${who2}.`;
      return mcq4('Which is punctuated correctly?', right, [`"${body}." said ${who2}.`, `"${body}"${comma} said ${who2}.`, `${body}, said ${who2}.`].filter((x) => x !== right), ['When the speech comes first, end it with a comma (or ! or ?) INSIDE the marks.'], [right]);
    }),
  recipe('en5-quote-title', T(7), 3,
    { given: 'A sentence of direct speech with a title inside it.', find: 'The correct use of double and single quotation marks.', start: 'Double marks outside for the speech; single marks inside for the title.' },
    (r) => {
      const [who, before, title] = r.pick(TITLES);
      const right = `${who} said, "${before} '${title}'."`;
      return mcq4('Which is punctuated correctly?', right, [`${who} said, "${before} "${title}"."`, `${who} said, '${before} "${title}".'`, `${who} said, "${before} ${title}".`], ['Double outside, single inside.'], [right]);
    }),
  tfGen('en5-tf7', T(7), 1, 'quotation marks', [
    ['Double quotation marks are used for direct speech.', true, 'The exact words spoken.'],
    ['The full stop goes outside the closing quotation marks.', false, 'It goes INSIDE: "Help me."'],
    ['Single quotation marks can show a title inside direct speech.', true, '"I love \'Matilda\'."'],
    ['We use single marks for a quote within a quote.', true, 'Double outside, single inside.'],
    ['A comma comes after "said" when the speaker comes first.', true, 'Maya said, "…"'],
  ]),
  recipe('en5-quote-fix', T(7), 2,
    { given: 'A sentence of direct speech without quotation marks.', find: 'Which words were actually spoken.', start: 'The spoken words are the exact words the person said, after "said," or before "said".' },
    (r) => {
      const [who, words] = r.pick(SPEECH);
      const others = r.shuffle(SPEECH.filter((x) => x[1] !== words)).slice(0, 3).map((x) => x[1]);
      return mcq4(`${who} said, ${words} — which words go inside the quotation marks?`, words, others, ['Only the exact spoken words go inside " ".'], [`${who} said, "${words}"`]);
    }),
  // 5.8 My Brother Bert
  matchGen('en5-words8', T(8), 1, 'words from the poem', 'Match each word with its meaning.', WORDS8, 'Word', 'Meaning'),
  pairGen('en5-animals', T(8), 1, 'Bert’s animals', (x) => `In the poem, what about ${x}?`, ANIMALS, 'Picture Bert’s bedroom zoo.'),
  tfGen('en5-tf8', T(8), 1, 'My Brother Bert', [
    ['Bert used to take a mouse to school in his shirt.', true, 'That is how the hobby began.'],
    ['Bert brought home a gigantic gorilla.', true, 'The "appalling thing".'],
    ['The ostriches laid eggs in the kitchen.', false, 'In his bedroom closet.'],
    ['The lion lived under the bed.', true, 'What if it roared?'],
    ['The speaker wants everyone to know about Bert’s pets.', false, '"Don’t breathe a word."'],
    ['"Iller" is a correct English word.', false, 'ill → worse → worst. The poet uses it for fun.'],
    ['The poem was written by Ted Hughes.', true, 'A famous English poet.'],
    ['The speaker worries about what the neighbours would say.', true, 'The last line.'],
  ]),
  mcGen('en5-mc8', T(8), 2, 'My Brother Bert', [
    ['What is Bert’s hobby?', 'Keeping pets', ['Collecting stamps', 'Playing football', 'Painting'], 'It grew and grew.'],
    ['Where did the bats hang?', 'On his hat-stand, like old hats', ['From the ceiling fan', 'In the garden tree', 'Behind the wallpaper'], 'Fifty sorts of bats.'],
    ['Why does the poem talk about such unusual animals?', 'To make it funny and exaggerated', ['To teach zoo rules', 'Because Bert lived in a jungle', 'To scare the reader'], 'Humour and exaggeration.'],
    ['What can we say about Bert?', 'He loves animals but is wild and careless', ['He is afraid of animals', 'He is very neat and tidy', 'He hates his family'], 'A chaotic animal lover.'],
    ['What is imagery?', 'Word pictures that help us see something', ['Words that start with the same sound', 'Words that rhyme', 'A made-up word'], 'Like bats hanging like old hats.'],
    ['What are the correct forms of "ill"?', 'ill, worse, worst', ['ill, iller, illest', 'ill, more ill, iller', 'ill, worst, worse'], 'The poet wrote "iller" for fun.'],
    ['Why does the speaker say "pretend you haven’t heard"?', 'They are worried and want to keep it secret', ['They want everyone to know', 'They are happy about the gorilla', 'They cannot hear well'], 'An appalling thing has happened.'],
  ]),
  // 5.9 Speaking
  mcGen('en5-enc', T(9), 1, 'encouraging others', ENCOURAGE, 'Encouragement praises the effort and gives hope.'),
  tfGen('en5-debate', T(9), 1, 'debates', DEBATE),
  tfGen('en5-enc-tf', T(9), 1, 'encouraging others', [
    ['"Keep up the good work" is a phrase of encouragement.', true, 'It pushes someone to continue.'],
    ['"You will never manage it" is encouraging.', false, 'It discourages.'],
    ['Encouragement at the right time helps people do better.', true, 'From the book.'],
    ['"That’s a good effort" praises the effort, not only the result.', true, 'Effort matters.'],
  ]),
  mcGen('en5-cluster', T(9), 2, 'consonant clusters', [
    ['Which word has a consonant cluster at the START?', 'spend', ['apple', 'open', 'eat'], 's + p together at the start.'],
    ['Which word has a consonant cluster at the START?', 'through', ['out', 'over', 'into'], 'th + r together.'],
    ['Which word has a consonant cluster at the END?', 'width', ['why', 'wide', 'way'], 'd + th at the end.'],
    ['Which word has a consonant cluster at the END?', 'brink', ['bring it', 'bee', 'boy'], 'n + k at the end.'],
    ['Which word has consonant clusters at BOTH ends?', 'strength', ['sofa', 'area', 'idea'], 'str- at the start, -ngth at the end.'],
    ['Which word has a consonant cluster at the START?', 'thrift', ['ear', 'owl', 'ice'], 'th + r together.'],
  ], 'Say the word slowly and listen for consonants with no vowel between them.'),
  // 5.10 Article
  mcGen('en5-article', T(10), 1, 'writing an article', [
    ['What comes right after the heading in an article?', 'The byline (the writer’s name)', ['Dear Sir', 'The date and address', 'Yours sincerely'], 'Heading, then byline.'],
    ['How should an article begin?', 'With a striking question, fact or slogan', ['With "Dear readers, I am fine"', 'With the conclusion', 'With your address'], 'Catch the reader’s interest.'],
    ['What should the heading of an article be?', 'Short and catchy', ['A full paragraph', 'Your name and class', 'The date'], 'Make people want to read.'],
    ['What goes in the conclusion?', 'A summary and a solution or message', ['A brand new point', 'The byline', 'A salutation'], 'Para 4.'],
    ['Which word is a good connector to use in an article?', 'However', ['Dear', 'Bye', 'Sincerely'], 'however, therefore, although, in order to.'],
    ['How is an article different from a letter?', 'It has a heading and byline, not a salutation and closing', ['It has no paragraphs', 'It is always one line', 'It has a stamp'], 'No Dear Sir / Yours sincerely.'],
  ]),
  pairGen('en5-article-order', T(10), 2, 'the format of an article', (x) => `In an article, where does this come? ${x}`, [
    ['A catchy title', '1st: heading'], ['By: Riya Sharma', '2nd: byline'], ['Did you know an ant can lift 20 times its weight?', '3rd: introduction'], ['Ant colonies have queens, workers and soldiers.', '4th: content'], ['So let us protect these tiny workers.', '5th: conclusion'],
  ], 'Heading, Byline, Introduction, Content, Conclusion.'),
  tfGen('en5-tf10', T(10), 1, 'writing an article', [
    ['An article has a byline with the writer’s name.', true, 'Heading, then byline.'],
    ['An article ends with "Yours sincerely".', false, 'That is a letter.'],
    ['Each content paragraph should begin with a new point.', true, 'One point per paragraph.'],
    ['The introduction can begin with an amazing fact.', true, 'Or a question or slogan.'],
    ['The heading of an article should be long and detailed.', false, 'Short and catchy.'],
  ]),
  recipe('en5-article-write', T(10), 3,
    { given: 'A topic for an article.', find: 'A full article in your notebook (about 120–150 words).', start: 'Plan: heading, byline, a striking start, two content paragraphs, a conclusion.' },
    (r) => {
      const topic = r.pick(ARTICLE_TOPICS);
      return { type: 'write', prompt: `Write an article (120–150 words) on: "${topic}".`, model: `**Heading:** a short, catchy title about "${topic}"\n**Byline:** By (your name), Class 7\n\n**Para 1, introduction:** start with a question, an amazing fact or a slogan.\n**Para 2, content:** your first main point, with an example.\n**Para 3, content:** your second point; use connectors such as however, therefore, although.\n**Para 4, conclusion:** sum up and give a message or solution.`, marks: 5, hints: ['H-B-I-C-C: Heading, Byline, Introduction, Content, Conclusion.'], solution: [] };
    }, true),
];

// ============================== QUESTION BANK ==============================

export const questions: Question[] = [
  ...bank(T(1), [
    mt(1, 'Match each word with its meaning.', [['hind', 'a female deer'], ['fawn', 'a baby deer'], ['boulders', 'large rocks'], ['tepid', 'slightly warm']], 'Hind = mother, fawn = baby.', 'Word', 'Meaning'),
    mc(2, 'How did the Forest Department try to put out the fire?', 'They lit a counter-fire along the fire line', ['They poured water from planes', 'They cut down all the trees', 'They waited for rain'], 'Fire to fight fire.', 'When the two fires meet there is nothing left to burn.'),
    yes(2, 'The fawn became frightened of his own mother.', 'She "turned on him".', 'Her rough bites scared him more than the fire.'),
    fib(1, 'The hind and her fawn were saved by a pool in a dry ____-bed.', ['river'], 'Water among boulders.', 'A dry river-bed with a deep pool.'),
    wr(1, 2, 'Why did the hind bite her fawn roughly?', 'The fawn was newborn and weak. He kept lying down and did not understand the danger. The hind bit and nipped him to **force him to keep moving** away from the fire. Her rough bites were really to **save his life**.', 'What would happen if he lay down?'),
    wr(2, 3, 'How did the hind save her baby from the fire?', 'She smelt the smoke and **woke the fawn**. When he kept lying down, she **bit him to keep him moving**. When they were trapped between two fires, she found a **pool in a dry river-bed**. She **shoved him down the bank** and pushed him to the edge of the water, where they stayed until the fire died down.', 'Warning → moving → the pool.'),
    wr(3, 5, 'A mother’s instinct is to protect her young. Explain with examples from "Fire in the Forest".', '- The hind stayed **alone** with her newborn, always **alert** for danger.\n- She sensed the **smoke** first and acted at once.\n- She was **rough** with her baby (biting and nipping) because that was the only way to keep him moving.\n- She **never left him**, even when she could have run faster alone.\n- She found the **pool** and pushed him to safety, and stayed until he was strong.\n\nHer love made her brave and clever in danger.', 'Give 3–4 examples of what she did.'),
  ]),
  ...bank(T(2), [
    mc(1, 'Which sentence is in the passive voice?', 'The window was opened by the boy.', ['The boy opened the window.', 'The boy is opening the window.', 'The boy will open the window.'], 'Look for was + past participle + by.', 'was opened … by.'),
    mc(2, 'Change to passive: "They completed the project."', 'The project was completed by them.', ['The project were completed by them.', 'They were completed by the project.', 'The project is completing by them.'], 'Singular subject, past.', 'was + completed, by them.'),
    mc(3, 'Change to active: "She was granted leave by the principal."', 'The principal granted her leave.', ['She granted the principal leave.', 'The principal was granted leave.', 'Leave granted the principal.'], 'Who did the granting?', 'The doer, the principal, becomes the subject.'),
    fib(2, 'The monument ____ restored by architects last year. (was/were)', ['was'], 'One monument, last year.', 'Singular + past → was.'),
    no(2, 'Every verb can be changed into the passive voice.', 'Can "She sleeps" become passive?', 'Only verbs with an object (transitive verbs).'),
    wr(2, 3, 'Change these into the passive voice: (a) He gave the hummingbird some honey. (b) The boy broke the vase. (c) We plant trees every year.', '(a) The hummingbird was given some honey by him. / Some honey was given to the hummingbird by him.\n(b) The vase was broken by the boy.\n(c) Trees are planted by us every year.', 'Object first; is/are/was/were + past participle; by + doer.'),
  ]),
  ...bank(T(3), [
    mt(1, 'Match the expression with its meaning.', [['for dear life', 'holding on tightly out of fear'], ['a new lease of life', 'a fresh start'], ['the time of her life', 'a wonderful time'], ['risk life and limb', 'do something dangerous']], 'Think of the feeling in each.', 'Expression', 'Meaning'),
    mc(2, 'Which word does NOT belong to the semantic field of "winter"?', 'cactus', ['blizzard', 'sweater', 'fur coat'], 'Where does a cactus grow?', 'A cactus belongs to the desert.'),
    fib(2, 'Words about the same subject belong to the same semantic ____.', ['field'], 'Like a field of meaning.', 'Semantic field.'),
    wr(2, 3, 'Write three words for each topic: desert, water, mountain.', '- **Desert:** sand, camel, cactus (oasis, dune)\n- **Water:** river, wave, splash (stream, wet)\n- **Mountain:** peak, summit, valley (slope, climb)', 'Picture each place.'),
    wr(2, 3, 'Use any three expressions with "life" in sentences of your own.', '- *The little boy held his mother’s hand **for dear life** in the crowd.*\n- *My aunt is **the life and soul of the party**.*\n- *We **had the time of our lives** at the beach.*', 'for dear life, a new lease of life, the time of her life…'),
  ]),
  ...bank(T(4), [
    mt(1, 'Match the character with what happened to them.', [['Larry', 'the scorpion ran onto his hand'], ['Mother', 'was drenched with water'], ['Lugaretzia', 'was bitten by Roger'], ['Leslie', 'wanted to kill the scorpions']], 'Who did what at lunch?', 'Character', 'What happened'),
    mc(2, 'What does "oblivious of my impending doom" mean?', 'Completely unaware of the trouble about to come', ['Very happy about the lunch', 'Waiting for the scorpions to grow', 'Afraid of his brother'], 'Oblivious = unaware; impending = about to happen.', 'He forgot about the matchbox until Larry opened it.'),
    yes(1, 'The narrator was fond of the scorpions.', 'He found them pleasant and unassuming.', 'He thought them charming creatures.'),
    no(2, 'Mother agreed with Leslie that the scorpions should be killed.', 'Who backed the narrator?', 'Mother backed the narrator’s pleas; Leslie’s idea was quashed.'),
    wr(1, 2, 'Why did the narrator seem to be fond of the scorpions?', 'He found them **pleasant and unassuming**, with charming habits. If you did nothing silly, they treated you **with respect** and only wanted to **get away and hide**. He loved watching them.', 'How did they behave with him?'),
    wr(2, 3, 'Describe the chaos at the lunch table.', 'When Larry opened the matchbox, the scorpion ran onto his hand. He **roared** and flicked it down the table; the babies scattered like **confetti**. **Leslie** leapt up and flicked it with his napkin towards **Margo**, who **screamed** and threw water, which **drenched Mother**. **Roger** barked wildly and then **bit Lugaretzia’s ankle**. It was complete **pandemonium**.', 'Larry → Leslie → Margo → Mother → Roger.'),
    wr(3, 5, 'Was the narrator an unusual child? Give reasons.', '**Yes**, he was unusual.\n- He **loved creatures** most people fear, such as scorpions, and studied them closely.\n- He spent his days exploring the **wall** instead of going to school.\n- He **smuggled** a scorpion family into the house to watch them grow.\n- During the chaos he cared most about **saving the scorpions**: he collected the babies with a **teaspoon** and set them free.\n- He was curious, brave and kind to animals; later he became a famous naturalist and ran a zoo.', 'Your opinion, then 3–4 reasons.'),
  ]),
  ...bank(T(5), [
    mc(1, 'Choose the correct connector: "She is a dancer ____ a choreographer."', 'as well as', ['but also', 'neither', 'despite'], 'Adding one more idea.', 'as well as = and.'),
    mc(2, 'Choose the correct connector: "I have never been to Delhi ____ living close to it."', 'despite', ['although', 'because', 'so'], 'Followed by an -ing word.', 'despite + -ing.'),
    fib(2, 'Neither Ravi ____ Sita came to school.', ['nor'], 'neither … ?', 'neither … nor.'),
    wr(2, 3, 'Write a short paragraph on your morning routine before school. Use at least three connectors.', '*I wake up at six **and** brush my teeth. **Although** I feel sleepy, I do some stretching. **Then** I have a quick bath. I eat breakfast **because** it gives me energy, **so** I am never hungry in class. **Once** my bag is packed, I leave for the bus.*', 'and, although, then, because, so, once…'),
  ]),
  ...bank(T(6), [
    mc(1, 'Which pair are homophones?', 'meet / meat', ['bat / bat', 'lead / lead', 'tear / tear'], 'Different spellings, same sound.', 'meet and meat sound the same.'),
    mc(2, '"The well is dry in summer." What does "well" mean here?', 'a deep hole for water', ['in good health', 'very much', 'a greeting'], 'Can health be dry?', 'Here it is a water hole.'),
    fib(2, 'Words spelled the same but said differently, with different meanings, are called ____.', ['homographs', 'homograph'], 'graph = writing.', 'lead / lead, tear / tear.'),
    wr(2, 3, 'Make sentences with these homophones: (a) peace, piece (b) meet, meat (c) right, write.', '(a) We want **peace**. / Give me a **piece** of cake.\n(b) Let’s **meet** at five. / The dog ate the **meat**.\n(c) Turn **right** here. / **Write** your name.', 'Think of each meaning.'),
  ]),
  ...bank(T(7), [
    mc(1, 'Which is punctuated correctly?', 'The teacher announced, "Your test is on Friday."', ['The teacher announced, "Your test is on Friday".', 'The teacher announced "Your test is on Friday".', 'The teacher announced, Your test is on Friday.'], 'The full stop goes inside.', 'Comma after announced; full stop inside the marks.'),
    mc(3, 'Which is punctuated correctly?', 'Riya said, "The boy cried \'Help me!\'"', ['Riya said, "The boy cried "Help me!""', 'Riya said, \'The boy cried "Help me!"\'', 'Riya said, The boy cried Help me!'], 'A quote inside a quote.', 'Double outside, single inside.'),
    yes(2, 'In "Maya said, "I can’t wait"", the comma after "said" is correct.', 'Speaker first, then a comma.', 'A comma comes before the opening marks.'),
    wr(2, 4, 'Rewrite with the correct quotation marks: (a) I can’t wait for summer vacations to begin, said Maya. (b) She said, We plan to watch Final Destination this weekend. (c) Today I read The Gift of the Magi in the library, said Ananya. (d) Priya said, The notice read All students must wear uniforms on Monday.', '(a) "I can’t wait for summer vacations to begin," said Maya.\n(b) She said, "We plan to watch \'Final Destination\' this weekend."\n(c) "Today I read \'The Gift of the Magi\' in the library," said Ananya.\n(d) Priya said, "The notice read \'All students must wear uniforms on Monday\'."', 'Double for speech, single for a title or quote inside it.'),
  ]),
  ...bank(T(8), [
    mt(1, 'Match the animal with where it was in Bert’s room.', [['lion', 'under the bed'], ['ostriches', 'in the bedroom closet'], ['aardvark', 'in the bottom drawer'], ['bats', 'on the hat-stand']], 'Picture the bedroom.', 'Animal', 'Where'),
    mc(2, 'What was the first small animal Bert took to school?', 'A mouse, hidden in his shirt', ['A gecko, in his pocket', 'A bat, in his bag', 'A frog, in his lunchbox'], 'The hobby started small.', 'A mouse in his shirt.'),
    fib(1, 'Bert brought home a gigantic ____.', ['gorilla'], 'It might quarrel with the grizzly bear.', 'The "appalling thing".'),
    wr(2, 3, 'Write about Bert’s personality based on his pets.', 'Bert **loves animals** very much: his hobby started with a mouse and grew into a whole zoo. But he is **wild and careless**: he keeps dangerous animals like a lion and a gorilla in his bedroom and does not think of his **family’s safety** or the **neighbours**. He is fun but **chaotic**.', 'What does his room tell us about him?'),
    wr(3, 5, 'Why is it not advisable to keep wild animals as pets? What responsibilities do pet owners have?', '**Responsibilities of pet owners:**\n- Give the right **food, water and space**\n- Keep the pet **healthy** and clean\n- Make sure it is **safe** and does not disturb or harm **neighbours**\n\n**Why not wild animals?**\n- They need their **natural home**; a house makes them unhappy.\n- They can be **dangerous** and noisy (think of Bert’s lion and gorilla!).\n- Their needs are hard to meet, and taking them from the wild hurts **nature**.', 'Two parts: responsibilities, then reasons.'),
  ]),
  ...bank(T(9), [
    mc(1, 'Which phrase shows encouragement?', '“That’s a real improvement!”', ['“That’s wrong again.”', '“I don’t care.”', '“You can’t do it.”'], 'It praises progress.', 'Words of encouragement push people to do better.'),
    no(1, 'In a debate you should criticise the other speaker as a person.', 'Idea or person?', 'Criticise only the idea.'),
    wr(2, 3, 'You come home tired after football camp, unsure if you will be chosen. Write what your mother says to encourage you (3–4 sentences).', '*“You’ve worked so hard at camp. I’m proud of you. Whatever happens, you’ve improved a lot. Keep going: you can do it!”*', 'Praise + hope.'),
    wr(3, 4, 'Write two points FOR and two points AGAINST the motion "Books are better than screens".', '**For:** books are kinder to the eyes; books help us concentrate and imagine.\n**Against:** screens have videos that explain things quickly; e-books are light and cheap to carry.', 'Two clear points on each side.'),
  ]),
  ...bank(T(10), [
    mc(1, 'Which is the best title for an article on saving water?', 'Every Drop Counts!', ['My Article', 'Water Water Water Water', 'Dear Readers'], 'Short and catchy.', 'A catchy heading makes people read.'),
    no(1, 'An article starts with "Dear Sir".', 'That is a letter.', 'An article has a heading and a byline.'),
    wr(2, 5, 'Write an article (120–150 words) on "Amazing Underwater Creatures".', '**The Secret World Beneath the Waves**\nBy Riya Sharma, Class 7\n\nDid you know that some fish can make their own light? Deep in the ocean, where the sun never reaches, creatures glow like tiny lamps.\n\nThe octopus is one of the cleverest animals in the sea. It can change colour to hide and can even open jars! Dolphins, too, are smart: they talk to each other with clicks and whistles.\n\nHowever, these creatures are in danger. Plastic waste and oil spills poison their homes, and fishing nets trap them.\n\nTherefore, we must use less plastic and keep beaches clean. If we protect the oceans, these amazing creatures will keep surprising us for years to come.', 'Heading, byline, striking start, two points, conclusion.'),
  ]),
];

// ============================== CARDS ==============================

export const cards: Card[] = [
  { front: 'Fire in the Forest: the big idea', back: 'A mother’s love and instinct: the **hind** saved her **fawn** by forcing him on and finding a **pool**' },
  { front: 'Counter-fire', back: 'Lit on a **fire line**. When two fires meet, nothing is left to burn, so both go out' },
  { front: 'The 4 Rs', back: '**Reduce, Reuse, Recycle, Rot** (compost)' },
  { front: 'Active → passive', back: 'Object first → **is/are/was/were + past participle** → **by** + doer' },
  { front: 'Expressions with "life"', back: 'for dear life, the life and soul of the party, the light of his life, a new lease of life, risk life and limb, the time of her life' },
  { front: 'Semantic field', back: 'Words on one topic. **Desert:** sand, camel, cactus, oasis' },
  { front: 'The World in a Wall', back: 'Gerald Durrell, Corfu. Scorpions in a **matchbox** → Larry opens it → **pandemonium** → Roger bites **Lugaretzia**' },
  { front: 'Durrell family', back: 'Brothers **Larry, Leslie**; sister **Margo**; **Mother**; dog **Roger**; maid **Lugaretzia**' },
  { front: 'Connectors', back: 'Adding: and, as well as. Contrast: but, although, despite. Reason: because. Result: so. Choice: either…or, neither…nor' },
  { front: 'Homophones / homonyms / homographs', back: '**phones**: same sound, different spelling (meet/meat)\n**nyms**: same spelling and sound (bat/bat)\n**graphs**: same spelling, different sound (lead/lead)' },
  { front: 'Quotation marks', back: 'Speech in **" "**, title or quote inside it in **\' \'**. End mark **inside**' },
  { front: 'My Brother Bert', back: 'Ted Hughes. Mouse → gorilla, lion, ostriches, aardvark, pangolins, bats, bandicoot. "What would the neighbours say?"' },
  { front: 'ill → ?', back: 'ill, **worse**, **worst** ("iller" is the poet’s joke)' },
  { front: 'Encouraging words', back: '"That’s a good effort." "That’s a real improvement." "Keep up the good work." "You can do it!"' },
  { front: 'Debate rules', back: 'Two teams: **affirmative** (for) and **negative** (against). Be clear and polite; criticise the **idea**, not the person' },
  { front: 'Article format', back: '**H-B-I-C-C**: Heading, Byline, Introduction, Content (2 paras), Conclusion' },
];
