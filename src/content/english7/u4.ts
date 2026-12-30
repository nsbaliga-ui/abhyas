import type { Card, Generator, LessonBlock, Question } from '../../types';
import { mcq4 } from '../science8/scikit';
import { stack, table, timeline } from '../social7/figs';
import { bank, fib, fibGen, kindGen, matchGen, mc, mcGen, mt, no, oddGen, pairGen, recipe, tfGen, wr, yes, type Pair } from './kit';

// Unit 4 — The Sporting Spirit. The stories and the poem are retold in our own words; she reads the full texts in her book.

const T = (n: number) => `en7-u4-${n}`;

// ============================== WORD LISTS ==============================

const WORDS1: Pair[] = [
  ['gingerly', 'carefully, gently'], ['phenomenal', 'remarkable, amazing'], ['lift the morale', 'improve the team’s confidence'],
  ['concede (a goal)', 'let the other team score'], ['determination', 'firmness of purpose'], ['tactics', 'carefully planned actions'],
  ['got underway', 'started'], ['strategy', 'a plan of action in a game or battle'], ['make headway', 'make progress'],
  ['caught off guard', 'surprised by something unexpected'], ['flanks', 'the sides of the field'], ['dribbled', 'moved the ball with small kicks'],
  ['valiantly', 'bravely'], ['foiled', 'stopped, prevented'], ['console', 'comfort someone who is disappointed'],
  ['draw', 'an equal score at the end of a game'], ['touched a chord', 'made people feel deeply'], ['aggressive', 'rough and ready to fight'],
  ['gesture', 'an action that shows a feeling'],
];

const WORDS5: Pair[] = [
  ['grit', 'courage and refusing to give up'], ['drive', 'a strong wish to succeed'], ['against all odds', 'in spite of many problems'],
  ['benefactor', 'a person who helps a good cause'], ['underprivileged', 'poor, needy'], ['overwhelmed', 'overcome (by pain or feeling)'],
  ['outpacing', 'going faster than'], ['steeplechase', 'a race over hurdles and water jumps'], ['perseverance', 'keeping on trying'],
  ['humble beginnings', 'starting life poor and simple'],
];

const WORDS8: Pair[] = [
  ['spectators', 'people who watch a game'], ['blocks', 'starting blocks runners push their feet against'], ['resolved', 'determined'],
  ['poised', 'ready to move'], ['stumbled', 'hit the foot and nearly fell'], ['staggered', 'walked unsteadily, losing balance'],
  ['asphalt', 'a black tar road surface'], ['anguish', 'great pain and sadness'], ['dashed', 'destroyed (dreams dashed)'],
  ['ovation', 'loud clapping by a crowd'], ['beaming', 'smiling widely'],
];

// ============================== LESSONS ==============================

export const lessons: Record<string, LessonBlock[]> = {
  // ---------------------------------------------------------------- 4.1
  [T(1)]: [
    { type: 'text', text: '**The story at a glance**\n- **Writer:** Manoj T. Thomas\n- **Place:** a school inter-house **football** match\n- **Teams:** **Blue House** (Arif’s team) and **Red House**\n- **Big idea:** being fair and kind matters **more than winning**. This is the **sporting spirit**.\n\nRead the full story in your book (pages 83–86). Here it is in short points.' },
    { type: 'figure', svg: table(['Person', 'Who he is'], [['**Arif**', 'Star player of the **Blue** House'], ['**Vikas**', 'Captain of the Blues'], ['**Santosh**', 'Goalkeeper of the Blues'], ['**Praveen**', 'Goalkeeper of the **Reds**: their main strength'], ['**Mr Sahu**', 'Sports teacher, the **referee**']]), caption: 'People in the story' },
    { type: 'figure', svg: stack([
      ['1. Before the match', 'The Reds had never lost to the Blues. The Blues needed a WIN (2 points) to reach the finals. Arif was nursing sore knees.', '#4f46e5'],
      ['2. Practice', 'Captain Vikas wanted "victory at any cost". Santosh promised no ball would get past him.', '#0284c7'],
      ['3. Last year', 'The Blues led at half-time, but the Reds turned rough and scored two quick goals at the end.', '#0f766e'],
      ['4. The match', 'The Reds marked Arif closely and pushed him around. Nobody scored; the game stayed in midfield.', '#059669'],
      ['5. The trick', 'Arif ran to the ball, stopped suddenly and turned back. His marker was caught off guard. Vikas sent him a pass.', '#b45309'],
      ['6. The choice', 'Near the goal Arif jumped over a fallen player: the goalkeeper Praveen, badly hurt. The goal was EMPTY. The referee had not seen.', '#be123c'],
      ['7. Fair play', 'Arif did NOT shoot, even when his team shouted "Shoot!". He showed the referee, who stopped the game.', '#db2777'],
      ['8. The end', 'Praveen was carried off. The match was a DRAW (no goals). Each team got 1 point; the Blues missed the finals chance.', '#7c3aed'],
    ]), caption: 'The story, step by step' },
    { type: 'text', text: '**After the match**\n- **Vikas was angry:** "You acted as if you did not want the Blues to win."\n- **Santosh defended Arif:** winning is not that important. A goal over an injured goalkeeper would be a **meaningless** victory. The referee would have stopped play anyway.\n- The team agreed with Santosh.\n\n**What changed?**\n- Arif’s action **touched a chord** with the Reds, the roughest team.\n- In later matches, and for years after, the Reds played more **politely and gently**.\n- They learnt that there is something in a game **more than just winning**.' },
    { type: 'text', text: '**Fun fact:** football has **11 players** in each team. In the **USA and Canada** it is called **soccer**.' },
    { type: 'figure', svg: table(['Word', 'Meaning'], WORDS1.map(([a, b]) => [`**${a}**`, b])), caption: 'Word meanings' },
    { type: 'tip', text: 'Remember the title: the most important goal in the story is the one Arif **chose not to score**.' },
    { type: 'mistake', text: 'The match was a **draw**, not a loss. Neither team scored, so each got **one point**.' },
    { type: 'example', title: 'Exam practice: think and answer', problem: 'Why did Arif not shoot the ball into the empty goal?', steps: ['The goalkeeper, Praveen, was lying **badly injured** and the referee had **not noticed**.', 'A goal at that moment would be **unfair**: a win by taking advantage of someone who was hurt.', 'Arif showed **sporting spirit**: he stopped and told the referee so that Praveen could get help.'] },
  ],
  // ---------------------------------------------------------------- 4.2
  [T(2)]: [
    { type: 'text', text: '**What is a phrase?**\nA **phrase** is a group of words that does **not** have a finite verb (a verb with a subject, like *runs*, *was*, *played*). It does **not** make complete sense alone.\n- *in the red shirt* → phrase\n- *The runner won.* → a sentence, not a phrase' },
    { type: 'figure', svg: table(['Kind', 'Does the work of', 'Question it answers', 'Example'], [
      ['**Noun phrase**', 'a noun', 'what? who?', '**Keeping my room clean** makes Mother happy.'],
      ['**Adjective phrase**', 'an adjective', 'which one? what kind?', 'The runner **in the red shirt** won.'],
      ['**Adverb phrase**', 'an adverb', 'how? when? where?', 'The plane flew **over the field**.'],
    ]), caption: 'The three kinds of phrases' },
    { type: 'text', text: '**How to find the kind**\n1. Find the phrase.\n2. Ask what it is doing:\n- It is the **subject or object** (a thing) → **noun phrase**\n- It **describes a noun** → **adjective phrase**\n- It tells **how, when or where** the action happens → **adverb phrase**' },
    { type: 'figure', svg: table(['Sentence', 'Phrase', 'Kind'], [
      ['She enjoys **visiting her grandmother**.', 'visiting her grandmother', 'Noun (what does she enjoy?)'],
      ['Those toys are **very expensive**.', 'very expensive', 'Adjective (describes toys)'],
      ['Time goes by **very quickly**.', 'very quickly', 'Adverb (how?)'],
      ['I was born **in this hospital**.', 'in this hospital', 'Adverb (where?)'],
      ['We will win **in the next match**.', 'in the next match', 'Adverb (when?)'],
    ]), caption: 'Examples' },
    { type: 'tip', text: 'A trick: try to replace the phrase with **one word**.\n- With *it* or *something* → **noun** phrase\n- With *big*, *red* or another describing word → **adjective** phrase\n- With *there*, *then*, *quickly* → **adverb** phrase' },
    { type: 'mistake', text: '"in the red shirt" can be **adjective** or **adverb**: it depends on the job.\n- The boy **in the red shirt** smiled → which boy? → **adjective**\n- He slept **in the red shirt** → how/where did he sleep? → **adverb**' },
  ],
  // ---------------------------------------------------------------- 4.3
  [T(3)]: [
    { type: 'text', text: '**What is a clause?**\nA **clause** is a group of words with a **subject** and a **finite verb**.\n- *Arif stopped the ball* → clause (subject *Arif*, verb *stopped*)\n- *near the goalpost* → phrase (no subject, no verb)\n\n**Two kinds of clauses**\n- **Main (principal) clause:** makes complete sense on its own.\n- **Subordinate (dependent) clause:** cannot stand alone; it needs the main clause.' },
    { type: 'figure', svg: table(['Main clause', 'Subordinate clause'], [['**We won’t lose**', 'unless you concede a goal'], ['**She knows**', 'that he will pass'], ['**I like the book**', 'that you gave me']]), caption: 'The main clause makes sense alone' },
    { type: 'figure', svg: table(['Kind', 'Does the work of', 'Often begins with', 'Example'], [
      ['**Noun clause**', 'a noun (subject/object)', 'that, what, why, whatever', '**What he did** was right.'],
      ['**Adjective clause**', 'an adjective (describes a noun)', 'who, which, that, whose', 'The player **who was marking him** was surprised.'],
      ['**Adverb clause**', 'an adverb (how, when, where, why, if)', 'when, where, because, as, unless, if', 'He stopped **because the goalkeeper was hurt**.'],
    ]), caption: 'Three kinds of subordinate clauses' },
    { type: 'figure', svg: table(['Adverb clause of…', 'Answers', 'Example'], [
      ['**Time**', 'when?', '**After I have finished my work**, I will play.'],
      ['**Place**', 'where?', 'They sat **where the Blues had gathered**.'],
      ['**Reason**', 'why?', 'He ran fast **because his team needed a win**.'],
      ['**Manner**', 'how?', 'I did it **as she requested**.'],
      ['**Condition**', 'on what condition?', '**Unless you work hard**, you will not pass.'],
    ]), caption: 'Kinds of adverb clauses' },
    { type: 'tip', text: '**Who / which / that right after a noun** → usually an **adjective clause** (it tells which one).\n**That / what after a verb like know, think, said** → usually a **noun clause** (it is the object).' },
    { type: 'mistake', text: '**Phrase or clause?** Look for a subject + verb.\n- *after the match* → **phrase** (no verb)\n- *after the match ended* → **clause** (*match* + *ended*)' },
  ],
  // ---------------------------------------------------------------- 4.4
  [T(4)]: [
    { type: 'text', text: '**A lexical group** is a set of words about **one topic**. Here the topic is **sports**: the games, the places where they are played, the things used and the people.' },
    { type: 'figure', svg: table(['Sport', 'Played on / in', 'Things used'], [
      ['Football', 'a field / ground (pitch)', 'ball, goalpost'], ['Cricket', 'a pitch, on a ground', 'bat, ball, stumps, pads'], ['Tennis, badminton', 'a court', 'racket, ball / shuttlecock, net'],
      ['Ice skating', 'a rink', 'skates'], ['Swimming', 'a pool', 'goggles, swimming cap'], ['Running', 'a track', 'running shoes, starting blocks'],
      ['Boxing', 'a ring', 'gloves'], ['Golf', 'a course', 'club, ball'], ['Skiing', 'a slope', 'skis, poles'], ['Surfing', 'the sea / waves', 'surfboard'],
    ]), caption: 'Sports words' },
    { type: 'figure', svg: table(['Person', 'What they do'], [['Referee', 'controls a football, hockey or boxing match'], ['Umpire', 'controls a cricket or tennis match'], ['Coach', 'trains the players'], ['Captain', 'leads the team'], ['Goalkeeper', 'guards the goal'], ['Spectator', 'watches the game'], ['Athlete', 'a person who runs, jumps or throws in sports']]), caption: 'People in sport' },
    { type: 'tip', text: 'Court for **tennis**, rink for **skating**, ring for **boxing**, track for **running**, course for **golf**, pool for **swimming**.' },
    { type: 'mistake', text: 'Football has a **referee**; cricket has an **umpire**.' },
  ],
  // ---------------------------------------------------------------- 4.5
  [T(5)]: [
    { type: 'text', text: '**Who was Kipchoge Keino ("Kip")?**\n- One of **Kenya’s** greatest **Olympic** runners (middle and long distance).\n- From the **Nandi tribe**; born in **Kipsano**, Kenya. "Kipchoge" means "born near the grain store".\n- His parents died when he was very young; his **aunt** brought him up.\n- **Lesson of his life:** there is no substitute for **hard work and perseverance**. He was sometimes down, but **never out**.' },
    { type: 'text', text: '**How he became a runner**\n- As a schoolboy he ran **barefoot**, about **4 miles (6.5 km)** each way, to school and back **twice a day** (home for lunch too).\n- After school he worked as a **physical training instructor** in the **Kenyan police**.\n- He trained **1,800 m above sea level**. He helped make **high-altitude training** popular.' },
    { type: 'figure', svg: timeline([
      ['1962', 'Kenyan record in the mile: his international career begins'],
      ['1964', 'Tokyo Olympics: 5th in the 5,000 m. Later that year: two world records (3,000 m and 5,000 m)'],
      ['1968', 'Mexico City Olympics: ran with a painful gallbladder infection. Gold in 1,500 m, silver in 5,000 m'],
      ['1972', 'Munich Olympics: gold in the 3,000 m steeplechase, silver in the 1,500 m'],
      ['1973', 'Retired, a Kenyan hero'],
      ['2000', 'Opened the Kip Keino School'],
    ]), caption: 'Kip Keino’s timeline' },
    { type: 'text', text: '**The 1968 Olympics: his greatest feat**\n- **10,000 m:** he was leading but collapsed in pain with 3 laps to go. Stepping off the track meant he was **disqualified**, but he got up and **finished anyway**.\n- The doctor had told him **not to run**: it could even kill him.\n- **5,000 m** (two days later): **silver**, just a fifth of a second behind the winner.\n- **1,500 m final:** he overslept. His bus got stuck in **traffic**, so he **ran about 2 miles** to the stadium with his kit, and arrived with **20 minutes** to spare.\n- He won **gold**, **20 metres ahead** of **Jim Ryun** (USA), who had not lost a 1,500 m race in 3 years. Olympic record: **3 min 34.9 s**.' },
    { type: 'text', text: '**Helping others**\n- Kip and his wife **Phyllis** turned their farm in **Eldoret** into a home for orphans: the **Kip Keino Children’s Home**. It grew from 2 children to about 90.\n- In **2000** they opened the **Kip Keino School**; about 300 children study there.\n- He is a **benefactor** of **underprivileged** children.' },
    { type: 'figure', svg: table(['Word', 'Meaning'], WORDS5.map(([a, b]) => [`**${a}**`, b])), caption: 'Word meanings' },
    { type: 'tip', text: '**1968 = 1 gold + 1 silver** (gold 1,500 m, silver 5,000 m). **1972 = 1 gold + 1 silver** (gold steeplechase, silver 1,500 m).' },
    { type: 'mistake', text: 'In the 1968 **10,000 m** Kip did **not** win: he collapsed and was disqualified. Another Kenyan, **Naftali Temu**, won Kenya’s first gold.' },
  ],
  // ---------------------------------------------------------------- 4.6
  [T(6)]: [
    { type: 'text', text: '**A conditional clause** tells a **condition**: something must happen first.\n- It begins with **if** or **unless**.\n- **unless** = **if … not**. *We won’t lose **unless** you concede a goal* = *We won’t lose **if** you **don’t** concede a goal.*' },
    { type: 'figure', svg: table(['Type', 'If-clause', 'Main clause', 'Example', 'Meaning'], [
      ['**1**', 'if + **present**', '**will** + verb', 'If he **injures** his leg, he **will play** badly.', 'likely, real future'],
      ['**2**', 'if + **past**', '**would** + verb', 'If he **injured** his leg, he **would play** badly.', 'imagined, unlikely'],
      ['**3**', 'if + **had** + past participle', '**would have** + past participle', 'If he **had injured** his leg, he **would have played** badly.', 'past, did not happen'],
    ]), caption: 'Three types of conditional sentences' },
    { type: 'text', text: '**Type 3 from Kip’s story:** *If his parents **had not died**, Kip **would not have moved** in with his aunt.* (They did die, so he did move.)\n\n**The if-clause can come first or second.**\n- *If it rains, we will stay in.*\n- *We will stay in if it rains.*\nPut a **comma** only when the if-clause comes **first**.' },
    { type: 'tip', text: 'Match the pairs:\n- **present → will**\n- **past → would**\n- **had → would have**' },
    { type: 'mistake', text: 'Never put **will** in the if-clause.\n- ✗ If it **will rain**, we will stay in.\n- ✓ If it **rains**, we will stay in.' },
  ],
  // ---------------------------------------------------------------- 4.7
  [T(7)]: [
    { type: 'text', text: '**Some words look or sound alike but mean different things.** A **dictionary** helps you choose the right one.' },
    { type: 'figure', svg: table(['Word', 'Meaning', 'Example'], [
      ['**course**', 'a set of lessons; a path; part of a meal', 'a three-year **course** in nutrition'], ['**coarse**', 'rough, not smooth', '**coarse** sand hurt her bare feet'],
      ['**cue**', 'a signal to do something', 'That was our **cue** to leave.'], ['**queue**', 'a line of people waiting', 'a long **queue** at the gate'],
      ['**complement**', 'something that goes well with another / completes it', 'Rice and dal **complement** each other.'], ['**compliment**', 'praise', 'She paid him a **compliment** on his speech.'],
      ['**complacent**', 'too pleased with yourself, so you stop trying', 'Don’t be **complacent** after one win.'], ['**complaisant**', 'willing to please, obedient', 'The **complaisant** child did as told.'],
      ['**stationary**', 'not moving', 'The bus was **stationary**.'], ['**stationery**', 'paper, pens and other writing things', 'Buy **stationery** at the school store.'],
    ]), caption: 'Confusing word pairs' },
    { type: 'tip', text: '**Memory tricks**\n- station**e**ry has **e** for **envelope**; station**a**ry has **a** for **at rest**.\n- compl**i**ment: "**I** like your dress."\n- compl**e**ment **completes** something.\n- **queue**: the letters wait in a line: q-u-e-u-e.' },
    { type: 'mistake', text: '**Coarse** (rough) and **course** (lessons) sound exactly the same. Think about the **meaning** before you write.' },
  ],
  // ---------------------------------------------------------------- 4.8
  [T(8)]: [
    { type: 'text', text: '**The poem at a glance**\n- **Poet:** David Roth\n- **Event:** the **Special Olympics**, for athletes with **disabilities**. (The ordinary **Olympics** happen every **4 years**.)\n- **Race:** the **hundred-yard dash**, the last event of the day\n- **Big idea:** kindness and togetherness are **greater than winning**.\n\nRead the poem in your book (page 98). Here is what happens.' },
    { type: 'figure', svg: stack([
      ['1. The gathering', 'Athletes come from all over the country. Spectators gather around an old field to cheer.', '#4f46e5'],
      ['2. The start', 'Nine determined runners wait at the line, ready for the starting pistol. Bang!', '#0284c7'],
      ['3. The fall', 'The smallest runner stumbles and falls on the road. He cries out: his dreams seem destroyed.', '#be123c'],
      ['4. The turn', 'The other eight stop, turn around and go back to help him up.', '#059669'],
      ['5. Together', 'All nine join hands and WALK to the finish line together.', '#b45309'],
      ['6. The end', 'Nine gold medals! The crowd gives a standing ovation; nine faces beam with joy.', '#7c3aed'],
    ]), caption: 'The poem, stanza by stanza' },
    { type: 'text', text: '**Why "the banner could not have been more on the mark"**\nThe banner said **Special Olympics**. The runners showed what is truly **special**: caring for each other. So the banner was exactly right.\n\n**Poetic devices**\n- **Theme:** the main idea that runs through the whole poem. Here: **compassion and sportsmanship are more important than winning**. The title hints at it: everyone wins gold.\n- **Alliteration:** words close together that **begin with the same sound**. Example from the poem: "**d**reams … **d**ashed in the **d**irt". Others: "**s**tumbled and **s**taggered", "**b**ig **b**lue **b**all".' },
    { type: 'figure', svg: table(['Word', 'Meaning'], WORDS8.map(([a, b]) => [`**${a}**`, b])), caption: 'Word meanings' },
    { type: 'tip', text: 'The title is a puzzle: one race usually has **one** gold medal. Here there are **nine**, because all nine finished **together**.' },
    { type: 'mistake', text: 'Alliteration is about the **first sound** of words, not the last. "Cat" and "hat" **rhyme**; "cat" and "kite" **alliterate**.' },
  ],
  // ---------------------------------------------------------------- 4.9
  [T(9)]: [
    { type: 'text', text: '**Expressing sympathy**\nWhen someone is sad or has lost, we show we **understand** and **care**.\n- "I’m so sorry to hear that."\n- "I’m extremely sorry that you lost."\n- "Don’t worry, there’s always another chance."\n- "That must be really hard for you."\n- "You played really well. Better luck next time!"' },
    { type: 'figure', svg: table(['Situation', 'A kind reply'], [['A friend lost a table tennis match', '“I’m sorry you lost. You played really well. There’s always another chance.”'], ['Your brother was not selected for the team', '“I’m so sorry. Keep practising and you’ll make it next time.”'], ['A classmate is ill', '“I’m sorry you’re not well. Get well soon!”']]), caption: 'Sympathy in action' },
    { type: 'text', text: '**Pronunciation: final consonant clusters**\nA **consonant cluster** is two or more consonant sounds together with no vowel between them. Many words **end** in one:\n- heal**th**, fir**st**, seco**nd**, thi**rd**, wor**th**, wrin**kle**, a**ble**, dra**ft**, stre**ngth**\n\nSay every sound at the end. Don’t drop it: *firs* ✗ → *first* ✓.' },
    { type: 'tip', text: 'Sympathy = **I’m sorry** + **something kind or hopeful**.' },
    { type: 'mistake', text: '"I told you so!" or "Ha, you lost!" is **not** sympathy: it hurts more.' },
  ],
  // ---------------------------------------------------------------- 4.10
  [T(10)]: [
    { type: 'text', text: '**What is a formal letter?**\n- Written to people we **don’t know personally**: a principal, an officer, a company.\n- Used for **requests, permission, complaints, orders** and official work.\n- **Tone:** polite, serious and to the point. No slang, no jokes.' },
    { type: 'figure', svg: stack([
      ['1. Sender’s address', 'your address (top left)', '#4f46e5'],
      ['2. Date', 'e.g. 5 January 2027', '#0284c7'],
      ['3. Receiver’s name / designation and address', 'The Principal, ABC School, City', '#0f766e'],
      ['4. Subject', 'one short line: what the letter is about', '#059669'],
      ['5. Salutation', 'Sir / Madam / Respected Sir', '#b45309'],
      ['6. Body', 'Para 1: introduction (why you write). Para 2–3: details. Para 4: conclusion (what you request, thank them)', '#be123c'],
      ['7. Closing', 'Yours sincerely / Yours faithfully', '#db2777'],
      ['8. Name (and signature)', 'your full name, class', '#7c3aed'],
    ]), caption: 'Format of a formal letter (in order)' },
    { type: 'example', title: 'Sample: request for an extra sports period', problem: 'Write a letter to your principal, on behalf of your class, asking for an extra sports period.', steps: [
      'Class 7 B, ABC School, Pune\n\n5 January 2027\n\nThe Principal\nABC School, Pune',
      '**Subject:** Request for an extra sports period',
      'Respected Madam,',
      'I am writing on behalf of the students of Class 7 B to request one more sports period every week.',
      'At present we have only one sports period a week. It is too short to finish a match, and many of us never get a turn.',
      'An extra period would keep us fit and help us work as a team. We also promise to keep up with our studies.',
      'We hope you will kindly consider our request. Thank you.',
      'Yours sincerely,\nRiya Sharma\nClass Monitor, 7 B',
    ] },
    { type: 'tip', text: 'Remember the order: **A-D-R-S-S-B-C-N** → **A**ddress, **D**ate, **R**eceiver, **S**ubject, **S**alutation, **B**ody, **C**losing, **N**ame.' },
    { type: 'mistake', text: 'Do not write "Dear friend", "Love" or "Your loving student" in a formal letter. Use **Sir/Madam** and **Yours sincerely**.' },
  ],
};

// ============================== RECIPE DATA ==============================

const PHRASES: [string, string, string][] = [
  ['**Keeping my room clean** makes Mother happy.', 'Noun phrase', 'It is the subject: WHAT makes Mother happy?'],
  ['She enjoys **visiting her grandmother**.', 'Noun phrase', 'It is the object: she enjoys WHAT?'],
  ['**Playing football** is Arif’s favourite hobby.', 'Noun phrase', 'It is the subject of the sentence.'],
  ['He gave **the crying child** a toy.', 'Noun phrase', 'It names a person (who got the toy?).'],
  ['I love **reading story books**.', 'Noun phrase', 'It is the object: I love WHAT?'],
  ['**The tall boy at the gate** is my cousin.', 'Noun phrase', 'It is the subject: WHO is my cousin?'],
  ['They remembered **the last match**.', 'Noun phrase', 'It is the object: remembered WHAT?'],
  ['**Winning every game** is not everything.', 'Noun phrase', 'It is the subject.'],
  ['The runner **in the red shirt** won.', 'Adjective phrase', 'It describes the runner: WHICH runner?'],
  ['Those toys are **very expensive**.', 'Adjective phrase', 'It describes the toys.'],
  ['The exercises were **fairly difficult**.', 'Adjective phrase', 'It describes the exercises.'],
  ['A girl **with long hair** sang a song.', 'Adjective phrase', 'It describes the girl: WHICH girl?'],
  ['I bought a box **full of crayons**.', 'Adjective phrase', 'It describes the box.'],
  ['The house **on the hill** is old.', 'Adjective phrase', 'It tells WHICH house.'],
  ['The match was **very important** for the Blues.', 'Adjective phrase', 'It describes the match.'],
  ['He wore a cap **of bright blue colour**.', 'Adjective phrase', 'It describes the cap: what kind?'],
  ['Time goes by **very quickly**.', 'Adverb phrase', 'It tells HOW time goes by.'],
  ['Manish got home **rather late**.', 'Adverb phrase', 'It tells WHEN he got home.'],
  ['I was born **in this hospital**.', 'Adverb phrase', 'It tells WHERE.'],
  ['The plane flew **over the field**.', 'Adverb phrase', 'It tells WHERE the plane flew.'],
  ['We will win **in the next match**.', 'Adverb phrase', 'It tells WHEN.'],
  ['The fans stood **on both sides of the ground**.', 'Adverb phrase', 'It tells WHERE they stood.'],
  ['She finished the race **with great speed**.', 'Adverb phrase', 'It tells HOW she finished.'],
  ['Arif rubbed his knees **in a careful way**.', 'Adverb phrase', 'It tells HOW he rubbed them.'],
  ['We play **every evening**.', 'Adverb phrase', 'It tells WHEN we play.'],
];
const PHRASE_KINDS = ['Noun phrase', 'Adjective phrase', 'Adverb phrase'];

const CLAUSES: [string, string, string][] = [
  ['**What he did** was right.', 'Noun clause', 'It is the subject: WHAT was right?'],
  ['Arif realised **that it was the goalkeeper**.', 'Noun clause', 'It is the object of "realised".'],
  ['**Whatever you learn** will help you.', 'Noun clause', 'It is the subject.'],
  ['She knows **that he will pass**.', 'Noun clause', 'It is the object: she knows WHAT?'],
  ['We wondered **why they were late**.', 'Noun clause', 'It is the object of "wondered".'],
  ['I believe **that honesty is the best policy**.', 'Noun clause', 'It is the object of "believe".'],
  ['**What you said** made me think.', 'Noun clause', 'It is the subject.'],
  ['Tell me **where you live**.', 'Noun clause', 'It is the object: tell me WHAT?'],
  ['The player **who was marking him** was surprised.', 'Adjective clause', 'It describes the player: WHICH player?'],
  ['I like the book **that you gave me**.', 'Adjective clause', 'It describes the book.'],
  ['Pizza, **which most people love**, is not healthy.', 'Adjective clause', 'It describes pizza.'],
  ['The person **who was shouting** left.', 'Adjective clause', 'It describes the person.'],
  ['This is the house **where I was born**.', 'Adjective clause', 'It describes the house: WHICH house?'],
  ['The goalpost, **which was empty**, was right in front of him.', 'Adjective clause', 'It describes the goalpost.'],
  ['I met a girl **whose brother plays cricket**.', 'Adjective clause', 'It describes the girl.'],
  ['The dog **that barked all night** is ours.', 'Adjective clause', 'It tells WHICH dog.'],
  ['He stopped **because the goalkeeper was hurt**.', 'Adverb clause', 'It tells WHY he stopped.'],
  ['**After I have finished my work**, I will play.', 'Adverb clause', 'It tells WHEN.'],
  ['**Unless you work hard**, you will not pass.', 'Adverb clause', 'It tells on what CONDITION.'],
  ['I did it **as she requested**.', 'Adverb clause', 'It tells HOW I did it.'],
  ['**Everywhere we went**, people were friendly.', 'Adverb clause', 'It tells WHERE.'],
  ['We left **when the bell rang**.', 'Adverb clause', 'It tells WHEN we left.'],
  ['She smiled **as if she knew the secret**.', 'Adverb clause', 'It tells HOW she smiled.'],
  ['Sit **where you can see the board**.', 'Adverb clause', 'It tells WHERE to sit.'],
];
const CLAUSE_KINDS = ['Noun clause', 'Adjective clause', 'Adverb clause'];

const ADV_CLAUSE: [string, string, string][] = [
  ['**After I have finished my work**, I will play.', 'Time', '"After…" tells WHEN.'],
  ['We left **when the bell rang**.', 'Time', '"When…" tells WHEN.'],
  ['**Before the match began**, Arif rubbed his knees.', 'Time', '"Before…" tells WHEN.'],
  ['I waited **till the bus came**.', 'Time', '"Till…" tells WHEN.'],
  ['Sit **where you can see the board**.', 'Place', '"Where…" tells WHERE.'],
  ['**Everywhere we went**, people were friendly.', 'Place', '"Everywhere…" tells WHERE.'],
  ['He went **where the Blues had gathered**.', 'Place', '"Where…" tells WHERE.'],
  ['He ran fast **because his team needed a win**.', 'Reason', '"Because…" tells WHY.'],
  ['**As it was raining**, we stayed inside.', 'Reason', '"As…" here means "because".'],
  ['She was happy **since she had won**.', 'Reason', '"Since…" here means "because".'],
  ['I did it **as she requested**.', 'Manner', 'It tells HOW I did it.'],
  ['He acted **as if he did not want the Blues to win**.', 'Manner', '"As if…" tells HOW he acted.'],
  ['She sang **like a bird sings**.', 'Manner', 'It tells HOW she sang.'],
  ['**Unless you work hard**, you will not pass.', 'Condition', '"Unless…" gives a CONDITION.'],
  ['**If you practise daily**, you will improve.', 'Condition', '"If…" gives a CONDITION.'],
  ['We won’t lose **unless you concede a goal**.', 'Condition', '"Unless…" gives a CONDITION.'],
];
const ADV_KINDS = ['Time', 'Place', 'Reason', 'Manner', 'Condition'];

const PHRASE_OR_CLAUSE: [string, string, string][] = [
  ['after the match', 'Phrase', 'No subject + verb.'], ['after the match ended', 'Clause', '"match" + "ended".'],
  ['in the red shirt', 'Phrase', 'No verb.'], ['who wore the red shirt', 'Clause', '"who" + "wore".'],
  ['near the goalpost', 'Phrase', 'No verb.'], ['because he was hurt', 'Clause', '"he" + "was".'],
  ['with great speed', 'Phrase', 'No verb.'], ['when the whistle blew', 'Clause', '"whistle" + "blew".'],
  ['on both sides of the ground', 'Phrase', 'No verb.'], ['that you gave me', 'Clause', '"you" + "gave".'],
  ['very quickly', 'Phrase', 'No verb.'], ['unless you concede a goal', 'Clause', '"you" + "concede".'],
];

// ---- conditional sentences: each row gives the 3 types of one idea
type Cond = { if1: string; main1: string; if2: string; main2: string; if3: string; main3: string };
const COND: Cond[] = [
  { if1: 'it rains', main1: 'we will stay inside', if2: 'it rained', main2: 'we would stay inside', if3: 'it had rained', main3: 'we would have stayed inside' },
  { if1: 'you practise every day', main1: 'you will win', if2: 'you practised every day', main2: 'you would win', if3: 'you had practised every day', main3: 'you would have won' },
  { if1: 'he injures his leg', main1: 'he will play badly', if2: 'he injured his leg', main2: 'he would play badly', if3: 'he had injured his leg', main3: 'he would have played badly' },
  { if1: 'I wake up early', main1: 'I will go for a swim', if2: 'I woke up early', main2: 'I would go for a swim', if3: 'I had woken up early', main3: 'I would have gone for a swim' },
  { if1: 'she studies hard', main1: 'she will pass', if2: 'she studied hard', main2: 'she would pass', if3: 'she had studied hard', main3: 'she would have passed' },
  { if1: 'we hurry', main1: 'we will catch the train', if2: 'we hurried', main2: 'we would catch the train', if3: 'we had hurried', main3: 'we would have caught the train' },
  { if1: 'Arif shoots', main1: 'the Blues will score', if2: 'Arif shot', main2: 'the Blues would score', if3: 'Arif had shot', main3: 'the Blues would have scored' },
  { if1: 'you water the plant', main1: 'it will grow', if2: 'you watered the plant', main2: 'it would grow', if3: 'you had watered the plant', main3: 'it would have grown' },
  { if1: 'they ask me', main1: 'I will help them', if2: 'they asked me', main2: 'I would help them', if3: 'they had asked me', main3: 'I would have helped them' },
  { if1: 'the bus comes late', main1: 'we will walk', if2: 'the bus came late', main2: 'we would walk', if3: 'the bus had come late', main3: 'we would have walked' },
  { if1: 'I find your pen', main1: 'I will give it back', if2: 'I found your pen', main2: 'I would give it back', if3: 'I had found your pen', main3: 'I would have given it back' },
  { if1: 'Mother sees this mess', main1: 'she will be angry', if2: 'Mother saw this mess', main2: 'she would be angry', if3: 'Mother had seen this mess', main3: 'she would have been angry' },
];
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

const UNLESS: [string, string, string[], string][] = [
  ['You will not pass ____ you work hard.', 'unless', ['if', 'because', 'when'], 'unless = if … not: you will not pass if you do not work hard.'],
  ['She had better hurry ____ she wants to be left behind.', 'unless', ['if', 'so', 'because'], 'She must hurry, if she does NOT want to be left behind.'],
  ['We will miss the train ____ we hurry.', 'unless', ['if', 'when', 'and'], 'We will miss it if we do NOT hurry.'],
  ['I will take you out to dinner ____ I get this promotion.', 'if', ['unless', 'but', 'although'], 'The dinner happens IF the promotion comes.'],
  ['____ you heat ice, it melts.', 'If', ['Unless', 'Although', 'But'], 'A simple condition: if.'],
  ['The dog will not bite ____ you tease it.', 'unless', ['if', 'because', 'since'], 'It will not bite if you do NOT tease it.'],
  ['Would you buy these shoes ____ you had the money?', 'if', ['unless', 'so', 'but'], 'A type 2 condition with "if".'],
  ['Don’t call me ____ it is urgent.', 'unless', ['if', 'because', 'when'], 'Call only if it IS urgent: don’t call if it is not.'],
];

// ---- confusing words: [sentence, right, the other word, why]
const CONFUSE: [string, string, string, string][] = [
  ['She joined a three-year ____ in nutrition.', 'course', 'coarse', 'course = a set of lessons.'],
  ['The ____ sand hurt my bare feet.', 'coarse', 'course', 'coarse = rough.'],
  ['The main ____ of the dinner was biryani.', 'course', 'coarse', 'course = part of a meal.'],
  ['This towel feels ____ and scratchy.', 'coarse', 'course', 'coarse = rough.'],
  ['The music was our ____ to start dancing.', 'cue', 'queue', 'cue = a signal.'],
  ['There was a long ____ at the stadium entrance.', 'queue', 'cue', 'queue = a line of people.'],
  ['Please stand in the ____ and wait your turn.', 'queue', 'cue', 'queue = a line.'],
  ['The actor waited for his ____ to walk on stage.', 'cue', 'queue', 'cue = a signal.'],
  ['Gulab jamuns and ice cream ____ each other.', 'complement', 'compliment', 'complement = go well together.'],
  ['The coach paid the athletes a ____ for their hard work.', 'compliment', 'complement', 'compliment = praise.'],
  ['“What a lovely drawing!” was a nice ____.', 'compliment', 'complement', 'compliment = praise.'],
  ['A red scarf will ____ your white dress.', 'complement', 'compliment', 'complement = make complete, go well with.'],
  ['The team became ____ after winning and stopped practising.', 'complacent', 'complaisant', 'complacent = too pleased with oneself.'],
  ['The ____ child obeyed every instruction.', 'complaisant', 'complacent', 'complaisant = willing to please.'],
  ['The bus remained ____ in the traffic jam.', 'stationary', 'stationery', 'stationary = not moving.'],
  ['We bought colourful ____ from the school store.', 'stationery', 'stationary', 'stationery = pens, paper and so on.'],
  ['Pencils, erasers and envelopes are all ____.', 'stationery', 'stationary', 'e for envelope: stationery.'],
  ['A ____ car does not move.', 'stationary', 'stationery', 'a for at rest: stationary.'],
];
const CONFUSE_MEANING: Pair[] = [
  ['course', 'a set of lessons'], ['coarse', 'rough'], ['cue', 'a signal'], ['queue', 'a line of people waiting'],
  ['complement', 'goes well with something'], ['compliment', 'praise'], ['complacent', 'too pleased with oneself'], ['complaisant', 'eager to please, obedient'],
  ['stationary', 'not moving'], ['stationery', 'pens, paper and envelopes'],
];

const SPORT_PLACE: Pair[] = [
  ['tennis', 'court'], ['badminton', 'court'], ['ice skating', 'rink'], ['swimming', 'pool'], ['running', 'track'],
  ['boxing', 'ring'], ['golf', 'course'], ['skiing', 'slope'], ['football', 'field'], ['surfing', 'waves'],
];
const SPORT_THING: Pair[] = [
  ['cricket', 'bat and stumps'], ['tennis', 'racket'], ['badminton', 'shuttlecock'], ['boxing', 'gloves'], ['golf', 'club'],
  ['skating', 'skates'], ['skiing', 'skis'], ['surfing', 'surfboard'], ['swimming', 'goggles'], ['football', 'goalpost'],
];
const SPORT_PEOPLE: Pair[] = [
  ['controls a football match', 'referee'], ['controls a cricket match', 'umpire'], ['trains the players', 'coach'], ['leads the team', 'captain'],
  ['guards the goal', 'goalkeeper'], ['watches the game', 'spectator'],
];

const SYMPATHY: [string, string, string[], string][] = [
  ['Your friend lost the table tennis final. What do you say?', '“I’m sorry you lost. You played really well.”', ['“I knew you would lose.”', '“Table tennis is a boring game.”', '“Good, now I can win next year.”'], 'Say sorry, then something kind.'],
  ['Your brother was not chosen for the football team. What is a kind reply?', '“Don’t worry, there’s always another chance.”', ['“You are just not good enough.”', '“I told you so!”', '“Why do you even play?”'], 'Give hope for next time.'],
  ['A classmate’s pet is ill. What do you say?', '“I’m so sorry to hear that. I hope it gets better soon.”', ['“It’s only a pet.”', '“My pet is much healthier.”', '“So what?”'], 'Show you care.'],
  ['Which sentence shows sympathy?', '“That must be really hard for you.”', ['“That’s your own fault.”', '“Stop crying.”', '“I don’t care.”'], 'Sympathy means understanding someone’s feelings.'],
  ['Your friend failed a test after studying hard. What do you say?', '“I’m sorry. You worked hard; you’ll do better next time.”', ['“You should have studied.”', '“I got full marks.”', '“Tests don’t matter.”'], 'Be kind and hopeful.'],
  ['Which phrase is used to express sympathy?', '“I’m extremely sorry that…”', ['“Congratulations on…”', '“Well done for…”', '“Hurry up and…”'], 'Congratulations and well done are for good news.'],
];
const CLUSTER: [string, string, string[], string][] = [
  ['Which word ENDS with a consonant cluster?', 'first', ['sofa', 'tree', 'happy'], 'f-i-r-**st**: s and t come together at the end.'],
  ['Which word ENDS with a consonant cluster?', 'health', ['hello', 'heavy', 'tea'], 'hea-**lth**: l and th come together.'],
  ['Which word ENDS with a consonant cluster?', 'strength', ['story', 'sky', 'straw'], 'stre-**ngth**: many consonant sounds at the end. (Story, sky and straw have clusters only at the START.)'],
  ['Which word ENDS with a consonant cluster?', 'draft', ['drama', 'draw', 'dry'], 'dra-**ft**: f and t at the end.'],
  ['Which word ENDS with a consonant cluster?', 'desk', ['day', 'dew', 'do'], 'de-**sk**: s and k at the end.'],
  ['Which word ENDS with a consonant cluster?', 'jumped', ['jolly', 'joy', 'jaw'], 'jum-**pt**: p and t sounds at the end.'],
];

const LETTER_ORDER: Pair[] = [
  ['Sender’s address', '1st'], ['Date', '2nd'], ['Receiver’s address', '3rd'], ['Subject', '4th'], ['Salutation (Sir/Madam)', '5th'], ['Body', '6th'], ['Closing (Yours sincerely)', '7th'], ['Name and signature', '8th'],
];

// ============================== RECIPES ==============================

export const generators: Generator[] = [
  // 4.1 A Goal Not Scored
  matchGen('en4-words1', T(1), 1, 'words from the story', 'Match each word with its meaning.', WORDS1, 'Word', 'Meaning'),
  pairGen('en4-words1q', T(1), 2, 'words from the story', (x) => `What does "${x}" mean?`, WORDS1),
  pairGen('en4-who1', T(1), 1, 'people in the story', (x) => `Who is ${x}?`, [
    ['Arif', 'the star player of the Blue House'], ['Vikas', 'the captain of the Blues'], ['Santosh', 'the goalkeeper of the Blues'], ['Praveen', 'the goalkeeper of the Reds'], ['Mr Sahu', 'the referee (the sports teacher)'],
  ], 'Blues: Arif, Vikas, Santosh. Reds: Praveen. Referee: Mr Sahu.'),
  tfGen('en4-tf1', T(1), 1, 'A Goal Not Scored', [
    ['The Blue House had never beaten the Red House.', true, 'The Reds said they had never lost to the Blues.'],
    ['The Red House was known as an aggressive team.', true, 'They played rough.'],
    ['The match was easier than Arif had imagined.', false, 'It was tougher: the Reds marked him closely.'],
    ['The Reds ignored Arif during the match.', false, 'They marked him closely because he was the best Blue player.'],
    ['Arif took advantage of the open goal.', false, 'He stopped and called the referee.'],
    ['The match ended in a draw.', true, 'Neither team scored; each got one point.'],
    ['The whole Blue team stayed angry with Arif.', false, 'Santosh defended him and the team agreed.'],
    ['The referee had noticed the injured goalkeeper before Arif did.', false, 'He had not noticed; Arif showed him.'],
    ['After this match the Reds became more polite players.', true, 'Arif’s gesture touched a chord with them.'],
    ['The Blues needed only a draw to reach the finals.', false, 'They needed a WIN (2 points).'],
  ]),
  mcGen('en4-mc1', T(1), 2, 'A Goal Not Scored', [
    ['Why was the match so important for the Blues?', 'They needed a win to get into the finals', ['It was the final of the tournament', 'The principal was watching', 'They had never played before'], 'A win = 2 points = finals.'],
    ['Why did the Reds mark Arif closely?', 'He was the best player of the Blues', ['He was new in the team', 'He had hurt their captain', 'He was the referee’s son'], 'Stop the star, stop the team.'],
    ['Why did Arif not shoot at the empty goal?', 'The goalkeeper was injured and the referee had not noticed', ['He was too tired to kick', 'His captain told him not to', 'The ball was out of play'], 'He chose fair play.'],
    ['How did Arif get away from his marker?', 'He ran to the ball, stopped suddenly and turned back', ['He pushed the marker to the ground', 'He asked the referee for help', 'He hid behind the goalpost'], 'The marker was caught off guard.'],
    ['Who defended Arif after the match?', 'Santosh, the goalkeeper of the Blues', ['Vikas, the captain', 'Praveen', 'Mr Sahu'], 'He said winning is not that important.'],
    ['What happened to Praveen?', 'He was badly hurt and carried off unconscious', ['He scored the winning goal', 'He was sent off for rough play', 'He became the referee'], 'Another Red took his place in goal.'],
    ['What lesson did the Reds learn?', 'There is more to a game than just winning', ['Rough play always wins', 'Never trust the referee', 'Goalkeepers are not important'], 'They became more polite players.'],
    ['What did Santosh say a goal over the injured goalkeeper would be?', 'A meaningless victory', ['A brilliant victory', 'A lucky victory', 'A great revenge'], 'Winning unfairly means nothing.'],
    ['What happened in last year’s final?', 'The Reds turned rough and scored two late goals', ['The Blues won easily', 'It was cancelled because of rain', 'Arif scored a hat-trick'], 'The Blues led at half-time, then lost.'],
  ]),
  fibGen('en4-fib1', T(1), 2, 'A Goal Not Scored', [
    ['Arif played for the ____ House.', ['Blue', 'Blues'], 'His captain was Vikas.'],
    ['The main strength of the Reds was their goalkeeper, ____.', ['Praveen'], 'He had stopped many attempts.'],
    ['The referee was the sports teacher, Mr ____.', ['Sahu'], 'Mr Sahu blew the whistle.'],
    ['In the USA and Canada, football is called ____.', ['soccer'], 'Same game, different name.'],
    ['The match ended in a ____, with no goals.', ['draw', 'tie'], 'Each team got one point.'],
    ['Captain Vikas wanted a victory at any ____.', ['cost'], '"Victory at any cost."'],
    ['A football team has ____ players on the field.', ['11', 'eleven'], 'Eleven on each side.'],
  ]),
  // 4.2 Phrases
  kindGen('en4-phrase', T(2), 2, 'phrases', PHRASE_KINDS, PHRASES, 'Ask what the bold words do: name a thing (noun), describe a noun (adjective), or tell how/when/where (adverb)?'),
  recipe('en4-phrase-q', T(2), 1,
    { given: 'A group of words.', find: 'Is it a phrase or a clause?', start: 'Look for a subject AND a verb. If both are there, it is a clause.' },
    (r) => {
      const [g, k, why] = r.pick(PHRASE_OR_CLAUSE);
      return mcq4(`Is "${g}" a phrase or a clause?`, k, [k === 'Phrase' ? 'Clause' : 'Phrase'], ['A clause has a subject and a verb. A phrase does not.'], [why, `→ ${k}`]);
    }),
  tfGen('en4-tf2', T(2), 1, 'phrases', [
    ['A phrase has no finite verb.', true, 'That is what makes it a phrase.'],
    ['A phrase always makes complete sense on its own.', false, 'It does not; it is part of a sentence.'],
    ['An adverb phrase can tell us where something happens.', true, 'Adverb phrases answer how, when or where.'],
    ['An adjective phrase describes a verb.', false, 'It describes a NOUN.'],
    ['A noun phrase can be the subject of a sentence.', true, '"Keeping my room clean" makes Mother happy.'],
    ['"in the next match" tells us when.', true, 'So it is an adverb phrase.'],
  ]),
  // 4.3 Clauses
  kindGen('en4-clause', T(3), 2, 'clauses', CLAUSE_KINDS, CLAUSES, 'Is the bold clause a thing (noun), does it describe a noun (adjective), or tell how/when/where/why/if (adverb)?'),
  kindGen('en4-advcl', T(3), 3, 'adverb clauses', ADV_KINDS, ADV_CLAUSE, 'Ask: when? where? why? how? on what condition?'),
  recipe('en4-main', T(3), 2,
    { given: 'A sentence with two clauses.', find: 'The MAIN clause: the part that makes sense on its own.', start: 'Cover one part with your hand. Does the other part still make sense?' },
    (r) => {
      const s = r.pick<[string, string, string]>([
        ['We won’t lose unless you concede a goal.', 'We won’t lose', 'unless you concede a goal'],
        ['She knows that he will pass.', 'She knows', 'that he will pass'],
        ['I like the book that you gave me.', 'I like the book', 'that you gave me'],
        ['When the whistle blew, the match began.', 'the match began', 'When the whistle blew'],
        ['Arif stopped because the goalkeeper was hurt.', 'Arif stopped', 'because the goalkeeper was hurt'],
        ['If you practise daily, you will improve.', 'you will improve', 'If you practise daily'],
        ['The boy who won the race is my friend.', 'The boy is my friend', 'who won the race'],
      ]);
      return mcq4(`Which is the MAIN clause? "${s[0]}"`, s[1], [s[2], 'There is no main clause', 'Both are subordinate clauses'], ['The main clause can stand alone.'], [`"${s[1]}" makes sense alone. "${s[2]}" does not.`]);
    }),
  // 4.4 Sports words
  pairGen('en4-place', T(4), 1, 'where sports are played', (x) => `Where is ${x} played (or done)?`, SPORT_PLACE, 'Court, rink, pool, track, ring, course…'),
  matchGen('en4-thing', T(4), 1, 'sports and what they use', 'Match each sport with something used in it.', SPORT_THING, 'Sport', 'Used'),
  pairGen('en4-people', T(4), 2, 'people in sport', (x) => `Who ${x}?`, SPORT_PEOPLE),
  oddGen('en4-odd', T(4), 2, 'sports words', [
    ['a place where a sport is played', ['court', 'rink', 'track', 'pool', 'ring'], ['racket', 'whistle', 'medal']],
    ['something a player uses', ['racket', 'bat', 'gloves', 'skates'], ['spectator', 'stadium', 'referee']],
    ['a person in a game', ['referee', 'umpire', 'coach', 'goalkeeper'], ['pitch', 'shuttlecock', 'net']],
  ]),
  // 4.5 Kipchoge Keino
  matchGen('en4-words5', T(5), 1, 'words from the chapter', 'Match each word with its meaning.', WORDS5, 'Word', 'Meaning'),
  pairGen('en4-year', T(5), 2, 'Kip Keino’s life', (x) => `When did this happen? ${x}`, [
    ['Kip set a Kenyan record in the mile.', '1962'], ['Kip ran in the Tokyo Olympics and came fifth in the 5,000 m.', '1964'],
    ['Kip won gold in the 1,500 m in Mexico City.', '1968'], ['Kip won gold in the steeplechase in Munich.', '1972'], ['Kip retired from running.', '1973'], ['The Kip Keino School was opened.', '2000'],
  ], 'Tokyo 1964, Mexico City 1968, Munich 1972.'),
  tfGen('en4-tf5', T(5), 1, 'Kipchoge Keino', [
    ['Kip Keino was from Kenya.', true, 'One of Kenya’s greatest Olympic athletes.'],
    ['As a boy, Kip ran barefoot to school and back.', true, 'About 6.5 km each way, twice a day.'],
    ['Kip won the 10,000 m in 1968.', false, 'He collapsed and was disqualified. Naftali Temu won.'],
    ['Kip was ill with a gallbladder infection at the 1968 Olympics.', true, 'The doctor told him not to run.'],
    ['Kip went to the 1,500 m final by bus all the way.', false, 'The bus got stuck in traffic; he ran the last 2 miles.'],
    ['Kip beat Jim Ryun by 20 metres in the 1,500 m final.', true, 'The biggest winning distance in that event at the time.'],
    ['Kip was raised by his grandparents.', false, 'His aunt raised him.'],
    ['Kip helped make high-altitude training popular.', true, 'He trained 1,800 m above sea level.'],
    ['Kip and his wife opened a home for orphans.', true, 'The Kip Keino Children’s Home, in Eldoret.'],
  ]),
  mcGen('en4-mc5', T(5), 2, 'Kipchoge Keino', [
    ['What job did Kip do before he became an athlete?', 'Physical training instructor in the police', ['Farmer', 'School teacher', 'Bus driver'], 'In the Kenyan police force.'],
    ['Whom did Kip beat in the 1968 1,500 m final?', 'Jim Ryun', ['Naftali Temu', 'Pele', 'Serena Williams'], 'Ryun had not lost the 1,500 m in 3 years.'],
    ['Why did Kip nearly miss the 1,500 m final?', 'He overslept and his bus got stuck in traffic', ['He forgot the date', 'He had a broken leg', 'His shoes were stolen'], 'He ran the last 2 miles to the stadium.'],
    ['What training method did Kip help make popular?', 'Training at high altitude', ['Training under water', 'Training at night only', 'Training with weights'], '1,800 m above sea level.'],
    ['Which tribe did Kip belong to?', 'Nandi', ['Masai', 'Zulu', 'Kikuyu'], 'Kipchoge is a Nandi name.'],
    ['What does "Kipchoge" mean?', 'Born near the grain store', ['Fast runner', 'Son of a king', 'Strong as a lion'], 'A Nandi expression.'],
    ['What is a steeplechase?', 'A race over hurdles and water jumps', ['A race on horses', 'A swimming race', 'A relay race'], 'Kip won it in 1972.'],
    ['What did Kip do in the 10,000 m after he collapsed?', 'He got up and finished the race', ['He went to hospital at once', 'He gave up running for ever', 'He won the race'], 'He was disqualified but still finished.'],
  ]),
  fibGen('en4-fib5', T(5), 2, 'Kipchoge Keino', [
    ['Kip Keino came from the country of ____.', ['Kenya'], 'An East African country.'],
    ['Kip’s wife was called ____.', ['Phyllis'], 'Together they opened a children’s home.'],
    ['Kip’s farm was in ____, Kenya.', ['Eldoret'], 'It became an orphanage.'],
    ['In 1968 the Olympics were held in ____ City.', ['Mexico'], 'Mexico City.'],
    ['In 1972 the Olympics were held in ____.', ['Munich'], 'In West Germany then.'],
    ['Kip was brought up by his ____ after his parents died.', ['aunt'], 'His aunt raised him.'],
  ]),
  // 4.6 Conditionals
  recipe('en4-cond-main', T(6), 2,
    { given: 'A conditional sentence with the main verb missing.', find: 'The verb form that matches the if-clause.', start: 'Look at the if-clause: present → will; past → would; had → would have.' },
    (r) => {
      const c = r.pick(COND), t = r.pick([1, 2, 3]);
      const ifc = t === 1 ? c.if1 : t === 2 ? c.if2 : c.if3, right = t === 1 ? c.main1 : t === 2 ? c.main2 : c.main3;
      return mcq4(`Complete: "If ${ifc}, ____."`, right, [c.main1, c.main2, c.main3].filter((x) => x !== right), ['present → will, past → would, had + past participle → would have.'], [`The if-clause is type ${t}, so: ${cap(`If ${ifc}, ${right}.`)}`]);
    }),
  recipe('en4-cond-if', T(6), 2,
    { given: 'A conditional sentence with the if-part missing.', find: 'The if-clause that matches the main clause.', start: 'will → present; would → past; would have → had + past participle.' },
    (r) => {
      const c = r.pick(COND), t = r.pick([1, 2, 3]);
      const main = t === 1 ? c.main1 : t === 2 ? c.main2 : c.main3, right = t === 1 ? c.if1 : t === 2 ? c.if2 : c.if3;
      return mcq4(`Complete: "If ____, ${main}."`, right, [c.if1, c.if2, c.if3].filter((x) => x !== right), ['Look at the main clause: will, would or would have?'], [`${cap(`If ${right}, ${main}.`)} (type ${t})`]);
    }),
  recipe('en4-cond-type', T(6), 3,
    { given: 'A full conditional sentence.', find: 'Which type it is: 1, 2 or 3.', start: 'Type 1 uses will, type 2 uses would, type 3 uses would have.' },
    (r) => {
      const c = r.pick(COND), t = r.pick([1, 2, 3]);
      const s = t === 1 ? `If ${c.if1}, ${c.main1}.` : t === 2 ? `If ${c.if2}, ${c.main2}.` : `If ${c.if3}, ${c.main3}.`;
      const names = ['Type 1: a real, likely future', 'Type 2: an imagined or unlikely situation', 'Type 3: the past, it did not happen'];
      return mcq4(`Which type is this? "${cap(s)}"`, names[t - 1], names.filter((_, i) => i !== t - 1), ['will → 1, would → 2, would have → 3.'], [`It uses "${t === 1 ? 'will' : t === 2 ? 'would' : 'would have'}", so it is type ${t}.`]);
    }),
  recipe('en4-unless', T(6), 1,
    { given: 'A sentence that needs "if" or "unless".', find: 'The sentence with the right word.', start: 'Try "if … not" in place of "unless". Does the sentence still mean the same?' },
    (r) => {
      const [q, right, wrong, why] = r.pick(UNLESS);
      const fill = (w: string) => q.replace('____', w);
      return mcq4('Which sentence is correct?', fill(right), r.shuffle(wrong).map(fill), ['unless = if … not.'], [why]);
    }),
  tfGen('en4-tf6', T(6), 2, 'conditional clauses', [
    ['"Unless" means "if … not".', true, 'Unless you hurry = if you do not hurry.'],
    ['We can say: "If it will rain, we will stay in."', false, 'No "will" in the if-clause: "If it rains, we will stay in."'],
    ['Type 3 conditionals talk about the past.', true, 'If he had come, I would have met him (he did not come).'],
    ['A conditional clause is a kind of adverb clause.', true, 'It tells on what condition.'],
    ['Type 2 uses "will" in the main clause.', false, 'Type 2 uses "would".'],
    ['The if-clause can come at the end of the sentence.', true, 'We will stay in if it rains.'],
  ]),
  // 4.7 Confusing words
  recipe('en4-confuse', T(7), 1,
    { given: 'A sentence with a missing word, and two words that look or sound alike.', find: 'The word with the right meaning.', start: 'Think of the meaning of each word, then read the sentence with each one.' },
    (r) => {
      const [s, right, other, why] = r.pick(CONFUSE);
      return mcq4(`Choose the correct word: ${s}`, right, [other], ['They sound alike, but the meanings are different.'], [why]);
    }),
  matchGen('en4-confuse-m', T(7), 2, 'confusing words', 'Match each word with its meaning.', CONFUSE_MEANING, 'Word', 'Meaning'),
  pairGen('en4-confuse-q', T(7), 2, 'confusing words', (x) => `What does "${x}" mean?`, CONFUSE_MEANING),
  tfGen('en4-tf7', T(7), 1, 'confusing words', [
    ['"Stationery" means pens, paper and envelopes.', true, 'e for envelope.'],
    ['A "queue" is a signal to do something.', false, 'A queue is a line; a cue is a signal.'],
    ['"Coarse" means rough.', true, 'coarse sand, coarse cloth.'],
    ['A "compliment" is something that goes well with another thing.', false, 'That is a complement; a compliment is praise.'],
    ['A "stationary" bus is not moving.', true, 'a for at rest.'],
    ['"Complacent" means too pleased with yourself to keep trying.', true, 'Don’t be complacent after one win.'],
  ]),
  // 4.8 Nine Gold Medals
  matchGen('en4-words8', T(8), 1, 'words from the poem', 'Match each word with its meaning.', WORDS8, 'Word', 'Meaning'),
  tfGen('en4-tf8', T(8), 1, 'Nine Gold Medals', [
    ['The race in the poem was the hundred-yard dash.', true, 'It was the final event.'],
    ['Ten runners started the race.', false, 'Nine runners.'],
    ['The tallest runner fell down.', false, 'The SMALLEST runner fell.'],
    ['The other runners went back to help the boy who fell.', true, 'All eight turned around.'],
    ['Only the winner got a gold medal.', false, 'All nine got gold medals.'],
    ['The crowd gave the runners a standing ovation.', true, 'Everyone stood and clapped.'],
    ['The race took place at the Special Olympics.', true, 'For athletes with disabilities.'],
    ['The runners crossed the finish line holding hands.', true, 'They walked together.'],
  ]),
  mcGen('en4-mc8', T(8), 2, 'Nine Gold Medals', [
    ['What is the theme of the poem?', 'Kindness and togetherness matter more than winning', ['Always try to finish first', 'Running is a dangerous sport', 'Medals are made of gold'], 'Everyone won by caring.'],
    ['Why were there nine gold medals?', 'All nine runners finished together', ['There were nine different races', 'The judges made a mistake', 'Nine schools sent medals'], 'They crossed the line holding hands.'],
    ['Which line has alliteration?', '“dreams … dashed in the dirt”', ['“the crowd stood up”', '“nine runners ran”', '“they held hands”'], 'd, d, d: the same first sound.'],
    ['Who is the poet?', 'David Roth', ['Ted Hughes', 'Manoj T. Thomas', 'Gerald Durrell'], 'Ted Hughes wrote My Brother Bert.'],
    ['What did the runners do when the small boy fell?', 'They turned back and helped him up', ['They ran faster to win', 'They called the referee', 'They stopped the race and went home'], 'All eight went back.'],
    ['How did the boy feel when he fell?', 'Frustrated and in pain: his dreams seemed destroyed', ['Happy and excited', 'Bored', 'Angry with the crowd'], 'He cried out in anguish.'],
    ['What is alliteration?', 'Words close together starting with the same sound', ['Words that rhyme at the end', 'A comparison using like or as', 'A long poem about a hero'], 'Like "big blue ball".'],
  ]),
  recipe('en4-allit', T(8), 2,
    { given: 'Four groups of words.', find: 'The one that shows alliteration.', start: 'Say each group aloud. Do the words START with the same sound?' },
    (r) => {
      const yesA = r.pick(['silly snakes slide slowly', 'Peter picked purple plums', 'big blue balloons', 'dreams dashed in the dirt', 'fast feet flying', 'wild wind whistled', 'happy hens hop']);
      const noA = r.shuffle(['the cat sat on the mat', 'a red apple fell', 'one day in June', 'the race was long', 'nine runners won', 'they held hands tightly']).slice(0, 3);
      return mcq4('Which group of words shows alliteration?', yesA, noA, ['Alliteration = the same FIRST sound, again and again.'], [`"${yesA}": the words begin with the same sound.`]);
    }),
  // 4.9 Speaking
  mcGen('en4-symp', T(9), 1, 'expressing sympathy', SYMPATHY, 'A sympathetic reply says sorry and adds something kind or hopeful.'),
  mcGen('en4-cluster', T(9), 2, 'consonant clusters at the end of words', CLUSTER, 'Say each word slowly. Listen to the LAST sounds: are two consonants together?'),
  tfGen('en4-tf9', T(9), 1, 'sympathy and pronunciation', [
    ['"Don’t worry, there’s always another chance" is a way of showing sympathy.', true, 'It comforts and gives hope.'],
    ['"I told you so!" shows sympathy.', false, 'It makes the person feel worse.'],
    ['A consonant cluster has a vowel between the consonants.', false, 'The consonants come together with no vowel.'],
    ['The word "first" ends in a consonant cluster.', true, 's + t.'],
    ['"Congratulations!" is used to express sympathy.', false, 'It is for good news.'],
  ]),
  // 4.10 Formal letter
  pairGen('en4-letter-order', T(10), 2, 'the format of a formal letter', (x) => `In a formal letter, where does this come? ${x}`, LETTER_ORDER, 'Address, Date, Receiver, Subject, Salutation, Body, Closing, Name.'),
  mcGen('en4-letter', T(10), 1, 'formal letters', [
    ['Which salutation is right for a formal letter to the principal?', 'Respected Madam,', ['Hi Ma’am!', 'Dear friend,', 'Hello there,'], 'Formal = Sir / Madam.'],
    ['Which closing is right for a formal letter?', 'Yours sincerely,', ['Lots of love,', 'Your best buddy,', 'Bye!'], 'Formal letters end with Yours sincerely or Yours faithfully.'],
    ['What is the tone of a formal letter?', 'Polite and serious', ['Funny and chatty', 'Angry and rude', 'Full of slang'], 'It is official.'],
    ['Who would you write a formal letter to?', 'The manager of a sports academy', ['Your best friend', 'Your grandmother', 'Your cousin'], 'Someone you do not know personally.'],
    ['What does the subject line do?', 'Says in one line what the letter is about', ['Gives your full address', 'Says thank you', 'Lists your friends’ names'], 'Short and clear.'],
    ['What goes in the last paragraph of the body?', 'The request or conclusion, and thanks', ['Your address', 'The date', 'A joke'], 'Para 4: conclusion.'],
  ]),
  oddGen('en4-letter-odd', T(10), 2, 'formal letters', [
    ['a good salutation for a formal letter', ['Sir,', 'Madam,', 'Respected Sir,', 'Respected Madam,'], ['Hi buddy!', 'Dear friend,']],
    ['a good closing for a formal letter', ['Yours sincerely,', 'Yours faithfully,', 'Yours truly,'], ['Lots of love,', 'Your best friend,']],
    ['a part of a formal letter', ['Subject', 'Salutation', 'Date', 'Body'], ['Byline', 'Headline']],
  ]),
  tfGen('en4-tf10', T(10), 1, 'formal letters', [
    ['The date comes after the sender’s address.', true, 'Address first, then date.'],
    ['A formal letter can begin with "Hi buddy!".', false, 'Use Sir or Madam.'],
    ['The subject line comes before the salutation.', true, 'Subject, then "Respected Sir/Madam".'],
    ['Formal letters are written to people we know very well.', false, 'Those are informal letters.'],
    ['A formal letter should be short and to the point.', true, 'No extra chatter.'],
  ]),
];

// ============================== QUESTION BANK ==============================

export const questions: Question[] = [
  ...bank(T(1), [
    mt(1, 'Match the person with who they are.', [['Arif', 'star player of the Blues'], ['Vikas', 'captain of the Blues'], ['Praveen', 'goalkeeper of the Reds'], ['Mr Sahu', 'the referee']], 'Blue team, Red team, or the teacher?', 'Person', 'Who'),
    mc(2, 'Which word best describes Arif at the end of the story?', 'Fair', ['Greedy', 'Lazy', 'Rude'], 'He chose not to score an unfair goal.', 'He showed fair play and kindness.'),
    mc(3, 'What does "touched a chord" mean in "Arif’s action touched a chord with the Reds"?', 'It made them feel deeply', ['It made them sing', 'It made them angry', 'It made them laugh'], 'Think of a feeling, not music.', 'His kindness moved them.'),
    yes(1, 'Arif signalled to the referee to show him the injured goalkeeper.', 'What did Arif do instead of shooting?', 'The referee then stopped the game.'),
    no(2, 'Vikas agreed with Arif straight away after the match.', 'How did the captain feel at first?', 'Vikas was angry at first; he agreed later.'),
    fib(1, 'The goalkeeper of the Blues was ____.', ['Santosh'], 'He defended Arif after the match.', 'Santosh, the Blue goalkeeper.'),
    wr(1, 2, 'Why did the Reds mark Arif so closely?', 'Arif was the **star player** of the Blues. The Reds knew that if they stopped him, the Blues could not score. So a Red player followed him everywhere and stopped him, even by force.', 'Who was he in the team?'),
    wr(2, 3, 'Why did Arif disobey his captain’s wish to win "at any cost"?', 'Arif saw that the goalkeeper, Praveen, was **badly injured** and the **referee had not noticed**. Scoring into the empty goal would be unfair: winning by using someone’s injury. Arif believed in **fair play**, so he stopped and called the referee. To him, a player’s safety mattered more than the win.', 'Think of fair play and safety.'),
    wr(3, 5, 'Does winning mean everything? Answer with examples from the story.', '**No, winning is not everything.**\n- Vikas wanted "victory at any cost", but Arif chose **fair play** over an easy goal.\n- Santosh said a goal over an injured goalkeeper would be a **meaningless** victory.\n- The Blues missed a chance to reach the finals, but they kept their **honour**.\n- Arif’s action changed the Reds: they became **more polite** players for years.\n\nSo the true sporting spirit is playing **fairly** and **caring** for others, win or lose.', 'Give your opinion, then 2–3 examples from the story.'),
    wr(2, 3, 'How did the attitude of the Reds change after the match?', 'The Reds were known as the **most aggressive** team; they played rough to win. Arif’s kind action **touched a chord** with them. In the remaining matches, and for the next few years, they became **more polite and gentle** players. They understood that there is something in a game **more than merely winning**.', 'Before → after.'),
  ]),
  ...bank(T(2), [
    mc(1, 'What is a phrase?', 'A group of words without a finite verb', ['A complete sentence', 'A group of words with a subject and a verb', 'A single word'], 'Does a phrase have a verb?', 'A phrase has no finite verb and does not make complete sense alone.'),
    mc(2, '"The girl **with the blue bag** is my sister." What does the bold phrase do?', 'Describes the girl', ['Tells when', 'Tells where she lives', 'Names an action'], 'Which girl?', 'It is an adjective phrase.'),
    fib(2, 'A phrase that tells us how, when or where is an ____ phrase.', ['adverb', 'adverbial'], 'It does the work of an adverb.', 'Adverb phrases answer how, when or where.'),
    yes(2, '"very expensive" is an adjective phrase in "Those toys are very expensive."', 'What does it describe?', 'It describes the toys.'),
    wr(2, 3, 'Write one sentence each with a noun phrase, an adjective phrase and an adverb phrase. Underline the phrase.', '- Noun phrase: *__Reading comics__ is my hobby.*\n- Adjective phrase: *The house __on the corner__ is ours.*\n- Adverb phrase: *We played __after lunch__.*', 'Noun = a thing. Adjective = describes a noun. Adverb = how, when, where.'),
  ]),
  ...bank(T(3), [
    mc(1, 'What does every clause have?', 'A subject and a finite verb', ['Only a noun', 'Only an adjective', 'A comma'], 'Phrase or clause?', 'A clause has a subject and a verb.'),
    mc(2, 'In "I met the boy who won the race", what kind of clause is "who won the race"?', 'Adjective clause', ['Noun clause', 'Adverb clause', 'Main clause'], 'Which boy?', 'It describes the boy.'),
    mc(3, '"I will wait **until you come back**." The bold clause is an adverb clause of…', 'time', ['place', 'reason', 'manner'], 'Until = when?', 'It tells WHEN.'),
    fib(2, 'A clause that cannot stand alone is called a ____ clause.', ['subordinate', 'dependent'], 'It depends on the main clause.', 'Subordinate (dependent) clause.'),
    no(1, 'A subordinate clause always makes complete sense on its own.', 'Can "because he was hurt" stand alone?', 'It needs a main clause.'),
    wr(3, 4, 'Write two sentences each with a noun clause, an adjective clause and an adverb clause. Underline the clause.', '- Noun: *I know __that you are right__.* / *__What she said__ was true.*\n- Adjective: *This is the pen __that I lost__.* / *The man __who helped us__ was kind.*\n- Adverb: *We stayed in __because it was raining__.* / *__When the bell rang__, we ran out.*', 'Noun = thing; adjective = describes; adverb = when, where, why, how, if.'),
  ]),
  ...bank(T(4), [
    mt(1, 'Match each sport with the place where it is played.', [['Tennis', 'court'], ['Ice skating', 'rink'], ['Boxing', 'ring'], ['Running', 'track']], 'Court, rink, ring, track.', 'Sport', 'Place'),
    mc(2, 'Who controls a cricket match?', 'An umpire', ['A referee', 'A coach', 'A captain'], 'Football has a referee.', 'Cricket and tennis have umpires.'),
    fib(1, 'Golf is played on a golf ____.', ['course'], 'Same word as "a set of lessons".', 'A golf course.'),
    wr(1, 2, 'Name four sports and the place where each is played.', '- Tennis: court\n- Swimming: pool\n- Running: track\n- Ice skating: rink', 'Think of court, pool, track, rink, ring.'),
  ]),
  ...bank(T(5), [
    mt(2, 'Match the Olympics with Kip’s result.', [['Tokyo 1964', '5th in the 5,000 m'], ['Mexico City 1968', 'gold in the 1,500 m'], ['Munich 1972', 'gold in the steeplechase']], 'Tokyo first, then Mexico City, then Munich.', 'Olympics', 'Result'),
    mc(2, 'How did Kip’s childhood help his running?', 'He ran barefoot to school and back every day', ['He had a personal coach', 'He lived next to a stadium', 'He played football all day'], 'Four times a day, about 6.5 km each.', 'His legs got strong from running to school.'),
    yes(2, 'Kip registered for the 1,500 m final with only 20 minutes to spare.', 'He ran to the stadium.', 'He still won gold.'),
    fib(2, 'Kip won the 1,500 m final by ____ metres.', ['20', 'twenty'], 'The biggest gap in that event at the time.', '20 metres ahead of Jim Ryun.'),
    wr(1, 2, 'How did Kip get into running?', 'As a schoolboy Kip ran **barefoot** about 6.5 km to school and back, **four times a day**. After school he worked as a **physical training instructor** in the Kenyan police. Then he began competitive running and set a Kenyan record in the mile in **1962**.', 'Childhood, then his job.'),
    wr(2, 3, 'What happened to Kip in the 10,000 m race in 1968?', 'Kip had a painful **gallbladder infection**. He was **leading** the race, but with three laps to go he **collapsed** in pain and stepped off the track. That meant he was **disqualified**. Still, he got up and **finished** the race, even though it did not count.', 'He was ill, leading, then…'),
    wr(3, 5, 'How did Kip Keino show grit and determination? Give examples.', '- He ran the **1968 Olympics** with a painful infection, although the doctor said it could kill him.\n- After collapsing in the 10,000 m, he **got up and finished**.\n- Two days later he won **silver** in the 5,000 m.\n- When his bus got stuck, he **ran 2 miles** to the stadium and won **gold** in the 1,500 m.\n- Later he spent his life helping **orphans**: the Kip Keino Children’s Home and School.\n\nHe was sometimes down, but **never out**.', 'Illness, the collapse, the traffic jam, the children’s home.'),
  ]),
  ...bank(T(6), [
    mt(2, 'Match the first part with the rest of the sentence.', [['She had better hurry', 'unless she wants to be left behind.'], ['He would not have broken his arm', 'if he had not jumped off the swing.'], ['I will take you out to dinner', 'if I get this promotion.']], 'Match the verb forms.', 'Start', 'End'),
    mc(2, 'Choose the correct sentence.', 'If I had got home earlier, I would have seen them.', ['If I would get home earlier, I had seen them.', 'If I get home earlier, I would have seen them.', 'If I had got home earlier, I will see them.'], 'had → would have.', 'Type 3: if + had + past participle, would have + past participle.'),
    fib(2, 'If she rings me again, I ____ tell her the news.', ['will'], 'Type 1: present → ?', 'If + present, will + verb.'),
    fib(3, 'He would be angry if he ____ about this letter.', ['knew'], 'Type 2: would → past.', 'If + past (knew), would + verb.'),
    fib(3, 'She could have got that job if she had ____ it.', ['wanted'], 'Type 3: had + past participle.', 'If she had wanted it.'),
    wr(2, 3, 'Write one sentence each for type 1, type 2 and type 3 conditionals.', '- Type 1: *If it rains, we will stay at home.*\n- Type 2: *If I had wings, I would fly to school.*\n- Type 3: *If you had told me, I would have helped you.*', 'will / would / would have.'),
  ]),
  ...bank(T(7), [
    mt(1, 'Match each word with its meaning.', [['stationary', 'not moving'], ['stationery', 'pens and paper'], ['cue', 'a signal'], ['queue', 'a line of people']], 'e for envelope.', 'Word', 'Meaning'),
    mc(2, 'Which sentence is correct?', 'The teacher paid me a compliment.', ['The teacher paid me a complement.', 'The teacher paid me a complacent.', 'The teacher paid me a complaisant.'], 'Praise = compl-I-ment.', 'compliment = praise.'),
    fib(2, 'Pens, pencils and envelopes are called ____.', ['stationery'], 'e for envelope.', 'stationery, with an e.'),
    wr(2, 3, 'Use each pair in sentences of your own: course / coarse, cue / queue, complement / compliment.', '- *I am doing a **course** in dance. This cloth is **coarse**.*\n- *The bell was the **cue** to stop. We stood in a **queue**.*\n- *Chutney **complements** samosas. She got a **compliment** for her singing.*', 'Think of the meaning before you write.'),
  ]),
  ...bank(T(8), [
    mc(1, 'Who takes part in the Special Olympics?', 'Athletes with disabilities', ['Only the fastest runners in the world', 'Only children under ten', 'Only teachers'], 'It is a special event.', 'The Special Olympics are for people with disabilities.'),
    mc(2, 'What does "poised for the sound of the gun" mean?', 'Ready to run the moment the pistol is fired', ['Afraid of the gun', 'Holding a gun', 'Running away from the gun'], 'Poised = ready.', 'The pistol starts the race.'),
    yes(1, 'The poem ends with all nine runners getting gold medals.', 'Look at the title.', 'Nine gold medals for nine runners.'),
    fib(2, 'The repetition of the same first sound in nearby words is called ____.', ['alliteration'], 'Like "big blue ball".', 'Alliteration.'),
    wr(2, 3, 'Why does the poet say the banner "could not have been more on the mark"?', 'The banner said **Special Olympics**. The runners showed something truly **special**: instead of racing to win, they went back to help the fallen boy and finished **together**. So the words on the banner were **exactly right** for what happened.', 'What was special about this race?'),
    wr(3, 5, 'What is the theme of "Nine Gold Medals"? How does the poet bring it out?', '**Theme:** kindness, togetherness and true sportsmanship are **more important than winning**.\n- The runners trained for months and wanted gold.\n- When the smallest runner fell, all eight **turned back** to help him.\n- They **joined hands** and walked to the finish line together.\n- Everyone got a **gold medal** and the crowd gave a **standing ovation**.\n- The **title** itself shows the theme: nine winners, not one.', 'State the theme, then show it with events from the poem.'),
  ]),
  ...bank(T(9), [
    mc(1, 'Your friend is sad because her team lost. Which reply is best?', '“I’m sorry. You all played so well.”', ['“Losers!”', '“Whatever.”', '“My team is better.”'], 'Sorry + something kind.', 'That shows sympathy.'),
    mc(2, 'Which word ends with a consonant cluster?', 'third', ['three', 'tree', 'tea'], 'Listen to the last sounds.', 'thi-rd: r and d together.'),
    wr(2, 3, 'Your friend lost the state-level table tennis tournament. Write what you would say to show sympathy (3–4 sentences).', '*I’m really sorry you lost the final. You played brilliantly, and everyone could see how hard you tried. One match doesn’t decide how good you are. There’s always another chance, and I know you’ll do even better next time!*', 'Sorry → praise → hope.'),
    yes(1, '"I’m sorry to hear that" is a way of showing sympathy.', 'Is it kind?', 'It shows you care.'),
    fib(2, 'Two or more consonant sounds together, with no vowel between them, are called a consonant ____.', ['cluster'], 'Like a bunch of grapes.', 'A consonant cluster, like -st in first.'),
  ]),
  ...bank(T(10), [
    mt(1, 'Match the part of a formal letter with an example.', [['Salutation', 'Respected Sir,'], ['Subject', 'Request for an extra sports period'], ['Closing', 'Yours sincerely,'], ['Date', '5 January 2027']], 'Which one is a greeting?', 'Part', 'Example'),
    mc(2, 'Which is the best subject line?', 'Request for coaching help before the cricket tournament', ['Hello!', 'I want to say many things to you about our team and our matches', 'Cricket'], 'Short but clear.', 'It says exactly what the letter is about.'),
    wr(2, 5, 'Write a letter to your principal, on behalf of your class, asking for an extra sports period every week.', 'Class 7 B\nABC School, Pune\n\n5 January 2027\n\nThe Principal\nABC School, Pune\n\n**Subject: Request for an extra sports period**\n\nRespected Madam,\n\nI am writing on behalf of the students of Class 7 B to request one more sports period every week.\n\nAt present we have only one period a week. It is too short to finish a game, and many students do not get a turn.\n\nAn extra period would keep us fit, reduce stress and teach us teamwork. We promise it will not affect our studies.\n\nWe hope you will consider our request. Thank you.\n\nYours sincerely,\nRiya Sharma\nClass Monitor, 7 B', 'Address, date, receiver, subject, salutation, 3–4 paragraphs, closing, name.'),
    wr(3, 5, 'Write a letter to the manager of a sports academy, asking them to help your school cricket team prepare for an upcoming tournament.', 'ABC School\nPune\n\n5 January 2027\n\nThe Manager\nStar Sports Academy, Pune\n\n**Subject: Request for coaching for our school cricket team**\n\nSir/Madam,\n\nI am the captain of the cricket team of ABC School. I am writing to request your help to prepare for the inter-school tournament next month.\n\nOur team is keen, but our batting is weak and we have no regular coach. We would be grateful if one of your coaches could train us for two weeks after school.\n\nPlease let us know the timings and any fee. We would be happy to visit your academy.\n\nThank you for your time.\n\nYours faithfully,\nArjun Mehta\nCaptain, School Cricket Team', 'Explain who you are, the problem, and exactly what help you need.'),
  ]),
];

// ============================== CARDS ==============================

export const cards: Card[] = [
  { front: 'A Goal Not Scored: the big idea', back: 'Fair play matters more than winning. Arif did **not** shoot because the goalkeeper was hurt.' },
  { front: 'Blues and Reds', back: 'Blues: **Arif** (star), **Vikas** (captain), **Santosh** (goalkeeper). Reds: **Praveen** (goalkeeper). Referee: **Mr Sahu**' },
  { front: 'Phrase', back: 'A group of words with **no finite verb**. Noun / adjective / adverb phrase' },
  { front: 'Clause', back: 'A group of words with a **subject + verb**. Main clause stands alone; subordinate clause cannot' },
  { front: 'Kinds of subordinate clauses', back: '**Noun** (thing), **adjective** (who/which/that, describes), **adverb** (when, where, why, how, if)' },
  { front: 'Sports places', back: 'tennis **court**, skating **rink**, boxing **ring**, running **track**, golf **course**, swimming **pool**' },
  { front: 'Kip Keino: 1968', back: 'Ill with a gallbladder infection. Collapsed in 10,000 m; **silver** 5,000 m; **gold** 1,500 m (beat Jim Ryun by 20 m)' },
  { front: 'Kip Keino: 1972', back: 'Munich: **gold** in the 3,000 m steeplechase, **silver** in the 1,500 m' },
  { front: 'Conditionals', back: 'Type 1: if + present → **will**\nType 2: if + past → **would**\nType 3: if + had + pp → **would have** + pp' },
  { front: 'unless', back: '= **if … not**. *Unless you hurry* = *if you do not hurry*' },
  { front: 'stationary / stationery', back: 'station**a**ry = **a**t rest (not moving)\nstation**e**ry = **e**nvelopes, pens, paper' },
  { front: 'compliment / complement', back: 'compl**i**ment = praise ("**I** like it")\ncompl**e**ment = goes well with, **completes**' },
  { front: 'Nine Gold Medals: theme', back: 'Kindness and togetherness are greater than winning. All nine finished **together**' },
  { front: 'Alliteration', back: 'Nearby words starting with the **same sound**: "**d**reams **d**ashed in the **d**irt"' },
  { front: 'Expressing sympathy', back: '"I’m so sorry to hear that." "Don’t worry, there’s always another chance."' },
  { front: 'Formal letter order', back: 'Address → Date → Receiver → **Subject** → Salutation → Body → Closing → Name' },
];
