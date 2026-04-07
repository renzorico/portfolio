"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useInView, useTheme } from "@/app/lib/hooks";
import { projects } from "@/app/data/portfolio-projects";
import { useTour } from "@/app/lib/tour-context";

const POSITIONS: Record<string, [number, number]> = {
  "ds-radar": [0.12, 0.18],
  "un-speeches": [0.8, 0.72],
  "no-botes-tu-voto": [0.66, 0.46],
  "london-bible": [0.38, 0.78],
  "bjj-universe": [0.24, 0.55],
};

const WINGS: Record<string, string> = {
  "ds-radar": "AUTOMATION WING",
  "un-speeches": "LANGUAGE WING",
  "no-botes-tu-voto": "CIVIC GALLERY",
  "london-bible": "CITY ARCHIVE",
  "bjj-universe": "NETWORK LAB",
};

const ROUTE_LABELS: Record<string, string> = {
  "ds-radar": "Start in Automation Wing",
  "un-speeches": "Start in Language Wing",
  "no-botes-tu-voto": "Start in Civic Gallery",
  "london-bible": "Start in City Archive",
  "bjj-universe": "Start in Network Lab",
};

const PROJECT_META: Record<
  string,
  { z: number; labelDx: number; labelDy: number; routeHint: string }
> = {
  "ds-radar": { z: 0.84, labelDx: 22, labelDy: -24, routeHint: "Begin tour" },
  "un-speeches": { z: 0.62, labelDx: -18, labelDy: -12, routeHint: "Begin tour" },
  "no-botes-tu-voto": { z: 0.46, labelDx: 20, labelDy: 0, routeHint: "Begin tour" },
  "london-bible": { z: 0.7, labelDx: -8, labelDy: -26, routeHint: "Begin tour" },
  "bjj-universe": { z: 0.72, labelDx: -16, labelDy: -14, routeHint: "Begin tour" },
};

const W = 470;
const H = 300;
const PL = 46;
const PR = 22;
const PT = 22;
const PB = 42;
const PLOT_W = W - PL - PR;
const PLOT_H = H - PT - PB;

type LabelAnchor = "start" | "end";

interface FloorPlanProps {
  activeRoomId: string | null;
  isActive?: boolean;
  onActive?: () => void;
}

function projectToSpace(projectId: string) {
  const pos = POSITIONS[projectId];
  const meta = PROJECT_META[projectId];
  const floorX = PL + pos[0] * PLOT_W + meta.z * 14;
  const floorY = PT + pos[1] * PLOT_H - meta.z * 8;
  const lift = 18 + meta.z * 22;

  return {
    floorX,
    floorY,
    x: floorX,
    y: floorY - lift,
    labelX: floorX + meta.labelDx,
    labelY: floorY - lift + meta.labelDy,
    labelAnchor: (meta.labelDx < 0 ? "end" : "start") as LabelAnchor,
  };
}

export default function FloorPlan({
  activeRoomId,
  isActive = false,
  onActive,
}: FloorPlanProps) {
  const { ref, inView } = useInView({ threshold: 0.1 });
  const [hovered, setHovered] = useState<string | null>(null);
  const [routeBeaconId, setRouteBeaconId] = useState<string | null>(null);
  const { startWalkAt } = useTour();
  const reduceMotion = useReducedMotion();
  const isDark = useTheme() === "dark";
  const C = {
    circleInactive: isDark ? "#1e1e1e" : "#e8e2d6",
    circleActive:   isDark ? "#c49a52" : "#8a6520",
    strokeInactive: isDark ? "#2a2a2a" : "#c8c2b6",
    dotActive:      isDark ? "#080808" : "#f4efe7",
    dotInactive:    isDark ? "#8a8070" : "#8a7060",
  };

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
      className="relative overflow-hidden bg-[#f4efe7] py-24 px-6 md:px-10 border-t border-[#e8e2d6]"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(26,21,16,0.015), transparent 22%, transparent 78%, rgba(138,101,32,0.02)), radial-gradient(circle at 50% 16%, rgba(138,101,32,0.04), transparent 0 22%)",
          opacity: isActive ? 1 : 0.78,
          transition: "opacity 220ms ease",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-[10%] bottom-0 h-[28%] opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(26,21,16,0.05) 1px, transparent 1px), linear-gradient(rgba(26,21,16,0.05) 1px, transparent 1px)",
          backgroundSize: "42px 20px",
          clipPath: "polygon(12% 0%, 88% 0%, 100% 100%, 0% 100%)",
        }}
      />
      <div className="max-w-7xl mx-auto">
        <div className="mb-10" ref={ref}>
          <div className="flex items-center gap-3 mb-3">
            <div className="h-px w-5 bg-[#8a6520]/30" />
            <p className="font-['Geist_Mono',monospace] text-[9px] tracking-[0.35em] uppercase text-[#8a6520]/70">
              GROUND FLOOR · COLLECTION MAP
            </p>
          </div>
          <h2 className="font-['Geist_Sans',sans-serif] text-xl md:text-2xl font-semibold text-[#1a1510] tracking-[-0.02em]">
            Floor Plan
          </h2>
          <p className="font-['Geist_Sans',sans-serif] text-sm text-[#7a6e60] mt-1.5">
            Choose a wing, begin a route, or browse freely through the collection.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-start gap-10">
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="flex-1 min-w-0 lg:max-w-[560px]"
          >
            <svg
              viewBox={`0 0 ${W} ${H}`}
              width="100%"
              className="floorplan-svg block"
              aria-label="Collection floor plan — projects positioned by scale, method, and exhibit depth"
            >
              <polygon
                points={`${PL + 24},${PT + 26} ${PL + PLOT_W - 16},${PT} ${PL + PLOT_W},${PT + PLOT_H - 18} ${PL},${PT + PLOT_H}`}
                fill="rgba(26,21,16,0.03)"
                stroke="#d0c9bc"
                strokeWidth="1"
              />

              <text
                transform={`translate(12, ${PT + PLOT_H / 2}) rotate(-90)`}
                textAnchor="middle"
                style={{
                  fontFamily: "'Geist Mono', monospace",
                  fontSize: "8px",
                  fill: "#a09486",
                  letterSpacing: "0.15em",
                }}
              >
                AUTOMATED ↑ · ↓ EXPLORATORY
              </text>

              <rect
                x={PL}
                y={PT}
                width={PLOT_W}
                height={PLOT_H}
                fill="none"
                stroke="#c8c2b6"
                strokeWidth="1"
              />

              {[0.33, 0.67].map((t) => (
                <g key={t}>
                  <line
                    x1={PL + t * PLOT_W + t * 12}
                    y1={PT + t * 8}
                    x2={PL + t * PLOT_W}
                    y2={PT + PLOT_H}
                    stroke="#ddd7cc"
                    strokeWidth="1"
                  />
                  <line
                    x1={PL}
                    y1={PT + t * PLOT_H}
                    x2={PL + PLOT_W}
                    y2={PT + t * PLOT_H - t * 10}
                    stroke="#ddd7cc"
                    strokeWidth="1"
                  />
                </g>
              ))}

              <text
                x={PL + 4}
                y={H - 8}
                style={{
                  fontFamily: "'Geist Mono', monospace",
                  fontSize: "8px",
                  fill: "#a09486",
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
                  fill: "#a09486",
                  letterSpacing: "0.12em",
                }}
              >
                SOCIETAL →
              </text>
              <text
                x={PL + PLOT_W - 2}
                y={PT + 10}
                textAnchor="end"
                style={{
                  fontFamily: "'Geist Mono', monospace",
                  fontSize: "7.2px",
                  fill: "#a09486",
                  letterSpacing: "0.12em",
                }}
              >
                DEPTH ↗
              </text>

              {projects.map((project) => {
                const space = projectToSpace(project.id);
                const isHovered = hovered === project.id;
                const isActive = focusedProjectId === project.id;
                const meta = PROJECT_META[project.id];

                return (
                  <motion.g
                    key={project.id}
                    style={{ cursor: "pointer" }}
                    onClick={() => beginRoute(project.id)}
                    onMouseEnter={() => setHovered(project.id)}
                    onMouseLeave={() => setHovered(null)}
                    role="button"
                    aria-label={`${ROUTE_LABELS[project.id]}`}
                    animate={
                      reduceMotion
                        ? undefined
                        : {
                            x: [0, 1.4, 0],
                            y: [0, -1.6, 0],
                          }
                    }
                    transition={
                      reduceMotion
                        ? undefined
                        : {
                            duration: 4.4 + meta.z,
                            ease: "easeInOut",
                            repeat: Infinity,
                            delay: meta.z,
                          }
                    }
                  >
                    <ellipse
                      cx={space.floorX}
                      cy={space.floorY}
                      rx={14}
                      ry={5}
                      fill="rgba(138,101,32,0.08)"
                    />
                    <line
                      x1={space.floorX}
                      y1={space.floorY}
                      x2={space.x}
                      y2={space.y}
                      stroke="#c4bca8"
                      strokeWidth="1.1"
                      opacity={0.68}
                    />
                    <circle
                      cx={space.x}
                      cy={space.y}
                      r={18}
                      fill="none"
                      stroke="#8a6520"
                      strokeWidth="1"
                      opacity={isHovered || isActive ? 0.25 : 0}
                    />
                    <circle
                      cx={space.x}
                      cy={space.y}
                      r={isHovered ? 9 : isActive ? 8 : 6.5}
                      fill={isHovered || isActive ? C.circleActive : C.circleInactive}
                      stroke={isHovered || isActive ? C.circleActive : C.strokeInactive}
                      strokeWidth="1.4"
                    />
                    <circle
                      cx={space.x}
                      cy={space.y}
                      r={isHovered || isActive ? 3 : 2}
                      fill={isHovered || isActive ? C.dotActive : C.dotInactive}
                      opacity={0.9}
                    />
                    <text
                      x={space.labelX}
                      y={space.labelY}
                      textAnchor={space.labelAnchor}
                      style={{
                        fontFamily: "'Geist Mono', monospace",
                        fontSize: "7.5px",
                        fill: isHovered || isActive ? "#8a6520" : "#a09486",
                        letterSpacing: "0.18em",
                      }}
                    >
                      ROOM {project.index}
                    </text>
                    <text
                      x={space.labelX}
                      y={space.labelY + 11}
                      textAnchor={space.labelAnchor}
                      style={{
                        fontFamily: "'Geist Mono', monospace",
                        fontSize: "9px",
                        fill: isHovered || isActive ? "#1a1510" : "#7a6e60",
                        letterSpacing: "0.06em",
                      }}
                    >
                      {project.title.toUpperCase()}
                    </text>
                  </motion.g>
                );
              })}

              {beaconProject ? (() => {
                const space = projectToSpace(beaconProject.id);
                const endX = W - 26;
                const endY = H - 26;

                return (
                  <g aria-hidden="true">
                    <line
                      x1={space.x}
                      y1={space.y}
                      x2={endX}
                      y2={endY}
                      stroke="#8a6520"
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
                    <circle cx={endX} cy={endY} r="4" fill="#8a6520" opacity="0.9" />
                    <text
                      x={endX - 10}
                      y={endY - 10}
                      textAnchor="end"
                      style={{
                        fontFamily: "'Geist Mono', monospace",
                        fontSize: "7px",
                        fill: "#8a6520",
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

          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex-shrink-0 w-full lg:w-[280px]"
          >
            {focusedProject ? (
              <motion.div
                key={focusedProject.id}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18 }}
                className="rounded border border-[#d6cfc0] bg-[#ede7db] p-5"
              >
                <p className="font-['Geist_Mono',monospace] text-[8px] tracking-[0.3em] uppercase text-[#8a6520]/70 mb-1">
                  {WINGS[focusedProject.id]}
                </p>
                <p className="font-['Geist_Mono',monospace] text-sm text-[#1a1510] mb-2 tracking-tight">
                  {focusedProject.title}
                </p>
                <p className="font-['Geist_Sans',sans-serif] text-xs text-[#7a6e60] leading-relaxed mb-4">
                  {focusedProject.tagline}
                </p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {focusedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-['Geist_Mono',monospace] text-[8px] tracking-wider uppercase px-2 py-0.5 border border-[#d6cfc0] text-[#9a8e7e] rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <button
                  onClick={() => scrollToRoom(focusedProject.id)}
                  className="font-['Geist_Mono',monospace] text-[9px] tracking-[0.2em] uppercase text-[#8a6520] hover:text-[#1a1510] transition-colors"
                >
                  Enter room →
                </button>
                <button
                  onClick={() => beginRoute(focusedProject.id)}
                  className="mt-3 block font-['Geist_Mono',monospace] text-[9px] tracking-[0.2em] uppercase text-[#9a8e7e] hover:text-[#8a6520] transition-colors"
                >
                  Continue through collection
                </button>
              </motion.div>
            ) : (
              <div className="rounded border border-[#e2dcd0] p-5 space-y-3">
                <p className="font-['Geist_Mono',monospace] text-[8px] tracking-[0.25em] uppercase text-[#b8b0a2]">
                  DIRECTORY NOTES
                </p>
                <p className="font-['Geist_Sans',sans-serif] text-xs text-[#7a6e60] leading-relaxed">
                  Each point marks a wing. Height suggests exhibit depth. Select a wing to begin a route or enter freely.
                </p>
              </div>
            )}

            <div className="mt-5 space-y-2 rounded border border-[#e2dcd0] bg-[#ede7db]/80 p-4">
              {projects.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => beginRoute(project.id)}
                  className="flex w-full items-center justify-between rounded-md border border-transparent px-2 py-2 text-left transition-colors hover:border-[#d6cfc0] hover:bg-[#e8e2d6]"
                >
                  <span className="font-['Geist_Mono',monospace] text-[9px] uppercase tracking-[0.18em] text-[#7a6e60]">
                    {ROUTE_LABELS[project.id]}
                  </span>
                  <span className="font-['Geist_Mono',monospace] text-[9px] uppercase tracking-[0.18em] text-[#b0a898]">
                    {PROJECT_META[project.id].routeHint}
                  </span>
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
