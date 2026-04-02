"use client";

import clsx from "clsx";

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
  @keyframes gi-bob  { 0%,100% { transform: translateY(0); opacity: 0.5 }
                       50%     { transform: translateY(-4px); opacity: 0.88 } }
  @keyframes gi-pulse { 0%,100% { opacity: 0.28; transform: scale(1) } 50% { opacity: 0.82; transform: scale(1.08) } }
  @keyframes gi-node  { 0%,100% { opacity: 0.72 } 50% { opacity: 1 } }
  @keyframes gi-scan  { 0% { transform: translateY(-4px) opacity: 0 }
                        5% { opacity: 0.06 }
                        95% { opacity: 0.06 }
                        100% { transform: translateY(284px) opacity: 0 } }
  @keyframes gi-orbit { 0%,100% { transform: translate(0px, 0px) } 50% { transform: translate(1.5px, -1.5px) } }
`;

interface GrandInstallationProps {
  className?: string;
  focusZone?: "automation" | "language" | "civic" | "geography" | null;
}

const ZONE_OPACITY: Record<NonNullable<GrandInstallationProps["focusZone"]>, number> = {
  automation: 1,
  language: 0.46,
  civic: 0.44,
  geography: 0.42,
};

function getZoneOpacity(
  focusZone: GrandInstallationProps["focusZone"],
  zone: NonNullable<GrandInstallationProps["focusZone"]>
) {
  if (!focusZone) return 1;
  return focusZone === zone ? 1 : ZONE_OPACITY[zone];
}

export default function GrandInstallation({
  className,
  focusZone = null,
}: GrandInstallationProps) {
  const automationOpacity = getZoneOpacity(focusZone, "automation");
  const languageOpacity = getZoneOpacity(focusZone, "language");
  const civicOpacity = getZoneOpacity(focusZone, "civic");
  const geographyOpacity = getZoneOpacity(focusZone, "geography");

  return (
    <div className={clsx("relative w-full", className)} style={{ maxWidth: 780 }}>
      {/* Left + right vignette to blend into bg */}
      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          background:
            "linear-gradient(to right, #080808 0%, transparent 7%, transparent 93%, #080808 100%)",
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
          fill="#c49a52"
          style={{ animation: "gi-scan 9s linear 1.5s infinite" }}
        />

        {/* ═══ ZONE 1: Pipeline (x 0–260) ════════════════════════════════ */}
        <g opacity={automationOpacity}>
          <rect x={12} y={44} width={236} height={148} rx={18} fill="rgba(196,154,82,0.035)" />
          {/* Edges */}
          {PIPE_EDGES.map(([from, to], edgeIndex) => {
            const f = getNode(from);
            const t2 = getNode(to);
            return (
              <line
                key={`${from}-${to}`}
                x1={f.nx + NW} y1={f.ny + NH / 2}
                x2={t2.nx}     y2={t2.ny + NH / 2}
                style={{
                  stroke: "#c49a52",
                  strokeOpacity: 0.55,
                  strokeWidth: 1.25,
                  fill: "none",
                  strokeDasharray: "4 3",
                  animation: `gi-dash ${0.42 + edgeIndex * 0.05}s linear infinite`,
                }}
              />
            );
          })}

          {/* Nodes */}
          {PIPE_NODES.map((node, nodeIndex) => {
            return (
              <g
                key={node.id}
                style={{
                  animation: `gi-node ${1.8 + nodeIndex * 0.12}s ease-in-out infinite`,
                  transformOrigin: `${node.nx + NW / 2}px ${node.ny + NH / 2}px`,
                }}
              >
                <rect
                  x={node.nx} y={node.ny} width={NW} height={NH} rx={3}
                  style={{
                    fill: "rgba(20, 15, 8, 0.92)",
                    stroke: "#c49a52",
                    strokeWidth: 1,
                  }}
                />
                <text
                  x={node.nx + NW / 2} y={node.ny + NH / 2}
                  style={{
                    fontFamily: "'Geist Mono', monospace",
                    fontSize: "7px",
                    fill: "#d4b887",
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
              fontSize: "7.2px",
              fill: "#5f503a",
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
        <g opacity={languageOpacity}>
          <rect x={284} y={42} width={160} height={188} rx={18} fill="rgba(196,154,82,0.03)" />
          {TEXT_WORDS.map(word => (
            <text
              key={word.text}
              x={word.tx} y={word.ty}
              style={{
                fontFamily: "'Geist Mono', monospace",
                fontSize: "8.4px",
                fill: "#b99766",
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
              fontSize: "7.2px",
              fill: "#5f503a",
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
        <g opacity={civicOpacity}>
          <rect x={484} y={78} width={116} height={100} rx={18} fill="rgba(196,154,82,0.028)" />
          {POLICY_DOTS.map((dot, i) => (
            <circle
              key={i}
              cx={dot.x} cy={dot.y} r={2.5}
              style={{
                fill: "#c49a52",
                animation: `gi-pulse 2.6s ease-in-out ${dot.delay} infinite`,
              }}
            />
          ))}

          {/* Zone label */}
          <text
            x={544} y={272}
            style={{
              fontFamily: "'Geist Mono', monospace",
              fontSize: "7.2px",
              fill: "#5f503a",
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
        <g opacity={geographyOpacity}>
          <rect x={632} y={68} width={116} height={138} rx={18} fill="rgba(196,154,82,0.024)" />
          {URBAN_DOTS.map((dot, i) => (
            <circle
              key={i}
              cx={dot.x} cy={dot.y} r={2}
              style={{
                fill: "#c49a52",
                animation: `gi-pulse 3.4s ease-in-out ${dot.delay} infinite, gi-orbit 6.5s ease-in-out ${dot.delay} infinite`,
              }}
            />
          ))}

          {/* Zone label */}
          <text
            x={696} y={272}
            style={{
              fontFamily: "'Geist Mono', monospace",
              fontSize: "7.2px",
              fill: "#5f503a",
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
