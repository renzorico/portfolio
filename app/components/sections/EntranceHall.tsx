"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { usePersona } from "@/app/lib/hooks";
import GrandInstallation from "../GrandInstallation";

const PERSONA_LINES: Record<string, string> = {
  recruiter: "Renzo Rico · Data Scientist · London · Available",
  engineer:  "Python · NLP · Agentic systems · Open data",
};

interface EntranceHallProps {
  isActive?: boolean;
  onActive?: () => void;
}

export default function EntranceHall({ isActive = false, onActive }: EntranceHallProps) {
  const { persona } = usePersona();

  useEffect(() => {
    const element = document.getElementById("entrance");
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) onActive?.();
      },
      { threshold: 0.45 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [onActive]);

  return (
    <section
      id="entrance"
      className="relative min-h-screen flex items-center overflow-hidden bg-[#080808]"
    >
      {/* Museum grid backdrop */}
      <div
        className="absolute inset-0 opacity-[0.022]"
        style={{
          backgroundImage:
            "linear-gradient(#f0ebe0 1px, transparent 1px), linear-gradient(90deg, #f0ebe0 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div
        aria-hidden="true"
        className="absolute inset-x-[8%] bottom-0 h-[28%]"
        style={{
          background:
            "linear-gradient(180deg, transparent 0%, rgba(12,12,12,0.1) 18%, rgba(196,154,82,0.08) 100%)",
          clipPath: "polygon(18% 0%, 82% 0%, 100% 100%, 0% 100%)",
          opacity: isActive ? 1 : 0.72,
          transition: "opacity 220ms ease",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-[12%] bottom-0 h-[30%] opacity-[0.08]"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(240,235,224,0.035) 1px, transparent 1px), linear-gradient(rgba(240,235,224,0.035) 1px, transparent 1px)",
          backgroundSize: "40px 22px",
          clipPath: "polygon(14% 0%, 86% 0%, 100% 100%, 0% 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute left-[8%] top-[14%] h-[62%] w-px bg-gradient-to-b from-transparent via-[#2e271d] to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute right-[8%] top-[14%] h-[62%] w-px bg-gradient-to-b from-transparent via-[#2e271d] to-transparent"
      />

      {/* Institution mark */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.2 }}
        className="absolute top-20 left-1/2 -translate-x-1/2 flex items-center gap-3"
      >
        <div className="h-px w-8 bg-[#c49a52]/20" />
        <span className="font-['Geist_Mono',monospace] text-[8px] tracking-[0.45em] uppercase text-[#c49a52]/40">
          LDM
        </span>
        <div className="h-px w-8 bg-[#c49a52]/20" />
      </motion.div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-10 pt-32 pb-28">
        <div className="flex flex-col lg:flex-row lg:items-center lg:gap-20">

          {/* Left: Entrance title */}
          <div className="flex-1 max-w-lg">
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="font-['Geist_Mono',monospace] text-[9px] tracking-[0.35em] uppercase text-[#5a5040] mb-8"
            >
              PERMANENT COLLECTION · 2023–2024
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.45 }}
              className="font-['Geist_Sans',sans-serif] font-semibold leading-[0.93] tracking-[-0.04em] mb-8"
            >
              <span className="block text-5xl md:text-6xl lg:text-7xl text-[#f0ebe0]">
                Living
              </span>
              <span className="block text-5xl md:text-6xl lg:text-7xl text-[#f0ebe0]">
                Data
              </span>
              <span className="block text-5xl md:text-6xl lg:text-7xl text-[#c49a52]">
                Museum
              </span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.75 }}
              className="flex items-start gap-4 mb-10"
            >
              <div className="w-px h-12 bg-[#1e1e1e] mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-['Geist_Sans',sans-serif] text-sm text-[#8a8070] leading-relaxed">
                  Four data systems. Each built to solve a real problem.
                  This is the collection.
                </p>
                <motion.p
                  key={persona}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className="font-['Geist_Mono',monospace] text-[10px] text-[#5a5040] mt-2 tracking-wide"
                >
                  {PERSONA_LINES[persona]}
                </motion.p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.0 }}
              className="flex items-center gap-5"
            >
              <a
                href="#floor-plan"
                className="font-['Geist_Mono',monospace] text-xs tracking-[0.15em] uppercase text-[#c49a52] border border-[#c49a52]/30 rounded px-4 py-2 hover:border-[#c49a52] hover:bg-[#c49a52]/5 transition-all duration-200"
              >
                View floor plan
              </a>
              <a
                href="#room-01"
                className="font-['Geist_Mono',monospace] text-xs tracking-[0.15em] uppercase text-[#4a4030] hover:text-[#7a7060] transition-colors duration-200"
              >
                Enter collection ↓
              </a>
            </motion.div>

            <div className="mt-10 max-w-sm rounded-lg border border-[#171512] bg-[#090909]/88 px-4 py-4">
              <p className="font-['Geist_Mono',monospace] text-[8px] tracking-[0.25em] uppercase text-[#3a3020]">
                Arrival threshold
              </p>
              <p className="mt-2 font-['Geist_Sans',sans-serif] text-xs leading-relaxed text-[#655b4d]">
                Start in the hall, orient on the map, then move through each wing as if the collection has real circulation.
              </p>
            </div>
          </div>

          {/* Right: Collection vitrine */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.65 }}
            className="flex-1 mt-16 lg:mt-0 flex items-center justify-center"
          >
            <div className="w-full max-w-[840px]">
              <div className="mb-2.5 flex items-center justify-between">
                <span className="font-['Geist_Mono',monospace] text-[9px] tracking-[0.3em] uppercase text-[#3a3020]">
                  GRAND EXHIBITION OVERVIEW
                </span>
                <span className="font-['Geist_Mono',monospace] text-[8px] tracking-[0.22em] uppercase text-[#27211a]">
                  4 ZONES · 1 COLLECTION
                </span>
              </div>
              <div
                className="overflow-hidden rounded-lg bg-[#090909]"
                style={{ border: "1px solid #1e1e1e" }}
              >
                <div className="px-4 py-3" style={{ borderBottom: "1px solid #141414" }}>
                  <p className="font-['Geist_Mono',monospace] text-[8px] tracking-[0.18em] uppercase text-[#2f261b]">
                    Entrance installation
                  </p>
                </div>
                <div className="px-4 py-5 md:px-5">
                  <GrandInstallation />
                </div>
              </div>
              <div className="mt-2.5 flex items-center gap-2">
                <div className="h-px flex-1 bg-[#141414]" />
                <span className="font-['Geist_Mono',monospace] text-[8px] tracking-[0.25em] uppercase text-[#1e1e1e]">
                  PERMANENT COLLECTION
                </span>
                <div className="h-px flex-1 bg-[#141414]" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Wayfinding strip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.3 }}
        className="absolute bottom-8 left-0 right-0 px-6 md:px-10 flex items-center justify-between"
      >
        <div className="flex items-center gap-4">
          <div className="h-px w-8 bg-[#1a1a1a]" />
          <span className="font-['Geist_Mono',monospace] text-[8px] tracking-[0.25em] uppercase text-[#252525]">
            GROUND FLOOR · 4 EXHIBITS
          </span>
        </div>
        <div className="flex flex-col items-end gap-1.5">
          <span className="font-['Geist_Mono',monospace] text-[8px] tracking-[0.2em] uppercase text-[#252525]">
            SCROLL
          </span>
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="w-px h-5 bg-gradient-to-b from-[#2a2a2a] to-transparent"
          />
        </div>
      </motion.div>
    </section>
  );
}
