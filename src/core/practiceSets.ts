/** Weekly practice set aimed at the weakest skill. */

import { skillGaps, weakestSkill, type Skill, type SkillBands } from './bands.ts';
import { drillsForSkill, type Drill } from './drills.ts';

export interface PracticeSet {
  skill: Skill;
  minutes: number;
  drills: Drill[];
  reason: string;
}

/**
 * Pick drills for one weekly session of about `minutes` (30 to 40 is a good
 * size) on the skill furthest below target, or the lowest skill. `week`
 * rotates the drills so each week is different.
 */
export function weeklyPracticeSet(current: SkillBands, target: SkillBands, minutes = 35, week = 0): PracticeSet {
  const skill = weakestSkill(current, target);
  const gap = skillGaps(current, target).find((g) => g.skill === skill)?.gap ?? 0;
  const pool = drillsForSkill(skill);
  const rotated = pool.map((_, i) => pool[(i + week) % pool.length]);
  const drills: Drill[] = [];
  let used = 0;
  for (const drill of rotated) {
    if (used + drill.minutes <= minutes) {
      drills.push(drill);
      used += drill.minutes;
    }
  }
  if (drills.length === 0 && rotated.length > 0) {
    drills.push(rotated[0]);
    used = rotated[0].minutes;
  }
  const reason = gap > 0 ? `${gap.toFixed(1)} bands below your target` : 'your lowest skill right now';
  return { skill, minutes: used, drills, reason };
}
