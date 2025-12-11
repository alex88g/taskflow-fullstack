// src/hooks/useTaskForm.ts

import { useState } from "react";
import type { Priority, TaskStatus } from "../types";

export interface TaskFormValues {
    title: string;
    description: string;
    priority: Priority;
    dueDate: string;
    submitting: boolean;
}

export function useTaskForm(
    onSubmit: (data: {
        title: string;
        description: string;
        priority: Priority;
        dueDate?: string;
        status: TaskStatus;
    }) => Promise<void> | void
) {
    const [values, setValues] = useState<TaskFormValues>({
        title: "",
        description: "",
        priority: "medium",
        dueDate: "",
        submitting: false,
    });

    function set<K extends keyof TaskFormValues>(key: K, value: TaskFormValues[K]) {
        setValues((v) => ({ ...v, [key]: value }));
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        if (values.submitting || !values.title.trim()) return;

        set("submitting", true);

        try {
            await Promise.resolve(
                onSubmit({
                    title: values.title.trim(),
                    description: values.description.trim(),
                    priority: values.priority,
                    dueDate: values.dueDate || undefined,
                    status: "active",
                })
            );

            setValues({
                title: "",
                description: "",
                priority: "medium",
                dueDate: "",
                submitting: false,
            });
        } finally {
            set("submitting", false);
        }
    }

    return { values, set, handleSubmit };
}
