// src/routes/tasks.routes.ts

import { Router } from "express";
import { TaskController } from "../controllers/task.controller.js";
import { parseId } from "../middleware/parseId.js";
import { CreateTaskSchema, UpdateTaskSchema } from "../schemas/task.schema.js";
import { validateBody } from "../utils/validate.js";

const router = Router();

router.get("/", TaskController.list);

router.post("/", validateBody(CreateTaskSchema), TaskController.create);

router.patch("/:id", parseId, validateBody(UpdateTaskSchema), TaskController.update);

router.delete("/:id", parseId, TaskController.delete);

export default router;
