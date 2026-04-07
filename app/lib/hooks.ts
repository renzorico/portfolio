"use client";

import { useEffect, useRef, useState, createContext, useContext } from "react";

// ── useInView ─────────────────────────────────────────────────────────────────
export function useInView(options?: IntersectionObserverInit): {
  ref: React.RefObject<HTMLDivElement | null>;
  inView: boolean;
} {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, ...options }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [options]);

  return { ref, inView };
}

// ── PersonaContext ────────────────────────────────────────────────────────────
export type Persona = "recruiter" | "engineer";

export const PersonaContext = createContext<{
  persona: Persona;
  setPersona: (p: Persona) => void;
}>({
  persona: "recruiter",
  setPersona: () => {},
});

export function usePersona() {
  return useContext(PersonaContext);
}

// ── useTheme ──────────────────────────────────────────────────────────────────
export function useTheme(): "light" | "dark" {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const read = (): "light" | "dark" =>
      document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    setTheme(read());
    const observer = new MutationObserver(() => setTheme(read()));
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => observer.disconnect();
  }, []);

  return theme;
}
