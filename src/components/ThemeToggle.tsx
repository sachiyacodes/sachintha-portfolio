"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "dark";
export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const root = document.documentElement;
    const current = root.dataset.theme === "dark" ? "dark" : "light";
    setTheme(current);

    const system = window.matchMedia("(prefers-color-scheme: dark)");
    const syncSystem = (event: MediaQueryListEvent) => {
      if (!localStorage.getItem("sw-theme")) {
        const next = event.matches ? "dark" : "light";
        root.dataset.theme = next;
        setTheme(next);
      }
    };
    system.addEventListener("change", syncSystem);
    return () => system.removeEventListener("change", syncSystem);
  }, []);

  function toggleTheme() {
    const next: Theme = theme === "light" ? "dark" : "light";
    localStorage.setItem("sw-theme", next);
    const root = document.documentElement;
    root.dataset.theme = next;
    setTheme(next);
  }

  return (
    <button
      className="theme-toggle"
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
      title={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
    >
      <span className="theme-toggle__icon" aria-hidden="true">{theme === "light" ? "◐" : "☼"}</span>
      <span className="theme-toggle__label">{theme === "light" ? "Light" : "Dark"}</span>
    </button>
  );
}
