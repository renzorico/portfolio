"use client";

import { usePersona } from "@/app/lib/hooks";
import clsx from "clsx";

export default function PersonaToggle() {
  const { persona, setPersona } = usePersona();

  return (
    <div
      className="flex items-center gap-0 rounded-full border border-[#d6cfc0] bg-[#ede7db] p-0.5"
      role="group"
      aria-label="View mode"
    >
      <button
        onClick={() => setPersona("recruiter")}
        className={clsx(
          "rounded-full px-3 py-1 text-[10px] tracking-widest uppercase transition-all duration-200",
          "font-['Geist_Mono',monospace]",
          persona === "recruiter"
            ? "bg-[#8a6520] text-[#f4efe7] font-semibold"
            : "text-[#8a7060] hover:text-[#5a4a38]"
        )}
      >
        Recruiter
      </button>
      <button
        onClick={() => setPersona("engineer")}
        className={clsx(
          "rounded-full px-3 py-1 text-[10px] tracking-widest uppercase transition-all duration-200",
          "font-['Geist_Mono',monospace]",
          persona === "engineer"
            ? "bg-[#8a6520] text-[#f4efe7] font-semibold"
            : "text-[#8a7060] hover:text-[#5a4a38]"
        )}
      >
        Engineer
      </button>
    </div>
  );
}
