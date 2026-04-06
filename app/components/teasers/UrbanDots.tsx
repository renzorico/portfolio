"use client";

import { useEffect, useRef, useState } from "react";

const CX = 80; const CY = 62;

const RINGS = [
  { label: "CITY CORE",  r: 14, count: 8,  dotR: 2.5 },
  { label: "INNER RING", r: 28, count: 14, dotR: 2.0 },
  { label: "MID RING",   r: 44, count: 20, dotR: 1.6 },
  { label: "OUTER RING", r: 62, count: 28, dotR: 1.3 },
];

const RING_DOTS = RINGS.map((ring) =>
  Array.from({ length: ring.count }, (_, i) => {
    const angle = (2 * Math.PI / ring.count) * i - Math.PI / 2;
    return {
      x: CX + ring.r * Math.cos(angle),
      y: CY + ring.r * Math.sin(angle),
    };
  })
);

export default function UrbanDots({ className = "" }: { className?: string }) {
  const [activeRing, setActiveRing] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setActiveRing((i) => (i + 1) % RINGS.length);
    }, 1400);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, []);

  return (
    <svg
      viewBox="0 0 160 130"
      width="100%" height="100%"
      className={className}
      aria-label="London density ring map"
    >
      {/* Ring outlines */}
      {RINGS.map((ring, ri) => (
        <circle
          key={`ring-${ri}`}
          cx={CX} cy={CY} r={ring.r}
          fill="none"
          stroke={ri === activeRing ? "#2a2218" : "#141414"}
          strokeWidth={0.6}
        />
      ))}

      {/* Dots */}
      {RINGS.map((ring, ri) =>
        RING_DOTS[ri].map((dot, di) => (
          <circle
            key={`${ri}-${di}`}
            cx={dot.x} cy={dot.y}
            r={ring.dotR}
            fill={ri === activeRing ? "#c49a52" : "#1e1e1e"}
            opacity={ri === activeRing ? 0.9 : 0.4}
            style={{ transition: "fill 0.4s ease, opacity 0.4s ease" }}
          />
        ))
      )}

      {/* Label */}
      <text
        x={CX} y={118}
        textAnchor="middle" dominantBaseline="auto"
        style={{
          fontFamily: "'Geist Mono','Courier New',monospace",
          fontSize: "7px",
          fill: "#c49a52",
          letterSpacing: "0.08em",
          opacity: 0.7,
        }}
      >
        {RINGS[activeRing].label}
      </text>
    </svg>
  );
}
