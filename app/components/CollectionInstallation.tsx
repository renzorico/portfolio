"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";

const SignalFlow   = dynamic(() => import("./teasers/SignalFlow"),   { ssr: false });
const TextFlow     = dynamic(() => import("./teasers/TextFlow"),     { ssr: false });
const PolicyGrid   = dynamic(() => import("./teasers/PolicyGrid"),   { ssr: false });
const UrbanDots    = dynamic(() => import("./teasers/UrbanDots"),    { ssr: false });
const NetworkGraph = dynamic(() => import("./teasers/NetworkGraph"), { ssr: false });

const EXHIBITS = [
  { id: "ds-radar",         label: "01 · DS-RADAR",          Comp: SignalFlow    },
  { id: "un-speeches",      label: "02 · UN SPEECHES",       Comp: TextFlow      },
  { id: "no-botes-tu-voto", label: "03 · NO BOTES TU VOTO",  Comp: PolicyGrid    },
  { id: "london-bible",     label: "04 · THE LONDON BIBLE",  Comp: UrbanDots     },
  { id: "bjj-universe",     label: "05 · BJJ UNIVERSE",      Comp: NetworkGraph  },
];

export default function CollectionInstallation() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((i) => (i + 1) % EXHIBITS.length);
    }, 2600);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full max-w-[500px] mx-auto">
      {/* Vitrine header */}
      <div className="flex items-center justify-between mb-2.5">
        <span className="font-['Geist_Mono',monospace] text-[9px] tracking-[0.3em] uppercase text-[#3a3020]">
          COLLECTION OVERVIEW — 5 EXHIBITS
        </span>
        <div className="flex gap-1.5">
          {EXHIBITS.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              aria-label={`View exhibit ${i + 1}`}
              className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${
                i === active ? "bg-[#c49a52]" : "bg-[#222222]"
              }`}
            />
          ))}
        </div>
      </div>

      {/* 2×2 vitrine grid */}
      <div
        className="grid grid-cols-2 rounded-lg overflow-hidden"
        style={{ border: "1px solid #1e1e1e" }}
      >
        {EXHIBITS.map(({ id, label, Comp }, i) => {
          const isActive = i === active;
          const isLast = i === EXHIBITS.length - 1;
          const isOdd = EXHIBITS.length % 2 !== 0;
          const spansFullRow = isOdd && isLast;
          const borderRight = !spansFullRow && i % 2 === 0 ? "1px solid #1e1e1e" : undefined;
          const borderBottom = i < EXHIBITS.length - (spansFullRow ? 1 : 2) ? "1px solid #1e1e1e" : undefined;

          return (
            <button
              key={id}
              onClick={() => setActive(i)}
              className={`relative flex items-center justify-center p-3 text-left transition-colors duration-500 ${spansFullRow ? "col-span-2 h-16" : "h-28"}`}
              style={{
                background: isActive ? "#0d0900" : "#080808",
                borderRight,
                borderBottom,
              }}
            >
              <div
                className="w-full h-full transition-opacity duration-500 pointer-events-none"
                style={{ opacity: isActive ? 1 : 0.22 }}
              >
                <Comp className="w-full h-full" />
              </div>
              <div className="absolute bottom-2 left-2.5 right-2.5">
                <span
                  className="font-['Geist_Mono',monospace] text-[8px] tracking-wider uppercase transition-colors duration-300"
                  style={{ color: isActive ? "#c49a52" : "#252525" }}
                >
                  {label}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Museum display label */}
      <div className="flex items-center gap-2 mt-2.5">
        <div className="h-px flex-1 bg-[#141414]" />
        <span className="font-['Geist_Mono',monospace] text-[8px] tracking-[0.25em] uppercase text-[#1e1e1e]">
          PERMANENT COLLECTION
        </span>
        <div className="h-px flex-1 bg-[#141414]" />
      </div>
    </div>
  );
}
