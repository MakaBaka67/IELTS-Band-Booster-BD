/**
 * Convert Listening and Reading raw scores (out of 40) to approximate bands.
 *
 * These ranges follow the widely published guidance for the paper and
 * computer tests. The exact conversion changes a little from one test
 * version to the next, so always treat the result as an estimate.
 */

export type RawScoreTest = 'listening' | 'academic-reading' | 'general-reading';

export const RAW_SCORE_TEST_LABELS: Record<RawScoreTest, string> = {
  listening: 'Listening (Academic and General Training)',
  'academic-reading': 'Academic Reading',
  'general-reading': 'General Training Reading',
};

interface Range {
  min: number;
  band: number;
}

/** Lowest raw score for each band, highest band first. */
const TABLES: Record<RawScoreTest, Range[]> = {
  listening: [
    { min: 39, band: 9 },
    { min: 37, band: 8.5 },
    { min: 35, band: 8 },
    { min: 32, band: 7.5 },
    { min: 30, band: 7 },
    { min: 26, band: 6.5 },
    { min: 23, band: 6 },
    { min: 18, band: 5.5 },
    { min: 16, band: 5 },
    { min: 13, band: 4.5 },
    { min: 10, band: 4 },
  ],
  'academic-reading': [
    { min: 39, band: 9 },
    { min: 37, band: 8.5 },
    { min: 35, band: 8 },
    { min: 33, band: 7.5 },
    { min: 30, band: 7 },
    { min: 27, band: 6.5 },
    { min: 23, band: 6 },
    { min: 19, band: 5.5 },
    { min: 15, band: 5 },
    { min: 13, band: 4.5 },
    { min: 10, band: 4 },
  ],
  'general-reading': [
    { min: 40, band: 9 },
    { min: 39, band: 8.5 },
    { min: 37, band: 8 },
    { min: 36, band: 7.5 },
    { min: 34, band: 7 },
    { min: 32, band: 6.5 },
    { min: 30, band: 6 },
    { min: 27, band: 5.5 },
    { min: 23, band: 5 },
    { min: 19, band: 4.5 },
    { min: 15, band: 4 },
  ],
};

export const MAX_RAW_SCORE = 40;

export interface RawScoreResult {
  /** Estimated band, or null when the raw score is below the table. */
  band: number | null;
  /** Short note for the student, e.g. "below 4.0". */
  note: string;
}

export function rawScoreToBand(raw: number, test: RawScoreTest): RawScoreResult {
  if (!Number.isFinite(raw) || raw < 0 || raw > MAX_RAW_SCORE) {
    return { band: null, note: `Enter a whole number from 0 to ${MAX_RAW_SCORE}.` };
  }
  const score = Math.floor(raw);
  const table = TABLES[test];
  const hit = table.find((range) => score >= range.min);
  if (!hit) {
    return { band: null, note: `Below ${table[table.length - 1].band.toFixed(1)} (approximate)` };
  }
  return { band: hit.band, note: 'Approximate; varies slightly by test version.' };
}

/** Lowest raw score that usually gives at least `band`, or null if the band is outside the table. */
export function rawScoreNeeded(band: number, test: RawScoreTest): number | null {
  const table = TABLES[test];
  const candidates = table.filter((range) => range.band >= band);
  if (candidates.length === 0) return null;
  return Math.min(...candidates.map((range) => range.min));
}

/** The whole table, for showing a reference chart. */
export function rawScoreTable(test: RawScoreTest): Array<{ band: number; from: number; to: number }> {
  const table = TABLES[test];
  return table.map((range, i) => ({
    band: range.band,
    from: range.min,
    to: i === 0 ? MAX_RAW_SCORE : table[i - 1].min - 1,
  }));
}
