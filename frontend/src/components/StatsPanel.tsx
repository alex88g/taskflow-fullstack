// src/components/StatsPanel.tsx

import { memo } from "react";
import type { Task } from "../types";
import { computeTaskStats } from "../utils/taskStats";

interface Props {
  tasks: Task[];
}

const STAT_CONFIG = [
  { key: "total", title: "TOTALT", label: "uppgifter" },
  { key: "active", title: "AKTIVA", label: "kräver fokus" },
  { key: "completed", title: "KLARA", label: "avklarade" },
  { key: "avgPriority", title: "SNITTPRIO", label: "1–3" },
] as const;

function StatsPanelBase({ tasks }: Props) {
  const stats = computeTaskStats(tasks);

  return (
    <div className="stats-row" role="group" aria-label="Uppgiftsstatistik">
      {STAT_CONFIG.map(({ key, title, label }) => (
        <div key={key} className="stats-box">
          <h4>{title}</h4>
          <div className="value">{stats[key]}</div>
          <div className="label">{label}</div>
        </div>
      ))}
    </div>
  );
}

export const StatsPanel = memo(StatsPanelBase);
