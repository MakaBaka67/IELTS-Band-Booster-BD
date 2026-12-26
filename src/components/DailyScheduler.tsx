import React, { useState, useEffect } from 'react';
import { postApi } from '../lib/api';
import { DailySchedule, DailyTask, StudentProfile, TaskStatus } from '../types/ielts';
import { StudyTimer } from './StudyTimer';
import { WeaknessDiagnosticRadar } from './WeaknessDiagnosticRadar';
import { WeaknessFirstTriageCard } from './WeaknessFirstTriageCard';
import { useTaskState } from '../hooks/useTaskState';

interface DailySchedulerProps {
  profile: StudentProfile;
  onOpenWriting: () => void;
  onOpenSpeaking: () => void;
}

const LOCAL_STORAGE_KEY_REMINDERS = 'ielts_prepmaster_reminder_settings_v1';
const LOCAL_STORAGE_KEY_SCHEDULE_CACHE = 'ielts_prepmaster_cached_schedule_v1';

interface ReminderSettings {
  pushEnabled: boolean;
  pushTime: string;
  emailSmsEnabled: boolean;
  contactType: 'email' | 'sms';
  contactValue: string;
  reminderCadence: 'morning' | 'slot_30m' | 'evening';
}

export const DailyScheduler: React.FC<DailySchedulerProps> = ({
  profile,
  onOpenWriting,
  onOpenSpeaking,
}) => {
  const [selectedDay, setSelectedDay] = useState<number>(1);
  const [availableMinutes, setAvailableMinutes] = useState<number>(90);
  const [timeSlot, setTimeSlot] = useState<'morning' | 'afternoon' | 'evening' | 'split'>('evening');
  const [energyLevel, setEnergyLevel] = useState<'high' | 'medium' | 'low'>('medium');
  const [priorityModule, setPriorityModule] = useState<string>('Writing');
  
  const [loading, setLoading] = useState<boolean>(false);
  const [schedule, setSchedule] = useState<DailySchedule | null>(() => {
    try {
      const cached = localStorage.getItem(LOCAL_STORAGE_KEY_SCHEDULE_CACHE);
      if (cached) return JSON.parse(cached);
    } catch {
      // ignore
    }
    return null;
  });

  // Persistent task state hook
  const {
    getTaskStatus,
    setTaskStatus,
    toggleTaskCompleted,
    getDayCompletionStats,
    resetDayTasks,
  } = useTaskState();

  // Active timer modal
  const [activeTimerTask, setActiveTimerTask] = useState<DailyTask | null>(null);

  // Reminder Settings State
  const [reminders, setReminders] = useState<ReminderSettings>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY_REMINDERS);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return {
      pushEnabled: false,
      pushTime: '08:30',
      emailSmsEnabled: false,
      contactType: 'email',
      contactValue: '',
      reminderCadence: 'slot_30m',
    };
  });

  const [notificationPermission, setNotificationPermission] = useState<NotificationPermission>(
    typeof Notification !== 'undefined' ? Notification.permission : 'default'
  );
  const [testNotificationSent, setTestNotificationSent] = useState<boolean>(false);
  const [reminderSavedFeedback, setReminderSavedFeedback] = useState<boolean>(false);

  const saveReminders = (newSettings: ReminderSettings) => {
    setReminders(newSettings);
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY_REMINDERS, JSON.stringify(newSettings));
      setReminderSavedFeedback(true);
      setTimeout(() => setReminderSavedFeedback(false), 2500);
    } catch (e) {
      console.error('Failed to save reminder settings:', e);
    }
  };

  const handleRequestPushPermission = async () => {
    if (typeof Notification === 'undefined') {
      alert('Browser notifications are not supported in this browser environment.');
      return;
    }

    try {
      const permission = await Notification.requestPermission();
      setNotificationPermission(permission);
      if (permission === 'granted') {
        saveReminders({ ...reminders, pushEnabled: true });
        new Notification('IELTS PrepMaster Reminders Active! 🎯', {
          body: `Daily reminders set for ${reminders.pushTime}. We'll keep you accountable every day to hit Band ${profile.targetBands.overall.toFixed(1)}!`,
        });
      } else {
        saveReminders({ ...reminders, pushEnabled: false });
      }
    } catch (e) {
      console.error('Push notification error:', e);
    }
  };

  const handleTestNotification = () => {
    if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
      new Notification('🔔 Time for Today’s IELTS Practice!', {
        body: `Day ${selectedDay}: You have ${availableMinutes} minutes scheduled for ${priorityModule} & Reading. Keep your streak alive!`,
      });
      setTestNotificationSent(true);
      setTimeout(() => setTestNotificationSent(false), 3000);
    } else {
      setTestNotificationSent(true);
      setTimeout(() => setTestNotificationSent(false), 3000);
    }
  };

  const fetchDailySchedule = async (minutes: number = availableMinutes) => {
    setLoading(true);
    try {
      const data = await postApi('/api/daily-schedule', {
          dayNumber: selectedDay,
          totalDays: profile.planDurationDays,
          availableMinutesToday: minutes,
          timeSlot,
          priorityModules: [priorityModule, 'Reading'],
          currentBands: profile.currentBands,
          targetBands: profile.targetBands,
        });
      if (data.schedule) {
        setSchedule(data.schedule);
        localStorage.setItem(LOCAL_STORAGE_KEY_SCHEDULE_CACHE, JSON.stringify(data.schedule));
      }
    } catch (err) {
      console.error('Error fetching schedule:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDailySchedule(availableMinutes);
  }, [selectedDay]);

  // Handler to inject diagnosed surgical weakness drills directly into today's task list
  const handleInjectWeaknessDrills = (drills: Array<{ title: string; module: string; durationMinutes: number; instructions: string }>) => {
    if (!schedule) return;

    const newTasks: DailyTask[] = drills.map((d, index) => ({
      id: `weakness-drill-${Date.now()}-${index}`,
      title: `⚡ [Surgical Weakness Fix] ${d.title}`,
      module: (d.module as any) || 'Writing',
      durationMinutes: d.durationMinutes,
      type: 'active_drill',
      instructions: d.instructions,
      materials: 'Personal Error Blacklist & Examiner Rubric',
      completed: false,
    }));

    const updatedSchedule = {
      ...schedule,
      tasks: [...newTasks, ...schedule.tasks],
      totalMinutes: schedule.totalMinutes + drills.reduce((sum, item) => sum + item.durationMinutes, 0),
    };

    setSchedule(updatedSchedule);
    localStorage.setItem(LOCAL_STORAGE_KEY_SCHEDULE_CACHE, JSON.stringify(updatedSchedule));
  };

  const handleStartTimer = (task: DailyTask) => {
    // Transition status to in_progress persistently
    setTaskStatus(task.id, 'in_progress', selectedDay);
    setActiveTimerTask(task);
  };

  // Compute live progress stats directly from persistent TaskStateContext
  const dayStats = getDayCompletionStats(schedule?.tasks || [], selectedDay);

  const getStatusBadge = (status: TaskStatus) => {
    switch (status) {
      case 'completed':
        return (
          <span className="text-[10px] font-mono font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded flex items-center gap-1">
            <span>✓</span> COMPLETED
          </span>
        );
      case 'in_progress':
        return (
          <span className="text-[10px] font-mono font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded flex items-center gap-1">
            <span>⚡</span> IN PROGRESS
          </span>
        );
      case 'skipped':
        return (
          <span className="text-[10px] font-mono font-bold text-slate-500 bg-slate-100 border border-slate-200 px-2 py-0.5 rounded flex items-center gap-1">
            <span>↷</span> SKIPPED
          </span>
        );
      case 'postponed':
        return (
          <span className="text-[10px] font-mono font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded flex items-center gap-1">
            <span>→</span> POSTPONED
          </span>
        );
      case 'partially_completed':
        return (
          <span className="text-[10px] font-mono font-bold text-sky-700 bg-sky-50 border border-sky-200 px-2 py-0.5 rounded flex items-center gap-1">
            <span>◐</span> PARTIAL
          </span>
        );
      default:
        return (
          <span className="text-[10px] font-mono font-bold text-slate-500 bg-slate-50 border border-slate-200 px-2 py-0.5 rounded">
            PENDING
          </span>
        );
    }
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-12 transition-colors">
      {/* Real-time Availability Query Card */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-800">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 font-medium mb-1">
              <span>Day {selectedDay} of {profile.planDurationDays}</span>
              <span aria-hidden="true">·</span>
              <span>Target Band {profile.targetBands.overall.toFixed(1)}</span>
              <span aria-hidden="true">·</span>
              <span className="text-emerald-700 dark:text-emerald-400 font-semibold">Persistent Task Engine</span>
            </div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white font-serif">
              Today's Availability & Mission Control
            </h1>
          </div>

          {/* Day Selector */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Selected Day:</span>
            <select
              value={selectedDay}
              onChange={e => setSelectedDay(parseInt(e.target.value, 10))}
              className="px-3 py-1.5 border border-slate-200 dark:border-slate-700 rounded-md text-xs font-semibold text-slate-800 dark:text-white bg-slate-50 dark:bg-slate-800 cursor-pointer"
            >
              {Array.from({ length: Math.min(profile.planDurationDays, 120) }, (_, i) => i + 1).map(d => (
                <option key={d} value={d}>
                  Day {d} {d === 1 ? '(Today)' : ''}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* The Question: When will you be available today? */}
        <div className="mt-6 space-y-5">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
              How much time do you have to study today?
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-6 gap-2">
              {[
                { label: '30 min', val: 30, note: 'Quick Drill' },
                { label: '45 min', val: 45, note: 'Micro-Focus' },
                { label: '60 min', val: 60, note: '1 Hour' },
                { label: '90 min', val: 90, note: 'Standard' },
                { label: '120 min', val: 120, note: '2 Hours' },
                { label: '180 min', val: 180, note: '3h Sprint' },
              ].map(opt => (
                <button
                  key={opt.val}
                  type="button"
                  onClick={() => {
                    setAvailableMinutes(opt.val);
                    fetchDailySchedule(opt.val);
                  }}
                  className={`p-3 rounded-lg border text-center transition-colors cursor-pointer ${
                    availableMinutes === opt.val
                      ? 'border-indigo-600 dark:border-indigo-500 bg-indigo-50/70 dark:bg-indigo-950/50 text-indigo-950 dark:text-indigo-200 font-bold'
                      : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-800/40'
                  }`}
                >
                  <div className="text-sm font-mono">{opt.label}</div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">{opt.note}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                Preferred Study Slot
              </label>
              <select
                value={timeSlot}
                onChange={e => setTimeSlot(e.target.value as any)}
                className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-md text-xs bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white"
              >
                <option value="morning">Morning (Fresh Cognitive Pacing)</option>
                <option value="afternoon">Afternoon (Post-Work/Classes)</option>
                <option value="evening">Evening (Dedicated Focus)</option>
                <option value="split">Split Session (Two shorter blocks)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                Today's Priority Focus
              </label>
              <select
                value={priorityModule}
                onChange={e => setPriorityModule(e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-md text-xs bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white"
              >
                <option value="Writing">Writing Task 1 & 2 Focus</option>
                <option value="Reading">Reading Speed & Trap Questions</option>
                <option value="Listening">Listening Section 3 & 4 Audio</option>
                <option value="Speaking">Speaking Part 2 & Part 3 Fluency</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                Current Energy Level
              </label>
              <div className="grid grid-cols-3 gap-1">
                {(['high', 'medium', 'low'] as const).map(lvl => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setEnergyLevel(lvl)}
                    className={`py-2 text-xs font-medium rounded-md border capitalize transition-colors cursor-pointer ${
                      energyLevel === lvl
                        ? 'border-indigo-600 dark:border-indigo-500 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-950 dark:text-indigo-200 font-bold'
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 bg-white dark:bg-slate-800'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              onClick={() => fetchDailySchedule(availableMinutes)}
              disabled={loading}
              className="px-5 py-2.5 bg-slate-900 dark:bg-indigo-600 hover:bg-slate-800 dark:hover:bg-indigo-500 text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer shadow-xs disabled:opacity-50"
            >
              {loading ? 'Re-optimizing Schedule...' : 'Recalculate Today\'s Breakdown →'}
            </button>
          </div>
        </div>
      </div>

      {/* Push Notifications & Email/SMS Reminders Control Card */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-7 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-base">🔔</span>
              <h3 className="text-base font-bold font-serif text-slate-900 dark:text-white">
                Daily Study Reminders & Accountability Engine
              </h3>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
              Daily practice is the single biggest determinant of IELTS success. Set push or email/SMS alerts to never miss a study window.
            </p>
          </div>

          {reminderSavedFeedback && (
            <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 px-2.5 py-1 rounded-lg">
              ✓ Preferences Synced
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Push Notifications Section */}
          <div className="p-4 rounded-xl bg-slate-100/70 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/60 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm">📱</span>
                <span className="text-xs font-bold text-slate-900 dark:text-white">Browser Push Reminders</span>
              </div>
              <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
                notificationPermission === 'granted'
                  ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800'
                  : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
              }`}>
                {notificationPermission === 'granted' ? 'Active' : 'Permission Required'}
              </span>
            </div>

            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              Receive a daily desktop or mobile push alert directly before your scheduled session.
            </p>

            <div className="flex items-center gap-3 pt-1">
              <div className="flex-1">
                <label className="text-[10px] font-semibold text-slate-600 dark:text-slate-400 block mb-1 uppercase tracking-wider">
                  Reminder Time
                </label>
                <input
                  type="time"
                  value={reminders.pushTime}
                  onChange={e => saveReminders({ ...reminders, pushTime: e.target.value })}
                  className="w-full px-3 py-1.5 text-xs border border-slate-200 dark:border-slate-700 rounded-md bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-mono"
                />
              </div>

              <div className="pt-4 flex gap-2">
                {notificationPermission !== 'granted' ? (
                  <button
                    onClick={handleRequestPushPermission}
                    className="px-3.5 py-1.5 bg-slate-900 dark:bg-teal-600 hover:bg-slate-800 dark:hover:bg-teal-500 text-white text-xs font-semibold rounded-lg shadow-xs transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Enable Push Alerts
                  </button>
                ) : (
                  <button
                    onClick={handleTestNotification}
                    className="px-3.5 py-1.5 bg-slate-900 dark:bg-slate-700 hover:bg-slate-800 dark:hover:bg-slate-600 text-white text-xs font-semibold rounded-lg shadow-xs transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Test Notification
                  </button>
                )}
              </div>
            </div>

            {testNotificationSent && (
              <div className="p-2.5 bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 rounded-lg text-xs text-teal-950 dark:text-teal-200 flex items-center gap-2 animate-in fade-in">
                <span>🔔</span>
                <span><strong>Alert Active:</strong> Day {selectedDay} study session ready! Keep up the momentum.</span>
              </div>
            )}
          </div>

          {/* Email / SMS Reminders Section */}
          <div className="p-4 rounded-xl bg-slate-100/70 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/60 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm">✉️</span>
                <span className="text-xs font-bold text-slate-900 dark:text-white">Email & SMS Alerts</span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={reminders.emailSmsEnabled}
                  onChange={e => saveReminders({ ...reminders, emailSmsEnabled: e.target.checked })}
                  className="sr-only peer"
                />
                <div className="w-9 h-5 bg-slate-200 dark:bg-slate-700 peer-focus:outline-hidden rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-teal-600"></div>
              </label>
            </div>

            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              Get an automated daily agenda email or SMS text with your tasks and high-ROI examiner tips.
            </p>

            <div className="space-y-2 pt-1">
              <div className="flex gap-2">
                <select
                  value={reminders.contactType}
                  disabled={!reminders.emailSmsEnabled}
                  onChange={e => saveReminders({ ...reminders, contactType: e.target.value as any })}
                  className="px-2 py-1.5 text-xs border border-slate-200 dark:border-slate-700 rounded-md bg-white dark:bg-slate-900 text-slate-900 dark:text-white disabled:opacity-50"
                >
                  <option value="email">Email</option>
                  <option value="sms">SMS Text</option>
                </select>

                <input
                  type={reminders.contactType === 'email' ? 'email' : 'tel'}
                  placeholder={reminders.contactType === 'email' ? 'name@example.com' : '+1 (555) 000-0000'}
                  value={reminders.contactValue}
                  disabled={!reminders.emailSmsEnabled}
                  onChange={e => saveReminders({ ...reminders, contactValue: e.target.value })}
                  className="flex-1 px-3 py-1.5 text-xs border border-slate-200 dark:border-slate-700 rounded-md bg-white dark:bg-slate-900 text-slate-900 dark:text-white disabled:opacity-50"
                />
              </div>

              <div className="flex items-center justify-between text-[11px] text-slate-600 dark:text-slate-400 pt-1">
                <span>Alert Cadence:</span>
                <select
                  value={reminders.reminderCadence}
                  disabled={!reminders.emailSmsEnabled}
                  onChange={e => saveReminders({ ...reminders, reminderCadence: e.target.value as any })}
                  className="text-xs bg-transparent border-0 text-slate-800 dark:text-slate-200 font-semibold cursor-pointer disabled:opacity-50"
                >
                  <option value="morning">Daily Morning Briefing (07:30 AM)</option>
                  <option value="slot_30m">30 Min Before Scheduled Slot</option>
                  <option value="evening">Evening Streak Safeguard (09:00 PM)</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Today's Adaptive Schedule Breakdown */}
      {schedule && (
        <div className="space-y-6">
          {/* Progress and Greeting with Persistent Stats */}
          <div className="bg-slate-100/70 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-sm font-semibold text-slate-900 dark:text-white font-serif">
                {schedule.greeting}
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400 mt-1 font-mono">
                <span>
                  {dayStats.completedMinutes} of {dayStats.totalMinutes} minutes completed ({dayStats.percent}%)
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  {dayStats.completedCount}/{dayStats.totalCount} Tasks Done
                </span>
                {dayStats.inProgressCount > 0 && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-teal-700 dark:text-teal-400 font-bold">
                      {dayStats.inProgressCount} in progress
                    </span>
                  </>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <div className="w-full sm:w-48 bg-slate-200 dark:bg-slate-700 h-2.5 rounded-full overflow-hidden">
                <div
                  className="bg-teal-600 dark:bg-teal-500 h-full transition-all duration-300"
                  style={{ width: `${dayStats.percent}%` }}
                />
              </div>

              {dayStats.completedCount > 0 && (
                <button
                  onClick={() => resetDayTasks(selectedDay)}
                  title="Reset tasks for this day"
                  className="text-xs text-slate-500 hover:text-rose-600 dark:hover:text-rose-400 cursor-pointer whitespace-nowrap"
                >
                  Reset Day
                </button>
              )}
            </div>
          </div>

          {/* Micro-Tasks List */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900 dark:text-white font-serif">
                Today's Actionable Micro-Tasks ({schedule.tasks.length} Sessions)
              </h2>
              <span className="text-xs text-rose-600 dark:text-rose-400 font-mono font-bold">
                🎯 100% High-Yield Bottlenecks Only
              </span>
            </div>

            {schedule.tasks.map((task, index) => {
              const currentStatus = getTaskStatus(task.id, selectedDay);
              const isDone = currentStatus === 'completed';

              return (
                <div
                  key={task.id || index}
                  className={`bg-white dark:bg-slate-850 border rounded-xl p-5 transition-all shadow-xs ${
                    isDone
                      ? 'border-emerald-300 dark:border-emerald-700 bg-emerald-50/40 dark:bg-slate-800'
                      : currentStatus === 'in_progress'
                      ? 'border-2 border-amber-500 bg-amber-50/40 dark:bg-slate-800 shadow-sm'
                      : currentStatus === 'skipped'
                      ? 'border-slate-200 dark:border-slate-800 bg-slate-100/60 dark:bg-slate-800/40 opacity-60'
                      : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      <input
                        type="checkbox"
                        checked={isDone}
                        onChange={() => toggleTaskCompleted(task.id, selectedDay)}
                        className="mt-1 h-4 w-4 rounded text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                      />
                      <div>
                        <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                          <span className="text-xs font-semibold text-indigo-900 dark:text-indigo-300 font-mono">
                            {task.durationMinutes} MIN
                          </span>
                          <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
                          <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                            {task.module}
                          </span>
                          <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
                          <span className="text-xs text-rose-600 dark:text-rose-400 font-bold capitalize">
                            🎯 Surgical Weakness Drill
                          </span>
                          <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
                          {getStatusBadge(currentStatus)}
                        </div>

                        <h3 className={`text-sm font-bold text-slate-900 dark:text-white ${isDone ? 'line-through text-slate-500 dark:text-slate-400' : ''}`}>
                          {task.title}
                        </h3>

                        <p className="text-xs text-slate-800 dark:text-slate-200 mt-1.5 leading-relaxed font-normal">
                          {task.instructions}
                        </p>

                        <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300 mt-2 font-mono flex-wrap font-medium">
                          <span>Source: {task.materials}</span>
                          <span aria-hidden="true">·</span>
                          <span className="text-emerald-800 dark:text-emerald-300">✓ High-yield drill</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col sm:items-end gap-2 shrink-0">
                      {/* Interactive Timer & Tool Shortcuts */}
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleStartTimer(task)}
                          className="px-3.5 py-1.5 text-xs font-medium bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-md transition-colors cursor-pointer whitespace-nowrap"
                        >
                          ⏱ Start {task.durationMinutes}m Timer
                        </button>

                        {task.module === 'Writing' && (
                          <button
                            onClick={onOpenWriting}
                            className="px-3 py-1.5 text-xs font-medium bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 dark:hover:bg-indigo-900 text-indigo-700 dark:text-indigo-300 rounded-md transition-colors cursor-pointer whitespace-nowrap"
                          >
                            Write Essay →
                          </button>
                        )}

                        {task.module === 'Speaking' && (
                          <button
                            onClick={onOpenSpeaking}
                            className="px-3 py-1.5 text-xs font-medium bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 dark:hover:bg-indigo-900 text-indigo-700 dark:text-indigo-300 rounded-md transition-colors cursor-pointer whitespace-nowrap"
                          >
                            Speaking Cue →
                          </button>
                        )}
                      </div>

                      {/* Explicit Task State Quick Selector */}
                      <div className="flex items-center gap-1.5 pt-1">
                        <span className="text-[10px] text-slate-400 font-medium">Status:</span>
                        <select
                          value={currentStatus}
                          onChange={e => setTaskStatus(task.id, e.target.value as TaskStatus, selectedDay)}
                          className="text-[11px] py-0.5 px-2 border border-slate-200 dark:border-slate-700 rounded bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 cursor-pointer focus:outline-hidden"
                        >
                          <option value="not_started">Pending</option>
                          <option value="in_progress">In Progress</option>
                          <option value="completed">Completed</option>
                          <option value="skipped">Skip Task</option>
                          <option value="postponed">Postpone</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Today's Pro-Tip */}
          {schedule.proTip && (
            <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 text-xs text-amber-950 dark:text-amber-200 flex items-start gap-2.5">
              <span className="font-bold text-amber-900 dark:text-amber-300">Examiner Pro-Tip:</span>
              <span className="leading-relaxed">{schedule.proTip}</span>
            </div>
          )}
        </div>
      )}

      {/* NEW: Weakness-First Surgical Triage & Low-Yield Elimination Engine */}
      <WeaknessFirstTriageCard
        profile={profile}
        onApplyTriageToSchedule={(priorities) => {
          fetchDailySchedule(availableMinutes);
        }}
      />

      {/* Extreme Weakness Diagnostic & Radar Component */}
      <WeaknessDiagnosticRadar
        profile={profile}
        onInjectTasksIntoSchedule={handleInjectWeaknessDrills}
      />

      {/* Interactive Study Timer Modal */}
      {activeTimerTask && (
        <StudyTimer
          taskTitle={activeTimerTask.title}
          initialMinutes={activeTimerTask.durationMinutes}
          onClose={() => setActiveTimerTask(null)}
          onComplete={() => {
            setTaskStatus(activeTimerTask.id, 'completed', selectedDay);
            setActiveTimerTask(null);
          }}
        />
      )}
    </div>
  );
};
