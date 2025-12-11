// src/hooks/useTheme.ts

import { useEffect, useState } from "react";
import type { Theme } from "../utils/theme";
import { applyTheme, getSystemTheme, loadSavedTheme, saveTheme } from "../utils/theme";

export function useTheme() {
    const [theme, setTheme] = useState<Theme>(() => loadSavedTheme());

    useEffect(() => {
        applyTheme(theme);
        saveTheme(theme);
    }, [theme]);

    useEffect(() => {
        const onStorage = (e: StorageEvent) => {
            if (e.key === "theme" && e.newValue) {
                setTheme(e.newValue as Theme);
            }
        };
        window.addEventListener("storage", onStorage);
        return () => window.removeEventListener("storage", onStorage);
    }, []);

    useEffect(() => {
        const mq = window.matchMedia("(prefers-color-scheme: dark)");
        const onChange = () => {
            if (!localStorage.getItem("theme")) {
                setTheme(getSystemTheme());
            }
        };
        mq.addEventListener("change", onChange);
        return () => mq.removeEventListener("change", onChange);
    }, []);

    function toggle() {
        setTheme((t) => (t === "light" ? "dark" : "light"));
    }

    return { theme, setTheme, toggle };
}
