import type { Card, Generator, LessonBlock, Question } from '../../types';
import { stack, table } from './figs';
import { bank, fib, fibGen, firstGen, matchGen, mc, mcGen, mt, no, oddGen, pairGen, tfGen, wr, yes, type Pair } from './kit';

// Chapter 2 — India and Her Neighbours. Written in our own words; the book is used only for facts and scope.

export const lessons: Record<string, LessonBlock[]> = {
  // ---------------------------------------------------------------- 2.1
  'ss7-c2-1': [
    { type: 'text', text: '**Two kinds of neighbours**\n- **Land neighbour**: shares a **land border** with India.\n- **Maritime neighbour**: connected to India by a **shared sea or ocean**, even if there is no land border.\n\nSo a neighbour is not only someone whose land touches ours.' },
    { type: 'figure', svg: stack([['Land neighbours (7)', 'Pakistan, Afghanistan, China, Nepal, Bhutan, Bangladesh, Myanmar', '#b45309'], ['Closest sea neighbours (2)', 'Sri Lanka, the Maldives', '#0284c7'], ['Wider sea neighbours', 'Thailand, Malaysia, Singapore, Indonesia (east); Iran, Oman (west)', '#0f766e']]), caption: 'India\'s neighbourhood' },
    { type: 'figure', svg: table(['Direction', 'Neighbours'], [['North-west', 'Pakistan, Afghanistan'], ['North', 'China (Tibet), Nepal, Bhutan'], ['East', 'Bangladesh, Myanmar'], ['South-east', 'Sri Lanka (island)'], ['South-west', 'The Maldives (islands)']]), caption: 'Find each one on the map in your book while you read this table.' },
    { type: 'text', text: '**Numbers to remember**\n- Land border: over **15,100 km**. It crosses deserts, plains, forests, mountains, marshes and river valleys.\n- Coastline: about **11,100 km**.\n- India has the sea on **3 sides**: the **Arabian Sea** (west), the **Bay of Bengal** (east) and the **Indian Ocean** (south).' },
    { type: 'text', text: '**Why is the Indian Ocean so important?**\n- It is the **third largest** ocean in the world.\n- It carries **1/2** of the world\'s container ships, **1/3** of the bulk cargo and **2/3** of the oil.\n- About 2.7 billion people live in the countries it connects.\n- India reaches deep into it, so India links **Southeast Asia, West Asia and Africa**. It can also send help quickly in a disaster.' },
    { type: 'text', text: '**Working together**\n- **Regionalism** = countries of one region helping each other for peace and progress.\n- **SAARC** = South Asian Association for Regional Cooperation, started in **1985**.\n- **8 members**: Afghanistan, Bangladesh, Bhutan, India, the Maldives, Nepal, Pakistan, Sri Lanka.\n- **Aim:** to share ideas and progress in science, education, health and more.\n- **Problem:** quarrels between some members often stop its work.' },
    { type: 'tip', text: 'Land neighbours: "**P**lease **A**sk **C**lass 7 **N**ot to **B**reak **B**ig **M**irrors" → **P**akistan, **A**fghanistan, **C**hina, **N**epal, **B**hutan, **B**angladesh, **M**yanmar.\n\nSAARC members: "**MBBS PAIN**" → **M**aldives, **B**angladesh, **B**hutan, **S**ri Lanka, **P**akistan, **A**fghanistan, **I**ndia, **N**epal.' },
    { type: 'mistake', text: '**China and Myanmar are NOT members of SAARC**, even though they share a border with India.' },
    { type: 'example', title: 'Exam practice: maritime neighbour', problem: 'Who is a maritime neighbour? Give two examples for India.', steps: ['**Meaning:** a country connected to another by a shared sea or ocean, even if there is no land border.', '**Example 1:** Sri Lanka, across the Palk Strait, about 32 km away.', '**Example 2:** the Maldives, about 130 km from India\'s Minicoy island.'] },
  ],
  // ---------------------------------------------------------------- 2.2
  'ss7-c2-2': [
    { type: 'text', text: '**CHINA: the largest neighbour**\n- About **3 times** India\'s area. The **Himalayas** stand between the two countries.\n- Border: Arunachal Pradesh, Sikkim, Uttarakhand, Himachal Pradesh and **Ladakh**.\n- **Buddhism** went from India to China about the **1st century CE**.\n- **Came to India:** the monks **Faxian** and **Xuanzang**.\n- **Went to China:** **Bodhidharma, Dharmakshema, Kumarajiva**.\n- In the 13th century, Hindu merchants built temples in the port of **Quanzhou**.\n- **Trade:** India sells iron ore, chemicals and cotton yarn. India buys electronics and machines. China sells about **8 times** more to us than we sell to China.\n- There have been tensions over the border. The two countries try to settle them by talks and trade.' },
    { type: 'text', text: '**PAKISTAN: a shared past**\n- It was part of India until the **Partition in 1947**.\n- Border: Gujarat, Rajasthan, Punjab, Jammu and Kashmir, Ladakh.\n- **Wars:** 1948, 1965, 1971 and **Kargil in 1999**. Terrorist attacks have also stopped normal relations.\n- **What still connects people:** language, food, music, festivals and holy places such as the **Katas Raj** temples and the **Hinglaj Mata** temple.\n\n**The Kartarpur Corridor (2019)**\n- Lets Indian pilgrims visit the Gurdwara Darbar Sahib in Kartarpur, Pakistan.\n- **No visa** is needed, only a **permit**.\n- **Guru Nanak** spent the last **18 years** of his life there.\n- It was opened for his **550th birth anniversary**.' },
    { type: 'text', text: '**BANGLADESH: born in 1971**\n- It was **East Pakistan** before. It became a new country after a war in **1971**.\n- Its border with India is **even longer than China\'s**.\n- Border: West Bengal, Assam, Meghalaya, Tripura, Mizoram.\n- **Shared language:** Bangla, also spoken in West Bengal.\n- **Shared rivers:** from the Ganga and the Brahmaputra. They help farming, fishing and transport.\n- **Shared forest:** the **Sundarbans**, the **largest mangrove forest** in the world. About **2/3** of it is in Bangladesh. It is home to the **Bengal tiger** and works as a **wall against cyclones**.\n- **Shared danger:** rising seas and stronger cyclones because of climate change.' },
    { type: 'figure', svg: table(['', 'One thing to remember'], [['China', 'Buddhism + monks + trade (8 times more from China)'], ['Pakistan', 'Partition 1947 + Kartarpur Corridor 2019'], ['Bangladesh', 'Born 1971 + Bangla + rivers + Sundarbans']]), caption: 'Quick revision' },
    { type: 'tip', text: 'States next to **Bangladesh**: "**W**e **A**ll **M**ake **T**asty **M**omos" → **W**est Bengal, **A**ssam, **M**eghalaya, **T**ripura, **M**izoram.\n\nWars with Pakistan: 19**48**, 19**65**, 19**71**, 19**99**.' },
    { type: 'mistake', text: '1947 is the year of the **Partition** (Pakistan was formed). 1971 is the year **Bangladesh** was born. Same digits, different order!' },
  ],
  // ---------------------------------------------------------------- 2.3
  'ss7-c2-3': [
    { type: 'text', text: '**NEPAL: the open border**\n- **Open border** = people of both countries can cross **without a passport or visa**.\n- It comes from the **1950 Treaty of Peace and Friendship**.\n- Border: Uttarakhand, Uttar Pradesh, Bihar, West Bengal, Sikkim.\n- **Daily life:** people cross for **school, hospital, jobs, shopping and family visits**.\n- **Culture:** the **Pashupatinath** temple in Kathmandu. Festivals: **Dashain** (Dussehra), **Tihar** (Diwali), Holi.\n- **Trade:** India is Nepal\'s **largest** trading partner. India sends petroleum, medicines and food. Nepal sends farm produce, handicrafts and garments.' },
    { type: 'text', text: '**BHUTAN: Land of the Thunder Dragon**\n- People of Bhutan call it **Drukyul**. It is a small, **landlocked** kingdom (no sea on any side).\n- Border: Sikkim, West Bengal, Assam, Arunachal Pradesh.\n- **Rivers → hydroelectric power.** India helped to build plants such as the **Tala** project. Bhutan earns money, and India gets clean electricity.\n- **Guru Padmasambhava** took **Vajrayana** Buddhism there in the **8th century**.\n- Famous monastery: **Tiger\'s Nest**, above the Paro valley.\n- It measures progress by **Gross National Happiness**, not only by money.' },
    { type: 'text', text: '**MYANMAR: gateway to Southeast Asia**\n- Earlier name: **Burma**.\n- Border: Arunachal Pradesh, Nagaland, Manipur, Mizoram. It also shares a **sea** border in the Bay of Bengal.\n- **2018:** the **Land Border Crossing Agreement** made crossing and trade easier. Lately there are some limits because of fighting in the area.\n- India helped to repair the **Ananda temple** in Bagan after earthquakes.\n- India gave a 16-foot copy of the **Sarnath Buddha** to the Shwedagon Pagoda in Yangon.' },
    { type: 'text', text: '**AFGHANISTAN: a landlocked friend**\n- It shared a direct border with India before 1947. Since then Pakistan lies between, so travel is harder.\n- The old trade road **Uttarapatha** joined the Ganga plains to Central Asia through Afghanistan. It carried goods, Buddhism, Hinduism, art and ideas.\n- The giant **Bamiyan Buddhas**, carved in a cliff, were destroyed in **2001**.\n- India has built the **Parliament building** and the **Zaranj–Delaram highway**, and helped with schools and health.' },
    { type: 'figure', svg: table(['School of Buddhism', 'Meaning', 'Followed in'], [['Theravada', 'School of the **Elders**', 'Sri Lanka, Thailand, Myanmar'], ['Mahayana', '**Great** Vehicle', 'China, Japan, Korea'], ['Vajrayana', '**Diamond** Vehicle', 'Tibet, Bhutan']]), caption: 'Buddhism was born in India and went to many neighbours' },
    { type: 'tip', text: '**T**heravada → **T**hailand. **M**aha = great, so **Maha**yana = Great Vehicle. **V**ajra → **v**ery high mountains (Tibet, Bhutan).\n\nStates next to Myanmar: **A-N-M-M** → Arunachal, Nagaland, Manipur, Mizoram.' },
    { type: 'mistake', text: '**Landlocked** means "no sea coast". Nepal, Bhutan and Afghanistan are landlocked. Myanmar and Bangladesh are **not**.' },
    { type: 'example', title: 'Exam practice: the open border', problem: 'What does "open border" mean? How does it affect people living along the India–Nepal border?', steps: ['**Meaning:** people of the two countries can cross the border without a passport or visa.', '**Families:** they can meet relatives on the other side easily.', '**Work and services:** they can go for jobs, schools and hospitals.', '**Trade:** markets in border towns stay busy.', '**Care needed:** both countries watch it together so that it is safe and not misused.'] },
  ],
  // ---------------------------------------------------------------- 2.4
  'ss7-c2-4': [
    { type: 'text', text: '**SRI LANKA: nearest sea neighbour**\n- An island to the **south-east** of India.\n- The **Palk Strait** is between us. At the nearest point it is only about **32 km**.\n- **Buddhism** came there in the **3rd century BCE**. Emperor **Ashoka** sent his son **Mahendra** and his daughter **Sanghamitra**.\n- Hinduism also went there through the two Epics, the Ramayana and the Mahabharata.\n- **A hard time:** a **civil war** from the mid-1980s to around 2010, mainly between the **Sinhalese** (majority) and the **Tamils** (minority). Many Tamil families came to Tamil Nadu.\n- Now the two countries work together in trade, culture and security.' },
    { type: 'text', text: '**THE MALDIVES: a nation of tiny islands**\n- Over **1,100** islets. Capital: **Malé**.\n- About **130 km** from **Minicoy**, an Indian island in Lakshadweep.\n- Independent in **1965**. India was one of the first countries to recognise it.\n- **Language:** **Dhivehi**. It has words from Sanskrit, Prakrit, Tamil, Malayalam and Hindi.\n- **Dance:** Boduberu, like Tamil folk dances. **Food:** coconut curries and roshi.\n- Old remains show that Buddhism was there long ago.' },
    { type: 'figure', svg: table(['Year', 'How India helped the Maldives'], [['2004', 'Help after the **tsunami**'], ['2014', 'Help in the **water crisis** in Malé'], ['2020', 'Help during **COVID-19**']]), caption: 'India is called the "trusted first responder" of the region' },
    { type: 'text', text: '**The danger of rising seas**\n- Global warming makes the sea rise. It could rise by up to **1 metre** by 2100.\n- Many islands of the Maldives could go partly under water.\n- In **2009**, its president and ministers held a **meeting under the sea**, 4 m deep, to warn the world.\n- The Maldives is a member of the **International Solar Alliance**, started by India, to share solar energy research.' },
    { type: 'tip', text: '**32 km** to Sri Lanka, **130 km** to the Maldives (from Minicoy): Sri Lanka is nearer.\n\nAshoka sent **M**ahendra and **S**anghamitra: **M** for male (son), **S** for sister.' },
    { type: 'mistake', text: 'The language of the Maldives is **Dhivehi**. **Sinhala** is the language of the Sinhalese in Sri Lanka.' },
  ],
  // ---------------------------------------------------------------- 2.5
  'ss7-c2-5': [
    { type: 'text', text: '**The "golden land"**\nFrom a few centuries BCE, Indian traders sailed to Southeast Asia for gold and other goods. They called it:\n- **Suvarnabhumi** = golden land\n- **Suvarnadvipa** = golden island' },
    { type: 'figure', svg: table(['Country', 'Key facts'], [['Thailand', '**Dvaravati** (from Dvaraka), **Ayutthaya** 1351 (from Ayodhya). Kings are called **Rama** (now Rama X). Theravada Buddhism'], ['Malaysia', 'Script from **Brahmi** (4th century). Indians came to work on **rubber** plantations. 9% of Indian origin. **Petronas Towers**'], ['Singapore', '**"Lion city"**. Separate nation in **1965**. **Tamil** is an official language. Little India. Very clean city'], ['Indonesia', 'An **archipelago** of over 17,000 islands. **Borobudur Stupa**. **Garuda** is the national symbol']]), caption: 'Neighbours to the east' },
    { type: 'text', text: '**More about THAILAND**\n- Bangkok\'s airport is called **Suvarnabhumi**. It has a huge sculpture of the **samudra manthana** (churning of the ocean).\n- The **India–Myanmar–Thailand Trilateral Highway** starts in **Manipur**. (Tri = 3 countries.)\n\n**More about SINGAPORE**\n- Official languages: **English, Mandarin, Tamil, Malay**.\n- People who litter or break traffic rules pay heavy fines.\n- It is one of the biggest foreign investors in India.' },
    { type: 'text', text: '**More about INDONESIA**\n- **Archipelago** = a large group of islands.\n- **Borobudur** (8th–9th centuries) is the **largest Buddhist monument in the world**. It has the shape of a **mandala** and over 500 Buddha statues.\n- Money: the **rupiah**. It shows **Garuda**, the vehicle of Vishnu.\n- India\'s **Nalanda** university worked with the Muara Jambi temples.\n\n**The tsunami of 26 December 2004**\n- An undersea earthquake near Indonesia sent giant waves across the ocean.\n- About 15,000 people died in India and more than 200,000 in the whole region.\n- **Afterwards**, countries worked together on warning systems. India has the **Tsunami Early Warning Centre in Hyderabad**.' },
    { type: 'figure', svg: table(['Country', 'Key facts'], [['Iran', 'Old name: **Persia**. The **Avesta** is like the Rigveda in some ways. **Parsis** came from there. India helps to develop **Chabahar Port** → a way to Afghanistan and Central Asia'], ['Oman', '**"Land of Copper"**. Harappans traded for copper over 5,000 years ago. Over 10% of people are of Indian origin. First Gulf country to hold joint exercises with **all 3** Indian forces']]), caption: 'Neighbours to the west' },
    { type: 'text', text: '**Persian in India:** it was the court language of the Mughals and other rulers.\n\n**Motishwar Mandir:** a Shiva temple in Muscat, Oman.' },
    { type: 'tip', text: '**A**yodhya → **A**yutthaya. **D**varaka → **D**varavati. **Sing**apore = **Singh** + pura = lion city. **O**man = c**O**pper.' },
    { type: 'mistake', text: '**Borobudur** is a Buddhist stupa in **Indonesia**, not in Thailand. The **Petronas Towers** are in **Malaysia**, not in Singapore.' },
    { type: 'example', title: 'Exam practice: how India helped', problem: 'How has India helped smaller countries in her neighbourhood? Give examples.', steps: ['**In disasters:** the Maldives in the 2004 tsunami, the 2014 water crisis and COVID-19.', '**Building things:** the Parliament and the Zaranj–Delaram highway in Afghanistan; the Tala power project in Bhutan.', '**Saving culture:** repairing the Ananda temple in Myanmar.', '**Trade:** petroleum, medicines and food for Nepal.'] },
  ],
};

// ============================== DATA USED BY THE RECIPES ==============================

const KIND: Pair[] = [
  ...['Pakistan', 'Nepal', 'Bhutan', 'Bangladesh', 'Myanmar', 'China'].map((c): Pair => [c, 'Land neighbour']),
  ...['Sri Lanka', 'Maldives', 'Singapore', 'Indonesia', 'Malaysia', 'Oman', 'Thailand'].map((c): Pair => [c, 'Only a sea neighbour']),
];
const DIRECTION: Pair[] = [
  ['Pakistan', 'north-west of India'], ['Nepal', 'north of India'], ['Myanmar', 'east of India'], ['Sri Lanka', 'south-east of India, across the Palk Strait'], ['The Maldives', 'south-west of India, in the Indian Ocean'],
];
const LINKS2: Pair[] = [
  ['China', 'Faxian and Xuanzang came from here'], ['Pakistan', 'Kartarpur Corridor'], ['Bangladesh', 'born in 1971; speaks Bangla'],
];
const PLACE2: Pair[] = [
  ['Sundarbans', 'the largest mangrove forest in the world'], ['Katas Raj', 'a temple complex in Pakistan\'s Punjab'], ['Quanzhou', 'a Chinese port with Hindu temple carvings'], ['Kartarpur', 'where Guru Nanak spent his last 18 years'], ['Hinglaj Mata', 'a temple in Balochistan'],
];
const PERSON2: Pair[] = [
  ['Xuanzang', 'a Chinese monk who came to India'], ['Bodhidharma', 'an Indian monk who took Buddhism to China'], ['Guru Nanak', 'the founder of Sikhism'],
];
const FOUR: Pair[] = [
  ['Nepal', 'open border with India since the 1950 treaty'], ['Bhutan', 'Land of the Thunder Dragon'], ['Myanmar', 'India\'s gateway to Southeast Asia'], ['Afghanistan', 'on the old Uttarapatha trade road'],
];
const THINGS3: Pair[] = [
  ['Pashupatinath temple', 'Nepal'], ['Tiger\'s Nest monastery', 'Bhutan'], ['Tala power project', 'Bhutan'], ['Ananda temple', 'Myanmar'], ['Shwedagon Pagoda', 'Myanmar'], ['Bamiyan Buddhas (destroyed in 2001)', 'Afghanistan'], ['Zaranj–Delaram highway', 'Afghanistan'], ['Dashain and Tihar festivals', 'Nepal'],
];
const BUDDHISM: Pair[] = [['Theravada', 'Sri Lanka, Thailand and Myanmar'], ['Mahayana', 'China, Japan and Korea'], ['Vajrayana', 'Tibet and Bhutan']];
const ISLANDS: Pair[] = [
  ['32 km to the nearest point of India', 'Sri Lanka'], ['The Palk Strait', 'Sri Lanka'], ['Mahendra and Sanghamitra brought Buddhism here', 'Sri Lanka'], ['The Sinhala language', 'Sri Lanka'],
  ['Over 1,100 tiny islands', 'The Maldives'], ['The Dhivehi language', 'The Maldives'], ['The capital Malé', 'The Maldives'], ['The Boduberu dance', 'The Maldives'], ['A cabinet meeting under the sea', 'The Maldives'], ['130 km from Minicoy', 'The Maldives'],
];
const EXTRA4: Pair[] = [['2004', 'the tsunami'], ['2009', 'the underwater cabinet meeting'], ['2014', 'the water crisis in Malé'], ['1965', 'the Maldives became independent']];
const FAR: Pair[] = [
  ['Borobudur Stupa', 'Indonesia'], ['Garuda on the money', 'Indonesia'], ['Over 17,000 islands', 'Indonesia'], ['Petronas Towers', 'Malaysia'], ['Workers for the rubber plantations', 'Malaysia'], ['"Lion city"', 'Singapore'], ['The Little India area', 'Singapore'], ['The old kingdom of Ayutthaya', 'Thailand'], ['Kings named Rama', 'Thailand'], ['Chabahar Port', 'Iran'], ['The Avesta', 'Iran'], ['"Land of Copper"', 'Oman'], ['The Motishwar Mandir', 'Oman'],
];
const NAMES5: Pair[] = [
  ['Suvarnabhumi', 'golden land'], ['Suvarnadvipa', 'golden island'], ['Singapura', 'lion city'], ['Archipelago', 'a large group of islands'], ['Ayutthaya', 'named after Ayodhya'], ['Dvaravati', 'named after Dvaraka'], ['Ingot', 'a block of metal'],
];

const T = (n: number) => `ss7-c2-${n}`;

export const generators: Generator[] = [
  // 2.1
  pairGen('ss2-kind', T(1), 1, 'land and sea neighbours', (x) => `What kind of neighbour of India is ${x === 'Maldives' ? 'the Maldives' : x}?`, KIND, 'Can you walk there from India, or must you cross the sea?'),
  matchGen('ss2-dir', T(1), 2, 'where India\'s neighbours are', 'Match each country with its place on the map.', DIRECTION, 'Country', 'Where it is'),
  pairGen('ss2-dirq', T(1), 2, 'where India\'s neighbours are', (x) => `Where is ${x.replace('The', 'the')}?`, DIRECTION, 'Picture the map of India, with north at the top.'),
  oddGen('ss2-odd1', T(1), 2, 'India\'s neighbours', [
    ['a member of SAARC', ['Afghanistan', 'Bangladesh', 'Bhutan', 'India', 'The Maldives', 'Nepal', 'Pakistan', 'Sri Lanka'], ['China', 'Myanmar', 'Thailand', 'Iran', 'Singapore']],
    ['a land neighbour of India', ['Pakistan', 'Nepal', 'Bhutan', 'Bangladesh', 'Myanmar', 'China'], ['Sri Lanka', 'The Maldives', 'Oman', 'Singapore', 'Indonesia']],
    ['an island nation', ['Sri Lanka', 'The Maldives', 'Singapore', 'Indonesia'], ['Nepal', 'Bhutan', 'Afghanistan']],
  ]),
  tfGen('ss2-tf1', T(1), 1, 'India\'s neighbourhood', [
    ['A maritime neighbour must share a land border with us.', false, 'It is connected by a shared sea or ocean.'],
    ['India has the sea on three sides.', true, 'Arabian Sea, Bay of Bengal and Indian Ocean.'],
    ['China is a member of SAARC.', false, 'SAARC has 8 members. China and Myanmar are not among them.'],
    ['SAARC was formed in 1985.', true, 'South Asian Association for Regional Cooperation.'],
    ['The Indian Ocean is the largest ocean in the world.', false, 'It is the third largest.'],
    ['India\'s coastline is about 11,100 km long.', true, 'The land border is longer: over 15,100 km.'],
    ['Two-thirds of the oil carried by sea in the world passes through the Indian Ocean.', true, 'It is a very busy ocean.'],
    ['India\'s land border is shorter than its coastline.', false, 'Land border over 15,100 km; coastline about 11,100 km.'],
  ]),
  fibGen('ss2-fib1', T(1), 2, 'India\'s neighbourhood', [
    ['A country connected to us by a shared sea is called a ____ neighbour.', ['maritime', 'sea'], 'Maritime = connected with the sea.'],
    ['The sea to the west of India is the ____ Sea.', ['Arabian'], 'West: Arabian Sea. East: Bay of Bengal.'],
    ['The sea to the east of India is the Bay of ____.', ['Bengal'], 'East: Bay of Bengal.'],
    ['SAARC stands for South Asian Association for Regional ____.', ['Cooperation', 'co-operation'], 'Cooperation = working together.'],
    ['SAARC has ____ member countries.', ['8', 'eight'], 'MBBS PAIN: Maldives, Bangladesh, Bhutan, Sri Lanka, Pakistan, Afghanistan, India, Nepal.'],
    ['Countries of one region working together is called ____.', ['regionalism', 'regional cooperation'], 'It helps to create peace and progress.'],
  ]),
  // 2.2
  pairGen('ss2-which2', T(2), 1, 'China, Pakistan and Bangladesh', (x) => `Which of these goes with ${x}?`, LINKS2),
  matchGen('ss2-places2', T(2), 2, 'places across the border', 'Match each place with its description.', PLACE2, 'Place', 'Description'),
  matchGen('ss2-people2', T(2), 1, 'famous people', 'Match each person with the description.', PERSON2, 'Person', 'Description'),
  oddGen('ss2-odd2', T(2), 3, 'borders', [
    ['an Indian state on the border with Bangladesh', ['West Bengal', 'Assam', 'Meghalaya', 'Tripura', 'Mizoram'], ['Punjab', 'Gujarat', 'Uttarakhand', 'Kerala']],
    ['a state or union territory on the border with Pakistan', ['Gujarat', 'Rajasthan', 'Punjab', 'Jammu and Kashmir'], ['Tripura', 'Sikkim', 'Bihar', 'Assam']],
    ['a state or union territory on the border with China', ['Arunachal Pradesh', 'Sikkim', 'Uttarakhand', 'Himachal Pradesh', 'Ladakh'], ['Gujarat', 'Tripura', 'Odisha', 'Rajasthan']],
    ['something India sells to China', ['Iron ore', 'Chemicals', 'Cotton yarn'], ['Mobile phones', 'Computer parts']],
    ['a year of war or conflict between India and Pakistan', ['1948', '1965', '1971', '1999'], ['1950', '2019', '1985']],
  ]),
  tfGen('ss2-tf2', T(2), 1, 'China, Pakistan and Bangladesh', [
    ['China is about three times as large as India.', true, 'It is India\'s largest neighbour.'],
    ['Pakistan was part of India before 1947.', true, 'It was formed at the Partition.'],
    ['Pilgrims need a visa to use the Kartarpur Corridor.', false, 'They need only a permit.'],
    ['Bangladesh was earlier called East Pakistan.', true, 'It became a new country in 1971.'],
    ['Most of the Sundarbans is in India.', false, 'About two-thirds is in Bangladesh.'],
    ['India sells more to China than China sells to India.', false, 'China sells about 8 times more.'],
    ['Buddhism reached China around the 1st century CE.', true, 'It went along trade and pilgrim routes.'],
    ['Mangrove forests help to protect the land from cyclones.', true, 'The Sundarbans works as a barrier.'],
  ]),
  fibGen('ss2-fib2', T(2), 2, 'China, Pakistan and Bangladesh', [
    ['The mountains between India and China are the ____.', ['Himalayas', 'Himalaya'], 'They form a natural wall.'],
    ['Bangladesh became a country in the year ____.', ['1971'], 'It was East Pakistan before.'],
    ['The Partition of India took place in ____.', ['1947'], 'Pakistan was formed.'],
    ['The largest mangrove forest in the world is the ____.', ['Sundarbans', 'Sundarban', 'Sunderbans', 'Sundarbans forest'], 'It is shared by India and Bangladesh.'],
    ['The Kartarpur Corridor was opened in ____.', ['2019'], 'It marked Guru Nanak\'s 550th birth anniversary.'],
    ['The language shared by Bangladesh and West Bengal is ____.', ['Bangla', 'Bengali'], 'Bangla is also called Bengali.'],
    ['The founder of Sikhism was Guru ____.', ['Nanak', 'Nanak Dev'], 'He spent his last 18 years at Kartarpur.'],
  ]),
  firstGen('ss2-first2', T(2), 3, 'India and these neighbours', [
    [100, '1st century CE', 'Buddhism reaches China'], [1250, '13th century', 'Hindu merchants build temples in Quanzhou'], [1947, '1947', 'Partition of India'], [1971, '1971', 'Bangladesh is born'], [1999, '1999', 'Kargil War'], [2019, '2019', 'Kartarpur Corridor opens'],
  ]),
  // 2.3
  matchGen('ss2-four', T(3), 1, 'Nepal, Bhutan, Myanmar and Afghanistan', 'Match each country with the fact about it.', FOUR, 'Country', 'Fact'),
  pairGen('ss2-things3', T(3), 2, 'Nepal, Bhutan, Myanmar and Afghanistan', (x) => `${x}: which country ${/festivals/.test(x) ? 'are they' : /destroyed/.test(x) ? 'were they' : 'is it'} in?`, THINGS3),
  matchGen('ss2-buddh', T(3), 2, 'the schools of Buddhism', 'Match each school of Buddhism with the places where it is followed.', BUDDHISM, 'School', 'Places'),
  oddGen('ss2-odd3', T(3), 3, 'our land neighbours', [
    ['an Indian state on the border with Nepal', ['Uttarakhand', 'Uttar Pradesh', 'Bihar', 'West Bengal', 'Sikkim'], ['Punjab', 'Assam', 'Mizoram']],
    ['an Indian state on the border with Myanmar', ['Arunachal Pradesh', 'Nagaland', 'Manipur', 'Mizoram'], ['Sikkim', 'Bihar', 'West Bengal']],
    ['an Indian state on the border with Bhutan', ['Sikkim', 'West Bengal', 'Assam', 'Arunachal Pradesh'], ['Nagaland', 'Bihar', 'Tripura']],
    ['a landlocked country', ['Nepal', 'Bhutan', 'Afghanistan'], ['Myanmar', 'Bangladesh', 'Sri Lanka']],
    ['something that India sends to Nepal', ['Petroleum', 'Medicines', 'Food items'], ['Handicrafts', 'Garments']],
  ]),
  tfGen('ss2-tf3', T(3), 1, 'Nepal, Bhutan, Myanmar and Afghanistan', [
    ['Indians need a visa to go to Nepal.', false, 'The border is open: no visa or passport is needed.'],
    ['Bhutan is called the Land of the Thunder Dragon.', true, 'Its own name is Drukyul.'],
    ['Myanmar was earlier called Burma.', true, 'It is our gateway to Southeast Asia.'],
    ['Afghanistan has a long sea coast.', false, 'It is landlocked.'],
    ['Bhutan measures Gross National Happiness.', true, 'It looks at more than money.'],
    ['India is Nepal\'s largest trading partner.', true, 'India sends petroleum, medicines and food.'],
    ['Guru Padmasambhava took Theravada Buddhism to Bhutan.', false, 'He took Vajrayana Buddhism, in the 8th century.'],
    ['The Uttarapatha was a sea route to Southeast Asia.', false, 'It was a land route from the Ganga plains to Central Asia.'],
  ]),
  fibGen('ss2-fib3', T(3), 2, 'Nepal, Bhutan, Myanmar and Afghanistan', [
    ['The treaty of 1950 between India and Nepal is the Treaty of Peace and ____.', ['Friendship'], 'It provides for an open border.'],
    ['A country with no sea coast is called ____.', ['landlocked', 'land locked'], 'E.g. Nepal, Bhutan, Afghanistan.'],
    ['Bhutan measures progress with Gross National ____.', ['Happiness', 'Happiness Index'], 'It is a wider measure than GDP.'],
    ['The old name of Myanmar is ____.', ['Burma'], 'It shares a border with four Indian states.'],
    ['The Pashupatinath temple is in the city of ____.', ['Kathmandu'], 'It is the capital of Nepal.'],
    ['The people of Bhutan call their country ____.', ['Drukyul', 'Druk yul'], 'It means Land of the Thunder Dragon.'],
    ['The Great Vehicle school of Buddhism is called ____.', ['Mahayana'], 'Maha = great.'],
    ['The giant Buddhas at ____ in Afghanistan were destroyed in 2001.', ['Bamiyan'], 'They were carved into a cliff.'],
  ]),
  // 2.4
  pairGen('ss2-isl', T(4), 1, 'Sri Lanka and the Maldives', (x) => `"${x}": is this about Sri Lanka or the Maldives?`, ISLANDS, 'Sri Lanka is one big island. The Maldives is many tiny ones.'),
  matchGen('ss2-years4', T(4), 2, 'the Maldives', 'Match each year with the event.', EXTRA4, 'Year', 'Event'),
  mcGen('ss2-mc4', T(4), 2, 'Sri Lanka and the Maldives', [
    ['Which narrow sea lies between India and Sri Lanka?', 'Palk Strait', ['Persian Gulf', 'Andaman Sea', 'Red Sea'], 'It is only about 32 km wide at the nearest point.'],
    ['Who took Buddhism to Sri Lanka?', 'Mahendra and Sanghamitra', ['Faxian and Xuanzang', 'Bodhidharma and Kumarajiva', 'Harsha and Bana'], 'They were the son and daughter of Emperor Ashoka.'],
    ['What is the official language of the Maldives?', 'Dhivehi', ['Sinhala', 'Tamil', 'Malay'], 'It has many words from Indian languages.'],
    ['Why did the Maldives government hold a meeting under the sea in 2009?', 'To warn about rising sea levels', ['To look for a sunken treasure ship', 'To open a new port', 'To study fish and coral reefs'], 'Global warming could put many islands under water.'],
    ['Which Indian island is nearest to the Maldives?', 'Minicoy', ['Havelock', 'Majuli', 'Diu'], 'Minicoy is in Lakshadweep, about 130 km away.'],
    ['What does the International Solar Alliance share?', 'Research on solar energy', ['Fishing boats and nets', 'Rice seeds', 'Weapons for the army'], 'It is an Indian initiative. The Maldives is a member.'],
    ['Who were the two sides in Sri Lanka\'s civil war?', 'Mainly the Sinhalese and the Tamils', ['The Cholas and the Pallavas', 'India and the Maldives', 'The British and the French'], 'The war lasted from the mid-1980s to around 2010.'],
    ['What is the capital of the Maldives?', 'Malé', ['Colombo', 'Muscat', 'Thimphu'], 'Colombo is in Sri Lanka, Muscat in Oman, Thimphu in Bhutan.'],
  ]),
  tfGen('ss2-tf4', T(4), 1, 'Sri Lanka and the Maldives', [
    ['Sri Lanka is India\'s nearest maritime neighbour.', true, 'It is about 32 km away at the nearest point.'],
    ['The Maldives is one large island.', false, 'It has over 1,100 small islands.'],
    ['Mahendra was the son of Emperor Ashoka.', true, 'He and his sister Sanghamitra went to Sri Lanka.'],
    ['The Maldives has no danger from climate change.', false, 'Rising seas could put many islands under water.'],
    ['India helped the Maldives after the 2004 tsunami.', true, 'India also helped in 2014 and during COVID-19.'],
    ['Buddhism came to Sri Lanka in the 3rd century BCE.', true, 'This was in the time of Ashoka.'],
    ['India was the last country to recognise the Maldives.', false, 'India was one of the first, in 1965.'],
    ['Dhivehi has words from Sanskrit and Tamil.', true, 'It also has words from Prakrit, Malayalam and Hindi.'],
  ]),
  fibGen('ss2-fib4', T(4), 2, 'Sri Lanka and the Maldives', [
    ['India and Sri Lanka are separated by the ____ Strait.', ['Palk'], 'It is about 32 km wide at its narrowest.'],
    ['The capital of the Maldives is ____.', ['Male', 'Malé'], 'India sent help there in the 2014 water crisis.'],
    ['Mahendra and Sanghamitra were the children of Emperor ____.', ['Ashoka', 'Asoka'], 'He spread Buddhism.'],
    ['The language of the Maldives is ____.', ['Dhivehi', 'Divehi', 'Maldivian'], 'It is also called Maldivian.'],
    ['The majority people of Sri Lanka are the ____.', ['Sinhalese', 'Sinhala'], 'Their language is Sinhala.'],
    ['The folk dance of the Maldives that is like Tamil dances is ____.', ['Boduberu'], 'It shows the cultural link with south India.'],
    ['The Maldives is about 130 km from the Indian island of ____.', ['Minicoy'], 'Minicoy is in Lakshadweep.'],
  ]),
  // 2.5
  matchGen('ss2-farm', T(5), 1, 'our wider sea neighbours', 'Match each one with its country.', FAR, 'What?', 'Country'),
  pairGen('ss2-farq', T(5), 2, 'our wider sea neighbours', (x) => `${x}: which country is this about?`, FAR),
  pairGen('ss2-names5', T(5), 2, 'names and their meanings', (x) => `Which of these fits the word "${x}"?`, NAMES5),
  mcGen('ss2-mc5', T(5), 2, 'our wider sea neighbours', [
    ['Which is the largest Buddhist monument in the world?', 'Borobudur Stupa', ['Sanchi Stupa', 'Ananda temple', 'Shwedagon Pagoda'], 'It is in Indonesia, built in the 8th and 9th centuries.'],
    ['Why is Chabahar Port useful to India?', 'It gives a way to Afghanistan and Central Asia', ['It is the port nearest to Singapore and China', 'It is where India buys rubber and copper', 'It is India\'s largest port'], 'India is helping Iran to develop it.'],
    ['What did Harappan traders bring from Oman?', 'Copper', ['Rubber', 'Silk', 'Rice'], 'Oman is the Land of Copper.'],
    ['Why did many Indians move to Malaysia in the 19th and 20th centuries?', 'To work on rubber plantations', ['To build Borobudur', 'To work in copper mines', 'To escape from a big tsunami'], 'Most of them were from south India.'],
    ['Which Indian language is an official language of Singapore?', 'Tamil', ['Hindi', 'Bangla', 'Marathi'], 'The four are English, Mandarin, Tamil and Malay.'],
    ['Where is India\'s Tsunami Early Warning Centre?', 'Hyderabad', ['Chennai', 'Mumbai', 'Kolkata'], 'It also warns other Indian Ocean countries.'],
    ['The India–Myanmar–Thailand Trilateral Highway starts in which Indian state?', 'Manipur', ['Punjab', 'Gujarat', 'Kerala'], 'It goes through Myanmar into Thailand.'],
    ['Which sacred text of Iran has parallels with the Rigveda?', 'Avesta', ['Kadambari', 'Arthashastra', 'Chachnama'], 'It is the text of Zoroastrianism.'],
  ]),
  tfGen('ss2-tf5', T(5), 1, 'our wider sea neighbours', [
    ['Ayutthaya in Thailand was named after Ayodhya.', true, 'It was founded in 1351.'],
    ['Indonesia is one single large island.', false, 'It has over 17,000 islands: an archipelago.'],
    ['Singapore means "lion city".', true, 'From Singapuram.'],
    ['The Petronas Towers are in Indonesia.', false, 'They are in Kuala Lumpur, Malaysia.'],
    ['Persian was used as a court language in India.', true, 'The Mughals and other rulers used it.'],
    ['Garuda, shown on Indonesian money, is the vehicle of Vishnu.', true, 'It is the national symbol of Indonesia.'],
    ['Oman is called the Land of Gold.', false, 'It is the Land of Copper.'],
    ['The 2004 tsunami began with an undersea earthquake near Indonesia.', true, 'It happened on 26 December 2004.'],
  ]),
  fibGen('ss2-fib5', T(5), 2, 'our wider sea neighbours', [
    ['A large group of islands is called an ____.', ['archipelago'], 'Indonesia is an example.'],
    ['Suvarnabhumi means the ____ land.', ['golden', 'gold'], 'Suvarna = gold, bhumi = land.'],
    ['The largest Buddhist monument is the ____ Stupa.', ['Borobudur'], 'It is in Indonesia.'],
    ['Singapore became a separate nation in ____.', ['1965'], 'The Maldives also became independent in 1965.'],
    ['Oman is called the Land of ____.', ['Copper'], 'Harappans traded for it.'],
    ['India is helping Iran to develop ____ Port.', ['Chabahar'], 'It gives a way to Central Asia.'],
    ['The kings of Thailand today are named after ____.', ['Rama', 'Ram'], 'The present king is Rama X.'],
    ['The money of Indonesia is called the ____.', ['rupiah'], 'It has a picture of Garuda.'],
  ]),
  firstGen('ss2-first5', T(5), 3, 'India and her sea neighbours', [
    [-3000, 'over 5,000 years ago', 'Harappans trade with Oman for copper'], [-250, '3rd century BCE', 'Mahendra takes Buddhism to Sri Lanka'], [400, '4th century CE', 'The Malay region starts using a script based on Brahmi'], [850, '8th–9th centuries', 'Borobudur Stupa is built'], [1351, '1351', 'The Ayutthaya kingdom is founded'], [1965, '1965', 'Singapore becomes a separate nation'], [2004, '2004', 'A tsunami strikes the Indian Ocean coasts'],
  ]),
];

// ============================== QUESTION BANK ==============================

export const questions: Question[] = [
  ...bank(T(1), [
    mc(1, 'Which of these is a maritime neighbour of India?', 'The Maldives', ['Nepal', 'Bhutan', 'Afghanistan'], 'Which one is in the sea?', 'The Maldives is connected to India by the sea.'),
    mc(2, 'Why does India have a special place in the Indian Ocean?', 'Her peninsula reaches deep into it, near the main sea routes', ['She owns all the islands and ports of the whole ocean', 'No other country touches it', 'The ocean is small and only India has a coast on it'], 'Look at the shape of south India on a map.', 'India\'s shape gives it easy access to important sea routes.'),
    mc(3, 'Put these in order from WEST to EAST.', 'Pakistan, Nepal, Bhutan, Myanmar', ['Myanmar, Bhutan, Nepal, Pakistan', 'Nepal, Pakistan, Myanmar, Bhutan', 'Bhutan, Pakistan, Nepal, Myanmar'], 'West is on the left side of the map.', 'Pakistan is farthest west. Myanmar is farthest east.'),
    mt(1, 'Match the sea with its side of India.', [['Arabian Sea', 'west'], ['Bay of Bengal', 'east'], ['Indian Ocean', 'south']], 'Mumbai is on the west coast, Chennai on the east coast.', 'Sea', 'Side'),
    no(2, 'A neighbour is only a country that shares a land border with us.', 'Think of Sri Lanka.', 'Maritime neighbours share the sea with us.'),
    fib(2, 'India\'s land border is over 15,100 km and her coastline is about ____ km.', ['11100', '11,100'], 'It is a number between 11,000 and 11,200.', 'The coastline is about 11,100 km.'),
    wr(1, 2, 'Who is a maritime neighbour? Give two examples for India.', 'A maritime neighbour is a country connected to another by a shared sea or ocean, even if there is no land border.\n\nExamples: Sri Lanka and the Maldives (also Indonesia, Thailand, Oman).', 'Meaning + two countries you reach by sea.'),
    wr(2, 3, 'What is SAARC? Why was it formed?', 'SAARC is the South Asian Association for Regional Cooperation. It was formed in 1985 and has 8 members, including India, Nepal and Sri Lanka.\n\nIt was formed so that the countries of South Asia could help each other to progress in areas such as science, education and health.', 'Full form, year, members, aim.'),
    wr(3, 5, '"Being neighbours is not just about geography." Explain with examples.', 'Neighbours are connected by much more than a border:\n- **History:** India, Pakistan and Bangladesh were once one land.\n- **Religion:** Buddhism joins India with Sri Lanka, Bhutan, Myanmar and Thailand.\n- **Language:** Bangla is spoken in West Bengal and Bangladesh; Tamil in India, Sri Lanka and Singapore.\n- **Trade:** India is Nepal\'s largest trading partner.\n- **Help:** India helped the Maldives in the 2004 tsunami.\n\nSo even a country far across the sea, like Indonesia or Oman, can be a good neighbour.', 'History, religion, language, trade, help in bad times.'),
  ]),
  ...bank(T(2), [
    mt(1, 'Match the year with the event.', [['1947', 'Partition'], ['1971', 'Bangladesh is born'], ['1999', 'Kargil War'], ['2019', 'Kartarpur Corridor opens']], '1947 is also the year of India\'s independence.', 'Year', 'Event'),
    mc(1, 'Which religion is a strong link between India and China?', 'Buddhism', ['Sikhism', 'Jainism', 'Zoroastrianism'], 'Xuanzang came to India to study it.', 'Buddhism went from India to China about the 1st century CE.'),
    mc(2, 'China sells much more to India than India sells to China. What do we call this?', 'A balance of trade in China\'s favour', ['An open border between the two', 'Equal trade between neighbours', 'Regionalism'], 'Who gains more money?', 'China\'s sales to India are worth about 8 times India\'s sales to China.'),
    mc(2, 'Why is the Kartarpur gurdwara so important to Sikhs?', 'Guru Nanak spent the last 18 years of his life there', ['It is the tallest gurdwara in the whole world', 'Guru Nanak was born there 550 years ago', 'It is in India'], 'Think of the founder of Sikhism.', 'It is the final resting place of Guru Nanak.'),
    mc(3, 'What would most likely happen if the Sundarbans were cut down?', 'Cyclones would do more harm on the coast', ['The Ganga would stop flowing to the sea', 'There would be many more Bengal tigers', 'The sea would become smaller'], 'The mangroves are like a wall.', 'Mangroves slow the wind and waves of a cyclone.'),
    fib(2, 'Wars with Pakistan took place in 1948, 1965, 1971, and the ____ War in 1999.', ['Kargil'], 'It is a place in Ladakh.', 'The Kargil War was in 1999.'),
    wr(1, 2, 'What is the Kartarpur Corridor?', 'It is a visa-free border crossing between India and Pakistan. Indian pilgrims can visit the Gurdwara Darbar Sahib in Kartarpur with only a permit.\n\nIt opened in 2019 for the 550th birth anniversary of Guru Nanak.', 'What, where, for whom, when.'),
    wr(2, 3, 'What do India and Bangladesh share?', 'Any three:\n- **Language:** Bangla is spoken in Bangladesh and West Bengal.\n- **Rivers:** branches of the Ganga and Brahmaputra.\n- **Forest:** the Sundarbans mangrove forest.\n- **History:** Bangladesh was born in 1971 after a war between India and Pakistan.\n- **A long land border** and a coast on the Bay of Bengal.', 'Language, rivers, forest, history.'),
    wr(3, 5, 'Describe India\'s relations with China under these points: border, Buddhism, trade, problems.', '- **Border:** the Himalayas separate the two. The border touches Arunachal Pradesh, Sikkim, Uttarakhand, Himachal Pradesh and Ladakh.\n- **Buddhism:** it went from India to China about the 1st century CE. Faxian and Xuanzang came to India to learn. Bodhidharma and Kumarajiva went to China to teach.\n- **Trade:** India sells iron ore, chemicals and cotton yarn and buys electronics and machines. China sells about 8 times more.\n- **Problems:** there have been tensions and conflicts over the border.\n- **Efforts:** the two countries try to solve problems by talks and trade.', 'Write one or two points under each heading.'),
  ]),
  ...bank(T(3), [
    mt(2, 'Match the country with what India helped to build or repair.', [['Afghanistan', 'Parliament building'], ['Bhutan', 'Tala power project'], ['Myanmar', 'Ananda temple']], 'Bhutan has fast mountain rivers.', 'Country', 'India\'s help'),
    mc(1, 'What does an "open border" between two countries mean?', 'People can cross without a passport or visa', ['People can cross only with a visa', 'Only soldiers and traders may cross', 'There is no border at all'], 'Think of India and Nepal.', 'People cross freely for work, study, trade and family.'),
    mc(2, 'How do Bhutan\'s rivers help both countries?', 'They make electricity; Bhutan earns and India gets power', ['They carry large ships from India to the sea of Bhutan', 'They are used for the border only', 'They make salt, which both countries sell'], 'Tala is a hydroelectric project.', 'Hydropower helps Bhutan\'s economy and gives India renewable energy.'),
    mc(2, 'Why is it harder now for India to reach Afghanistan by land?', 'Pakistan lies between them since 1947', ['The Himalayas grew taller', 'Afghanistan closed all its roads', 'There is a sea between them'], 'What changed in 1947?', 'Before 1947 the two shared a direct border.'),
    mc(3, 'A monk wants to study the Diamond Vehicle school of Buddhism. Where should the monk go?', 'Bhutan', ['Sri Lanka', 'Japan', 'Thailand'], 'Vajra = diamond or thunderbolt.', 'Vajrayana is followed in Tibet and Bhutan.'),
    yes(2, 'Nepal\'s Dashain and Tihar are like our Dussehra and Diwali.', 'Say the names aloud.', 'Dashain = Dussehra, Tihar = Diwali.'),
    fib(1, 'Myanmar is India\'s gateway to ____ Asia.', ['Southeast', 'south east', 'southeastern', 'Southeast Asia'], 'Thailand and Malaysia are there too.', 'Myanmar connects India\'s northeast to Southeast Asia.'),
    wr(1, 2, 'Why is Bhutan\'s way of measuring progress special?', 'Bhutan uses Gross National Happiness. It does not look only at money (GDP). It also looks at good governance, culture and care for nature.', 'It is not about money only.'),
    wr(2, 3, 'What does "open border" mean? How does it help people on the India–Nepal border?', 'An open border means people can cross without a passport or visa.\n\n- Families living on both sides can stay in touch.\n- People can go across for jobs, schools and hospitals.\n- Border markets and trade grow.', 'Meaning first, then families, work, trade.'),
    wr(3, 5, 'How has Buddhism created links between India and her neighbours? Give examples.', 'Buddhism was born in India and spread to many neighbours:\n- **Sri Lanka:** Ashoka\'s children Mahendra and Sanghamitra took it there in the 3rd century BCE.\n- **China:** it arrived about the 1st century CE. Faxian and Xuanzang came to study in India.\n- **Bhutan:** Guru Padmasambhava took Vajrayana Buddhism there in the 8th century.\n- **Myanmar and Thailand:** people follow Theravada Buddhism. India helped to repair the Ananda temple.\n- **Indonesia:** the Borobudur Stupa is the largest Buddhist monument.\n- **Today:** pilgrims come to Bodh Gaya, Nalanda and Sarnath, so friendship continues.', 'One country + one fact in each point.'),
  ]),
  ...bank(T(4), [
    mt(1, 'Match the country with its language.', [['Maldives', 'Dhivehi'], ['Bangladesh', 'Bangla'], ['Sri Lanka', 'Sinhala and Tamil']], 'Two of them sound a little like their country.', 'Country', 'Language'),
    mc(1, 'About how far is Sri Lanka from India at the nearest point?', '32 km', ['130 km', '1,100 km', '5 km'], 'It is a shorter distance than a one-hour car ride.', 'The Palk Strait is about 32 km wide at its narrowest.'),
    mc(2, 'India is called the "trusted first responder" of the region. What does this mean?', 'India sends help quickly when neighbours are in trouble', ['India was the first country in the region', 'India always buys goods from neighbours first', 'India was the first country'], 'Think of 2004 and 2014 in the Maldives.', 'India helped in the tsunami, the water crisis and COVID-19.'),
    mc(3, 'Why is a 1-metre rise of the sea a bigger danger for the Maldives than for Nepal?', 'The Maldives is made of small, low islands', ['Nepal is much nearer to the Indian Ocean', 'The Maldives is much bigger than Nepal', 'Nepal has no people'], 'Which country has a coast?', 'Low islands can go under water. Nepal is far from the sea, in the mountains.'),
    fib(2, 'Minicoy is a part of the union territory of ____.', ['Lakshadweep', 'Lakshadvipa'], 'It is a group of islands in the Arabian Sea.', 'Minicoy is in Lakshadweep, about 130 km from the Maldives.'),
    wr(1, 2, 'How did Buddhism reach Sri Lanka?', 'Emperor Ashoka\'s son Mahendra and daughter Sanghamitra took Buddhism to Sri Lanka in the 3rd century BCE.', 'Who, from where, when.'),
    wr(2, 3, 'How has India helped the Maldives?', '- India was one of the first countries to recognise it after independence in 1965.\n- India sent help after the 2004 tsunami.\n- India helped in the 2014 water crisis in Malé.\n- India helped during COVID-19.\n- They work together on solar energy in the International Solar Alliance.', 'Think of 1965, 2004, 2014 and COVID-19.'),
    wr(3, 4, 'Why is the Maldives worried about climate change? What has it done?', '- The Maldives has over 1,100 small, low islands.\n- Global warming makes the sea level rise. It could rise by about 1 metre by 2100.\n- Many islands could go partly under water and people could lose their homes.\n- In 2009 the president and ministers met under the sea to warn the world.\n- It joined the International Solar Alliance to share clean solar energy research.', 'The danger first, then two things it has done.'),
  ]),
  ...bank(T(5), [
    mt(2, 'Match the Indian name with the name in Southeast Asia.', [['Ayodhya', 'Ayutthaya'], ['Dvaraka', 'Dvaravati'], ['Simha (lion)', 'Singapore'], ['Suvarnabhumi', 'Bangkok airport']], 'Say the names aloud.', 'Indian name or word', 'Used for'),
    mt(1, 'Match the country with its special name or sight.', [['Oman', 'Land of Copper'], ['Singapore', 'Lion city'], ['Malaysia', 'Petronas Towers'], ['Indonesia', 'Borobudur Stupa']], 'Singh = lion.', 'Country', 'Special name or sight'),
    mc(2, 'Which facts show that Indian culture reached Thailand?', 'The names Ayutthaya and Rama', ['Its copper mines', 'Its rubber plantations', 'Its four official languages'], 'Think of the Ramayana.', 'Ayutthaya comes from Ayodhya, and the kings are named Rama.'),
    mc(2, 'What good thing came out of the sad tsunami of 2004?', 'Countries joined to build early warning systems', ['Countries stopped all fishing in the ocean', 'Borobudur was built', 'SAARC was formed by eight countries'], 'What would help people to run in time?', 'Sensors, satellites and a centre in Hyderabad now give early warnings.'),
    mc(3, 'How did Indian culture mostly spread to Southeast Asia?', 'Peacefully, through trade, monks and stories', ['By war, after conquering every country', 'By television', 'By closing the ports'], 'Who travelled there? Traders, monks, scholars.', 'It went with traders, monks and scholars over many centuries.'),
    fib(2, 'The airport of Bangkok is called ____ Airport.', ['Suvarnabhumi'], 'It means golden land.', 'Suvarnabhumi = golden land.'),
    wr(1, 2, 'What is Borobudur?', 'Borobudur is a huge Buddhist stupa in Indonesia, built in the 8th and 9th centuries. It is the largest Buddhist monument in the world. It has the shape of a mandala and over 500 statues of the Buddha.', 'Where, when, why famous.'),
    wr(2, 3, 'How do shared problems become a chance to work together? Use one example.', 'When two countries have the same problem, both gain by solving it together.\n\n**Example:** the 2004 tsunami hit India, Indonesia, Sri Lanka, Thailand and others. After it they set up sensors, satellites and warning systems together. The centre in Hyderabad now warns neighbouring countries too.\n\n(Other examples: piracy at sea, climate change, saving the Sundarbans.)', 'Think of the tsunami.'),
    wr(3, 5, 'How has India helped smaller countries in her neighbourhood? Explain with examples.', '- **Maldives:** help after the 2004 tsunami, in the 2014 water crisis and during COVID-19.\n- **Bhutan:** support for hydropower projects such as Tala.\n- **Nepal:** supplies petroleum, medicines and food; the open border gives people jobs and services.\n- **Myanmar:** repaired the Ananda temple after earthquakes.\n- **Afghanistan:** built the Parliament building and the Zaranj–Delaram highway.\n- **All coasts:** tsunami warnings from the centre in Hyderabad.', 'One country + one kind of help in each point.'),
  ]),
];

export const cards: Card[] = [
  { front: 'Land neighbour and maritime neighbour', back: 'Land: shares a **land border**\nMaritime: shares a **sea**, e.g. Sri Lanka, Maldives' },
  { front: 'India\'s 7 land neighbours', back: '**P**akistan, **A**fghanistan, **C**hina, **N**epal, **B**hutan, **B**angladesh, **M**yanmar' },
  { front: 'SAARC: year and members', back: '**1985**, 8 members: MBBS PAIN\nMaldives, Bangladesh, Bhutan, Sri Lanka, Pakistan, Afghanistan, India, Nepal' },
  { front: 'Land border and coastline of India', back: 'Land border: over **15,100 km**\nCoastline: about **11,100 km**' },
  { front: 'Monks between India and China', back: 'Came to India: **Faxian, Xuanzang**\nWent to China: **Bodhidharma, Dharmakshema, Kumarajiva**' },
  { front: 'Kartarpur Corridor', back: 'Opened **2019**. No visa, only a permit. **Guru Nanak\'s** last 18 years were here' },
  { front: '1947 and 1971', back: '1947: **Partition**\n1971: **Bangladesh** is born (earlier East Pakistan)' },
  { front: 'Sundarbans', back: 'Largest **mangrove** forest. 2/3 in Bangladesh. Bengal tiger. Protects from cyclones' },
  { front: 'India–Nepal open border', back: 'No passport or visa. From the **1950** Treaty of Peace and Friendship' },
  { front: 'Bhutan', back: 'Drukyul, **Land of the Thunder Dragon**. Hydropower (Tala), Tiger\'s Nest, Gross National **Happiness**' },
  { front: 'Myanmar', back: 'Earlier **Burma**. Gateway to **Southeast Asia**. Ananda temple in Bagan' },
  { front: 'Afghanistan', back: 'Landlocked. **Uttarapatha** road. India built the **Parliament** and the Zaranj–Delaram highway' },
  { front: 'Three schools of Buddhism', back: '**Theravada**: Sri Lanka, Thailand, Myanmar\n**Mahayana**: China, Japan, Korea\n**Vajrayana**: Tibet, Bhutan' },
  { front: 'Sri Lanka', back: '**Palk Strait**, 32 km. Buddhism by **Mahendra and Sanghamitra**, 3rd century BCE' },
  { front: 'The Maldives', back: 'Over 1,100 islets. Capital **Malé**. Language **Dhivehi**. Danger: **rising sea**' },
  { front: 'Thailand', back: '**Ayutthaya** (Ayodhya), **Dvaravati** (Dvaraka), kings named **Rama**' },
  { front: 'Malaysia and Singapore', back: 'Malaysia: rubber plantations, **Petronas Towers**\nSingapore: **lion city**, 1965, Tamil is official' },
  { front: 'Indonesia', back: '**Archipelago**, 17,000+ islands. **Borobudur**. **Garuda**. Tsunami 2004' },
  { front: 'Iran and Oman', back: 'Iran: Avesta, Parsis, **Chabahar Port**\nOman: **Land of Copper**, joint exercises with all 3 forces' },
];
