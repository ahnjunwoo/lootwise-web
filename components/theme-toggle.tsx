"use client";

import { useEffect, useState } from "react";
import { useTheme } from "@/components/providers";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <button
      aria-label="Toggle theme"
      className="inline-flex h-12 items-center gap-3 rounded-full border border-[var(--line-color)] bg-[var(--bg-secondary)] px-4 text-sm font-semibold shadow-panel"
      type="button"
      onClick={toggleTheme}
    >
      <span className="text-lg">{mounted ? (theme === "dark" ? "☾" : "☀") : "◌"}</span>
      <span>{mounted ? (theme === "dark" ? "Dark" : "Light") : "Theme"}</span>
    </button>
  );
}
