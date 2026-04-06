"use client";

import Link from "next/link";
import PersonaToggle from "./PersonaToggle";
import ThemeToggle from "./ThemeToggle";
import { useTour } from "@/app/lib/tour-context";

export default function Navigation() {
  const { tourActive, walkMode, startTour, stopTour, toggleWalkMode } = useTour();

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-10"
      style={{
        background:
          "linear-gradient(to bottom, rgba(244,239,231,0.96) 0%, rgba(244,239,231,0) 100%)",
      }}
    >
      <Link
        href="/"
        className="font-['Geist_Mono',monospace] text-[10px] tracking-[0.25em] uppercase text-[#8a7060] hover:text-[#8a6520] transition-colors duration-200"
      >
        LDM
      </Link>

      <div className="flex items-center gap-5">
        <a
          href="#floor-plan"
          className="hidden md:block font-['Geist_Mono',monospace] text-[10px] tracking-[0.18em] uppercase text-[#b0a898] hover:text-[#8a7060] transition-colors duration-200"
        >
          Floor plan
        </a>

        <button
          onClick={tourActive ? stopTour : startTour}
          className={`hidden md:block font-['Geist_Mono',monospace] text-[10px] tracking-[0.18em] uppercase transition-colors duration-200 ${
            tourActive
              ? "text-[#8a6520]/80 hover:text-[#8a6520]"
              : "text-[#b0a898] hover:text-[#8a7060]"
          }`}
        >
          {tourActive ? "▸ Tour" : "2-min tour"}
        </button>

        <button
          onClick={toggleWalkMode}
          aria-pressed={walkMode}
          className={`hidden md:block font-['Geist_Mono',monospace] text-[10px] tracking-[0.18em] uppercase transition-colors duration-200 ${
            walkMode
              ? "text-[#8a6520] hover:text-[#1a1510]"
              : "text-[#b0a898] hover:text-[#8a7060]"
          }`}
        >
          {walkMode ? "Walk mode on" : "Walk the museum"}
        </button>

        <PersonaToggle />

        <ThemeToggle />

        <a
          href="https://github.com/renzorico"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:block font-['Geist_Mono',monospace] text-[10px] tracking-widest uppercase text-[#b0a898] hover:text-[#8a7060] transition-colors duration-200"
        >
          GitHub ↗
        </a>
      </div>
    </nav>
  );
}
