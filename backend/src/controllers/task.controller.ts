// src/controllers/task.controller.ts

import type { Request, Response } from "express";
import { TaskService } from "../services/task.service.js";

export const TaskController = {
    async list(req: Request, res: Response) {
        const filter = (req.query.filter as any) ?? "all";
        const tasks = await TaskService.list(filter);
        res.json(tasks);
    },

    async create(req: Request, res: Response) {
        const created = await TaskService.create(req.body);
        res.status(201).json(created);
    },

    async update(req: Request, res: Response) {
        const id = (req as any).taskId;
        const updated = await TaskService.update(id, req.body);
        res.json(updated);
    },

    async delete(req: Request, res: Response) {
        const id = (req as any).taskId;
        await TaskService.remove(id);
        res.status(204).end();
    },
};
