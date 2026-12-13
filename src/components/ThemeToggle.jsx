import { useState } from "react";

// Button that switches between light and dark mode
export default function ThemeToggle() {
  // Start from what index.html already decided (saved choice or system setting)
  const [isDark, setIsDark] = useState(() =>
    document.documentElement.classList.contains("dark"),
  );

  function toggleTheme() {
    const next = !isDark;
    document.documentElement.classList.toggle("dark", next); // the class dark: depends on
    localStorage.setItem("theme", next ? "dark" : "light"); // remember the choice
    setIsDark(next);
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-pressed={isDark}
      className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border-2 border-chalk/40 text-xl transition hover:border-lime hover:bg-pitch-800 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-lime"
    >
      <span aria-hidden="true">{isDark ? "☀️" : "🌙"}</span>
      <span className="sr-only">{isDark ? "Switch to light mode" : "Switch to dark mode"}</span>
    </button>
  );
}
