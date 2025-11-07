import { create } from 'zustand';
import { getChickenCount, onSessionComplete, getTimerSettings, saveTimerSettings, getTasks, addTask as addTaskStorage, deleteTask as deleteTaskStorage, Task } from './storage';

interface TimerState {
    time: number;
    isActive: boolean;
    mode: 'pomodoro' | 'shortBreak' | 'longBreak';
    completedSessions: number;
    pomodoroTime: number;
    shortBreakTime: number;
    longBreakTime: number;
    showCompletionAnimation: boolean;
    tasks: Task[];
    currentTaskId: string | null;

    // Actions
    loadInitialData: () => Promise<void>;
    startTimer: () => void;
    pauseTimer: () => void;
    decrementTime: () => void;
    incrementCompletedSessions: () => Promise<void>;
    resetTimer: () => void;
    switchMode: (mode: 'pomodoro' | 'shortBreak' | 'longBreak') => void;
    updateTimerSettings: (pomodoroTime: number, shortBreakTime: number, longBreakTime: number) => Promise<void>;
    setShowCompletionAnimation: (show: boolean) => void;
    getCurrentModeTime: () => number;
    adjustTime: (seconds: number) => void;
    // Task actions
    loadTasks: () => Promise<void>;
    addTask: (name: string, note?: string) => Promise<void>;
    deleteTask: (taskId: string) => Promise<void>;
    setCurrentTask: (taskId: string | null) => void;
    getCurrentTask: () => Task | null;
}

export const useTimerStore = create<TimerState>((set, get) => ({
    // --- INITIAL STATE ---
    time: 25 * 60,
    isActive: false,
    mode: 'pomodoro',
    completedSessions: 0,
    pomodoroTime: 25 * 60,
    shortBreakTime: 5 * 60,
    longBreakTime: 15 * 60,
    showCompletionAnimation: false,
    tasks: [],
    currentTaskId: null,

    // --- ACTIONS ---

    loadInitialData: async () => {
        const [initialCount, settings, tasks] = await Promise.all([
            getChickenCount(),
            getTimerSettings(),
            getTasks(),
        ]);
        set({ 
            completedSessions: initialCount,
            pomodoroTime: settings.pomodoroTime,
            shortBreakTime: settings.shortBreakTime,
            longBreakTime: settings.longBreakTime,
            time: settings.pomodoroTime,
            tasks,
        });
    },

    startTimer: () => set({ isActive: true }),
    pauseTimer: () => set({ isActive: false }),
    decrementTime: () => {
        const state = get();
        if (state.time > 0) {
            set({ time: state.time - 1 });
        } else {
            // Timer finished
            set({ isActive: false, showCompletionAnimation: true });
            if (state.mode === 'pomodoro') {
                get().incrementCompletedSessions();
            }
        }
    },

    incrementCompletedSessions: async () => {
        await onSessionComplete();
        set((state) => ({ completedSessions: state.completedSessions + 1 }));
    },

    resetTimer: () => {
        const state = get();
        const newTime = state.getCurrentModeTime();
        set({ time: newTime, isActive: false });
    },

    switchMode: (mode) => {
        const state = get();
        let newTime: number;
        if (mode === 'pomodoro') newTime = state.pomodoroTime;
        else if (mode === 'shortBreak') newTime = state.shortBreakTime;
        else if (mode === 'longBreak') newTime = state.longBreakTime;
        else newTime = state.pomodoroTime;
        set({ mode, time: newTime, isActive: false });
    },

    updateTimerSettings: async (pomodoroTime: number, shortBreakTime: number, longBreakTime: number) => {
        await saveTimerSettings(pomodoroTime, shortBreakTime, longBreakTime);
        const state = get();
        set({ 
            pomodoroTime, 
            shortBreakTime, 
            longBreakTime,
            time: state.getCurrentModeTime(),
        });
    },

    setShowCompletionAnimation: (show: boolean) => set({ showCompletionAnimation: show }),

    getCurrentModeTime: () => {
        const state = get();
        if (state.mode === 'pomodoro') return state.pomodoroTime;
        if (state.mode === 'shortBreak') return state.shortBreakTime;
        return state.longBreakTime;
    },

    adjustTime: (seconds: number) => {
        const state = get();
        const newTime = Math.max(0, Math.min(state.time + seconds, 60 * 60)); // Max 60 minutes
        set({ time: newTime });
    },

    // Task actions
    loadTasks: async () => {
        const tasks = await getTasks();
        set({ tasks });
    },

    addTask: async (name: string, note?: string) => {
        const task: Task = {
            id: Date.now().toString(),
            name,
            note,
            createdAt: Date.now(),
        };
        const newTasks = await addTaskStorage(task);
        set({ tasks: newTasks });
    },

    deleteTask: async (taskId: string) => {
        const state = get();
        const newTasks = await deleteTaskStorage(taskId);
        set({ 
            tasks: newTasks,
            currentTaskId: state.currentTaskId === taskId ? null : state.currentTaskId,
        });
    },

    setCurrentTask: (taskId: string | null) => set({ currentTaskId: taskId }),

    getCurrentTask: () => {
        const state = get();
        if (!state.currentTaskId) return null;
        return state.tasks.find(t => t.id === state.currentTaskId) || null;
    },
}));