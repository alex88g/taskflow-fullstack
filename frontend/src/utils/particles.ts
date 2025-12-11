// src/utils/particles.ts

import { createPRNG, randChoice, randFloat } from "./random";

export type Season = "spring" | "summer" | "autumn" | "winter";

const particleTypesBySeason: Record<Season, string[]> = {
    spring: ["flower", "pollen"],
    summer: ["sun", "gold", "palm"],
    autumn: ["leaf"],
    winter: ["snow", "glitter", "tree", "present", "snowman"],
};

export function generateParticles(season: Season, count = 60, seed = Date.now()) {
    const rand = createPRNG(seed);
    const types = particleTypesBySeason[season] ?? particleTypesBySeason.spring;

    return Array.from({ length: count }).map(() => {
        const type = randChoice(rand, types);

        return {
            className: `particle ${type}`,
            left: `${randFloat(rand, 0, 100)}vw`,
            duration: `${randFloat(rand, 8, 20)}s`,
            delay: `${randFloat(rand, 0, 3)}s`,
        };
    });
}
