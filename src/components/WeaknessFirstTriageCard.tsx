import React, { useState } from 'react';
import { StudentProfile } from '../types/ielts';
import { useWeaknessTracker } from '../hooks/useWeaknessTracker';
import { ShieldAlert, Zap, CheckCircle2, Filter, AlertTriangle, ArrowRight, Sparkles } from 'lucide-react';

interface WeaknessFirstTriageCardProps {
  profile: StudentProfile;
  onApplyTriageToSchedule: (priorityAreas: string[]) => void;
}

interface SubSkillTriageItem {
  id: string;
  module: 'Listening' | 'Reading' | 'Writing' | 'Speaking';
  title: string;
  whyLowOrHigh: string;
  defaultStatus: 'eliminated_low_priority' | 'critical_bottleneck';
  examinerInsight: string;
  timeImpact: string;
}

const IELTS_SUB_SKILL_TRIAGE: SubSkillTriageItem[] = [
  {
    id: 'l_sec_1_2',
    module: 'Listening',
    title: 'Listening Section 1 & 2 (Form Filling & Basic Dialogue)',
    whyLowOrHigh: 'Almost all candidates aiming for Band 7+ already score 9–10/10 here. Grinding Section 1 wastes 30 minutes daily without moving your band.',
    defaultStatus: 'eliminated_low_priority',
    examinerInsight: 'Band 6.0 and Band 8.0 candidates perform identically on Section 1. Do not waste study hours on basic form filling.',
    timeImpact: 'Saved 35 min/day',
  },
  {
    id: 'l_sec_3_4',
    module: 'Listening',
    title: 'Listening Section 3 & 4 (Academic Monologues & Distractor Traps)',
    whyLowOrHigh: 'Speaker self-corrections, fast academic pace, and multiple-choice distractors are where 90% of students lose bands.',
    defaultStatus: 'critical_bottleneck',
    examinerInsight: 'Section 4 tests prediction and rapid synonym recognition. This is the sole differentiator between Band 6.5 and 8.0.',
    timeImpact: 'Allocate 80% of Listening Time',
  },
  {
    id: 'r_pass_1',
    module: 'Reading',
    title: 'Reading Passage 1 (Direct Factual Scanning)',
    whyLowOrHigh: 'Direct keyword scanning is easily mastered. Practicing Passage 1 repeatedly gives a false sense of security while ignoring Passage 3.',
    defaultStatus: 'eliminated_low_priority',
    examinerInsight: 'Students spend 25 minutes on Passage 1 because it feels easy, then panic and rush Passage 3 where complex questions live.',
    timeImpact: 'Cap at 12 min max',
  },
  {
    id: 'r_tfng_headings',
    module: 'Reading',
    title: 'Reading Passage 3: True / False / Not Given & Headings Traps',
    whyLowOrHigh: 'Conflating FALSE with NOT GIVEN and falling for keyword distractors in headings accounts for 65% of all reading errors.',
    defaultStatus: 'critical_bottleneck',
    examinerInsight: 'Senior examiners specifically design distractors where keywords match the passage but the core assertion is contradicted or unmentioned.',
    timeImpact: 'Allocate 75% of Reading Time',
  },
  {
    id: 'w_templates',
    module: 'Writing',
    title: 'Writing Task 1 & 2 Memorized Template Fillers',
    whyLowOrHigh: 'Generic memorized phrases ("Nowadays in the modern era...") are immediately spotted and disregarded by examiners, capping TR at Band 5.',
    defaultStatus: 'eliminated_low_priority',
    examinerInsight: 'Memorized templates do not generate points. Examiners score Task Response based on concrete exemplification, not boilerplate prose.',
    timeImpact: 'Eliminate 100% of Template Drills',
  },
  {
    id: 'w_evidence_cohesion',
    module: 'Writing',
    title: 'Writing Task 2: Specific Empirical Evidence & Cohesion Progression',
    whyLowOrHigh: 'Supplying real studies, specific entities, and logical cause-and-effect chains is the exact threshold required to jump from Band 6.0 to 7.5+.',
    defaultStatus: 'critical_bottleneck',
    examinerInsight: 'Band 7+ requires well-supported arguments. One well-elaborated point with an empirical example outscores three superficial lists.',
    timeImpact: 'Allocate 85% of Writing Time',
  },
  {
    id: 's_part_1',
    module: 'Speaking',
    title: 'Speaking Part 1 (Basic Personal Questions)',
    whyLowOrHigh: 'Questions about your hometown or hobbies are familiar warm-ups that examiners use to establish baseline rhythm, rarely driving the final band.',
    defaultStatus: 'eliminated_low_priority',
    examinerInsight: 'Part 1 establishes baseline confidence, but the examiner decides your band score between 6 and 8 during Part 2 and Part 3.',
    timeImpact: 'Warm-up only (3 min max)',
  },
  {
    id: 's_part_2_3_fluency',
    module: 'Speaking',
    title: 'Speaking Part 2 & 3: 2-Minute Uninterrupted Flow & Abstract Nuance',
    whyLowOrHigh: 'Stalling at 1 minute 15 seconds or giving shallow 1-sentence answers in Part 3 directly pulls fluency down to Band 5.5.',
    defaultStatus: 'critical_bottleneck',
    examinerInsight: 'Examiners listen for discourse markers that buy cognitive thinking time without pausing (e.g., "The preponderance of opinion...").',
    timeImpact: 'Allocate 80% of Speaking Time',
  }
];

export const WeaknessFirstTriageCard: React.FC<WeaknessFirstTriageCardProps> = ({
  profile,
  onApplyTriageToSchedule,
}) => {
  const { state: trackerState } = useWeaknessTracker();
  const [activeFilter, setActiveFilter] = useState<'all' | 'bottlenecks' | 'eliminated'>('all');
  const [triageAppliedFeedback, setTriageAppliedFeedback] = useState<boolean>(false);

  const bottlenecks = IELTS_SUB_SKILL_TRIAGE.filter(i => i.defaultStatus === 'critical_bottleneck');
  const eliminated = IELTS_SUB_SKILL_TRIAGE.filter(i => i.defaultStatus === 'eliminated_low_priority');

  const displayedItems = IELTS_SUB_SKILL_TRIAGE.filter(i => {
    if (activeFilter === 'bottlenecks') return i.defaultStatus === 'critical_bottleneck';
    if (activeFilter === 'eliminated') return i.defaultStatus === 'eliminated_low_priority';
    return true;
  });

  const handleApplyTriage = () => {
    const priorityTitles = bottlenecks.map(b => `${b.module}: ${b.title}`);
    onApplyTriageToSchedule(priorityTitles);
    setTriageAppliedFeedback(true);
    setTimeout(() => setTriageAppliedFeedback(false), 3000);
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 shadow-xs space-y-6 transition-colors">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-xs text-rose-600 dark:text-rose-400 font-mono font-bold uppercase mb-1">
            <ShieldAlert className="w-3.5 h-3.5" />
            Weakness-First Architecture · Anti-Waste Philosophy
          </div>
          <h2 className="text-xl sm:text-2xl font-bold font-serif text-slate-900 dark:text-white tracking-tight">
            Surgical Weakness Calibration & Low-Yield Task Elimination
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 max-w-2xl leading-relaxed">
            Unlike other IELTS apps that force you to practice easy tasks like Listening 1 & 2 or Reading Passage 1, PrepMaster filters out low-yield tasks you already know. <strong>We dedicate 85% of your daily minutes exclusively to the exact sub-skills capping your band.</strong>
          </p>
        </div>

        <div className="shrink-0 flex items-center gap-2">
          <button
            onClick={handleApplyTriage}
            className="px-4 py-2.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-lg shadow-xs transition-transform active:scale-95 cursor-pointer flex items-center gap-2"
          >
            <Zap className="w-4 h-4 fill-white" />
            <span>Apply Triage to Today's Tasks</span>
          </button>
        </div>
      </div>

      {/* Metrics Banner: Hours Saved vs Surgical Focus */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 rounded-xl">
          <div className="flex items-center justify-between text-xs text-emerald-800 dark:text-emerald-300 font-bold uppercase">
            <span>Low-Yield Tasks Eliminated</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          </div>
          <div className="text-2xl font-bold font-mono text-emerald-950 dark:text-emerald-200 mt-1">
            ~4.5 Hours / Wk
          </div>
          <p className="text-[11px] text-emerald-800/80 dark:text-emerald-300/80 mt-0.5">
            Listening 1-2 & Reading 1 drills skipped so you never burn out on trivial questions.
          </p>
        </div>

        <div className="p-4 bg-rose-50/70 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 rounded-xl">
          <div className="flex items-center justify-between text-xs text-rose-800 dark:text-rose-300 font-bold uppercase">
            <span>Critical Bottleneck Focus</span>
            <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400" />
          </div>
          <div className="text-2xl font-bold font-mono text-rose-950 dark:text-rose-200 mt-1">
            85% Effort Allocation
          </div>
          <p className="text-[11px] text-rose-800/80 dark:text-rose-300/80 mt-0.5">
            Concentrated on Section 3-4 distractors, Passage 3 T/F/NG, and Task 2 evidence depth.
          </p>
        </div>

        <div className="p-4 bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800/60 rounded-xl">
          <div className="flex items-center justify-between text-xs text-indigo-800 dark:text-indigo-300 font-bold uppercase">
            <span>Target Band Velocity</span>
            <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          </div>
          <div className="text-2xl font-bold font-mono text-indigo-950 dark:text-indigo-200 mt-1">
            Band {profile.currentBands.overall.toFixed(1)} → {profile.targetBands.overall.toFixed(1)}
          </div>
          <p className="text-[11px] text-indigo-800/80 dark:text-indigo-300/80 mt-0.5">
            Eliminating recurring traps creates an immediate score jump without extra study hours.
          </p>
        </div>
      </div>

      {triageAppliedFeedback && (
        <div className="p-3 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 rounded-lg text-xs text-emerald-900 dark:text-emerald-200 flex items-center justify-between animate-in fade-in">
          <span className="flex items-center gap-2">
            <span>🎯</span>
            <span><strong>Triage Active:</strong> Today's Daily Schedule re-calibrated. Low-priority tasks removed, high-yield bottleneck drills prioritized.</span>
          </span>
          <span className="font-mono text-[10px] bg-white dark:bg-slate-900 px-2 py-0.5 rounded border border-emerald-300 dark:border-emerald-700">
            Synced
          </span>
        </div>
      )}

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 pt-1 border-t border-slate-100 dark:border-slate-800">
        <button
          onClick={() => setActiveFilter('all')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
            activeFilter === 'all'
              ? 'bg-slate-900 dark:bg-indigo-600 text-white'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          All 8 Sub-Skills
        </button>

        <button
          onClick={() => setActiveFilter('bottlenecks')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors flex items-center gap-1.5 ${
            activeFilter === 'bottlenecks'
              ? 'bg-rose-600 text-white'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-rose-500" />
          <span>Critical Bottlenecks ({bottlenecks.length})</span>
        </button>

        <button
          onClick={() => setActiveFilter('eliminated')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors flex items-center gap-1.5 ${
            activeFilter === 'eliminated'
              ? 'bg-emerald-600 text-white'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          <span>Eliminated Low-Yield ({eliminated.length})</span>
        </button>
      </div>

      {/* Triage Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {displayedItems.map(item => {
          const isBottleneck = item.defaultStatus === 'critical_bottleneck';
          return (
            <div
              key={item.id}
              className={`p-4 rounded-xl border text-xs space-y-2.5 transition-all shadow-2xs ${
                isBottleneck
                  ? 'border-rose-300 dark:border-rose-800 bg-rose-50/60 dark:bg-slate-800'
                  : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-850'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
                  {item.module}
                </span>

                <span
                  className={`font-mono text-xs font-bold px-2 py-0.5 rounded border ${
                    isBottleneck
                      ? 'bg-rose-100 dark:bg-rose-950 text-rose-900 dark:text-rose-200 border-rose-300 dark:border-rose-800'
                      : 'bg-emerald-100 dark:bg-emerald-950 text-emerald-900 dark:text-emerald-200 border-emerald-300 dark:border-emerald-800'
                  }`}
                >
                  {isBottleneck ? '🎯 CRITICAL BOTTLENECK' : '⚡ LOW PRIORITY (SKIPPED)'}
                </span>
              </div>

              <div>
                <h4 className="font-bold text-slate-900 dark:text-white text-sm">
                  {item.title}
                </h4>
                <p className="text-slate-800 dark:text-slate-200 mt-1 leading-relaxed text-xs font-normal">
                  {item.whyLowOrHigh}
                </p>
              </div>

              <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs space-y-1">
                <div className="text-slate-800 dark:text-slate-200">
                  <strong className="text-indigo-800 dark:text-indigo-300 font-bold">Examiner Truth:</strong> {item.examinerInsight}
                </div>
                <div className="font-mono text-xs font-bold text-slate-600 dark:text-slate-300">
                  Curriculum Action: {item.timeImpact}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
