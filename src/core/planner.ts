/**
 * Offline study-plan generator.
 *
 * Give it today's date, the test date, current and target bands and the
 * minutes you can study each day. It returns a day-by-day sprint with:
 *  - three phases: Build (find weak question types, fix structure), Push
 *    (daily timed practice) and Sharpen (last mock, light review, rest)
 *  - full mock tests spaced out, the last one a dress rehearsal at your real
 *    test times a few days before the test
 *  - a review day after each mock, following the review routine
 *  - study blocks weighted towards the skills with the biggest gap, plus
 *    your weakest question types from the error log
 *  - a light day before the test and daily habits on top
 *
 * Deterministic and dependency-free, so it works without any AI key or network.
 */

import { SKILLS, SKILL_LABELS, overallBand, skillGaps, type Skill, type SkillBands } from './bands.ts';
import { addDays, daysBetween, isIsoDate, weekday } from './dates.ts';
import { drillsForSkill } from './drills.ts';

export interface PlannerInput {
  /** First study day, YYYY-MM-DD. */
  startDate: string;
  /** Test day, YYYY-MM-DD. */
  testDate: string;
  current: SkillBands;
  target: SkillBands;
  /** Minutes available on a normal study day. */
  minutesPerDay: number;
  /** Weekdays with no study (0 = Sunday ... 6 = Saturday). Mock days override this. */
  restWeekdays?: number[];
  /** Override the number of full mocks. */
  mockCount?: number;
  /** Weekdays with more time, e.g. the weekend (0 = Sunday ... 6 = Saturday). */
  longDays?: number[];
  /** Minutes available on those longer days. */
  minutesOnLongDays?: number;
  /** Real start times on test day, e.g. "15:20" and "17:30", used for the dress rehearsal. */
  testTimes?: { speaking?: string; written?: string };
  /** Weakest question types from the error log, e.g. "Reading: Matching headings". */
  weakSpots?: string[];
}

export type DayType = 'study' | 'mock' | 'review' | 'rest' | 'taper' | 'test';

export interface PlanBlock {
  skill: Skill;
  minutes: number;
  /** Drill id from drills.ts, or "mock", "review", "taper". */
  drillId: string;
  title: string;
}

export interface PlanDay {
  date: string;
  dayNumber: number;
  daysToTest: number;
  type: DayType;
  /** Build, Push or Sharpen. */
  phase: SprintPhase;
  label: string;
  blocks: PlanBlock[];
  /** True when the daily habits (about 30 minutes) apply on top of the blocks. */
  habits: boolean;
}

export type SprintPhase = 'Build' | 'Push' | 'Sharpen';

/** Which phase a day falls in, from its index and the number of days before the test. */
export function sprintPhase(index: number, daysBeforeTest: number): SprintPhase {
  const daysLeft = daysBeforeTest - index;
  if (daysLeft <= Math.max(2, Math.round(daysBeforeTest * 0.2))) return 'Sharpen';
  return index / Math.max(1, daysBeforeTest) < 0.37 ? 'Build' : 'Push';
}

const PHASE_JOBS: Record<SprintPhase, string> = {
  Build: 'find your weak question types and fix structure',
  Push: 'daily timed practice',
  Sharpen: 'final mock, light review, rest',
};

export interface GeneratedPlan {
  days: PlanDay[];
  mockDates: string[];
  /** Share of study time per skill, in percent, summing to 100. */
  focusShare: SkillBands;
  currentOverall: number;
  targetOverall: number;
  warnings: string[];
}

/** Time for each part of a full mock, in minutes. Speaking is short, so practise it with a partner if you can. */
export const MOCK_BLOCKS: Array<{ skill: Skill; minutes: number }> = [
  { skill: 'listening', minutes: 40 },
  { skill: 'reading', minutes: 60 },
  { skill: 'writing', minutes: 60 },
  { skill: 'speaking', minutes: 15 },
];

/** Default number of full mocks for the days left before the test (test day excluded). */
export function defaultMockCount(daysBeforeTest: number): number {
  if (daysBeforeTest < 4) return 0;
  if (daysBeforeTest < 8) return 1;
  if (daysBeforeTest < 12) return 2;
  if (daysBeforeTest < 17) return 3;
  // From about two and a half weeks: 4 full mocks, as in a classic IELTS sprint.
  if (daysBeforeTest < 57) return 4;
  return Math.min(8, Math.floor(daysBeforeTest / 10));
}

/** Indexes (0-based, days before the test) for the mock tests. */
export function placeMocks(daysBeforeTest: number, count: number): number[] {
  if (count <= 0 || daysBeforeTest <= 0) return [];
  const gapBeforeTest = daysBeforeTest >= 10 ? 3 : daysBeforeTest >= 5 ? 2 : 1;
  const last = Math.max(0, daysBeforeTest - gapBeforeTest);
  if (count === 1) return [last];
  const first = 0;
  const positions: number[] = [];
  for (let i = 0; i < count; i++) {
    positions.push(Math.round(first + ((last - first) * i) / (count - 1)));
  }
  // Keep at least two days between mocks so each gets a review day.
  const spaced: number[] = [];
  for (const p of positions) {
    if (spaced.length === 0 || p - spaced[spaced.length - 1] >= 2) spaced.push(p);
  }
  if (spaced[spaced.length - 1] !== last) {
    if (last - spaced[spaced.length - 1] < 2) spaced.pop();
    spaced.push(last);
  }
  return spaced;
}

/** Share of study time per skill, in whole percent, weighted by the gap to target. */
export function focusShare(current: SkillBands, target: SkillBands): SkillBands {
  const raw = {} as SkillBands;
  let total = 0;
  for (const skill of SKILLS) {
    const gap = Math.max(0, target[skill] - current[skill]);
    raw[skill] = 0.5 + gap * 2;
    total += raw[skill];
  }
  const minShare = 10;
  const share = {} as SkillBands;
  let assigned = 0;
  for (const skill of SKILLS) {
    share[skill] = Math.max(minShare, Math.round((raw[skill] / total) * 100));
    assigned += share[skill];
  }
  // Fix rounding so the shares add up to exactly 100, adjusting the biggest share.
  const biggest = [...SKILLS].sort((a, b) => share[b] - share[a])[0];
  share[biggest] += 100 - assigned;
  return share;
}

function roundTo5(n: number): number {
  return Math.max(5, Math.round(n / 5) * 5);
}

/** Split a study day's minutes into blocks for the skills furthest behind their share. */
function studyBlocks(
  minutes: number,
  share: SkillBands,
  done: SkillBands,
  drillCursor: Record<Skill, number>,
): PlanBlock[] {
  const blockCount = minutes <= 30 ? 1 : minutes <= 75 ? 2 : minutes <= 120 ? 3 : 4;
  const totalDone = SKILLS.reduce((t, s) => t + done[s], 0) + minutes;
  const ranked = [...SKILLS].sort(
    (a, b) => (share[b] / 100) * totalDone - done[b] - ((share[a] / 100) * totalDone - done[a]),
  );
  const chosen = ranked.slice(0, blockCount);
  const weightSum = chosen.reduce((t, s) => t + share[s], 0);

  const blocks: PlanBlock[] = [];
  let left = minutes;
  chosen.forEach((skill, i) => {
    const isLast = i === chosen.length - 1;
    const m = isLast ? left : Math.min(left, roundTo5((minutes * share[skill]) / weightSum));
    if (m <= 0) return;
    left -= m;
    const options = drillsForSkill(skill);
    const fitting = options.filter((d) => d.minutes <= m);
    const pool = fitting.length > 0 ? fitting : options;
    const drill = pool[drillCursor[skill] % pool.length];
    drillCursor[skill] += 1;
    done[skill] += m;
    blocks.push({ skill, minutes: m, drillId: drill.id, title: drill.title });
  });
  return blocks;
}

function skillFromLabel(label: string): Skill | undefined {
  const lower = label.toLowerCase();
  return SKILLS.find((s) => lower.startsWith(s));
}

export function generatePlan(input: PlannerInput): GeneratedPlan {
  const warnings: string[] = [];
  const currentOverall = overallBand(input.current);
  const targetOverall = overallBand(input.target);
  const share = focusShare(input.current, input.target);

  if (!isIsoDate(input.startDate) || !isIsoDate(input.testDate)) {
    return { days: [], mockDates: [], focusShare: share, currentOverall, targetOverall, warnings: ['Enter both dates as YYYY-MM-DD.'] };
  }
  const daysBeforeTest = daysBetween(input.startDate, input.testDate);
  if (daysBeforeTest < 0) {
    return { days: [], mockDates: [], focusShare: share, currentOverall, targetOverall, warnings: ['The test date is before the start date.'] };
  }

  const minutes = Math.max(15, Math.min(600, Math.round(input.minutesPerDay || 0)));
  const longMinutes = Math.max(15, Math.min(600, Math.round(input.minutesOnLongDays || minutes)));
  const longDays = new Set(input.longDays ?? []);
  const weakSpots = (input.weakSpots ?? []).filter(Boolean).slice(0, 3);
  const speakingTime = input.testTimes?.speaking?.trim();
  const writtenTime = input.testTimes?.written?.trim();
  const rehearsalTimes =
    speakingTime || writtenTime
      ? ` (${[speakingTime ? `Speaking at ${speakingTime}` : '', writtenTime ? `Listening, Reading and Writing from ${writtenTime}` : ''].filter(Boolean).join(', then ')})`
      : '';
  if ((input.minutesPerDay || 0) < 30) {
    warnings.push('Less than 30 minutes a day keeps your skills ticking over, but big band jumps usually need more.');
  }
  const overallJump = targetOverall - currentOverall;
  if (overallJump >= 1.5 && daysBeforeTest < 30) {
    warnings.push(`Raising your overall band by ${overallJump.toFixed(1)} in ${daysBeforeTest} days is very ambitious. Check the band calculator for the easiest route.`);
  } else if (overallJump >= 1 && daysBeforeTest < 14) {
    warnings.push(`A ${overallJump.toFixed(1)} band jump in under two weeks is a stretch; focus on the routes the band calculator shows.`);
  }

  const mockCount = Math.max(0, Math.min(12, input.mockCount ?? defaultMockCount(daysBeforeTest)));
  const mockIndexes = new Set(placeMocks(daysBeforeTest, mockCount));
  const rest = new Set(input.restWeekdays ?? []);
  const topGap = skillGaps(input.current, input.target)[0].skill;

  const done = { listening: 0, reading: 0, writing: 0, speaking: 0 } as SkillBands;
  const cursor = { listening: 0, reading: 0, writing: 0, speaking: 0 } as Record<Skill, number>;
  const days: PlanDay[] = [];
  let mockNumber = 0;

  for (let i = 0; i <= daysBeforeTest; i++) {
    const date = addDays(input.startDate, i);
    const daysToTest = daysBeforeTest - i;
    const phase = sprintPhase(i, daysBeforeTest);
    const base = { date, dayNumber: i + 1, daysToTest, phase, habits: daysToTest > 0 };
    const dayMinutes = longDays.has(weekday(date)) ? longMinutes : minutes;

    if (daysToTest === 0) {
      days.push({ ...base, type: 'test', label: 'Test day: short Speaking warm-up, arrive early', blocks: [] });
      continue;
    }
    if (mockIndexes.has(i)) {
      mockNumber += 1;
      const isLast = mockNumber === mockIndexes.size;
      days.push({
        ...base,
        type: 'mock',
        label:
          isLast && mockNumber > 1
            ? `Mock ${mockNumber}: dress rehearsal at your real test times${rehearsalTimes}`
            : mockNumber === 1
              ? `Mock ${mockNumber}: full timed test to find your real starting point`
              : `Mock ${mockNumber}: full timed test, typed answers`,
        blocks: MOCK_BLOCKS.map((b) => ({ ...b, drillId: 'mock', title: `${SKILL_LABELS[b.skill]} under test conditions` })),
      });
      continue;
    }
    if (daysToTest === 1) {
      days.push({
        ...base,
        type: 'taper',
        label: 'Light day and rest before the test',
        blocks: [{ skill: 'speaking', minutes: 30, drillId: 'taper', title: 'One Listening section, one Reading passage, 20 min Speaking; pack your ID; sleep early' }],
      });
      continue;
    }
    if (mockIndexes.has(i - 1)) {
      days.push({
        ...base,
        type: 'review',
        label: 'Review yesterday\'s mock',
        blocks: [{ skill: topGap, minutes: dayMinutes, drillId: 'review', title: 'Follow the 5-step review routine and log every error by question type and reason' }],
      });
      continue;
    }
    if (rest.has(weekday(date))) {
      days.push({ ...base, type: 'rest', label: 'Rest day', blocks: [], habits: true });
      continue;
    }
    const blocks: PlanBlock[] = [];
    let left = dayMinutes;
    if (weakSpots.length > 0 && phase !== 'Build' && dayMinutes >= 45) {
      const m = Math.min(30, roundTo5(dayMinutes / 3));
      const skill = skillFromLabel(weakSpots[0]) ?? topGap;
      blocks.push({ skill, minutes: m, drillId: 'weak-spots', title: `Drill your weakest question types: ${weakSpots.join('; ')}` });
      done[skill] += m;
      left -= m;
    }
    blocks.push(...studyBlocks(left, share, done, cursor));
    days.push({ ...base, type: 'study', label: `${phase}: ${PHASE_JOBS[phase]}`, blocks });
  }

  if (mockCount === 0 && daysBeforeTest > 0) {
    warnings.push('There is no room for a full mock before the test, so the plan uses short timed drills instead.');
  }

  return {
    days,
    mockDates: days.filter((d) => d.type === 'mock').map((d) => d.date),
    focusShare: share,
    currentOverall,
    targetOverall,
    warnings,
  };
}
