"use client";

import { useState, useEffect } from "react";

// ─── Zone 1: Pipeline ──────────────────────────────────────────────────────
const PIPE_NODES = [
  { id: "scan",  label: "SCAN",  nx: 14,  ny: 118 },
  { id: "filt",  label: "FILT",  nx: 74,  ny: 80  },
  { id: "eval",  label: "EVAL",  nx: 74,  ny: 158 },
  { id: "grade", label: "GRADE", nx: 148, ny: 118 },
  { id: "cv",    label: "CV",    nx: 194, ny: 80  },
  { id: "apply", label: "APPLY", nx: 194, ny: 158 },
  { id: "track", label: "TRK",   nx: 238, ny: 118 },
] as const;
const NW = 42; const NH = 18;

const PIPE_EDGES = [
  ["scan","filt"], ["scan","eval"], ["filt","grade"], ["eval","grade"],
  ["grade","cv"], ["grade","apply"], ["cv","track"], ["apply","track"],
] as const;

const PIPE_CYCLE = ["scan","filt","eval","grade","cv","apply","track"];

function getNode(id: string) {
  return PIPE_NODES.find(n => n.id === id)!;
}

// ─── Zone 2: Text field ────────────────────────────────────────────────────
const TEXT_WORDS = [
  { text: "CLIMATE",     tx: 285, ty: 90,  dur: "4.2s", del: "0s"   },
  { text: "TRADE",       tx: 350, ty: 145, dur: "5.1s", del: "0.8s" },
  { text: "SECURITY",    tx: 282, ty: 198, dur: "3.8s", del: "1.5s" },
  { text: "RIGHTS",      tx: 382, ty: 78,  dur: "4.7s", del: "2.1s" },
  { text: "DEVELOPMENT", tx: 273, ty: 150, dur: "5.5s", del: "0.4s" },
  { text: "HEALTH",      tx: 398, ty: 185, dur: "3.5s", del: "3.0s" },
  { text: "ECONOMY",     tx: 335, ty: 232, dur: "4.9s", del: "1.2s" },
  { text: "DISARMAMENT", tx: 270, ty: 255, dur: "6.0s", del: "2.5s" },
];

// ─── Zone 3: Policy grid ───────────────────────────────────────────────────
const POL_COLS = 7; const POL_ROWS = 5; const POL_GAP = 18;
const POLICY_DOTS = Array.from({ length: POL_ROWS * POL_COLS }, (_, i) => {
  const col = i % POL_COLS;
  const row = Math.floor(i / POL_COLS);
  return {
    x: 482 + col * POL_GAP,
    y: 103 + row * POL_GAP,
    delay: `${((col + row) * 0.18).toFixed(2)}s`,
  };
});

// ─── Zone 4: Urban grid ────────────────────────────────────────────────────
const URB_COLS = 9; const URB_ROWS = 6;
const URBAN_DOTS = Array.from({ length: URB_ROWS * URB_COLS }, (_, i) => {
  const col = i % URB_COLS;
  const row = Math.floor(i / URB_COLS);
  return {
    x: 636 + col * 14,
    y: 86 + row * 21,
    delay: `${(((i * 7) % 31) * 0.1).toFixed(1)}s`,
  };
});

// ─── CSS animations (injected once) ───────────────────────────────────────
const KEYFRAMES = `
  @keyframes gi-dash { from { stroke-dashoffset: 20 } to { stroke-dashoffset: 0 } }
  @keyframes gi-bob  { 0%,100% { transform: translateY(0)   opacity: 0.45 }
                       50%     { transform: translateY(-5px) opacity: 0.85 } }
  @keyframes gi-pulse { 0%,100% { opacity: 0.13 } 50% { opacity: 0.48 } }
  @keyframes gi-scan  { 0% { transform: translateY(-4px) opacity: 0 }
                        5% { opacity: 0.06 }
                        95% { opacity: 0.06 }
                        100% { transform: translateY(284px) opacity: 0 } }
`;

export default function GrandInstallation() {
  const [pipeActive, setPipeActive] = useState(0);

  useEffect(() => {
    const t = setInterval(
      () => setPipeActive(i => (i + 1) % PIPE_CYCLE.length),
      900
    );
    return () => clearInterval(t);
  }, []);

  const activeNode = PIPE_CYCLE[pipeActive];

  return (
    <div className="relative w-full" style={{ maxWidth: 780 }}>
      {/* Left + right vignette to blend into bg */}
      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          background:
            "linear-gradient(to right, #080808 0%, transparent 6%, transparent 94%, #080808 100%)",
        }}
      />

      <svg
        viewBox="0 0 760 280"
        width="100%"
        className="block"
        aria-label="Collection overview — four project visual languages in one composition"
      >
        <defs>
          <style>{KEYFRAMES}</style>
        </defs>

        {/* Scan line — barely visible, gives "data being read" feeling */}
        <rect
          x={0} y={0} width={760} height={1.5}
          fill="#f0ebe0"
          style={{ animation: "gi-scan 9s linear 1.5s infinite" }}
        />

        {/* ═══ ZONE 1: Pipeline (x 0–260) ════════════════════════════════ */}
        <g>
          {/* Edges */}
          {PIPE_EDGES.map(([from, to]) => {
            const f = getNode(from);
            const t2 = getNode(to);
            const isActive = from === activeNode || to === activeNode;
            return (
              <line
                key={`${from}-${to}`}
                x1={f.nx + NW} y1={f.ny + NH / 2}
                x2={t2.nx}     y2={t2.ny + NH / 2}
                style={{
                  stroke: isActive ? "#c49a52" : "#2a2010",
                  strokeWidth: 1,
                  fill: "none",
                  strokeDasharray: "4 3",
                  animation: `gi-dash ${isActive ? "0.32s" : "0.7s"} linear infinite`,
                }}
              />
            );
          })}

          {/* Nodes */}
          {PIPE_NODES.map(node => {
            const isActive = node.id === activeNode;
            return (
              <g key={node.id}>
                <rect
                  x={node.nx} y={node.ny} width={NW} height={NH} rx={3}
                  style={{
                    fill: isActive ? "#130b00" : "#0d0d0d",
                    stroke: isActive ? "#c49a52" : "#222",
                    strokeWidth: 1,
                  }}
                />
                <text
                  x={node.nx + NW / 2} y={node.ny + NH / 2}
                  style={{
                    fontFamily: "'Geist Mono', monospace",
                    fontSize: "7px",
                    fill: isActive ? "#c49a52" : "#4a4030",
                    textAnchor: "middle",
                    dominantBaseline: "middle",
                    letterSpacing: "0.07em",
                  }}
                >
                  {node.label}
                </text>
              </g>
            );
          })}

          {/* Zone label */}
          <text
            x={132} y={272}
            style={{
              fontFamily: "'Geist Mono', monospace",
              fontSize: "7px",
              fill: "#1e1e1e",
              textAnchor: "middle",
              letterSpacing: "0.22em",
            }}
          >
            AUTOMATION
          </text>
        </g>

        {/* Zone separator */}
        <line x1={265} y1={16} x2={265} y2={262} stroke="#151515" strokeWidth="1" strokeDasharray="3 5" />

        {/* ═══ ZONE 2: Text field (x 273–462) ════════════════════════════ */}
        <g>
          {TEXT_WORDS.map(word => (
            <text
              key={word.text}
              x={word.tx} y={word.ty}
              style={{
                fontFamily: "'Geist Mono', monospace",
                fontSize: "8px",
                fill: "#2e2820",
                letterSpacing: "0.1em",
                animation: `gi-bob ${word.dur} ease-in-out ${word.del} infinite`,
              }}
            >
              {word.text}
            </text>
          ))}

          {/* Zone label */}
          <text
            x={370} y={272}
            style={{
              fontFamily: "'Geist Mono', monospace",
              fontSize: "7px",
              fill: "#1e1e1e",
              textAnchor: "middle",
              letterSpacing: "0.22em",
            }}
          >
            LANGUAGE
          </text>
        </g>

        {/* Zone separator */}
        <line x1={468} y1={16} x2={468} y2={262} stroke="#151515" strokeWidth="1" strokeDasharray="3 5" />

        {/* ═══ ZONE 3: Policy grid (x 476–608) ═══════════════════════════ */}
        <g>
          {POLICY_DOTS.map((dot, i) => (
            <circle
              key={i}
              cx={dot.x} cy={dot.y} r={2.5}
              style={{
                fill: "#3a3020",
                animation: `gi-pulse 2.6s ease-in-out ${dot.delay} infinite`,
              }}
            />
          ))}

          {/* Zone label */}
          <text
            x={544} y={272}
            style={{
              fontFamily: "'Geist Mono', monospace",
              fontSize: "7px",
              fill: "#1e1e1e",
              textAnchor: "middle",
              letterSpacing: "0.22em",
            }}
          >
            CIVIC
          </text>
        </g>

        {/* Zone separator */}
        <line x1={618} y1={16} x2={618} y2={262} stroke="#151515" strokeWidth="1" strokeDasharray="3 5" />

        {/* ═══ ZONE 4: Urban field (x 626–758) ═══════════════════════════ */}
        <g>
          {URBAN_DOTS.map((dot, i) => (
            <circle
              key={i}
              cx={dot.x} cy={dot.y} r={2}
              style={{
                fill: "#2a2820",
                animation: `gi-pulse 3.4s ease-in-out ${dot.delay} infinite`,
              }}
            />
          ))}

          {/* Zone label */}
          <text
            x={696} y={272}
            style={{
              fontFamily: "'Geist Mono', monospace",
              fontSize: "7px",
              fill: "#1e1e1e",
              textAnchor: "middle",
              letterSpacing: "0.22em",
            }}
          >
            GEOGRAPHY
          </text>
        </g>

        {/* Top border */}
        <line x1={0} y1={0} x2={760} y2={0} stroke="#141414" strokeWidth="1" />
        {/* Bottom border */}
        <line x1={0} y1={280} x2={760} y2={280} stroke="#141414" strokeWidth="1" />
      </svg>
    </div>
  );
}
