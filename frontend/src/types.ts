// src/types.ts

export const SEASONS = ["auto", "spring", "summer", "autumn", "winter"] as const;
export type SeasonType = (typeof SEASONS)[number];

export const PRIORITIES = ["low", "medium", "high"] as const;
export type Priority = (typeof PRIORITIES)[number];

export const TASK_STATUS = ["active", "completed"] as const;
export type TaskStatus = (typeof TASK_STATUS)[number];

export const TASK_FILTERS = ["all", "active", "completed"] as const;
export type TaskFilter = (typeof TASK_FILTERS)[number];

export const SORT_OPTIONS = ["createdAt", "dueDate", "priority"] as const;
export type SortOption = (typeof SORT_OPTIONS)[number];

export interface Task {
  id: number;
  title: string;
  description: string;
  priority: Priority;
  dueDate?: string;
  status: TaskStatus;
  createdAt: string;
  completedAt?: string;
}

export type BaseTaskInput = {
  title: string;
  description?: string;
  priority: Priority;
  dueDate?: string;
  status: TaskStatus;
};

export type CreateTaskDTO = BaseTaskInput;

export type UpdateTaskDTO = Partial<
  Omit<Task, "id" | "createdAt" | "completedAt">
>;
