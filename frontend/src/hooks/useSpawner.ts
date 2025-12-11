// src/hooks/useSpawner.ts

import { useEffect } from "react";
import { createPRNG, randBool } from "../utils/random";

interface SpawnOptions {
    container: React.RefObject<HTMLElement | null>;
    interval: number;
    lifetime: number;
    seed?: number;
    chance?: number;
    enabled?: () => boolean;
    makeElement: (rand: () => number) => HTMLElement;
}

export function useSpawner({
    container,
    interval,
    lifetime,
    seed = Date.now(),
    chance = 1,
    enabled = () => true,
    makeElement,
}: SpawnOptions) {
    useEffect(() => {
        const rand = createPRNG(seed);

        function trySpawn() {
            const parent = container.current;
            if (!parent) return;
            if (!enabled()) return;
            if (!randBool(rand, chance)) return;

            const el = makeElement(rand);
            parent.appendChild(el);

            setTimeout(() => el.remove(), lifetime);
        }

        const id = setInterval(trySpawn, interval);
        return () => clearInterval(id);
    }, [container, interval, lifetime, seed, chance, enabled, makeElement]);
}
