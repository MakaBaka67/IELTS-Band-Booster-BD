import { test } from 'node:test';
import assert from 'node:assert/strict';

import {
  COMPUTER_TEST_TIPS,
  DAILY_HABITS,
  DRILLS,
  REVIEW_ROUTINE,
  reasonSummary,
  topWeakSpots,
  weeklyPracticeSet,
  type ErrorEntry,
  LANGUAGE_TIPS,
  SKILLS,
  ruleBasedPlan,
  ruleBasedSchedule,
  ruleBasedWeaknessAnalysis,
  ruleBasedWritingEvaluation,
  tipsForLanguage,
  analyzeWriting,
  focusShare,
  generatePlan,
  minSumForOverall,
  mockTrend,
  overallBand,
  placeMocks,
  planToIcs,
  rawScoreNeeded,
  rawScoreTable,
  rawScoreToBand,
  roundToOverall,
  routesToOverall,
  scoreRubric,
  sumBands,
  weakestSkill,
  checkAnswer,
  digitsOut,
  normaliseDate,
  ordinalWord,
  spellOut,
  wordCount,
  type SkillBands,
} from './index.ts';

const all = (b: number): SkillBands => ({ listening: b, reading: b, writing: b, speaking: b });

test('overall band rounding follows the quarter-band rule', () => {
  assert.equal(roundToOverall(6.125), 6);
  assert.equal(roundToOverall(6.25), 6.5);
  assert.equal(roundToOverall(6.625), 6.5);
  assert.equal(roundToOverall(6.75), 7);
  assert.equal(roundToOverall(6.875), 7);
  assert.equal(overallBand({ listening: 6.5, reading: 6, writing: 5.5, speaking: 5.5 }), 6);
  assert.equal(overallBand({ listening: 8, reading: 7.5, writing: 6.5, speaking: 7 }), 7.5);
});

test('minimum sum for an overall band', () => {
  assert.equal(minSumForOverall(7.5), 29);
  assert.equal(minSumForOverall(7), 27);
  assert.equal(minSumForOverall(6.5), 25);
  // every sum at the minimum really rounds to the target
  for (let t = 1; t <= 9; t += 0.5) assert.equal(roundToOverall(minSumForOverall(t) / 4), t);
});

test('routes to a target overall are minimal and cheapest first', () => {
  const routes = routesToOverall(all(6), 7.5, { limit: 5 });
  assert.ok(routes.length > 0);
  for (const r of routes) {
    assert.equal(sumBands(r.bands), 29);
    assert.equal(r.overall, 7.5);
    for (const s of SKILLS) assert.ok(r.bands[s] >= 6);
  }
  for (let i = 1; i < routes.length; i++) assert.ok(routes[i].effort >= routes[i - 1].effort);
  // receptive skills are the cheaper ones to raise
  const best = routes[0];
  assert.ok(best.bands.listening + best.bands.reading >= best.bands.writing + best.bands.speaking);
});

test('routes respect per-skill minimums and ceilings', () => {
  const routes = routesToOverall(all(6), 7, { minimumPerSkill: { writing: 6.5 }, limit: 10 });
  assert.ok(routes.every((r) => r.bands.writing >= 6.5));
  assert.deepEqual(routesToOverall(all(6), 8, { ceilingPerSkill: all(7) }), []);
  // already at target: one route with no steps
  const done = routesToOverall(all(8), 7);
  assert.equal(done.length, 1);
  assert.equal(done[0].totalSteps, 0);
});

test('weakest skill uses the gap to target first', () => {
  const current = { listening: 6, reading: 6.5, writing: 6, speaking: 5.5 };
  assert.equal(weakestSkill(current), 'speaking');
  assert.equal(weakestSkill(current, { listening: 6, reading: 6.5, writing: 7.5, speaking: 6 }), 'writing');
});

test('raw scores convert to approximate bands', () => {
  assert.equal(rawScoreToBand(30, 'listening').band, 7);
  assert.equal(rawScoreToBand(29, 'listening').band, 6.5);
  assert.equal(rawScoreToBand(40, 'listening').band, 9);
  assert.equal(rawScoreToBand(33, 'academic-reading').band, 7.5);
  assert.equal(rawScoreToBand(34, 'general-reading').band, 7);
  assert.equal(rawScoreToBand(5, 'listening').band, null);
  assert.equal(rawScoreToBand(41, 'listening').band, null);
  assert.equal(rawScoreNeeded(7, 'listening'), 30);
  assert.equal(rawScoreNeeded(9.5, 'listening'), null);
  for (const t of ['listening', 'academic-reading', 'general-reading'] as const) {
    const table = rawScoreTable(t);
    assert.equal(table[0].to, 40);
    for (let i = 1; i < table.length; i++) assert.equal(table[i].to, table[i - 1].from - 1);
  }
});

test('mocks are spaced with room for review and a dress rehearsal before the test', () => {
  assert.deepEqual(placeMocks(20, 3), [0, 9, 17]);
  assert.deepEqual(placeMocks(6, 1), [4]);
  assert.deepEqual(placeMocks(3, 0), []);
  const p = placeMocks(5, 3);
  for (let i = 1; i < p.length; i++) assert.ok(p[i] - p[i - 1] >= 2);
});

test('focus share adds to 100 and favours the biggest gap', () => {
  const share = focusShare({ listening: 7, reading: 7, writing: 5.5, speaking: 6 }, { listening: 7, reading: 7, writing: 7, speaking: 7 });
  assert.equal(SKILLS.reduce((t, s) => t + share[s], 0), 100);
  assert.ok(share.writing > share.speaking);
  assert.ok(share.speaking > share.listening);
  assert.ok(SKILLS.every((s) => share[s] >= 10));
});

test('plan covers every day up to the test with mocks, reviews and a light last day', () => {
  const plan = generatePlan({
    startDate: '2027-03-01',
    testDate: '2027-03-21',
    current: { listening: 6.5, reading: 6, writing: 5.5, speaking: 6 },
    target: all(7),
    minutesPerDay: 90,
  });
  assert.equal(plan.days.length, 21);
  assert.equal(plan.days[0].date, '2027-03-01');
  assert.equal(plan.days[20].type, 'test');
  assert.equal(plan.days[19].type, 'taper');
  assert.equal(plan.mockDates.length, 4);
  assert.equal(plan.mockDates[0], '2027-03-01');
  assert.equal(plan.mockDates.at(-1), '2027-03-18');
  for (const d of plan.days) {
    if (d.type === 'mock') {
      const next = plan.days[d.dayNumber];
      assert.ok(next.type === 'review' || next.type === 'taper');
    }
    if (d.type === 'study') assert.equal(d.blocks.reduce((t, b) => t + b.minutes, 0), 90);
  }
  const studyMinutes = { listening: 0, reading: 0, writing: 0, speaking: 0 } as SkillBands;
  for (const d of plan.days) if (d.type === 'study') for (const b of d.blocks) studyMinutes[b.skill] += b.minutes;
  assert.equal(Object.entries(studyMinutes).sort((a, b) => b[1] - a[1])[0][0], 'writing');
});

test('plan handles rest days, bad dates and tiny windows', () => {
  const withRest = generatePlan({ startDate: '2027-03-01', testDate: '2027-03-15', current: all(6), target: all(6.5), minutesPerDay: 60, restWeekdays: [5] });
  assert.ok(withRest.days.some((d) => d.type === 'rest'));
  assert.equal(generatePlan({ startDate: '2027-03-10', testDate: '2027-03-01', current: all(6), target: all(7), minutesPerDay: 60 }).days.length, 0);
  assert.equal(generatePlan({ startDate: 'tomorrow', testDate: '2027-03-01', current: all(6), target: all(7), minutesPerDay: 60 }).days.length, 0);
  const short = generatePlan({ startDate: '2027-03-01', testDate: '2027-03-03', current: all(6), target: all(7.5), minutesPerDay: 20 });
  assert.equal(short.mockDates.length, 0);
  assert.ok(short.warnings.length >= 2);
});

test('calendar export lists key days with CRLF line endings', () => {
  const plan = generatePlan({ startDate: '2027-03-01', testDate: '2027-03-21', current: all(6), target: all(7), minutesPerDay: 60 });
  const ics = planToIcs(plan, { stamp: '20270101T000000Z' });
  assert.ok(ics.startsWith('BEGIN:VCALENDAR\r\n'));
  assert.ok(ics.endsWith('END:VCALENDAR\r\n'));
  const events = ics.split('BEGIN:VEVENT').length - 1;
  const keyDays = plan.days.filter((d) => ['mock', 'review', 'taper', 'test'].includes(d.type)).length;
  assert.equal(events, keyDays);
  assert.ok(ics.includes('DTSTART;VALUE=DATE:20270321'));
  assert.ok(ics.split('\r\n').every((line) => line.length <= 75));
});

test('rubric self-check is conservative and names a focus', () => {
  const none = scoreRubric('writing-task2', {});
  assert.equal(none.roughBand, 4.5);
  const ticks: Record<string, boolean> = {};
  for (const id of ['tr', 'cc', 'lr', 'gra']) for (let i = 0; i < 5; i++) ticks[`${id}:${i}`] = true;
  ticks['gra:0'] = false;
  const most = scoreRubric('writing-task2', ticks);
  assert.equal(most.focus.id, 'gra');
  assert.ok(most.roughBand <= 7.5);
});

test('writing self-check awards band 6 at exactly half and rounds the mean down', () => {
  for (const [rubric, task] of [['writing-task1', 'ta'], ['writing-task2', 'tr']] as const) {
    const ticks: Record<string, boolean> = {};
    for (const id of [task, 'cc', 'lr', 'gra']) {
      ticks[`${id}:0`] = true;
      ticks[`${id}:2`] = true;
    }
    // The task criterion has five boxes, so check both sides of halfway.
    const below = scoreRubric(rubric, ticks);
    assert.deepEqual(below.criteria.map(c => [c.ticked, c.total, c.roughBand]), [
      [2, 5, 5.5], [2, 4, 6], [2, 4, 6], [2, 4, 6],
    ]);
    assert.equal(below.focus.id, task);
    assert.equal(below.roughBand, 5.5);
    ticks[`${task}:4`] = true;
    const above = scoreRubric(rubric, ticks);
    assert.equal(above.criteria[0].roughBand, 6);
    assert.equal(above.roughBand, 6);
  }
});

test('speaking self-check counts fluency and pronunciation and finds the weakest share', () => {
  const ticks = {
    'fc:0': true, 'fc:3': true, 'lr:0': true, 'lr:1': true,
    'gra:2': true, 'p:1': true, 'p:2': true,
  };
  const result = scoreRubric('speaking', ticks);
  assert.deepEqual(result.criteria.map(c => [c.id, c.roughBand, c.missing.length]), [
    ['fc', 6, 2], ['lr', 6, 2], ['gra', 5, 2], ['p', 6, 2],
  ]);
  assert.equal(result.focus.id, 'gra');
  assert.equal(result.roughBand, 5.5);
  const improved = scoreRubric('speaking', { ...ticks, 'gra:0': true });
  assert.equal(improved.criteria[2].roughBand, 6.5);
  assert.equal(improved.roughBand, 6);
});

test('writing checks flag length, repetition and contractions', () => {
  const short = analyzeWriting("Technology is important. Technology helps people. Technology technology technology. Don't forget it.", 'task2');
  assert.ok(short.words < 250);
  assert.ok(short.notes[0].includes('at least 250'));
  assert.ok(short.overusedWords.some((w) => w.word === 'technology'));
  assert.equal(short.contractions, 1);
  const empty = analyzeWriting('', 'task1');
  assert.equal(empty.words, 0);
});

test('mock trend finds the next skill to work on', () => {
  const trend = mockTrend(
    [
      { id: '2', date: '2027-03-10', listeningRaw: 31, readingRaw: 30, readingTest: 'academic-reading', writing: 6, speaking: 6.5 },
      { id: '1', date: '2027-03-01', listeningRaw: 27, readingRaw: 28, readingTest: 'academic-reading', writing: 6, speaking: 6 },
    ],
    all(7),
  );
  assert.equal(trend.results[0].entry.id, '1');
  assert.equal(trend.latest?.bands.listening, 7);
  assert.equal(trend.change.listening, 0.5);
  assert.equal(trend.nextFocus, 'writing');
  assert.deepEqual(trend.slipped, []);
});

test('language tips are complete and have unique ids', () => {
  const ids = new Set<string>();
  for (const set of LANGUAGE_TIPS) {
    assert.ok(set.tips.length >= 5);
    for (const tip of set.tips) {
      assert.ok(!ids.has(tip.id), `duplicate id ${tip.id}`);
      ids.add(tip.id);
      for (const field of [tip.title, tip.why, tip.wrong, tip.right, tip.practice]) assert.ok(field.length > 3);
      assert.notEqual(tip.wrong, tip.right);
    }
  }
  assert.equal(tipsForLanguage('bn')?.name, 'Bangla');
});

test('drill ids are unique and every skill has drills', () => {
  const ids = DRILLS.map((d) => d.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const s of SKILLS) assert.ok(DRILLS.filter((d) => d.skill === s).length >= 3);
});

test('rule-based fallbacks return the shapes the app expects', () => {
  const plan = ruleBasedPlan({ durationDays: 20, currentBands: { overall: 6 }, targetBands: { overall: 7 }, examType: 'academic' });
  assert.equal(plan.phases.length, 3);
  const w = plan.overview.moduleWeights;
  assert.equal(w.listening + w.reading + w.writing + w.speaking, 100);
  for (const minutes of [20, 30, 46, 60, 90, 91, 100, 150, 480]) {
    const schedule = ruleBasedSchedule({ dayNumber: 2, availableMinutesToday: minutes });
    const durations = schedule.tasks.map((task: { durationMinutes: number }) => task.durationMinutes);
    assert.ok(durations.every((d: number) => d > 0), `positive durations for ${minutes} min`);
    assert.ok(durations.reduce((a: number, b: number) => a + b, 0) <= minutes);
  }
  const evaluation = ruleBasedWritingEvaluation({ taskType: 'task2', studentSubmission: 'Short essay. '.repeat(20) });
  assert.ok(evaluation.estimatedOverallBand <= 5.5);
  assert.ok(evaluation.priorityNextSteps.length > 0);
  assert.ok(ruleBasedWeaknessAnalysis().severityMatrix.length > 0);
});

test('sprint drills: dates accept common formats but need correct month spelling', () => {
  assert.equal(normaliseDate('23 March'), '23 March');
  assert.equal(normaliseDate('23rd march'), '23 March');
  assert.equal(normaliseDate('March 23'), '23 March');
  assert.equal(normaliseDate('the 14th of January'), '14 January');
  assert.equal(normaliseDate('14 Janury'), null);
  assert.equal(normaliseDate('40 May'), null);
});

test('sprint drills: answer checks forgive spaces and capitals, not spelling', () => {
  assert.equal(checkAnswer('text', '  Fairbrook ', 'fairbrook'), true);
  assert.equal(checkAnswer('text', 'Fairbrok', 'fairbrook'), false);
  assert.equal(checkAnswer('text', 'tax  reductions', 'tax reductions'), true);
  assert.equal(checkAnswer('text', 'tax reduction', 'tax reductions'), false);
  assert.equal(checkAnswer('digits', '07944 261385', '07944261385'), true);
  assert.equal(checkAnswer('price', '£12.50', '12.5'), true);
  assert.equal(checkAnswer('price', '12.05', '12.5'), false);
  assert.equal(checkAnswer('date', '14th January', '14 January'), true);
  assert.equal(checkAnswer('number', '30', '13'), false);
  assert.equal(checkAnswer('text', '', ''), false);
});

test('sprint drills: spelling and number read-outs use "double"', () => {
  assert.equal(spellOut('Fairbrook'), 'F, A, I, R, B, R, double O, K');
  assert.equal(digitsOut('07944'), 'oh seven nine double four');
  assert.equal(ordinalWord(1), 'first');
  assert.equal(ordinalWord(23), 'twenty-third');
  assert.equal(ordinalWord(31), 'thirty-first');
  assert.throws(() => ordinalWord(0));
  assert.equal(wordCount('  one two   three '), 3);
  assert.equal(wordCount(''), 0);
});

test('a 19-day sprint has Build, Push and Sharpen, 4 mocks and a dress rehearsal at real times', () => {
  const plan = generatePlan({
    startDate: '2027-03-01',
    testDate: '2027-03-20',
    current: all(6),
    target: { listening: 8, reading: 7.5, writing: 7, speaking: 7 },
    minutesPerDay: 180,
    longDays: [5, 6],
    minutesOnLongDays: 330,
    mockCount: 4,
    testTimes: { speaking: '15:20', written: '17:30' },
    weakSpots: ['Reading: Matching headings', 'Listening: Map labelling'],
  });
  assert.equal(plan.mockDates.length, 4);
  const phases = new Set(plan.days.map((d) => d.phase));
  assert.deepEqual([...phases], ['Build', 'Push', 'Sharpen']);
  const lastMock = plan.days.filter((d) => d.type === 'mock').at(-1)!;
  assert.ok(lastMock.label.includes('dress rehearsal'));
  assert.ok(lastMock.label.includes('15:20') && lastMock.label.includes('17:30'));
  assert.equal(lastMock.phase, 'Sharpen');
  assert.ok(plan.days.filter((d) => d.type !== 'test').every((d) => d.habits));
  assert.equal(plan.days.at(-1)!.habits, false);
  const weakDays = plan.days.filter((d) => d.blocks.some((b) => b.drillId === 'weak-spots'));
  assert.ok(weakDays.length > 0 && weakDays.every((d) => d.phase !== 'Build'));
  const friday = plan.days.find((d) => d.type === 'study' && new Date(d.date + 'T00:00:00Z').getUTCDay() === 5)!;
  assert.equal(friday.blocks.reduce((t, b) => t + b.minutes, 0), 330);
});

test('habits, review routine and computer test tips are filled in', () => {
  assert.equal(DAILY_HABITS.reduce((t, h) => t + h.minutes, 0), 30);
  assert.equal(REVIEW_ROUTINE.length, 5);
  for (const s of SKILLS) assert.ok(COMPUTER_TEST_TIPS.some((t) => t.skill === s));
});

test('error log ranks weak question types with recent errors counting more', () => {
  const e = (date: string, skill: 'reading' | 'listening', questionType: string, reason: ErrorEntry['reason']): ErrorEntry =>
    ({ id: Math.random().toString(), date, source: 'Mock', skill, questionType, reason, fix: '' });
  const entries = [
    e('2027-03-01', 'reading', 'Matching headings', 'Missed the paraphrase'),
    e('2027-03-01', 'reading', 'Matching headings', 'Missed the paraphrase'),
    e('2027-03-01', 'listening', 'Multiple choice', 'Misread the question'),
    e('2027-03-06', 'reading', 'True / False / Not Given', 'Missed the paraphrase'),
    e('2027-03-12', 'listening', 'Map or plan labelling', 'Spelling or plural'),
    e('2027-03-12', 'listening', 'Map or plan labelling', 'Ran out of time'),
  ];
  const top = topWeakSpots(entries, 3);
  assert.equal(top.length, 3);
  assert.equal(top[0].questionType, 'Map or plan labelling');
  assert.equal(top[1].questionType, 'Matching headings');
  assert.equal(top[1].mainReason, 'Missed the paraphrase');
  assert.equal(reasonSummary(entries)[0].reason, 'Missed the paraphrase');
  assert.deepEqual(topWeakSpots([]), []);
});

test('weekly practice set targets the weakest skill and fits the time', () => {
  const set = weeklyPracticeSet({ listening: 7, reading: 7, writing: 5.5, speaking: 6.5 }, all(7), 40);
  assert.equal(set.skill, 'writing');
  assert.ok(set.minutes <= 40 && set.minutes >= 20);
  assert.ok(set.drills.every((d) => d.skill === 'writing'));
  const next = weeklyPracticeSet({ listening: 7, reading: 7, writing: 5.5, speaking: 6.5 }, all(7), 40, 1);
  assert.notDeepEqual(next.drills.map((d) => d.id), set.drills.map((d) => d.id));
});
