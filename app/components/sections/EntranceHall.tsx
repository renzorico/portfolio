"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { usePersona } from "@/app/lib/hooks";
import EntranceStations from "../EntranceStations";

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
      className="relative min-h-screen flex items-center overflow-hidden bg-[#f4efe7]"
    >
      {/* Museum grid backdrop */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(#1a1510 1px, transparent 1px), linear-gradient(90deg, #1a1510 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div
        aria-hidden="true"
        className="absolute inset-x-[8%] bottom-0 h-[28%]"
        style={{
          background:
            "linear-gradient(180deg, transparent 0%, rgba(212,207,192,0.3) 18%, rgba(138,101,32,0.06) 100%)",
          clipPath: "polygon(18% 0%, 82% 0%, 100% 100%, 0% 100%)",
          opacity: isActive ? 1 : 0.72,
          transition: "opacity 220ms ease",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-[12%] bottom-0 h-[30%] opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(26,21,16,0.06) 1px, transparent 1px), linear-gradient(rgba(26,21,16,0.06) 1px, transparent 1px)",
          backgroundSize: "40px 22px",
          clipPath: "polygon(14% 0%, 86% 0%, 100% 100%, 0% 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute left-[8%] top-[14%] h-[62%] w-px bg-gradient-to-b from-transparent via-[#c4bca8] to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute right-[8%] top-[14%] h-[62%] w-px bg-gradient-to-b from-transparent via-[#c4bca8] to-transparent"
      />

      {/* Institution mark */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.2 }}
        className="absolute top-20 left-1/2 -translate-x-1/2 flex items-center gap-3"
      >
        <div className="h-px w-8 bg-[#8a6520]/30" />
        <span className="font-['Geist_Mono',monospace] text-[8px] tracking-[0.45em] uppercase text-[#8a6520]/60">
          LDM
        </span>
        <div className="h-px w-8 bg-[#8a6520]/30" />
      </motion.div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-10 pt-32 pb-28">
        <div className="flex flex-col lg:flex-row lg:items-center lg:gap-20">

          {/* Left: Entrance title */}
          <div className="flex-1 max-w-lg">
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="font-['Geist_Mono',monospace] text-[9px] tracking-[0.35em] uppercase text-[#8a7060] mb-8"
            >
              PERMANENT COLLECTION · 2023–2025
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.45 }}
              className="font-['Geist_Sans',sans-serif] font-semibold leading-[0.93] tracking-[-0.04em] mb-8"
            >
              <span className="block text-5xl md:text-6xl lg:text-7xl text-[#1a1510]">
                Living
              </span>
              <span className="block text-5xl md:text-6xl lg:text-7xl text-[#1a1510]">
                Data
              </span>
              <span className="block text-5xl md:text-6xl lg:text-7xl text-[#8a6520]">
                Museum
              </span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.75 }}
              className="flex items-start gap-4 mb-10"
            >
              <div className="w-px h-12 bg-[#d6cfc0] mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-['Geist_Sans',sans-serif] text-sm text-[#7a6e60] leading-relaxed">
                  Five data systems. Each built to solve a real problem.
                  This is the collection.
                </p>
                <motion.p
                  key={persona}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className="font-['Geist_Mono',monospace] text-[10px] text-[#9a8e7e] mt-2 tracking-wide"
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
                className="font-['Geist_Mono',monospace] text-xs tracking-[0.15em] uppercase text-[#8a6520] border border-[#8a6520]/40 rounded px-4 py-2 hover:border-[#8a6520] hover:bg-[#8a6520]/5 transition-all duration-200"
              >
                View floor plan
              </a>
              <a
                href="#room-01"
                className="font-['Geist_Mono',monospace] text-xs tracking-[0.15em] uppercase text-[#9a8e7e] hover:text-[#5a4a38] transition-colors duration-200"
              >
                Enter collection ↓
              </a>
            </motion.div>
            <div className="mt-10 flex max-w-sm items-center gap-3">
              <div className="h-px flex-1 bg-[#d6cfc0]" />
              <span className="font-['Geist_Mono',monospace] text-[8px] tracking-[0.22em] uppercase text-[#a09080]">
                Begin at the collection map
              </span>
            </div>
          </div>

          {/* Right: Entrance stations */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.65 }}
            className="flex-1 mt-16 lg:mt-0"
          >
            <div className="w-full max-w-[840px]">
              <EntranceStations />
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
          <div className="h-px w-8 bg-[#d6cfc0]" />
          <span className="font-['Geist_Mono',monospace] text-[8px] tracking-[0.25em] uppercase text-[#b8b0a2]">
            GROUND FLOOR · 5 EXHIBITS
          </span>
        </div>
        <div className="flex flex-col items-end gap-1.5">
          <span className="font-['Geist_Mono',monospace] text-[8px] tracking-[0.2em] uppercase text-[#b8b0a2]">
            SCROLL
          </span>
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="w-px h-5 bg-gradient-to-b from-[#c4bca8] to-transparent"
          />
        </div>
      </motion.div>
    </section>
  );
}
