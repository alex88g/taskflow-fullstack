// backend/src/app.ts
import cors from "cors";
import express, { json } from "express";
import tasksRouter from "./routes/tasks.routes.js";
export function createApp() {
    const app = express();
    app.use(cors());
    app.use(json());
    app.get("/health", (_req, res) => res.json({ ok: true }));
    app.use("/tasks", tasksRouter);
    return app;
}
