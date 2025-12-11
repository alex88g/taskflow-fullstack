// src/utils/effectsManager.ts

type EffectDefinition = {
    className: string;
    count?: number;
    style?: () => Record<string, string>;
};

function spawnEffect({ className, style }: EffectDefinition) {
    const el = document.createElement("div");

    className.split(" ").forEach((cls) => el.classList.add(cls));

    if (style) Object.assign(el.style, style());
    document.body.appendChild(el);
}

function spawnMultiple(def: EffectDefinition) {
    const count = def.count ?? 1;
    for (let i = 0; i < count; i++) {
        spawnEffect(def);
    }
}

function clearEffects() {
    document
        .querySelectorAll(
            `
            .fog, .aurora, .halloween-glow, .ghost, .spiderweb,
            .top-left, .top-right,
            .eyes, .bat, .sun-glow, .heatwave, .butterfly,
            .flare, .spring-butterfly, .firefly, .blossom-haze,
            .spring-sunrise
        `
        )
        .forEach((el) => el.remove());
}

const seasonalMap: Record<string, Record<string, EffectDefinition[]>> = {
    spring: {
        light: [
            { className: "spring-sunrise" },
        ],
        dark: [
            { className: "blossom-haze" },
            { className: "spring-butterfly" },
            {
                className: "firefly",
                count: 3,
                style: () => ({
                    left: Math.random() * 80 + "vw",
                    top: Math.random() * 40 + 10 + "vh",
                    animationDelay: Math.random() * 3 + "s",
                }),
            },
        ],
    },

    summer: {
        light: [
            { className: "heatwave" },
            { className: "sun-glow" },
        ],
        dark: [
            { className: "heatwave" },
            { className: "butterfly" },
            { className: "flare" },
        ],
    },

    autumn: {
        light: [{ className: "fog" }],
        dark: [
            { className: "fog" },
            { className: "halloween-glow" },
            {
                className: "ghost",
                count: 3,
                style: () => ({
                    top: Math.random() * 60 + "vh",
                    animationDelay: Math.random() * 3 + "s",
                }),
            },
            { className: "spiderweb top-left" },
            { className: "spiderweb top-right" },
            { className: "eyes" },
            { className: "bat" },
        ],
    },

    winter: {
        light: [{ className: "fog" }],
        dark: [
            { className: "fog" },
            { className: "aurora" },
        ],
    },
};

export function applySeasonalEffects() {
    clearEffects();

    const html = document.documentElement;
    const season = html.getAttribute("data-season") ?? "spring";
    const theme = html.getAttribute("data-theme") ?? "dark";

    const effects = seasonalMap[season]?.[theme];
    if (!effects) return;

    effects.forEach((def) => {
        if (def.count && def.count > 1) spawnMultiple(def);
        else spawnEffect(def);
    });
}
