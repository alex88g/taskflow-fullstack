// src/components/SeasonToggle.tsx

import { useEffect, useRef, useState } from "react";
import { usePopupClose } from "../hooks/usePopupClose";
import type { SeasonType } from "../types";
import { SEASONS } from "../types";
import {
  applySeason,
  loadSavedSeason,
  saveSeason,
  SEASON_ICONS,
  SEASON_LABELS,
} from "../utils/season";

export function SeasonToggle() {
  const [open, setOpen] = useState(false);
  const [season, setSeason] = useState<SeasonType>(() => loadSavedSeason());

  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    applySeason(season);
    window.dispatchEvent(new Event("season-updated"));
  }, [season]);

  usePopupClose(open, panelRef, () => setOpen(false));

  function chooseSeason(s: SeasonType) {
    setSeason(s);
    saveSeason(s);
    setOpen(false);
  }

  const icon = SEASON_ICONS[season];

  return (
    <>
      <button
        type="button"
        className="season-toggle-btn glass glow"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls="season-menu"
        onClick={() => setOpen((o) => !o)}
        title="Välj årstid"
      >
        {icon}
      </button>

      {open && (
        <div
          ref={panelRef}
          id="season-menu"
          role="menu"
          className="season-panel glass glow"
          aria-label="Årstid"
        >
          <h3 style={{ marginTop: 0 }}>Årstid</h3>

          {SEASONS.map((s) => (
            <button
              key={s}
              type="button"
              role="menuitemradio"
              aria-checked={season === s}
              className={`season-option ${season === s ? "active" : ""}`}
              onClick={() => chooseSeason(s)}
            >
              <span className="season-icon">{SEASON_ICONS[s]}</span>
              {SEASON_LABELS[s]}
            </button>
          ))}
        </div>
      )}
    </>
  );
}
