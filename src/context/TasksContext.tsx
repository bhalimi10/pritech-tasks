import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { strings } from '../constants/strings';
import { fetchSampleTodos } from '../services/api';
import { loadTasks, saveTasks } from '../services/storage';
import type { Task, TaskFormValues } from '../types/task';

interface TasksContextValue {
  tasks: Task[];
  isLoading: boolean;
  isImporting: boolean;
  addTask: (values: TaskFormValues) => Task;
  updateTask: (id: string, values: TaskFormValues) => void;
  deleteTask: (id: string) => void;
  deleteAllTasks: () => void;
  toggleTaskStatus: (id: string) => void;
  importSampleTasks: () => Promise<number>;
  getTaskById: (id: string) => Task | undefined;
}

const TasksContext = createContext<TasksContextValue | null>(null);

function createTask(values: TaskFormValues): Task {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    title: values.title.trim(),
    description: values.description.trim(),
    status: 'pending',
    createdAt: new Date().toISOString(),
  };
}

export function TasksProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isImporting, setIsImporting] = useState(false);

  useEffect(() => {
    let mounted = true;

    async function hydrate() {
      const stored = await loadTasks();
      if (mounted) {
        setTasks(stored);
        setIsLoading(false);
      }
    }

    hydrate();

    return () => {
      mounted = false;
    };
  }, []);

  const persist = useCallback(async (nextTasks: Task[]) => {
    setTasks(nextTasks);
    await saveTasks(nextTasks);
  }, []);

  const addTask = useCallback(
    (values: TaskFormValues) => {
      const task = createTask(values);
      const nextTasks = [task, ...tasks];
      void persist(nextTasks);
      return task;
    },
    [persist, tasks],
  );

  const updateTask = useCallback(
    (id: string, values: TaskFormValues) => {
      void persist(
        tasks.map((task) =>
          task.id === id
            ? {
                ...task,
                title: values.title.trim(),
                description: values.description.trim(),
              }
            : task,
        ),
      );
    },
    [persist, tasks],
  );

  const deleteTask = useCallback(
    (id: string) => {
      void persist(tasks.filter((task) => task.id !== id));
    },
    [persist, tasks],
  );

  const deleteAllTasks = useCallback(() => {
    void persist([]);
  }, [persist]);

  const toggleTaskStatus = useCallback(
    (id: string) => {
      void persist(
        tasks.map((task) =>
          task.id === id
            ? {
                ...task,
                status: task.status === 'completed' ? 'pending' : 'completed',
              }
            : task,
        ),
      );
    },
    [persist, tasks],
  );

  const importSampleTasks = useCallback(async () => {
    setIsImporting(true);
    try {
      const apiTodos = await fetchSampleTodos(5);
      const imported: Task[] = apiTodos.map((todo, index) => {
        const template =
          strings.sampleTasks[index] ?? strings.sampleTasks[strings.sampleTasks.length - 1];

        return {
          id: `api-${todo.id}-${Date.now()}`,
          title: template.title,
          description: template.description,
          status: todo.completed ? 'completed' : 'pending',
          createdAt: new Date().toISOString(),
        };
      });

      const nextTasks = [...imported, ...tasks];
      await persist(nextTasks);
      return imported.length;
    } finally {
      setIsImporting(false);
    }
  }, [persist, tasks]);

  const getTaskById = useCallback(
    (id: string) => tasks.find((task) => task.id === id),
    [tasks],
  );

  const value = useMemo(
    () => ({
      tasks,
      isLoading,
      isImporting,
      addTask,
      updateTask,
      deleteTask,
      deleteAllTasks,
      toggleTaskStatus,
      importSampleTasks,
      getTaskById,
    }),
    [
      tasks,
      isLoading,
      isImporting,
      addTask,
      updateTask,
      deleteTask,
      deleteAllTasks,
      toggleTaskStatus,
      importSampleTasks,
      getTaskById,
    ],
  );

  return <TasksContext.Provider value={value}>{children}</TasksContext.Provider>;
}

export function useTasks() {
  const context = useContext(TasksContext);
  if (!context) {
    throw new Error('useTasks must be used within TasksProvider');
  }
  return context;
}
