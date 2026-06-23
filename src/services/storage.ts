import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Task } from '../types/task';

const TASKS_KEY = '@pritech_tasks';
const THEME_KEY = '@pritech_theme';

export type StoredThemeMode = 'light' | 'dark';

export async function loadTasks(): Promise<Task[]> {
  try {
    const raw = await AsyncStorage.getItem(TASKS_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw) as Task[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function saveTasks(tasks: Task[]): Promise<void> {
  await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
}

export async function loadThemePreference(): Promise<StoredThemeMode | null> {
  try {
    const value = await AsyncStorage.getItem(THEME_KEY);
    return value === 'dark' || value === 'light' ? value : null;
  } catch {
    return null;
  }
}

export async function saveThemePreference(mode: StoredThemeMode): Promise<void> {
  await AsyncStorage.setItem(THEME_KEY, mode);
}
