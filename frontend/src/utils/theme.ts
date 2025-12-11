// src/utils/theme.ts

export type Theme = "light" | "dark";

const THEME_KEY = "theme";

export function getSystemTheme(): Theme {
    if (typeof window === "undefined") return "light";
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function loadSavedTheme(): Theme {
    try {
        return (localStorage.getItem(THEME_KEY) as Theme) || getSystemTheme();
    } catch {
        return getSystemTheme();
    }
}

export function saveTheme(theme: Theme) {
    try {
        localStorage.setItem(THEME_KEY, theme);
    } catch { }
}

export function applyTheme(theme: Theme) {
    document.documentElement.setAttribute("data-theme", theme);
    window.dispatchEvent(new Event("theme-change"));
}
