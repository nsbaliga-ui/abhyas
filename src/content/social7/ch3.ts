import type { Card, Generator, LessonBlock, Question } from '../../types';
import { stack, table, timeline } from './figs';
import { bank, fib, fibGen, firstGen, matchGen, mc, mcGen, mt, no, oddGen, pairGen, tfGen, wr, yes, type Pair } from './kit';

// Chapter 3 — Empires and Kingdoms: 6th to 10th Centuries. Written in our own words; the book is used only for facts and scope.

export const lessons: Record<string, LessonBlock[]> = {
  // ---------------------------------------------------------------- 3.1
  'ss7-c3-1': [
    { type: 'text', text: '**The big picture**\n- The **Gupta Empire** became weak in the 6th century.\n- India then had **many strong kingdoms** instead of one large empire.\n- They fought each other, but it was also a time of great **temples, books, science and trade**.' },
    { type: 'figure', svg: timeline([['6th century', 'The Chalukyas rise in the Deccan'], ['606', '**Harsha** becomes king, rules from Kannauj'], ['630–644', '**Xuanzang** travels in India'], ['637', 'First Arab sea attack is pushed back at Thana'], ['647', 'Harsha dies'], ['712', 'Arabs take **Sindh**'], ['750', 'The **Pala** dynasty begins'], ['8th–9th centuries', '**Tripartite Struggle** for Kannauj'], ['9th century', 'The **Cholas** become powerful']]), caption: 'Timeline of the chapter' },
    { type: 'text', text: '**HARSHA: who was he?**\n- Full name: **Harshavardhana**. King from **606 to 647**.\n- Dynasty: **Pushyabhuti** (also called Vardhana).\n- First capital of the family: **Sthaneshvara** (Thanesar, Haryana).\n- His capital: **Kannauj**, old name **Kanyakubja** (in Uttar Pradesh).\n- His title: **maharajadhiraja** = great king of kings.\n- He ruled large parts of **north and east India**.' },
    { type: 'text', text: '**What was he like?**\n- **A writer:** he is thought to have written **3 Sanskrit plays**.\n- **A friend of scholars:** **Banabhatta** (Bana) lived at his court.\n- **Open to all faiths:** he was a devotee of **Shiva**, was close to **Buddhism** and respected others.\n- **Generous:** every **5 years** he held an assembly at **Prayaga** (Prayagraj) and gave away much wealth to Buddhists, Brahmins and the poor.' },
    { type: 'figure', svg: table(['Book by Banabhatta', 'What it is'], [['Harshacharita', 'The **life story of Harsha**'], ['Kadambari', 'A love story, one of the **world\'s first novels**. Bana died before the end, so his **son** finished it']]), caption: 'Two books by Bana' },
    { type: 'text', text: '**Friend and rival**\n- **Friend:** king **Bhaskaravarman** of Kamarupa (Assam), of the Varman dynasty.\n- **Rival:** **Pulakeshin II**, the Chalukya king. He stopped Harsha at the river **Narmada**. So Harsha could not go south.\n- After Harsha died in **647**, the north had a lot of disorder.' },
    { type: 'text', text: '**XUANZANG: the traveller**\n- A **Chinese Buddhist monk** who travelled in India from **630 to 644**. (Old spelling: Hiuen Tsang.)\n- **Why he came:** to see holy Buddhist places and to learn from Indian teachers.\n- He took home more than **600 manuscripts** on **20 horses** and translated them into Chinese.\n- **Why he matters:** he wrote about the kings, cities, people and religions he saw. His book is a key **source of history**.\n- He called Kannauj **beautiful and rich**, and Harsha **just and full of energy**.' },
    { type: 'tip', text: '**Harsha = 606 to 647.** Think: "six-oh-six, he sat; six-four-seven, he left."\n\nTwo Chinese travellers: **F**axian came **F**irst (Gupta time, 5th century). **X**uanzang came later (Harsha\'s time, 7th century).' },
    { type: 'mistake', text: 'Harsha did not write the Harshacharita. **Bana** wrote it, about Harsha.' },
    { type: 'mistake', text: 'Harsha did **not** rule all of India. The Narmada was the limit in the south.' },
    { type: 'example', title: 'Exam practice: sources of history', problem: 'How do we know about Harsha? Name the sources.', steps: ['**Books:** the Harshacharita by Banabhatta.', '**A traveller\'s account:** Xuanzang wrote about Harsha\'s court and the city of Kannauj.', '**Inscriptions:** a copper plate from Banskhera has Harsha\'s own signature.', '**Coins:** some show the king, with a peacock on the other side.'] },
  ],
  // ---------------------------------------------------------------- 3.2
  'ss7-c3-2': [
    { type: 'text', text: '**What was the Tripartite Struggle?**\n- **Tri = 3.** Three powers fought for **Kannauj** in the **8th and 9th centuries**.\n- It went on for a long time, and **nobody won for good**.\n- **Why Kannauj?** It had been Harsha\'s capital. It stood on the **Ganga**, in rich farm land, on trade roads. Holding it showed great power.' },
    { type: 'figure', svg: table(['Power', 'From', 'Founder and capital'], [['Palas', '**East**: Bengal, Bihar', 'Gopala'], ['Gurjara-Pratiharas', '**West**: Rajasthan, Gujarat', 'Nagabhata I. Bhillamala, then **Ujjayini**'], ['Rashtra­kutas', '**Deccan**', 'Dantidurga. **Manyakheta**']]), caption: 'The three powers' },
    { type: 'text', text: '**1. THE PALAS (east)**\n- Bengal was in disorder, so the **people chose Gopala** as king in **750**.\n- **Dharmapala** made the kingdom large. He supported **Mahayana Buddhism**.\n- He started two great centres of learning: **Vikramashila** (Bihar) and **Somapura** (now in Bangladesh). The Palas also supported **Nalanda**.\n- They grew rich from trade by sea with **Southeast Asia**.\n\n**Vikramashila university**\n- **6 colleges**, nearly **3,000 scholars**, a huge library\n- A **dvarapandita** (scholar gatekeeper) tested students before they could enter\n- Close ties with **Tibet**\n- Destroyed by **Bakhtiyar Khilji** in the 12th century' },
    { type: 'text', text: '**2. THE GURJARA-PRATIHARAS (west)**\n- **Nagabhata I** started the dynasty and **stopped the Arabs**.\n- **King Bhoja** (9th century) was the greatest. He was a devotee of Vishnu.\n- Bhoja\'s other names: **Mihira** (the Sun) and **Adi Varaha** (the boar form of Vishnu).\n- His empire went from Punjab and Kathiawar to Kannauj.\n- The **Ghaznavids** ended the dynasty in the early 11th century.' },
    { type: 'text', text: '**3. THE RASHTRAKUTAS (Deccan)**\n- They were once **samantas** (vassals) of the Chalukyas. **Dantidurga** defeated the Chalukyas in the mid-8th century.\n- **Krishna I** had the **Kailashanatha temple** made at **Ellora** (Maharashtra). It is the **largest rock-cut temple in India**, carved from **one hill, like a giant sculpture**.\n- **Amoghavarsha I**, called **Nripatunga** (peak of kings), ruled for **64 years**. He was close to **Jainism** and wrote poems in Sanskrit and Kannada.\n- They respected all faiths. The Arab traveller **Al-Masudi** praised a Rashtrakuta king for protecting Muslims.' },
    { type: 'text', text: '**Meanwhile, in KASHMIR**\n- **Lalitaditya Muktapida** (Karkota dynasty, 8th century): a strong king.\n- **Queen Didda** (late 10th century): a strong but harsh ruler. She built towns and temples.\n- **Kalhana** wrote the **Rajatarangini** ("River of Kings") in the 12th century. It tells the history of Kashmir\'s kings. He compared older books and inscriptions and tried to be **fair**.\n- **Abhinavagupta**: a great thinker of **Kashmir Shaivism**.\n- **Adi Shankaracharya** (8th century) taught **advaita** and set up **4 mathas**: Badrinath (north), Puri (east), Dwarka (west), Sringeri (south).' },
    { type: 'tip', text: 'Three powers: **P-G-R** = "**P**lease **G**ive **R**ice" → **P**alas, **G**urjara-Pratiharas, **R**ashtrakutas.\n\nRashtrakuta kings: **D-K-A** → **D**antidurga (started), **K**rishna I (**K**ailash temple), **A**moghavarsha (64 years).' },
    { type: 'mistake', text: 'The Kailashanatha temple was not built by putting stones together. It was **cut out of one hill, from the rock**.' },
    { type: 'mistake', text: 'Two kings named **Bhoja** are famous in Indian history. The one in this chapter is the **Pratihara** king Bhoja (Mihira) of the 9th century.' },
  ],
  // ---------------------------------------------------------------- 3.3
  'ss7-c3-3': [
    { type: 'figure', svg: table(['Dynasty', 'Capital', 'Famous king'], [['Chalukyas', '**Vatapi** (Badami, Karnataka)', 'Pulakeshin II'], ['Pallavas', '**Kanchi** (Kanchipuram)', 'Narasimha­varman I'], ['Pandyas', '**Madurai**', '—'], ['Cheras', 'Kerala coast', '—'], ['Cholas', '**Tanjavur** (Thanjavur)', 'Vijayalaya, Aditya I']]), caption: 'Kingdoms of the Deccan and the south' },
    { type: 'text', text: '**THE CHALUKYAS**\n- Founder: **Pulakeshin I** (mid-6th century).\n- Greatest king: his grandson **Pulakeshin II**. He stopped **Harsha** at the Narmada.\n- Capital: **Vatapi (Badami)**, famous for Hindu and Jain **cave temples**. The older capital was **Aihole**, with over 100 temples.\n- The poet **Ravikirti** praised Pulakeshin II in a long inscription at **Aihole** (Meguti temple). It has some **exaggeration**.\n- The Pallavas defeated him. The **Rashtrakutas** later took over.\n- **Two branches:** **Eastern** Chalukyas at **Vengi** (Andhra Pradesh) and, later, **Western** Chalukyas at **Kalyani** (Karnataka).' },
    { type: 'text', text: '**THE PALLAVAS**\n- Capital: **Kanchi**. At their best in the **7th century**.\n- **Mahendravarman I**: king, poet and writer of a funny play.\n- His son **Narasimhavarman I** = **Mamalla** (wrestler or warrior). He **defeated Pulakeshin II** and captured **Badami**.\n- **Mamallapuram** (Mahabalipuram): rock-cut caves, **monolithic** temples and the **Shore Temple**. It was also a busy port.\n- The poet **Dandin** lived at their court.\n- Ended in the late 9th century by the Chola king **Aditya I**.\n\n**Monolithic** = made from one single stone (mono = one, lithic = stone).' },
    { type: 'text', text: '**THE FAR SOUTH**\n- **Pandyas:** capital **Madurai**, port **Korkai**. Trade with Southeast Asia. They had the Mahabharata translated into Tamil.\n- **Cheras:** on the **Kerala** coast. They stayed independent.\n- **Cholas:** started again in the 9th century by **Vijayalaya** at **Tanjavur**. His son **Aditya I** defeated the Pallavas.\n- **Why the Cholas became great:** good administration, a strong **navy**, rich farms in the **Kaveri delta**, good irrigation.\n- **Chola art:** grand temples and **bronze statues of Nataraja** (Shiva as Lord of Dance).' },
    { type: 'figure', svg: stack([['Pulakeshin II stops Harsha', 'at the Narmada', '#b45309'], ['Narasimhavarman I defeats Pulakeshin II', 'Pallavas beat Chalukyas, capture Badami', '#0f766e'], ['Dantidurga defeats the Chalukyas', 'Rashtrakutas take the Deccan', '#4f46e5'], ['Aditya I defeats the Pallavas', 'Cholas rise in the south', '#be123c']]), caption: 'Who defeated whom? Read from top to bottom' },
    { type: 'tip', text: '**M**amalla → **M**amallapuram. **B**adami = **B**efore the Rashtrakutas. **T**anjavur = **T**op Chola city.\n\nThree old Tamil kingdoms: **C-C-P** → **C**holas, **C**heras, **P**andyas.' },
    { type: 'mistake', text: 'Two kings of two dynasties: **Mahendravarman** and **Narasimhavarman** are **Pallavas**. **Pulakeshin** is a **Chalukya**.' },
    { type: 'mistake', text: '**Kailashanatha** at Ellora = Rashtrakutas. **Shore Temple** at Mamallapuram = Pallavas. **Cave temples** at Badami = Chalukyas.' },
  ],
  // ---------------------------------------------------------------- 3.4
  'ss7-c3-4': [
    { type: 'text', text: '**How kings ruled**\n- The king ruled the **middle part** of his kingdom himself.\n- Other parts were ruled by **samantas** (vassals): smaller rulers under him.\n- Samantas **led armies** and **managed the area**.\n- **Danger:** a strong samanta could turn against the king. The Rashtrakutas did this to the Chalukyas.' },
    { type: 'figure', svg: stack([['Kingdom', 'the king', '#be123c'], ['Province', 'bhukti or rashtra', '#b45309'], ['District', 'mandala', '#0f766e'], ['Village', 'headman, accountant and committees; mostly ran itself', '#4f46e5']]), caption: 'Levels of rule, from the largest to the smallest' },
    { type: 'text', text: '**Village assemblies**\n- In south India, villages had a **sabha** (assembly).\n- Chola inscriptions at **Uttaramerur** (10th century) explain how members were chosen.\n- This shows that India has a **long tradition of democracy**.' },
    { type: 'text', text: '**Land, farming and trade**\n- Kings gave **land grants** to people, temples and officials. Many new landholders did not farm themselves, so some **farm workers were treated unfairly**.\n- New land was farmed. Tanks and wells were built. Many **Pallava tanks** still work today.\n- **Trade by sea:** west coast → Iran, Iraq, Africa. East coast → Sri Lanka, Southeast Asia, China.\n- **Guilds** = groups of traders and craftsmen. They helped trade and gave to temples and charity.\n- Some old cities became small, but others grew: **Sthaneshvara, Kanyakubja, Kashi**.' },
    { type: 'text', text: '**Society**\n- **Jatis** became many more, often based on work or region. People usually married inside their group.\n- The system could **change**: some ruling families had once been Shudras. The **Kayasthas** (writers and clerks) began as a job group and became a jati.\n- There was also **discrimination**: some communities were treated as "impure" and had to live outside the city. This was unjust.\n- **Women** worked in farms and crafts, gave to temples and built wells. Some were rulers: **Tribhuvana Mahadevi I** (Odisha, 9th century).' },
    { type: 'figure', svg: table(['Bhakti poets', 'Devoted to', 'How many'], [['Alvars', '**Vishnu**', '**12** (one woman: Andal)'], ['Nayanars', '**Shiva**', '**63** (three women, e.g. Karaikal Ammaiyar)']]), caption: 'The Bhakti poets of the Tamil land' },
    { type: 'text', text: '**Religion and Bhakti**\n- **Bhakti** = personal love and devotion to God. It spread from the **south** from the **6th century** onward.\n- Poets used the **language of the people**. It was open to **everyone**: men, women, rich, poor, any jati.\n- **Buddhism** stayed strong in the **east** under the Palas but became weaker elsewhere.\n- **Jainism** was popular in **western India and Karnataka**. The **Bahubali** statue at **Shravanabelagola** is cut from one stone (10th century).\n- Kings usually supported **more than one** faith.' },
    { type: 'figure', svg: table(['Scholar', 'Famous for'], [['Brahmagupta', 'Born 598, Bhillamala. Rules for **zero and negative numbers**. Book: Brahmasphutasiddhanta'], ['Bhaskara I', 'Early work in **trigonometry**. Explained Aryabhata\'s book'], ['Virahanka', 'The number pattern 1, 2, 3, 5, 8… (**Virahanka–Fibonacci**)'], ['Mahavira', 'Jain scholar at Amoghavarsha\'s court. First book **only about maths**']]), caption: 'Four great mathematicians' },
    { type: 'tip', text: '**A**lvars → Vishnu; **N**ayanars → Shiva. Think "**N**ayanar and **N**andi" (Nandi is Shiva\'s bull).\n\n**12 + 63 = 75** poet-saints.' },
    { type: 'mistake', text: '**Mahavira the mathematician** (9th century) is not the same person as **Mahavira the great Jain teacher**, who lived over 1,000 years earlier.' },
    { type: 'example', title: 'Exam practice: ruling through samantas', problem: 'Kings ruled faraway areas through vassals (samantas). What were the good points and the problems?', steps: ['**Good:** the king could rule a large area without being everywhere.', '**Good:** samantas knew the local people and gave soldiers in war.', '**Problem:** they were not always loyal, above all when the king was weak.', '**Problem:** a strong samanta could take the throne, as the Rashtrakutas did with the Chalukyas.'] },
  ],
  // ---------------------------------------------------------------- 3.5
  'ss7-c3-5': [
    { type: 'text', text: '**Who came before?** You have read about the **Greeks, Shakas and Kushanas**. Now come the **Hunas** and the **Arabs**.' },
    { type: 'text', text: '**THE HUNAS**\n- **Who:** thought to be a branch of the **Huns**, a people of **Central Asia** who moved from place to place.\n- **Strength:** fast horses, archery, lightning attacks.\n- **What they did:** weakened the **Guptas**. In the early **6th century** two leaders pushed deep into the **Ganga plains**.\n- **Who stopped them:** the **Aulikara** kings. King **Yashodharma** put up two **victory pillars** at **Mandsaur** (old name Dashapura, Madhya Pradesh).\n- **Afterwards:** they **assimilated** = became part of Indian society. They worked as soldiers and officials, used Sanskrit and Prakrit, and put Lakshmi on some coins. The coins of **Toramana** look like Gupta coins.' },
    { type: 'text', text: '**THE ARABS**\n- **637:** raids by sea on **Thana, Bharuch and Debal**. They could not stay.\n- **712:** **Muhammad bin Qasim** led an army into **Sindh**. King **Dahar** was killed in battle. His queens showed great courage.\n- **Soon after:** within two years of Qasim\'s death, Indian chiefs won back most of the land.\n- **Who stopped the Arabs from going further:** **Nagabhata I** (Gurjara-Pratihara) and **Lalitaditya** (Kashmir).\n- **After 300 years** the Arabs held only **two small states**, in Sindh and Punjab.' },
    { type: 'figure', svg: timeline([['Early 6th century', 'Hunas attack; Yashodharma defeats them'], ['637', 'Arab sea raids on the west coast fail'], ['712', 'Muhammad bin Qasim takes Sindh'], ['Mid-8th century', 'Nagabhata I and Lalitaditya stop the Arabs'], ['9th century', 'Sanskrit science books are translated in Baghdad']]), caption: 'Invasions in order' },
    { type: 'figure', svg: table(['', 'Hunas', 'Arabs'], [['From', 'Central Asia, by land', 'Arabia, by sea and by land'], ['Aim', 'Conquest and wealth', 'Conquest, and spreading their faith'], ['How they fought', 'Fast horses and archers', 'Sea raids, then a large army'], ['Result', 'Became part of Indian society', 'Held only small states; trade and ideas were exchanged']]), caption: 'Compare the two (an exam favourite)' },
    { type: 'text', text: '**India and the Arabs: sharing ideas**\n- They traded long before, with ships using the **monsoon** winds. The word comes from the Arabic **mawsim** = season.\n- In the **9th century**, Indian books on **maths, astronomy and medicine** were translated into Arabic in **Baghdad**.\n- The Arabs learned India\'s **decimal numbers and zero** and took them to Europe. People there called them "Arabic numerals". Today we say **Hindu-Arabic numerals**.' },
    { type: 'tip', text: '**7-1-2 = Sindh.** Say "seven-twelve, Sindh fell".\n\n**H**unas came on **H**orses and stayed as part of us. **A**rabs came across the **A**rabian Sea.' },
    { type: 'mistake', text: '"Arabic numerals" were **invented in India**. The Arabs only carried them to Europe.' },
  ],
};

// ============================== DATA USED BY THE RECIPES ==============================

const HARSHA: Pair[] = [
  ['Harsha', 'king who ruled from Kannauj'], ['Banabhatta', 'wrote the Harshacharita'], ['Xuanzang', 'Chinese monk who travelled in India'], ['Pulakeshin II', 'stopped Harsha at the Narmada'], ['Bhaskaravarman', 'king of Kamarupa, friend of Harsha'],
];
const PLACES1: Pair[] = [
  ['Kanyakubja', 'the old name of Kannauj'], ['Prayaga', 'the assembly every five years'], ['Sthaneshvara', 'the first capital of Harsha\'s family'], ['Narmada', 'the southern limit of Harsha\'s power'], ['Kamarupa', 'the kingdom of Harsha\'s friend, in Assam'],
];
const FOUNDERS: Pair[] = [['Palas', 'Gopala'], ['Gurjara-Pratiharas', 'Nagabhata I'], ['Rashtrakutas', 'Dantidurga'], ['Chalukyas', 'Pulakeshin I']];
const CAPITALS: Pair[] = [['Rashtrakutas', 'Manyakheta'], ['Gurjara-Pratiharas', 'Ujjayini'], ['Cholas', 'Tanjavur'], ['Harsha', 'Kanyakubja'], ['Pallavas', 'Kanchi'], ['Chalukyas', 'Vatapi'], ['Pandyas', 'Madurai']];
const DEEDS: Pair[] = [
  ['Gopala', 'chosen by the people to be king'], ['Dharmapala', 'founded Vikramashila university'], ['Bhoja', 'also called Mihira and Adi Varaha'], ['Krishna I', 'had the Kailashanatha temple carved'], ['Amoghavarsha I', 'ruled for 64 years'], ['Dantidurga', 'overthrew the Chalukyas'], ['Nagabhata I', 'founded the Gurjara-Pratihara dynasty'], ['Kalhana', 'wrote the Rajatarangini'], ['Shankaracharya', 'set up four mathas'],
];
const WHICH2: Pair[] = [
  ...['Gopala', 'Dharmapala'].map((x): Pair => [x, 'Palas']), ...['Nagabhata I', 'Bhoja'].map((x): Pair => [x, 'Gurjara-Pratiharas']), ...['Dantidurga', 'Krishna I', 'Amoghavarsha I'].map((x): Pair => [x, 'Rashtrakutas']), ...['Pulakeshin I', 'Pulakeshin II'].map((x): Pair => [x, 'Chalukyas']), ...['Mahendravarman I', 'Narasimhavarman I'].map((x): Pair => [x, 'Pallavas']), ...['Vijayalaya', 'Aditya I'].map((x): Pair => [x, 'Cholas']),
];
const SOUTH: Pair[] = [
  ['Pulakeshin II', 'greatest Chalukya king'], ['Ravikirti', 'poet of the Aihole inscription'], ['Narasimhavarman I', 'called Mamalla, captured Badami'], ['Mahendravarman I', 'Pallava king who wrote a funny play'], ['Vijayalaya', 'made Tanjavur the Chola capital'], ['Aditya I', 'defeated the Pallavas'], ['Dandin', 'poet at the Pallava court'],
];
const MONUMENTS: Pair[] = [['Shore Temple, Mamallapuram', 'Pallavas'], ['Cave temples, Badami', 'Chalukyas'], ['Kailashanatha temple, Ellora', 'Rashtrakutas'], ['Early bronze Natarajas', 'Cholas'], ['Vikramashila university', 'Palas']];
const WORDS4: Pair[] = [
  ['Samanta', 'a ruler under a bigger king'], ['Mandala', 'a district'], ['Bhukti', 'a province'], ['Sabha', 'a village assembly'], ['Guild', 'a group of traders or craftsmen'], ['Bhakti', 'personal devotion to God'], ['Kayasthas', 'writers and clerks'],
];
const SCHOLARS: Pair[] = [['Brahmagupta', 'rules for zero and negative numbers'], ['Bhaskara I', 'early work in trigonometry'], ['Virahanka', 'the number pattern 1, 2, 3, 5, 8…'], ['Mahavira', 'first book only about mathematics']];
const FOLK4: Pair[] = [['Alvars', 'poet-saints devoted to Vishnu'], ['Nayanars', 'poet-saints devoted to Shiva'], ['Andal', 'a woman among the Alvars'], ['Karaikal Ammaiyar', 'a woman among the Nayanars'], ['Tribhuvana Mahadevi I', 'a ruling queen of Odisha'], ['Bahubali', 'the giant Jain statue at Shravanabelagola']];
const INV: Pair[] = [
  ['Yashodharma', 'defeated the Hunas'], ['Toramana', 'a Huna leader whose name is on coins'], ['Muhammad bin Qasim', 'led the Arab army into Sindh'], ['Dahar', 'king of Sindh, killed in battle'], ['Nagabhata I', 'Pratihara king who stopped the Arabs'], ['Lalitaditya', 'king of Kashmir who defeated an Arab chief'],
];
const HA: Pair[] = [
  ['They came from Central Asia', 'Hunas'], ['They fought with fast horses and arrows', 'Hunas'], ['They were defeated by Yashodharma', 'Hunas'], ['They became part of Indian society', 'Hunas'], ['They weakened the Gupta Empire', 'Hunas'],
  ['They raided Thana by sea', 'Arabs'], ['They took Sindh in 712', 'Arabs'], ['They were stopped by Nagabhata I', 'Arabs'], ['They carried Indian numerals to Europe', 'Arabs'],
];
const TIME: [number, string, string][] = [
  [510, 'early 6th century', 'The Hunas push into the Ganga plains'], [606, '606', 'Harsha becomes king'], [637, '637', 'First Arab sea raid on Thana'], [647, '647', 'Harsha dies'], [712, '712', 'The Arabs take Sindh'], [750, '750', 'Gopala becomes the first Pala king'], [870, '9th century', 'Vijayalaya makes Tanjavur his capital'], [1150, '12th century', 'Kalhana writes the Rajatarangini'],
];

const T = (n: number) => `ss7-c3-${n}`;

export const generators: Generator[] = [
  // 3.1
  matchGen('ss3-harsha', T(1), 1, 'the time of Harsha', 'Match each person with the description.', HARSHA, 'Person', 'Description'),
  matchGen('ss3-places1', T(1), 2, 'places in Harsha\'s story', 'Match each place with its description.', PLACES1, 'Place', 'Description'),
  mcGen('ss3-mc1', T(1), 2, 'Harsha and Xuanzang', [
    ['Why did Xuanzang come to India?', 'To visit Buddhist places and learn', ['To buy horses', 'To make a treaty against Harsha', 'To sell silk'], 'He was a Buddhist monk.'],
    ['What did Harsha do at Prayaga every five years?', 'He gave away much of his wealth', ['He chose new ministers', 'He started a new war there', 'He raised taxes'], 'He gave gifts to Buddhists, Brahmins and the poor.'],
    ['Who stopped Harsha from going south of the Narmada?', 'Pulakeshin II', ['Gopala', 'Dantidurga', 'Yashodharma'], 'He was the Chalukya king.'],
    ['What is the Harshacharita?', 'The life story of Harsha', ['A play by Harsha', 'A travel book by Xuanzang', 'A law book'], 'Banabhatta wrote it.'],
    ['Who completed the Kadambari?', 'Bana\'s son', ['Harsha', 'Xuanzang', 'Kalhana'], 'Bana died before he finished it.'],
    ['How many manuscripts did Xuanzang take back to China?', 'More than 600', ['About 20', 'Exactly 100', 'More than 10,000'], 'Twenty horses carried them.'],
    ['Where was Harsha\'s capital?', 'Kannauj', ['Vatapi', 'Madurai', 'Manyakheta'], 'Its old name is Kanyakubja.'],
    ['What does "maharajadhiraja" mean?', 'Great king of kings', ['Friend of poets', 'Lord of the sea', 'Village head'], 'It was Harsha\'s title.'],
  ]),
  tfGen('ss3-tf1', T(1), 1, 'Harsha and Xuanzang', [
    ['Harsha became king in 606.', true, 'He ruled until 647.'],
    ['Harsha wrote the Harshacharita.', false, 'Banabhatta wrote it about Harsha.'],
    ['Xuanzang came to India before Faxian.', false, 'Faxian came in the 5th century, Xuanzang in the 7th.'],
    ['Harsha ruled the whole of India.', false, 'He could not go south of the Narmada.'],
    ['Harsha respected different faiths.', true, 'He worshipped Shiva and was also close to Buddhism.'],
    ['The king of Kamarupa was Harsha\'s enemy.', false, 'Bhaskaravarman was his ally.'],
    ['Kannauj is in present-day Uttar Pradesh.', true, 'It stands by the Ganga.'],
    ['Xuanzang described Kannauj as a poor and empty city.', false, 'He called it beautiful and prosperous.'],
  ]),
  fibGen('ss3-fib1', T(1), 2, 'Harsha and Xuanzang', [
    ['Harsha became king in the year ____.', ['606'], '606 to 647.'],
    ['The old name of Kannauj is ____.', ['Kanyakubja', 'Kanyakubj'], 'It was Harsha\'s capital.'],
    ['The Harshacharita was written by ____.', ['Banabhatta', 'Bana', 'Bana Bhatta', 'Banabhatt'], 'He also wrote the Kadambari.'],
    ['Harsha was stopped at the river ____.', ['Narmada'], 'Pulakeshin II stopped him.'],
    ['The Chinese monk who came in Harsha\'s time was ____.', ['Xuanzang', 'Hiuen Tsang', 'Hsuan Tsang', 'Huen Tsang', 'Hieun Tsang'], 'He travelled in India from 630 to 644.'],
    ['Harsha held a great assembly every five years at ____.', ['Prayaga', 'Prayag', 'Prayagraj', 'Allahabad'], 'The Ganga and Yamuna meet there.'],
    ['Harsha belonged to the ____ dynasty.', ['Pushyabhuti', 'Vardhana', 'Pushyabhutis', 'Vardhan'], 'It is also called the Vardhana dynasty.'],
  ]),
  firstGen('ss3-first', T(1), 3, 'the 6th to 12th centuries', TIME),
  // 3.2
  matchGen('ss3-deeds', T(2), 1, 'rulers and thinkers', 'Match each person with the description.', DEEDS, 'Person', 'Description'),
  matchGen('ss3-found', T(2), 1, 'the founders of dynasties', 'Match each dynasty with its first ruler.', FOUNDERS, 'Dynasty', 'First ruler'),
  mcGen('ss3-mc2', T(2), 2, 'the struggle for Kannauj', [
    ['Which three powers fought for Kannauj?', 'Palas, Gurjara-Pratiharas, Rashtrakutas', ['Pallavas, Pandyas, Pushyabhutis', 'Guptas, Mauryas, Kushanas', 'Pallavas, Chalukyas, Hunas'], 'P-G-R: Please Give Rice.'],
    ['Who won the Tripartite Struggle?', 'Nobody won for good', ['The Palas, after 750', 'The Cholas', 'Harsha'], 'The three fought again and again with no lasting winner.'],
    ['What is special about the Kailashanatha temple?', 'It was carved out of one hill', ['It is built of small bricks', 'It floats on water', 'It stands on a high pillar'], 'It is the largest rock-cut temple in India, at Ellora.'],
    ['What did a dvarapandita do?', 'Tested students before they could enter the university', ['Guarded the palace gate of the king at night', 'Wrote coins', 'Collected taxes from traders at the city gate'], 'Dvara = gate, pandita = scholar.'],
    ['What does Rajatarangini mean?', 'River of Kings', ['Lord of Dance', 'Peak of Kings', 'Great King of Kings'], 'Kalhana wrote it about the kings of Kashmir.'],
    ['Which title did Amoghavarsha I take?', 'Nripatunga', ['Mamalla', 'Mihira', 'Adi Varaha'], 'It means peak of kings.'],
    ['Which powerful dynasty came from the Deccan?', 'Rashtrakutas', ['Palas', 'Gurjara-Pratiharas', 'Pushyabhutis'], 'Palas from the east, Pratiharas from the west.'],
    ['With which land did Vikramashila have close ties?', 'Tibet', ['Rome', 'Arabia', 'Sri Lanka'], 'One of its teachers went there and translated Sanskrit works.'],
  ]),
  tfGen('ss3-tf2', T(2), 1, 'the struggle for Kannauj', [
    ['Tripartite means "with three sides".', true, 'Three powers fought for Kannauj.'],
    ['Gopala was chosen by the people.', true, 'This was in 750, to end the disorder in Bengal.'],
    ['The Palas came from the west.', false, 'They came from the east: Bengal and Bihar.'],
    ['The Rashtrakutas were once vassals of the Chalukyas.', true, 'Dantidurga then overthrew the Chalukyas.'],
    ['Krishna I had the Kailashanatha temple made.', true, 'It is at Ellora, in Maharashtra.'],
    ['Anyone could enter Vikramashila without a test.', false, 'Scholar gatekeepers tested the students.'],
    ['Kalhana wrote the history of Kashmir.', true, 'His book is the Rajatarangini.'],
    ['Shankaracharya set up five mathas in Kashmir.', false, 'He set up four: Badrinath, Puri, Dwarka and Sringeri.'],
  ]),
  fibGen('ss3-fib2', T(2), 2, 'the struggle for Kannauj', [
    ['The fight of three powers for Kannauj is called the ____ Struggle.', ['Tripartite', 'Tri-partite'], 'Tri = three.'],
    ['Vikramashila was founded by the Pala king ____.', ['Dharmapala', 'Dharmpal'], 'He also founded Somapura.'],
    ['The capital of the Rashtrakutas was ____.', ['Manyakheta', 'Malkhed', 'Malkheda'], 'Now Malkheda in Karnataka.'],
    ['The Kailashanatha temple is at ____.', ['Ellora', 'Verul'], 'In Maharashtra.'],
    ['The Rajatarangini was written by ____.', ['Kalhana', 'Kalhan'], 'He was a Kashmiri scholar of the 12th century.'],
    ['Amoghavarsha I ruled for ____ years.', ['64', 'sixty four'], 'That is a very long time!'],
    ['Adi Varaha and Mihira were names of King ____.', ['Bhoja', 'Bhoj'], 'He was a Gurjara-Pratihara king.'],
    ['The first Pala king was ____.', ['Gopala', 'Gopal'], 'The people chose him in 750.'],
  ]),
  pairGen('ss3-which', T(2), 2, 'kings and their dynasties', (x) => `Which dynasty did ${x} belong to?`, WHICH2),
  // 3.3
  matchGen('ss3-cap', T(3), 1, 'capitals', 'Match each ruler or dynasty with the capital.', CAPITALS, 'Ruler or dynasty', 'Capital'),
  pairGen('ss3-capq', T(3), 1, 'capitals', (x) => `What was the capital of ${x === 'Harsha' ? 'Harsha' : 'the ' + x}?`, CAPITALS),
  matchGen('ss3-south', T(3), 2, 'the Deccan and the south', 'Match each person with the description.', SOUTH, 'Person', 'Description'),
  pairGen('ss3-monu', T(3), 2, 'monuments and their builders', (x) => `${x}: which dynasty is linked with ${/bronze/.test(x) ? 'them' : 'it'}?`, MONUMENTS),
  tfGen('ss3-tf3', T(3), 1, 'the Deccan and the south', [
    ['Narasimhavarman I was called Mamalla.', true, 'It means wrestler or warrior.'],
    ['Pulakeshin II was a Pallava king.', false, 'He was a Chalukya. The Pallavas defeated him.'],
    ['Monolithic means made from a single stone.', true, 'Mono = one, lithic = stone.'],
    ['The Cholas had a powerful navy.', true, 'They also had a good administration and rich farm land.'],
    ['The Shore Temple is at Ellora.', false, 'It is at Mamallapuram. Ellora has the Kailashanatha temple.'],
    ['Aditya I defeated the Pallavas.', true, 'He was the son of Vijayalaya.'],
    ['The capital of the Pandyas was Madurai.', true, 'Their port was Korkai.'],
    ['Everything in the Aihole inscription is exactly true.', false, 'It praises the king and has some exaggeration.'],
  ]),
  fibGen('ss3-fib3', T(3), 2, 'the Deccan and the south', [
    ['The capital of the Pallavas was ____.', ['Kanchi', 'Kanchipuram', 'Kanchipura'], 'Now Kanchipuram in Tamil Nadu.'],
    ['The capital of the Chalukyas was ____.', ['Vatapi', 'Badami'], 'Now Badami in Karnataka.'],
    ['The capital of the Cholas under Vijayalaya was ____.', ['Tanjavur', 'Thanjavur', 'Tanjore'], 'It is in the Kaveri delta.'],
    ['Shiva as the Lord of Dance is called ____.', ['Nataraja', 'Natraj', 'Nataraj'], 'The Cholas made bronze statues of him.'],
    ['A temple made from one single stone is called ____.', ['monolithic', 'a monolith', 'monolith'], 'E.g. at Mamallapuram.'],
    ['The Aihole inscription was written by the poet ____.', ['Ravikirti'], 'It praises Pulakeshin II.'],
    ['The port of the Pandyas was ____.', ['Korkai'], 'Their capital was Madurai.'],
    ['The Cheras ruled the coast of ____.', ['Kerala'], 'They stayed independent.'],
  ]),
  // 3.4
  matchGen('ss3-words', T(4), 1, 'words about rule and society', 'Match each word with its meaning.', WORDS4, 'Word', 'Meaning'),
  matchGen('ss3-schol', T(4), 2, 'mathematicians', 'Match each scholar with the work.', SCHOLARS, 'Scholar', 'Famous for'),
  pairGen('ss3-folk', T(4), 2, 'Bhakti and other famous names', (x) => `Who or what ${/(Alvars|Nayanars)/.test(x) ? 'were the' : 'was'} ${x}?`, FOLK4),
  oddGen('ss3-odd4', T(4), 2, 'life in those times', [
    ['a person who worked on mathematics', ['Brahmagupta', 'Bhaskara I', 'Virahanka'], ['Dandin', 'Andal', 'Banabhatta']],
    ['a level of government in those days', ['Province (bhukti)', 'District (mandala)', 'Village'], ['Guild', 'Matha', 'Port']],
    ['a place reached by ships from India\'s east coast', ['Sri Lanka', 'Southeast Asia', 'China'], ['Kashmir', 'Tibet']],
    ['true about Bhakti', ['It means personal devotion', 'It used the people\'s languages', 'It was open to everyone', 'It spread from the south'], ['It was only for kings', 'It was allowed only in Sanskrit']],
  ]),
  tfGen('ss3-tf4', T(4), 1, 'life in those times', [
    ['Samantas were rulers under a bigger king.', true, 'They led armies and managed local areas.'],
    ['The Alvars were devoted to Shiva.', false, 'Alvars: Vishnu. Nayanars: Shiva.'],
    ['Brahmagupta gave rules for zero and negative numbers.', true, 'His book is the Brahmasphutasiddhanta.'],
    ['There were no women rulers in this period.', false, 'Tribhuvana Mahadevi I ruled in Odisha, for example.'],
    ['The Uttaramerur inscriptions describe how village members were chosen.', true, 'They are from the 10th century.'],
    ['Bhakti poets wrote mostly in regional languages.', true, 'So ordinary people could understand them.'],
    ['Buddhism was strong under the Palas.', true, 'They supported large Buddhist universities.'],
    ['Villages had no say in running their own affairs.', false, 'They were largely self-governed, with headmen and committees.'],
  ]),
  fibGen('ss3-fib4', T(4), 2, 'life in those times', [
    ['A smaller ruler under a king was called a ____.', ['samanta', 'samantha', 'vassal', 'samant'], 'Samantas gave soldiers and ran their area.'],
    ['There were 12 ____, devotees of Vishnu.', ['Alvars', 'Alvar', 'Alwars', 'Azhwars'], 'Andal was one of them.'],
    ['There were 63 ____, devotees of Shiva.', ['Nayanars', 'Nayanmars', 'Nayanar'], 'Karaikal Ammaiyar was one of them.'],
    ['Personal devotion to God is called ____.', ['bhakti'], 'It spread from the south of India.'],
    ['The statue of Bahubali is at ____.', ['Shravanabelagola', 'Shravanbelagola', 'Sravanabelagola', 'Shravanabelgola'], 'It is in Karnataka.'],
    ['The village assembly was called the ____.', ['sabha'], 'Uttaramerur is a famous example.'],
    ['Rules for zero were given by ____.', ['Brahmagupta'], 'He was born in 598 at Bhillamala.'],
    ['A group of traders or craftsmen who work together is a ____.', ['guild', 'merchant guild', 'trade guild'], 'Guilds also gave money to temples and charity.'],
  ]),
  // 3.5
  matchGen('ss3-inv', T(5), 1, 'the invasions', 'Match each person with the description.', INV, 'Person', 'Description'),
  pairGen('ss3-ha', T(5), 1, 'the Hunas and the Arabs', (x) => `"${x}." Who are "they"?`, HA, 'Hunas came by land from Central Asia. Arabs came by sea and later took Sindh.'),
  mcGen('ss3-mc5', T(5), 2, 'the invasions', [
    ['In which year did the Arabs take Sindh?', '712', ['606', '637', '750'], 'Seven-twelve, Sindh fell.'],
    ['Which king put up victory pillars at Mandsaur?', 'Yashodharma', ['Harsha', 'Dahar', 'Bhoja'], 'He had defeated the Hunas.'],
    ['What does "assimilated" mean?', 'Became part of the society', ['Were sent home', 'Stayed apart from others', 'Won the war'], 'The Hunas became soldiers and officials in India.'],
    ['The word "monsoon" comes from which language?', 'Arabic', ['Latin', 'Chinese', 'Tamil'], 'From mawsim, which means season.'],
    ['In which city were Sanskrit science books translated into Arabic?', 'Baghdad', ['Kannauj', 'Debal', 'Kanchi'], 'This was in the 9th century.'],
    ['Why are our numbers called Hindu-Arabic numerals?', 'They were invented in India and carried to Europe by Arabs', ['They were invented in Arabia and carried to India', 'A king of Sindh gave them this name in 712', 'They were found in Sindh only'], 'The Arabs learned them from India.'],
    ['Whose coins look like the coins of the Guptas?', 'Toramana', ['Qasim', 'Dahar', 'Nagabhata I'], 'Toramana was a Huna leader.'],
    ['What was left of Arab rule in India after 300 years?', 'Two small states', ['All of India', 'The whole Deccan', 'Kashmir and Bengal'], 'They were in Sindh and Punjab.'],
  ]),
  tfGen('ss3-tf5', T(5), 1, 'the invasions', [
    ['The Hunas came from Central Asia.', true, 'They are thought to be a branch of the Huns.'],
    ['The first Arab sea raids in 637 conquered all of west India.', false, 'They did not win any lasting land.'],
    ['King Dahar ruled Sindh.', true, 'He was killed in the battle of 712.'],
    ['The Hunas stayed separate and never mixed with Indians.', false, 'They became part of Indian society.'],
    ['India and Arabia traded before the Arab invasion.', true, 'Ships used the monsoon winds.'],
    ['Zero and the decimal numbers were invented in Europe.', false, 'They came from India, through the Arabs, to Europe.'],
    ['Nagabhata I helped to stop the Arabs.', true, 'So did Lalitaditya of Kashmir.'],
    ['After Qasim\'s death, Indian chiefs won back most of the land.', true, 'This took only about two years.'],
  ]),
  fibGen('ss3-fib5', T(5), 2, 'the invasions', [
    ['The Hunas were defeated by King ____ of the Aulikaras.', ['Yashodharma', 'Yashodharman'], 'His pillars are at Mandsaur.'],
    ['The Arabs took Sindh in the year ____.', ['712'], 'Muhammad bin Qasim led them.'],
    ['The king of Sindh in 712 was ____.', ['Dahar', 'Dahir'], 'He was killed in battle.'],
    ['The Arabic word mawsim, which gave us "monsoon", means ____.', ['season'], 'The winds change with the season.'],
    ['The Hunas came from ____ Asia.', ['Central'], 'They were skilled horse riders.'],
    ['Indian numbers are now called Hindu-____ numerals.', ['Arabic'], 'The Arabs took them to Europe.'],
    ['Indian science books were translated into Arabic in the city of ____.', ['Baghdad'], 'In the 9th century.'],
  ]),
];

// ============================== QUESTION BANK ==============================

export const questions: Question[] = [
  ...bank(T(1), [
    mt(1, 'Match the year with the event.', [['606', 'Harsha becomes king'], ['630', 'Xuanzang begins his travels in India'], ['647', 'Harsha dies'], ['712', 'Arabs take Sindh']], 'Harsha: six-oh-six to six-four-seven.', 'Year', 'Event'),
    mc(1, 'Which great empire became weak just before this period?', 'The Gupta Empire', ['The Chola Empire', 'The British Empire', 'The Mughal Empire'], 'Faxian visited India in its time.', 'The Guptas lost power in the 6th century.'),
    mc(2, 'Why is Xuanzang\'s book so useful to historians?', 'He wrote about what he saw in many kingdoms', ['It has many pictures of Harsha\'s palace', 'It is the only book from India', 'It was written by King Harsha himself'], 'He travelled for many years.', 'He recorded details of politics, cities, people and religion.'),
    mc(3, 'Harsha was devoted to Shiva, close to Buddhism, and gave gifts to many groups. What does this show?', 'He respected different beliefs', ['He did not follow any religion', 'He followed only Buddhism', 'He ruled only monks'], 'Look at all three facts together.', 'He supported more than one faith.'),
    fib(1, 'After Faxian, the next famous Chinese traveller was ____.', ['Xuanzang', 'Hiuen Tsang', 'Hsuan Tsang', 'Huen Tsang', 'Hieun Tsang'], 'His name starts with X.', 'Xuanzang came in the 7th century.'),
    fib(2, 'Bana\'s novel about a prince and a heavenly girl is called ____.', ['Kadambari'], 'It is named after the girl.', 'Kadambari is one of the world\'s first novels.'),
    wr(1, 2, 'Who was Xuanzang? Why did he come to India?', 'Xuanzang was a Chinese Buddhist monk who travelled in India from 630 to 644.\n\nHe came to visit holy Buddhist places and to learn from Indian teachers. He took back more than 600 manuscripts.', 'Who + why.'),
    wr(2, 3, 'What happened at the Prayaga assembly? What does it tell us about Harsha?', 'Every five years Harsha held an assembly at Prayaga, where the Ganga and Yamuna meet. After prayers he gave away much of his wealth to Buddhists, Brahmins and the poor.\n\nIt shows that he was generous and that he respected different groups.', 'What he did + what kind of king he was.'),
    wr(3, 5, 'Write a note on Harshavardhana.', '- **Rule:** became king in 606; ruled from Kannauj until 647; Pushyabhuti (Vardhana) dynasty.\n- **Empire:** large parts of north and east India. Pulakeshin II stopped him at the Narmada.\n- **Writer:** he is thought to have written three Sanskrit plays.\n- **Friend of scholars:** Banabhatta wrote the Harshacharita. Xuanzang was welcomed at his court.\n- **Faith:** devotee of Shiva, close to Buddhism, respected all.\n- **Generous:** gave away wealth at Prayaga every five years.', 'Rule, empire, writing, scholars, faith, gifts.'),
  ]),
  ...bank(T(2), [
    mt(1, 'Match the dynasty with the side it came from.', [['Palas', 'east'], ['Gurjara-Pratiharas', 'west'], ['Rashtrakutas', 'the Deccan']], 'Bengal is in the east.', 'Dynasty', 'Came from'),
    mt(2, 'Match the matha of Shankaracharya with its corner of India.', [['Badrinath', 'north'], ['Puri', 'east'], ['Dwarka', 'west'], ['Sringeri', 'south']], 'Dwarka is in Gujarat. Puri is in Odisha.', 'Matha', 'Corner'),
    mc(2, 'Why did all three powers want Kannauj?', 'It had been Harsha\'s capital and stood on rich land by the Ganga', ['It had gold mines and stood high up in the Himalayas', 'It was a sea port for trade with Southeast Asia', 'It was empty'], 'Think of the river, the land and its fame.', 'It had great fame, good farm land and trade roads.'),
    mc(2, 'The people of Bengal chose Gopala as king. Why?', 'To bring back order', ['He was the oldest', 'He was a Chinese monk', 'He won a play'], 'What was Bengal like after Harsha\'s death?', 'Bengal was in disorder, so people wanted a strong ruler.'),
    mc(3, 'Al-Masudi said that in the Rashtrakuta kingdom Islam was honoured and mosques were built. What does this tell us?', 'The Rashtrakutas respected other faiths', ['The Rashtrakutas were Arabs', 'There were no temples there', 'Al-Masudi was a Rashtrakuta king'], 'The kings supported Hindu, Buddhist and Jain schools too.', 'They let people of other faiths live and pray freely.'),
    no(1, 'The Tripartite Struggle was fought between two kingdoms.', 'Tri = ?', 'It was fought between three powers.'),
    fib(2, 'A scholar who tested students at the gate of Vikramashila was called a ____.', ['dvarapandita', 'dwarapandita', 'dvarapandit', 'dwarpandit', 'dwarapandit'], 'Dvara = gate.', 'dvara = gate, pandita = scholar.'),
    wr(1, 2, 'What was the Tripartite Struggle?', 'It was a long fight in the 8th and 9th centuries between three powers for the city of Kannauj: the Palas (east), the Gurjara-Pratiharas (west) and the Rashtrakutas (Deccan). No one won for good.', 'Who, when, for what, result.'),
    wr(2, 3, 'Why was Vikramashila a great centre of learning?', '- It had six colleges, a vast library and nearly 3,000 scholars.\n- Students were tested by scholar gatekeepers before they could enter.\n- Many subjects were taught: grammar, logic and philosophy.\n- It had close ties with Tibet.\n- It lasted for more than four centuries.', 'Size, entry test, subjects, links abroad.'),
    wr(3, 5, 'Compare the Palas, the Gurjara-Pratiharas and the Rashtrakutas.', '**Palas**\n- From the east; first king Gopala, chosen by the people in 750\n- Dharmapala founded Vikramashila; they supported Buddhism\n\n**Gurjara-Pratiharas**\n- From the west; founded by Nagabhata I, who stopped the Arabs\n- King Bhoja built a large empire; capital Ujjayini\n\n**Rashtrakutas**\n- From the Deccan; founded by Dantidurga; capital Manyakheta\n- Krishna I had the Kailashanatha temple carved; Amoghavarsha ruled for 64 years\n\n**Same:** all three fought for Kannauj and supported learning.', 'For each: place, founder, famous king, famous work.'),
    wr(3, 5, 'You live in Kannauj during the struggle of the three powers. Write a letter to your friend in Kanchipuram about your life.', 'Dear friend,\n\nI hope you are well. Life in Kannauj is not easy now.\n- The rulers keep changing: first the Palas, then the Pratiharas, then the Rashtrakutas.\n- When armies come, the markets close and food becomes costly. Farmers are afraid for their crops.\n- We have to pay taxes to each new ruler.\n- But there are good things too. Poets and scholars still come here, and the temples are beautiful.\n- I think a good king should bring peace and not only win wars.\n\nHow is Kanchi? I have heard about its schools and temples. Write soon.\n\nYour friend', 'Letter form: greeting, daily life, what you think of the rulers, ending.'),
  ]),
  ...bank(T(3), [
    mt(1, 'Match the dynasty with the capital.', [['Rashtrakutas', 'Manyakheta'], ['Gurjara-Pratiharas', 'Ujjayini'], ['Cholas', 'Tanjavur'], ['Harsha\'s dynasty', 'Kanyakubja'], ['Pallavas', 'Kanchi']], 'Start with the Cholas and the Pallavas.', 'Dynasty', 'Capital'),
    mt(2, 'Match the old name with the name today.', [['Vatapi', 'Badami'], ['Kanchi', 'Kanchipuram'], ['Mamallapuram', 'Mahabalipuram'], ['Kanyakubja', 'Kannauj']], 'Some names still sound alike.', 'Old name', 'Name today'),
    mc(2, 'In the early 7th century two great kings ruled most of India. Who ruled north and who ruled south?', 'Harsha north, Pulakeshin II south', ['Pulakeshin II north, Harsha south', 'Gopala north, Vijayalaya south', 'Bhoja north, Dahar south'], 'They met at the Narmada.', 'Harsha ruled north of the Vindhyas, Pulakeshin II south of them.'),
    mc(2, 'Coins from China, Persia and Rome were found at Mamallapuram. What does this show?', 'It was a port that traded with far lands', ['It was a bank', 'It was ruled by Rome', 'It made all the coins of the world'], 'How did the coins get there?', 'Traders from many lands brought them.'),
    mc(3, 'Why should a historian be careful with the Aihole inscription?', 'A court poet wrote it to praise his king', ['It was written by an enemy of the king', 'It was written last year', 'It speaks only about farming and rain'], 'Who wrote it, and for whom?', 'Other inscriptions do not agree with some of its "facts".'),
    fib(2, 'The Eastern Chalukyas ruled from ____.', ['Vengi'], 'It is in Andhra Pradesh.', 'Eastern: Vengi. Western: Kalyani.'),
    fib(1, 'The river that made the Chola lands fertile is the ____.', ['Kaveri', 'Cauvery', 'Kaveri delta'], 'The Kallanai was built across it.', 'The Kaveri delta gave good harvests.'),
    wr(1, 2, 'What does "monolithic" mean? Give one example.', 'Monolithic means made from one single stone (mono = one, lithic = stone).\n\nExample: the rock temples at Mamallapuram, or the Bahubali statue at Shravanabelagola.', 'Split the word in two parts.'),
    wr(2, 3, 'Why did the Cholas become so powerful?', '- They had a well-organised administration.\n- They had a strong navy.\n- The Kaveri delta and good irrigation gave plenty of food.\n- Strong kings such as Vijayalaya and Aditya I. Aditya I defeated the Pallavas.', 'Think of rule, navy, farms, kings.'),
    wr(3, 5, 'Write about the art and buildings of the Chalukyas, Pallavas, Rashtrakutas and Cholas.', '- **Chalukyas:** Hindu and Jain cave temples at Badami; over 100 temples at Aihole.\n- **Pallavas:** rock-cut caves, monolithic temples and the Shore Temple at Mamallapuram; the Durga panel.\n- **Rashtrakutas:** the Kailashanatha temple at Ellora, cut from one hill; the largest rock-cut temple in India.\n- **Cholas:** grand temples and bronze Nataraja statues.\n\nThis shows that kings did not only fight. They also supported art and different faiths.', 'One dynasty, one place, one special thing.'),
  ]),
  ...bank(T(4), [
    mt(1, 'Match the group with the god.', [['Alvars', 'Vishnu'], ['Nayanars', 'Shiva'], ['Tantric worshippers of the goddess', 'Shakti']], 'Nayanar and Nandi.', 'Group', 'Devoted to'),
    mc(1, 'In those days, which was the smallest unit of rule?', 'Village', ['District', 'Province', 'Kingdom'], 'Kingdom → province → district → ?', 'The village was the lowest unit and mostly ran itself.'),
    mc(2, 'Why did Bhakti spread so widely?', 'It was open to everyone and used the people\'s own languages', ['Kings made a law that everyone must follow it', 'It needed a lot of money', 'It was taught to priests, only in Sanskrit'], 'Who could join?', 'Men and women of all groups could sing and understand the poems.'),
    mc(2, 'Why were many inscriptions written in both Sanskrit and the local language?', 'Local people could read the important details of the grant', ['So that the stone would look full and grand', 'Because nobody knew Sanskrit', 'So that visitors from China could read them'], 'The king was praised in Sanskrit. What was in the local language?', 'The practical details were in the local language so that people there could follow them.'),
    mc(3, 'The Kayasthas began as a job group and later became a jati. What does this show about the jati system?', 'It could change with time', ['It was fixed for ever', 'It came from Europe', 'It had only four groups'], 'Did the group stay the same?', 'New jatis formed, so the system was not rigid.'),
    fib(2, 'Brahmagupta gave rules for negative numbers and ____.', ['zero', '0', 'shunya'], 'It is a number that means "nothing".', 'He gave rules for working with zero.'),
    wr(1, 2, 'Who were the Alvars and the Nayanars?', 'They were poet-saints of the Tamil land who spread Bhakti.\n\nThe 12 Alvars were devotees of Vishnu. The 63 Nayanars were devotees of Shiva. Andal was a woman Alvar.', 'Number + god for each.'),
    wr(2, 3, 'What was the Bhakti tradition? Why was it important?', 'Bhakti means personal devotion to God.\n\n- It spread from the south from the 6th century onward.\n- It was open to all: women, poor people and every jati.\n- Poems were in regional languages, so literature in these languages grew.\n- It changed society, because people felt equal before God.', 'Meaning, who could join, language, effect.'),
    wr(3, 5, 'Kings ruled only the core area themselves and the rest through vassals (samantas). What were the advantages and the challenges?', '**Advantages**\n- The king could control a very large area\n- Samantas knew the local people and language\n- They gave soldiers in war\n- They collected taxes and kept order\n\n**Challenges**\n- Their loyalty was not certain\n- When the king was weak, they stopped obeying\n- A strong samanta could take over the kingdom: the Rashtrakutas overthrew the Chalukyas\n- People could be treated differently in different areas', 'Two or three good points, two or three problems, one example.'),
    wr(3, 4, 'Name four mathematicians of this period and their work.', '- **Brahmagupta:** rules for zero, negative numbers and fractions\n- **Bhaskara I:** early work in trigonometry; explained Aryabhata\'s book\n- **Virahanka:** the number pattern now called Virahanka–Fibonacci\n- **Mahavira:** wrote the first book only about mathematics, at the court of Amoghavarsha', 'One of them gave rules for zero.'),
  ]),
  ...bank(T(5), [
    mt(2, 'Match the old name with the name today.', [['Dashapura', 'Mandsaur'], ['Bharukachchha', 'Bharuch'], ['Thana', 'Thane'], ['Sthaneshvara', 'Thanesar']], 'Three of them still sound alike.', 'Old name', 'Name today'),
    mc(1, 'Which people were famous for fast horses and archery?', 'The Hunas', ['The Cheras', 'The Alvars', 'The Pandyas'], 'They came from Central Asia.', 'The Hunas fought on horseback with lightning attacks.'),
    mc(2, 'The Huna king Toramana put Indian symbols on his coins. What does this show?', 'The Hunas were taking up Indian culture', ['He was a prince of the Gupta family', 'He could not count', 'The Hunas bought coins from Arabia'], 'They also used Sanskrit and Prakrit.', 'They became part of Indian society.'),
    mc(2, 'How did India and the Arab world help each other, apart from wars?', 'Through trade and sharing of science', ['By sharing one king and one army', 'By using one language everywhere', 'By moving the sea'], 'Think of spices, numbers and Baghdad.', 'Goods and ideas crossed the Arabian Sea.'),
    mc(3, 'Put these in the correct order.', 'Huna attacks, Harsha, Arabs take Sindh, Palas', ['Harsha, Huna attacks, Palas, Arabs take Sindh', 'Arabs take Sindh, Harsha, Palas, Huna attacks', 'Palas, Arabs take Sindh, Harsha, Huna attacks'], 'Early 6th century, 606, 712, 750.', 'Early 500s → 606 → 712 → 750.'),
    yes(1, 'The Indian number system with zero reached Europe through the Arabs.', 'Think of the name Hindu-Arabic numerals.', 'Arab scholars learned it from India and passed it on.'),
    wr(1, 2, 'What happened to the Hunas after their defeat?', 'They became part of Indian society. Many became soldiers or worked in local offices. They used Sanskrit and Prakrit and put Indian gods on their coins.', 'The key word is "assimilated".'),
    wr(2, 3, 'What did the Arabs learn from India?', '- The decimal number system with zero\n- Mathematics, astronomy and medicine from Sanskrit books, which were translated in Baghdad in the 9th century\n\nThey took the numbers to Europe. Today they are called Hindu-Arabic numerals.', 'Numbers, books, Baghdad.'),
    wr(3, 5, 'How were the invasions of the Hunas and the Arabs different in aims, methods and impact?', '**Aims**\n- Hunas: conquest and wealth\n- Arabs: conquest of land, and also to spread their faith\n\n**Methods**\n- Hunas: fast attacks on horses through the north-west\n- Arabs: raids by sea first (637), then a large army in Sindh (712)\n\n**Impact**\n- Hunas: weakened the Guptas, were defeated by Yashodharma, then became part of Indian society\n- Arabs: were stopped by Nagabhata I and others; held only two small states; trade and science were exchanged', 'Use three headings: aims, methods, impact.'),
  ]),
];

export const cards: Card[] = [
  { front: 'Harsha: years, capital, dynasty', back: '**606–647**, **Kannauj** (Kanyakubja), **Pushyabhuti** or Vardhana' },
  { front: 'Two books by Banabhatta', back: '**Harshacharita** (life of Harsha)\n**Kadambari** (novel, finished by his son)' },
  { front: 'Who stopped Harsha, and where?', back: '**Pulakeshin II** (Chalukya) at the **Narmada**' },
  { front: 'Xuanzang', back: 'Chinese Buddhist monk, in India **630–644**. Took home 600+ manuscripts on 20 horses' },
  { front: 'Tripartite Struggle', back: '**Palas** (east), **Gurjara-Pratiharas** (west), **Rashtrakutas** (Deccan) fought for **Kannauj**. No lasting winner' },
  { front: 'Palas', back: '**Gopala** (chosen by the people, 750), **Dharmapala** (Vikramashila, Somapura)' },
  { front: 'Gurjara-Pratiharas', back: '**Nagabhata I** (stopped the Arabs), **Bhoja** (Mihira, Adi Varaha). Capital Ujjayini' },
  { front: 'Rashtrakutas', back: '**Dantidurga** (founder), **Krishna I** (Kailashanatha temple), **Amoghavarsha** (64 years). Capital **Manyakheta**' },
  { front: 'Rajatarangini', back: '"River of Kings", by **Kalhana**: history of **Kashmir**\'s kings, 12th century' },
  { front: 'Shankaracharya\'s 4 mathas', back: '**Badrinath** (N), **Puri** (E), **Dwarka** (W), **Sringeri** (S)' },
  { front: 'Capitals: Chalukyas, Pallavas, Pandyas, Cholas', back: 'Chalukyas: **Vatapi** (Badami)\nPallavas: **Kanchi**\nPandyas: **Madurai**\nCholas: **Tanjavur**' },
  { front: 'Who was Mamalla?', back: '**Narasimhavarman I**, the Pallava king who defeated Pulakeshin II' },
  { front: 'Who defeated whom? (south)', back: 'Pallavas beat Pulakeshin II → Rashtrakutas beat Chalukyas → **Aditya I** (Chola) beat Pallavas' },
  { front: 'Samanta', back: 'A smaller ruler under a king (**vassal**). Helpful, but could rebel' },
  { front: 'Alvars and Nayanars', back: '**12 Alvars**: Vishnu (Andal)\n**63 Nayanars**: Shiva (Karaikal Ammaiyar)' },
  { front: 'Brahmagupta', back: 'Born 598. Rules for **zero and negative numbers**. Brahmasphutasiddhanta' },
  { front: 'Hunas', back: 'From **Central Asia**. Defeated by **Yashodharma** (Mandsaur pillars). Became part of society' },
  { front: '637 and 712', back: '637: Arab sea raids fail\n712: **Muhammad bin Qasim** takes **Sindh**; King **Dahar** killed' },
  { front: 'Who stopped the Arabs?', back: '**Nagabhata I** and **Lalitaditya** of Kashmir' },
  { front: 'Hindu-Arabic numerals', back: 'Invented in **India**, taken to Europe by the **Arabs**' },
];
