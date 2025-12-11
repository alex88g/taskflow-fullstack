// src/components/ThemeToggle.tsx

import { useTheme } from "../hooks/useTheme";

export function ThemeToggle() {
  const { theme, toggle } = useTheme();

  return (
    <button
      type="button"
      style={{ marginLeft: "20px" }}
      onClick={toggle}
      aria-pressed={theme === "dark"}
      title={`Byt tema (nu: ${theme === "dark" ? "mörkt" : "ljust"})`}
    >
      Tema
    </button>
  );
}