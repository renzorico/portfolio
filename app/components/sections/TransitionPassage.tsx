"use client";

import { motion, useReducedMotion } from "framer-motion";

interface TransitionPassageProps {
  id?: string;
  label: string;
  title: string;
  from: string;
  to: string;
  note: string;
}

export default function TransitionPassage({
  id,
  label,
  title,
  from,
  to,
  note,
}: TransitionPassageProps) {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id={id}
      aria-label={title}
      className="relative overflow-hidden border-y border-[#0f0f0f] bg-[#070707] px-6 py-14 md:px-10 md:py-16"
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
        className="absolute inset-x-[10%] top-0 h-full"
        style={{
          background:
            "linear-gradient(180deg, rgba(240,235,224,0.025), rgba(240,235,224,0.01) 12%, transparent 12%), linear-gradient(90deg, rgba(240,235,224,0.04) 0, transparent 2%, transparent 98%, rgba(240,235,224,0.04) 100%)",
          clipPath: "polygon(6% 0%, 94% 0%, 100% 100%, 0% 100%)",
          opacity: 0.45,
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
          <span className="font-['Geist_Mono',monospace] text-[8px] uppercase tracking-[0.2em] text-[#2d2a25]">
            {from} → {to}
          </span>
        </div>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_220px] lg:items-end">
          <div>
            <h2 className="font-['Geist_Sans',sans-serif] text-2xl font-semibold tracking-[-0.03em] text-[#e6dfd2] md:text-3xl">
              {title}
            </h2>
            <p className="mt-3 max-w-2xl font-['Geist_Sans',sans-serif] text-sm leading-relaxed text-[#756a5d]">
              {note}
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, x: reduceMotion ? 0 : 10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.45 }}
            className="rounded-lg border border-[#161514] bg-[#080808]/95 px-4 py-4"
          >
            <p className="font-['Geist_Mono',monospace] text-[8px] uppercase tracking-[0.18em] text-[#3a3023]">
              Wall text
            </p>
            <p className="mt-2 font-['Geist_Sans',sans-serif] text-xs leading-relaxed text-[#665a4a]">
              Follow the sightline, then enter the next wing. The structure changes, but the collection stays consistent.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
