// src/utils/mapTaskInput.ts
export function mapTaskInput(data) {
    const status = data.status;
    return {
        title: data.title,
        description: data.description ?? "",
        priority: data.priority,
        status,
        dueDate: data.dueDate ? new Date(data.dueDate) : null,
        completedAt: status === "completed"
            ? new Date()
            : status === "active"
                ? null
                : undefined,
    };
}
