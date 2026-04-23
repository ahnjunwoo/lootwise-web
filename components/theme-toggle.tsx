"use client";

import { useTheme } from "@/components/providers";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      aria-label="Toggle theme"
      className="inline-flex h-12 items-center gap-3 rounded-full border border-[var(--line-color)] bg-[var(--bg-secondary)] px-4 text-sm font-semibold shadow-panel"
      type="button"
      onClick={toggleTheme}
    >
      <span className="text-lg">{theme === "dark" ? "☾" : "☀"}</span>
      <span>{theme === "dark" ? "Dark" : "Light"}</span>
    </button>
  );
}
