/**
 * The study routines behind an IELTS sprint: daily habits, the review
 * routine after each mock, computer-delivered test tips, question types and
 * the reasons answers go wrong. Written for this project.
 */

import type { Skill } from './bands.ts';

export interface Habit {
  id: string;
  minutes: number;
  title: string;
  detail: string;
}

/** About 30 minutes, every day, on top of the plan. */
export const DAILY_HABITS: Habit[] = [
  {
    id: 'habit-speaking',
    minutes: 15,
    title: 'Speak out loud and record it',
    detail: 'Pick a topic, talk for 2 minutes, record it, listen back once and say it again better.',
  },
  {
    id: 'habit-reading',
    minutes: 15,
    title: 'Read one academic article and keep 5 phrases',
    detail: 'Read a short article from a science or news site and write down 5 phrases you could reuse in Writing or Speaking.',
  },
];

/** What to do after every full mock, in order (about 2 hours). */
export const REVIEW_ROUTINE: string[] = [
  'Mark Listening and Reading and write down your band for each.',
  'For every wrong answer, log the question type and why it was wrong: missed paraphrase, ran out of time, spelling, or did not know the word.',
  'Score each essay on the four criteria (task, organisation, vocabulary, grammar) and rewrite the weakest paragraph.',
  'Listen to your Speaking recording once and note repeated grammar errors and filler words.',
  'Move your top 3 reasons and question types into the next days of practice.',
];

export interface TestTip {
  skill: Skill | 'general';
  title: string;
  tip: string;
}

/** Tips for the computer-delivered test. */
export const COMPUTER_TEST_TIPS: TestTip[] = [
  {
    skill: 'general',
    title: 'Practise on a screen',
    tip: 'Do every mock on a screen with typed answers. The computer test gives no paper transfer time, so practise exactly the way you will sit it.',
  },
  {
    skill: 'listening',
    title: 'Type as you listen',
    tip: 'You type answers while the recording plays and get only about 2 minutes to check at the end. Spelling counts, so check plurals and capitals as you go.',
  },
  {
    skill: 'reading',
    title: 'Use highlight and notes',
    tip: 'Use the highlight and note tools on the passage. There is no extra time, so keep 2 minutes at the end of the hour to fill every blank. A blank always scores zero.',
  },
  {
    skill: 'writing',
    title: 'Task 2 first',
    tip: 'Task 2 carries twice the marks of Task 1, so many students write it first (40 minutes). The screen shows your word count: aim for 260 to 280 words in Task 2 and 160 to 180 in Task 1.',
  },
  {
    skill: 'writing',
    title: 'Typing speed',
    tip: 'Aim to type a full Task 2 in about 30 minutes, leaving 5 minutes to plan and 5 to check. Practise typing essays, not writing them by hand.',
  },
  {
    skill: 'speaking',
    title: 'Video-call Speaking',
    tip: 'At some centres the examiner joins by video call with a headset. Practise with a friend on a video call at least twice before the test.',
  },
];

export const QUESTION_TYPES: Record<Exclude<Skill, 'speaking'> | 'speaking', string[]> = {
  listening: ['Form or note completion', 'Multiple choice', 'Map or plan labelling', 'Matching', 'Sentence completion', 'Table or flow-chart completion'],
  reading: ['True / False / Not Given', 'Yes / No / Not Given', 'Matching headings', 'Matching information', 'Multiple choice', 'Sentence completion', 'Summary completion', 'Short answer'],
  writing: ['Task 1 overview', 'Task 1 data accuracy', 'Task 2 position', 'Task 2 idea development', 'Paragraphing', 'Grammar accuracy', 'Vocabulary range'],
  speaking: ['Part 1 short answers', 'Part 2 long turn', 'Part 3 discussion', 'Fluency (pauses)', 'Pronunciation', 'Grammar accuracy'],
};

export const ERROR_REASONS = [
  'Missed the paraphrase',
  'Ran out of time',
  'Spelling or plural',
  'Did not know the word',
  'Misread the question',
  'Grammar mistake',
  'Other',
] as const;

export type ErrorReason = (typeof ERROR_REASONS)[number];
