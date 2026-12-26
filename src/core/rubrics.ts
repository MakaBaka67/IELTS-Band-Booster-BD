/**
 * Self-check lists for Writing and Speaking.
 *
 * The four criteria names are the public ones examiners use. Every check
 * below is written for this project in plain words; it is not the official
 * band descriptor text. Ticking boxes gives a rough self-estimate to guide
 * practice, never an official or guaranteed score.
 */

export type RubricId = 'writing-task1' | 'writing-task2' | 'speaking';

export interface RubricCriterion {
  id: string;
  name: string;
  checks: string[];
}

export interface Rubric {
  id: RubricId;
  title: string;
  criteria: RubricCriterion[];
}

export const RUBRICS: Record<RubricId, Rubric> = {
  'writing-task1': {
    id: 'writing-task1',
    title: 'Writing Task 1',
    criteria: [
      {
        id: 'ta',
        name: 'Task Achievement',
        checks: [
          'I wrote at least 150 words.',
          'I have a clear overview of the main trends or stages.',
          'I picked out the most important features instead of listing every number.',
          'I compared data where comparisons matter.',
          'My figures and descriptions are accurate.',
        ],
      },
      {
        id: 'cc',
        name: 'Coherence and Cohesion',
        checks: [
          'Information is grouped logically into paragraphs.',
          'Linking words are varied and not used in every sentence.',
          'Words like "this", "these figures" and "the former" refer back clearly.',
          'A reader can follow the report without looking at the chart.',
        ],
      },
      {
        id: 'lr',
        name: 'Lexical Resource',
        checks: [
          'I used varied words for change (rise, fall, level off, fluctuate).',
          'I avoided repeating the words in the question.',
          'My spelling is correct.',
          'Word forms are right (increase as a noun and a verb, for example).',
        ],
      },
      {
        id: 'gra',
        name: 'Grammatical Range and Accuracy',
        checks: [
          'I used a mix of simple and complex sentences.',
          'Tenses match the time shown in the task.',
          'Most sentences have no errors.',
          'Articles and plurals are correct.',
        ],
      },
    ],
  },
  'writing-task2': {
    id: 'writing-task2',
    title: 'Writing Task 2',
    criteria: [
      {
        id: 'tr',
        name: 'Task Response',
        checks: [
          'I wrote at least 250 words.',
          'I answered every part of the question.',
          'My position is clear from the introduction to the conclusion.',
          'Each main idea is explained, not just stated.',
          'I supported ideas with specific examples.',
        ],
      },
      {
        id: 'cc',
        name: 'Coherence and Cohesion',
        checks: [
          'Each body paragraph has one clear central idea.',
          'Ideas move in a logical order.',
          'Linking words are varied and used naturally.',
          'I used reference words (this, such, these) to avoid repetition.',
        ],
      },
      {
        id: 'lr',
        name: 'Lexical Resource',
        checks: [
          'I used topic-specific words accurately.',
          'I used some less common words or phrases naturally.',
          'I avoided repeating the same key words.',
          'Spelling and word formation are mostly correct.',
        ],
      },
      {
        id: 'gra',
        name: 'Grammatical Range and Accuracy',
        checks: [
          'I used a range of complex structures (relative clauses, conditionals, passives).',
          'Most sentences are free of errors.',
          'Punctuation is correct, with no run-on sentences.',
          'Errors I made do not make the meaning unclear.',
        ],
      },
    ],
  },
  speaking: {
    id: 'speaking',
    title: 'Speaking',
    criteria: [
      {
        id: 'fc',
        name: 'Fluency and Coherence',
        checks: [
          'I spoke for the full two minutes in the long turn.',
          'I rarely paused to search for words.',
          'I extended answers with reasons and examples.',
          'I used a range of linking phrases naturally.',
        ],
      },
      {
        id: 'lr',
        name: 'Lexical Resource',
        checks: [
          'I talked about unfamiliar topics without getting stuck.',
          'I paraphrased when I did not know a word.',
          'I used some idiomatic or less common phrases correctly.',
          'I did not repeat the same words again and again.',
        ],
      },
      {
        id: 'gra',
        name: 'Grammatical Range and Accuracy',
        checks: [
          'I used past, present and future forms correctly.',
          'I used some complex sentences.',
          'Most of my sentences had no mistakes.',
        ],
      },
      {
        id: 'p',
        name: 'Pronunciation',
        checks: [
          'A listener understood me without effort.',
          'I stressed the important words in a sentence.',
          'My intonation rose and fell naturally, not flat.',
          'Individual sounds were clear.',
        ],
      },
    ],
  },
};

/** Map the share of ticked checks to a rough band. Deliberately conservative. */
export function shareToBand(share: number): number {
  if (share >= 0.95) return 7.5;
  if (share >= 0.8) return 7;
  if (share >= 0.65) return 6.5;
  if (share >= 0.5) return 6;
  if (share >= 0.35) return 5.5;
  if (share >= 0.2) return 5;
  return 4.5;
}

export interface CriterionResult {
  id: string;
  name: string;
  ticked: number;
  total: number;
  roughBand: number;
  /** Checks still to work on. */
  missing: string[];
}

export interface RubricResult {
  criteria: CriterionResult[];
  /** Rough self-estimate: mean of the criteria, rounded to a half band. */
  roughBand: number;
  /** The criterion with the fewest ticks, to practise first. */
  focus: CriterionResult;
}

/** `ticked` maps "criterionId:checkIndex" to true for each box the student ticked. */
export function scoreRubric(rubricId: RubricId, ticked: Record<string, boolean>): RubricResult {
  const rubric = RUBRICS[rubricId];
  const criteria = rubric.criteria.map((c) => {
    const missing: string[] = [];
    let count = 0;
    c.checks.forEach((check, i) => {
      if (ticked[`${c.id}:${i}`]) count += 1;
      else missing.push(check);
    });
    return { id: c.id, name: c.name, ticked: count, total: c.checks.length, roughBand: shareToBand(count / c.checks.length), missing };
  });
  const mean = criteria.reduce((t, c) => t + c.roughBand, 0) / criteria.length;
  const roughBand = Math.floor(mean * 2 + 1e-9) / 2; // round down: a self-check should not flatter
  const focus = [...criteria].sort((a, b) => a.ticked / a.total - b.ticked / b.total)[0];
  return { criteria, roughBand, focus };
}
