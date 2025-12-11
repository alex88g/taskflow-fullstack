// src/effects/Satellites.tsx 

import { useRef } from "react";
import { useSpawner } from "../hooks/useSpawner";
import { randFloat } from "../utils/random";

export function Satellites() {
  const wrapper = useRef<HTMLDivElement | null>(null);

  useSpawner({
    container: wrapper,
    interval: 7000,
    lifetime: 12000,
    chance: 0.15,
    seed: 552344,

    enabled: () =>
      document.documentElement.getAttribute("data-theme") === "dark",

    makeElement: (rand) => {
      const sat = document.createElement("div");
      sat.className = "satellite";

      const y = randFloat(rand, 10, 60);
      sat.style.top = `${y}vh`;

      return sat;
    },
  });

  return <div className="satellite-container" ref={wrapper} />;
}
