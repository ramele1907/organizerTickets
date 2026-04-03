import { useState, useEffect } from 'react';
import * as api from '../api/tasks';
import type { Task, TaskFormData } from '../types/task';

export function useTasks(resolved: boolean) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    api
      .getTasks(resolved)
      .then(setTasks)
      .catch((e: unknown) => setError(e instanceof Error ? e.message : 'Failed to load'))
      .finally(() => setLoading(false));
  }, [resolved]);

  const addTask = async (data: TaskFormData) => {
    const task = await api.createTask(data);
    setTasks((prev) => [...prev, task]);
  };

  const editTask = async (id: number, data: TaskFormData) => {
    const task = await api.updateTask(id, data);
    setTasks((prev) => prev.map((t) => (t.id === id ? task : t)));
  };

  const toggleResolve = async (id: number) => {
    await api.resolveTask(id);
    // Remove from current list (resolved → goes to previous, or vice versa)
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const removeTask = async (id: number) => {
    await api.deleteTask(id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const reorder = async (reorderedTasks: Task[]) => {
    const snapshot = tasks;
    setTasks(reorderedTasks); // optimistic update
    try {
      await api.reorderTasks(reorderedTasks.map((t) => t.id));
    } catch {
      setTasks(snapshot); // revert on failure
    }
  };

  return { tasks, loading, error, addTask, editTask, toggleResolve, removeTask, reorder };
}
