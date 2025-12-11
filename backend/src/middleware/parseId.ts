// src/middleware/parseId.ts

import type { NextFunction, Request, Response } from "express";

export function parseId(req: Request, res: Response, next: NextFunction) {
    const id = Number(req.params.id);

    if (isNaN(id)) {
        return res.status(400).json({ error: "Invalid ID" });
    }

    (req as any).taskId = id;
    next();
}

