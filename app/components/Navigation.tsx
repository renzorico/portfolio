"use client";

import Link from "next/link";
import PersonaToggle from "./PersonaToggle";
import { useTour } from "@/app/lib/tour-context";

export default function Navigation() {
  const { tourActive, walkMode, startTour, stopTour, toggleWalkMode } = useTour();

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-10"
      style={{
        background:
          "linear-gradient(to bottom, rgba(8,8,8,0.96) 0%, rgba(8,8,8,0) 100%)",
      }}
    >
      <Link
        href="/"
        className="font-['Geist_Mono',monospace] text-[10px] tracking-[0.25em] uppercase text-[#5a5040] hover:text-[#c49a52] transition-colors duration-200"
      >
        LDM
      </Link>

      <div className="flex items-center gap-5">
        <a
          href="#floor-plan"
          className="hidden md:block font-['Geist_Mono',monospace] text-[10px] tracking-[0.18em] uppercase text-[#2a2a2a] hover:text-[#4a4030] transition-colors duration-200"
        >
          Floor plan
        </a>

        <button
          onClick={tourActive ? stopTour : startTour}
          className={`hidden md:block font-['Geist_Mono',monospace] text-[10px] tracking-[0.18em] uppercase transition-colors duration-200 ${
            tourActive
              ? "text-[#c49a52]/70 hover:text-[#c49a52]"
              : "text-[#2a2a2a] hover:text-[#4a4030]"
          }`}
        >
          {tourActive ? "▸ Tour" : "2-min tour"}
        </button>

        <button
          onClick={toggleWalkMode}
          aria-pressed={walkMode}
          className={`hidden md:block font-['Geist_Mono',monospace] text-[10px] tracking-[0.18em] uppercase transition-colors duration-200 ${
            walkMode
              ? "text-[#c49a52] hover:text-[#f0ebe0]"
              : "text-[#2a2a2a] hover:text-[#4a4030]"
          }`}
        >
          {walkMode ? "Walk mode on" : "Walk the museum"}
        </button>

        <PersonaToggle />

        <a
          href="https://github.com/renzorico"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:block font-['Geist_Mono',monospace] text-[10px] tracking-widest uppercase text-[#2a2a2a] hover:text-[#5a5040] transition-colors duration-200"
        >
          GitHub ↗
        </a>
      </div>
    </nav>
  );
}
