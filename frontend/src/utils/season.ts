// src/utils/season.ts

import type { SeasonType } from "../types";


export const SEASON_ICONS: Record<SeasonType, string> = {
    auto: "⚙️",
    spring: "🌸",
    summer: "☀️",
    autumn: "🍂",
    winter: "❄️",
};

export const SEASON_LABELS: Record<SeasonType, string> = {
    auto: "Auto",
    spring: "Vår",
    summer: "Sommar",
    autumn: "Höst",
    winter: "Vinter",
};

export function resolveAutoSeason(): SeasonType {
    const month = new Date().getMonth() + 1;

    if (month >= 3 && month <= 5) return "spring";
    if (month >= 6 && month <= 8) return "summer";
    if (month >= 9 && month <= 11) return "autumn";
    return "winter";
}

export function applySeason(season: SeasonType) {
    const finalSeason = season === "auto" ? resolveAutoSeason() : season;
    document.documentElement.setAttribute("data-season", finalSeason);
}

export function loadSavedSeason(): SeasonType {
    try {
        const saved = localStorage.getItem("season") as SeasonType | null;
        return saved ?? "auto";
    } catch {
        return "auto";
    }
}

export function saveSeason(s: SeasonType) {
    try {
        localStorage.setItem("season", s);
    } catch (err) {
        console.warn("Failed to persist season:", err);
    }
}
