/**
 * Error log: every wrong answer or weak point with its skill, question type,
 * why it went wrong and the fix. The top question types feed the next days
 * of practice.
 */

import type { Skill } from './bands.ts';
import type { ErrorReason } from './examGuide.ts';

export interface ErrorEntry {
  id: string;
  date: string;
  /** Free label, e.g. "Mock 1". */
  source: string;
  skill: Skill;
  questionType: string;
  reason: ErrorReason;
  fix: string;
}

export interface WeakSpot {
  skill: Skill;
  questionType: string;
  count: number;
  /** Most common reason for this question type. */
  mainReason: ErrorReason;
}

/**
 * The question types with the most errors. Errors from the most recent
 * dates count double, so fixed problems drop down the list.
 */
export function topWeakSpots(entries: ErrorEntry[], limit = 3): WeakSpot[] {
  if (entries.length === 0) return [];
  const dates = [...new Set(entries.map((e) => e.date))].sort();
  const recent = new Set(dates.slice(-2));
  const groups = new Map<string, { skill: Skill; questionType: string; score: number; count: number; reasons: Map<ErrorReason, number> }>();
  for (const e of entries) {
    const key = `${e.skill}|${e.questionType}`;
    const g = groups.get(key) ?? { skill: e.skill, questionType: e.questionType, score: 0, count: 0, reasons: new Map() };
    g.score += recent.has(e.date) ? 2 : 1;
    g.count += 1;
    g.reasons.set(e.reason, (g.reasons.get(e.reason) ?? 0) + 1);
    groups.set(key, g);
  }
  return [...groups.values()]
    .sort((a, b) => b.score - a.score || b.count - a.count || a.questionType.localeCompare(b.questionType))
    .slice(0, limit)
    .map((g) => ({
      skill: g.skill,
      questionType: g.questionType,
      count: g.count,
      mainReason: [...g.reasons.entries()].sort((a, b) => b[1] - a[1])[0][0],
    }));
}

/** How many errors came from each reason, most common first. */
export function reasonSummary(entries: ErrorEntry[]): Array<{ reason: ErrorReason; count: number }> {
  const counts = new Map<ErrorReason, number>();
  for (const e of entries) counts.set(e.reason, (counts.get(e.reason) ?? 0) + 1);
  return [...counts.entries()].map(([reason, count]) => ({ reason, count })).sort((a, b) => b.count - a.count);
}

/** A practical next step for the main reason behind a weak spot. */
export function adviceForReason(reason: ErrorReason): string {
  switch (reason) {
    case 'Missed the paraphrase':
      return 'After each set, underline the passage words that match the question and add the pair to a synonym list.';
    case 'Ran out of time':
      return 'Practise this question type with a strict timer and move on when it beeps; guess blanks at the end.';
    case 'Spelling or plural':
      return 'Keep a spelling list of every word you lost and test yourself on it each day.';
    case 'Did not know the word':
      return 'Learn topic vocabulary for this type in phrases, not single words, and reuse 5 a day.';
    case 'Misread the question':
      return 'Circle the word limit and key words in the instructions before you answer.';
    case 'Grammar mistake':
      return 'Add the mistake to your personal error list and check for it in the last 3 minutes.';
    default:
      return 'Redo the questions you got wrong and write down what you would do differently.';
  }
}
