// src/hooks/useTaskListSorting.ts

import type { DragEndEvent } from "@dnd-kit/core";
import { PointerSensor, useSensor, useSensors } from "@dnd-kit/core";
import { arrayMove } from "@dnd-kit/sortable";
import { useCallback, useMemo } from "react";
import type { Task } from "../types";

export function useTaskListSorting(tasks: Task[], setTasks: (t: Task[]) => void) {
    const sensors = useSensors(
        useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
    );

    const items = useMemo(() => tasks.map((t) => t.id), [tasks]);

    const handleDragEnd = useCallback(
        (event: DragEndEvent) => {
            const { active, over } = event;
            if (!over || active.id === over.id) return;

            const oldIndex = tasks.findIndex((t) => t.id === active.id);
            const newIndex = tasks.findIndex((t) => t.id === over.id);
            if (oldIndex === -1 || newIndex === -1) return;

            setTasks(arrayMove(tasks, oldIndex, newIndex));
        },
        [tasks, setTasks]
    );

    return { sensors, items, handleDragEnd };
}
