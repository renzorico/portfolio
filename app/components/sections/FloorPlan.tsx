"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "@/app/lib/hooks";
import { projects } from "@/app/data/portfolio-projects";
import { useTour } from "@/app/lib/tour-context";

// Plot positions: [x, y] as 0–1 fractions
// X-axis: Personal scale (0) → Societal scale (1)
// Y-axis: Automated (0, top) → Exploratory (1, bottom)
const POSITIONS: Record<string, [number, number]> = {
  "ds-radar":         [0.13, 0.12],
  "un-speeches":      [0.82, 0.85],
  "no-botes-tu-voto": [0.72, 0.50],
  "london-bible":     [0.46, 0.80],
};

const WINGS: Record<string, string> = {
  "ds-radar":         "AUTOMATION WING",
  "un-speeches":      "LANGUAGE WING",
  "no-botes-tu-voto": "CIVIC WING",
  "london-bible":     "GEOGRAPHY WING",
};

const W = 520;
const H = 340;
const PL = 52; // left padding (for y-axis label)
const PR = 20;
const PT = 20;
const PB = 44; // bottom padding (for x-axis label)
const PLOT_W = W - PL - PR;
const PLOT_H = H - PT - PB;

interface FloorPlanProps {
  activeRoomId: string | null;
  isActive?: boolean;
  onActive?: () => void;
}

export default function FloorPlan({
  activeRoomId,
  isActive = false,
  onActive,
}: FloorPlanProps) {
  const { ref, inView } = useInView({ threshold: 0.1 });
  const [hovered, setHovered] = useState<string | null>(null);
  const [routeBeaconId, setRouteBeaconId] = useState<string | null>(null);
  const { walkMode, startWalkAt } = useTour();

  function scrollToRoom(projectId: string) {
    const idx = projects.findIndex((p) => p.id === projectId);
    if (idx < 0) return;
    const el = document.getElementById(`room-0${idx + 1}`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const focusedProjectId = hovered ?? activeRoomId;
  const focusedProject = focusedProjectId
    ? projects.find((p) => p.id === focusedProjectId) ?? null
    : null;
  const beaconProject = routeBeaconId
    ? projects.find((project) => project.id === routeBeaconId) ?? null
    : null;

  useEffect(() => {
    if (inView) onActive?.();
  }, [inView, onActive]);

  useEffect(() => {
    if (!routeBeaconId) return;
    const timeout = window.setTimeout(() => setRouteBeaconId(null), 1400);
    return () => window.clearTimeout(timeout);
  }, [routeBeaconId]);

  function beginRoute(projectId: string) {
    setRouteBeaconId(projectId);
    startWalkAt(projectId);
  }

  return (
    <section
      id="floor-plan"
      className="relative overflow-hidden bg-[#080808] py-24 px-6 md:px-10"
      style={{ borderTop: "1px solid #0e0e0e" }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(240,235,224,0.02), transparent 22%, transparent 78%, rgba(196,154,82,0.025)), radial-gradient(circle at 50% 16%, rgba(196,154,82,0.06), transparent 0 22%)",
          opacity: isActive ? 1 : 0.78,
          transition: "opacity 220ms ease",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-[8%] bottom-0 h-[32%] opacity-[0.08]"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(240,235,224,0.03) 1px, transparent 1px), linear-gradient(rgba(240,235,224,0.03) 1px, transparent 1px)",
          backgroundSize: "48px 22px",
          clipPath: "polygon(10% 0%, 90% 0%, 100% 100%, 0% 100%)",
        }}
      />
      <div className="max-w-7xl mx-auto">

        {/* Section label */}
        <div className="mb-10" ref={ref}>
          <div className="flex items-center gap-3 mb-3">
            <div className="h-px w-5 bg-[#c49a52]/30" />
            <p className="font-['Geist_Mono',monospace] text-[9px] tracking-[0.35em] uppercase text-[#c49a52]/60">
              GROUND FLOOR · COLLECTION MAP
            </p>
          </div>
          <h2 className="font-['Geist_Sans',sans-serif] text-xl md:text-2xl font-semibold text-[#f0ebe0] tracking-[-0.02em]">
            Floor Plan
          </h2>
          <p className="font-['Geist_Sans',sans-serif] text-sm text-[#4a4030] mt-1.5">
            Projects positioned by scale and method. Click any room to navigate.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-start gap-10">

          {/* SVG map */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="flex-1 min-w-0"
          >
            <svg
              viewBox={`0 0 ${W} ${H}`}
              width="100%"
              className="block"
              aria-label="Collection floor plan — projects positioned by scale and method"
            >
              {/* Y-axis label (rotated) */}
              <text
                transform={`translate(12, ${PT + PLOT_H / 2}) rotate(-90)`}
                textAnchor="middle"
                style={{
                  fontFamily: "'Geist Mono', monospace",
                  fontSize: "8px",
                  fill: "#2a2a2a",
                  letterSpacing: "0.15em",
                }}
              >
                AUTOMATED ↑ · ↓ EXPLORATORY
              </text>

              {/* Plot border */}
              <rect
                x={PL}
                y={PT}
                width={PLOT_W}
                height={PLOT_H}
                fill="none"
                stroke="#1a1a1a"
                strokeWidth="1"
              />

              {/* Grid lines */}
              {[0.33, 0.67].map((t) => (
                <g key={t}>
                  <line
                    x1={PL + t * PLOT_W} y1={PT}
                    x2={PL + t * PLOT_W} y2={PT + PLOT_H}
                    stroke="#111111" strokeWidth="1"
                  />
                  <line
                    x1={PL} y1={PT + t * PLOT_H}
                    x2={PL + PLOT_W} y2={PT + t * PLOT_H}
                    stroke="#111111" strokeWidth="1"
                  />
                </g>
              ))}

              {/* X-axis labels */}
              <text
                x={PL + 4}
                y={H - 8}
                style={{
                  fontFamily: "'Geist Mono', monospace",
                  fontSize: "8px",
                  fill: "#2a2a2a",
                  letterSpacing: "0.12em",
                }}
              >
                ← PERSONAL
              </text>
              <text
                x={PL + PLOT_W - 4}
                y={H - 8}
                textAnchor="end"
                style={{
                  fontFamily: "'Geist Mono', monospace",
                  fontSize: "8px",
                  fill: "#2a2a2a",
                  letterSpacing: "0.12em",
                }}
              >
                SOCIETAL →
              </text>

              {/* Project dots */}
              {projects.map((project) => {
                const pos = POSITIONS[project.id];
                if (!pos) return null;
                const cx = PL + pos[0] * PLOT_W;
                const cy = PT + pos[1] * PLOT_H;
                const isHovered = hovered === project.id;
                const isActive = focusedProjectId === project.id;

                // Label placement: avoid edges
                const labelX = cx + (pos[0] > 0.65 ? -12 : 14);
                const labelAnchor = pos[0] > 0.65 ? "end" : "start";
                const labelY = cy + (pos[1] > 0.7 ? -14 : -12);

                return (
                  <g
                    key={project.id}
                    style={{ cursor: "pointer" }}
                    onClick={() => (walkMode ? beginRoute(project.id) : scrollToRoom(project.id))}
                    onMouseEnter={() => setHovered(project.id)}
                    onMouseLeave={() => setHovered(null)}
                    role="button"
                    aria-label={`Navigate to ${project.title}`}
                  >
                    {/* Hover ring */}
                    <circle
                      cx={cx}
                      cy={cy}
                      r={18}
                      fill="none"
                      stroke="#c49a52"
                      strokeWidth="1"
                      opacity={isHovered || isActive ? 0.25 : 0}
                      style={{ transition: "opacity 0.2s" }}
                    />
                    {/* Dot */}
                    <circle
                      cx={cx}
                      cy={cy}
                      r={isHovered ? 7 : isActive ? 6 : 4.5}
                      fill={isHovered || isActive ? "#c49a52" : "#2a2010"}
                      stroke={isHovered || isActive ? "#c49a52" : "#3a3020"}
                      strokeWidth="1"
                      style={{ transition: "all 0.18s ease" }}
                    />
                    {/* Room number */}
                    <text
                      x={labelX}
                      y={labelY}
                      textAnchor={labelAnchor}
                      style={{
                        fontFamily: "'Geist Mono', monospace",
                        fontSize: "7.5px",
                        fill: isHovered || isActive ? "#c49a52" : "#2a2a2a",
                        letterSpacing: "0.18em",
                        transition: "fill 0.18s",
                      }}
                    >
                      ROOM {project.index}
                    </text>
                    {/* Project title */}
                    <text
                      x={labelX}
                      y={labelY + 11}
                      textAnchor={labelAnchor}
                      style={{
                        fontFamily: "'Geist Mono', monospace",
                        fontSize: "9px",
                        fill: isHovered || isActive ? "#e0dbd0" : "#3a3020",
                        letterSpacing: "0.06em",
                        transition: "fill 0.18s",
                      }}
                    >
                      {project.title.toUpperCase()}
                    </text>
                  </g>
                );
              })}

              {beaconProject ? (() => {
                const pos = POSITIONS[beaconProject.id];
                if (!pos) return null;
                const startX = PL + pos[0] * PLOT_W;
                const startY = PT + pos[1] * PLOT_H;
                const endX = W - 26;
                const endY = H - 26;

                return (
                  <g aria-hidden="true">
                    <line
                      x1={startX}
                      y1={startY}
                      x2={endX}
                      y2={endY}
                      stroke="#c49a52"
                      strokeWidth="1.5"
                      strokeDasharray="6 5"
                      opacity="0.45"
                    >
                      <animate
                        attributeName="stroke-dashoffset"
                        from="28"
                        to="0"
                        dur="0.7s"
                        repeatCount="indefinite"
                      />
                    </line>
                    <circle cx={endX} cy={endY} r="4" fill="#c49a52" opacity="0.9" />
                    <text
                      x={endX - 10}
                      y={endY - 10}
                      textAnchor="end"
                      style={{
                        fontFamily: "'Geist Mono', monospace",
                        fontSize: "7px",
                        fill: "#c49a52",
                        letterSpacing: "0.16em",
                      }}
                    >
                      ROUTE LOCKED
                    </text>
                  </g>
                );
              })() : null}
            </svg>
          </motion.div>

          {/* Sidebar: hover card or legend */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex-shrink-0 w-full lg:w-60"
          >
            {focusedProject ? (
              <motion.div
                key={focusedProject.id}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18 }}
                className="rounded border border-[#1e1e1e] bg-[#0c0c0c] p-5"
              >
                <p className="font-['Geist_Mono',monospace] text-[8px] tracking-[0.3em] uppercase text-[#c49a52]/60 mb-1">
                  {WINGS[focusedProject.id]}
                </p>
                <p className="font-['Geist_Mono',monospace] text-sm text-[#f0ebe0] mb-2 tracking-tight">
                  {focusedProject.title}
                </p>
                <p className="font-['Geist_Sans',sans-serif] text-xs text-[#5a5040] leading-relaxed mb-4">
                  {focusedProject.tagline}
                </p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {focusedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-['Geist_Mono',monospace] text-[8px] tracking-wider uppercase px-2 py-0.5 border border-[#1e1e1e] text-[#3a3020] rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <button
                  onClick={() => scrollToRoom(focusedProject.id)}
                  className="font-['Geist_Mono',monospace] text-[9px] tracking-[0.2em] uppercase text-[#c49a52] hover:text-[#f0ebe0] transition-colors"
                >
                  Enter room →
                </button>
                <button
                  onClick={() => beginRoute(focusedProject.id)}
                  className="mt-3 block font-['Geist_Mono',monospace] text-[9px] tracking-[0.2em] uppercase text-[#7e6c55] hover:text-[#c49a52] transition-colors"
                >
                  Walk from this wing
                </button>
              </motion.div>
            ) : (
              <div className="rounded border border-[#141414] p-5 space-y-3">
                <p className="font-['Geist_Mono',monospace] text-[8px] tracking-[0.25em] uppercase text-[#252525]">
                  HOW TO READ THIS MAP
                </p>
                <p className="font-['Geist_Sans',sans-serif] text-xs text-[#3a3020] leading-relaxed">
                  Each dot is a project. Position reflects who it affects (left–right) and how it works (top–bottom).
                </p>
                <p className="font-['Geist_Mono',monospace] text-[9px] text-[#222222] tracking-wide leading-relaxed">
                  Hover a dot to preview.
                  <br />Click to enter the room.
                </p>
                <p className="font-['Geist_Mono',monospace] text-[9px] text-[#2e261d] tracking-wide leading-relaxed">
                  Start walk mode from any wing.
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
