// src/utils/random.ts

export function mulberry32(seed: number) {
    return function () {
        let t = (seed += 0x6d2b79f5);
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

export function randFloat(
    rand: () => number,
    min = 0,
    max = 1
): number {
    return min + rand() * (max - min);
}

export function randInt(
    rand: () => number,
    min: number,
    max: number
): number {
    return Math.floor(randFloat(rand, min, max + 1));
}

export function randChoice<T>(rand: () => number, arr: T[]): T {
    return arr[Math.floor(rand() * arr.length)];
}

export function randBool(rand: () => number, probability = 0.5): boolean {
    return rand() < probability;
}

export const createPRNG = (seed: number = Date.now()) => mulberry32(seed);


