// src/effects/ShootingStars.tsx

import { useRef } from "react";
import { useSpawner } from "../hooks/useSpawner";
import { randFloat } from "../utils/random";

export function ShootingStars() {
  const container = useRef<HTMLDivElement | null>(null);

  useSpawner({
    container,
    interval: 2000,
    lifetime: 2500,
    chance: 0.4,
    seed: 912345,

    enabled: () =>
      document.documentElement.getAttribute("data-theme") === "dark",

    makeElement: (rand) => {
      const meteor = document.createElement("div");
      meteor.className = "meteor";

      const left = randFloat(rand, 0, 100);
      const top = randFloat(rand, 0, 40);

      meteor.style.left = `${left}vw`;
      meteor.style.top = `${top}vh`;

      return meteor;
    },
  });

  return <div className="shooting-stars" ref={container} />;
}
