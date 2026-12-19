"use client";

import { Icon } from "./icons";
import { useHydrated } from "./use-hydrated";

export function ThemeToggle() {
  const mounted = useHydrated();
  if (!mounted) return null;
  function changeTheme() {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("cz-theme", next);
    } catch {
      // The current page can still switch when the browser blocks storage.
    }
  }
  return (
    <button className="theme-toggle" type="button" onClick={changeTheme}>
      <span className="to-dark" title="Switch to dark mode">
        <Icon name="moon" />
        <span className="sr-only">Switch to dark mode</span>
      </span>
      <span className="to-light" title="Switch to light mode">
        <Icon name="sun" />
        <span className="sr-only">Switch to light mode</span>
      </span>
    </button>
  );
}
