// src/utils/taskFilters.ts

import type { SortOption, Task, TaskFilter } from "../types";

const priorityWeight: Record<Task["priority"], number> = {
    low: 1,
    medium: 2,
    high: 3,
};

function matchesSearch(task: Task, query: string): boolean {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
        task.title.toLowerCase().includes(q) ||
        task.description.toLowerCase().includes(q)
    );
}

function sortTasks(list: Task[], sort: SortOption): Task[] {
    const sorted = [...list];

    switch (sort) {
        case "priority":
            return sorted.sort(
                (a, b) => priorityWeight[b.priority] - priorityWeight[a.priority]
            );

        case "dueDate":
            return sorted.sort((a, b) =>
                (b.dueDate ?? "").localeCompare(a.dueDate ?? "")
            );

        case "createdAt":
        default:
            return sorted.sort((a, b) =>
                b.createdAt.localeCompare(a.createdAt)
            );
    }
}

export function filterAndSortTasks(
    tasks: Task[],
    filter: TaskFilter,
    search: string,
    sortOption: SortOption
): Task[] {
    let result = [...tasks];

    if (filter !== "all") {
        result = result.filter((t) => t.status === filter);
    }

    result = result.filter((t) => matchesSearch(t, search));

    return sortTasks(result, sortOption);
}
