import type { Topic, Unit } from '../../types';

// मल्हार, कक्षा 7 (NCERT, 2025). Only the chapters she is studying now are listed; add more here as she reaches them.
// Official chapter PDFs: https://ncert.nic.in/textbook/pdf/ghml105.pdf (05, 07 …); ghml1ps.pdf = contents.
export const HI_BOOK_TITLE = 'मल्हार — कक्षा 7 (NCERT)';

const chapter = (number: number, title: string, strand: string, pages: string, topics: string[]): Unit => ({
  id: `hi7-c${number}`,
  subject: 'hindi',
  kind: 'chapter',
  number,
  title,
  strand,
  pages,
  topics: topics.map((t, i): Topic => ({ id: `hi7-c${number}-${i + 1}`, code: `${number}.${i + 1}`, title: t })),
});

export const HI_UNITS: Unit[] = [
  chapter(5, 'नहीं होना बीमार (कहानी)', 'स्वयं प्रकाश', '57–72', [
    'कहानी को समझें',
    'शब्दार्थ',
    'सोच-विचार और भाव',
    'लेखन के अनोखे तरीके',
    'विराम चिह्न',
    'खान-पान पहेलियाँ',
  ]),
  chapter(7, 'वर्षा-बहार (कविता)', 'मुकुटधर पाण्डेय', '83–95', [
    'कविता का भावार्थ',
    'शब्दार्थ और पर्यायवाची',
    'विशेषण और विशेष्य',
    'ऋतुएँ',
    'पंक्तियों का मिलान और सोच-विचार',
  ]),
];
