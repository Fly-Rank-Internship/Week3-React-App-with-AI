import { useEffect, useMemo, useState } from "react";
import "./App.css";
import { FilterBar } from "./components/FilterBar";
import { Summary } from "./components/Summary";
import { TaskForm } from "./components/TaskForm";
import { TaskList } from "./components/TaskList";
import { loadTasks, saveTasks } from "./storage";
import type { Duration, Filter, Task } from "./types";

function createId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export default function App() {
  const [tasks, setTasks] = useState<Task[]>(loadTasks);
  const [filter, setFilter] = useState<Filter>("all");
  const [isConfirmingReset, setIsConfirmingReset] = useState(false);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const totals = useMemo(() => {
    let totalMinutes = 0;
    let doneMinutes = 0;
    let doneCount = 0;

    for (const task of tasks) {
      totalMinutes += task.duration;

      if (task.done) {
        doneMinutes += task.duration;
        doneCount += 1;
      }
    }

    return {
      totalMinutes,
      doneMinutes,
      remainingMinutes: totalMinutes - doneMinutes,
      doneCount,
      openCount: tasks.length - doneCount,
    };
  }, [tasks]);

  const counts: Record<Filter, number> = {
    all: tasks.length,
    open: totals.openCount,
    done: totals.doneCount,
  };

  const visibleTasks =
    filter === "all"
      ? tasks
      : tasks.filter((task) => (filter === "done" ? task.done : !task.done));

  function addTask(title: string, duration: Duration) {
    setTasks((current) => [
      ...current,
      { id: createId(), title, duration, done: false, createdAt: Date.now() },
    ]);
    setIsConfirmingReset(false);
  }

  function toggleTask(id: string) {
    setTasks((current) =>
      current.map((task) => (task.id === id ? { ...task, done: !task.done } : task)),
    );
  }

  function removeTask(id: string) {
    setTasks((current) => current.filter((task) => task.id !== id));
  }

  function resetSprint() {
    setTasks([]);
    setFilter("all");
    setIsConfirmingReset(false);
  }

  return (
    <div className="app">
      <header className="app__header">
        <p className="app__eyebrow">FlyRank internship · Week 3</p>
        <h1 className="app__title">Study Sprint</h1>
        <p className="app__intro">
          Plan one focused study block. Add a few tasks, give each a duration, and watch the
          remaining minutes go down.
        </p>
      </header>

      <main className="app__main">
        <section className="panel" aria-labelledby="add-heading">
          <h2 className="panel__heading" id="add-heading">
            Add a task
          </h2>
          <TaskForm onAdd={addTask} />
        </section>

        <Summary
          totalMinutes={totals.totalMinutes}
          doneMinutes={totals.doneMinutes}
          remainingMinutes={totals.remainingMinutes}
          doneCount={totals.doneCount}
          taskCount={tasks.length}
        />

        <section className="panel" aria-labelledby="tasks-heading">
          <div className="panel__header">
            <h2 className="panel__heading" id="tasks-heading">
              Tasks
            </h2>
            <p className="panel__count" aria-live="polite">
              Showing {visibleTasks.length} of {tasks.length}
            </p>
          </div>

          <FilterBar filter={filter} counts={counts} onChange={setFilter} />

          <TaskList
            tasks={visibleTasks}
            totalCount={tasks.length}
            filter={filter}
            onToggle={toggleTask}
            onRemove={removeTask}
          />

          {tasks.length > 0 && (
            <div className="panel__footer">
              {isConfirmingReset ? (
                <div className="reset">
                  <p className="reset__question">Remove all {tasks.length} tasks?</p>
                  <button className="button button--danger" type="button" onClick={resetSprint}>
                    Yes, reset
                  </button>
                  <button
                    className="button button--quiet"
                    type="button"
                    onClick={() => setIsConfirmingReset(false)}
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  className="button button--quiet"
                  type="button"
                  onClick={() => setIsConfirmingReset(true)}
                >
                  Reset sprint
                </button>
              )}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
