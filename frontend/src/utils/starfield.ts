// src/utils/starfield.ts

function mulberry32(seed: number) {
    return function () {
        let t = (seed += 0x6d2b79f5);
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

export interface Star {
    top: string;
    left: string;
    width: string;
    height: string;
    opacity: string;
    delay: string;
}

interface StarFieldOptions {
    count?: number;
    sizeMin?: number;
    sizeMax?: number;
    opacityMin?: number;
    opacityMax?: number;
    delayMax?: number;
}

export function makeStarField(
    count: number = 150,
    seed: number = 123456,
    options: StarFieldOptions = {}
): Star[] {
    const {
        sizeMin = 1,
        sizeMax = 3,
        opacityMin = 0.3,
        opacityMax = 1.0,
        delayMax = 5,
    } = options;

    const rand = mulberry32(seed);

    const stars: Star[] = [];

    for (let i = 0; i < count; i++) {
        const size = sizeMin + rand() * (sizeMax - sizeMin);

        stars.push({
            top: `${rand() * 100}%`,
            left: `${rand() * 100}%`,
            width: `${size}px`,
            height: `${size}px`,
            opacity: `${opacityMin + rand() * (opacityMax - opacityMin)}`,
            delay: `${rand() * delayMax}s`,
        });
    }

    return stars;
}
