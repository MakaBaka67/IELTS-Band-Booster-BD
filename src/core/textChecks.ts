/**
 * Automatic checks on a Writing answer. These measure things a program can
 * count reliably (length, paragraphs, repetition, linking words). They do not
 * judge ideas or grammar, so they never produce a band on their own.
 */

export type WritingTask = 'task1' | 'task2';

export const MIN_WORDS: Record<WritingTask, number> = { task1: 150, task2: 250 };

const LINKERS = [
  'however', 'moreover', 'furthermore', 'in addition', 'therefore', 'consequently', 'as a result',
  'for example', 'for instance', 'in contrast', 'on the other hand', 'whereas', 'although', 'while',
  'nevertheless', 'nonetheless', 'similarly', 'likewise', 'in conclusion', 'to sum up', 'overall',
  'firstly', 'secondly', 'finally', 'because', 'since', 'thus', 'hence', 'despite', 'in spite of',
  'meanwhile', 'subsequently', 'by contrast', 'that said', 'as a consequence', 'in particular',
];

const STOPWORDS = new Set(
  ('a an the and or but if of to in on at by for with from as is are was were be been being this that these those it its ' +
    'they them their there here we our you your i my me he she his her not no do does did have has had can could would ' +
    'should will may might must so than then also more most such very into about which who whom what when where why how ' +
    'all any some many much one two other each both only own same too just over under up down out off again further once')
    .split(/\s+/),
);

export interface FlaggedWord {
  word: string;
  count: number;
}

export interface WritingChecks {
  words: number;
  minWords: number;
  paragraphs: number;
  sentences: number;
  averageSentenceLength: number;
  longestSentenceWords: number;
  linkersUsed: string[];
  overusedWords: FlaggedWord[];
  contractions: number;
  /** Plain-language notes, most important first. */
  notes: string[];
}

export function countWords(text: string): number {
  const matches = text.trim().match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g);
  return matches ? matches.length : 0;
}

export function analyzeWriting(text: string, task: WritingTask): WritingChecks {
  const clean = text.replace(/\r\n/g, '\n').trim();
  const words = countWords(clean);
  const minWords = MIN_WORDS[task];
  const paragraphs = clean ? clean.split(/\n\s*\n+/).filter((p) => p.trim().length > 0).length : 0;
  const sentenceList = clean.split(/(?<=[.!?])\s+/).map((s) => s.trim()).filter((s) => countWords(s) > 0);
  const sentences = sentenceList.length;
  const lengths = sentenceList.map(countWords);
  const averageSentenceLength = sentences ? Math.round((words / sentences) * 10) / 10 : 0;
  const longestSentenceWords = lengths.length ? Math.max(...lengths) : 0;

  const lower = ` ${clean.toLowerCase().replace(/\s+/g, ' ')} `;
  const linkersUsed = LINKERS.filter((l) => new RegExp(`[^a-z]${l.replace(/ /g, '\\s')}[^a-z]`).test(lower));

  const counts = new Map<string, number>();
  for (const w of clean.toLowerCase().match(/[a-z]+(?:'[a-z]+)?/g) ?? []) {
    if (w.length < 4 || STOPWORDS.has(w)) continue;
    counts.set(w, (counts.get(w) ?? 0) + 1);
  }
  const repeatLimit = Math.max(4, Math.round(words / 60));
  const overusedWords = [...counts.entries()]
    .filter(([, c]) => c > repeatLimit)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([word, count]) => ({ word, count }));

  const contractions = (clean.match(/\b[A-Za-z]+(?:n't|'re|'ve|'ll|'d|'m)\b/gi) ?? []).length;

  const notes: string[] = [];
  if (words < minWords) {
    notes.push(`You wrote ${words} words. Write at least ${minWords}; answers under the minimum lose marks.`);
  }
  if (task === 'task2' && paragraphs > 0 && paragraphs < 4) {
    notes.push(`Only ${paragraphs} paragraph${paragraphs === 1 ? '' : 's'}. Most clear essays have an introduction, two or three body paragraphs and a conclusion.`);
  }
  if (task === 'task1' && paragraphs > 0 && paragraphs < 3) {
    notes.push('Split the report into an introduction, an overview and detail paragraphs.');
  }
  if (longestSentenceWords > 45) {
    notes.push(`One sentence runs to ${longestSentenceWords} words. Check it is not two sentences joined by a comma.`);
  }
  if (sentences > 0 && averageSentenceLength < 11) {
    notes.push('Your sentences are quite short on average. Join some ideas with "which", "although" or "because" to show range.');
  }
  if (linkersUsed.length < 3 && words > 80) {
    notes.push('Few linking words found. Add some to show how ideas connect, but do not start every sentence with one.');
  }
  if (overusedWords.length > 0) {
    notes.push(`Repeated words: ${overusedWords.map((w) => `"${w.word}" (${w.count})`).join(', ')}. Try synonyms or reference words like "this".`);
  }
  if (contractions > 0) {
    notes.push(`${contractions} contraction${contractions === 1 ? '' : 's'} (like "don't"). Academic writing usually spells them out.`);
  }
  if (notes.length === 0 && words > 0) {
    notes.push('No problems a program can spot. Run the self-check to judge ideas, vocabulary and grammar.');
  }

  return { words, minWords, paragraphs, sentences, averageSentenceLength, longestSentenceWords, linkersUsed, overusedWords, contractions, notes };
}
