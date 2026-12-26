import type { Unit } from '../../types';

// मराठी सुलभभारती, इयत्ता सातवी (द्वितीय/तृतीय भाषा) — 2017 edition, from the contents page (अनुक्रमणिका).
export const MR_BOOK_TITLE = 'मराठी सुलभभारती — इयत्ता सातवी';

const L = (n: number, title: string, pages: string, author: string, extra: { code: string; title: string; idSuffix: string }[] = []): Unit => ({
  id: `mr7-l${n}`,
  subject: 'marathi',
  kind: 'unit',
  number: n,
  title,
  strand: author,
  pages,
  topics: [{ id: `mr7-l${n}`, code: `पाठ ${n}`, title }, ...extra.map((e) => ({ id: `mr7-l${n}${e.idSuffix}`, code: e.code, title: e.title }))],
});

export const MR_UNITS: Unit[] = [
  // भाग १
  L(1, 'प्रार्थना', '1', 'जगदीश खेबूडकर'),
  L(2, 'श्यामचे बंधुप्रेम', '2–6', 'साने गुरुजी'),
  L(3, 'माझ्या अंगणात (कविता)', '7–9', 'ज्ञानेश्वर कोळी'),
  L(4, 'गोपाळचे शौर्य', '10–14', 'लक्ष्मीकमल गेडाम'),
  L(5, 'दादास पत्र', '15–17', ''),
  L(6, 'टप् टप् पडती (कविता)', '18–20', 'मंगेश पाडगांवकर'),
  L(7, 'आजारी पडण्याचा प्रयोग', '21–27', 'द. मा. मिरासदार'),
  // भाग २
  L(8, 'शब्दांचे घर (कविता)', '28–30', 'कल्याण इनामदार'),
  L(9, 'वाचनाचे वेड', '31–35', 'आशा पाटील', [{ code: 'बातमी', title: 'आम्ही बातमी वाचतो', idSuffix: 'n' }]),
  L(10, 'पंडिता रमाबाई', '36–39', 'डॉ. अनुपमा उजगरे'),
  L(11, 'लेक (कविता)', '40–43', 'अस्मिता जोगदंड-चांदणे'),
  L(12, 'रोजनिशी', '44–46', ''),
  L(13, 'अदलाबदल', '47–51', 'पन्नालाल पटेल'),
  L(14, 'संतवाणी', '52', 'संत जनाबाई, संत तुकाराम'),
  {
    id: 'mr7-gr',
    subject: 'marathi',
    kind: 'grammar',
    number: 0,
    title: 'व्याकरण (Grammar)',
    strand: 'Grammar',
    pages: '',
    topics: [
      { id: 'mr7-gr-ling', code: 'लिंग', title: 'लिंग — Gender' },
      { id: 'mr7-gr-vachan', code: 'वचन', title: 'वचन — Singular & plural' },
      { id: 'mr7-gr-viru', code: 'विरुद्धार्थी', title: 'विरुद्धार्थी शब्द — Opposites' },
      { id: 'mr7-gr-sama', code: 'समानार्थी', title: 'समानार्थी शब्द — Same meaning' },
      { id: 'mr7-gr-viram', code: 'विरामचिन्हे', title: 'विरामचिन्हे — Punctuation' },
      { id: 'mr7-gr-jati', code: 'शब्दांच्या जाती', title: 'नाम, सर्वनाम, विशेषण, क्रियापद — Parts of speech' },
      { id: 'mr7-gr-avyay', code: 'अव्यये', title: 'अव्यये — Words that don’t change' },
      { id: 'mr7-gr-vak', code: 'वाक्प्रचार', title: 'वाक्प्रचार — Phrases & their meanings' },
      { id: 'mr7-gr-vakuse', code: 'वाक्यात उपयोग', title: 'वाक्प्रचार — वाक्यात उपयोग' },
      { id: 'mr7-gr-shuddh', code: 'शुद्धलेखन', title: 'शुद्धलेखन — Spelling hard words' },
    ],
  },
];
