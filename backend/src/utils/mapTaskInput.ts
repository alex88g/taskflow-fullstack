// src/utils/mapTaskInput.ts

import type { CreateTaskInput, UpdateTaskInput } from "../schemas/task.schema.js";

export function mapTaskInput(data: CreateTaskInput | UpdateTaskInput) {

    const status = data.status;

    return {
        title: data.title,
        description: data.description ?? "",
        priority: data.priority,
        status,
        dueDate: data.dueDate ? new Date(data.dueDate) : null,

        completedAt:
            status === "completed"
                ? new Date()
                : status === "active"
                    ? null
                    : undefined,
    };
}
