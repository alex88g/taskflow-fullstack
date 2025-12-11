// src/components/TaskForm.tsx

import { useTaskForm } from "../hooks/useTaskForm";
import { PRIORITIES } from "../types";
import { PRIORITY_LABELS } from "../utils/priority";

interface Props {
  onAddTask: Parameters<typeof useTaskForm>[0];
}

export function TaskForm({ onAddTask }: Props) {
  const { values, set, handleSubmit } = useTaskForm(onAddTask);

  const today = new Date().toISOString().slice(0, 10);

  return (
    <div className="form-box">
      <h2>Ny uppgift</h2>

      <form onSubmit={handleSubmit}>
        <label htmlFor="task-title">Titel</label>
        <input
          id="task-title"
          value={values.title}
          onChange={(e) => set("title", e.target.value)}
          placeholder="Vad behöver du göra?"
          autoComplete="off"
          autoFocus
          required
        />

        <label htmlFor="task-desc">Beskrivning</label>
        <textarea
          id="task-desc"
          value={values.description}
          onChange={(e) => set("description", e.target.value)}
          placeholder="Detaljer, länkar, anteckningar..."
        />

        <label htmlFor="task-prio">Prioritet</label>
        <select
          id="task-prio"
          value={values.priority}
          onChange={(e) => set("priority", e.target.value as any)}
        >
          {PRIORITIES.map((p) => (
            <option key={p} value={p}>
              {PRIORITY_LABELS[p]}
            </option>
          ))}
        </select>

        <label htmlFor="task-due">Förfallodatum</label>
        <input
          id="task-due"
          type="date"
          value={values.dueDate}
          min={today}
          onChange={(e) => set("dueDate", e.target.value)}
        />

        <button type="submit" disabled={values.submitting || values.title.trim() === ""}>
          {values.submitting ? "Lägger till..." : "Lägg till"}
        </button>
      </form>
    </div>
  );
}
