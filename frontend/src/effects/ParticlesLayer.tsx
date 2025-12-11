// src/effects/ParticlesLayer.tsx 

import { useEffect, useRef } from "react";
import { generateParticles } from "../utils/particles";

export function ParticlesLayer() {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function renderParticles() {
      const container = ref.current;
      if (!container) return;

      container.innerHTML = "";

      const season =
        (document.documentElement.getAttribute("data-season") as
          | "spring"
          | "summer"
          | "autumn"
          | "winter"
          | null) ?? "spring";

      const particles = generateParticles(season);

      particles.forEach((p) => {
        const el = document.createElement("div");
        el.className = p.className;
        el.style.left = p.left;
        el.style.animationDuration = p.duration;
        el.style.animationDelay = p.delay;
        container.appendChild(el);
      });
    }

    renderParticles();

    window.addEventListener("season-change", renderParticles);
    return () => window.removeEventListener("season-change", renderParticles);
  }, []);

  return <div className="particles-bg" ref={ref} />;
}
