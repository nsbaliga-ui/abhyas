import type { Card, Generator, LessonBlock, Question } from '../../types';
import { inTopic, mcq, tf } from '../helpers';
import { match, matchDraft, mcq4, pickSome } from './kit';
import { cards2, generators2, lessons2 } from './grammar2';

// व्याकरण — grammar for the Class 7 3rd-language paper (भाग ब: 20 one-mark questions).
// Word banks below are hand-checked; question recipes pick from them.

// ---------- word banks ----------

/** [पुल्लिंग, स्त्रीलिंग, English] */
export const LING_PAIRS: [string, string, string][] = [
  ['मुलगा', 'मुलगी', 'boy / girl'], ['राजा', 'राणी', 'king / queen'], ['वाघ', 'वाघीण', 'tiger / tigress'],
  ['सिंह', 'सिंहीण', 'lion / lioness'], ['घोडा', 'घोडी', 'horse / mare'], ['बैल', 'गाय', 'ox / cow'],
  ['मोर', 'लांडोर', 'peacock / peahen'], ['कोंबडा', 'कोंबडी', 'rooster / hen'], ['आजोबा', 'आजी', 'grandfather / grandmother'],
  ['काका', 'काकू', 'uncle / aunt'], ['मामा', 'मामी', 'maternal uncle / aunt'], ['भाऊ', 'बहीण', 'brother / sister'],
  ['शिक्षक', 'शिक्षिका', 'teacher (m / f)'], ['लेखक', 'लेखिका', 'writer (m / f)'], ['हत्ती', 'हत्तीण', 'elephant (m / f)'],
  ['माळी', 'माळीण', 'gardener (m / f)'], ['धोबी', 'धोबीण', 'washerman / washerwoman'], ['नवरा', 'नवरी', 'groom / bride'],
  ['बाबा', 'आई', 'father / mother'], ['उंट', 'सांडणी', 'camel (m / f)'], ['नाग', 'नागीण', 'cobra (m / f)'],
];

type Gender = 'पु' | 'स्त्री' | 'नपुं';
/** [noun, gender, English] — gender shown by तो / ती / ते */
export const NOUN_GENDER: [string, Gender, string][] = [
  ['दिवस', 'पु', 'day'], ['डोंगर', 'पु', 'hill'], ['रस्ता', 'पु', 'road'], ['आंबा', 'पु', 'mango'], ['पंखा', 'पु', 'fan'],
  ['दिवा', 'पु', 'lamp'], ['पाऊस', 'पु', 'rain'], ['समुद्र', 'पु', 'sea'], ['वारा', 'पु', 'wind'], ['सूर्य', 'पु', 'sun'],
  ['नदी', 'स्त्री', 'river'], ['शाळा', 'स्त्री', 'school'], ['खुर्ची', 'स्त्री', 'chair'], ['वही', 'स्त्री', 'notebook'], ['भिंत', 'स्त्री', 'wall'],
  ['पेन्सिल', 'स्त्री', 'pencil'], ['गाडी', 'स्त्री', 'car / cart'], ['खिडकी', 'स्त्री', 'window'], ['चिमणी', 'स्त्री', 'sparrow'], ['भाकरी', 'स्त्री', 'bhakri (flatbread)'],
  ['घर', 'नपुं', 'house'], ['पुस्तक', 'नपुं', 'book'], ['झाड', 'नपुं', 'tree'], ['फूल', 'नपुं', 'flower'], ['पाणी', 'नपुं', 'water'],
  ['फळ', 'नपुं', 'fruit'], ['दार', 'नपुं', 'door'], ['शेत', 'नपुं', 'field'], ['पान', 'नपुं', 'leaf / page'], ['आकाश', 'नपुं', 'sky'],
];
const GENDER_NAME: Record<Gender, string> = { 'पु': 'पुल्लिंग', 'स्त्री': 'स्त्रीलिंग', 'नपुं': 'नपुंसकलिंग' };
const GENDER_WORD: Record<Gender, string> = { 'पु': 'तो', 'स्त्री': 'ती', 'नपुं': 'ते' };
const GENDER_EN: Record<Gender, string> = { 'पु': 'masculine', 'स्त्री': 'feminine', 'नपुं': 'neuter' };

/** [एकवचन, अनेकवचन, wrong forms, English] */
export const VACHAN: [string, string, string[], string][] = [
  ['घोडा', 'घोडे', ['घोडी', 'घोडां'], 'horse'], ['आंबा', 'आंबे', ['आंबी', 'आंब्या'], 'mango'], ['रस्ता', 'रस्ते', ['रस्त्या', 'रस्ती'], 'road'],
  ['पंखा', 'पंखे', ['पंखी', 'पंख्या'], 'fan'], ['मुलगा', 'मुलगे', ['मुलगी', 'मुलगां'], 'boy'], ['डोळा', 'डोळे', ['डोळी', 'डोळ्या'], 'eye'],
  ['वही', 'वह्या', ['वहीं', 'वहे'], 'notebook'], ['नदी', 'नद्या', ['नदीं', 'नदे'], 'river'], ['खुर्ची', 'खुर्च्या', ['खुर्चे', 'खुर्चीं'], 'chair'],
  ['चिमणी', 'चिमण्या', ['चिमणे', 'चिमणीं'], 'sparrow'], ['गोष्ट', 'गोष्टी', ['गोष्टे', 'गोष्टा'], 'story'], ['भिंत', 'भिंती', ['भिंते', 'भिंता'], 'wall'],
  ['बहीण', 'बहिणी', ['बहीणे', 'बहिणा'], 'sister'], ['पुस्तक', 'पुस्तके', ['पुस्तकी', 'पुस्तका'], 'book'], ['घर', 'घरे', ['घरा', 'घरां'], 'house'],
  ['फूल', 'फुले', ['फूली', 'फुला'], 'flower'], ['झाड', 'झाडे', ['झाडा', 'झाडां'], 'tree'], ['पान', 'पाने', ['पाना', 'पानां'], 'leaf'],
  ['केळे', 'केळी', ['केळा', 'केळ्या'], 'banana'], ['गाणे', 'गाणी', ['गाणा', 'गाण्या'], 'song'], ['तळे', 'तळी', ['तळा', 'तळ्या'], 'pond'],
  ['माणूस', 'माणसे', ['माणूसे', 'माणसा'], 'person'], ['मूल', 'मुले', ['मूली', 'मुला'], 'child'], ['पाखरू', 'पाखरे', ['पाखरी', 'पाखरा'], 'bird'],
  ['वासरू', 'वासरे', ['वासरी', 'वासरा'], 'calf'], ['लिंबू', 'लिंबे', ['लिंबी', 'लिंबा'], 'lemon'], ['दिवा', 'दिवे', ['दिवी', 'दिवां'], 'lamp'],
];

/** [word, opposite, English] */
export const VIRU: [string, string, string][] = [
  ['सुंदर', 'कुरूप', 'beautiful / ugly'], ['सुख', 'दुःख', 'happiness / sorrow'], ['यश', 'अपयश', 'success / failure'],
  ['जवळ', 'दूर', 'near / far'], ['आवड', 'नावड', 'liking / dislike'], ['लवकर', 'उशिरा', 'early / late'],
  ['उत्साह', 'निरुत्साह', 'enthusiasm / lack of it'], ['शिक्षित', 'अशिक्षित', 'educated / uneducated'], ['कठीण', 'सोपे', 'hard / easy'],
  ['मोठा', 'लहान', 'big / small'], ['उंच', 'बुटका', 'tall / short'], ['दिवस', 'रात्र', 'day / night'],
  ['आत', 'बाहेर', 'inside / outside'], ['खरे', 'खोटे', 'true / false'], ['गरीब', 'श्रीमंत', 'poor / rich'],
  ['जुने', 'नवे', 'old / new'], ['थंड', 'गरम', 'cold / hot'], ['पुढे', 'मागे', 'ahead / behind'],
  ['वर', 'खाली', 'up / down'], ['स्वस्त', 'महाग', 'cheap / expensive'], ['आशा', 'निराशा', 'hope / despair'],
  ['मान', 'अपमान', 'respect / insult'], ['न्याय', 'अन्याय', 'justice / injustice'], ['स्वावलंबी', 'परावलंबी', 'self-reliant / dependent'],
  ['उदार', 'कंजूस', 'generous / stingy'], ['ज्ञान', 'अज्ञान', 'knowledge / ignorance'], ['प्रकाश', 'अंधार', 'light / darkness'],
  ['जय', 'पराजय', 'victory / defeat'], ['मित्र', 'शत्रू', 'friend / enemy'], ['जन्म', 'मृत्यू', 'birth / death'],
  ['सुरुवात', 'शेवट', 'beginning / end'], ['हसणे', 'रडणे', 'laugh / cry'], ['उपयोगी', 'निरुपयोगी', 'useful / useless'],
  ['स्वदेश', 'परदेश', 'own country / foreign country'], ['आठवणे', 'विसरणे', 'remember / forget'], ['सकाळ', 'संध्याकाळ', 'morning / evening'],
  // school sheet and lessons 8–10
  ['स्त्री', 'पुरुष', 'woman / man'], ['गृहस्थ', 'गृहिणी', 'householder (man) / housewife'], ['बंधू', 'भगिनी', 'brother / sister'],
  ['सोय', 'गैरसोय', 'convenience / inconvenience'], ['निश्चय', 'अनिश्चय', 'firm decision / indecision'], ['हजर', 'गैरहजर', 'present / absent'],
  ['सनाथ', 'अनाथ', 'with parents / orphan'], ['आवश्यक', 'अनावश्यक', 'needed / not needed'], ['सजीव', 'निर्जीव', 'living / non-living'],
  ['पूर्ण', 'अपूर्ण', 'complete / incomplete'], ['कृतज्ञ', 'कृतघ्न', 'grateful / ungrateful'], ['प्रामाणिक', 'अप्रामाणिक', 'honest / dishonest'],
  ['स्तुती', 'निंदा', 'praise / blame'], ['सुरक्षित', 'असुरक्षित', 'safe / unsafe'],
];

/** [word, same meaning (the school's answer), English, other accepted words] — every row has a different meaning */
export const SAMA: [string, string, string, string[]?][] = [
  ['घर', 'गृह', 'house', ['सदन', 'निवास', 'निकेतन']], ['पाणी', 'जल', 'water'], ['आई', 'माता', 'mother'], ['वडील', 'पिता', 'father'],
  ['डोळा', 'नयन', 'eye'], ['गोष्ट', 'कथा', 'story'], ['बक्षीस', 'पारितोषिक', 'prize'], ['यश', 'विजय', 'success / victory'],
  ['मदत', 'साहाय्य', 'help'], ['आवड', 'रस', 'liking, interest'], ['आश्चर्य', 'नवल', 'surprise'], ['आनंद', 'हर्ष', 'joy'],
  ['सूर्य', 'रवी', 'sun'], ['चंद्र', 'शशी', 'moon'], ['फूल', 'सुमन', 'flower'], ['झाड', 'वृक्ष', 'tree'],
  ['नदी', 'सरिता', 'river'], ['आकाश', 'आभाळ', 'sky'], ['ढग', 'मेघ', 'cloud'], ['हात', 'हस्त', 'hand'],
  ['पक्षी', 'पाखरू', 'bird'], ['जंगल', 'वन', 'forest'], ['मित्र', 'सखा', 'friend'], ['शरीर', 'देह', 'body'],
  ['डोके', 'मस्तक', 'head'], ['भाषण', 'व्याख्यान', 'speech, lecture'], ['ख्याती', 'प्रसिद्धी', 'fame'], ['अनुवाद', 'भाषांतर', 'translation'],
  ['लक्ष', 'ध्यान', 'attention'], ['हळवे', 'कोमल', 'soft, gentle'], ['समुद्र', 'सागर', 'sea'], ['रस्ता', 'मार्ग', 'road, path'],
  ['शाळा', 'विद्यालय', 'school'], ['पुस्तक', 'ग्रंथ', 'book'], ['श्रम', 'कष्ट', 'hard work, labour', ['मेहनत']], ['रात्र', 'निशा', 'night'],
  // school sheet and lessons 8–10
  ['महिला', 'स्त्री', 'woman'], ['गृहस्थ', 'पुरुष', 'gentleman, man'], ['गाय', 'गौ', 'cow'], ['आयुष्य', 'जीवन', 'life'],
  ['अंध', 'आंधळा', 'blind'], ['पती', 'नवरा', 'husband', ['वर']], ['विद्वान', 'पंडित', 'learned person', ['पंडिता']],
  ['पुस्तकालय', 'वाचनालय', 'library', ['ग्रंथालय']], ['कौतुक', 'प्रशंसा', 'praise'], ['गाणे', 'गीत', 'song'],
  ['कन्या', 'पुत्री', 'daughter', ['मुलगी']], ['दवाखाना', 'रुग्णालय', 'hospital', ['इस्पितळ']], ['विवाह', 'लग्न', 'wedding'],
  ['मायबोली', 'मातृभाषा', 'mother tongue'], ['निधन', 'मृत्यू', 'death'], ['अट', 'शर्त', 'condition'],
  ['उत्सुकता', 'उत्कंठा', 'eagerness, curiosity'], ['प्रोत्साहन', 'उत्तेजन', 'encouragement', ['प्रेरणा']], ['मौखिक', 'तोंडी', 'oral, spoken'],
  ['लळा', 'माया', 'fondness'], ['अवतीभवती', 'आजूबाजूला', 'all around'], ['सभा', 'मेळावा', 'meeting'],
];
/** All the words in a समानार्थी row. Two rows "clash" if they share a word — then one must not be a wrong option for the other. */
const samaWords = (x: (typeof SAMA)[number]) => [x[0], x[1], ...(x[3] ?? [])];
const samaClash = (a: (typeof SAMA)[number], b: (typeof SAMA)[number]) => samaWords(a).some((w) => samaWords(b).includes(w));
const samaAlso = (x: (typeof SAMA)[number]) => (x[3]?.length ? ` (${x[3].join(', ')} हेही चालतात)` : '');

/** [name, symbol, when to use (English)] */
export const VIRAM: [string, string, string][] = [
  ['पूर्णविराम', '.', 'at the end of a statement'],
  ['स्वल्पविराम', ',', 'between items in a list, or after calling someone'],
  ['अर्धविराम', ';', 'between two linked sentences joined by पण, म्हणून…'],
  ['अपूर्णविराम', ':', 'before a list or an explanation'],
  ['प्रश्नचिन्ह', '?', 'at the end of a question'],
  ['उद्गारचिन्ह', '!', 'after a word or sentence showing strong feeling'],
  ['अवतरणचिन्ह', '" "', 'around someone’s exact words'],
  ['संयोगचिन्ह', '-', 'to join two words (short line)'],
  ['अपसरणचिन्ह', '—', 'to explain, or when a thought breaks off (long line)'],
];

/** [sentence without its end mark, the mark] */
const END_MARK: [string, '.' | '?' | '!'][] = [
  ['तू कुठे जात आहेस', '?'], ['तुझे नाव काय आहे', '?'], ['तुला आंबा आवडतो का', '?'], ['शाळा केव्हा सुटणार', '?'],
  ['शाळा दहा वाजता सुरू होते', '.'], ['मी रोज व्यायाम करते', '.'], ['सूर्य पूर्वेला उगवतो', '.'], ['आज रविवार आहे', '.'],
  ['अबब, केवढा मोठा साप', '!'], ['वा, किती सुंदर देखावा', '!'], ['शाब्बास, छान काम केलेस', '!'], ['अरेरे, त्याचा पाय मोडला', '!'],
];

type Jati = 'नाम' | 'सर्वनाम' | 'विशेषण' | 'क्रियापद';
/** Sentences with some words tagged by part of speech. */
const JATI: { s: string; tags: Record<string, Jati> }[] = [
  { s: 'सोनाली रोज पुस्तक वाचते.', tags: { 'सोनाली': 'नाम', 'पुस्तक': 'नाम', 'वाचते': 'क्रियापद' } },
  { s: 'मी शाळेत जाते.', tags: { 'मी': 'सर्वनाम', 'जाते': 'क्रियापद' } },
  { s: 'ती सुंदर गाणे गाते.', tags: { 'ती': 'सर्वनाम', 'सुंदर': 'विशेषण', 'गाणे': 'नाम', 'गाते': 'क्रियापद' } },
  { s: 'आम्ही मैदानावर खेळलो.', tags: { 'आम्ही': 'सर्वनाम', 'खेळलो': 'क्रियापद' } },
  { s: 'राजूकडे लाल पतंग आहे.', tags: { 'लाल': 'विशेषण', 'पतंग': 'नाम' } },
  { s: 'तो हुशार मुलगा आहे.', tags: { 'तो': 'सर्वनाम', 'हुशार': 'विशेषण', 'मुलगा': 'नाम' } },
  { s: 'आईने गोड लाडू केले.', tags: { 'गोड': 'विशेषण', 'लाडू': 'नाम', 'केले': 'क्रियापद' } },
  { s: 'तुम्ही उद्या याल का?', tags: { 'तुम्ही': 'सर्वनाम', 'याल': 'क्रियापद' } },
  { s: 'झाडावर पाच पक्षी बसले.', tags: { 'पाच': 'विशेषण', 'पक्षी': 'नाम', 'बसले': 'क्रियापद' } },
  { s: 'रमाबाई कष्टाळू होत्या.', tags: { 'रमाबाई': 'नाम', 'कष्टाळू': 'विशेषण' } },
  { s: 'आपण बागेत फिरूया.', tags: { 'आपण': 'सर्वनाम', 'फिरूया': 'क्रियापद' } },
  { s: 'उंच डोंगरावर बर्फ पडतो.', tags: { 'उंच': 'विशेषण', 'बर्फ': 'नाम', 'पडतो': 'क्रियापद' } },
  { s: 'बाबांनी मला नवीन सायकल दिली.', tags: { 'मला': 'सर्वनाम', 'नवीन': 'विशेषण', 'सायकल': 'नाम', 'दिली': 'क्रियापद' } },
  { s: 'कुत्रा जोरात भुंकतो.', tags: { 'कुत्रा': 'नाम', 'भुंकतो': 'क्रियापद' } },
  { s: 'मीना हिरवी साडी नेसते.', tags: { 'मीना': 'नाम', 'हिरवी': 'विशेषण', 'साडी': 'नाम', 'नेसते': 'क्रियापद' } },
  { s: 'तू छान चित्र काढलेस.', tags: { 'तू': 'सर्वनाम', 'छान': 'विशेषण', 'चित्र': 'नाम', 'काढलेस': 'क्रियापद' } },
];
const JATI_EN: Record<Jati, string> = {
  'नाम': 'noun — the name of a person, animal, place or thing',
  'सर्वनाम': 'pronoun — used instead of a name (मी, तू, तो, ती, आम्ही, तुम्ही, आपण…)',
  'विशेषण': 'adjective — tells us more about a noun (what kind? how many?)',
  'क्रियापद': 'verb — the action word; it usually comes at the end of a Marathi sentence',
};

export const AVYAY = {
  shabdayogi: ['साठी', 'सह', 'खाली', 'समोर', 'नंतर', 'प्रमाणे', 'पर्यंत', 'विषयी', 'जवळ', 'मागे'],
  ubhay: ['आणि', 'व', 'किंवा', 'परंतु', 'पण', 'म्हणून', 'कारण', 'तरी', 'म्हणजे', 'की'],
  keval: ['शाब्बास', 'अरेरे', 'बापरे', 'अहाहा', 'अबब', 'शी', 'चूप', 'अरे वा'],
};
type AvKind = keyof typeof AVYAY;
const AV_NAME: Record<AvKind, string> = { shabdayogi: 'शब्दयोगी', ubhay: 'उभयान्वयी', keval: 'केवलप्रयोगी' };
const AV_EN: Record<AvKind, string> = {
  shabdayogi: 'comes after a noun and links it to the sentence (for, with, under, in front of…)',
  ubhay: 'joins two words or two sentences (and, or, but, so, because…)',
  keval: 'shows a sudden feeling, followed by ! (wow, oh no, well done…)',
};

/** Fill in the joining word. `not` = other words that would also fit, so they are never offered as wrong options. */
const UBHAY_FILL: { s: string; a: string; en: string; not?: string[] }[] = [
  { s: 'मी चहा प्यायलो …… बिस्किटे खाल्ली.', a: 'आणि', en: 'and' },
  { s: 'पाऊस आला …… आम्ही घरी बसलो.', a: 'म्हणून', en: 'so' },
  { s: 'मी शाळेत गेलो नाही, …… मला ताप आला होता.', a: 'कारण', en: 'because' },
  { s: 'तू आज येशील …… उद्या?', a: 'किंवा', en: 'or' },
  { s: 'मी खूप धावलो …… बस चुकली.', a: 'पण', en: 'but', not: ['परंतु', 'तरी'] },
  { s: 'पाऊस पडत होता …… आम्ही खेळत होतो.', a: 'तरी', en: 'still / even so', not: ['पण', 'परंतु'] },
  { s: 'त्याने सांगितले …… उद्या सुट्टी आहे.', a: 'की', en: 'that' },
  { s: 'रमेश …… सुरेश चांगले मित्र आहेत.', a: 'आणि', en: 'and', not: ['व'] },
  { s: 'अभ्यास कर, …… परीक्षेत चांगले गुण मिळतील.', a: 'म्हणजे', en: 'so that', not: ['म्हणून'] },
  { s: 'दिवा लाव, …… इथे अंधार आहे.', a: 'कारण', en: 'because' },
  { s: 'बस आली नाही, …… आम्ही चालत गेलो.', a: 'म्हणून', en: 'so' },
  { s: 'काका आला …… काकी आली नाही.', a: 'परंतु', en: 'but', not: ['पण'] },
];
const UBHAY_POOL = ['आणि', 'किंवा', 'पण', 'म्हणून', 'कारण', 'तरी', 'की', 'म्हणजे'];

const KEVAL_FILL: { s: string; a: string; feel: string; not?: string[] }[] = [
  { s: '…… ! किती सुंदर फूल आहे!', a: 'अहाहा', feel: 'delight', not: ['अरे वा'] },
  { s: '…… ! पहिला नंबर आला, छान केलेस!', a: 'शाब्बास', feel: 'praise' },
  { s: '…… ! त्याचा पाय मोडला.', a: 'अरेरे', feel: 'pity / sadness' },
  { s: '…… ! केवढा मोठा हत्ती!', a: 'अबब', feel: 'amazement', not: ['बापरे'] },
  { s: '…… ! किती घाण आहे इथे!', a: 'शी', feel: 'dislike / disgust' },
  { s: '…… ! साप आला!', a: 'बापरे', feel: 'fear / shock', not: ['अबब'] },
  { s: '…… ! वर्गात आवाज करू नका.', a: 'चूप', feel: 'asking for silence' },
];
const KEVAL_POOL = ['अहाहा', 'शाब्बास', 'अरेरे', 'अबब', 'शी', 'बापरे', 'चूप'];

/** [वाक्प्रचार, अर्थ, English] — all meanings different */
export const VAK: [string, string, string][] = [
  ['मन वळवणे', 'तयार करणे', 'to persuade'], ['नवल वाटणे', 'आश्चर्य वाटणे', 'to be surprised'],
  ['आनंद गगनात न मावणे', 'खूप आनंद होणे', 'to be overjoyed'], ['सफल होणे', 'यशस्वी होणे', 'to succeed'],
  ['नोंदी करणे', 'लिहून ठेवणे', 'to write down'], ['हातभार लावणे', 'मदत करणे', 'to lend a hand'],
  ['पराङ्मुख होणे', 'पाठ फिरवणे', 'to turn away from'], ['अट घालणे', 'शर्त ठेवणे', 'to set a condition'],
  ['कौतुक करणे', 'प्रशंसा करणे', 'to praise'], ['कान देऊन ऐकणे', 'लक्षपूर्वक ऐकणे', 'to listen carefully'],
  ['धूम ठोकणे', 'वेगाने पळून जाणे', 'to run away fast'], ['तोंडचे पाणी पळणे', 'खूप घाबरणे', 'to be very scared'],
  ['डोळे भरून येणे', 'रडू येणे', 'to have tears in your eyes'], ['अंगाचा तिळपापड होणे', 'खूप राग येणे', 'to be very angry'],
  ['हिरमुसले होणे', 'नाराज होणे', 'to feel let down'], ['गट्टी जमणे', 'मैत्री होणे', 'to become friends'],
  ['डोळ्यांचे पारणे फिटणे', 'पाहून खूप समाधान होणे', 'a feast for the eyes'],
  // school sheet
  ['प्रोत्साहन देणे', 'प्रेरणा देणे', 'to encourage'], ['प्रबोधन करणे', 'उपदेश देणे', 'to teach people good ideas'],
  ['शिफारस करणे', 'वशिला लावणे', 'to recommend'], ['आमूलाग्र बदल होणे', 'मुळापासून बदल होणे', 'to change completely'],
  ['वंचित ठेवणे', 'दूर ठेवणे', 'to keep someone deprived'], ['उत्कंठा लागणे', 'उत्सुकता लागणे', 'to be eager to know'],
  ['कंबर कसणे', 'जिद्दीने तयार होणे', 'to get ready with determination'], ['खूणगाठ बांधणे', 'पक्का निश्चय करणे', 'to make a firm decision'],
];

// ---------- question recipes ----------

const others = <T,>(pool: readonly T[], not: T) => pool.filter((x) => x !== not);

const G = (id: string, topicId: string, level: 1 | 2 | 3, make: Generator['make']): Generator => ({ id, topicId, level, make });

export const generators: Generator[] = [
  // लिंग
  G('mrg-ling-pair', 'mr7-gr-ling', 1, (r) => {
    const row = r.pick(LING_PAIRS);
    const [m, f, en] = row;
    const toF = r.next() < 0.6;
    const word = toF ? m : f;
    const right = toF ? f : m;
    const wrong = pickSome(r, others(LING_PAIRS, row), 3).map((p) => (toF ? p[1] : p[0]));
    return mcq4(`"${word}" या शब्दाचे ${toF ? 'स्त्रीलिंगी' : 'पुल्लिंगी'} रूप कोणते?`, right, wrong,
      [toF ? 'स्त्रीलिंगी = the female form (we say "ती").' : 'पुल्लिंगी = the male form (we say "तो").', `${word} means: ${en.split(' / ')[toF ? 0 : 1]}.`],
      [`${m} (पुल्लिंग) → ${f} (स्त्रीलिंग)`, `${en}`]);
  }),
  G('mrg-ling-kind', 'mr7-gr-ling', 1, (r) => {
    const [w, g, en] = r.pick(NOUN_GENDER);
    return {
      type: 'mcq', fixedOrder: true,
      prompt: `"${w}" हा शब्द कोणत्या लिंगाचा आहे?`,
      options: ['पुल्लिंग (तो)', 'स्त्रीलिंग (ती)', 'नपुंसकलिंग (ते)'],
      answer: (['पु', 'स्त्री', 'नपुं'] as Gender[]).indexOf(g),
      hints: [`${w} = ${en}.`, 'Say it with तो, ती and ते: which one sounds right? "तो दिवस", "ती नदी", "ते घर".'],
      solution: [`आपण "${GENDER_WORD[g]} ${w}" म्हणतो.`, `म्हणून "${w}" हा शब्द **${GENDER_NAME[g]}** आहे (${GENDER_EN[g]}).`],
    };
  }),
  G('mrg-ling-match', 'mr7-gr-ling', 2, (r) => {
    const ps = pickSome(r, LING_PAIRS, 4);
    return matchDraft('पुल्लिंगी आणि स्त्रीलिंगी शब्दांच्या जोड्या जुळवा.', ps.map((p) => [p[0], p[1]] as [string, string]),
      ['Match each male word with its female form.'], ps.map((p) => `${p[0]} – ${p[1]} (${p[2]})`), 'पुल्लिंग', 'स्त्रीलिंग');
  }),

  // वचन
  G('mrg-vachan-pl', 'mr7-gr-vachan', 1, (r) => {
    const [s, p, wrong, en] = r.pick(VACHAN);
    return mcq4(`"${s}" या शब्दाचे अनेकवचन कोणते?`, p, [s, ...wrong],
      ['अनेकवचन = more than one (plural).', `${s} = one ${en}. How do we say many?`, 'Try: "एक …, दोन …".'],
      [`एक ${s} → अनेक **${p}**.`, `one ${en} → many: ${p}`]);
  }),
  G('mrg-vachan-sg', 'mr7-gr-vachan', 2, (r) => {
    const [s, p, , en] = r.pick(VACHAN);
    const wrong = pickSome(r, VACHAN.filter((v) => v[0] !== s), 3).map((v) => v[0]);
    return mcq4(`"${p}" या अनेकवचनी शब्दाचे एकवचन कोणते?`, s, wrong,
      ['एकवचन = only one (singular).', `${p} = many ${en}s.`],
      [`अनेक ${p} → एक **${s}**.`, `many → one ${en}`]);
  }),
  G('mrg-vachan-which', 'mr7-gr-vachan', 2, (r) => {
    const [s, p, , en] = r.pick(VACHAN);
    const wrong = pickSome(r, VACHAN.filter((v) => v[0] !== s), 3).map((v) => v[0]);
    return mcq4('खालीलपैकी अनेकवचनी शब्द कोणता?', p, wrong,
      ['Three of these mean ONE thing. One means MANY things.', 'Put "अनेक" in front of each word. Which one sounds right?'],
      [`**${p}** हे "${s}" चे अनेकवचन आहे (many ${en}s).`, 'The others are एकवचन (one thing).']);
  }),
  G('mrg-vachan-match', 'mr7-gr-vachan', 2, (r) => {
    const vs = pickSome(r, VACHAN, 4);
    return matchDraft('एकवचन आणि अनेकवचन यांच्या जोड्या जुळवा.', vs.map((v) => [v[0], v[1]] as [string, string]),
      ['Match each word with its plural.'], vs.map((v) => `${v[0]} – ${v[1]} (${v[3]})`), 'एकवचन', 'अनेकवचन');
  }),

  // विरुद्धार्थी
  G('mrg-viru', 'mr7-gr-viru', 1, (r) => {
    const row = r.pick(VIRU);
    const flip = r.next() < 0.3;
    const [w, a] = flip ? [row[1], row[0]] : [row[0], row[1]];
    const wrong = pickSome(r, others(VIRU, row), 6).map((x) => (flip ? x[0] : x[1])).filter((x) => x !== w && x !== a);
    return mcq4(`"${w}" या शब्दाचा विरुद्धार्थी शब्द कोणता?`, a, wrong,
      ['विरुद्धार्थी = the OPPOSITE meaning.', `Hint: ${row[2]}`],
      [`${w} × **${a}**`, row[2]]);
  }),
  G('mrg-viru-tf', 'mr7-gr-viru', 2, (r) => {
    const row = r.pick(VIRU);
    const truth = r.next() < 0.5;
    const other = r.pick(others(VIRU, row));
    const shown = truth ? row[1] : other[1];
    return {
      type: 'tf', answer: truth,
      prompt: `"${row[0]}" या शब्दाचा विरुद्धार्थी शब्द "${shown}" आहे.`,
      hints: ['विरुद्धार्थी = opposite.', `${row[0]}: ${row[2].split(' / ')[0]}`],
      solution: [`${row[0]} × ${row[1]} (${row[2]})`, truth ? 'म्हणून विधान बरोबर आहे.' : `"${shown}" हा ${row[0]} चा विरुद्धार्थी नाही, म्हणून विधान चूक आहे.`],
    };
  }),
  G('mrg-viru-match', 'mr7-gr-viru', 2, (r) => {
    const rows = pickSome(r, VIRU, 4);
    return matchDraft('विरुद्धार्थी शब्दांच्या जोड्या जुळवा.', rows.map((x) => [x[0], x[1]] as [string, string]),
      ['विरुद्धार्थी = opposite.'], rows.map((x) => `${x[0]} × ${x[1]} (${x[2]})`));
  }),

  // समानार्थी
  G('mrg-sama', 'mr7-gr-sama', 1, (r) => {
    const row = r.pick(SAMA);
    const flip = r.next() < 0.3;
    const [w, a] = flip ? [row[1], row[0]] : [row[0], row[1]];
    const wrong = pickSome(r, SAMA, 3, (x) => !samaClash(x, row)).map((x) => (flip ? x[0] : x[1]));
    return mcq4(`"${w}" या शब्दाचा समानार्थी शब्द कोणता?`, a, wrong,
      ['समानार्थी = the SAME meaning.', `${w} means: ${row[2]}.`],
      [`${w} = **${a}**${flip ? '' : samaAlso(row)}`, `Both mean: ${row[2]}`]);
  }),
  G('mrg-sama-match', 'mr7-gr-sama', 2, (r) => {
    const rows: (typeof SAMA)[number][] = [];
    for (const x of r.shuffle(SAMA)) if (rows.length < 4 && !rows.some((y) => samaClash(x, y))) rows.push(x);
    return matchDraft('समानार्थी शब्दांच्या जोड्या जुळवा.', rows.map((x) => [x[0], x[1]] as [string, string]),
      ['समानार्थी = same meaning.'], rows.map((x) => `${x[0]} = ${x[1]} (${x[2]})`));
  }),

  // विरामचिन्हे
  G('mrg-viram-sym', 'mr7-gr-viram', 1, (r) => {
    const row = r.pick(VIRAM);
    const wrong = pickSome(r, others(VIRAM, row), 3).map((x) => `( ${x[1]} )`);
    return mcq4(`"${row[0]}" हे चिन्ह कोणते?`, `( ${row[1]} )`, wrong,
      [`${row[0]} is used ${row[2]}.`],
      [`${row[0]} = **${row[1]}**`, `Used ${row[2]}.`]);
  }),
  G('mrg-viram-name', 'mr7-gr-viram', 1, (r) => {
    const row = r.pick(VIRAM);
    const wrong = pickSome(r, others(VIRAM, row), 3).map((x) => x[0]);
    return mcq4(`( ${row[1]} ) या चिन्हाचे नाव काय?`, row[0], wrong,
      [`This mark is used ${row[2]}.`],
      [`${row[1]} = **${row[0]}**`, `Used ${row[2]}.`]);
  }),
  G('mrg-viram-end', 'mr7-gr-viram', 2, (r) => {
    const [s, m] = r.pick(END_MARK);
    const opts = ['.', '?', '!'];
    const name = { '.': 'पूर्णविराम', '?': 'प्रश्नचिन्ह', '!': 'उद्गारचिन्ह' }[m];
    return {
      type: 'mcq', fixedOrder: true,
      prompt: `वाक्याच्या शेवटी योग्य विरामचिन्ह कोणते?\n**${s} ___**`,
      options: opts.map((o) => `( ${o} )`),
      answer: opts.indexOf(m),
      hints: ['Is it a question? Then ?', 'Does it show a strong feeling (wow / oh no / well done)? Then !', 'An ordinary sentence ends with a full stop.'],
      solution: [`${s}${m}`, `हे ${m === '?' ? 'प्रश्नार्थी वाक्य' : m === '!' ? 'उद्गारवाचक वाक्य' : 'साधे विधान'} आहे, म्हणून **${name}** (${m}).`],
    };
  }),

  // शब्दांच्या जाती
  G('mrg-jati', 'mr7-gr-jati', 2, (r) => {
    const item = r.pick(JATI);
    const word = r.pick(Object.keys(item.tags));
    const j = item.tags[word];
    const shown = item.s.split(' ').map((tok) => (tok.replace(/[.?!,]/g, '') === word ? tok.replace(word, `**${word}**`) : tok)).join(' ');
    const opts: Jati[] = ['नाम', 'सर्वनाम', 'विशेषण', 'क्रियापद'];
    return {
      type: 'mcq', fixedOrder: true,
      prompt: `ठळक शब्दाची जात ओळखा:\n${shown}`,
      options: opts,
      answer: opts.indexOf(j),
      hints: ['Ask: Is it a NAME (नाम)? Is it used INSTEAD of a name (सर्वनाम)? Does it DESCRIBE a noun (विशेषण)? Is it the ACTION (क्रियापद)?', 'In Marathi the action word (क्रियापद) usually comes at the end.'],
      solution: [`"${word}" — **${j}**`, JATI_EN[j]],
    };
  }),

  // अव्यये
  G('mrg-avyay-ubh', 'mr7-gr-avyay', 2, (r) => {
    const t = r.pick(UBHAY_FILL);
    const wrong = pickSome(r, UBHAY_POOL, 3, (x) => x !== t.a && !(t.not ?? []).includes(x));
    return mcq4(`योग्य उभयान्वयी अव्यय निवडा:\n**${t.s}**`, t.a, wrong,
      ['उभयान्वयी अव्यय joins two parts of a sentence.', 'Read the sentence with each word. Which one makes sense?'],
      [t.s.replace('……', t.a), `${t.a} = ${t.en}`]);
  }),
  G('mrg-avyay-keval', 'mr7-gr-avyay', 2, (r) => {
    const t = r.pick(KEVAL_FILL);
    const wrong = pickSome(r, KEVAL_POOL, 3, (x) => x !== t.a && !(t.not ?? []).includes(x));
    return mcq4(`योग्य केवलप्रयोगी अव्यय निवडा:\n**${t.s}**`, t.a, wrong,
      ['केवलप्रयोगी अव्यय shows a feeling.', 'What is the feeling here: joy, pity, shock, praise, dislike?'],
      [t.s.replace('……', t.a), `Feeling: ${t.feel}`]);
  }),
  G('mrg-avyay-kind', 'mr7-gr-avyay', 3, (r) => {
    const kinds = Object.keys(AVYAY) as AvKind[];
    const k = r.pick(kinds);
    const right = r.pick(AVYAY[k]);
    const rest = kinds.filter((x) => x !== k);
    const wrong = [r.pick(AVYAY[rest[0]]), r.pick(AVYAY[rest[1]]), ...pickSome(r, [...AVYAY[rest[0]], ...AVYAY[rest[1]]], 3)];
    return mcq4(`खालीलपैकी ${AV_NAME[k]} अव्यय कोणते?`, right, wrong,
      [`${AV_NAME[k]} अव्यय ${AV_EN[k]}.`],
      [`**${right}** — ${AV_NAME[k]} अव्यय.`, `${AV_NAME[k]}: ${AV_EN[k]}.`]);
  }),

  // वाक्प्रचार
  G('mrg-vak', 'mr7-gr-vak', 1, (r) => {
    const row = r.pick(VAK);
    const wrong = pickSome(r, others(VAK, row), 3).map((x) => x[1]);
    return mcq4(`"${row[0]}" या वाक्प्रचाराचा अर्थ कोणता?`, row[1], wrong,
      ['A वाक्प्रचार is a phrase whose meaning is different from its words.', `In English: ${row[2]}.`],
      [`${row[0]} – **${row[1]}**`, row[2]]);
  }),
  G('mrg-vak-match', 'mr7-gr-vak', 2, (r) => {
    const rows = pickSome(r, VAK, 4);
    return matchDraft('वाक्प्रचार आणि अर्थ यांच्या जोड्या जुळवा.', rows.map((x) => [x[0], x[1]] as [string, string]),
      ['Do the ones you know first.'], rows.map((x) => `${x[0]} – ${x[1]} (${x[2]})`), 'वाक्प्रचार', 'अर्थ');
  }),
  ...generators2,
];

// ---------- lessons ----------

const ex = (title: string, problem: string, steps: string[]): LessonBlock => ({ type: 'example', title, problem, steps });

export const lessons: Record<string, LessonBlock[]> = {
  ...lessons2,
  'mr7-gr-ling': [
    { type: 'bi', title: 'लिंग म्हणजे काय? — What is gender?', mr: 'मराठीत नामाचे **तीन लिंग** असतात: **पुल्लिंग** (तो), **स्त्रीलिंग** (ती) आणि **नपुंसकलिंग** (ते).', en: 'Every Marathi noun has a **gender**: masculine (**तो**), feminine (**ती**) or neuter (**ते**). Even things like a chair or a river have a gender.' },
    { type: 'tip', text: '**The तो / ती / ते test:** say the word after तो, ती and ते. The one that sounds right tells you the gender.\n- तो **दिवस**, तो **रस्ता** → पुल्लिंग\n- ती **नदी**, ती **शाळा** → स्त्रीलिंग\n- ते **घर**, ते **पुस्तक** → नपुंसकलिंग' },
    { type: 'vocab', title: 'लिंग बदला — Change the gender', words: LING_PAIRS.slice(0, 14).map(([m, f, en]) => ({ mr: `${m} → ${f}`, en })) },
    ex('उदाहरण', '"वाघ" चे स्त्रीलिंगी रूप लिहा.', ['वाघ = tiger (male).', 'Female tiger = वाघीण.', 'उत्तर: **वाघीण**']),
    { type: 'mistake', text: 'Some pairs are completely different words: **बैल → गाय**, **मोर → लांडोर**, **भाऊ → बहीण**, **बाबा → आई**, **उंट → सांडणी**. Learn these by heart.' },
  ],
  'mr7-gr-vachan': [
    { type: 'bi', title: 'वचन म्हणजे काय? — Singular and plural', mr: 'एका वस्तूसाठी **एकवचन**, अनेक वस्तूंसाठी **अनेकवचन**.', en: '**एकवचन** = one thing (singular). **अनेकवचन** = many things (plural).' },
    { type: 'text', text: '**Common patterns** (not every word follows them — practise!):\n- ending in **ा** → **े**: घोडा → घोडे, आंबा → आंबे, रस्ता → रस्ते\n- ending in **ी** → **्या**: वही → वह्या, नदी → नद्या, खुर्ची → खुर्च्या\n- ending in a consonant (feminine) → **ी**: गोष्ट → गोष्टी, भिंत → भिंती\n- neuter consonant → **े**: घर → घरे, पुस्तक → पुस्तके, झाड → झाडे\n- ending in **े** (neuter) → **ी**: केळे → केळी, गाणे → गाणी\n- ending in **ू** → **े**: पाखरू → पाखरे, लिंबू → लिंबे' },
    { type: 'tip', text: 'Some words stay the same: **शाळा → शाळा**, **कथा → कथा**, **डोंगर → डोंगर**. Use the "एक … / दोन …" test: एक शाळा, दोन शाळा.' },
    { type: 'vocab', title: 'एकवचन → अनेकवचन', words: VACHAN.slice(0, 16).map(([s, p, , en]) => ({ mr: `${s} → ${p}`, en })) },
  ],
  'mr7-gr-viru': [
    { type: 'bi', title: 'विरुद्धार्थी शब्द — Opposites', mr: 'एकमेकांच्या **उलट अर्थाचे** शब्द म्हणजे विरुद्धार्थी शब्द. उदा., दिवस × रात्र.', en: 'Words with **opposite meanings**. We write them with a × between them: दिवस × रात्र (day × night).' },
    { type: 'tip', text: 'Many opposites are made by adding **अ**, **अप**, **नि**, **निर्**, **परा** at the start:\n- यश × **अप**यश, मान × **अप**मान\n- शिक्षित × **अ**शिक्षित, न्याय × **अ**न्याय, ज्ञान × **अ**ज्ञान\n- आशा × **नि**राशा, उत्साह × **नि**रुत्साह, उपयोगी × **नि**रुपयोगी\n- जय × **परा**जय' },
    { type: 'vocab', title: 'विरुद्धार्थी जोड्या', words: VIRU.map(([a, b, en]) => ({ mr: `${a} × ${b}`, en })) },
  ],
  'mr7-gr-sama': [
    { type: 'bi', title: 'समानार्थी शब्द — Same meaning', mr: 'ज्या शब्दांचा **अर्थ सारखा** असतो, त्यांना समानार्थी शब्द म्हणतात. उदा., घर = सदन.', en: 'Words that mean **the same thing**: घर = सदन (house). Knowing them helps you understand harder words in passages.' },
    { type: 'vocab', title: 'समानार्थी जोड्या', words: SAMA.map(([a, b, en, also]) => ({ mr: also?.length ? `${a} = ${b}, ${also.join(', ')}` : `${a} = ${b}`, en })) },
    { type: 'tip', text: 'When a word has more than one समानार्थी शब्द, **write the first one** (your school’s answer). उदा., घर = **गृह**, पुस्तकालय = **वाचनालय**, कन्या = **पुत्री**, दवाखाना = **रुग्णालय**.' },
  ],
  'mr7-gr-viram': [
    { type: 'bi', title: 'विरामचिन्हे — Punctuation marks', mr: 'लिहिताना कुठे थांबायचे, प्रश्न आहे की भावना आहे, हे दाखवणारी चिन्हे म्हणजे **विरामचिन्हे**.', en: 'Punctuation marks show where to pause, and whether a sentence is a statement, a question or a feeling.' },
    { type: 'vocab', title: 'चिन्हे आणि नावे', words: VIRAM.map(([n, s, use]) => ({ mr: `${s}   ${n}`, en: use })) },
    ex('उदाहरण', 'विरामचिन्हे घाला: अरेरे त्याचा पाय मोडला', ['अरेरे shows a feeling → उद्गारचिन्ह after it.', 'उत्तर: **अरेरे! त्याचा पाय मोडला.**']),
    { type: 'mistake', text: 'Don’t mix up the two lines: **संयोगचिन्ह (-)** is SHORT and joins words (काना-मात्रा). **अपसरणचिन्ह (—)** is LONG and explains or shows a broken-off thought.' },
  ],
  'mr7-gr-jati': [
    { type: 'bi', title: 'शब्दांच्या जाती — Parts of speech', mr: 'वाक्यातील प्रत्येक शब्दाचे काम वेगळे असते. **नाम, सर्वनाम, विशेषण, क्रियापद** या चार जाती आधी शिकूया.', en: 'Each word in a sentence does a job. Learn these four first: noun, pronoun, adjective, verb.' },
    { type: 'text', text: '- **नाम** (noun): a name — सोनाली, पुस्तक, नदी, पुणे\n- **सर्वनाम** (pronoun): used instead of a name — मी, तू, तो, ती, ते, आम्ही, तुम्ही, आपण\n- **विशेषण** (adjective): describes a noun — सुंदर, लाल, हुशार, पाच, गोड\n- **क्रियापद** (verb): the action, usually at the END — वाचते, गेला, खेळतो' },
    ex('उदाहरण', 'तो हुशार मुलगा पुस्तक वाचतो.', ['तो → सर्वनाम', 'हुशार → विशेषण (describes मुलगा)', 'मुलगा, पुस्तक → नाम', 'वाचतो → क्रियापद']),
  ],
  'mr7-gr-avyay': [
    { type: 'bi', title: 'अव्यये — Words that never change', mr: 'ज्या शब्दांचे रूप लिंग, वचन यामुळे **बदलत नाही**, त्यांना **अव्यये** म्हणतात. या पाठांत तीन प्रकार आले: **शब्दयोगी, उभयान्वयी, केवलप्रयोगी**.', en: '**अव्यये** are words whose form **never changes** (not for gender or number). Lessons 8–10 teach three kinds.' },
    { type: 'text', text: '**१. शब्दयोगी अव्यये** (पाठ ८): come after a noun and join it to the sentence.\n- साठी, सह, खाली, समोर, नंतर, प्रमाणे, पर्यंत, जवळ, मागे — उदा., घरा**समोर**, जेवणा**नंतर**' },
    { type: 'text', text: '**२. उभयान्वयी अव्यये** (पाठ ९): join two words or two sentences.\n- आणि, व, अन्, नि (and) · किंवा, वा (or) · पण, परंतु (but) · म्हणून (so) · कारण (because) · तरी (still) · की (that) · म्हणजे (that is / so that) · शिवाय (besides)' },
    { type: 'text', text: '**३. केवलप्रयोगी अव्यये** (पाठ १०): show a sudden feeling; followed by **!**\n- शाब्बास! (praise) · अरेरे! (pity) · बापरे! / अबब! (shock) · अहाहा! (delight) · शी! (dislike) · चूप! (quiet)' },
    { type: 'tip', text: 'Quick test: a word ending in **!** that shows a feeling → केवलप्रयोगी. A word joining two sentences → उभयान्वयी. A word stuck after a noun (घरा**जवळ**) → शब्दयोगी.' },
  ],
  'mr7-gr-vak': [
    { type: 'bi', title: 'वाक्प्रचार — Phrases', mr: 'काही शब्दसमूहांचा अर्थ शब्दशः न घेता **वेगळा** घ्यावा लागतो. त्यांना **वाक्प्रचार** म्हणतात. उदा., आनंद गगनात न मावणे = खूप आनंद होणे.', en: 'A **वाक्प्रचार** is a phrase whose meaning is NOT the meaning of its words. "Joy not fitting in the sky" means "to be overjoyed". In exams you must give the meaning AND use it in a sentence.' },
    { type: 'vocab', title: 'वाक्प्रचार आणि अर्थ', words: VAK.map(([p, m, en]) => ({ mr: p, mrm: m, en })) },
    { type: 'tip', text: 'To practise **sentences**, open the next topic: **वाक्प्रचार — वाक्यात उपयोग**.' },
    ex('वाक्यात उपयोग — Using one in a sentence', 'नवल वाटणे', ['अर्थ: आश्चर्य वाटणे.', 'वाक्य: सोनाली स्वतःहून पुस्तक वाचत होती, हे पाहून सर्वांना **नवल वाटले**.', 'Tip: change the ending to fit the sentence: वाटणे → वाटले.']),
  ],
};

// A few fixed questions so the grammar topics also have bank items (school-paper style).
export const questions: Question[] = [
  ...inTopic('mr7-gr-viram', [
    mcq('b1', 2, 'खालीलपैकी योग्य विरामचिन्हे असलेले वाक्य कोणते?', ['अरेरे! त्याचा पाय मोडला.', 'अरेरे, त्याचा पाय मोडला?', 'अरेरे? त्याचा पाय मोडला!', 'अरेरे. त्याचा पाय मोडला,'], 0,
      ['अरेरे shows a feeling.', 'The sentence is a statement.'], ['अरेरे → उद्गारचिन्ह (!). Statement → पूर्णविराम (.).'], { fixedOrder: true }),
    tf('b2', 1, 'प्रश्नार्थी वाक्याच्या शेवटी प्रश्नचिन्ह (?) देतात.', true, ['प्रश्न = question.'], ['बरोबर.']),
  ]),
  ...inTopic('mr7-gr-avyay', [
    match('b3', 2, 'अव्यय आणि त्याचा प्रकार जुळवा.', [['साठी', 'शब्दयोगी'], ['म्हणून', 'उभयान्वयी'], ['शाब्बास', 'केवलप्रयोगी']],
      ['Which one joins sentences? Which one shows a feeling?'], ['साठी – शब्दयोगी; म्हणून – उभयान्वयी; शाब्बास – केवलप्रयोगी.'], { left: 'अव्यय', right: 'प्रकार' }),
  ]),
];

export const cards: Card[] = [
  { front: 'लिंग ओळखण्याची युक्ती', back: 'तो → पुल्लिंग, ती → स्त्रीलिंग, ते → नपुंसकलिंग' },
  { front: 'बैल / मोर / उंट — स्त्रीलिंग', back: 'गाय / लांडोर / सांडणी' },
  { front: 'वही / नदी / केळे — अनेकवचन', back: 'वह्या / नद्या / केळी' },
  { front: 'यश / आशा / जय — विरुद्धार्थी', back: 'अपयश / निराशा / पराजय' },
  { front: 'घर / पाणी / झाड — समानार्थी', back: 'गृह / जल / वृक्ष' },
  { front: 'पुस्तकालय / कन्या / दवाखाना — समानार्थी', back: 'वाचनालय / पुत्री / रुग्णालय' },
  { front: 'गृहस्थ / बंधू / सोय — विरुद्धार्थी', back: 'गृहिणी / भगिनी / गैरसोय' },
  ...cards2,
  { front: '. , ; : ? !', back: 'पूर्णविराम, स्वल्पविराम, अर्धविराम, अपूर्णविराम, प्रश्नचिन्ह, उद्गारचिन्ह' },
  { front: '- आणि —', back: 'संयोगचिन्ह (short) आणि अपसरणचिन्ह (long)' },
  { front: 'नाम / सर्वनाम / विशेषण / क्रियापद', back: 'name / instead of a name / describes / action' },
  { front: 'अव्ययांचे तीन प्रकार', back: 'शब्दयोगी (साठी, सह…) · उभयान्वयी (आणि, म्हणून…) · केवलप्रयोगी (शाब्बास!, अरेरे!…)' },
];
