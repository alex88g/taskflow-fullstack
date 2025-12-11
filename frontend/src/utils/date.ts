// src/utils/date.ts

export function formatDate(date?: string | Date | null): string | null {
    if (!date) return null;

    try {
        const d = typeof date === "string" ? new Date(date) : date;

        return d.toLocaleDateString(undefined, {
            year: "numeric",
            month: "short",
            day: "numeric",
        });
    } catch {
        return null;
    }
}
