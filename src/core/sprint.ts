/**
 * Answer checking for the Sprint Guide practice drills.
 *
 * Pure functions with no dependencies, so they run in Node tests and in the
 * browser. Spelling counts in IELTS Listening and Reading, so the checks
 * forgive spaces and capital letters but never spelling.
 */

export const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
] as const;

export type AnswerKind = 'text' | 'digits' | 'number' | 'price' | 'date';

/** Lower case, trimmed, inner spaces collapsed. */
export function normaliseText(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, ' ');
}

/**
 * Turns "23 March", "23rd March", "March 23" or "the 23rd of march" into
 * "23 March". The month must be spelled correctly, because spelling counts.
 * Returns null when no day and month can be found.
 */
export function normaliseDate(value: string): string | null {
  const text = value.trim().toLowerCase().replace(/(\d+)(st|nd|rd|th)\b/g, '$1');
  const day = text.match(/\b(\d{1,2})\b/);
  const month = MONTHS.find((m) => new RegExp(`\\b${m.toLowerCase()}\\b`).test(text));
  if (!day || !month) return null;
  const d = Number(day[1]);
  if (d < 1 || d > 31) return null;
  return `${d} ${month}`;
}

/** Parses "£12.50", "12.5" or "12" into a number, or NaN. */
export function parsePrice(value: string): number {
  const cleaned = value.replace(/[£$€৳\s,]/g, '');
  if (!/^\d+(\.\d{1,2})?$/.test(cleaned)) return Number.NaN;
  return Number(cleaned);
}

/** True when a student's answer matches the expected one for this kind. */
export function checkAnswer(kind: AnswerKind, given: string, expected: string): boolean {
  if (!given.trim()) return false;
  switch (kind) {
    case 'digits':
      return given.replace(/[\s-]/g, '') === expected.replace(/[\s-]/g, '');
    case 'number':
      return given.trim() === expected.trim();
    case 'price': {
      const a = parsePrice(given);
      const b = parsePrice(expected);
      return !Number.isNaN(a) && Math.abs(a - b) < 0.005;
    }
    case 'date':
      return normaliseDate(given) !== null && normaliseDate(given) === normaliseDate(expected);
    case 'text':
    default:
      return normaliseText(given) === normaliseText(expected);
  }
}

/** "Whitfield" -> "W, H, I, T, F, I, E, L, D"; "Fairbrook" -> "..., double O, K". */
export function spellOut(word: string): string {
  const letters = word.toUpperCase().split('');
  const out: string[] = [];
  for (let i = 0; i < letters.length; i++) {
    if (letters[i] === letters[i + 1]) {
      out.push(`double ${letters[i]}`);
      i++;
    } else {
      out.push(letters[i]);
    }
  }
  return out.join(', ');
}

const DIGIT_WORDS = ['oh', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];

/** "0794" -> "oh seven nine four"; repeated digits become "double". */
export function digitsOut(digits: string): string {
  const out: string[] = [];
  for (let i = 0; i < digits.length; i++) {
    const word = DIGIT_WORDS[Number(digits[i])] ?? digits[i];
    if (digits[i] === digits[i + 1]) {
      out.push(`double ${word}`);
      i++;
    } else {
      out.push(word);
    }
  }
  return out.join(' ');
}

const ORDINALS = [
  '', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth',
  'eleventh', 'twelfth', 'thirteenth', 'fourteenth', 'fifteenth', 'sixteenth', 'seventeenth',
  'eighteenth', 'nineteenth', 'twentieth',
];

/** 1 -> "first", 23 -> "twenty-third", 31 -> "thirty-first". */
export function ordinalWord(n: number): string {
  if (n < 1 || n > 31 || !Number.isInteger(n)) throw new RangeError(`No ordinal for ${n}`);
  if (n <= 20) return ORDINALS[n];
  if (n < 30) return `twenty-${ORDINALS[n - 20]}`;
  return n === 30 ? 'thirtieth' : 'thirty-first';
}

/** Words in a piece of writing, for word-limit checks. */
export function wordCount(text: string): number {
  const t = text.trim();
  return t ? t.split(/\s+/).length : 0;
}
