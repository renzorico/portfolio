"use client";

import clsx from "clsx";
import { useTheme } from "@/app/lib/hooks";

// ─── Zone 1: Pipeline (x 0–136) ──────────────────────────────────────────
const PIPE_NODES = [
  { id: "scan",  label: "SCAN",  nx: 10,  ny: 108 },
  { id: "filt",  label: "FILT",  nx: 44,  ny: 78  },
  { id: "eval",  label: "EVAL",  nx: 44,  ny: 142 },
  { id: "grade", label: "GRADE", nx: 62,  ny: 108 },
  { id: "cv",    label: "CV",    nx: 96,  ny: 76  },
  { id: "apply", label: "APPLY", nx: 96,  ny: 138 },
] as const;
const NW = 34; const NH = 16;

const PIPE_EDGES = [
  ["scan","filt"], ["scan","eval"], ["filt","grade"], ["eval","grade"],
  ["grade","cv"], ["grade","apply"],
] as const;

function getNode(id: string) {
  return PIPE_NODES.find(n => n.id === id)!;
}

// ─── Zone 2: Text field (x 150–290) ──────────────────────────────────────
const TEXT_WORDS = [
  { text: "CLIMATE",     tx: 162, ty: 90,  dur: "4.2s", del: "0s"   },
  { text: "TRADE",       tx: 210, ty: 135, dur: "5.1s", del: "0.8s" },
  { text: "SECURITY",    tx: 158, ty: 180, dur: "3.8s", del: "1.5s" },
  { text: "RIGHTS",      tx: 235, ty: 78,  dur: "4.7s", del: "2.1s" },
  { text: "DEVELOPMENT", tx: 155, ty: 145, dur: "5.5s", del: "0.4s" },
  { text: "HEALTH",      tx: 248, ty: 168, dur: "3.5s", del: "3.0s" },
  { text: "ECONOMY",     tx: 195, ty: 210, dur: "4.9s", del: "1.2s" },
  { text: "DISARMAMENT", tx: 152, ty: 228, dur: "6.0s", del: "2.5s" },
];

// ─── Zone 3: Policy grid (x 300–430) ─────────────────────────────────────
const POL_COLS = 6; const POL_ROWS = 5; const POL_GAP = 16;
const POLICY_DOTS = Array.from({ length: POL_ROWS * POL_COLS }, (_, i) => {
  const col = i % POL_COLS;
  const row = Math.floor(i / POL_COLS);
  return {
    x: 326 + col * POL_GAP,
    y: 103 + row * POL_GAP,
    delay: `${((col + row) * 0.18).toFixed(2)}s`,
  };
});

// ─── Zone 4: Urban rings (x 440–570), center at (504, 130) ──────────────
const URB_CENTER = { x: 504, y: 130 };
const URB_RINGS = [
  { r: 10, count: 7,  dotR: 2.2 },
  { r: 22, count: 13, dotR: 1.8 },
  { r: 36, count: 19, dotR: 1.4 },
];
const URBAN_RING_DOTS = URB_RINGS.flatMap((ring, ri) =>
  Array.from({ length: ring.count }, (_, i) => ({
    x: URB_CENTER.x + ring.r * Math.cos((2 * Math.PI / ring.count) * i),
    y: URB_CENTER.y + ring.r * Math.sin((2 * Math.PI / ring.count) * i),
    dotR: ring.dotR,
    delay: `${(ri * 0.5 + i * 0.12).toFixed(2)}s`,
  }))
);

// ─── Zone 5: Network graph (x 580–758) ───────────────────────────────────
const NET_NODES = [
  { x: 620, y: 100, r: 4.5, hub: true  },
  { x: 680, y: 130, r: 4.5, hub: true  },
  { x: 710, y: 88,  r: 3.5, hub: false },
  { x: 640, y: 145, r: 3,   hub: false },
  { x: 600, y: 135, r: 3,   hub: false },
  { x: 660, y: 85,  r: 3,   hub: false },
  { x: 730, y: 130, r: 3,   hub: false },
  { x: 650, y: 168, r: 3,   hub: false },
];
const NET_EDGES = [
  [0,1], [0,4], [0,5], [1,2], [1,3], [1,6], [1,7],
  [2,5], [3,4], [3,7], [5,2],
];

// ─── CSS animations (injected once) ──────────────────────────────────────
const KEYFRAMES = `
  @keyframes gi-dash { from { stroke-dashoffset: 20 } to { stroke-dashoffset: 0 } }
  @keyframes gi-bob  { 0%,100% { transform: translateY(0); opacity: 0.5 }
                       50%     { transform: translateY(-4px); opacity: 0.88 } }
  @keyframes gi-pulse { 0%,100% { opacity: 0.28; transform: scale(1) } 50% { opacity: 0.82; transform: scale(1.08) } }
  @keyframes gi-node  { 0%,100% { opacity: 0.72 } 50% { opacity: 1 } }
  @keyframes gi-scan  { 0% { transform: translateY(-4px); opacity: 0 }
                        5% { opacity: 0.06 }
                        95% { opacity: 0.06 }
                        100% { transform: translateY(284px); opacity: 0 } }
  @keyframes gi-orbit { 0%,100% { transform: translate(0px, 0px) } 50% { transform: translate(1.5px, -1.5px) } }
  @keyframes gi-net   { 0%,100% { opacity: 0.35 } 50% { opacity: 0.85 } }
`;

interface GrandInstallationProps {
  className?: string;
  focusZone?: "automation" | "language" | "civic" | "geography" | "network" | null;
}

const ZONE_OPACITY: Record<NonNullable<GrandInstallationProps["focusZone"]>, number> = {
  automation: 1,
  language: 0.46,
  civic: 0.44,
  geography: 0.42,
  network: 0.40,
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
  const networkOpacity = getZoneOpacity(focusZone, "network");
  const isDark = useTheme() === "dark";
  const nodeFill = isDark ? "rgba(17,17,17,0.92)" : "rgba(237,231,219,0.92)";

  return (
    <div className={clsx("relative w-full", className)} style={{ maxWidth: 780 }}>
      {/* Left + right vignette to blend into bg */}
      <div
        className="grand-vignette absolute inset-0 pointer-events-none z-10"
      />

      <svg
        viewBox="0 0 760 280"
        width="100%"
        className="gi-svg block"
        aria-label="Collection overview — five project visual languages in one composition"
      >
        <defs>
          <style>{KEYFRAMES}</style>
        </defs>

        {/* Scan line — barely visible, gives "data being read" feeling */}
        <rect
          x={0} y={0} width={760} height={1.5}
          fill="#8a6520"
          style={{ animation: "gi-scan 9s linear 1.5s infinite" }}
        />

        {/* ═══ ZONE 1: Pipeline (x 0–136) ════════════════════════════════ */}
        <g opacity={automationOpacity}>
          <rect x={8} y={68} width={126} height={120} rx={16} fill="rgba(196,154,82,0.035)" />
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
                  stroke: "#8a6520",
                  strokeOpacity: 0.55,
                  strokeWidth: 1.1,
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
                    fill: nodeFill,
                    stroke: "#8a6520",
                    strokeWidth: 1,
                  }}
                />
                <text
                  x={node.nx + NW / 2} y={node.ny + NH / 2}
                  style={{
                    fontFamily: "'Geist Mono', monospace",
                    fontSize: "6px",
                    fill: "#6a5a36",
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
            x={100} y={272}
            style={{
              fontFamily: "'Geist Mono', monospace",
              fontSize: "7.2px",
              fill: "#9a8e7e",
              textAnchor: "middle",
              letterSpacing: "0.22em",
            }}
          >
            AUTOMATION
          </text>
        </g>

        {/* Zone separator */}
        <line x1={143} y1={16} x2={143} y2={262} stroke="#d6cfc0" strokeWidth="1" strokeDasharray="3 5" />

        {/* ═══ ZONE 2: Text field (x 150–290) ════════════════════════════ */}
        <g opacity={languageOpacity}>
          <rect x={158} y={58} width={124} height={170} rx={16} fill="rgba(196,154,82,0.03)" />
          {TEXT_WORDS.map(word => (
            <text
              key={word.text}
              x={word.tx} y={word.ty}
              style={{
                fontFamily: "'Geist Mono', monospace",
                fontSize: "7.5px",
                fill: "#6a5a36",
                letterSpacing: "0.1em",
                animation: `gi-bob ${word.dur} ease-in-out ${word.del} infinite`,
              }}
            >
              {word.text}
            </text>
          ))}

          {/* Zone label */}
          <text
            x={220} y={272}
            style={{
              fontFamily: "'Geist Mono', monospace",
              fontSize: "7.2px",
              fill: "#9a8e7e",
              textAnchor: "middle",
              letterSpacing: "0.22em",
            }}
          >
            LANGUAGE
          </text>
        </g>

        {/* Zone separator */}
        <line x1={293} y1={16} x2={293} y2={262} stroke="#d6cfc0" strokeWidth="1" strokeDasharray="3 5" />

        {/* ═══ ZONE 3: Policy grid (x 300–430) ═══════════════════════════ */}
        <g opacity={civicOpacity}>
          <rect x={316} y={82} width={96} height={90} rx={16} fill="rgba(196,154,82,0.028)" />
          {POLICY_DOTS.map((dot, i) => (
            <circle
              key={i}
              cx={dot.x} cy={dot.y} r={2.2}
              style={{
                fill: "#8a6520",
                animation: `gi-pulse 2.6s ease-in-out ${dot.delay} infinite`,
              }}
            />
          ))}

          {/* Zone label */}
          <text
            x={365} y={272}
            style={{
              fontFamily: "'Geist Mono', monospace",
              fontSize: "7.2px",
              fill: "#9a8e7e",
              textAnchor: "middle",
              letterSpacing: "0.22em",
            }}
          >
            CIVIC
          </text>
        </g>

        {/* Zone separator */}
        <line x1={433} y1={16} x2={433} y2={262} stroke="#d6cfc0" strokeWidth="1" strokeDasharray="3 5" />

        {/* ═══ ZONE 4: Urban rings (x 440–570) ═══════════════════════════ */}
        <g opacity={geographyOpacity}>
          <rect x={448} y={72} width={106} height={126} rx={16} fill="rgba(196,154,82,0.024)" />
          {URB_RINGS.map((ring, ri) => (
            <circle
              key={`urbring-${ri}`}
              cx={URB_CENTER.x} cy={URB_CENTER.y} r={ring.r}
              fill="none" stroke="#d0c9bc" strokeWidth="0.6"
            />
          ))}
          {URBAN_RING_DOTS.map((dot, i) => (
            <circle
              key={i}
              cx={dot.x} cy={dot.y} r={dot.dotR}
              style={{
                fill: "#8a6520",
                animation: `gi-pulse 3.4s ease-in-out ${dot.delay} infinite`,
              }}
            />
          ))}

          {/* Zone label */}
          <text
            x={505} y={272}
            style={{
              fontFamily: "'Geist Mono', monospace",
              fontSize: "7.2px",
              fill: "#9a8e7e",
              textAnchor: "middle",
              letterSpacing: "0.22em",
            }}
          >
            GEOGRAPHY
          </text>
        </g>

        {/* Zone separator */}
        <line x1={573} y1={16} x2={573} y2={262} stroke="#d6cfc0" strokeWidth="1" strokeDasharray="3 5" />

        {/* ═══ ZONE 5: Network graph (x 580–758) ═════════════════════════ */}
        <g opacity={networkOpacity}>
          <rect x={596} y={72} width={148} height={120} rx={16} fill="rgba(196,154,82,0.026)" />
          {/* Edges */}
          {NET_EDGES.map(([fi, ti], ei) => {
            const f = NET_NODES[fi];
            const t = NET_NODES[ti];
            return (
              <line
                key={`ne-${ei}`}
                x1={f.x} y1={f.y} x2={t.x} y2={t.y}
                style={{
                  stroke: "#8a6520",
                  strokeOpacity: 0.4,
                  strokeWidth: 0.9,
                  fill: "none",
                  strokeDasharray: "3 3",
                  animation: `gi-dash ${0.5 + ei * 0.06}s linear infinite`,
                }}
              />
            );
          })}
          {/* Nodes */}
          {NET_NODES.map((node, ni) => (
            <circle
              key={`nn-${ni}`}
              cx={node.x} cy={node.y} r={node.r}
              style={{
                fill: node.hub ? nodeFill : (isDark ? "rgba(196,154,82,0.18)" : "rgba(138,101,32,0.2)"),
                stroke: "#8a6520",
                strokeWidth: node.hub ? 1 : 0.7,
                animation: `gi-net ${2.2 + ni * 0.2}s ease-in-out infinite`,
              }}
            />
          ))}

          {/* Zone label */}
          <text
            x={668} y={272}
            style={{
              fontFamily: "'Geist Mono', monospace",
              fontSize: "7.2px",
              fill: "#9a8e7e",
              textAnchor: "middle",
              letterSpacing: "0.22em",
            }}
          >
            NETWORK
          </text>
        </g>

        {/* Top border */}
        <line x1={0} y1={0} x2={760} y2={0} stroke="#d6cfc0" strokeWidth="1" />
        {/* Bottom border */}
        <line x1={0} y1={280} x2={760} y2={280} stroke="#d6cfc0" strokeWidth="1" />
      </svg>
    </div>
  );
}
