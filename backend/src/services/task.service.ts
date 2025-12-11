// src/services/task.service.ts

import { prisma } from "../prisma.js";
import type { CreateTaskInput, UpdateTaskInput } from "../schemas/task.schema.js";
import { mapTaskInput } from "../utils/mapTaskInput.js";

export const TaskService = {
    async list(filter: "all" | "active" | "completed") {
        const where =
            filter === "all" ? {} : { status: filter as "active" | "completed" };

        return prisma.task.findMany({
            where,
            orderBy: { createdAt: "asc" },
        });
    },

    async create(data: CreateTaskInput) {
        const mapped = mapTaskInput(data);

        return prisma.task.create({
            data: {
                title: mapped.title!,
                description: mapped.description,
                priority: mapped.priority!,
                status: mapped.status!,
                dueDate: mapped.dueDate,
                completedAt: mapped.completedAt ?? null,
            },
        });
    },

    async update(id: number, data: UpdateTaskInput) {
        const mapped = mapTaskInput(data);

        return prisma.task.update({
            where: { id },
            data: {
                ...(mapped.title !== undefined && { title: mapped.title }),
                ...(mapped.description !== undefined && { description: mapped.description }),
                ...(mapped.priority !== undefined && { priority: mapped.priority }),
                ...(mapped.status !== undefined && { status: mapped.status }),
                ...(mapped.dueDate !== undefined && { dueDate: mapped.dueDate }),
                ...(mapped.completedAt !== undefined && { completedAt: mapped.completedAt }),
            },
        });
    },

    async remove(id: number) {
        return prisma.task.delete({ where: { id } });
    },
};
