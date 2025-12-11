// src/effects/Rocket.tsx 

import { useRef } from "react";
import { useSpawner } from "../hooks/useSpawner";
import { randFloat } from "../utils/random";

export function Rocket() {
  const container = useRef<HTMLDivElement | null>(null);

  useSpawner({
    container,
    interval: 3000,
    lifetime: 4500,
    chance: 0.08,
    seed: 711234,

    enabled: () =>
      document.documentElement.getAttribute("data-theme") === "dark",

    makeElement: (rand) => {
      const rocket = document.createElement("div");
      rocket.className = "rocket";

      const startY = randFloat(rand, 10, 70);
      rocket.style.top = `${startY}vh`;

      return rocket;
    },
  });

  return <div className="rocket-container" ref={container} />;
}
