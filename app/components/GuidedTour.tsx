"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useTour } from "@/app/lib/tour-context";
import { projects } from "@/app/data/portfolio-projects";

export default function GuidedTour() {
  const { tourActive, currentRoom, stopTour, nextRoom, prevRoom } = useTour();

  const project = projects[currentRoom];
  const isLast = currentRoom === projects.length - 1;

  return (
    <AnimatePresence>
      {tourActive && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.28 }}
          className="fixed bottom-6 right-6 z-50 w-68"
          style={{ width: "272px" }}
          role="region"
          aria-label="Guided tour panel"
        >
          <div
            className="rounded-lg p-4"
            style={{
              background: "#0a0a0a",
              border: "1px solid #242424",
              boxShadow: "0 8px 40px rgba(0,0,0,0.7)",
            }}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="font-['Geist_Mono',monospace] text-[8px] tracking-[0.35em] uppercase text-[#c49a52]/50">
                  GUIDED TOUR
                </span>
              </div>
              <button
                onClick={stopTour}
                className="font-['Geist_Mono',monospace] text-[9px] text-[#3a3020] hover:text-[#5a5040] transition-colors"
                aria-label="Exit guided tour"
              >
                ✕
              </button>
            </div>

            <div className="h-px bg-[#181818] mb-3.5" />

            {/* Current exhibit */}
            <div className="mb-4">
              <p className="font-['Geist_Mono',monospace] text-[8px] tracking-[0.2em] uppercase text-[#2a2a2a] mb-1">
                ROOM {project.index} OF {projects.length}
              </p>
              <p className="font-['Geist_Mono',monospace] text-sm text-[#e0dbd0] tracking-tight leading-tight mb-1.5">
                {project.title}
              </p>
              <p className="font-['Geist_Sans',sans-serif] text-xs text-[#4a4030] leading-relaxed">
                {project.tagline}
              </p>
            </div>

            {/* Progress bar */}
            <div className="flex gap-1 mb-4">
              {projects.map((_, i) => (
                <div
                  key={i}
                  className="h-0.5 flex-1 rounded-full transition-colors duration-400"
                  style={{
                    background: i <= currentRoom ? "#c49a52" : "#1a1a1a",
                  }}
                />
              ))}
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between">
              <button
                onClick={prevRoom}
                disabled={currentRoom === 0}
                className="font-['Geist_Mono',monospace] text-[9px] tracking-[0.15em] uppercase text-[#2a2a2a] hover:text-[#4a4030] disabled:opacity-25 transition-colors disabled:cursor-not-allowed"
              >
                ← PREV
              </button>
              <button
                onClick={isLast ? stopTour : nextRoom}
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
