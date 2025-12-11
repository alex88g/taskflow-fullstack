// src/utils/taskStats.ts

import type { Task } from "../types";

export const PRIORITY_WEIGHT: Record<Task["priority"], number> = {
    low: 1,
    medium: 2,
    high: 3,
};

export interface TaskStats {
    total: number;
    active: number;
    completed: number;
    avgPriority: string;
}

export function computeTaskStats(tasks: Task[]): TaskStats {
    const total = tasks.length;
    const active = tasks.filter((t) => t.status === "active").length;
    const completed = total - active;

    const sum = tasks.reduce((acc, t) => acc + PRIORITY_WEIGHT[t.priority], 0);
    const avg = total > 0 ? (sum / total).toFixed(1) : "0.0";

    return { total, active, completed, avgPriority: avg };
}
