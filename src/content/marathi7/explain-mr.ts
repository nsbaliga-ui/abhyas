/**
 * "What is this question asking?" for Marathi. The instruction words in school papers
 * (कोण ते लिहा, जोड्या जुळवा, …) are explained in English, with a first step.
 */
import type { Question } from '../../types';

interface Explain {
  given: string;
  find: string;
  start?: string;
}

/** Instruction phrases → explanation. The first one found in the question wins. */
const PATTERNS: { re: RegExp; ex: Explain }[] = [
  { re: /जोड्या जुळवा/, ex: { given: '**जोड्या जुळवा** = "match the pairs". Two lists: गट अ (left) and गट ब (right).', find: 'The right partner for every word on the left.', start: 'Do the pairs you are sure of first.' } },
  { re: /ओळी पूर्ण करा/, ex: { given: '**ओळी पूर्ण करा** = "complete the lines" of the poem. You get the first few words.', find: 'The rest of the two lines, exactly as in the poem.', start: 'Say the poem aloud from the start of that verse. Read it in the Learn page first.' } },
  { re: /कारण लिहा|कारणे लिहा/, ex: { given: '**कारण लिहा** = "write the reason". You are told something that happened.', find: 'WHY it happened.', start: 'Start your answer with "कारण …" (because …).' } },
  { re: /वाक्यात उपयोग/, ex: { given: '**वाक्यात उपयोग करा** = "use it in a sentence". You get a word or phrase.', find: 'One sentence of your own that uses it correctly.', start: 'First make sure you know its meaning. Then think of a simple situation: school, home, friends.' } },
  { re: /विरुद्धार्थी/, ex: { given: '**विरुद्धार्थी शब्द** = a word with the OPPOSITE meaning.', find: 'The word that means the opposite.', start: 'Think of the meaning in English first, then its opposite (day → night).' } },
  { re: /समानार्थी/, ex: { given: '**समानार्थी शब्द** = a word with the SAME meaning.', find: 'The word that means the same thing.', start: 'Think of the meaning in English, then find the Marathi word that matches it.' } },
  { re: /स्त्रीलिंगी|पुल्लिंगी/, ex: { given: '**लिंग** = gender. स्त्रीलिंगी = female form, पुल्लिंगी = male form.', find: 'The same word in the other gender (मुलगा → मुलगी).', start: 'Picture the animal or person, then think of the female (or male) one.' } },
  { re: /लिंगाचा|लिंग ओळखा/, ex: { given: 'A noun (naming word).', find: 'Its gender: पुल्लिंग (तो), स्त्रीलिंग (ती) or नपुंसकलिंग (ते).', start: 'Say the word after तो, ती and ते. Which sounds right?' } },
  { re: /अनेकवचन/, ex: { given: '**वचन** = number. अनेकवचन = many (plural), एकवचन = one (singular).', find: 'The plural form of the word, or the plural word in the list.', start: 'Say "एक …" and then "अनेक …" with the word.' } },
  { re: /एकवचन/, ex: { given: 'A plural (अनेकवचनी) word.', find: 'Its एकवचन: the form for ONE thing.', start: 'Say "एक …" with each option.' } },
  { re: /विरामचिन्ह|चिन्हाचे नाव|हे चिन्ह/, ex: { given: '**विरामचिन्हे** = punctuation marks (. , ? ! …).', find: 'The right mark, or the right name for a mark.', start: 'Is it a question (?), a strong feeling (!), or an ordinary sentence (.)?' } },
  { re: /जात ओळखा/, ex: { given: 'A sentence with one word in **bold**.', find: 'What kind of word it is: नाम (noun), सर्वनाम (pronoun), विशेषण (adjective) or क्रियापद (verb).', start: 'Is it a name? Used instead of a name? Describing a noun? The action?' } },
  { re: /उभयान्वयी/, ex: { given: 'A sentence with a gap (……).', find: 'The **joining word** (उभयान्वयी अव्यय) that fits: and, or, but, so, because…', start: 'Read the two halves. Is the second half a result (म्हणून), a reason (कारण), a contrast (पण), or an extra (आणि)?' } },
  { re: /केवलप्रयोगी/, ex: { given: 'A sentence that starts with a gap and a !', find: 'The **feeling word** (केवलप्रयोगी अव्यय) that fits.', start: 'What feeling is it: praise (शाब्बास), pity (अरेरे), shock (बापरे / अबब), joy (अहाहा), dislike (शी)?' } },
  { re: /अव्यय/, ex: { given: 'Some अव्यये: words that never change form.', find: 'The one of the type asked for.', start: 'शब्दयोगी comes after a noun; उभयान्वयी joins sentences; केवलप्रयोगी shows a feeling with !' } },
  { re: /वाक्प्रचार/, ex: { given: 'A **वाक्प्रचार** (a phrase with a special meaning).', find: 'What the phrase really means.', start: 'Don’t take the words literally. Think about when people say it.' } },
  { re: /अर्थ कोणता|या शब्दाचा अर्थ/, ex: { given: 'A word from the lesson.', find: 'Its meaning (अर्थ).', start: 'Look at the शब्दार्थ (word meanings) at the start of the Learn page.' } },
  { re: /अक्षरे जुळवून|अर्थपूर्ण शब्द/, ex: { given: 'Mixed-up letters.', find: 'The real word they make, using every letter once.', start: 'The word is in the poem. Try starting with each letter.' } },
  { re: /विशेषण/, ex: { given: 'A noun from the poem or lesson.', find: 'The describing word (विशेषण) used with it in the lesson.', start: 'Find the noun in the lesson and look at the word just before or after it.' } },
];

export function marathiExplain(q: Question): Explain | null {
  for (const p of PATTERNS) if (p.re.test(q.prompt)) return p.ex;
  if (q.type === 'tf') return { given: 'A sentence about the lesson.', find: 'Is it **बरोबर** (correct) or **चूक** (wrong)?', start: 'Find the part of the lesson it talks about and compare every word carefully.' };
  if (q.type === 'write') return { given: 'A question about the lesson.', find: 'A short answer in Marathi, written in your notebook.', start: 'Use the words of the question to start your answer. Find the lesson part in the Learn page.' };
  if (q.type === 'mcq' && /\?$/.test(q.prompt.trim())) return { given: 'A question about the lesson (कोण? काय? कोठे? केव्हा? किती?).', find: 'The one correct answer.', start: 'कोण = who, काय = what, कोठे = where, केव्हा = when, किती = how many, का = why.' };
  return null;
}

/** Recipe explanations — merged into GEN_EXPLAIN. */
export const MR_GEN_EXPLAIN: Record<string, Explain> = {
  'mrg-ling-pair': { given: 'A word for a male or female person or animal.', find: 'The same word in the other gender.', start: 'स्त्रीलिंगी = female (ती), पुल्लिंगी = male (तो).' },
  'mrg-ling-kind': { given: 'A naming word (नाम).', find: 'Its gender: पुल्लिंग, स्त्रीलिंग or नपुंसकलिंग.', start: 'Say it after तो, ती and ते. Which one sounds right?' },
  'mrg-ling-match': { given: 'Male words on the left, female words on the right.', find: 'Each male word’s female partner.', start: 'Do the ones you know first.' },
  'mrg-vachan-pl': { given: 'A word for ONE thing (एकवचन).', find: 'Its plural (अनेकवचन): the word for MANY.', start: 'Say "अनेक …" with each option.' },
  'mrg-vachan-sg': { given: 'A word for MANY things (अनेकवचन).', find: 'Its singular (एकवचन): the word for ONE.', start: 'Say "एक …" with each option.' },
  'mrg-vachan-which': { given: 'Four words.', find: 'The ONE that is plural (अनेकवचनी).', start: 'Three of them mean one thing. Which one means many?' },
  'mrg-vachan-match': { given: 'Singular words on the left, plural words on the right.', find: 'Each word’s plural.', start: 'Look at the start of each word: the plural starts the same way.' },
  'mrg-viru': { given: 'A word.', find: 'Its **opposite** (विरुद्धार्थी शब्द).', start: 'Think of the meaning in English and its opposite.' },
  'mrg-viru-tf': { given: 'A sentence saying two words are opposites.', find: 'Whether that is बरोबर (correct) or चूक (wrong).', start: 'Do the two words really mean opposite things?' },
  'mrg-viru-match': { given: 'Words on the left, opposites on the right (shuffled).', find: 'Each word’s opposite.', start: 'Many opposites add अ, अप, नि or परा at the start.' },
  'mrg-sama': { given: 'A word.', find: 'A word with the **same meaning** (समानार्थी शब्द).', start: 'Think of what it means in English, then find the match.' },
  'mrg-sama-match': { given: 'Words on the left and right with the same meanings (shuffled).', find: 'Each pair that means the same.', start: 'Think of the English meaning of each word.' },
  'mrg-viram-sym': { given: 'The name of a punctuation mark.', find: 'What the mark looks like.', start: 'पूर्ण = full (stop), प्रश्न = question, उद्गार = exclamation, स्वल्प = small (pause).' },
  'mrg-viram-name': { given: 'A punctuation mark.', find: 'Its Marathi name.', start: 'Think of where you use it: end of a sentence, a question, a feeling, a list…' },
  'mrg-viram-end': { given: 'A sentence without its last mark.', find: 'The right mark for the end: . or ? or !', start: 'Question → ?   Strong feeling → !   Ordinary sentence → .' },
  'mrg-jati': { given: 'A sentence with one word in **bold**.', find: 'Its part of speech: नाम, सर्वनाम, विशेषण or क्रियापद.', start: 'Name → नाम. Instead of a name → सर्वनाम. Describes → विशेषण. Action → क्रियापद.' },
  'mrg-avyay-ubh': { given: 'A sentence with a gap (……) between two parts.', find: 'The joining word (उभयान्वयी अव्यय) that fits.', start: 'Is the second part a result, a reason, a contrast or an extra?' },
  'mrg-avyay-keval': { given: 'A sentence that starts with a gap and !', find: 'The feeling word (केवलप्रयोगी अव्यय) that fits.', start: 'What is the feeling: praise, pity, shock, joy, dislike or "be quiet"?' },
  'mrg-avyay-kind': { given: 'Four अव्यये (words that never change).', find: 'The one of the type asked for.', start: 'शब्दयोगी: after a noun. उभयान्वयी: joins sentences. केवलप्रयोगी: feeling + !' },
  'mrg-vak': { given: 'A वाक्प्रचार (a phrase with a special meaning).', find: 'What it really means.', start: 'Don’t take the words literally. When would someone say this?' },
  'mrg-vu-right': { given: 'A वाक्प्रचार and three sentences that use it.', find: 'The ONE sentence that uses it correctly.', start: 'For each sentence ask: does the meaning fit? Is anything missing (like न, or …पासून)? Is the ending right?' },
  'mrg-vu-meaning': { given: 'A sentence with a वाक्प्रचार in it.', find: 'What the phrase means in this sentence.', start: 'Find the phrase first, then think what it means.' },
  'mrg-vu-tf': { given: 'A sentence that uses a वाक्प्रचार.', find: 'Is it used correctly — बरोबर or चूक?', start: 'Check the meaning, then check how the sentence is built.' },
  'mrg-vu-write': { given: 'A वाक्प्रचार.', find: 'Its meaning, and your own sentence using it (in your notebook).', start: 'Write the meaning. Then: who did it, to whom / about what, and change the ending to fit.' },
  'mrg-sh-pick': { given: 'Four ways of writing one word.', find: 'The one that is spelt correctly (शुद्ध).', start: 'Compare them letter by letter: मात्रा, उकार, वेलांटी, half letters.' },
  'mrg-sh-tf': { given: 'One word.', find: 'Is it spelt correctly — बरोबर or चूक?', start: 'Picture the word from your lessons and check each part.' },
  'mrg-sh-write': { given: 'Five hard words.', find: 'Write each one three times in your notebook.', start: 'Look, cover, write, check.' },
  'mrg-vak-match': { given: 'Phrases on the left and meanings on the right (shuffled).', find: 'The meaning of each phrase.', start: 'Do the ones from your lessons first.' },
};

export const MR_TOPIC_CONTEXT: Record<string, string> = {
  'mr7-l8': 'This question is about **पाठ ८ — शब्दांचे घर**, a poem that imagines words as a happy house.',
  'mr7-l9': 'This question is about **पाठ ९ — वाचनाचे वेड**: how Sonali’s mother made her love reading.',
  'mr7-l9n': 'This question is about the news report **वाचन प्रेरणा दिन** (page 35).',
  'mr7-l10': 'This question is about **पाठ १० — पंडिता रमाबाई**, who worked for women’s education.',
  'mr7-gr-ling': 'Grammar: **लिंग** (gender) — तो / ती / ते.',
  'mr7-gr-vachan': 'Grammar: **वचन** — one (एकवचन) or many (अनेकवचन).',
  'mr7-gr-viru': 'Grammar: **विरुद्धार्थी शब्द** — opposites.',
  'mr7-gr-sama': 'Grammar: **समानार्थी शब्द** — words with the same meaning.',
  'mr7-gr-viram': 'Grammar: **विरामचिन्हे** — punctuation marks.',
  'mr7-gr-jati': 'Grammar: **शब्दांच्या जाती** — noun, pronoun, adjective, verb.',
  'mr7-gr-avyay': 'Grammar: **अव्यये** — words that never change.',
  'mr7-gr-vak': 'Grammar: **वाक्प्रचार** — phrases with special meanings.',
  'mr7-gr-vakuse': 'Grammar: using a **वाक्प्रचार** correctly in a sentence.',
  'mr7-gr-shuddh': 'Grammar: **शुद्धलेखन** — spelling hard words correctly.',
};
