"use client";

import type { ComponentType } from "react";
import dynamic from "next/dynamic";

const SignalFlow   = dynamic(() => import("./teasers/SignalFlow"),   { ssr: false });
const TextFlow     = dynamic(() => import("./teasers/TextFlow"),     { ssr: false });
const PolicyGrid   = dynamic(() => import("./teasers/PolicyGrid"),   { ssr: false });
const UrbanDots    = dynamic(() => import("./teasers/UrbanDots"),    { ssr: false });
const NetworkGraph = dynamic(() => import("./teasers/NetworkGraph"), { ssr: false });

type StationComp = ComponentType<{ className?: string }>;

const STATIONS: { label: string; Comp: StationComp }[] = [
  { label: "01 · AUTOMATION", Comp: SignalFlow   },
  { label: "02 · LANGUAGE",   Comp: TextFlow     },
  { label: "03 · CIVIC",      Comp: PolicyGrid   },
  { label: "04 · GEOGRAPHY",  Comp: UrbanDots    },
  { label: "05 · NETWORK",    Comp: NetworkGraph },
];

function Station({
  Comp,
  label,
  diagramHeight,
}: {
  Comp: StationComp;
  label: string;
  diagramHeight: number;
}) {
  return (
    <div
      className="rounded-sm overflow-hidden bg-[#070707]"
      style={{ border: "1px solid #161616" }}
    >
      <div className="p-2 overflow-hidden" style={{ height: diagramHeight }}>
        <Comp className="w-full h-full" />
      </div>
      <div
        className="px-3 py-1.5"
        style={{ borderTop: "1px solid #101010" }}
      >
        <span
          style={{
            fontFamily: "'Geist Mono', monospace",
            fontSize: "7px",
            letterSpacing: "0.22em",
            color: "#2a2a2a",
            textTransform: "uppercase",
          }}
        >
          {label}
        </span>
      </div>
    </div>
  );
}

export default function EntranceStations() {
  return (
    <div className="flex flex-col gap-2.5">
      {/* Top row: 3 stations */}
      <div className="grid grid-cols-3 gap-2.5">
        {STATIONS.slice(0, 3).map(({ label, Comp }) => (
          <Station key={label} Comp={Comp} label={label} diagramHeight={88} />
        ))}
      </div>
      {/* Bottom row: 2 wider stations */}
      <div className="grid grid-cols-2 gap-2.5">
        {STATIONS.slice(3).map(({ label, Comp }) => (
          <Station key={label} Comp={Comp} label={label} diagramHeight={80} />
        ))}
      </div>
    </div>
  );
}
