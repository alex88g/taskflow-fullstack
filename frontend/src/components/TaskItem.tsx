// src/components/TaskItem.tsx

import type { Task } from "../types";
import { formatDate } from "../utils/date";

interface Props {
  task: Task;
  onToggleStatus: (id: number) => void;
  onDeleteTask: (id: number) => void;
}

export function TaskItem({ task, onToggleStatus, onDeleteTask }: Props) {
  const isCompleted = task.status === "completed";

  const due = formatDate(task.dueDate);
  const completed = formatDate(task.completedAt);

  return (
    <li
      className={`task-item glow priority-${task.priority} ${isCompleted ? "completed" : ""}`}
      data-task-id={task.id}
    >
      <div className="task-content">
        <h3 className="task-title" data-cy="task-title" data-testid="task-title">
          {task.title}
        </h3>

        {task.description && <p className="task-desc">{task.description}</p>}

        {due && <p className="task-meta">Förfaller: {due}</p>}

        {isCompleted && completed && (
          <p className="task-meta">Klar: {completed}</p>
        )}
      </div>

      <div className="task-actions">
        <button
          type="button"
          onClick={() => onToggleStatus(task.id)}
          aria-pressed={isCompleted}
          data-cy="toggle-status"
        >
          {isCompleted ? "Återställ" : "Markera klar"}
        </button>

        <button
          type="button"
          onClick={() => onDeleteTask(task.id)}
          aria-label={`Ta bort ${task.title}`}
          data-cy="delete-task"
        >
          Ta bort
        </button>
      </div>
    </li>
  );
}
