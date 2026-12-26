/** Record mock test results and see which skill to work on next. */

import { SKILLS, overallBand, normalizeBand, weakestSkill, type Skill, type SkillBands } from './bands.ts';
import { rawScoreToBand } from './rawScores.ts';

export interface MockEntry {
  id: string;
  date: string;
  /** Raw score out of 40. */
  listeningRaw: number;
  /** Raw score out of 40. */
  readingRaw: number;
  readingTest: 'academic-reading' | 'general-reading';
  /** Self-estimated or teacher-marked band. */
  writing: number;
  /** Self-estimated or teacher-marked band. */
  speaking: number;
}

export interface MockResult {
  entry: MockEntry;
  bands: SkillBands;
  overall: number;
}

export function scoreMock(entry: MockEntry): MockResult {
  const listening = rawScoreToBand(entry.listeningRaw, 'listening').band ?? 3.5;
  const reading = rawScoreToBand(entry.readingRaw, entry.readingTest).band ?? 3.5;
  const bands: SkillBands = {
    listening,
    reading,
    writing: normalizeBand(entry.writing),
    speaking: normalizeBand(entry.speaking),
  };
  return { entry, bands, overall: overallBand(bands) };
}

export interface MockTrend {
  results: MockResult[];
  latest: MockResult | null;
  /** Change from the first to the latest mock, per skill. */
  change: SkillBands;
  /** Skill to focus on next, comparing the latest mock with the target. */
  nextFocus: Skill | null;
  /** Skills that went down since the previous mock. */
  slipped: Skill[];
}

export function mockTrend(entries: MockEntry[], target?: SkillBands): MockTrend {
  const results = [...entries].sort((a, b) => a.date.localeCompare(b.date)).map(scoreMock);
  const zero: SkillBands = { listening: 0, reading: 0, writing: 0, speaking: 0 };
  if (results.length === 0) return { results, latest: null, change: zero, nextFocus: null, slipped: [] };

  const first = results[0];
  const latest = results[results.length - 1];
  const previous = results.length > 1 ? results[results.length - 2] : null;
  const change = {} as SkillBands;
  for (const s of SKILLS) change[s] = latest.bands[s] - first.bands[s];
  const slipped = previous ? SKILLS.filter((s) => latest.bands[s] < previous.bands[s]) : [];
  return { results, latest, change, nextFocus: weakestSkill(latest.bands, target), slipped };
}
