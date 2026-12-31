import { useEffect, useState } from "react";

// "theme" (the old key) was written on every visit, so it does not reflect a real choice.
const KEY = "theme-choice";

const stored = () => {
  try { return localStorage.getItem(KEY); } catch { return null; }
};

const ThemeToggle = () => {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  useEffect(() => {
    const query = matchMedia("(prefers-color-scheme: dark)");
    const follow = (e) => { if (!stored()) setDark(e.matches); };
    query.addEventListener("change", follow);
    return () => query.removeEventListener("change", follow);
  }, []);

  const toggle = () => {
    try { localStorage.setItem(KEY, dark ? "light" : "dark"); } catch { /* storage blocked */ }
    setDark(!dark);
  };

  return (
    <button type="button" onClick={toggle} className="btn" aria-label={`Switch to ${dark ? "light" : "dark"} mode`}>
      {dark ? "light" : "dark"}
    </button>
  );
};

export default ThemeToggle;
