import React, { useEffect, useMemo, useState } from 'react';
import { Calculator, CalendarDays, ClipboardCheck, LineChart, ListChecks, Download, Trash2, Languages } from 'lucide-react';
import type { StudentProfile } from '../types/ielts';
import {
  DRILLS,
  LANGUAGE_TIPS,
  RAW_SCORE_TEST_LABELS,
  RUBRICS,
  SKILLS,
  SKILL_LABELS,
  generatePlan,
  localToday,
  addDays,
  minSumForOverall,
  mockTrend,
  overallBand,
  planToIcs,
  rawScoreNeeded,
  rawScoreTable,
  rawScoreToBand,
  routesToOverall,
  scoreRubric,
  sumBands,
  type MockEntry,
  type RawScoreTest,
  type RubricId,
  type Skill,
  type SkillBands,
} from '../core';

const BAND_OPTIONS = Array.from({ length: 19 }, (_, i) => i / 2);
const MOCK_LOG_KEY = 'ielts_band_booster_mock_log_v1';
const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

type ToolId = 'calculator' | 'converter' | 'planner' | 'mocks' | 'selfcheck' | 'tips';

const TOOLS: Array<{ id: ToolId; label: string; icon: React.ReactNode }> = [
  { id: 'calculator', label: 'Band calculator', icon: <Calculator className="w-4 h-4" /> },
  { id: 'converter', label: 'Score converter', icon: <ListChecks className="w-4 h-4" /> },
  { id: 'planner', label: 'Study planner', icon: <CalendarDays className="w-4 h-4" /> },
  { id: 'mocks', label: 'Mock log', icon: <LineChart className="w-4 h-4" /> },
  { id: 'selfcheck', label: 'Self-check', icon: <ClipboardCheck className="w-4 h-4" /> },
  { id: 'tips', label: 'Tips for Bangla speakers', icon: <Languages className="w-4 h-4" /> },
];

const card = 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xs space-y-5';
const label = 'block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1';
const input =
  'w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-white bg-white dark:bg-slate-800 focus:outline-hidden focus:ring-2 focus:ring-teal-500';
const primaryButton =
  'px-4 py-2 bg-slate-900 dark:bg-teal-600 hover:bg-slate-800 dark:hover:bg-teal-500 text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer disabled:opacity-50';

function fromProfile(profile: StudentProfile | null, which: 'currentBands' | 'targetBands', fallback: number): SkillBands {
  const b = profile?.[which];
  return {
    listening: b?.listening ?? fallback,
    reading: b?.reading ?? fallback,
    writing: b?.writing ?? fallback,
    speaking: b?.speaking ?? fallback,
  };
}

function BandSelect({ value, onChange, id }: { value: number; onChange: (v: number) => void; id: string }) {
  return (
    <select id={id} className={input} value={value} onChange={(e) => onChange(Number(e.target.value))}>
      {BAND_OPTIONS.map((b) => (
        <option key={b} value={b}>
          {b.toFixed(1)}
        </option>
      ))}
    </select>
  );
}

function SkillBandInputs({ title, bands, onChange, idPrefix }: { title: string; bands: SkillBands; onChange: (b: SkillBands) => void; idPrefix: string }) {
  return (
    <fieldset className="space-y-2">
      <legend className="text-xs font-bold text-slate-900 dark:text-white mb-1">{title}</legend>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {SKILLS.map((skill) => (
          <div key={skill}>
            <label htmlFor={`${idPrefix}-${skill}`} className={label}>
              {SKILL_LABELS[skill]}
            </label>
            <BandSelect id={`${idPrefix}-${skill}`} value={bands[skill]} onChange={(v) => onChange({ ...bands, [skill]: v })} />
          </div>
        ))}
      </div>
    </fieldset>
  );
}

function downloadFile(name: string, content: string, type: string) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

/* ---------------------------------------------------------------- calculator */

function BandCalculator({ profile }: { profile: StudentProfile | null }) {
  const [bands, setBands] = useState<SkillBands>(() => fromProfile(profile, 'currentBands', 6));
  const [targetOverall, setTargetOverall] = useState<number>(profile?.targetBands.overall ?? 7);
  const [minimumPerSkill, setMinimumPerSkill] = useState<number>(0);

  const overall = overallBand(bands);
  const sum = sumBands(bands);
  const needed = minSumForOverall(targetOverall);
  const routes = useMemo(
    () =>
      routesToOverall(bands, targetOverall, {
        minimumPerSkill: minimumPerSkill > 0 ? { listening: minimumPerSkill, reading: minimumPerSkill, writing: minimumPerSkill, speaking: minimumPerSkill } : undefined,
      }),
    [bands, targetOverall, minimumPerSkill],
  );

  return (
    <div className={card}>
      <div>
        <h2 className="text-lg font-bold font-serif text-slate-900 dark:text-white">Band calculator</h2>
        <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
          The overall band is the average of the four skills, rounded to the nearest half band. An average ending in .25 rounds up to .5, and .75 rounds up to the next band.
        </p>
      </div>

      <SkillBandInputs title="Your skill bands" bands={bands} onChange={setBands} idPrefix="calc" />

      <div className="grid grid-cols-2 gap-3">
        <div className="p-4 rounded-xl bg-teal-50 dark:bg-slate-800 border border-teal-200 dark:border-teal-800 text-center">
          <div className="text-xs font-semibold text-teal-900 dark:text-teal-200">Overall band</div>
          <div className="text-3xl font-bold font-mono text-teal-950 dark:text-teal-50">{overall.toFixed(1)}</div>
        </div>
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-center">
          <div className="text-xs font-semibold text-slate-700 dark:text-slate-200">Sum of the four</div>
          <div className="text-3xl font-bold font-mono text-slate-900 dark:text-white">{sum.toFixed(1)}</div>
        </div>
      </div>

      <div className="border-t border-slate-100 dark:border-slate-800 pt-5 space-y-3">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white">What do I need for my target?</h3>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="calc-target" className={label}>
              Target overall
            </label>
            <BandSelect id="calc-target" value={targetOverall} onChange={setTargetOverall} />
          </div>
          <div>
            <label htmlFor="calc-min" className={label}>
              No skill below (optional)
            </label>
            <BandSelect id="calc-min" value={minimumPerSkill} onChange={setMinimumPerSkill} />
          </div>
        </div>
        <p className="text-xs text-slate-700 dark:text-slate-300">
          Overall {targetOverall.toFixed(1)} needs the four bands to add up to at least <strong>{needed.toFixed(1)}</strong>
          {sum >= needed ? '. You already have that.' : `, which is ${(needed - sum).toFixed(1)} more than now.`}
        </p>
        {routes.length === 0 ? (
          <p className="text-xs text-amber-700 dark:text-amber-400">No combination of bands reaches that target with these limits.</p>
        ) : (
          <ol className="space-y-2">
            {routes.map((route, i) => (
              <li key={i} className="p-3 rounded-xl border border-slate-200 dark:border-slate-700 text-xs flex flex-wrap items-center gap-x-4 gap-y-1">
                <span className="font-bold text-slate-900 dark:text-white">Route {i + 1}</span>
                {SKILLS.map((s) => (
                  <span key={s} className={route.steps[s] > 0 ? 'text-teal-800 dark:text-teal-300 font-semibold' : 'text-slate-500 dark:text-slate-400'}>
                    {SKILL_LABELS[s]} {route.bands[s].toFixed(1)}
                    {route.steps[s] > 0 ? ` (+${(route.steps[s] / 2).toFixed(1)})` : ''}
                  </span>
                ))}
              </li>
            ))}
          </ol>
        )}
        <p className="text-[11px] text-slate-500 dark:text-slate-400">
          Routes are sorted by a rough effort score: Listening and Reading usually move faster than Writing and Speaking, and each step gets harder higher up.
        </p>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- converter */

function ScoreConverter() {
  const [test, setTest] = useState<RawScoreTest>('listening');
  const [raw, setRaw] = useState<string>('30');
  const [wanted, setWanted] = useState<number>(7);
  const result = rawScoreToBand(Number(raw), test);
  const needed = rawScoreNeeded(wanted, test);

  return (
    <div className={card}>
      <div>
        <h2 className="text-lg font-bold font-serif text-slate-900 dark:text-white">Listening and Reading score converter</h2>
        <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
          Turn correct answers out of 40 into an approximate band. The exact conversion changes slightly between test versions.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label htmlFor="conv-test" className={label}>
            Test
          </label>
          <select id="conv-test" className={input} value={test} onChange={(e) => setTest(e.target.value as RawScoreTest)}>
            {(Object.keys(RAW_SCORE_TEST_LABELS) as RawScoreTest[]).map((t) => (
              <option key={t} value={t}>
                {RAW_SCORE_TEST_LABELS[t]}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="conv-raw" className={label}>
            Correct answers (0 to 40)
          </label>
          <input id="conv-raw" type="number" min={0} max={40} className={input} value={raw} onChange={(e) => setRaw(e.target.value)} />
        </div>
        <div className="p-3 rounded-xl bg-teal-50 dark:bg-slate-800 border border-teal-200 dark:border-teal-800 text-center">
          <div className="text-xs font-semibold text-teal-900 dark:text-teal-200">Approximate band</div>
          <div className="text-2xl font-bold font-mono text-teal-950 dark:text-teal-50">{result.band === null ? '–' : result.band.toFixed(1)}</div>
          <div className="text-[11px] text-slate-600 dark:text-slate-400">{result.note}</div>
        </div>
      </div>

      <div className="flex flex-wrap items-end gap-3 text-xs text-slate-700 dark:text-slate-300">
        <div className="w-32">
          <label htmlFor="conv-wanted" className={label}>
            Band I want
          </label>
          <BandSelect id="conv-wanted" value={wanted} onChange={setWanted} />
        </div>
        <p className="pb-2">
          {needed === null ? 'That band is outside the table.' : (
            <>
              Aim for at least <strong>{needed} correct out of 40</strong>.
            </>
          )}
        </p>
      </div>

      <table className="w-full text-xs border-collapse">
        <thead>
          <tr className="text-left text-slate-600 dark:text-slate-400 border-b border-slate-200 dark:border-slate-700">
            <th className="py-1.5">Correct answers</th>
            <th className="py-1.5">Band</th>
          </tr>
        </thead>
        <tbody>
          {rawScoreTable(test).map((row) => (
            <tr key={row.band} className="border-b border-slate-100 dark:border-slate-800 text-slate-800 dark:text-slate-200 font-mono">
              <td className="py-1">{row.from === row.to ? row.from : `${row.from} to ${row.to}`}</td>
              <td className="py-1">{row.band.toFixed(1)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ---------------------------------------------------------------- planner */

function StudyPlanner({ profile }: { profile: StudentProfile | null }) {
  const today = localToday();
  const [startDate, setStartDate] = useState<string>(today);
  const [testDate, setTestDate] = useState<string>(profile?.examDate || addDays(today, 28));
  const [current, setCurrent] = useState<SkillBands>(() => fromProfile(profile, 'currentBands', 6));
  const [target, setTarget] = useState<SkillBands>(() => fromProfile(profile, 'targetBands', 7));
  const [minutes, setMinutes] = useState<number>(profile ? Math.round(profile.dailyHoursGoal * 60) : 90);
  const [restDay, setRestDay] = useState<number>(-1);
  const [showAll, setShowAll] = useState<boolean>(false);

  const plan = useMemo(
    () => generatePlan({ startDate, testDate, current, target, minutesPerDay: minutes, restWeekdays: restDay >= 0 ? [restDay] : [] }),
    [startDate, testDate, current, target, minutes, restDay],
  );
  const visibleDays = showAll ? plan.days : plan.days.slice(0, 14);
  const drillById = useMemo(() => new Map(DRILLS.map((d) => [d.id, d])), []);

  return (
    <div className={card}>
      <div>
        <h2 className="text-lg font-bold font-serif text-slate-900 dark:text-white">Study planner</h2>
        <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
          Builds a day-by-day plan on your device: full mocks spaced out, a review day after each, more time on the skills furthest from target and a light day before the test.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div>
          <label htmlFor="plan-start" className={label}>
            Start date
          </label>
          <input id="plan-start" type="date" className={input} value={startDate} onChange={(e) => setStartDate(e.target.value)} />
        </div>
        <div>
          <label htmlFor="plan-test" className={label}>
            Test date
          </label>
          <input id="plan-test" type="date" className={input} value={testDate} onChange={(e) => setTestDate(e.target.value)} />
        </div>
        <div>
          <label htmlFor="plan-minutes" className={label}>
            Minutes per day
          </label>
          <input id="plan-minutes" type="number" min={15} max={600} step={15} className={input} value={minutes} onChange={(e) => setMinutes(Number(e.target.value))} />
        </div>
        <div>
          <label htmlFor="plan-rest" className={label}>
            Weekly rest day
          </label>
          <select id="plan-rest" className={input} value={restDay} onChange={(e) => setRestDay(Number(e.target.value))}>
            <option value={-1}>None</option>
            {WEEKDAYS.map((d, i) => (
              <option key={d} value={i}>
                {d}
              </option>
            ))}
          </select>
        </div>
      </div>

      <SkillBandInputs title="Current bands" bands={current} onChange={setCurrent} idPrefix="plan-current" />
      <SkillBandInputs title="Target bands" bands={target} onChange={setTarget} idPrefix="plan-target" />

      {plan.warnings.length > 0 && (
        <ul className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 text-xs text-amber-900 dark:text-amber-200 list-disc pl-6 space-y-1">
          {plan.warnings.map((w, i) => (
            <li key={i}>{w}</li>
          ))}
        </ul>
      )}

      {plan.days.length > 0 && (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            {SKILLS.map((s: Skill) => (
              <div key={s} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <div className="text-slate-600 dark:text-slate-400">{SKILL_LABELS[s]} share</div>
                <div className="font-mono font-bold text-slate-900 dark:text-white text-lg">{plan.focusShare[s]}%</div>
              </div>
            ))}
          </div>
          <p className="text-xs text-slate-700 dark:text-slate-300">
            {plan.days.length - 1} days before the test, {plan.mockDates.length} full mock{plan.mockDates.length === 1 ? '' : 's'}
            {plan.mockDates.length > 0 ? `: ${plan.mockDates.join(', ')}` : ''}. Overall now {plan.currentOverall.toFixed(1)}, target {plan.targetOverall.toFixed(1)}.
          </p>
          <div className="flex flex-wrap gap-2">
            <button className={primaryButton} onClick={() => downloadFile('ielts-study-plan.ics', planToIcs(plan), 'text/calendar')}>
              <span className="inline-flex items-center gap-1.5">
                <Download className="w-3.5 h-3.5" /> Add key days to my calendar (.ics)
              </span>
            </button>
            <button
              className="px-4 py-2 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-xs font-semibold rounded-lg cursor-pointer"
              onClick={() => downloadFile('ielts-study-plan-full.ics', planToIcs(plan, { includeStudyDays: true }), 'text/calendar')}
            >
              Every day (.ics)
            </button>
          </div>

          <ol className="space-y-2">
            {visibleDays.map((day) => (
              <li
                key={day.date}
                className={`p-3 rounded-xl border text-xs ${
                  day.type === 'mock' || day.type === 'test'
                    ? 'border-teal-300 dark:border-teal-700 bg-teal-50/60 dark:bg-teal-950/30'
                    : 'border-slate-200 dark:border-slate-700'
                }`}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-bold text-slate-900 dark:text-white">
                    {day.date} · Day {day.dayNumber}
                  </span>
                  <span className="text-slate-600 dark:text-slate-400">{day.label}</span>
                </div>
                {day.blocks.length > 0 && (
                  <ul className="mt-1.5 space-y-1">
                    {day.blocks.map((b, i) => {
                      const drill = drillById.get(b.drillId);
                      return (
                        <li key={i} className="text-slate-700 dark:text-slate-300">
                          <span className="font-mono">{b.minutes} min</span> {SKILL_LABELS[b.skill]}: {b.title}
                          {drill && <span className="text-slate-500 dark:text-slate-400"> ({drill.steps[0]})</span>}
                        </li>
                      );
                    })}
                  </ul>
                )}
              </li>
            ))}
          </ol>
          {plan.days.length > 14 && (
            <button className="text-xs font-semibold text-teal-700 dark:text-teal-400 cursor-pointer" onClick={() => setShowAll((v) => !v)}>
              {showAll ? 'Show fewer days' : `Show all ${plan.days.length} days`}
            </button>
          )}
        </>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------- mock log */

function loadMockLog(): MockEntry[] {
  try {
    const saved = localStorage.getItem(MOCK_LOG_KEY);
    return saved ? (JSON.parse(saved) as MockEntry[]) : [];
  } catch {
    return [];
  }
}

function MockLog({ profile }: { profile: StudentProfile | null }) {
  const [entries, setEntries] = useState<MockEntry[]>(loadMockLog);
  const [form, setForm] = useState<Omit<MockEntry, 'id'>>({
    date: localToday(),
    listeningRaw: 28,
    readingRaw: 28,
    readingTest: profile?.examType === 'general' ? 'general-reading' : 'academic-reading',
    writing: 6,
    speaking: 6,
  });

  useEffect(() => {
    try {
      localStorage.setItem(MOCK_LOG_KEY, JSON.stringify(entries));
    } catch {
      // Storage full or disabled: the log still works for this session.
    }
  }, [entries]);

  const target = profile ? fromProfile(profile, 'targetBands', 7) : undefined;
  const trend = mockTrend(entries, target);

  const addEntry = () => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setEntries((prev) => [...prev, { ...form, id }]);
  };

  return (
    <div className={card}>
      <div>
        <h2 className="text-lg font-bold font-serif text-slate-900 dark:text-white">Mock test log</h2>
        <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
          Log each practice test to see your bands over time and which skill to work on next. Saved only in this browser.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-6 gap-3">
        <div className="col-span-2 sm:col-span-1">
          <label htmlFor="mock-date" className={label}>
            Date
          </label>
          <input id="mock-date" type="date" className={input} value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
        </div>
        <div>
          <label htmlFor="mock-l" className={label}>
            Listening /40
          </label>
          <input id="mock-l" type="number" min={0} max={40} className={input} value={form.listeningRaw} onChange={(e) => setForm({ ...form, listeningRaw: Number(e.target.value) })} />
        </div>
        <div>
          <label htmlFor="mock-r" className={label}>
            Reading /40
          </label>
          <input id="mock-r" type="number" min={0} max={40} className={input} value={form.readingRaw} onChange={(e) => setForm({ ...form, readingRaw: Number(e.target.value) })} />
        </div>
        <div>
          <label htmlFor="mock-rt" className={label}>
            Reading type
          </label>
          <select id="mock-rt" className={input} value={form.readingTest} onChange={(e) => setForm({ ...form, readingTest: e.target.value as MockEntry['readingTest'] })}>
            <option value="academic-reading">Academic</option>
            <option value="general-reading">General</option>
          </select>
        </div>
        <div>
          <label htmlFor="mock-w" className={label}>
            Writing band
          </label>
          <BandSelect id="mock-w" value={form.writing} onChange={(v) => setForm({ ...form, writing: v })} />
        </div>
        <div>
          <label htmlFor="mock-s" className={label}>
            Speaking band
          </label>
          <BandSelect id="mock-s" value={form.speaking} onChange={(v) => setForm({ ...form, speaking: v })} />
        </div>
      </div>
      <button className={primaryButton} onClick={addEntry}>
        Add this mock
      </button>

      {trend.latest && (
        <div className="p-3 rounded-xl bg-teal-50 dark:bg-slate-800 border border-teal-200 dark:border-teal-800 text-xs text-teal-950 dark:text-teal-100 space-y-1">
          <div>
            Latest overall: <strong className="font-mono">{trend.latest.overall.toFixed(1)}</strong>
            {trend.results.length > 1 && (
              <>
                {' '}· Since your first mock:{' '}
                {SKILLS.map((s) => `${SKILL_LABELS[s]} ${trend.change[s] >= 0 ? '+' : ''}${trend.change[s].toFixed(1)}`).join(', ')}
              </>
            )}
          </div>
          {trend.nextFocus && (
            <div>
              Work on <strong>{SKILL_LABELS[trend.nextFocus]}</strong> next
              {target ? ', the skill furthest below your target.' : ', your lowest skill.'}
            </div>
          )}
          {trend.slipped.length > 0 && <div>Dropped since the last mock: {trend.slipped.map((s) => SKILL_LABELS[s]).join(', ')}. Check what changed.</div>}
        </div>
      )}

      {trend.results.length > 0 && (
        <table className="w-full text-xs border-collapse">
          <thead>
            <tr className="text-left text-slate-600 dark:text-slate-400 border-b border-slate-200 dark:border-slate-700">
              <th className="py-1.5">Date</th>
              {SKILLS.map((s) => (
                <th key={s} className="py-1.5">
                  {SKILL_LABELS[s].slice(0, 1)}
                </th>
              ))}
              <th className="py-1.5">Overall</th>
              <th className="py-1.5 sr-only">Delete</th>
            </tr>
          </thead>
          <tbody>
            {[...trend.results].reverse().map((r) => (
              <tr key={r.entry.id} className="border-b border-slate-100 dark:border-slate-800 font-mono text-slate-800 dark:text-slate-200">
                <td className="py-1">{r.entry.date}</td>
                {SKILLS.map((s) => (
                  <td key={s} className="py-1">
                    {r.bands[s].toFixed(1)}
                  </td>
                ))}
                <td className="py-1 font-bold">{r.overall.toFixed(1)}</td>
                <td className="py-1 text-right">
                  <button
                    aria-label={`Delete mock from ${r.entry.date}`}
                    className="text-slate-400 hover:text-rose-600 cursor-pointer"
                    onClick={() => setEntries((prev) => prev.filter((e) => e.id !== r.entry.id))}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------- self-check */

function SelfCheck() {
  const [rubricId, setRubricId] = useState<RubricId>('writing-task2');
  const [ticked, setTicked] = useState<Record<string, boolean>>({});
  const rubric = RUBRICS[rubricId];
  const result = scoreRubric(rubricId, ticked);

  return (
    <div className={card}>
      <div>
        <h2 className="text-lg font-bold font-serif text-slate-900 dark:text-white">Writing and Speaking self-check</h2>
        <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
          Tick only what is clearly true of your answer, or ask a study partner to tick for you. The result is a rough guide to practice, not an official score.
        </p>
      </div>
      <div className="w-full sm:w-64">
        <label htmlFor="rubric" className={label}>
          What are you checking?
        </label>
        <select
          id="rubric"
          className={input}
          value={rubricId}
          onChange={(e) => {
            setRubricId(e.target.value as RubricId);
            setTicked({});
          }}
        >
          {(Object.keys(RUBRICS) as RubricId[]).map((id) => (
            <option key={id} value={id}>
              {RUBRICS[id].title}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {rubric.criteria.map((c) => (
          <fieldset key={c.id} className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
            <legend className="px-1 text-xs font-bold text-slate-900 dark:text-white">{c.name}</legend>
            {c.checks.map((check, i) => {
              const key = `${c.id}:${i}`;
              return (
                <label key={key} className="flex items-start gap-2 text-xs text-slate-800 dark:text-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    className="mt-0.5 accent-teal-600"
                    checked={Boolean(ticked[key])}
                    onChange={(e) => setTicked({ ...ticked, [key]: e.target.checked })}
                  />
                  <span>{check}</span>
                </label>
              );
            })}
          </fieldset>
        ))}
      </div>

      <div className="p-4 rounded-xl bg-teal-50 dark:bg-slate-800 border border-teal-200 dark:border-teal-800 text-xs text-teal-950 dark:text-teal-100 space-y-1.5">
        <div>
          Rough self-estimate: <strong className="font-mono text-base">{result.roughBand.toFixed(1)}</strong>
        </div>
        <div>
          Practise <strong>{result.focus.name}</strong> first.
          {result.focus.missing.length > 0 && ` Start with: ${result.focus.missing[0]}`}
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- language tips */

function LanguageTips() {
  const [code, setCode] = useState<string>(LANGUAGE_TIPS[0].code);
  const set = LANGUAGE_TIPS.find((s) => s.code === code) ?? LANGUAGE_TIPS[0];

  return (
    <div className={card}>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold font-serif text-slate-900 dark:text-white">Common mistakes by first language</h2>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            Mistakes that come from how your first language works, with the fix and a short practice. Fixing these is often the fastest half band.
          </p>
        </div>
        <div className="w-full sm:w-48">
          <label htmlFor="tips-lang" className={label}>
            First language
          </label>
          <select id="tips-lang" className={input} value={code} onChange={(e) => setCode(e.target.value)}>
            {LANGUAGE_TIPS.map((s) => (
              <option key={s.code} value={s.code}>
                {s.name} ({s.nativeName})
              </option>
            ))}
          </select>
        </div>
      </div>

      <ol className="space-y-3">
        {set.tips.map((tip) => (
          <li key={tip.id} className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 text-xs space-y-1.5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="font-bold text-slate-900 dark:text-white text-sm">{tip.title}</span>
              <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">{tip.area}</span>
            </div>
            <p className="text-slate-700 dark:text-slate-300">{tip.why}</p>
            <p className="text-rose-800 dark:text-rose-300">
              <span className="font-semibold">Instead of:</span> {tip.wrong}
            </p>
            <p className="text-emerald-800 dark:text-emerald-300">
              <span className="font-semibold">Say or write:</span> {tip.right}
            </p>
            <p className="text-slate-700 dark:text-slate-300">
              <span className="font-semibold">Practice:</span> {tip.practice}
            </p>
          </li>
        ))}
      </ol>
      <p className="text-[11px] text-slate-500 dark:text-slate-400">
        Speak another language? Add tips for it in src/core/languageTips.ts on GitHub.
      </p>
    </div>
  );
}

/* ---------------------------------------------------------------- toolkit */

export const BandToolkit: React.FC<{ profile: StudentProfile | null }> = ({ profile }) => {
  const [tool, setTool] = useState<ToolId>('calculator');

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-12">
      <div>
        <div className="text-xs font-mono font-semibold text-teal-700 dark:text-teal-400 uppercase tracking-wider">Free · Offline · No account needed</div>
        <h1 className="text-2xl font-bold font-serif text-slate-900 dark:text-white mt-1">IELTS toolkit</h1>
        <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 max-w-2xl">
          Everything on this page runs in your browser. Nothing is sent anywhere, and it works without an AI key.
        </p>
      </div>

      <div role="tablist" aria-label="Toolkit tools" className="flex flex-wrap gap-2">
        {TOOLS.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tool === t.id}
            onClick={() => setTool(t.id)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
              tool === t.id
                ? 'bg-teal-600 border-teal-600 text-white'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-slate-300'
            }`}
          >
            {t.icon}
            {t.label}
          </button>
        ))}
      </div>

      {tool === 'calculator' && <BandCalculator profile={profile} />}
      {tool === 'converter' && <ScoreConverter />}
      {tool === 'planner' && <StudyPlanner profile={profile} />}
      {tool === 'mocks' && <MockLog profile={profile} />}
      {tool === 'selfcheck' && <SelfCheck />}
      {tool === 'tips' && <LanguageTips />}
    </div>
  );
};
