// src/services/task.service.ts
import { prisma } from "../prisma.js";
import { mapTaskInput } from "../utils/mapTaskInput.js";
export const TaskService = {
    async list(filter) {
        const where = filter === "all" ? {} : { status: filter };
        return prisma.task.findMany({
            where,
            orderBy: { createdAt: "asc" },
        });
    },
    async create(data) {
        const mapped = mapTaskInput(data);
        return prisma.task.create({
            data: {
                title: mapped.title,
                description: mapped.description,
                priority: mapped.priority,
                status: mapped.status,
                dueDate: mapped.dueDate,
                completedAt: mapped.completedAt ?? null,
            },
        });
    },
    async update(id, data) {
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
    async remove(id) {
        return prisma.task.delete({ where: { id } });
    },
};
