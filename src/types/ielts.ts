export type ExamType = 'academic' | 'general';

export interface ModuleBands {
  listening: number;
  reading: number;
  writing: number;
  speaking: number;
  overall: number;
}

export interface StudentProfile {
  isFirstTime: boolean;
  examType: ExamType;
  currentBands: ModuleBands;
  targetBands: ModuleBands;
  planDurationDays: number;
  examDate?: string;
  dailyHoursGoal: number;
  weakAreas: string[];
  createdAt: string;
}

export interface PlanPhase {
  phaseNumber: number;
  title: string;
  daysRange: string;
  focus: string;
  weeklyHours: number;
  keyMilestones: string[];
}

export interface StudyPlan {
  overview: {
    planName: string;
    durationDays: number;
    currentOverall: number;
    targetOverall: number;
    gap: number;
    feasibilityVerdict: string;
    moduleWeights: {
      listening: number;
      reading: number;
      writing: number;
      speaking: number;
    };
    recommendedDailyHours: number;
  };
  phases: PlanPhase[];
  strategicAdvice: string[];
}

export type TaskStatus =
  | 'not_started'
  | 'in_progress'
  | 'completed'
  | 'skipped'
  | 'postponed'
  | 'partially_completed';

export interface TaskStateRecord {
  status: TaskStatus;
  updatedAt: string;
  timeSpentSeconds?: number;
  notes?: string;
  verifiedByActivity?: string;
}

export interface DailyTask {
  id: string;
  title: string;
  module: 'Listening' | 'Reading' | 'Writing' | 'Speaking' | 'Vocabulary';
  durationMinutes: number;
  type: 'timed_practice' | 'strategy_review' | 'active_drill' | 'error_log';
  instructions: string;
  materials: string;
  completed?: boolean;
  status?: TaskStatus;
}

export interface DailySchedule {
  greeting: string;
  totalMinutes: number;
  tasks: DailyTask[];
  proTip: string;
  dateKey?: string;
}

export interface WritingCriterion {
  band: number;
  strengths: string;
  weaknesses: string;
  advice?: string;
  improvedCollocations?: string[];
  sampleCorrection?: string;
}

export interface WritingEvaluation {
  estimatedOverallBand: number;
  wordCount: number;
  criteria: {
    taskResponse: WritingCriterion;
    coherenceCohesion: WritingCriterion;
    lexicalResource: WritingCriterion;
    grammaticalRange: WritingCriterion;
  };
  priorityNextSteps: string[];
}

export interface DiagnosticQuestion {
  id: number;
  module: 'Grammar' | 'Reading' | 'Vocabulary' | 'Cohesion';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface StreakData {
  currentStreak: number;
  longestStreak: number;
  lastCompletedDate: string; // YYYY-MM-DD
  streakFreezes: number;
  totalXp: number;
  level: number;
  levelTitle: string;
  unlockedBadges: string[];
  completedDaysHistory: string[];
  todayCompleted: boolean;
}

export interface RewardBadge {
  id: string;
  title: string;
  description: string;
  icon: string;
  requiredXp?: number;
  requiredStreak?: number;
  category: 'streak' | 'mastery' | 'discipline';
}

export interface ExpertStrategy {
  id: string;
  module: 'Writing' | 'Reading' | 'Listening' | 'Speaking' | 'General';
  title: string;
  examinerSecret: string;
  commonTrap: string;
  solution99: string;
  concreteExample: {
    poor: string;
    band8: string;
    explanation: string;
  };
  bandImpact: string;
}

export type IELTSModule = 'Listening' | 'Reading' | 'Writing' | 'Speaking';

export interface ModuleErrorRecord {
  id: string;
  module: IELTSModule;
  skillTag: string;
  description: string;
  frequency: number;
  firstSeen: string;
  lastSeen: string;
  severity: 'critical' | 'moderate' | 'minor';
  status: 'active' | 'improving' | 'resolved';
  associatedSubmissions: Array<{
    submissionType: 'writing' | 'speaking' | 'reading' | 'listening' | 'diagnostic';
    date: string;
    details: string;
    scoreBand?: number;
  }>;
}

export interface WeaknessTrackerState {
  errors: Record<string, ModuleErrorRecord>;
  recurringTripwires: string[];
  moduleHealth: Record<
    IELTSModule,
    {
      activeErrorCount: number;
      severityScore: number;
      dominantWeakness: string | null;
    }
  >;
  lastUpdated: string;
}

