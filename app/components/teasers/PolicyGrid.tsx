"use client";

import { motion } from "framer-motion";

const PARTIES  = ["PP", "PSOE", "VOX", "SUMAR", "PNV"];
const POLICIES = ["Economy", "Climate", "Housing", "Immigration", "Rights", "EU"];

// 0=misalign, 1=neutral, 2=partial, 3=strong
const MATRIX: number[][] = [
  [2, 3, 0, 1, 2, 3],
  [2, 2, 2, 2, 3, 3],
  [3, 0, 1, 0, 0, 1],
  [1, 3, 3, 3, 3, 2],
  [2, 2, 2, 2, 2, 3],
];

const DOT_COLOR:   Record<number, string> = { 0:"#4a1a1a", 1:"#2a2a2a", 2:"#4a3010", 3:"#c49a52" };
const DOT_STROKE:  Record<number, string> = { 0:"#6a2a2a", 1:"#3a3a3a", 2:"#7a5e2a", 3:"#d4aa62" };

export default function PolicyGrid({
  className = "",
  hovered = false,
}: {
  className?: string;
  hovered?: boolean;
}) {
  const DOT_R = 8; const GAP = 22; const LABEL_W = 58; const PAD = 12;
  const W = LABEL_W + PAD + PARTIES.length * GAP;
  const H = PAD + POLICIES.length * GAP + 20;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      width="100%" height="100%"
      className={className}
      aria-label="Policy alignment grid"
    >
      <defs>
        <style>{`
          .grid-label { font-family:'Geist Mono','Courier New',monospace; font-size:6.5px; fill:#8a8070; letter-spacing:0.04em; }
          .col-label  { font-family:'Geist Mono','Courier New',monospace; font-size:6px;   fill:#5a5040; letter-spacing:0.04em; text-anchor:middle; }
        `}</style>
      </defs>

      {PARTIES.map((party, ci) => (
        <text key={party} x={LABEL_W + PAD + ci * GAP + DOT_R} y={PAD + 4} className="col-label">
          {party}
        </text>
      ))}

      {POLICIES.map((policy, ri) => (
        <g key={policy}>
          <text x={0} y={PAD + 22 + ri * GAP + 3} className="grid-label" dominantBaseline="middle">
            {policy}
          </text>
          {PARTIES.map((_, ci) => {
            const val = MATRIX[ci][ri];
            const cx  = LABEL_W + PAD + ci * GAP + DOT_R;
            const cy  = PAD + 22 + ri * GAP;
            return (
              <motion.circle
                key={`${ri}-${ci}`}
                cx={cx} cy={cy} r={DOT_R - 2}
                fill={DOT_COLOR[val]} stroke={DOT_STROKE[val]} strokeWidth={0.8}
                initial={{ scale: 0, opacity: 0 }}
                animate={hovered ? { scale: 1, opacity: 1 } : { scale: 0.6, opacity: 0.5 }}
                transition={{ delay: (ri * PARTIES.length + ci) * 0.04, duration: 0.3, ease: "easeOut" }}
                style={{ transformOrigin: `${cx}px ${cy}px` }}
              />
            );
          })}
        </g>
      ))}
    </svg>
  );
}
