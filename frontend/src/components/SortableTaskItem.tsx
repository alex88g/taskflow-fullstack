// src/components/SortableTaskItem.tsx

import { useSortable } from "@dnd-kit/sortable";
import { memo } from "react";
import { useSortableStyle } from "../hooks/useSortableStyle";
import type { Task } from "../types";
import { TaskItem } from "./TaskItem";

interface Props {
  task: Task;
  onToggleStatus: (id: number) => void;
  onDeleteTask: (id: number) => void;
}

function SortableTaskItemBase({ task, onToggleStatus, onDeleteTask }: Props) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: task.id });

  const style = useSortableStyle(transform, transition, isDragging);

  return (
    <li ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <TaskItem
        task={task}
        onToggleStatus={onToggleStatus}
        onDeleteTask={onDeleteTask}
      />
    </li>
  );
}

export const SortableTaskItem = memo(SortableTaskItemBase);
