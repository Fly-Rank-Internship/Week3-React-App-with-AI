import type { Filter, Task } from "../types";
import { TaskItem } from "./TaskItem";

type TaskListProps = {
  tasks: Task[];
  totalCount: number;
  filter: Filter;
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
};

export function TaskList({ tasks, totalCount, filter, onToggle, onRemove }: TaskListProps) {
  if (totalCount === 0) {
    return (
      <div className="empty-state">
        <p className="empty-state__title">No tasks yet</p>
        <p className="empty-state__text">
          Add your first task above to plan this study block.
        </p>
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <p className="empty-state__title">
          {filter === "open" ? "Nothing open" : "Nothing done yet"}
        </p>
        <p className="empty-state__text">
          {filter === "open"
            ? "Every task in this sprint is done. Check the Done filter to see them."
            : "Mark a task as done and it will appear here."}
        </p>
      </div>
    );
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} onToggle={onToggle} onRemove={onRemove} />
      ))}
    </ul>
  );
}
