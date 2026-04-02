"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useTour } from "@/app/lib/tour-context";
import { projects } from "@/app/data/portfolio-projects";

export default function GuidedTour() {
  const {
    tourActive,
    walkMode,
    currentStop,
    stops,
    stopTour,
    toggleWalkMode,
    nextStop,
    prevStop,
  } = useTour();

  const current = stops[currentStop];
  const roomProject = projects.find((project) => project.id === current.id) ?? null;
  const isLast = currentStop === stops.length - 1;
  const isFirst = currentStop === 0;

  return (
    <AnimatePresence>
      {(tourActive || walkMode) && (
        <>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.28 }}
          className="fixed bottom-6 right-6 z-50 hidden md:block"
          style={{ width: "304px" }}
          role="region"
          aria-label="Museum wayfinding panel"
        >
          <div
            className="rounded-xl p-4"
            style={{
              background:
                "linear-gradient(180deg, rgba(14,13,11,0.98) 0%, rgba(10,10,10,0.96) 100%)",
              border: "1px solid #2a241b",
              boxShadow: "0 24px 80px rgba(0,0,0,0.65)",
            }}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="font-['Geist_Mono',monospace] text-[8px] tracking-[0.35em] uppercase text-[#c49a52]/50">
                  {tourActive ? "GUIDED TOUR" : "WALK MODE"}
                </span>
              </div>
              <div className="flex items-center gap-3">
                {walkMode ? (
                  <button
                    onClick={toggleWalkMode}
                    className="font-['Geist_Mono',monospace] text-[8px] tracking-[0.18em] uppercase text-[#5a5040] hover:text-[#8a8070] transition-colors"
                  >
                    Exit walk
                  </button>
                ) : null}
                {tourActive ? (
                  <button
                    onClick={stopTour}
                    className="font-['Geist_Mono',monospace] text-[9px] text-[#3a3020] hover:text-[#5a5040] transition-colors"
                    aria-label="Exit guided tour"
                  >
                    ✕
                  </button>
                ) : null}
              </div>
            </div>

            <div className="h-px bg-[#181818] mb-3.5" />

            <div className="mb-4">
              <p className="font-['Geist_Mono',monospace] text-[8px] tracking-[0.2em] uppercase text-[#2a2a2a] mb-1">
                {current.roomLabel} OF {stops.length}
              </p>
              <p className="font-['Geist_Mono',monospace] text-sm text-[#e0dbd0] tracking-tight leading-tight mb-1.5">
                {current.label}
              </p>
              <p className="font-['Geist_Sans',sans-serif] text-xs text-[#4a4030] leading-relaxed">
                {roomProject
                  ? roomProject.tagline
                  : current.id === "entrance"
                    ? "Arrival, orientation, and the central installation."
                    : current.id === "floor-plan"
                      ? "Map the collection before choosing a wing."
                      : "Closing wing with contact points and collection index."}
              </p>
            </div>

            <div className="flex gap-1 mb-4">
              {stops.map((_, i) => (
                <div
                  key={i}
                  className="h-0.5 flex-1 rounded-full transition-colors duration-400"
                  style={{
                    background: i <= currentStop ? "#c49a52" : "#1a1a1a",
                  }}
                />
              ))}
            </div>

            <div className="mb-4 rounded-lg border border-[#181512] bg-[#090909]/90 px-3 py-2">
              <p className="font-['Geist_Mono',monospace] text-[8px] tracking-[0.18em] uppercase text-[#3c3224]">
                Wayfinding
              </p>
              <p className="mt-1 font-['Geist_Sans',sans-serif] text-[11px] leading-relaxed text-[#6b5f4f]">
                Use on-screen arrows or keyboard arrow keys to move through the museum.
              </p>
            </div>

            <div className="flex items-center justify-between">
              <button
                onClick={prevStop}
                disabled={isFirst}
                className="font-['Geist_Mono',monospace] text-[9px] tracking-[0.15em] uppercase text-[#2a2a2a] hover:text-[#4a4030] disabled:opacity-25 transition-colors disabled:cursor-not-allowed"
              >
                ← PREV
              </button>
              <a
                href="#floor-plan"
                className="font-['Geist_Mono',monospace] text-[8px] tracking-[0.16em] uppercase text-[#5f503c] hover:text-[#c49a52] transition-colors"
              >
                MAP
              </a>
              <button
                onClick={isLast ? (tourActive ? stopTour : toggleWalkMode) : nextStop}
                className="font-['Geist_Mono',monospace] text-[9px] tracking-[0.15em] uppercase text-[#c49a52] hover:text-[#f0ebe0] transition-colors"
              >
                {isLast ? "FINISH" : "NEXT →"}
              </button>
            </div>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.24 }}
          className="fixed inset-x-4 bottom-4 z-50 md:hidden"
          role="region"
          aria-label="Mobile museum controls"
        >
          <div className="rounded-2xl border border-[#2a241b] bg-[linear-gradient(180deg,rgba(15,14,12,0.98)_0%,rgba(10,10,10,0.96)_100%)] px-4 py-3 shadow-[0_18px_60px_rgba(0,0,0,0.6)]">
            <div className="mb-2 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="font-['Geist_Mono',monospace] text-[8px] tracking-[0.28em] uppercase text-[#c49a52]/55">
                  {walkMode ? "Walk mode" : "Guided tour"}
                </p>
                <p className="truncate font-['Geist_Mono',monospace] text-[10px] uppercase tracking-[0.15em] text-[#e0dbd0]">
                  {current.label}
                </p>
              </div>
              <button
                onClick={tourActive ? stopTour : toggleWalkMode}
                className="font-['Geist_Mono',monospace] text-[8px] uppercase tracking-[0.16em] text-[#665848]"
              >
                {tourActive ? "Exit" : "Close"}
              </button>
            </div>
            <div className="mb-3 flex gap-1">
              {stops.map((_, i) => (
                <div
                  key={i}
                  className="h-0.5 flex-1 rounded-full"
                  style={{ background: i <= currentStop ? "#c49a52" : "#1a1a1a" }}
                />
              ))}
            </div>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={prevStop}
                disabled={isFirst}
                className="rounded-xl border border-[#1d1914] px-3 py-2 font-['Geist_Mono',monospace] text-[9px] uppercase tracking-[0.15em] text-[#746655] disabled:opacity-30"
              >
                Prev
              </button>
              <a
                href="#floor-plan"
                className="rounded-xl border border-[#1d1914] px-3 py-2 text-center font-['Geist_Mono',monospace] text-[9px] uppercase tracking-[0.15em] text-[#c49a52]"
              >
                Map
              </a>
              <button
                onClick={isLast ? (tourActive ? stopTour : toggleWalkMode) : nextStop}
                className="rounded-xl border border-[#2c2317] px-3 py-2 font-['Geist_Mono',monospace] text-[9px] uppercase tracking-[0.15em] text-[#c49a52]"
              >
                {isLast ? "Finish" : "Next"}
              </button>
            </div>
          </div>
        </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
