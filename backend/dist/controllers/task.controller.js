// src/controllers/task.controller.ts
import { TaskService } from "../services/task.service.js";
export const TaskController = {
    async list(req, res) {
        const filter = req.query.filter ?? "all";
        const tasks = await TaskService.list(filter);
        res.json(tasks);
    },
    async create(req, res) {
        const created = await TaskService.create(req.body);
        res.status(201).json(created);
    },
    async update(req, res) {
        const id = req.taskId;
        const updated = await TaskService.update(id, req.body);
        res.json(updated);
    },
    async delete(req, res) {
        const id = req.taskId;
        await TaskService.remove(id);
        res.status(204).end();
    },
};
