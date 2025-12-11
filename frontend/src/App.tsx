// src/App.tsx

import { useEffect, useMemo, useState } from "react";
import { useLocalStorageState } from "./hooks/useLocalStorageState";
import type { SortOption, Task, TaskFilter } from "./types";

import {
  deleteTask as apiDelete,
  createTask,
  listTasks,
  updateTask,
} from "./api/tasks";

import { FilterBar } from "./components/FilterBar";
import { SeasonToggle } from "./components/SeasonToggle";
import { StatsPanel } from "./components/StatsPanel";
import { TaskForm } from "./components/TaskForm";
import { TaskList } from "./components/TaskList";
import { ThemeToggle } from "./components/ThemeToggle";

import { BigMeteors } from "./effects/BigMeteors";
import { Moon } from "./effects/Moon";
import { ParallaxStars } from "./effects/ParallaxStars";
import { ParticlesLayer } from "./effects/ParticlesLayer";
import { Rocket } from "./effects/Rocket";
import { Satellites } from "./effects/Satellites";
import { ShootingStars } from "./effects/ShootingStars";

import "./styles/effects/starfield.css";
import { useToast } from "./toast/useToast";

import { applySeasonalEffects } from "./utils/effectsManager";
import { makeStarField } from "./utils/starfield";
import { filterAndSortTasks } from "./utils/taskFilters";

export default function App() {
  const toast = useToast();

  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useLocalStorageState<TaskFilter>("filter", "all");
  const [search, setSearch] = useLocalStorageState<string>("search", "");
  const [sortOption, setSort] = useLocalStorageState<SortOption>("sort", "createdAt");

  const [theme, setTheme] = useState(
    document.documentElement.getAttribute("data-theme") ?? "light"
  );

  useEffect(() => {
    const handleThemeChange = () => {
      const next = document.documentElement.getAttribute("data-theme") ?? "light";
      setTheme(next);
    };

    window.addEventListener("theme-change", handleThemeChange);
    return () => window.removeEventListener("theme-change", handleThemeChange);
  }, []);

  useEffect(() => {
    applySeasonalEffects();

    const listener = () => applySeasonalEffects();

    window.addEventListener("season-updated", listener);
    window.addEventListener("theme-change", listener);

    return () => {
      window.removeEventListener("season-updated", listener);
      window.removeEventListener("theme-change", listener);
    };
  }, []);

  useEffect(() => {
    let cancelled = false;

    listTasks(filter)
      .then((data) => {
        if (!cancelled) setTasks(data);
      })
      .catch(() => toast.showToast("Kunde inte ladda uppgifter", "error"));

    return () => {
      cancelled = true;
    };
  }, [filter, toast]);

  async function addTask(task: Omit<Task, "id" | "createdAt">) {
    const created = await createTask(task);
    setTasks((prev) => [...prev, created]);
    toast.showToast("Uppgift skapad!", "success");
  }

  async function toggleTask(id: number) {
    const curr = tasks.find((t) => t.id === id);
    if (!curr) return;

    const nextStatus = curr.status === "active" ? "completed" : "active";
    const updated = await updateTask(id, { status: nextStatus });

    setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
  }

  async function deleteTask(id: number) {
    await apiDelete(id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
    toast.showToast("Borttaget", "info");
  }

  const filtered = useMemo(
    () => filterAndSortTasks(tasks, filter, search, sortOption),
    [tasks, filter, search, sortOption]
  );

  const stars = useMemo(() => makeStarField(150, 123456), []);

  return (
    <>
      <ParticlesLayer />
      <ShootingStars />
      <ParallaxStars />
      <BigMeteors />
      <Satellites />
      <Rocket />
      <Moon />

      {theme === "dark" && (
        <div className="starfield">
          {stars.map((s, i) => (
            <div
              key={i}
              className="star"
              style={{
                top: s.top,
                left: s.left,
                width: s.width,
                height: s.height,
                opacity: s.opacity,
                animationDelay: s.delay,
              }}
            />
          ))}
        </div>
      )}

      <div className="app">
        <header className="app-header">
          <h1 className="app-title">TaskFlow</h1>
          <ThemeToggle />
          <SeasonToggle />
          <StatsPanel tasks={tasks} />
        </header>

        <section className="top-controls">
          <FilterBar filter={filter} onChangeFilter={setFilter} />

          <input
            className="glass glow"
            placeholder="Sök..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className="glass glow"
            value={sortOption}
            onChange={(e) => setSort(e.target.value as SortOption)}
          >
            <option value="createdAt">Senast skapad</option>
            <option value="dueDate">Förfallodatum</option>
            <option value="priority">Prioritet</option>
          </select>
        </section>

        <main className="app-main">
          <section className="app-column">
            <TaskForm onAddTask={addTask} />
          </section>

          <section className="app-column">
            <TaskList
              tasks={filtered}
              setTasks={setTasks}
              onToggleStatus={toggleTask}
              onDeleteTask={deleteTask}
            />
          </section>
        </main>
      </div>
    </>
  );
}
