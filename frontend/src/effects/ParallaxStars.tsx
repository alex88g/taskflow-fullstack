// src/effects/ParallaxStars.tsx

import { useRef } from "react";
import { useParallax } from "../hooks/useParallax";

export function ParallaxStars() {
  const layer1 = useRef<HTMLDivElement | null>(null);
  const layer2 = useRef<HTMLDivElement | null>(null);

  useParallax([
    { ref: layer1, strength: 0.4 },
    { ref: layer2, strength: 0.8 },
  ]);

  return (
    <div className="parallax-stars">
      <div className="parallax-layer layer1" ref={layer1}></div>
      <div className="parallax-layer layer2" ref={layer2}></div>
    </div>
  );
}
