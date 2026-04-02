"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { usePersona, useInView } from "@/app/lib/hooks";
import type { Project } from "@/app/data/portfolio-projects";
import dynamic from "next/dynamic";

const SignalFlow = dynamic(() => import("../teasers/SignalFlow"), { ssr: false });
const TextFlow   = dynamic(() => import("../teasers/TextFlow"),   { ssr: false });
const PolicyGrid = dynamic(() => import("../teasers/PolicyGrid"), { ssr: false });
const UrbanDots  = dynamic(() => import("../teasers/UrbanDots"),  { ssr: false });

function Teaser({ type, hovered }: { type: Project["teaser"]; hovered: boolean }) {
  switch (type) {
    case "SignalFlow": return <SignalFlow className="w-full h-full" />;
    case "TextFlow":   return <TextFlow   className="w-full h-full" />;
    case "PolicyGrid": return <PolicyGrid className="w-full h-full" hovered={hovered} />;
    case "UrbanDots":  return <UrbanDots  className="w-full h-full" />;
  }
}

const WINGS: Record<string, string> = {
  "ds-radar":         "AUTOMATION WING",
  "un-speeches":      "LANGUAGE WING",
  "no-botes-tu-voto": "CIVIC WING",
  "london-bible":     "GEOGRAPHY WING",
};

const CURATOR_NOTES: Record<string, string> = {
  "ds-radar":
    "This piece asks: what if the tedium of job searching could be systematically eliminated? The pipeline answers by treating every posting as a signal to be filtered, scored, and acted upon — with no human in the loop until the final step.",
  "un-speeches":
    "Seventy years of diplomatic language, compressed into patterns. The work reveals that geopolitics doesn't change overnight — it shifts in decades, one speech at a time. The Cold War has a linguistic fingerprint. So does 2001.",
  "no-botes-tu-voto":
    "Built in the weeks before the 2023 Spanish election. The question wasn't who to vote for — it was whether voters could see past the noise of party tribalism to the actual policy positions beneath.",
  "london-bible":
    "Fifteen open datasets. Thirty-three boroughs. One interface. The project argues that moving to a city shouldn't require reading a dozen government spreadsheets — it should feel like opening a guidebook.",
};

interface ExhibitRoomProps {
  project: Project;
  index: number;
}

export default function ExhibitRoom({ project, index }: ExhibitRoomProps) {
  const { persona } = usePersona();
  const { ref, inView } = useInView({ threshold: 0.06 });
  const [hovered, setHovered] = useState(false);

  const reversed = index % 2 === 1;
  const note = persona === "recruiter" ? project.recruiterNote : project.engineerNote;
  const wing = WINGS[project.id] ?? "";
  const curatorNote = CURATOR_NOTES[project.id] ?? "";

  return (
    <section
      id={`room-0${index + 1}`}
      ref={ref}
      className="py-20 md:py-24 px-6 md:px-10"
      style={{ borderTop: "1px solid #0e0e0e" }}
    >
      <div className="max-w-7xl mx-auto">

        {/* Room plaque */}
        <motion.div
          initial={{ opacity: 0, x: -6 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-14"
        >
          <span className="font-['Geist_Mono',monospace] text-[9px] tracking-[0.4em] uppercase text-[#c49a52]/50">
            ROOM {project.index}
          </span>
          <div className="h-px w-4 bg-[#c49a52]/15" />
          <span className="font-['Geist_Mono',monospace] text-[9px] tracking-[0.25em] uppercase text-[#2a2a2a]">
            {wing}
          </span>
        </motion.div>

        {/* Room body */}
        <div
          className={`flex flex-col lg:items-start lg:gap-16 ${
            reversed ? "lg:flex-row-reverse" : "lg:flex-row"
          }`}
        >
          {/* Content column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="flex-1 max-w-xl"
          >
            <h2 className="font-['Geist_Sans',sans-serif] text-3xl md:text-4xl font-semibold text-[#f0ebe0] tracking-[-0.03em] leading-[1.08] mb-4">
              {project.title}
            </h2>

            <p className="font-['Geist_Sans',sans-serif] text-base text-[#8a8070] leading-relaxed mb-6">
              {project.tagline}
            </p>

            <div className="h-px bg-[#181818] mb-6" />

            {/* Persona note */}
            <motion.p
              key={persona}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.25 }}
              className="font-['Geist_Mono',monospace] text-[10px] text-[#5a5040] tracking-wide mb-6 leading-relaxed"
            >
              {note}
            </motion.p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-8">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-['Geist_Mono',monospace] text-[9px] tracking-wider uppercase px-2.5 py-1 border border-[#1a1a1a] text-[#4a4030] bg-[#090909] rounded-sm"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Curator's note */}
            <div className="border-l-2 border-[#c49a52]/15 pl-4 mb-8">
              <p className="font-['Geist_Mono',monospace] text-[8px] tracking-[0.25em] uppercase text-[#c49a52]/40 mb-2">
                CURATOR&apos;S NOTE
              </p>
              <p className="font-['Geist_Sans',sans-serif] text-xs text-[#4a4030] leading-relaxed italic">
                {curatorNote}
              </p>
            </div>

            {/* CTA */}
            <Link
              href={project.href}
              className="inline-flex items-center gap-3 font-['Geist_Mono',monospace] text-xs tracking-[0.15em] uppercase text-[#c49a52] border border-[#c49a52]/25 rounded px-5 py-2.5 hover:border-[#c49a52]/70 hover:bg-[#c49a52]/5 transition-all duration-200 group"
            >
              <span>Enter Exhibition</span>
              <span className="transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </motion.div>

          {/* Teaser column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.65, delay: 0.18 }}
            className="flex-1 max-w-lg w-full mt-10 lg:mt-0"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
          >
            <div
              className="rounded-lg overflow-hidden"
              style={{
                border: hovered ? "1px solid #2a2a2a" : "1px solid #181818",
                background: "#090909",
                transition: "border-color 0.2s",
              }}
            >
              {/* Teaser visualization */}
              <div className="h-56 md:h-64 flex items-center justify-center p-6 relative">
                <div className="w-full h-full">
                  <Teaser type={project.teaser} hovered={hovered} />
                </div>
              </div>

              {/* Exhibit plaque */}
              <div
                className="px-4 py-3 flex items-center justify-between"
                style={{ borderTop: "1px solid #131313" }}
              >
                <span className="font-['Geist_Mono',monospace] text-[8px] tracking-[0.2em] uppercase text-[#222222]">
                  {project.id} · {project.detail.year}
                </span>
                <span className="font-['Geist_Mono',monospace] text-[8px] tracking-[0.2em] uppercase text-[#222222]">
                  {project.detail.role}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
