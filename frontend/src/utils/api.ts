// src/utils/api.ts

export const API_BASE =
    import.meta.env.VITE_API_URL ?? "http://localhost:5174";

export async function apiRequest<T>(
    endpoint: string,
    options: RequestInit = {}
): Promise<T> {
    const res = await fetch(`${API_BASE}${endpoint}`, {
        headers: {
            "Content-Type": "application/json",
            ...(options.headers ?? {}),
        },
        ...options,
    });

    if (!res.ok) {
        const msg = await safeErrorMessage(res);
        throw new Error(msg);
    }

    return res.status === 204 ? (undefined as T) : res.json();
}

async function safeErrorMessage(res: Response): Promise<string> {
    try {
        const data = await res.json();
        return data?.error || data?.message || `API error (${res.status})`;
    } catch {
        return `API error (${res.status})`;
    }
}
