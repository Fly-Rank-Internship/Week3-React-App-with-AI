import type { Task } from "../types";

type TaskItemProps = {
  task: Task;
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
};

export function TaskItem({ task, onToggle, onRemove }: TaskItemProps) {
  const checkboxId = `task-${task.id}`;

  return (
    <li className={task.done ? "task task--done" : "task"}>
      <input
        className="task__checkbox"
        id={checkboxId}
        type="checkbox"
        checked={task.done}
        onChange={() => onToggle(task.id)}
      />
      <label className="task__title" htmlFor={checkboxId}>
        {task.title}
      </label>
      <span className="task__meta">
        {task.duration} min · {task.done ? "Done" : "Open"}
      </span>
      <button
        className="button button--quiet task__remove"
        type="button"
        onClick={() => onRemove(task.id)}
        aria-label={`Remove ${task.title}`}
      >
        Remove
      </button>
    </li>
  );
}
