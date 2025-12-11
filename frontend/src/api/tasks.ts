// src/api/tasks.ts (DRY version)

import type { Task, TaskFilter } from "../types";
import { apiRequest } from "../utils/api";

export function listTasks(filter: TaskFilter = "all") {
  return apiRequest<Task[]>(`/tasks?filter=${filter}`);
}

export function createTask(input: {
  title: string;
  description: string;
  priority: Task["priority"];
  dueDate?: string;
  status: Task["status"];
}) {
  return apiRequest<Task>("/tasks", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export function updateTask(id: number, patch: Partial<Task>) {
  return apiRequest<Task>(`/tasks/${id}`, {
    method: "PATCH",
    body: JSON.stringify(patch),
  });
}

export function deleteTask(id: number) {
  return apiRequest<void>(`/tasks/${id}`, {
    method: "DELETE",
  });
}
