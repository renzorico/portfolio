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

  return (
    <AnimatePresence>
      {(tourActive || walkMode) && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.28 }}
          className="fixed bottom-6 right-6 z-50"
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
                disabled={currentStop === 0}
                className="font-['Geist_Mono',monospace] text-[9px] tracking-[0.15em] uppercase text-[#2a2a2a] hover:text-[#4a4030] disabled:opacity-25 transition-colors disabled:cursor-not-allowed"
              >
                ← PREV
              </button>
              <button
                onClick={isLast ? (tourActive ? stopTour : toggleWalkMode) : nextStop}
                className="font-['Geist_Mono',monospace] text-[9px] tracking-[0.15em] uppercase text-[#c49a52] hover:text-[#f0ebe0] transition-colors"
              >
                {isLast ? "FINISH" : "NEXT →"}
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
