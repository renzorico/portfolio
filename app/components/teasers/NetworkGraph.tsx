"use client";

import { useEffect, useState } from "react";

// Nodes positioned in a rough force-directed layout — athlete hubs + satellites
const NODES = [
  // Hub nodes (high match count)
  { id: "h1", x: 160, y: 52,  r: 7, hub: true },
  { id: "h2", x: 280, y: 95,  r: 7, hub: true },
  { id: "h3", x: 100, y: 110, r: 6.5, hub: true },
  // Satellite nodes
  { id: "a",  x: 80,  y: 40,  r: 4, hub: false },
  { id: "b",  x: 210, y: 22,  r: 4, hub: false },
  { id: "c",  x: 310, y: 38,  r: 4, hub: false },
  { id: "d",  x: 42,  y: 80,  r: 3.5, hub: false },
  { id: "e",  x: 130, y: 72,  r: 4, hub: false },
  { id: "f",  x: 230, y: 68,  r: 3.5, hub: false },
  { id: "g",  x: 340, y: 78,  r: 4, hub: false },
  { id: "h",  x: 190, y: 125, r: 4, hub: false },
  { id: "i",  x: 60,  y: 130, r: 3.5, hub: false },
  { id: "j",  x: 320, y: 125, r: 4, hub: false },
  { id: "k",  x: 250, y: 135, r: 3.5, hub: false },
];

// Edges — directed match connections between nodes
const EDGES = [
  { from: "a", to: "h1" }, { from: "h1", to: "b" }, { from: "h1", to: "e" },
  { from: "h1", to: "f" }, { from: "b", to: "c" },  { from: "c", to: "h2" },
  { from: "f", to: "h2" }, { from: "h2", to: "g" },  { from: "h2", to: "j" },
  { from: "h2", to: "k" }, { from: "d", to: "h3" },  { from: "h3", to: "e" },
  { from: "h3", to: "i" }, { from: "h3", to: "h" },  { from: "h", to: "k" },
  { from: "e", to: "f" },  { from: "h1", to: "h2" }, { from: "h3", to: "h1" },
  { from: "j", to: "g" },  { from: "i", to: "d" },
];

// Clusters to cycle through — groups of connected nodes
const CLUSTERS = [
  { name: "HEAVYWEIGHTS", nodes: ["h1", "a", "b", "e", "f"] },
  { name: "OPEN CLASS",   nodes: ["h2", "c", "f", "g", "j", "k"] },
  { name: "SUBMISSION HUNTERS", nodes: ["h3", "d", "e", "h", "i"] },
  { name: "BRIDGE ATHLETES",    nodes: ["h1", "h2", "h3", "e", "f"] },
];

function getNode(id: string) {
  return NODES.find((n) => n.id === id)!;
}

export default function NetworkGraph({ className = "" }: { className?: string }) {
  const [activeCluster, setActiveCluster] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveCluster((i) => (i + 1) % CLUSTERS.length);
    }, 1200);
    return () => clearInterval(interval);
  }, []);

  const active = new Set(CLUSTERS[activeCluster].nodes);

  return (
    <svg
      viewBox="0 0 400 155"
      width="100%" height="100%"
      className={className}
      aria-label="BJJ Universe competition network graph"
    >
      <defs>
        <style>{`
          @keyframes netpulse { 0%,100% { opacity: 0.7 } 50% { opacity: 1 } }
          @keyframes netdash  { from { stroke-dashoffset: 16 } to { stroke-dashoffset: 0 } }
          .net-edge        { stroke: #d0c9bc; stroke-width: 1; fill: none; opacity: 0.5; transition: stroke 0.4s, opacity 0.4s; }
          .net-edge-active { stroke: #8a6520; stroke-width: 1.2; fill: none; opacity: 0.8;
            stroke-dasharray: 4 3; animation: netdash 0.6s linear infinite; }
          .net-node        { fill: #ede7db; stroke: #c8c2b6; stroke-width: 1; transition: fill 0.4s, stroke 0.4s; }
          .net-node-active { fill: #f8f4de; stroke: #8a6520; stroke-width: 1.4;
            animation: netpulse 1.2s ease-in-out infinite; }
          .net-hub         { fill: #e8e2d6; stroke: #c4bca8; stroke-width: 1.2; transition: fill 0.4s, stroke 0.4s; }
          .net-hub-active  { fill: #f8f4de; stroke: #8a6520; stroke-width: 1.6;
            animation: netpulse 1.2s ease-in-out infinite; }
        `}</style>
      </defs>

      {/* Edges */}
      {EDGES.map(({ from, to }) => {
        const f = getNode(from);
        const t = getNode(to);
        const isActive = active.has(from) && active.has(to);
        return (
          <line
            key={`${from}-${to}`}
            x1={f.x} y1={f.y} x2={t.x} y2={t.y}
            className={isActive ? "net-edge-active" : "net-edge"}
          />
        );
      })}

      {/* Nodes */}
      {NODES.map((node) => {
        const isActive = active.has(node.id);
        const cls = node.hub
          ? (isActive ? "net-hub-active" : "net-hub")
          : (isActive ? "net-node-active" : "net-node");
        return (
          <circle key={node.id} cx={node.x} cy={node.y} r={node.r} className={cls} />
        );
      })}

      {/* Cluster label */}
      <text
        x={200} y={152}
        textAnchor="middle" dominantBaseline="auto"
        style={{
          fontFamily: "'Geist Mono', 'Courier New', monospace",
          fontSize: "7px",
          fill: "#8a6520",
          letterSpacing: "0.08em",
          opacity: 0.7,
        }}
      >
        {CLUSTERS[activeCluster].name}
      </text>
    </svg>
  );
}
