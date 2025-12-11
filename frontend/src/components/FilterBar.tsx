// src/components/FilterBar.tsx

import { TASK_FILTERS, type TaskFilter } from "../types";

interface Props {
  filter: TaskFilter;
  onChangeFilter: (f: TaskFilter) => void;
}

export function FilterBar({ filter, onChangeFilter }: Props) {
  return (
    <div
      className="glass glow"
      role="group"
      aria-label="Filtrera uppgifter"
      style={{ padding: "12px", display: "flex", gap: "10px" }}
    >
      {TASK_FILTERS.map((f) => {
        const label =
          f === "all" ? "Alla" :
            f === "active" ? "Aktiva" :
              f === "completed" ? "Klara" : f;

        return (
          <button
            key={f}
            type="button"
            onClick={() => onChangeFilter(f)}
            aria-pressed={filter === f}
            data-active={filter === f || undefined}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
