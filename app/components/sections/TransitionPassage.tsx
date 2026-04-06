"use client";

import { motion, useReducedMotion } from "framer-motion";

interface TransitionPassageProps {
  id?: string;
  label: string;
  title: string;
  from: string;
  to: string;
  note: string;
  direction?: string;
}

export default function TransitionPassage({
  id,
  label,
  title,
  from,
  to,
  note,
  direction = "Follow the lit frame into the next room.",
}: TransitionPassageProps) {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id={id}
      aria-label={title}
      className="relative overflow-hidden border-y border-[#0f0f0f] bg-[#060606] px-6 py-12 md:px-10 md:py-14"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(240,235,224,0.02) 0%, transparent 28%, transparent 72%, rgba(196,154,82,0.025) 100%), radial-gradient(circle at 50% 50%, rgba(196,154,82,0.05), transparent 0 42%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-[16%] top-0 h-full"
        style={{
          background:
            "linear-gradient(180deg, rgba(240,235,224,0.02), rgba(240,235,224,0.005) 18%, transparent 18%), linear-gradient(90deg, rgba(240,235,224,0.04) 0, transparent 2%, transparent 98%, rgba(240,235,224,0.04) 100%)",
          clipPath: "polygon(10% 0%, 90% 0%, 100% 100%, 0% 100%)",
          opacity: 0.5,
        }}
      />
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 h-[90px] w-[180px] -translate-x-1/2 -translate-y-1/2 rounded-[28px] border border-[#2c2418]"
        style={{
          boxShadow: "0 0 60px rgba(196,154,82,0.08), inset 0 0 40px rgba(240,235,224,0.02)",
        }}
      />
      <div className="relative mx-auto max-w-5xl">
        <div className="mb-5 flex items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="h-px w-8 bg-[#c49a52]/20" />
            <span className="font-['Geist_Mono',monospace] text-[8px] uppercase tracking-[0.32em] text-[#5a4a35]">
              {label}
            </span>
          </div>
          <span className="font-['Geist_Mono',monospace] text-[8px] uppercase tracking-[0.2em] text-[#38342d]">
            {from} → {to}
          </span>
        </div>

        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_200px] lg:items-end">
          <div>
            <h2 className="font-['Geist_Sans',sans-serif] text-xl font-semibold tracking-[-0.03em] text-[#e6dfd2] md:text-2xl">
              {title}
            </h2>
            <p className="mt-2 max-w-xl font-['Geist_Sans',sans-serif] text-sm leading-relaxed text-[#7d7366]">
              {note}
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, x: reduceMotion ? 0 : 10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.45 }}
            className="rounded-lg border border-[#161514] bg-[#080808]/95 px-4 py-3"
          >
            <p className="font-['Geist_Mono',monospace] text-[8px] uppercase tracking-[0.18em] text-[#4a3f30]">
              Direction
            </p>
            <p className="mt-2 font-['Geist_Sans',sans-serif] text-xs leading-relaxed text-[#6f6354]">
              {direction}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
