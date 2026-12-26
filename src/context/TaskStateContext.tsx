import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { TaskStatus, TaskStateRecord, DailyTask } from '../types/ielts';

const LOCAL_STORAGE_KEY_TASK_STATES = 'ielts_prepmaster_task_states_v2';

interface DayCompletionStats {
  totalCount: number;
  completedCount: number;
  inProgressCount: number;
  skippedCount: number;
  totalMinutes: number;
  completedMinutes: number;
  percent: number;
}

interface WeeklyConsistencyStats {
  studyDaysCount: number;
  weeklyMinutes: number;
  tasksCompletedCount: number;
  momentumLevel: 'fresh_start' | 'steady' | 'strong' | 'peak';
  supportiveMessage: string;
}

interface TaskStateContextType {
  taskStates: Record<string, TaskStateRecord>;
  getTaskRecord: (taskId: string, dayNumber?: number) => TaskStateRecord;
  getTaskStatus: (taskId: string, dayNumber?: number) => TaskStatus;
  isTaskCompleted: (taskId: string, dayNumber?: number) => boolean;
  setTaskStatus: (
    taskId: string,
    status: TaskStatus,
    dayNumber?: number,
    metadata?: Partial<Omit<TaskStateRecord, 'status' | 'updatedAt'>>
  ) => void;
  toggleTaskCompleted: (taskId: string, dayNumber?: number) => void;
  completeModuleTaskByActivity: (module: string, activityName: string, dayNumber?: number) => boolean;
  updateTaskTimeSpent: (taskId: string, secondsSpent: number, dayNumber?: number) => void;
  resetDayTasks: (dayNumber: number) => void;
  clearAllTaskStates: () => void;
  getDayCompletionStats: (tasks: DailyTask[], dayNumber?: number) => DayCompletionStats;
  getWeeklyConsistencyStats: () => WeeklyConsistencyStats;
}

const TaskStateContext = createContext<TaskStateContextType | null>(null);

function makeKey(taskId: string, dayNumber?: number): string {
  return dayNumber !== undefined ? `d${dayNumber}::${taskId}` : taskId;
}

export const TaskStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [taskStates, setTaskStates] = useState<Record<string, TaskStateRecord>>(() => {
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY_TASK_STATES);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.error('Failed to load task states from localStorage:', e);
    }
    return {};
  });

  // Sync to localStorage immediately on any state change
  const persistTaskStates = useCallback((newStates: Record<string, TaskStateRecord>) => {
    setTaskStates(newStates);
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY_TASK_STATES, JSON.stringify(newStates));
    } catch (e) {
      console.error('Failed to save task states to localStorage:', e);
    }
  }, []);

  const getTaskRecord = useCallback(
    (taskId: string, dayNumber?: number): TaskStateRecord => {
      const key = makeKey(taskId, dayNumber);
      return (
        taskStates[key] || {
          status: 'not_started',
          updatedAt: '',
          timeSpentSeconds: 0,
        }
      );
    },
    [taskStates]
  );

  const getTaskStatus = useCallback(
    (taskId: string, dayNumber?: number): TaskStatus => {
      const record = getTaskRecord(taskId, dayNumber);
      return record.status;
    },
    [getTaskRecord]
  );

  const isTaskCompleted = useCallback(
    (taskId: string, dayNumber?: number): boolean => {
      return getTaskStatus(taskId, dayNumber) === 'completed';
    },
    [getTaskStatus]
  );

  const setTaskStatus = useCallback(
    (
      taskId: string,
      status: TaskStatus,
      dayNumber?: number,
      metadata?: Partial<Omit<TaskStateRecord, 'status' | 'updatedAt'>>
    ) => {
      const key = makeKey(taskId, dayNumber);
      const existing = taskStates[key] || {
        status: 'not_started',
        updatedAt: '',
        timeSpentSeconds: 0,
      };

      const updatedRecord: TaskStateRecord = {
        ...existing,
        ...metadata,
        status,
        updatedAt: new Date().toISOString(),
      };

      const updatedMap = {
        ...taskStates,
        [key]: updatedRecord,
      };

      persistTaskStates(updatedMap);
    },
    [taskStates, persistTaskStates]
  );

  const toggleTaskCompleted = useCallback(
    (taskId: string, dayNumber?: number) => {
      const current = getTaskStatus(taskId, dayNumber);
      const nextStatus: TaskStatus = current === 'completed' ? 'not_started' : 'completed';
      setTaskStatus(taskId, nextStatus, dayNumber);
    },
    [getTaskStatus, setTaskStatus]
  );

  const updateTaskTimeSpent = useCallback(
    (taskId: string, secondsSpent: number, dayNumber?: number) => {
      const key = makeKey(taskId, dayNumber);
      const existing = taskStates[key] || {
        status: 'not_started',
        updatedAt: '',
        timeSpentSeconds: 0,
      };

      const updatedRecord: TaskStateRecord = {
        ...existing,
        timeSpentSeconds: (existing.timeSpentSeconds || 0) + secondsSpent,
        updatedAt: new Date().toISOString(),
      };

      const updatedMap = {
        ...taskStates,
        [key]: updatedRecord,
      };

      persistTaskStates(updatedMap);
    },
    [taskStates, persistTaskStates]
  );

  const resetDayTasks = useCallback(
    (dayNumber: number) => {
      const prefix = `d${dayNumber}::`;
      const updatedMap: Record<string, TaskStateRecord> = {};
      Object.keys(taskStates).forEach((key) => {
        if (!key.startsWith(prefix)) {
          updatedMap[key] = taskStates[key];
        }
      });
      persistTaskStates(updatedMap);
    },
    [taskStates, persistTaskStates]
  );

  const clearAllTaskStates = useCallback(() => {
    persistTaskStates({});
  }, [persistTaskStates]);

  const getDayCompletionStats = useCallback(
    (tasks: DailyTask[], dayNumber?: number): DayCompletionStats => {
      if (!tasks || tasks.length === 0) {
        return {
          totalCount: 0,
          completedCount: 0,
          inProgressCount: 0,
          skippedCount: 0,
          totalMinutes: 0,
          completedMinutes: 0,
          percent: 0,
        };
      }

      let completedCount = 0;
      let inProgressCount = 0;
      let skippedCount = 0;
      let completedMinutes = 0;
      let totalMinutes = 0;

      tasks.forEach((task) => {
        totalMinutes += task.durationMinutes;
        const status = getTaskStatus(task.id, dayNumber);
        if (status === 'completed') {
          completedCount++;
          completedMinutes += task.durationMinutes;
        } else if (status === 'in_progress') {
          inProgressCount++;
          completedMinutes += Math.round(task.durationMinutes * 0.3); // partial credit
        } else if (status === 'partially_completed') {
          completedMinutes += Math.round(task.durationMinutes * 0.5);
        } else if (status === 'skipped') {
          skippedCount++;
        }
      });

      const effectiveTotalMinutes = totalMinutes || 1;
      const percent = Math.min(100, Math.round((completedMinutes / effectiveTotalMinutes) * 100));

      return {
        totalCount: tasks.length,
        completedCount,
        inProgressCount,
        skippedCount,
        totalMinutes,
        completedMinutes,
        percent,
      };
    },
    [getTaskStatus]
  );

  const completeModuleTaskByActivity = useCallback(
    (module: string, activityName: string, dayNumber: number = 1): boolean => {
      try {
        const cached = localStorage.getItem('ielts_prepmaster_cached_schedule_v1');
        if (!cached) return false;
        const schedule = JSON.parse(cached);
        const tasks: DailyTask[] = schedule.tasks || [];
        const targetTask = tasks.find(
          t => t.module.toLowerCase() === module.toLowerCase() && getTaskStatus(t.id, dayNumber) !== 'completed'
        );

        if (targetTask) {
          setTaskStatus(targetTask.id, 'completed', dayNumber, {
            verifiedByActivity: activityName,
            notes: `Auto-verified via actual ${activityName}`,
          });
          return true;
        }
      } catch (e) {
        console.warn('Error auto-completing task by activity:', e);
      }
      return false;
    },
    [getTaskStatus, setTaskStatus]
  );

  const getWeeklyConsistencyStats = useCallback((): WeeklyConsistencyStats => {
    // Count days with completed tasks in the last 7 recorded entries
    const daysWithCompletion = new Set<string>();
    let totalCompleted = 0;
    let totalMins = 0;

    Object.entries(taskStates).forEach(([key, record]) => {
      if (record.status === 'completed') {
        totalCompleted++;
        totalMins += (record.timeSpentSeconds ? Math.round(record.timeSpentSeconds / 60) : 25);
        if (record.updatedAt) {
          const dateStr = record.updatedAt.split('T')[0];
          daysWithCompletion.add(dateStr);
        } else {
          daysWithCompletion.add(key);
        }
      }
    });

    const activeDaysCount = Math.min(Math.max(daysWithCompletion.size, totalCompleted > 0 ? 1 : 0), 7);
    
    let momentumLevel: 'fresh_start' | 'steady' | 'strong' | 'peak' = 'fresh_start';
    let supportiveMessage = "Welcome! Starting small with today's first focused task builds lasting confidence.";

    if (activeDaysCount >= 6) {
      momentumLevel = 'peak';
      supportiveMessage = "Exceptional consistency! You're in peak rhythm for your IELTS target.";
    } else if (activeDaysCount >= 4) {
      momentumLevel = 'strong';
      supportiveMessage = "Great momentum this week. You are steadily solidifying Band 7+ techniques.";
    } else if (activeDaysCount >= 2) {
      momentumLevel = 'steady';
      supportiveMessage = "Steady progress. Every 20 minutes spent today directly protects your score.";
    } else if (totalCompleted > 0) {
      momentumLevel = 'steady';
      supportiveMessage = "Off to a positive start. Let's keep this calm, steady rhythm going.";
    } else {
      supportiveMessage = "Ready whenever you are. A calm, 15-minute start today makes all the difference.";
    }

    return {
      studyDaysCount: activeDaysCount,
      weeklyMinutes: Math.max(totalMins, totalCompleted * 20),
      tasksCompletedCount: totalCompleted,
      momentumLevel,
      supportiveMessage,
    };
  }, [taskStates]);

  const value: TaskStateContextType = {
    taskStates,
    getTaskRecord,
    getTaskStatus,
    isTaskCompleted,
    setTaskStatus,
    toggleTaskCompleted,
    completeModuleTaskByActivity,
    updateTaskTimeSpent,
    resetDayTasks,
    clearAllTaskStates,
    getDayCompletionStats,
    getWeeklyConsistencyStats,
  };

  return <TaskStateContext.Provider value={value}>{children}</TaskStateContext.Provider>;
};

export function useTaskState(): TaskStateContextType {
  const context = useContext(TaskStateContext);
  if (!context) {
    throw new Error('useTaskState must be used within a TaskStateProvider');
  }
  return context;
}
