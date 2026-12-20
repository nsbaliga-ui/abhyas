import type { Card, Generator, LessonBlock, Question } from '../../types';
import { stack, table } from './figs';
import { bank, fib, fibGen, matchGen, mc, mcGen, mt, no, oddGen, pairGen, tfGen, wr, yes, type Pair } from './kit';

// Chapter 6 — The State, the Government, and You. Written in our own words; the book is used only for facts and scope.

export const lessons: Record<string, LessonBlock[]> = {
  // ---------------------------------------------------------------- 6.1
  'ss7-c6-1': [
    { type: 'text', text: '**What is a state?**\nHere "state" means a **country** that can rule itself. It has **4 parts**. Remember **P-L-G-S**:' },
    { type: 'figure', svg: stack([['1. People (population)', 'citizens who live there all the time, not visitors', '#be123c'], ['2. Land (territory)', 'a fixed area with clear boundaries', '#b45309'], ['3. Government', 'a system that runs the country', '#0f766e'], ['4. Sovereignty', 'full power to decide, with no control from outside', '#4f46e5']]), caption: 'The 4 parts of a state. If one is missing, it is not a state.' },
    { type: 'text', text: '**Why not tourists?** Visitors come and go. People who live together for a long time share a culture, a society and a feeling that the land is theirs.\n\n**Sovereignty** = the country makes and uses its own laws. No other country can interfere.' },
    { type: 'text', text: '**What is a government?**\nA group of people, or a system, that runs the country. It does **3 jobs**:\n- **Makes** laws\n- **Enforces** laws (makes sure people follow them)\n- **Resolves** disputes (settles quarrels)' },
    { type: 'figure', svg: table(['', 'State', 'Government'], [['What', 'The **whole** country: people, land, government, sovereignty', 'Only **one part** of the state'], ['Changes?', 'Stays the same', 'Can change after **elections**'], ['Like a school', 'The **school**', 'The **principal and teachers**']]), caption: 'State and government: the difference' },
    { type: 'text', text: '**Why do people mix up the two words?**\n- The government does the daily work of the state.\n- We meet the government, not the "whole state".\n\n**Two meanings in India:** "state" can also mean a part of India, such as **Maharashtra** or **Kerala**.' },
    { type: 'text', text: '**The police**\n- Part of the **state government** (the executive).\n- They keep law and order, stop crime and protect people.\n- They are allowed to **use force by law**, but must **respect people\'s rights**.\n- They also teach people about road safety, drugs and women\'s safety.\n- They work with courts and prisons.' },
    { type: 'tip', text: '4 parts of a state: "**P**lease **L**et **G**randma **S**leep" → **P**eople, **L**and, **G**overnment, **S**overeignty.\n\n"Teachers may change. The **school** stays."' },
    { type: 'mistake', text: 'After an election the **government** changes. The **state** (India) does not.' },
  ],
  // ---------------------------------------------------------------- 6.2
  'ss7-c6-2': [
    { type: 'figure', svg: table(['', 'Democracy', 'Republic'], [['Main idea', '**Rule by the people**', 'The **head of state is elected**'], ['Question to ask', 'Do people choose the government in free and fair elections?', 'Is the head of state elected, and not a king or queen?'], ['Limits', 'Leaders must win the people\'s votes', 'A **constitution** or laws limit the rulers\' power']]), caption: 'Democracy and republic' },
    { type: 'text', text: '**Where does the word come from?** Greek: **demos** = people, **kratos** = rule.\n\n**Hereditary** = passed from parent to child, like a throne. In a republic the top post is **not** hereditary.' },
    { type: 'figure', svg: table(['Country', 'Democracy?', 'Republic?'], [['India, USA, France', 'Yes', '**Yes**'], ['UK, Canada, Sweden', 'Yes', '**No**: they have a king or queen']]), caption: 'So every democracy is NOT a republic' },
    { type: 'text', text: '**India = a democratic republic**\n- **Democratic:** we vote for our leaders.\n- **Republic:** our head of state is the **President**, who is **elected**.\n- The President is elected **indirectly**: by a group of **elected representatives**, not by all the people.\n- The word is in the **Preamble** of our Constitution.' },
    { type: 'text', text: '**Why must rights be protected?**\nIf only the majority decides, it can hurt smaller groups. This is the **dominance of the majority**. The **Constitution** stops it.\n\n**Example 1: the hills of the Dongria Kondh (Odisha)**\n- The hills are **sacred** to this tribal community.\n- Mining was **not allowed** there, because the community was against it and the law protected their rights.\n\n**Example 2: the housing society rule**\n- Most people voted: **no deliveries after 9 pm**.\n- One night an elderly person **could not get medicine in time** and collapsed.\n- The rule was changed: **food and medicine** are allowed.\n- **Lesson:** listen to the minority too.' },
    { type: 'text', text: '**Two good stories**\n- **George Washington** (USA, 1782): an officer asked him to become **king**. He **said no**. In 1789 he became the first **President**.\n- **Kautilya** (Arthashastra): a king must follow **Raja Dharma**. Without a government there is **matsya nyaya** = "law of the fish": **big fish eat small fish**.' },
    { type: 'tip', text: '**Demo**cracy = **people** decide. **Re**public = **re**move the king!\n\nRule of law = **everyone** must follow the law, even the government.' },
    { type: 'mistake', text: 'The UK is a **democracy**, because people vote. It is **not a republic**, because it has a king.' },
    { type: 'example', title: 'Exam practice: true or false, with a reason', problem: '"Every democracy is a republic." Is this true or false? Explain.', steps: ['**Answer:** False.', '**Democracy:** people choose their government by free elections.', '**Republic:** the head of state is also elected, not a king or queen.', '**Example:** the UK, Canada and Sweden are democracies but have a monarch, so they are not republics.', '**India** and the USA are both.'] },
  ],
  // ---------------------------------------------------------------- 6.3
  'ss7-c6-3': [
    { type: 'figure', svg: stack([['LEGISLATURE: makes laws', 'Parliament for India; a state legislature for each state', '#4f46e5'], ['EXECUTIVE: carries out laws', 'ministers, officers, police; also makes policies', '#b45309'], ['JUDICIARY: guards the law', 'courts; settle quarrels and protect rights', '#0f766e']]), caption: 'The 3 organs (pillars) of government' },
    { type: 'text', text: '**Legislature**\n- It represents the people and makes rules for **everyone**.\n- We are ruled by **laws**, not by one person\'s wishes.' },
    { type: 'figure', svg: table(['', 'Political executive', 'Permanent executive'], [['Who', 'PM, Chief Ministers, ministers (also President, Governors)', 'Civil servants (bureaucrats)'], ['Chosen by', '**Elections**', '**Exams**, e.g. UPSC'], ['How long', 'Usually **5 years**', 'They **stay** when the government changes'], ['Work', 'Big decisions, goals, new laws, meeting other countries', 'Give advice, carry out laws and schemes, keep records']]), caption: 'Two parts of the executive' },
    { type: 'text', text: 'The **President** and the **Governors** mostly have a **formal** role.\n\n**Civil services: short forms**\n- **IAS**: Indian Administrative Service\n- **IPS**: Indian Police Service\n- **IFS**: Indian Foreign Service (works with other countries)\n- **IRS**: Indian Revenue Service (taxes)\n- **IFoS**: Indian Forest Service\n\n**Who do we meet every day?** Government school teachers, anganwadi workers, health workers, bus conductors, water and sanitation workers.\n\n**Large jobs they manage:** the census, elections, disaster relief, vaccination.' },
    { type: 'text', text: '**C. B. Muthamma: she fought for equality**\n- Born in Karnataka. In **1948** she was the **first woman** to pass the public service exam.\n- In **1949** she was the first woman to join the **Indian Foreign Service**.\n- Women had to promise to **resign if they got married**. This was unfair.\n- She was refused a promotion, so she went to the **Supreme Court**. The unfair rules were struck down.' },
    { type: 'text', text: '**Judiciary: guardian of the Constitution**\n4 jobs. Remember **P-I-R-S**:\n- **P**rotects the laws: sees that they are followed\n- **I**nterprets the laws: explains what they mean\n- **R**ights: protects people\'s rights and freedom\n- **S**afeguards the Constitution by **judicial review**: checks if laws and actions are fair\n\n**It is independent** = politicians and the government do not control it. So it can be fair to all.' },
    { type: 'text', text: '**Why keep the three separate?**\nEach one checks the others. These are **checks and balances**. No one becomes too powerful.' },
    { type: 'tip', text: '**L-E-J** = "**L**et\'s **E**njoy **J**alebi".\n- **L**egislature → **L**aw\n- **E**xecutive → **E**xecute (do)\n- **J**udiciary → **J**udge' },
    { type: 'tip', text: 'School example: the student council **makes** a rule (legislature), class monitors **carry it out** (executive), the principal **settles** a quarrel about it (judiciary).' },
    { type: 'mistake', text: 'The **police** are part of the **executive**, not of the judiciary. They catch; the **court** decides.' },
  ],
  // ---------------------------------------------------------------- 6.4
  'ss7-c6-4': [
    { type: 'figure', svg: table(['Role', 'What it does', 'Example'], [['Protector', 'Keeps us **safe**', 'Police, army, courts'], ['Provider', '**Gives** services', 'Schools, hospitals, roads, railways'], ['Regulator', 'Makes sure things are **fair** and follow rules', 'Food safety, rules for shops and companies']]), caption: 'The 3 roles of the government: P-P-R' },
    { type: 'text', text: '**But there are problems too**\n- Corruption and bribes\n- Poor roads and buildings\n- Some people cannot get good schools, health care or schemes\n\n**So citizens must take part.** Here are **6 things** people can do.' },
    { type: 'figure', svg: stack([['1. Complain in the proper way', 'grievance offices, the online Public Grievances Portal; vigilance commissions for corruption', '#be123c'], ['2. Ask for information (RTI)', 'Right to Information Act', '#b45309'], ['3. Use the media', 'write to newspapers; social media pages of departments (for grown-ups)', '#a16207'], ['4. Join a group (NGO)', 'civil society works on health, education, nature', '#0f766e'], ['5. Write to representatives', 'a letter to the councillor, MLA, MP or minister', '#0284c7'], ['6. Vote', 'when you are old enough', '#4f46e5']]), caption: '6 ways to make the government work for us' },
    { type: 'text', text: '**RTI brings two good things**\n- **Transparency** = nothing is hidden; people can see what is done and how money is spent.\n- **Accountability** = those in power must answer for what they do.\n\n**The Bagepalli story (RTI)**\n- Bagepalli is a small town near Bengaluru. The **road work was very bad** and caused accidents.\n- A citizen used **RTI** to ask how much money was given.\n- Citizens questioned the officers with this information.\n- The road was **finished properly**.' },
    { type: 'text', text: '**The Silent Valley story (civil society)**\n- **1970:** Kerala planned a large **dam** for electricity. It would have drowned an untouched **evergreen forest**.\n- NGOs, scientists, writers, teachers and villagers **protested**.\n- **1983:** the Central Government **cancelled** it.\n- **Two years later:** it became **Silent Valley National Park**.' },
    { type: 'tip', text: 'Roles: **P**rotector, **P**rovider, **R**egulator → "**P**apa **P**acks **R**otis".\n\n**Transparent** = you can see through it, like glass.' },
    { type: 'mistake', text: '**RTI** is for asking for **information**. The **grievance portal** is for making a **complaint**.' },
    { type: 'example', title: 'Think: which way would you choose?', problem: 'The street near a school has been dug up for six months. What can people do?', steps: ['Complain to the local office or on the grievance portal.', 'Use RTI to ask when the work will end and how much money was given.', 'Write to the local councillor, or to a newspaper.', 'In the next election, vote for someone who cares about roads.'] },
  ],
  // ---------------------------------------------------------------- 6.5
  'ss7-c6-5': [
    { type: 'text', text: '**Why three levels?**\n- India has over **1.4 billion** people, **28 states** and **8 union territories**.\n- One government in Delhi cannot look after every street and village.\n- So the work is **shared**.' },
    { type: 'figure', svg: stack([['CENTRAL (Union) government', 'whole country: defence, foreign affairs, currency', '#be123c'], ['STATE government', 'one state: police, land, health, agriculture', '#b45309'], ['LOCAL government', 'village, town or city: water, drainage, street lamps, parks', '#0f766e']]), caption: 'Who does what?' },
    { type: 'text', text: '**Shared subject:** both the centre and the states work on **education**.\n\n**Local governments**\n- **Village:** panchayat. **Town or city:** municipality.\n- At first the Constitution had only **2 levels**: union and state.\n- In the **early 1990s** it was **amended** (changed) to add local government as the **third tier**.\n- **Why?** To make democracy strong at the **grassroots**, so ordinary people can take part.' },
    { type: 'text', text: '**What is decentralisation?**\nPower and decisions are **spread out**, not kept in one place.\n- Local problem → local government\n- Large problem → state or centre\n\n**5 reasons why it is good.** Remember **D-K-S-D-A**:\n- **D**emocratic: people take part in decisions\n- **K**nowledge: local leaders know the area and its needs\n- **S**tronger local governments: active and responsible\n- **D**iscussions: people solve their own daily problems\n- **A**ccountability: it is easy to question a leader who lives nearby' },
    { type: 'text', text: '**Gandhiji\'s idea: gram swaraj**\n- Villages should **govern themselves** and meet their own basic needs.\n- They should still help and depend on each other for other things.' },
    { type: 'figure', svg: table(['Organ', 'What it does for schools'], [['Legislature', 'Makes laws, e.g. the **Right to Education Act**; agrees the money'], ['Executive', 'Runs schemes: **Samagra Shiksha**, **PM Poshan** (school meals); trains teachers'], ['Judiciary and child rights bodies', 'Protect children\'s rights, e.g. separate toilets for girls and boys']]), caption: 'All parts work together: the example of schools' },
    { type: 'tip', text: 'Street lamp broken? **Local.** Police? **State.** Army or money notes? **Central.**\n\n**28** states + **8** union territories = 36.' },
    { type: 'mistake', text: 'Do not mix up **3 organs** and **3 levels**.\n- Organs: legislature, executive, judiciary (**what** they do)\n- Levels: central, state, local (**where** they work)' },
    { type: 'example', title: 'Exam practice: decentralisation', problem: 'Give two reasons why decentralisation is important in India.', steps: ['**Reason 1:** India is very large and different everywhere. Local leaders know the needs of their area better than officers far away.', '**Reason 2:** people can take part in decisions and question their leaders easily, so democracy becomes stronger.', '**Example:** a municipality can repair a street lamp faster than the central government.'] },
  ],
};

// ============================== DATA USED BY THE RECIPES ==============================

const WORDS1: Pair[] = [
  ['Population', 'the people who live in the country'], ['Territory', 'a fixed area with boundaries'], ['Government', 'the system that runs the country'], ['Sovereignty', 'full power to decide, with no outside control'], ['Dispute', 'a quarrel that must be settled'],
];
const SG: Pair[] = [
  ['It can change after an election', 'Government'], ['It is like the principal and teachers of a school', 'Government'], ['It makes laws and runs daily work', 'Government'], ['It includes leaders, ministers and officials', 'Government'],
  ['It is like the school itself', 'State'], ['It includes the people, the land and sovereignty', 'State'], ['It stays the same after elections', 'State'],
];
const COUNTRY: Pair[] = [
  ...['India', 'the USA', 'France'].map((c): Pair => [c, 'A democracy and a republic']), ...['the UK', 'Canada', 'Sweden'].map((c): Pair => [c, 'A democracy, but not a republic']),
];
const WORDS2: Pair[] = [
  ['Democracy', 'rule by the people'], ['Republic', 'the head of state is elected'], ['Hereditary', 'passed from parent to child'], ['Dominance of the majority', 'a large group ignores the rights of a small one'], ['Matsya nyaya', 'big fish eat small fish'], ['Rule of law', 'everyone must obey the law'],
];
const ORGANS: Pair[] = [
  ...['Making a new law in Parliament', 'Voting on a law in the state assembly'].map((x): Pair => [x, 'Legislature']),
  ...['Building a road', 'Running a vaccination drive', 'Police catching a thief', 'Giving out ration cards', 'Holding the census'].map((x): Pair => [x, 'Executive']),
  ...['Settling a dispute in court', 'Explaining what a law means', 'Cancelling a law that breaks people\'s rights'].map((x): Pair => [x, 'Judiciary']),
];
const EXEC: Pair[] = [
  ...['Prime Minister', 'Chief Minister', 'Cabinet minister'].map((x): Pair => [x, 'Political executive']), ...['IAS officer', 'IPS officer', 'IFS officer', 'District Education Officer'].map((x): Pair => [x, 'Permanent executive']), ...['Supreme Court judge', 'High Court judge'].map((x): Pair => [x, 'Judiciary']),
];
const SERVICES: Pair[] = [
  ['IAS', 'administration of districts and departments'], ['IPS', 'police'], ['IFS', 'relations with other countries'], ['IRS', 'taxes'], ['IFoS', 'forests'],
];
const ROLES: Pair[] = [
  ...['Police keeping people safe', 'Soldiers guarding the border'].map((x): Pair => [x, 'Protector']), ...['Free schools for children', 'New railway lines and roads', 'Government hospitals'].map((x): Pair => [x, 'Provider']), ...['Checking that food is safe', 'Rules that companies must follow'].map((x): Pair => [x, 'Regulator']),
];
const ACTIONS: Pair[] = [
  ['RTI Act', 'asking for information about government work'], ['Grievance portal', 'making a complaint online'], ['Vigilance commission', 'looking into corruption'], ['NGO', 'a citizens\' group that works for a cause'], ['Election', 'choosing leaders by vote'], ['Transparency', 'nothing is hidden from citizens'], ['Accountability', 'leaders must answer for their actions'],
];
const LEVELS: Pair[] = [
  ...['Defence', 'Foreign affairs', 'Currency'].map((x): Pair => [x, 'Central government']), ...['Police', 'Health services of a state', 'Agriculture of a state'].map((x): Pair => [x, 'State government']), ...['Street lamps', 'Drainage', 'City parks', 'Water supply of a town'].map((x): Pair => [x, 'Local government']),
];
const WORDS5: Pair[] = [
  ['Panchayat', 'local government of a village'], ['Municipality', 'local government of a town or city'], ['Decentralisation', 'spreading out power'], ['Gram swaraj', 'self-governing villages'], ['Amendment', 'a change in the Constitution'], ['Union government', 'another name for the central government'],
];

const T = (n: number) => `ss7-c6-${n}`;

export const generators: Generator[] = [
  // 6.1
  matchGen('ss6-words1', T(1), 1, 'the state', 'Match each word with its meaning.', WORDS1, 'Word', 'Meaning'),
  pairGen('ss6-sg', T(1), 1, 'state and government', (x) => `"${x}." Is this the state or the government?`, SG, 'School = state. Principal and teachers = government.'),
  mcGen('ss6-mc1', T(1), 2, 'state and government', [
    ['Which of these is one of the 4 parts of a state?', 'Sovereignty', ['Railway', 'Cricket team', 'Newspaper'], 'People, Land, Government, Sovereignty.'],
    ['What does sovereignty mean?', 'Full power to decide, without outside control', ['Having a king or queen who rules for life', 'Having more money than other countries', 'Being a large country'], 'No other country can interfere.'],
    ['Why can a place with only tourists not be a state?', 'It has no permanent population', ['Tourists do not pay any money', 'It is too far from other places', 'It has no airport'], 'A state needs people who live there.'],
    ['What changes after an election?', 'The government', ['The state', 'The territory', 'The Constitution'], 'The state remains the same.'],
    ['The police are part of which government?', 'The state government', ['The panchayat', 'The United Nations', 'The Supreme Court'], 'Law and order is the work of each state.'],
    ['What must the police always do, even when they use force?', 'Respect people\'s rights', ['Ask the newspaper', 'Wait for an election', 'Change the law'], 'The Constitution protects everyone\'s rights.'],
    ['In the school example, what is the government like?', 'The principal and teachers', ['The school land and building', 'The playground', 'The school bell'], 'Teachers may change, but the school stays.'],
  ]),
  tfGen('ss6-tf1', T(1), 1, 'state and government', [
    ['State and government mean exactly the same thing.', false, 'The government is only one part of the state.'],
    ['A state must have a fixed territory.', true, 'It is one of the 4 parts.'],
    ['When the government changes, the state also ends.', false, 'The state stays the same.'],
    ['A sovereign country makes its own laws.', true, 'No one from outside controls it.'],
    ['In India, "state" can also mean a part of the country, like Kerala.', true, 'The word has two uses.'],
    ['The police can do anything they like.', false, 'They must follow the law and respect rights.'],
    ['Settling disputes is one of the jobs of the government.', true, 'It makes laws, enforces them and resolves disputes.'],
    ['Boundaries between countries are always mountains or rivers.', false, 'They are lines agreed by the neighbouring countries.'],
  ]),
  fibGen('ss6-fib1', T(1), 2, 'the state', [
    ['The power of a country to rule itself with no outside control is called ____.', ['sovereignty'], 'It is the S in P-L-G-S.'],
    ['The fixed land area of a state is its ____.', ['territory', 'land'], 'It has clear boundaries.'],
    ['The people who live in a country are its ____.', ['population', 'citizens', 'people'], 'A state needs a permanent population.'],
    ['The government enforces ____ so that people live in order.', ['laws', 'law', 'rules'], 'It makes laws, enforces them and settles disputes.'],
    ['If the state is like a school, the ____ is like its principal and teachers.', ['government'], 'It can change, but the school stays.'],
    ['Maintaining law and order is the job of the ____.', ['police'], 'They are part of the state government.'],
  ]),
  oddGen('ss6-odd1', T(1), 2, 'the state and its work', [
    ['one of the 4 parts of a state', ['People', 'Land', 'Government', 'Sovereignty'], ['Monarchy', 'Language', 'Railways', 'Army']],
    ['a job of the government', ['Making laws', 'Enforcing laws', 'Settling disputes'], ['Choosing your friends', 'Writing your diary']],
    ['part of the work of the police', ['Stopping crime', 'Keeping law and order', 'Teaching road safety'], ['Making laws', 'Punishing people without a court']],
  ]),
  // 6.2
  pairGen('ss6-country', T(2), 1, 'democracies and republics', (x) => `What is ${x}?`, COUNTRY, 'Does the country have a king or queen?'),
  matchGen('ss6-words2', T(2), 2, 'democracy and republic', 'Match each term with its meaning.', WORDS2, 'Term', 'Meaning'),
  pairGen('ss6-words2q', T(2), 2, 'democracy and republic', (x) => `What does "${x.toLowerCase()}" mean?`, WORDS2),
  mcGen('ss6-mc2', T(2), 2, 'democracy, republic and rights', [
    ['Who is the head of state of India?', 'The President', ['The Prime Minister', 'The Chief Justice', 'The King'], 'The President is elected.'],
    ['Why is the UK not a republic?', 'Its head of state is a king or queen', ['It does not hold any elections', 'It has no parliament', 'It is an island'], 'The throne is inherited.'],
    ['How is the President of India chosen?', 'By a group of elected representatives', ['By all the people in a direct vote', 'By the army', 'By birth, like a king or queen'], 'It is an indirect election.'],
    ['What stops the majority from hurting small groups?', 'The Constitution', ['The weather', 'The newspapers only', 'The majority itself'], 'It guarantees rights to everyone.'],
    ['Why was mining not allowed in the hills of the Dongria Kondh?', 'The hills are sacred to the community and the law protected their rights', ['The company found that there was nothing useful in the hills', 'It rains too much there for any machine to work', 'The hills are in another country'], 'This happened in Odisha.'],
    ['Why was the "no deliveries after 9 pm" rule changed?', 'A sick elderly person could not get medicine in time', ['The shops wanted to sell more things at night', 'The guard at the gate went on a long leave', 'Nobody had voted'], 'Food and medicine were then allowed.'],
    ['Who refused to become the king of America?', 'George Washington', ['Nelson Mandela', 'Kautilya', 'Socrates'], 'He believed in government by the people.'],
    ['In Greek, what does "demos" mean?', 'People', ['King', 'Fish', 'Law'], 'demos = people, kratos = rule.'],
  ]),
  tfGen('ss6-tf2', T(2), 1, 'democracy and republic', [
    ['Every democracy is a republic.', false, 'The UK, Canada and Sweden are democracies with a monarch.'],
    ['India is both a democracy and a republic.', true, 'We elect our leaders, and our head of state is elected.'],
    ['In a republic the head of state gets the post by birth.', false, 'The head of state is elected.'],
    ['Canada is a democracy.', true, 'But it is not a republic.'],
    ['A rule is always fair if the majority wants it.', false, 'It must also protect the rights of the minority.'],
    ['Matsya nyaya means that the strong eat up the weak.', true, 'This happens when there is no law and order.'],
    ['All the people of India vote directly for the President.', false, 'Elected representatives choose the President.'],
    ['A constitution limits the power of rulers.', true, 'That is an important idea of a republic.'],
  ]),
  fibGen('ss6-fib2', T(2), 2, 'democracy and republic', [
    ['Democracy means rule by the ____.', ['people'], 'demos = people, kratos = rule.'],
    ['A country whose head of state is elected is called a ____.', ['republic'], 'E.g. India, the USA, France.'],
    ['The head of state of India is the ____.', ['President'], 'The President is elected indirectly.'],
    ['A post that passes from parent to child is called ____.', ['hereditary', 'inherited'], 'Kings and queens get the throne this way.'],
    ['When there is no law, the big fish eat the small fish. Kautilya called this ____ nyaya.', ['matsya'], 'Matsya = fish.'],
    ['The introduction to our Constitution is called the ____.', ['Preamble'], 'It calls India a democratic republic.'],
    ['The first President of the USA was George ____.', ['Washington'], 'He refused to be king.'],
  ]),
  // 6.3
  pairGen('ss6-organs', T(3), 1, 'the three organs of government', (x) => `${x}: which organ does this?`, ORGANS, 'L-E-J: Law, Execute, Judge.'),
  pairGen('ss6-exec', T(3), 2, 'who belongs where', (x) => `Where does ${/^[AEIO]/.test(x) ? 'an' : 'a'} ${x} belong?`, EXEC, 'Elected leaders: political. Officers chosen by exams: permanent.'),
  matchGen('ss6-serv', T(3), 2, 'the civil services', 'Match each service with its work.', SERVICES, 'Service', 'Work'),
  mcGen('ss6-mc3', T(3), 2, 'the three organs', [
    ['Which organ makes laws?', 'Legislature', ['Executive', 'Judiciary', 'Police'], 'L for Law.'],
    ['How are civil servants chosen?', 'By examinations such as the UPSC', ['By elections every five years', 'By the choice of a minister', 'By lottery'], 'They are not elected.'],
    ['What does "independent judiciary" mean?', 'Politicians and the government do not control the courts', ['The courts make all the laws and run the country', 'Each judge works alone and never meets others', 'Courts are outside India'], 'So the courts can be fair.'],
    ['What is judicial review?', 'Courts check whether laws and actions follow the Constitution', ['Judges write an exam before they get a promotion', 'The police check cars', 'Parliament votes on the marks of each judge'], 'It safeguards the Constitution.'],
    ['Why do we need three separate organs?', 'So that no one becomes too powerful', ['So that laws are made faster', 'So that more people get jobs', 'To have more holidays'], 'They check and balance each other.'],
    ['Who was C. B. Muthamma?', 'The first woman in the Indian Foreign Service', ['The first woman Prime Minister', 'The first woman judge of the Supreme Court', 'A Pallava queen'], 'She joined in 1949.'],
    ['What was unfair to women officers at that time?', 'They had to promise to resign if they married', ['They were not allowed to take the exam', 'They had to live abroad all their life', 'They had to pay to work'], 'C. B. Muthamma fought against such rules.'],
    ['When a new party wins the election, what happens to IAS officers?', 'They stay in service', ['They all lose their jobs', 'They become ministers', 'They must take the exam again'], 'That is why they are the permanent executive.'],
  ]),
  tfGen('ss6-tf3', T(3), 1, 'the three organs', [
    ['The legislature makes laws.', true, 'L for Law.'],
    ['The police are a part of the judiciary.', false, 'They are part of the executive.'],
    ['Ministers are elected, but civil servants are chosen by exams.', true, 'Political and permanent executive.'],
    ['The courts in India are controlled by the Prime Minister.', false, 'The judiciary is independent.'],
    ['The President and the Governors mostly have a formal role.', true, 'The ministers take the big decisions.'],
    ['States have no legislatures of their own.', false, 'Each state legislature makes laws for that state.'],
    ['Government school teachers are part of the executive that we meet every day.', true, 'So are health workers and bus conductors.'],
    ['The judiciary explains what a law means.', true, 'It interprets the laws.'],
  ]),
  fibGen('ss6-fib3', T(3), 2, 'the three organs', [
    ['The organ that makes laws is the ____.', ['legislature', 'legislative'], 'E.g. Parliament.'],
    ['The organ that carries out laws is the ____.', ['executive'], 'Execute = do.'],
    ['The courts together are called the ____.', ['judiciary'], 'They settle disputes and protect rights.'],
    ['The exam for the civil services is held by the ____ (short form).', ['UPSC'], 'Union Public Service Commission.'],
    ['Civil servants are also called ____.', ['bureaucrats', 'bureaucracy', 'the permanent executive', 'permanent executive'], 'They are the permanent executive.'],
    ['Ministers are part of the ____ executive.', ['political'], 'They are elected.'],
    ['IFS is the Indian ____ Service.', ['Foreign'], 'Its officers work with other countries.'],
    ['The judiciary is called the guardian of the ____.', ['Constitution'], 'It protects it by judicial review.'],
  ]),
  // 6.4
  pairGen('ss6-roles', T(4), 1, 'the roles of the government', (x) => `${x}: which role of the government is this?`, ROLES, 'Safe = protector. Gives = provider. Makes rules = regulator.'),
  matchGen('ss6-act', T(4), 1, 'how citizens can act', 'Match each one with its meaning.', ACTIONS, 'Term', 'Meaning'),
  pairGen('ss6-actq', T(4), 2, 'how citizens can act', (x) => `Which of these goes with "${x}"?`, ACTIONS),
  mcGen('ss6-mc4', T(4), 2, 'citizens and the government', [
    ['What does RTI stand for?', 'Right to Information', ['Right to Independence', 'Rules to Implement', 'Road and Train Institute'], 'It is an Act. Officers must give the information.'],
    ['How did the people of Bagepalli get their road finished?', 'They used RTI and questioned the officers', ['They collected money and built it', 'They asked the army to build it', 'They waited for years'], 'RTI showed how much money had been given.'],
    ['Why was the Silent Valley dam stopped?', 'Many people protested to save the forest', ['There was no river in the valley', 'The money was used for a road', 'The king said no'], 'It was cancelled in 1983.'],
    ['Where is Silent Valley?', 'Kerala', ['Odisha', 'Karnataka', 'Punjab'], 'It is now a National Park.'],
    ['What can you do if an officer asks for a bribe?', 'Tell the vigilance commission', ['Pay it quietly and forget it', 'Ask for a discount', 'Write it on a wall'], 'It looks into corruption.'],
    ['What is transparency?', 'Citizens can see what the government does', ['Windows in all offices', 'Officers keep their plans secret', 'Printing more money'], 'Like glass: nothing is hidden.'],
    ['The government gives free education to children. Which role is this?', 'Provider', ['Protector', 'Regulator', 'Judge'], 'It provides a service.'],
    ['Which question can be asked under RTI?', 'How much money was spent on our road?', ['What is the minister\'s favourite film?', 'Who will win the match?', 'What will I get in maths?'], 'RTI is for information of public interest.'],
  ]),
  tfGen('ss6-tf4', T(4), 1, 'citizens and the government', [
    ['Under RTI, officers must give information that is asked for.', true, 'It brings transparency and accountability.'],
    ['Citizens can do nothing between two elections.', false, 'They can complain, use RTI, write letters and join groups.'],
    ['Silent Valley became a National Park.', true, 'This was two years after the dam was cancelled in 1983.'],
    ['NGO stands for New Government Office.', false, 'It means non-governmental organisation.'],
    ['Accountability means leaders must answer for their actions.', true, 'They work for the public.'],
    ['Checking food safety is part of the regulator role.', true, 'The regulator makes sure rules are followed.'],
    ['Only ministers can write to the newspapers.', false, 'Any citizen can.'],
    ['Voting helps to choose leaders who care about our issues.', true, 'That is why every adult should vote.'],
  ]),
  fibGen('ss6-fib4', T(4), 2, 'citizens and the government', [
    ['RTI stands for Right to ____.', ['Information'], 'It is an Act.'],
    ['The government that keeps us safe is in the role of ____.', ['protector'], 'Protector, provider, regulator.'],
    ['The government that builds schools and hospitals is in the role of ____.', ['provider'], 'It provides services.'],
    ['When nothing is hidden from citizens, we call it ____.', ['transparency'], 'Like clear glass.'],
    ['The movement that saved a forest in Kerala was the ____ Valley Movement.', ['Silent'], 'The dam was cancelled in 1983.'],
    ['Asking for or giving money to get unfair help is called ____.', ['bribery', 'corruption', 'a bribe', 'bribe'], 'Vigilance commissions look into it.'],
    ['Citizens choose their leaders by ____ in elections.', ['voting', 'vote', 'votes'], 'It is the sixth way to act.'],
  ]),
  // 6.5
  pairGen('ss6-levels', T(5), 1, 'the three levels of government', (x) => `${x}: which level of government looks after ${/lamps|affairs|parks|services/.test(x) ? 'these' : 'this'}?`, LEVELS, 'Is it for the whole country, one state, or one town?'),
  matchGen('ss6-words5', T(5), 2, 'local government', 'Match each term with its meaning.', WORDS5, 'Term', 'Meaning'),
  oddGen('ss6-odd5', T(5), 2, 'levels of government', [
    ['the work of the central government', ['Defence', 'Foreign affairs', 'Currency'], ['Street lamps', 'City parks', 'Drainage']],
    ['the work of a local government', ['Street lamps', 'Drainage', 'Parks', 'Water supply of a town'], ['Defence', 'Currency', 'Foreign affairs']],
    ['one of the 3 LEVELS of government', ['Central', 'State', 'Local'], ['Judiciary', 'Legislature', 'Executive']],
    ['a good result of decentralisation', ['People take part in decisions', 'Local needs are understood', 'Leaders can be questioned easily', 'Local problems are solved faster'], ['One person decides everything', 'Villages lose their say']],
  ]),
  mcGen('ss6-mc5', T(5), 2, 'the three levels of government', [
    ['How many states and union territories does India have?', '28 states and 8 union territories', ['8 states and 28 union territories', '29 states and 7 union territories', '25 states and 5 union territories'], '28 + 8 = 36.'],
    ['What does decentralisation mean?', 'Power is spread out', ['Power is with one person', 'There is no government', 'The centre decides everything'], 'Local problems are solved locally.'],
    ['When did local government become the third tier?', 'In the early 1990s', ['In 1947', 'In 1950', 'In 2019'], 'The Constitution was amended.'],
    ['What did Gandhiji call self-governing villages?', 'Gram swaraj', ['Raja Dharma', 'Matsya nyaya', 'Tripartite'], 'Gram = village, swaraj = self-rule.'],
    ['Which scheme gives meals in schools?', 'PM Poshan', ['RTI', 'UPSC', 'PM Fasal Bima'], 'Poshan = nourishment.'],
    ['A drain in your street is blocked. Who should be told first?', 'The local government', ['The Defence Minister', 'The President', 'The Supreme Court'], 'Drainage is local work.'],
    ['Why does one central government not do everything?', 'India is too large and different everywhere', ['The central government has no money', 'It is not allowed to make laws', 'It can work only for the cities'], 'India has over 1.4 billion people.'],
    ['Which law gives every child the right to go to school?', 'Right to Education Act', ['Right to Information Act', 'Treaty of Friendship', 'Seed Act'], 'RTE = Right to Education.'],
  ]),
  tfGen('ss6-tf5', T(5), 1, 'the three levels of government', [
    ['Defence is the job of the local government.', false, 'It is the job of the central government.'],
    ['A panchayat is the local government of a village.', true, 'A town or city has a municipality.'],
    ['The Constitution had three levels of government from the beginning.', false, 'At first there were two. The third was added in the early 1990s.'],
    ['Local leaders usually know local needs better.', true, 'This is one reason for decentralisation.'],
    ['Gandhiji wanted all decisions to be taken in Delhi.', false, 'He wanted self-governing villages: gram swaraj.'],
    ['The police are under the state government.', true, 'Police is a state subject.'],
    ['Both the centre and the states work on education.', true, 'It is a shared subject.'],
    ['Central, state and local are the three organs of government.', false, 'They are the three LEVELS. Organs: legislature, executive, judiciary.'],
  ]),
  fibGen('ss6-fib5', T(5), 2, 'the three levels of government', [
    ['The local government of a village is called the ____.', ['panchayat', 'gram panchayat', 'village panchayat'], 'Panch = five.'],
    ['The local government of a town is the ____.', ['municipality', 'municipal council', 'municipal body'], 'It looks after water, drains and street lamps.'],
    ['Spreading power to many levels is called ____.', ['decentralisation', 'decentralization'], 'The opposite is centralisation.'],
    ['India has ____ states.', ['28', 'twenty eight'], '28 states and 8 union territories.'],
    ['India has ____ union territories.', ['8', 'eight'], '28 states and 8 union territories.'],
    ['Gandhiji\'s idea of self-governing villages is called gram ____.', ['swaraj'], 'Swaraj = self-rule.'],
    ['The central government is also called the ____ government.', ['Union'], 'It works for the whole country.'],
  ]),
];

// ============================== QUESTION BANK ==============================

export const questions: Question[] = [
  ...bank(T(1), [
    mt(1, 'Match the part of a state with the example from India.', [['People', 'over 1.4 billion Indians'], ['Land', 'from Kashmir to Kanyakumari'], ['Government', 'Parliament, ministers and officials'], ['Sovereignty', 'no other country can make our laws']], 'P-L-G-S.', 'Part', 'Example'),
    mc(2, 'An island has people and land, but another country makes all its laws. What is missing?', 'Sovereignty', ['Population', 'Territory', 'Boundaries'], 'Who has the power to decide?', 'Without its own power to decide, it is not a sovereign state.'),
    mc(2, 'A new party wins the election in India. Which sentence is correct?', 'The government changes; the state stays', ['The state changes; the government stays', 'Both end', 'The land changes'], 'Teachers may change, the school stays.', 'Elections change the government only.'),
    mc(3, 'Why do people often say "the state" when they mean "the government"?', 'The government acts for the state in daily life', ['The two words mean exactly the same', 'The state changes after every election', 'It is easier to spell'], 'Who do we actually meet?', 'The government is the face of the state that we see every day.'),
    fib(1, 'A state has 4 parts: people, land, sovereignty and a ____.', ['government', 'govt'], 'It runs the country.', 'People, Land, Government, Sovereignty.'),
    wr(1, 2, 'What are the four parts of a state?', '- People (a permanent population)\n- Land (a fixed territory)\n- Government (a system to run the country)\n- Sovereignty (full power to decide without outside control)', 'Please Let Grandma Sleep.'),
    wr(2, 3, 'What is the difference between a state and a government?', '- The **state** is the whole country: its people, land, government and sovereignty. The **government** is only one part of it.\n- The government can **change** after elections, but the state **stays**.\n- Example: a state is like a school; the government is like its principal and teachers.', 'Whole or part? Does it change? Give the school example.'),
    wr(3, 5, 'What do the police do? What are the limits on them?', '**Work**\n- Keep law and order\n- Stop and investigate crime\n- Protect people and present cases in court\n- Teach people about road safety, drugs and women\'s safety\n\n**Limits**\n- They are part of the state government and must follow the law\n- They may use force only by law\n- They must respect the rights in the Constitution\n- The court, not the police, decides if someone is guilty', 'Write two headings: work and limits.'),
  ]),
  ...bank(T(2), [
    mt(2, 'Match the story with its lesson.', [['Dongria Kondh hills', 'the rights of a tribal community are protected'], ['Housing society rule', 'the majority must listen to the minority'], ['George Washington', 'a leader should not be a king'], ['Matsya nyaya', 'without law the strong hurt the weak']], 'What did each story teach us?', 'Story', 'Lesson'),
    mc(1, 'Which country has elections AND a king or queen?', 'The UK', ['India', 'The USA', 'France'], 'It is a democracy but not a republic.', 'The UK, Canada and Sweden have a monarch.'),
    mc(2, 'A class votes that all children must bring a costly toy. Some families cannot afford it. What is the problem?', 'The majority is hurting a minority', ['Voting is always the wrong way', 'There are too many toys', 'The class has no teacher'], 'Most voted yes. Is it fair to all?', 'A majority vote must still be fair to small groups.'),
    mc(3, 'Country X: people elect the parliament. The head of state is the old king\'s daughter. Country X is…', 'a democracy but not a republic', ['a republic but not a democracy', 'both', 'neither'], 'Check two things: elections? elected head of state?', 'Elections → democracy. The head of state is hereditary → not a republic.'),
    yes(1, 'In a republic, the power of the rulers is limited by a constitution or laws.', 'Can a ruler in a republic do anything?', 'A republic sets limits on rulers.'),
    fib(2, 'When a large group ignores the rights of small groups, it is called the dominance of the ____.', ['majority'], 'The larger number of votes.', 'The Constitution protects the minority from it.'),
    wr(1, 2, 'What is the difference between a democracy and a republic?', '**Democracy:** the people choose their government in free and fair elections.\n\n**Republic:** the head of state is elected (not a king or queen), and a constitution limits the power of the rulers.', 'Who is chosen in each one?'),
    wr(2, 3, '"Every democracy is a republic." Is this true or false? Explain.', '**False.**\n\nIn a democracy people elect their government. In a republic the head of state is also elected.\n\nThe UK, Canada and Sweden hold free elections, so they are democracies. But their head of state is a king or queen, so they are not republics. India and the USA are both.', 'Start with "False". Then give an example.'),
    wr(3, 5, 'Why is it important to protect the rights of minorities? Explain with two examples.', 'In a democracy decisions are made by majority. But the majority can ignore small groups. This is called the dominance of the majority. The Constitution gives rights to everyone, so the majority cannot be unfair.\n\n**Example 1:** the hills of the Dongria Kondh in Odisha are sacred to the community. Mining was not allowed, because the law protects their rights.\n\n**Example 2:** a housing society banned deliveries after 9 pm. An elderly person could not get medicine in time. The rule was changed to allow food and medicine.\n\nSo a fair country listens to everyone.', 'Explain "dominance of the majority", then the two stories.'),
  ]),
  ...bank(T(3), [
    mt(1, 'Match the organ with its work.', [['Legislature', 'makes laws'], ['Executive', 'carries out laws'], ['Judiciary', 'settles disputes and protects rights']], 'L-E-J.', 'Organ', 'Work'),
    mt(2, 'Match the short form with the service.', [['IAS', 'Administrative'], ['IPS', 'Police'], ['IFS', 'Foreign'], ['IRS', 'Revenue'], ['IFoS', 'Forest']], 'All of them begin with "Indian".', 'Short form', 'Service'),
    mc(2, 'Parliament makes a law. The Supreme Court finds that it breaks a fundamental right. What can the court do?', 'Strike the law down', ['Nothing at all', 'Hold an election', 'Close Parliament'], 'This is judicial review.', 'The court guards the Constitution, so it can cancel such a law.'),
    mc(2, 'A law says that every school must have clean drinking water. Who puts taps in government schools?', 'The executive', ['The legislature', 'The judiciary', 'The newspapers'], 'Who carries out laws?', 'The executive puts laws into action.'),
    mc(3, 'What could happen if one person made the laws, carried them out and also judged people?', 'That person could become unfair, with no one to stop it', ['Work would be quick, and it would be fair to all', 'There would be no laws in the country at all', 'Nothing would change'], 'Think of checks and balances.', 'Power must be shared so that each organ checks the others.'),
    fib(2, 'The system in which the three organs check each other is called checks and ____.', ['balances', 'balance'], 'Think of a weighing scale.', 'Checks and balances stop any one organ from becoming too strong.'),
    no(1, 'Civil servants lose their jobs when a new party comes to power.', 'Which executive is permanent?', 'They stay, so the work goes on smoothly.'),
    wr(1, 2, 'What is the difference between the political and the permanent executive?', '**Political executive:** elected leaders such as the PM, Chief Ministers and ministers. They usually stay for five years.\n\n**Permanent executive:** civil servants chosen by exams such as the UPSC. They stay in their jobs when the government changes.', 'How are they chosen? How long do they stay?'),
    wr(2, 3, 'Who was C. B. Muthamma? Why is she remembered?', '- In 1948 she was the first woman to pass the public service exam, and in 1949 the first woman in the Indian Foreign Service.\n- Rules were unfair to women: they had to promise to resign if they married.\n- She was refused a promotion, so she went to the Supreme Court. The court struck down unfair rules.\n- She is remembered for fighting for equality for women in government service.', 'First woman + her court case.'),
    wr(3, 5, 'Describe the work of the judiciary. Why must it be independent?', '**Work**\n- Protects the laws and sees that they are followed\n- Interprets (explains) the laws\n- Protects the rights and freedom of citizens\n- Guards the Constitution through judicial review\n- Settles disputes peacefully\n\n**Why independent?**\n- So that politicians cannot control the judges\n- So that even the government must follow the law\n- So that rich and poor get the same justice\n\nWithout a fair judiciary, democracy cannot survive.', 'Use P-I-R-S for the work.'),
    wr(3, 5, 'Should Parliament have the power to make any law it wants? Give your reasons.', '**No.**\n- Parliament is very important, because the people elect it to make laws.\n- But if there were no limit, it could make laws that take away our rights, such as freedom of speech or equality.\n- The majority could be unfair to small groups.\n- So the Constitution sets limits, and the Supreme Court can cancel a law that breaks it.\n- Parliament, the government and the courts check each other. No one is above the Constitution.', 'Think of rights, limits, and who can check Parliament.'),
  ]),
  ...bank(T(4), [
    mt(2, 'Match the problem with the best first step.', [['You want to know how road money was spent', 'use RTI'], ['The water tap has been broken for weeks', 'complain to the local office'], ['An officer asks for a bribe', 'go to the vigilance commission'], ['You want better leaders', 'vote in the election']], 'Information, complaint, corruption, choice.', 'Problem', 'First step'),
    mc(1, 'Which of these shows the government as a protector?', 'Police patrolling the streets', ['Teachers in a new school', 'A free library for all', 'A bus service'], 'Protect = keep safe.', 'Law and defence are the protector role.'),
    mc(2, 'What do the Silent Valley and Bagepalli stories have in common?', 'Citizens acted together and things changed', ['Both were about building large dams', 'Both stories are about old kings', 'Both happened in Punjab'], 'Who made the difference?', 'In both, ordinary people made the government listen.'),
    mc(3, 'A city shows on a website how much it spends on each park. What does this improve?', 'Transparency', ['Sovereignty', 'Hereditary rule', 'Monarchy'], 'Can citizens see it?', 'Open information is transparency. It helps accountability too.'),
    fib(1, 'A citizens\' group that is not part of the government is called an ____ (short form).', ['NGO', 'N.G.O', 'N G O'], 'Three letters.', 'NGO = non-governmental organisation.'),
    fib(2, 'Leaders must answer to the public for their actions. This is called ____.', ['accountability', 'being accountable'], 'It comes from "account".', 'Those in power are responsible for what they do.'),
    wr(1, 2, 'What is the RTI Act? How does it help citizens?', 'RTI is the Right to Information Act. Citizens can ask the government for information, such as how much money was spent on a road.\n\nOfficers must answer, so it brings transparency and accountability.', 'What you can ask + two good results.'),
    wr(2, 3, 'Tell the story of the Silent Valley Movement.', '- In 1970 the Kerala government planned a large dam in Silent Valley.\n- It would have drowned a huge evergreen forest with many plants and animals.\n- NGOs, scientists, writers, teachers and villagers protested.\n- In 1983 the Central Government cancelled the dam. Two years later the valley became a National Park.', 'Plan → danger → protest → result.'),
    wr(3, 5, 'How can citizens make the government work better? Give five ways.', '- **Complain** to a grievance office or on the online portal\n- Use **RTI** to ask for information\n- Use the **media**: write to newspapers or tag departments online\n- Join an **NGO** or citizens\' group\n- **Write** to the local representative or a minister\n- **Vote** in every election\n\nExample: in Bagepalli people used RTI and got their road finished.', 'There are 6 ways in the lesson. Add one example.'),
  ]),
  ...bank(T(5), [
    mt(1, 'Match the work with the level of government.', [['Defence', 'central government'], ['Police', 'state government'], ['Street lamps', 'local government']], 'Country, state or street?', 'Work', 'Level'),
    mc(1, 'Who should be told about a broken street lamp?', 'The municipality', ['The Prime Minister', 'The army', 'The Supreme Court'], 'It is a small, local problem.', 'Street lamps are local work.'),
    mc(2, 'A village decides at a meeting where to dig a new well. Why is this better than a decision in Delhi?', 'The villagers know the land and their needs', ['Delhi has no wells', 'Villagers have more power than Parliament', 'Wells are not allowed in Delhi'], 'Who knows the place best?', 'Better local knowledge is a reason for decentralisation.'),
    mc(3, 'Which pair shows one ORGAN and one LEVEL of government?', 'Judiciary and state', ['Central and local', 'Executive and judiciary', 'State and local'], 'Organs: L-E-J. Levels: central, state, local.', 'Judiciary is an organ; state is a level.'),
    fib(2, 'Democracy at the level of ordinary people in villages and towns is called democracy at the ____.', ['grassroots', 'grass roots', 'grassroot', 'grass root'], 'Think of the lowest part of a plant on a lawn.', 'Panchayats and municipalities make democracy strong at the grassroots.'),
    wr(1, 2, 'What is decentralisation?', 'Decentralisation means that power and decisions are spread out to different levels and not kept in one place. Local problems are solved locally; bigger ones by the state or central government.', 'Spread out, not in one place.'),
    wr(2, 3, 'Give two reasons why decentralisation is important in India.', 'Any two:\n- India is very large. Local leaders know their area and its needs better than officers far away.\n- People can take part in decisions, so democracy is stronger.\n- It is easier to question a leader who is near, so there is more accountability.\n- Local problems such as water and roads are solved faster.', 'Use D-K-S-D-A.'),
    wr(3, 5, 'Describe the three levels of government in India and their work.', '**Central (Union) government**\n- For the whole country\n- Defence, foreign affairs, currency\n\n**State government**\n- For one state; there are 28 states\n- Police, land, health, agriculture, education in the state\n\n**Local government**\n- Panchayat in villages, municipality in towns and cities\n- Water, drainage, street lamps, parks\n- Made the third tier in the early 1990s\n\nThe three work together, because India is too large for one government.', 'For each level: area + three kinds of work.'),
    wr(3, 5, 'In a student council, should only the president decide everything, or should power be shared? Give reasons.', '**Power should be shared.**\n- Many members bring more ideas and know the needs of different classes.\n- If one person decides, the decision may be unfair, and no one can stop it.\n- When members discuss, they find mistakes early.\n- Students accept a rule more easily if they had a say in it.\n- The council should also have limits. It should not control personal things like food or language.\n- This is like our country: power is shared between organs and levels, and the Constitution sets limits.', 'Compare it with the country: sharing power, limits, rights.'),
  ]),
];

export const cards: Card[] = [
  { front: '4 parts of a state', back: 'P-L-G-S: **P**eople, **L**and, **G**overnment, **S**overeignty' },
  { front: 'Sovereignty', back: 'Full power to make laws and decide, **without outside control**' },
  { front: 'State and government', back: 'State = the **school** (stays)\nGovernment = the **teachers** (can change)' },
  { front: 'Democracy', back: '**Rule by the people**. demos = people, kratos = rule. Free and fair elections' },
  { front: 'Republic', back: 'The **head of state is elected**, not a king or queen. A constitution limits power' },
  { front: 'Democracies that are not republics', back: '**UK, Canada, Sweden** (they have a monarch)' },
  { front: 'Dominance of the majority', back: 'A large group **ignores the rights** of a small group. The Constitution stops this' },
  { front: 'Matsya nyaya', back: '"Law of the fish": with no law, **big fish eat small fish** (Kautilya)' },
  { front: '3 organs of government', back: '**Legislature** makes laws\n**Executive** carries them out\n**Judiciary** guards them' },
  { front: 'Political and permanent executive', back: 'Political: **elected**, about 5 years\nPermanent: civil servants, by **exam**, they stay' },
  { front: 'IAS, IPS, IFS, IRS, IFoS', back: 'Administrative, Police, **Foreign**, Revenue, **Forest**' },
  { front: 'C. B. Muthamma', back: 'First woman to pass the exam (1948) and join the **Foreign Service** (1949). Won equality in the Supreme Court' },
  { front: 'Judicial review', back: 'Courts check whether laws and actions **follow the Constitution**' },
  { front: '3 roles of the government', back: '**Protector, Provider, Regulator**' },
  { front: 'RTI', back: '**Right to Information** Act → transparency and accountability (Bagepalli road)' },
  { front: 'Silent Valley', back: 'Kerala. Dam planned 1970, **cancelled 1983** after protests, then a National Park' },
  { front: '3 levels of government', back: '**Central**: defence, currency\n**State**: police, health\n**Local**: water, street lamps' },
  { front: '28 and 8', back: '**28** states and **8** union territories' },
  { front: 'Decentralisation: why?', back: 'More **democratic**, local **knowledge**, **stronger** local bodies, **discussion**, **accountability**' },
  { front: 'Gram swaraj', back: 'Gandhiji\'s idea of **self-governing villages**' },
];
