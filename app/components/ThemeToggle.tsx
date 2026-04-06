"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState<boolean | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("ldm-theme");
    const dark = stored === "dark";
    if (dark) {
      document.documentElement.setAttribute("data-theme", "dark");
    }
    setIsDark(dark);
  }, []);

  if (isDark === null) return null;

  function toggle() {
    const next = !isDark;
    setIsDark(next);
    if (next) {
      document.documentElement.setAttribute("data-theme", "dark");
      localStorage.setItem("ldm-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
      localStorage.removeItem("ldm-theme");
    }
  }

  return (
    <button
      onClick={toggle}
      aria-label={isDark ? "Switch to day museum" : "Switch to night museum"}
      className="font-['Geist_Mono',monospace] text-[10px] tracking-[0.18em] uppercase transition-colors duration-200 text-[#b0a898] hover:text-[#8a7060]"
    >
      {isDark ? "◑ Day" : "◑ Night"}
    </button>
  );
}
