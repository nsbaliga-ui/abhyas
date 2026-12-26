import type { Card, Generator, LessonBlock } from '../../types';
import { mcq4, pickSome } from './kit';

// School-paper grammar, part 2:
// - वाक्प्रचार: "अर्थ लिहा आणि वाक्यात उपयोग करा" — using a phrase correctly in a sentence
// - शुद्धलेखन: choosing the correctly spelt word
// Words come from lessons 8–10 and the school's vyakaran sheet.

/** A phrase with sentences that use it well, and two that use it wrongly (with the reason). */
interface VakUse {
  p: string;
  m: string;
  en: string;
  good: [string, string];
  /** bad[0]: the meaning does not fit. bad[1]: the sentence is built wrongly. */
  bad: [string, string];
  why: [string, string];
}

export const VAK_USE: VakUse[] = [
  {
    p: 'प्रोत्साहन देणे', m: 'प्रेरणा देणे', en: 'to encourage',
    good: ['शिक्षकांनी मला चित्रकला स्पर्धेत भाग घेण्यासाठी प्रोत्साहन दिले.', 'बाबांनी मला पोहायला शिकण्यासाठी प्रोत्साहन दिले.'],
    bad: ['मी जेवणाला प्रोत्साहन दिले आणि झोपून गेलो.', 'तिनी मला प्रोत्साहन दिले.'],
    why: ['We encourage a PERSON to do something good. "Encouraging the food" makes no sense.', 'The word is **तिने**, not तिनी. Also say what she encouraged you to do.'],
  },
  {
    p: 'प्रबोधन करणे', m: 'उपदेश देणे', en: 'to teach people good ideas, to enlighten',
    good: ['पंडिता रमाबाईंनी स्त्रीशिक्षणाबद्दल समाजाचे प्रबोधन केले.', 'गाडगे महाराजांनी कीर्तनातून लोकांचे प्रबोधन केले.'],
    bad: ['मी दुकानातून एक प्रबोधन विकत घेतले.', 'मी चार तास प्रबोधन केले.'],
    why: ['प्रबोधन is not a thing you can buy. It means teaching people good ideas.', 'Say WHOSE प्रबोधन and about WHAT: "लोकांचे प्रबोधन केले", "समाजाचे प्रबोधन केले".'],
  },
  {
    p: 'शिफारस करणे', m: 'वशिला लावणे, सुचवणे', en: 'to recommend',
    good: ['मुख्याध्यापकांनी हुशार विद्यार्थ्याची शिष्यवृत्तीसाठी शिफारस केली.', 'मी मित्राला हे पुस्तक वाचण्याची शिफारस केली.'],
    bad: ['पाऊस पडल्यावर झाडांनी शिफारस केली.', 'मी माझे नवीन पेन ला शिफारस केले.'],
    why: ['Only a person can recommend someone or something. Trees cannot.', 'You recommend something TO someone: "मी मित्राला हे पेन घेण्याची शिफारस केली." शिफारस is feminine, so it is "केली", not "केले".'],
  },
  {
    p: 'आमूलाग्र बदल होणे', m: 'मोठ्या प्रमाणात बदल होणे, मुळापासून बदल होणे', en: 'to change completely',
    good: ['मोबाइलमुळे आपल्या जगण्यात आमूलाग्र बदल झाला.', 'पूर्वीच्या आणि आताच्या गाड्यांमध्ये आमूलाग्र बदल झाला आहे.'],
    bad: ['माझ्या पेन्सिलचे टोक थोडे झिजले, म्हणजे आमूलाग्र बदल झाला.', 'आता कार मध्ये आमूलाग्र.'],
    why: ['आमूलाग्र means a HUGE change, right from the roots. A pencil tip wearing a little is a tiny change.', 'The sentence is not finished. Write the whole phrase: "…आमूलाग्र बदल झाला आहे."'],
  },
  {
    p: 'पराङ्मुख होणे', m: 'पाठ फिरवणे', en: 'to turn away from',
    good: ['संकट आले तरी तो आपल्या कर्तव्यापासून पराङ्मुख झाला नाही.', 'अडचणी आल्या तरी रमाबाई आपल्या कामापासून पराङ्मुख झाल्या नाहीत.'],
    bad: ['मला तहान लागली, म्हणून मी पाणी पिऊन पराङ्मुख झालो.', 'ती मला पराङ्मुख होते.'],
    why: ['पराङ्मुख means turning your back on a duty, work or person. Drinking water has nothing to do with it.', 'Use "…पासून पराङ्मुख होणे": "ती अभ्यासापासून पराङ्मुख झाली."'],
  },
  {
    p: 'मन वळवणे', m: 'समजावणे, तयार करणे', en: 'to persuade, to win someone over',
    good: ['आजीने दवाखान्यात जावे म्हणून आम्ही तिचे मन वळवले.', 'ताईने गणिताचा अभ्यास करायला माझे मन वळवले.'],
    bad: ['पतंग उडवताना मी दोरीचे मन वळवले.', 'तिनी मला गणित मन वळवणे.'],
    why: ['We persuade a PERSON (we change their मन). A string has no मन.', 'Say WHOSE मन: "ताईने गणिताचा अभ्यास करायला **माझे मन वळवले**." Also: तिने, not तिनी.'],
  },
  {
    p: 'नवल वाटणे', m: 'आश्चर्य वाटणे', en: 'to be surprised',
    good: ['इतका मोठा हत्ती पाहून मला नवल वाटले.', 'तिचे नवीन पेन बघून मला नवल वाटले.'],
    bad: ['रोज सकाळी सूर्य उगवतो, याचे मला खूप नवल वाटले.', 'तिचा पेन बघून मी नावल वाटले.'],
    why: ['नवल is for something unexpected or unusual, not for something that happens every day.', 'Say "**मला** नवल वाटले" (not "मी"). The word is नवल, not नावल. And पेन is neuter: "ते पेन" → "तिचे पेन".'],
  },
  {
    p: 'आनंद गगनात न मावणे', m: 'खूप आनंद होणे', en: 'to be overjoyed',
    good: ['परीक्षेत पहिला क्रमांक आला, तेव्हा माझा आनंद गगनात मावेनासा झाला.', 'मामा परदेशातून आले, तेव्हा आमचा आनंद गगनात मावेना.'],
    bad: ['मला शिक्षा झाली, तेव्हा माझा आनंद गगनात मावेनासा झाला.', 'पहिला क्रमांक आला, तेव्हा माझा आनंद गगनात मावला.'],
    why: ['This phrase is for great JOY. Being punished does not make anyone overjoyed.', 'The **न** is missing! Without न the meaning turns upside down (the joy is small enough to fit). Always: मावेना / मावेनासा झाला.'],
  },
  {
    p: 'वंचित ठेवणे', m: 'दूर ठेवणे', en: 'to keep someone deprived of something',
    good: ['पूर्वी अनेक मुलींना शिक्षणापासून वंचित ठेवले जात असे.', 'गरिबीमुळे कोणत्याही मुलाला शिक्षणापासून वंचित ठेवू नये.'],
    bad: ['आईने मला लाडूपासून वंचित ठेवले, म्हणून मी दोन लाडू खाल्ले.', 'मी निलाला वंचित ठेवले.'],
    why: ['If you were kept away from the laddoos, you could not eat two of them!', 'Say FROM WHAT: "…ला **…पासून** वंचित ठेवले", for example "खेळापासून वंचित ठेवले".'],
  },
  {
    p: 'उत्कंठा लागणे', m: 'उत्सुकता लागणे', en: 'to be eager to know what happens',
    good: ['निकाल काय लागेल, याची मला उत्कंठा लागली होती.', 'गोष्टीचा शेवट काय होतो, याची सर्वांना उत्कंठा लागली.'],
    bad: ['गोष्ट संपली आणि शेवट कळला, म्हणून मला शेवटाची उत्कंठा लागली.', 'ती बघताना मला उत्कंठा लागले.'],
    why: ['उत्कंठा is eagerness to know what comes NEXT. Once you know the end, there is nothing left to wait for.', 'उत्कंठा is feminine, so "उत्कंठा **लागली**". Also say what you were eager about: "…याची उत्कंठा लागली".'],
  },
  {
    p: 'हातभार लावणे', m: 'मदत करणे', en: 'to lend a hand',
    good: ['गावातील सर्वांनी शाळा बांधायला हातभार लावला.', 'मी आईला स्वयंपाकात हातभार लावते.'],
    bad: ['त्याने काहीच मदत केली नाही, म्हणजे त्याने खूप हातभार लावला.', 'मी हातभार लावणे केले.'],
    why: ['हातभार लावणे means helping. Doing nothing is the opposite.', 'Change the ending to fit: "मी हातभार **लावला** / लावते". Don’t write "लावणे केले".'],
  },
  {
    p: 'कौतुक करणे', m: 'प्रशंसा करणे', en: 'to praise',
    good: ['माझे सुंदर अक्षर पाहून बाईंनी माझे कौतुक केले.', 'सामना जिंकल्यावर सर्वांनी संघाचे कौतुक केले.'],
    bad: ['मी चूक केली, म्हणून बाईंनी रागावून माझे कौतुक केले.', 'बाईंनी मला कौतुक केली.'],
    why: ['We praise good work. Nobody praises a mistake while angry.', 'Say "बाईंनी **माझे** कौतुक **केले**" — कौतुक is neuter, so केले.'],
  },
  {
    p: 'सफल होणे', m: 'यशस्वी होणे', en: 'to succeed',
    good: ['खूप सराव केल्यामुळे ती स्पर्धेत सफल झाली.', 'रमाबाईंचे प्रयत्न सफल झाले.'],
    bad: ['तो परीक्षेत नापास झाला, म्हणजे तो सफल झाला.', 'मी सफल होणे झाले.'],
    why: ['सफल means succeeded. Failing is the opposite.', 'Change the ending: "मी सफल **झाले**".'],
  },
  {
    p: 'अट घालणे', m: 'शर्त ठेवणे', en: 'to set a condition',
    good: ['आईने अट घातली की आधी गृहपाठ, मग खेळ.', 'शिष्यवृत्ती देताना त्यांनी एक अट घातली.'],
    bad: ['मी बादलीत अट घातली आणि ती पाण्यात बुडाली.', 'आईने मला अट घातले.'],
    why: ['अट is a condition, not an object you can drop in a bucket.', 'अट is feminine: "आईने अट **घातली**".'],
  },
  {
    p: 'कान देऊन ऐकणे', m: 'लक्षपूर्वक ऐकणे', en: 'to listen carefully',
    good: ['वर्गात सगळ्यांनी बाईंचे बोलणे कान देऊन ऐकले.', 'आजीची गोष्ट आम्ही कान देऊन ऐकली.'],
    bad: ['तो दुसरीकडे बघत गप्पा मारत होता, म्हणजे तो कान देऊन ऐकत होता.', 'मी कान देणे ऐकले.'],
    why: ['Listening carefully means giving full attention, not chatting.', 'Write the phrase as it is: "मी कान **देऊन** ऐकले".'],
  },
];

/** [correct word, wrong spellings, English] — wrong spellings are never valid forms. */
export const SHUDDH: [string, string[], string][] = [
  ['प्रोत्साहन', ['प्रोतसाहन', 'प्रोत्सहान', 'प्रोस्ताहन'], 'encouragement'],
  ['प्रबोधन', ['प्रबोधान', 'प्रबौधन', 'परबोधन'], 'teaching people good ideas'],
  ['पराङ्मुख', ['परागमुख', 'पराङमूख', 'पारंगमुख'], 'turned away'],
  ['उत्कंठा', ['उत्कठां', 'उतकंठा', 'उत्कंटा'], 'eagerness'],
  ['आमूलाग्र', ['आमुलाग्र', 'अमूलाग्र', 'आमूलग्र'], 'complete, from the roots'],
  ['शिफारस', ['शिफारीस', 'शीफारस', 'शिपारस'], 'recommendation'],
  ['वंचित', ['वंचीत', 'वचिंत', 'वंचिथ'], 'deprived'],
  ['गृहिणी', ['ग्रहिणी', 'गृहीणी', 'गृहिनी'], 'housewife'],
  ['गृहस्थ', ['ग्रहस्थ', 'गृहस्त', 'गुहस्थ'], 'gentleman, householder'],
  ['मृत्यू', ['म्रुत्यू', 'मुत्यू', 'मृत्त्यू'], 'death'],
  ['गैरसोय', ['गेरसोय', 'गैरसौय', 'घैरसोय'], 'inconvenience'],
  ['निश्चय', ['नीश्चय', 'निश्चाय', 'निस्चय'], 'firm decision'],
  ['अनिश्चय', ['अनीश्चय', 'अनिश्चाय', 'अनिस्चय'], 'indecision'],
  ['विद्वान', ['विदवान', 'विद्वाण', 'वीद्वान'], 'learned person'],
  ['आयुष्य', ['आयुश्य', 'आयूष्य', 'अयुष्य'], 'life'],
  ['ग्रंथालय', ['ग्रंथलय', 'ग्रथांलय', 'ग्रंतालय'], 'library'],
  ['रुग्णालय', ['रूग्णालय', 'रुग्नालय', 'रुग्णलय'], 'hospital'],
  ['वाचनालय', ['वाचनलय', 'वाचानालय', 'वाचनालाय'], 'library, reading room'],
  ['प्रशंसा', ['प्रशांसा', 'प्रंशसा', 'प्रशंशा'], 'praise'],
  ['भाषांतर', ['भाषातंर', 'भाशांतर', 'भाषांथर'], 'translation'],
  ['आश्चर्य', ['आश्र्चय', 'आशचर्य', 'आश्चर्या'], 'surprise'],
  ['उत्सुकता', ['उस्तुकता', 'उत्सूकता', 'उत्सुक्ता'], 'curiosity'],
  ['कौतुक', ['कोतुक', 'कौतूक', 'कौतुख'], 'praise'],
  ['पुत्री', ['पुत्रि', 'पूत्री', 'पुतरी'], 'daughter'],
  ['इस्पितळ', ['इस्पीतळ', 'ईस्पितळ', 'इसपितळ'], 'hospital'],
  ['अनुवाद', ['अनूवाद', 'अनुवाध', 'अनुवत'], 'translation'],
  ['व्याख्यान', ['वाख्यान', 'व्यख्यान', 'व्याखान'], 'lecture'],
  ['स्वावलंबी', ['स्वावलंबि', 'स्वालंबी', 'स्वावलबीं'], 'self-reliant'],
  ['प्रसिद्धी', ['प्रसीद्धी', 'प्रसिद्दी', 'परसिद्धी'], 'fame'],
  ['समानार्थी', ['समानार्थि', 'समनार्थी', 'समानर्थी'], 'same meaning'],
  ['वाक्प्रचार', ['वाक्यप्रचार', 'वाकप्रचार', 'वाक्प्रचर'], 'phrase'],
  ['शिष्यवृत्ती', ['शिश्यवृत्ती', 'शिष्यवृती', 'शिष्यव्रुत्ती'], 'scholarship'],
  ['प्रेरणा', ['प्रेरना', 'प्रेर्णा', 'परेरणा'], 'inspiration'],
  ['भगिनी', ['भगीनी', 'भगिणी', 'भगिनि'], 'sister'],
];

const G = (id: string, topicId: string, level: 1 | 2 | 3, make: Generator['make'], notebook = false): Generator => ({ id, topicId, level, make, ...(notebook ? { notebook } : {}) });
const T_USE = 'mr7-gr-vakuse';
const T_SH = 'mr7-gr-shuddh';

export const generators2: Generator[] = [
  // वाक्प्रचार — वाक्यात उपयोग
  G('mrg-vu-right', T_USE, 1, (r) => {
    const v = r.pick(VAK_USE);
    const good = r.pick(v.good);
    return mcq4(`खालीलपैकी कोणत्या वाक्यात "${v.p}" या वाक्प्रचाराचा **योग्य** उपयोग केला आहे?`, good, [...v.bad],
      [`${v.p} = ${v.m} (${v.en}).`, 'Read each sentence. Does the meaning make sense? Is the sentence built properly?'],
      [`योग्य वाक्य: **${good}**`, `"${v.bad[0]}" — ${v.why[0]}`, `"${v.bad[1]}" — ${v.why[1]}`]);
  }),
  G('mrg-vu-meaning', T_USE, 1, (r) => {
    const v = r.pick(VAK_USE);
    const s = r.pick(v.good);
    const wrong = pickSome(r, VAK_USE.filter((x) => x !== v), 3).map((x) => x.m);
    return mcq4(`या वाक्यात आलेल्या वाक्प्रचाराचा अर्थ कोणता?\n**${s}**`, v.m, wrong,
      [`The वाक्प्रचार here is "${v.p}".`, `In English: ${v.en}.`],
      [`वाक्प्रचार: **${v.p}**`, `अर्थ: **${v.m}** (${v.en})`]);
  }),
  G('mrg-vu-tf', T_USE, 2, (r) => {
    const v = r.pick(VAK_USE);
    const truth = r.next() < 0.45;
    const bi = r.next() < 0.5 ? 0 : 1;
    const s = truth ? r.pick(v.good) : v.bad[bi];
    return {
      type: 'tf', answer: truth,
      prompt: `या वाक्यात "${v.p}" या वाक्प्रचाराचा उपयोग बरोबर केला आहे.\n**${s}**`,
      hints: [`${v.p} = ${v.m} (${v.en}).`, 'Check two things: does the meaning fit, and is the sentence built properly?'],
      solution: truth
        ? ['बरोबर. वाक्याचा अर्थ जुळतो आणि वाक्य नीट लिहिले आहे.', `${v.p} = ${v.m}`]
        : ['चूक.', v.why[bi], `योग्य वाक्य: ${v.good[0]}`],
    };
  }),
  G('mrg-vu-write', T_USE, 2, (r) => {
    const v = r.pick(VAK_USE);
    return {
      type: 'write',
      prompt: `खालील वाक्प्रचाराचा अर्थ लिहा आणि तो वाक्यात उपयोग करा.\n**${v.p}**`,
      model: `अर्थ: ${v.m}.\nवाक्य: ${v.good[0]}\nआणखी एक वाक्य: ${v.good[1]}`,
      modelEn: `Meaning: ${v.en}. Your sentence can be different — check that the meaning fits and the ending matches the sentence.`,
      hints: ['First write the meaning.', 'Then make a sentence about your own life. Change the ending to fit: करणे → केले / केली, वाटणे → वाटले.', v.p.includes(' न ') ? 'Keep the न in this phrase!' : 'Say WHO did it and to WHOM / about WHAT.'],
      solution: [],
    };
  }, true),

  // शुद्धलेखन
  G('mrg-sh-pick', T_SH, 1, (r) => {
    const [w, wrong, en] = r.pick(SHUDDH);
    return mcq4('खालीलपैकी **शुद्ध** (बरोबर लिहिलेला) शब्द कोणता?', w, wrong,
      [`The word means: ${en}.`, 'Look carefully at each मात्रा, उकार, वेलांटी and the half letters.'],
      [`शुद्ध शब्द: **${w}**`, `${en}`]);
  }),
  G('mrg-sh-tf', T_SH, 1, (r) => {
    const [w, wrong, en] = r.pick(SHUDDH);
    const truth = r.next() < 0.45;
    const shown = truth ? w : r.pick(wrong);
    return {
      type: 'tf', answer: truth,
      prompt: `हा शब्द शुद्ध लिहिला आहे: **${shown}**`,
      hints: [`The word means: ${en}.`, 'Check the मात्रा, उकार, वेलांटी and half letters one by one.'],
      solution: truth ? [`बरोबर. **${w}** हा शुद्ध शब्द आहे.`] : [`चूक. शुद्ध शब्द: **${w}**`, `"${shown}" मध्ये चूक आहे.`],
    };
  }),
  G('mrg-sh-write', T_SH, 2, (r) => {
    const rows = pickSome(r, SHUDDH, 5);
    return {
      type: 'write',
      prompt: `हे शब्द नीट बघा आणि वहीत तीन-तीन वेळा शुद्ध लिहा:\n**${rows.map((x) => x[0]).join(', ')}**`,
      model: rows.map((x) => x[0]).join(', '),
      modelEn: rows.map((x) => `${x[0]} = ${x[2]}`).join('; '),
      hints: ['Cover the words and write them from memory the third time.'],
      solution: [],
    };
  }, true),
];

const ex = (title: string, problem: string, steps: string[]): LessonBlock => ({ type: 'example', title, problem, steps });

export const lessons2: Record<string, LessonBlock[]> = {
  [T_USE]: [
    { type: 'bi', title: 'वाक्यात उपयोग — Using a वाक्प्रचार in a sentence', mr: 'परीक्षेत प्रश्न असतो: **"अर्थ लिहा आणि वाक्यात उपयोग करा."** अर्थ लिहिणे सोपे आहे; वाक्य **अर्थाला जुळणारे** आणि **नीट रचलेले** असले पाहिजे.', en: 'The exam asks for the **meaning** AND **a sentence**. The sentence must (1) fit the meaning and (2) be built properly.' },
    { type: 'tip', text: '**Four rules for a good sentence**\n1. **Who** did it? (मी, ताई, बाईंनी…)\n2. **To whom / about what?** (…चे मन वळवले, …पासून वंचित ठेवले, …ची शिफारस केली)\n3. **Change the ending** to fit: करणे → केले / केली, वाटणे → वाटले, होणे → झाला / झाली. Never write "…णे केले".\n4. **Keep every word** of the phrase — especially the **न** in "आनंद गगनात **न** मावणे".' },
    ...VAK_USE.map((v) => ex(v.p, `अर्थ: ${v.m} (${v.en})`, [`✔ ${v.good[0]}`, `✔ ${v.good[1]}`, `✘ ${v.bad[1]} — ${v.why[1]}`])),
    { type: 'mistake', text: '**Common mistakes**\n- **तिने**, not "तिनी"\n- "आनंद गगनात मावला" ✘ → "आनंद गगनात **मावेनासा झाला**" ✔ (keep the न)\n- "मी नवल वाटले" ✘ → "**मला** नवल वाटले" ✔\n- "ती मला पराङ्मुख होते" ✘ → "ती अभ्यासा**पासून** पराङ्मुख झाली" ✔\n- पेन is neuter: "ते पेन", "तिचे पेन" (not "तिचा पेन")' },
  ],
  [T_SH]: [
    { type: 'bi', title: 'शुद्धलेखन — Spelling', mr: 'एक मात्रा, उकार किंवा वेलांटी चुकली तरी **गुण कापले जातात**. कठीण शब्द नीट बघून पुन्हा पुन्हा लिहा.', en: 'One wrong मात्रा, उकार or वेलांटी loses marks. Look carefully at hard words and write them again and again.' },
    { type: 'tip', text: '**Watch these parts**\n- **ृ** (गृहिणी, मृत्यू) — not "ग्र", not "म्रु"\n- **half letters**: प्रो**त्सा**हन, उ**त्कं**ठा, वि**द्वा**न, आ**श्च**र्य, वा**क्प्र**चार (no य!)\n- **long ू**: आमूलाग्र, मृत्यू · **short ु**: रुग्णालय, कौतुक, उत्सुकता\n- **ण**: गृहिणी, रुग्णालय, प्रेरणा' },
    { type: 'vocab', title: 'शुद्ध शब्द', words: SHUDDH.map(([w, , en]) => ({ mr: w, en })) },
    { type: 'mistake', text: 'Common slips: "ग्रहिणी" ✘ → **गृहिणी** ✔ · "वाक्यप्रचार" ✘ → **वाक्प्रचार** ✔ · "रूग्णालय" ✘ → **रुग्णालय** ✔ · "आमुलाग्र" ✘ → **आमूलाग्र** ✔' },
  ],
};

export const cards2: Card[] = [
  { front: 'आनंद गगनात न मावणे — वाक्य', back: 'पहिला क्रमांक आला, तेव्हा माझा आनंद गगनात **मावेनासा झाला**. (न विसरू नका!)' },
  { front: 'वाक्यात उपयोग — चार नियम', back: 'कोणी? · कोणाला / कशाचे? · शेवट बदला (केले / वाटले / झाले) · न विसरू नका' },
  { front: '…पासून लागणारे वाक्प्रचार', back: '…पासून **पराङ्मुख होणे** · …पासून **वंचित ठेवणे**' },
  { front: 'तिनी की तिने?', back: '**तिने** ✔' },
  { front: 'गृहिणी / मृत्यू / वाक्प्रचार', back: '**ृ** = गृ, मृ · वाक्प्रचार मध्ये **य** नाही' },
];
