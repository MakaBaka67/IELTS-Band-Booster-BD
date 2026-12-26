/**
 * Common mistakes by first language, with a fix and a short practice.
 *
 * Bangla (Bengali) is the first set. To add your language, copy the shape
 * below, write your own examples (never copy from books or test papers) and
 * open a pull request.
 */

export type TipArea = 'grammar' | 'vocabulary' | 'pronunciation' | 'writing' | 'speaking';

export interface LanguageTip {
  id: string;
  area: TipArea;
  title: string;
  /** Why speakers of this language make the mistake, in one or two sentences. */
  why: string;
  wrong: string;
  right: string;
  practice: string;
}

export interface LanguageTipSet {
  code: string;
  /** Name of the language in English. */
  name: string;
  /** Name of the language in the language itself. */
  nativeName: string;
  tips: LanguageTip[];
}

export const LANGUAGE_TIPS: LanguageTipSet[] = [
  {
    code: 'bn',
    name: 'Bangla',
    nativeName: 'বাংলা',
    tips: [
      {
        id: 'bn-articles',
        area: 'grammar',
        title: 'Missing "a", "an" and "the"',
        why: 'Bangla has no articles, so they are easy to forget. Examiners notice missing articles in almost every sentence.',
        wrong: 'Government should build hospital in every district.',
        right: 'The government should build a hospital in every district.',
        practice: 'Take your last essay and circle every singular countable noun. Each one needs a, an, the, or a word like "my" or "this" in front.',
      },
      {
        id: 'bn-plural-numbers',
        area: 'grammar',
        title: 'No plural after a number',
        why: 'In Bangla the number does the work (তিনটি বই), so the noun does not change. In English it must.',
        wrong: 'There are three main reason for this.',
        right: 'There are three main reasons for this.',
        practice: 'In Listening answers and Writing, check every noun after a number, "many", "several" or "a few" ends in -s or is an irregular plural.',
      },
      {
        id: 'bn-he-she',
        area: 'speaking',
        title: 'Mixing up "he" and "she"',
        why: 'Bangla uses সে and তিনি for everyone, so the brain does not track gender while speaking fast.',
        wrong: 'My sister is a doctor. He works in Dhaka.',
        right: 'My sister is a doctor. She works in Dhaka.',
        practice: 'Record a two-minute talk about a family member and count every he/she/his/her. Repeat until there are no slips.',
      },
      {
        id: 'bn-missing-be',
        area: 'grammar',
        title: 'Dropping "is", "am" and "are"',
        why: 'Bangla says আমি ছাত্র ("I student") with no verb, so the English verb "be" often disappears.',
        wrong: 'My hometown very green and peaceful.',
        right: 'My hometown is very green and peaceful.',
        practice: 'Describe your room in ten short sentences out loud. Every sentence needs a verb.',
      },
      {
        id: 'bn-since',
        area: 'grammar',
        title: '"I am living here since..."',
        why: 'Bangla uses the present tense for something that started in the past and still goes on. English uses the present perfect.',
        wrong: 'I am studying English since 2020.',
        right: 'I have been studying English since 2020.',
        practice: 'Write five true sentences about yourself with "since" or "for" and check each uses have/has.',
      },
      {
        id: 'bn-indirect-question',
        area: 'writing',
        title: 'Question word order inside a sentence',
        why: 'Translating directly keeps the question order. Inside a statement, English uses normal word order.',
        wrong: 'Many people wonder why is education so expensive.',
        right: 'Many people wonder why education is so expensive.',
        practice: 'Turn five questions into sentences starting with "I wonder..." or "It is unclear...".',
      },
      {
        id: 'bn-local-english',
        area: 'vocabulary',
        title: 'Local English expressions',
        why: 'Phrases used every day in Bangladesh and India are not used everywhere, so they can read as mistakes.',
        wrong: 'The meeting was preponed and my cousin brother could not come.',
        right: 'The meeting was brought forward and my cousin could not come.',
        practice: 'Keep a list of local phrases you use (prepone, cousin brother, out of station, do the needful) with an international alternative next to each.',
      },
      {
        id: 'bn-sounds',
        area: 'pronunciation',
        title: 'v/bh, z/j, s/sh and f/ph sounds',
        why: 'Some English sounds do not exist in Bangla, so they get replaced with the closest Bangla sound.',
        wrong: '"bhery" for very, "jero" for zero, "shee" for see, "phood" for food',
        right: 'very, zero, see, food: top teeth on the lower lip for v and f, a buzzing s for z',
        practice: 'Practise pairs slowly, then in sentences: vest/best, zoo/Jew, see/she, fan/pan. Record and compare with a dictionary audio clip.',
      },
      {
        id: 'bn-word-stress',
        area: 'pronunciation',
        title: 'Stress on the first syllable every time',
        why: 'Bangla words usually stress the first syllable. English stress moves, and wrong stress makes words hard to recognise.',
        wrong: 'PHOtography, DEvelopment, Economic',
        right: 'phoTOgraphy, deVElopment, ecoNOMic',
        practice: 'Look up the stress of ten topic words you use often and say each one in a sentence three times.',
      },
      {
        id: 'bn-long-sentences',
        area: 'writing',
        title: 'Very long sentences joined with commas',
        why: 'Long Bangla sentences translate into English sentences that run on without a full stop.',
        wrong: 'Technology is improving, people are using phones, they are not reading books, this is a problem.',
        right: 'Technology is improving and people use their phones more. As a result, many read fewer books, which is a problem.',
        practice: 'Read your essay aloud. Wherever you take a breath, check there is a full stop or a linking word, not just a comma.',
      },
      {
        id: 'bn-translate-in-head',
        area: 'speaking',
        title: 'Thinking in Bangla, then translating',
        why: 'Building the answer in Bangla first causes long pauses, and fluency is a quarter of the Speaking score.',
        wrong: 'Long silence, then a word-for-word sentence.',
        right: 'Start with a short English phrase you know ("That\'s a good question. I think...") while you plan.',
        practice: 'Each day, describe what you see around you in English for two minutes without stopping, even with mistakes.',
      },
    ],
  },
];

export function tipsForLanguage(code: string): LanguageTipSet | undefined {
  return LANGUAGE_TIPS.find((set) => set.code === code);
}
