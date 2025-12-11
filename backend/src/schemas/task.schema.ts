// src/schemas/task.schema.ts

import { z } from "zod";

export const TaskBase = z.object({
    title: z.string().min(1),
    description: z.string().optional().default(""),
    priority: z.enum(["low", "medium", "high"]).default("medium"),
    dueDate: z.string().optional(),
    status: z.enum(["active", "completed"]).default("active"),
});

export const CreateTaskSchema = TaskBase;

export const UpdateTaskSchema = TaskBase.partial();

export type CreateTaskInput = z.infer<typeof CreateTaskSchema>;
export type UpdateTaskInput = z.infer<typeof UpdateTaskSchema>;
