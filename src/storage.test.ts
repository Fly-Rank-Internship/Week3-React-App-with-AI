import { beforeEach, describe, expect, it } from "vitest";
import { STORAGE_KEY, loadTasks, saveTasks } from "./storage";
import type { Task } from "./types";

const validTask: Task = {
  id: "task-1",
  title: "Review lecture notes",
  duration: 25,
  done: false,
  createdAt: 1_700_000_000_000,
};

beforeEach(() => {
  window.localStorage.clear();
});

describe("loadTasks", () => {
  it("returns an empty list when nothing is stored", () => {
    expect(loadTasks()).toEqual([]);
  });

  it("returns saved tasks", () => {
    saveTasks([validTask]);
    expect(loadTasks()).toEqual([validTask]);
  });

  it("does not crash on broken JSON", () => {
    window.localStorage.setItem(STORAGE_KEY, "{not json");
    expect(loadTasks()).toEqual([]);
  });

  it("ignores a stored value that is not an array", () => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ tasks: [validTask] }));
    expect(loadTasks()).toEqual([]);
  });

  it("drops records that do not match the task shape", () => {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify([
        validTask,
        { ...validTask, id: 7 },
        { ...validTask, duration: 30 },
        { ...validTask, title: "   " },
        null,
      ]),
    );

    expect(loadTasks()).toEqual([validTask]);
  });
});
