/**
 * A small library of practice drills, written for this project.
 *
 * Drills describe *how* to practise. They never contain real test questions:
 * students bring their own practice material (any book, website or past
 * mock they have legal access to). Add new drills here in a pull request.
 */

import type { Skill } from './bands.ts';

export interface Drill {
  id: string;
  skill: Skill;
  title: string;
  minutes: number;
  /** What this drill fixes. Used to match drills to the weakest skill. */
  focus: string;
  steps: string[];
}

export const DRILLS: Drill[] = [
  // Listening
  {
    id: 'L-predict',
    skill: 'listening',
    title: 'Predict before you listen',
    minutes: 20,
    focus: 'Missing answers because you read the question too late',
    steps: [
      'Take one section of any practice test.',
      'Before pressing play, write next to every gap what kind of word fits: a number, a name, a plural noun, a verb.',
      'Listen once only, then check. Count how many mistakes came from the wrong kind of word.',
    ],
  },
  {
    id: 'L-spelling',
    skill: 'listening',
    title: 'Spelling and plurals clean-up',
    minutes: 15,
    focus: 'Losing marks on answers you heard correctly',
    steps: [
      'Collect every answer you lost to spelling, a missing plural or a wrong number format.',
      'Write each one correctly three times and add it to your mistake bank.',
      'Ask someone to read ten of them aloud to you and write them without looking.',
    ],
  },
  {
    id: 'L-distractor',
    skill: 'listening',
    title: 'Catch the change of mind',
    minutes: 25,
    focus: 'Choosing the first thing a speaker says before they correct it',
    steps: [
      'Play a conversation section and pause after each answer.',
      'Note the words the speaker used to change their mind, such as "actually" or "no, wait".',
      'Replay and mark where the final answer came, not the first one mentioned.',
    ],
  },
  {
    id: 'L-section4',
    skill: 'listening',
    title: 'Lecture note-taking',
    minutes: 30,
    focus: 'Getting lost in the long monologue section',
    steps: [
      'Play a lecture-style section and write only key nouns and numbers, no full sentences.',
      'Use the signpost words ("firstly", "turning to", "the main drawback") to split your notes into parts.',
      'Answer the questions from your notes, then compare with the transcript.',
    ],
  },
  // Reading
  {
    id: 'R-tfng',
    skill: 'reading',
    title: 'True, False or Not Given in two checks',
    minutes: 20,
    focus: 'Mixing up False and Not Given',
    steps: [
      'Answer one set of True/False/Not Given questions with a timer.',
      'For every False, copy the exact words in the passage that contradict the statement.',
      'If you cannot copy a contradicting sentence, the answer is Not Given. Re-mark your answers by this rule.',
    ],
  },
  {
    id: 'R-headings',
    skill: 'reading',
    title: 'Paragraph headings from the main idea',
    minutes: 20,
    focus: 'Picking a heading that matches one detail instead of the whole paragraph',
    steps: [
      'Before reading the list of headings, write a six-word summary of each paragraph.',
      'Only then match your summaries to the headings.',
      'For each mistake, note which detail tricked you.',
    ],
  },
  {
    id: 'R-timing',
    skill: 'reading',
    title: 'Twenty minutes per passage',
    minutes: 60,
    focus: 'Running out of time on the last passage',
    steps: [
      'Do a full reading paper with a timer that beeps every 20 minutes.',
      'When it beeps, move on even if questions are left; guess the rest at the end.',
      'Note which question types took the longest and practise those first next time.',
    ],
  },
  {
    id: 'R-paraphrase',
    skill: 'reading',
    title: 'Paraphrase hunt',
    minutes: 15,
    focus: 'Searching for the same words as the question and not finding them',
    steps: [
      'Take ten questions you got wrong.',
      'Find the sentence in the passage that held each answer and underline the words that mean the same as the question.',
      'Add the pairs to a synonym list you review every week.',
    ],
  },
  // Writing
  {
    id: 'W-plan',
    skill: 'writing',
    title: 'Five-minute essay plans',
    minutes: 25,
    focus: 'Essays that wander off the question',
    steps: [
      'Take three Task 2 questions. For each, spend five minutes writing: your position, two main ideas and one example each.',
      'Check each plan answers every part of the question.',
      'Write the full introduction for the best plan only.',
    ],
  },
  {
    id: 'W-body',
    skill: 'writing',
    title: 'One strong body paragraph',
    minutes: 25,
    focus: 'Ideas listed without explanation or examples',
    steps: [
      'Write one body paragraph: a clear point, two sentences explaining why, one specific example.',
      'Underline the sentence that answers "so what?". If there is none, add it.',
      'Run the self-check for Task Response and Coherence on the paragraph.',
    ],
  },
  {
    id: 'W-task1-overview',
    skill: 'writing',
    title: 'Task 1 overview first (Academic)',
    minutes: 20,
    focus: 'Reports with no clear overview of the main trends',
    steps: [
      'Look at a chart or diagram for two minutes and write the two biggest features in one or two sentences.',
      'Only then write the details, grouping data instead of listing every number.',
      'Check you compared figures, not just described them one by one.',
    ],
  },
  {
    id: 'W-timed',
    skill: 'writing',
    title: 'Full timed writing paper',
    minutes: 60,
    focus: 'Running out of time or rushing Task 2',
    steps: [
      'Do Task 1 in 20 minutes and Task 2 in 40 minutes, in that order or the reverse, but keep the times.',
      'Leave the last 3 minutes of each task for checking articles, plurals and verb tenses.',
      'Paste the essay into the self-check tool and note your two weakest points.',
    ],
  },
  {
    id: 'W-errors',
    skill: 'writing',
    title: 'Personal error list',
    minutes: 15,
    focus: 'Repeating the same grammar mistakes',
    steps: [
      'Go through your last three essays and list every grammar or word-choice error.',
      'Group them: articles, plurals, tenses, word form, prepositions, sentence boundaries.',
      'Rewrite five wrong sentences correctly and keep the list beside you for the next essay.',
    ],
  },
  // Speaking
  {
    id: 'S-part2',
    skill: 'speaking',
    title: 'Two-minute talk with one minute to prepare',
    minutes: 15,
    focus: 'Stopping early in the long turn',
    steps: [
      'Choose any topic card. Prepare for exactly one minute with short notes.',
      'Record yourself speaking for two full minutes without stopping.',
      'Listen back and note where you paused for long or repeated the same words.',
    ],
  },
  {
    id: 'S-part3',
    skill: 'speaking',
    title: 'Extend your answers',
    minutes: 20,
    focus: 'Short answers to discussion questions',
    steps: [
      'Answer five opinion questions on one topic out loud.',
      'For each, give your view, a reason, an example and what might change it.',
      'Record and check that each answer runs 30 to 60 seconds.',
    ],
  },
  {
    id: 'S-shadow',
    skill: 'speaking',
    title: 'Shadowing for pronunciation',
    minutes: 15,
    focus: 'Flat intonation and unclear word stress',
    steps: [
      'Pick a one-minute clip of clear spoken English with a transcript.',
      'Play a sentence, pause, and repeat it copying the stress and rhythm.',
      'Record the whole clip at the end and compare with the original.',
    ],
  },
  {
    id: 'S-mock',
    skill: 'speaking',
    title: 'Full speaking mock with a partner',
    minutes: 20,
    focus: 'Nerves and timing in the real interview',
    steps: [
      'Ask a friend to play the examiner and follow the three-part format.',
      'Record it, then run the Speaking self-check together.',
      'Pick one thing to change and try the same topics again the next day.',
    ],
  },
];

export function drillsForSkill(skill: Skill): Drill[] {
  return DRILLS.filter((drill) => drill.skill === skill);
}

export function findDrill(id: string): Drill | undefined {
  return DRILLS.find((drill) => drill.id === id);
}
