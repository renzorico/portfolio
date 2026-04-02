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
