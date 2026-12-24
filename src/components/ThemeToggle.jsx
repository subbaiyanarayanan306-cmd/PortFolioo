import { useEffect, useState } from "react";
import { FiMoon, FiSun } from "react-icons/fi";

function readStoredTheme() {
  try {
    return localStorage.getItem("theme");
  } catch {
    return null;
  }
}

export default function ThemeToggle() {
  const [dark, setDark] = useState(() => {
    const stored = readStoredTheme();
    if (stored) return stored === "dark";
    return window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      /* storage blocked: theme still works for this visit */
    }
  }, [dark]);

  return (
    <button onClick={() => setDark(!dark)} aria-label="Toggle dark mode"
      className="rounded-full border border-slate-200 bg-white p-2 text-slate-700 transition hover:rotate-12 dark:border-white/10 dark:bg-white/10 dark:text-yellow-300">
      {dark ? <FiSun size={16} /> : <FiMoon size={16} />}
    </button>
  );
}
