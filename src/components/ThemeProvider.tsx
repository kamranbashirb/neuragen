"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { MoonStar, Sparkles } from "lucide-react";

export type NeuraGenTheme = "eclipse" | "obsidian";

interface ThemeContextValue {
  theme: NeuraGenTheme;
  setTheme: (theme: NeuraGenTheme) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "eclipse",
  setTheme: () => {},
  toggleTheme: () => {},
});

export function useNeuraGenTheme() {
  return useContext(ThemeContext);
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<NeuraGenTheme>(() => {
    if (typeof window !== "undefined") {
      const saved = window.localStorage.getItem("neuragen_theme");
      if (saved === "obsidian" || saved === "eclipse") return saved;
    }
    return "eclipse";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    window.localStorage.setItem("neuragen_theme", theme);
  }, [theme]);

  const setTheme = (next: NeuraGenTheme) => setThemeState(next);
  const toggleTheme = () =>
    setThemeState((prev) => (prev === "eclipse" ? "obsidian" : "eclipse"));

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function ThemeSwitcher({ compact = false }: { compact?: boolean }) {
  const { theme, toggleTheme } = useNeuraGenTheme();
  const isObsidian = theme === "obsidian";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch color scheme (currently ${
        isObsidian ? "Midnight Blue" : "Obsidian Violet"
      })`}
      title={
        isObsidian
          ? "Active: Midnight Blue — Click for Obsidian Violet"
          : "Active: Obsidian Violet — Click for Midnight Blue"
      }
      className="group inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--surface)]/80 px-3 py-1.5 text-[11.5px] font-medium text-[var(--blue-light)] transition-all hover:border-[var(--blue-primary)]/50 hover:text-[var(--text-white)]"
    >
      <span
        className="flex h-4 w-4 items-center justify-center rounded-full transition-colors"
        style={{
          background: isObsidian
            ? "linear-gradient(135deg, #91AFFF, #C9DBFF)"
            : "linear-gradient(135deg, #C4ABE4, #8B5CF6)",
        }}
      >
        {isObsidian ? (
          <MoonStar className="h-2.5 w-2.5 text-[#05091C]" />
        ) : (
          <Sparkles className="h-2.5 w-2.5 text-[#030108]" />
        )}
      </span>
      {!compact && (
        <span className="text-[11px] font-medium">
          {isObsidian ? "Midnight Blue" : "Obsidian Violet"}
        </span>
      )}
    </button>
  );
}
