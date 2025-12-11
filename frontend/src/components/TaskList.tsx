// src/components/TaskList.tsx

import { DndContext, closestCenter } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";

import { useTaskListSorting } from "../hooks/useTaskListSorting";
import type { Task } from "../types";
import { SortableTaskItem } from "./SortableTaskItem";

interface Props {
  tasks: Task[];
  setTasks: (tasks: Task[]) => void;
  onToggleStatus: (id: number) => void;
  onDeleteTask: (id: number) => void;
}

export function TaskList({ tasks, setTasks, onToggleStatus, onDeleteTask }: Props) {
  const { sensors, items, handleDragEnd } = useTaskListSorting(tasks, setTasks);

  if (tasks.length === 0) {
    return <p className="empty-state">Inga uppgifter.</p>;
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext items={items} strategy={verticalListSortingStrategy}>
        <ul className="task-list">
          {tasks.map((task) => (
            <SortableTaskItem
              key={task.id}
              task={task}
              onToggleStatus={onToggleStatus}
              onDeleteTask={onDeleteTask}
            />
          ))}
        </ul>
      </SortableContext>
    </DndContext>
  );
}
