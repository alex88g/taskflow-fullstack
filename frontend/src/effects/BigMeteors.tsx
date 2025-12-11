// src/effects/BigMeteors.tsx

import { useRef } from "react";
import { useSpawner } from "../hooks/useSpawner";
import { randBool, randFloat } from "../utils/random";

export function BigMeteors() {
  const ref = useRef<HTMLDivElement>(null);

  useSpawner({
    container: ref,
    interval: 2200,
    lifetime: 3000,
    chance: 0.5,
    seed: 912345,

    enabled: () => document.documentElement.getAttribute("data-theme") === "dark",

    makeElement: (rand) => {
      const el = document.createElement("div");

      const isFireball = randBool(rand, 0.03);

      el.className = isFireball ? "fireball" : "big-meteor";

      el.style.left = randFloat(rand, 0, 100) + "vw";
      el.style.top = randFloat(rand, 0, 40) + "vh";

      return el;
    },
  });

  return <div className="big-meteor-container" ref={ref} />;
}
