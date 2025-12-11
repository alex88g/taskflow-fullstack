// src/hooks/useParallax.ts

import { useEffect } from "react";

interface ParallaxLayer {
    ref: React.RefObject<HTMLElement | null>;
    strength: number;
}

export function useParallax(layers: ParallaxLayer[]) {
    useEffect(() => {
        function onMove(e: MouseEvent) {
            const x = (e.clientX / window.innerWidth - 0.5) * 30;
            const y = (e.clientY / window.innerHeight - 0.5) * 30;

            layers.forEach(({ ref, strength }) => {
                const el = ref.current;
                if (el) {
                    el.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
                }
            });
        }

        window.addEventListener("mousemove", onMove);
        return () => window.removeEventListener("mousemove", onMove);
    }, [layers]);
}
