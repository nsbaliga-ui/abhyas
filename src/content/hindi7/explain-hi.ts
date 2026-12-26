// The explanations are registered when each recipe is built, so load the chapters first.
import './ch5';
import './ch7';

export { HI_GEN_EXPLAIN } from './kit';

/** One line on what each topic's questions are about, shown in "What is this question asking?". */
export const HI_TOPIC_CONTEXT: Record<string, string> = {
  'hi7-c5-1': 'यह प्रश्न कहानी **"नहीं होना बीमार"** की घटनाओं और पात्रों (characters) के बारे में है।',
  'hi7-c5-2': 'यह प्रश्न कहानी के **कठिन शब्दों के अर्थ** के बारे में है।',
  'hi7-c5-3': 'यह प्रश्न बच्चे के **भाव (feelings)**, उसकी **समस्या और समाधान** और कहानी की सीख के बारे में है।',
  'hi7-c5-4': 'यह प्रश्न लेखक के **लिखने के खास ढंग** के बारे में है: चित्रात्मक भाषा, हास्य और खास शब्द।',
  'hi7-c5-5': 'यह प्रश्न **विराम चिह्नों** (punctuation marks) के बारे में है।',
  'hi7-c5-6': 'यह प्रश्न **खाने-पीने की चीज़ों** और पहेलियों के बारे में है।',
  'hi7-c7-1': 'यह प्रश्न कविता **"वर्षा-बहार"** के अर्थ और भाव के बारे में है।',
  'hi7-c7-2': 'यह प्रश्न कविता के **शब्दों के अर्थ** और **पर्यायवाची** (same-meaning words) के बारे में है।',
  'hi7-c7-3': 'यह प्रश्न **विशेषण** (describing word) और **विशेष्य** (the word it describes) के बारे में है।',
  'hi7-c7-4': 'यह प्रश्न भारत की **छह ऋतुओं** (seasons) के बारे में है।',
  'hi7-c7-5': 'यह प्रश्न कविता की **पंक्तियों के अर्थ** और उन पर सोचने के बारे में है।',
};
