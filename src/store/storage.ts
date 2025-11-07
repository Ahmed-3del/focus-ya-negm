import AsyncStorage from '@react-native-async-storage/async-storage';

const CHICKEN_COUNT_KEY = 'chickenCount';
const POMODORO_TIME_KEY = 'pomodoroTime';
const SHORT_BREAK_TIME_KEY = 'shortBreakTime';
const LONG_BREAK_TIME_KEY = 'longBreakTime';
const TASKS_KEY = 'tasks';

export interface Task {
    id: string;
    name: string;
    note?: string;
    createdAt: number;
}

export const getChickenCount = async (): Promise<number> => {
    try {
        const value = await AsyncStorage.getItem(CHICKEN_COUNT_KEY);
        if (value !== null) {
            return parseInt(value, 10);
        }
        return 0;
    } catch (e) {
        console.error('Failed to fetch chicken count.', e);
        return 0;
    }
};

export const onSessionComplete = async () => {
    try {
        const currentCount = await getChickenCount();
        const newCount = currentCount + 1;
        await AsyncStorage.setItem(CHICKEN_COUNT_KEY, String(newCount));
        console.log(`Chicken count updated: ${newCount}`);
    } catch (e) {
        console.error('Failed to save chicken count.', e);
    }
};

export const onDeleteChickenCount = async () => {
    try {
        await AsyncStorage.removeItem(CHICKEN_COUNT_KEY);
        console.log('Chicken count deleted.');
    } catch (e) {
        console.error('Failed to delete chicken count.', e);
    }
};

// Timer settings storage
export const getTimerSettings = async () => {
    try {
        const pomodoro = await AsyncStorage.getItem(POMODORO_TIME_KEY);
        const shortBreak = await AsyncStorage.getItem(SHORT_BREAK_TIME_KEY);
        const longBreak = await AsyncStorage.getItem(LONG_BREAK_TIME_KEY);
        
        return {
            pomodoroTime: pomodoro ? parseInt(pomodoro, 10) : 25 * 60, // 25 minutes default
            shortBreakTime: shortBreak ? parseInt(shortBreak, 10) : 5 * 60, // 5 minutes default
            longBreakTime: longBreak ? parseInt(longBreak, 10) : 15 * 60, // 15 minutes default
        };
    } catch (e) {
        console.error('Failed to fetch timer settings.', e);
        return {
            pomodoroTime: 25 * 60,
            shortBreakTime: 5 * 60,
            longBreakTime: 15 * 60,
        };
    }
};

export const saveTimerSettings = async (pomodoroTime: number, shortBreakTime: number, longBreakTime: number) => {
    try {
        await AsyncStorage.setItem(POMODORO_TIME_KEY, String(pomodoroTime));
        await AsyncStorage.setItem(SHORT_BREAK_TIME_KEY, String(shortBreakTime));
        await AsyncStorage.setItem(LONG_BREAK_TIME_KEY, String(longBreakTime));
        console.log('Timer settings saved.');
    } catch (e) {
        console.error('Failed to save timer settings.', e);
    }
};

// Tasks storage
export const getTasks = async (): Promise<Task[]> => {
    try {
        const value = await AsyncStorage.getItem(TASKS_KEY);
        if (value !== null) {
            return JSON.parse(value);
        }
        return [];
    } catch (e) {
        console.error('Failed to fetch tasks.', e);
        return [];
    }
};

export const saveTasks = async (tasks: Task[]) => {
    try {
        await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
        console.log('Tasks saved.');
    } catch (e) {
        console.error('Failed to save tasks.', e);
    }
};

export const addTask = async (task: Task): Promise<Task[]> => {
    try {
        const tasks = await getTasks();
        const newTasks = [task, ...tasks];
        await saveTasks(newTasks);
        return newTasks;
    } catch (e) {
        console.error('Failed to add task.', e);
        return [];
    }
};

export const deleteTask = async (taskId: string): Promise<Task[]> => {
    try {
        const tasks = await getTasks();
        const newTasks = tasks.filter(t => t.id !== taskId);
        await saveTasks(newTasks);
        return newTasks;
    } catch (e) {
        console.error('Failed to delete task.', e);
        return [];
    }
};
