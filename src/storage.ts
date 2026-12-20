import { DURATIONS, type Duration, type Task } from "./types";

export const STORAGE_KEY = "study-sprint.tasks";

function isDuration(value: unknown): value is Duration {
  return (DURATIONS as readonly number[]).includes(value as number);
}

function isTask(value: unknown): value is Task {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const task = value as Record<string, unknown>;

  return (
    typeof task.id === "string" &&
    task.id.length > 0 &&
    typeof task.title === "string" &&
    task.title.trim().length > 0 &&
    isDuration(task.duration) &&
    typeof task.done === "boolean" &&
    typeof task.createdAt === "number"
  );
}

export function loadTasks(): Task[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);

    if (raw === null) {
      return [];
    }

    const parsed: unknown = JSON.parse(raw);

    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter(isTask);
  } catch {
    return [];
  }
}

export function saveTasks(tasks: Task[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    // A full or blocked storage should not stop the app from working.
  }
}
