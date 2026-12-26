/**
 * Band score maths for IELTS.
 *
 * Pure functions, no dependencies, safe to run in the browser, on a server
 * or in Node's built-in test runner.
 *
 * The overall band is the mean of the four skill bands, rounded to the
 * nearest half band. A mean ending in .25 rounds up to .5 and a mean ending
 * in .75 rounds up to the next whole band (this is the publicly documented
 * IELTS rounding rule).
 */

export type Skill = 'listening' | 'reading' | 'writing' | 'speaking';

export const SKILLS: readonly Skill[] = ['listening', 'reading', 'writing', 'speaking'];

export const SKILL_LABELS: Record<Skill, string> = {
  listening: 'Listening',
  reading: 'Reading',
  writing: 'Writing',
  speaking: 'Speaking',
};

export type SkillBands = Record<Skill, number>;

export const MIN_BAND = 0;
export const MAX_BAND = 9;

/** True when `band` is between 0 and 9 and a multiple of 0.5. */
export function isValidBand(band: number): boolean {
  return (
    Number.isFinite(band) &&
    band >= MIN_BAND &&
    band <= MAX_BAND &&
    Math.abs(band * 2 - Math.round(band * 2)) < 1e-9
  );
}

/** Clamp any number to the 0 to 9 range and snap it to the nearest half band. */
export function normalizeBand(value: number): number {
  if (!Number.isFinite(value)) return MIN_BAND;
  const clamped = Math.min(MAX_BAND, Math.max(MIN_BAND, value));
  return Math.round(clamped * 2) / 2;
}

/**
 * Round a mean of skill bands to an overall band.
 * x.0 to x.249 goes down to x.0, x.25 to x.749 goes to x.5, x.75 and above goes up.
 */
export function roundToOverall(mean: number): number {
  if (!Number.isFinite(mean)) return MIN_BAND;
  // Work in quarter bands with a small epsilon so 6.25 is never read as 6.2499999.
  const halves = Math.floor(mean * 2 + 0.5 + 1e-9);
  return Math.min(MAX_BAND, Math.max(MIN_BAND, halves / 2));
}

/** Sum of the four skill bands. */
export function sumBands(bands: SkillBands): number {
  return SKILLS.reduce((total, skill) => total + bands[skill], 0);
}

/** Overall band for four skill bands. */
export function overallBand(bands: SkillBands): number {
  return roundToOverall(sumBands(bands) / 4);
}

/**
 * The smallest sum of the four skill bands that still rounds to `targetOverall`.
 * Example: an overall 7.5 needs a sum of at least 29 (mean 7.25).
 */
export function minSumForOverall(targetOverall: number): number {
  const target = normalizeBand(targetOverall);
  if (target <= MIN_BAND) return 0;
  return Math.max(0, target * 4 - 1);
}

export interface BandGap {
  skill: Skill;
  current: number;
  target: number;
  /** Positive when the skill is below target. */
  gap: number;
}

/** Per-skill gap, largest gap first, ties broken by the lower current band. */
export function skillGaps(current: SkillBands, target: SkillBands): BandGap[] {
  return SKILLS.map((skill) => ({
    skill,
    current: current[skill],
    target: target[skill],
    gap: Math.max(0, target[skill] - current[skill]),
  })).sort((a, b) => b.gap - a.gap || a.current - b.current);
}

/** The skill to work on first: biggest gap, or the lowest band when there is no gap. */
export function weakestSkill(current: SkillBands, target?: SkillBands): Skill {
  if (target) {
    const gaps = skillGaps(current, target);
    if (gaps[0].gap > 0) return gaps[0].skill;
  }
  return [...SKILLS].sort((a, b) => current[a] - current[b])[0];
}

export interface RouteOptions {
  /** Lowest band each skill must reach, e.g. a university asking for "no band below 6.0". */
  minimumPerSkill?: Partial<SkillBands>;
  /** Highest band you think is realistic for each skill before the test. */
  ceilingPerSkill?: Partial<SkillBands>;
  /** How many routes to return. */
  limit?: number;
}

export interface BandRoute {
  bands: SkillBands;
  overall: number;
  /** Half-band steps above the current bands, per skill. */
  steps: SkillBands;
  totalSteps: number;
  /** Relative effort score; lower is easier. A heuristic, not a prediction. */
  effort: number;
}

/**
 * Relative effort of one half-band step for a skill starting at `from`.
 * Receptive skills (Listening, Reading) usually move faster with practice than
 * productive skills (Writing, Speaking), and every step gets harder higher up
 * the scale. These weights are a planning heuristic and can be tuned.
 */
export function stepEffort(skill: Skill, from: number): number {
  const base: Record<Skill, number> = { listening: 1, reading: 1, writing: 1.5, speaking: 1.3 };
  const highBandPenalty = from >= 7 ? 1 + (from - 6.5) * 0.6 : 1;
  return base[skill] * highBandPenalty;
}

/**
 * The cheapest combinations of skill bands that reach `targetOverall`
 * from `current`, honouring per-skill minimums and ceilings.
 *
 * Bands never go down: each route only raises skills.
 */
export function routesToOverall(
  current: SkillBands,
  targetOverall: number,
  options: RouteOptions = {},
): BandRoute[] {
  const limit = options.limit ?? 3;
  const neededSum = minSumForOverall(targetOverall);

  const floors = SKILLS.map((skill) =>
    Math.max(current[skill], normalizeBand(options.minimumPerSkill?.[skill] ?? MIN_BAND)),
  );
  const ceilings = SKILLS.map((skill, i) =>
    Math.max(floors[i], normalizeBand(options.ceilingPerSkill?.[skill] ?? MAX_BAND)),
  );

  const routes: BandRoute[] = [];
  const choice = [0, 0, 0, 0];
  // Sum of the floors of skills index..3, used to prune branches that overshoot.
  const floorTail = SKILLS.map((_, i) => floors.slice(i).reduce((a, b) => a + b, 0));

  const walk = (index: number, partial: number) => {
    if (index === SKILLS.length) {
      // A route is minimal when it meets the target and no raised skill could
      // drop half a band without missing it. Sums move in half bands, so that
      // means the sum equals the target sum exactly, or nothing was raised.
      const atFloors = choice.every((band, i) => band === floors[i]);
      if (partial + 1e-9 < neededSum) return;
      if (!atFloors && partial > neededSum + 1e-9) return;

      const bands = {} as SkillBands;
      const steps = {} as SkillBands;
      let effort = 0;
      let totalSteps = 0;
      SKILLS.forEach((skill, i) => {
        bands[skill] = choice[i];
        const s = Math.round((choice[i] - current[skill]) * 2);
        steps[skill] = s;
        totalSteps += s;
        for (let k = 0; k < s; k++) effort += stepEffort(skill, current[skill] + k / 2);
      });
      routes.push({ bands, overall: overallBand(bands), steps, totalSteps, effort: round2(effort) });
      return;
    }
    const restFloors = index + 1 < SKILLS.length ? floorTail[index + 1] : 0;
    for (let b = floors[index]; b <= ceilings[index] + 1e-9; b += 0.5) {
      // Raising this skill further can only overshoot once the floors of the
      // remaining skills already carry the sum past the target.
      if (b > floors[index] && partial + b + restFloors > neededSum + 1e-9) break;
      choice[index] = b;
      walk(index + 1, partial + b);
    }
  };
  walk(0, 0);

  routes.sort((a, b) => a.effort - b.effort || a.totalSteps - b.totalSteps);
  return routes.slice(0, limit);
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}
