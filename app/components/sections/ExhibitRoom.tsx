"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import clsx from "clsx";
import { usePersona, useInView } from "@/app/lib/hooks";
import type { Project } from "@/app/data/portfolio-projects";
import dynamic from "next/dynamic";
import ExhibitionLink from "../ExhibitionLink";

const SignalFlow   = dynamic(() => import("../teasers/SignalFlow"),   { ssr: false });
const TextFlow     = dynamic(() => import("../teasers/TextFlow"),     { ssr: false });
const PolicyGrid   = dynamic(() => import("../teasers/PolicyGrid"),   { ssr: false });
const UrbanDots    = dynamic(() => import("../teasers/UrbanDots"),    { ssr: false });
const NetworkGraph = dynamic(() => import("../teasers/NetworkGraph"), { ssr: false });

function Teaser({ type, hovered }: { type: Project["teaser"]; hovered: boolean }) {
  switch (type) {
    case "SignalFlow":   return <SignalFlow className="w-full h-full" />;
    case "TextFlow":     return <TextFlow   className="w-full h-full" />;
    case "PolicyGrid":   return <PolicyGrid className="w-full h-full" hovered={hovered} />;
    case "UrbanDots":    return <UrbanDots  className="w-full h-full" />;
    case "NetworkGraph": return <NetworkGraph className="w-full h-full" />;
  }
}

const WINGS: Record<string, string> = {
  "ds-radar":         "AUTOMATION WING",
  "un-speeches":      "LANGUAGE WING",
  "no-botes-tu-voto": "CIVIC GALLERY",
  "london-bible":     "GEOGRAPHY WING",
  "bjj-universe":     "NETWORK LAB",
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
  "bjj-universe":
    "Competition records become topology. Every match is a directed edge, every athlete a node — and the patterns that emerge reveal dominant hubs, bridge athletes, and isolated clusters that no leaderboard captures.",
};

const ROOM_COPY: Partial<
  Record<
    string,
    {
      threshold: string;
      roomTone: string;
      teaserLabel: string;
      teaserHeight: string;
      taglineClassName: string;
      noteClassName: string;
      curatorClassName: string;
      plaqueRoleClassName: string;
    }
  >
> = {
  "un-speeches": {
    threshold:
      "A language gallery should tighten the walls before the text begins, so this entry narrows the room and lets the rhetoric glow first.",
    roomTone: "archival rhetoric",
    teaserLabel: "Speech field",
    teaserHeight: "h-64 md:h-72",
    taglineClassName: "text-[17px] text-[#7a6e60] leading-relaxed",
    noteClassName:
      "font-['Geist_Mono',monospace] text-[10px] text-[#8a7060] tracking-wide mb-6 leading-relaxed",
    curatorClassName:
      "font-['Geist_Sans',sans-serif] text-[13px] text-[#7a6e60] leading-relaxed italic",
    plaqueRoleClassName: "text-[#8a7060]",
  },
  "no-botes-tu-voto": {
    threshold:
      "The room is spare and deliberate. The policy grid waits behind the entry — this threshold holds the question steady before the data arrives.",
    roomTone: "civic alignment",
    teaserLabel: "Policy matrix",
    teaserHeight: "h-56 md:h-64",
    taglineClassName: "",
    noteClassName: "",
    curatorClassName: "",
    plaqueRoleClassName: "",
  },
  "london-bible": {
    threshold:
      "Thirty-three boroughs compress into a single frame here. The atlas view before the data opens — city first, statistics second.",
    roomTone: "urban atlas",
    teaserLabel: "Borough grid",
    teaserHeight: "h-56 md:h-64",
    taglineClassName: "",
    noteClassName: "",
    curatorClassName: "",
    plaqueRoleClassName: "",
  },
  "bjj-universe": {
    threshold:
      "The network assembles from noise. One thousand and twenty-eight matches across twenty-six years arrive here as a single directed graph waiting to be read.",
    roomTone: "competition graph",
    teaserLabel: "ADCC network",
    teaserHeight: "h-56 md:h-64",
    taglineClassName: "",
    noteClassName: "",
    curatorClassName: "",
    plaqueRoleClassName: "",
  },
};

interface ExhibitRoomProps {
  project: Project;
  index: number;
  isActive?: boolean;
  onActive?: (projectId: string) => void;
}

const ATMOSPHERES: Record<
  string,
  { panel: string; overlay: string; plaque: string; note: string }
> = {
  "ds-radar": {
    panel: "from-[#f0ece4] via-[#ede9e1] to-[#e9e4dc]",
    overlay:
      "linear-gradient(180deg, rgba(138,101,32,0.04), transparent 35%, transparent 65%, rgba(138,101,32,0.03)), linear-gradient(90deg, rgba(26,21,16,0.035) 1px, transparent 1px), linear-gradient(rgba(26,21,16,0.025) 1px, transparent 1px)",
    plaque: "border-[#d6cfc0] bg-[#ede7db]",
    note: "border-[#8a6520]/20",
  },
  "un-speeches": {
    panel: "from-[#f0ece3] via-[#ece8e0] to-[#e8e3db]",
    overlay:
      "radial-gradient(circle at 20% 25%, rgba(138,101,32,0.055), transparent 0 18%), radial-gradient(circle at 72% 62%, rgba(26,21,16,0.04), transparent 0 14%), radial-gradient(circle at 38% 78%, rgba(138,101,32,0.03), transparent 0 12%)",
    plaque: "border-[#d6cfc0] bg-[#ede7db]",
    note: "border-[#8a6520]/16",
  },
  "no-botes-tu-voto": {
    panel: "from-[#f0ece4] via-[#ece8e0] to-[#e9e4dc]",
    overlay:
      "linear-gradient(0deg, rgba(138,101,32,0.035), transparent 40%), linear-gradient(90deg, transparent 0 8px, rgba(26,21,16,0.02) 8px 9px, transparent 9px 17px)",
    plaque: "border-[#d6cfc0] bg-[#ede7db]",
    note: "border-[#8a6520]/18",
  },
  "london-bible": {
    panel: "from-[#efebe3] via-[#ece8e0] to-[#e9e4dd]",
    overlay:
      "linear-gradient(90deg, rgba(26,21,16,0.03) 1px, transparent 1px), linear-gradient(rgba(26,21,16,0.018) 1px, transparent 1px), radial-gradient(circle at 80% 20%, rgba(138,101,32,0.04), transparent 0 18%)",
    plaque: "border-[#d6cfc0] bg-[#ede7db]",
    note: "border-[#8a6520]/16",
  },
  "bjj-universe": {
    panel: "from-[#eeebe4] via-[#ece8e0] to-[#e9e4dd]",
    overlay:
      "radial-gradient(circle at 30% 40%, rgba(138,101,32,0.05), transparent 0 20%), radial-gradient(circle at 70% 60%, rgba(138,101,32,0.04), transparent 0 16%)",
    plaque: "border-[#d6cfc0] bg-[#ede7db]",
    note: "border-[#8a6520]/18",
  },
};

export default function ExhibitRoom({ project, index, isActive = false, onActive }: ExhibitRoomProps) {
  const { persona } = usePersona();
  const { ref, inView } = useInView({ threshold: 0.06 });
  const [hovered, setHovered] = useState(false);
  const [notesOpen, setNotesOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  const reversed = index % 2 === 1;
  const note = persona === "recruiter" ? project.recruiterNote : project.engineerNote;
  const wing = WINGS[project.id] ?? "";
  const curatorNote = CURATOR_NOTES[project.id] ?? "";
  const atmosphere = ATMOSPHERES[project.id];
  const roomCopy = ROOM_COPY[project.id];

  useEffect(() => {
    if (inView) onActive?.(project.id);
  }, [inView, onActive, project.id]);

  return (
    <section
      id={`room-0${index + 1}`}
      ref={ref}
      data-room-id={project.id}
      className="relative overflow-hidden py-20 md:py-24 px-6 md:px-10"
      style={{ borderTop: "1px solid #e8e2d6" }}
    >
      <div
        aria-hidden="true"
        className={clsx(
          "absolute inset-0 bg-gradient-to-br opacity-100 transition-opacity duration-500",
          atmosphere?.panel,
          isActive ? "opacity-100" : "opacity-80"
        )}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: atmosphere?.overlay,
          backgroundSize: project.id === "london-bible" ? "34px 34px" : "18px 18px",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-[10%] bottom-0 h-[26%] opacity-[0.1]"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(26,21,16,0.035) 1px, transparent 1px), linear-gradient(rgba(26,21,16,0.03) 1px, transparent 1px)",
          backgroundSize: "40px 22px",
          clipPath: "polygon(8% 0%, 92% 0%, 100% 100%, 0% 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute left-[9%] top-[10%] h-[66%] w-px bg-gradient-to-b from-transparent via-[#c8c2b6] to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute right-[9%] top-[10%] h-[66%] w-px bg-gradient-to-b from-transparent via-[#c8c2b6] to-transparent"
      />
      <div className="relative max-w-7xl mx-auto">
        <div
          className="relative z-10 mb-12 overflow-hidden rounded-[28px] border border-[#d6cfc0] bg-[#ede7db]/86 px-5 py-5 md:px-7"
        >
          <div
            aria-hidden="true"
            className="absolute inset-x-[10%] top-0 h-full opacity-[0.08]"
            style={{
              background:
                "linear-gradient(180deg, rgba(26,21,16,0.04), transparent 18%, transparent 82%, rgba(26,21,16,0.03))",
              clipPath: "polygon(12% 0%, 88% 0%, 100% 100%, 0% 100%)",
            }}
          />
          <div className="relative flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-['Geist_Mono',monospace] text-[8px] uppercase tracking-[0.34em] text-[#8a6520]/55">
                Threshold marker
              </p>
              <p className="mt-2 max-w-xl font-['Geist_Sans',sans-serif] text-sm leading-relaxed text-[#7a6e60]">
                {roomCopy?.threshold ??
                  "A contained reveal before the room opens fully. The gallery narrows first so the exhibit arrives with a clearer sense of entry."}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 text-right md:min-w-[240px]">
              <div>
                <p className="font-['Geist_Mono',monospace] text-[8px] uppercase tracking-[0.18em] text-[#a09486]">
                  Wing
                </p>
                <p className="mt-1 font-['Geist_Mono',monospace] text-[10px] uppercase tracking-[0.14em] text-[#7a6e60]">
                  {wing}
                </p>
              </div>
              <div>
                <p className="font-['Geist_Mono',monospace] text-[8px] uppercase tracking-[0.18em] text-[#a09486]">
                  Room tone
                </p>
                <p className="mt-1 font-['Geist_Mono',monospace] text-[10px] uppercase tracking-[0.14em] text-[#7a6e60]">
                  {roomCopy?.roomTone ?? project.title.toLowerCase()}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Room plaque */}
        <motion.div
          initial={{ opacity: 0, x: -6 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="relative z-10 flex items-center gap-3 mb-14"
        >
          <span className="font-['Geist_Mono',monospace] text-[9px] tracking-[0.4em] uppercase text-[#8a6520]/50">
            ROOM {project.index}
          </span>
          <div className="h-px w-4 bg-[#8a6520]/15" />
          <span className="font-['Geist_Mono',monospace] text-[9px] tracking-[0.25em] uppercase text-[#9a8e7e]">
            {wing}
          </span>
        </motion.div>

        {/* Room body */}
        <div
          className={`flex flex-col lg:items-start lg:gap-16 ${
            reversed ? "lg:flex-row-reverse" : "lg:flex-row"
          } relative z-10`}
        >
          {/* Content column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="flex-1 max-w-xl"
          >
            <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-[#d6cfc0] bg-[#ede7db]/92 px-3 py-2">
              <span className="font-['Geist_Mono',monospace] text-[8px] uppercase tracking-[0.22em] text-[#9a8e7e]">
                Entry plaque
              </span>
              <span className="h-1 w-1 rounded-full bg-[#9a8e7e]" />
              <span className="font-['Geist_Mono',monospace] text-[8px] uppercase tracking-[0.18em] text-[#7a6e60]">
                {project.detail.year}
              </span>
            </div>
            <h2 className="font-['Geist_Sans',sans-serif] text-3xl md:text-4xl font-semibold text-[#1a1510] tracking-[-0.03em] leading-[1.08] mb-4">
              {project.title}
            </h2>

            <p
              className={clsx(
                "mb-6 font-['Geist_Sans',sans-serif] text-base leading-relaxed text-[#7a6e60]",
                roomCopy?.taglineClassName
              )}
            >
              {project.tagline}
            </p>

            <div className="h-px bg-[#e2dcd0] mb-6" />

            {/* Persona note */}
            <motion.p
              key={persona}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.25 }}
              className={clsx(
                "font-['Geist_Mono',monospace] text-[10px] text-[#7a6e60] tracking-wide mb-6 leading-relaxed",
                roomCopy?.noteClassName
              )}
            >
              {note}
            </motion.p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-8">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-['Geist_Mono',monospace] text-[9px] tracking-wider uppercase px-2.5 py-1 border border-[#d6cfc0] text-[#7a6e60] bg-[#e8e2d6] rounded-sm"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Curator's note */}
            <div className={clsx("border-l-2 pl-4 mb-8", atmosphere?.note)}>
              <p className="font-['Geist_Mono',monospace] text-[8px] tracking-[0.25em] uppercase text-[#8a6520]/40 mb-2">
                CURATOR&apos;S NOTE
              </p>
              <p
                className={clsx(
                  "font-['Geist_Sans',sans-serif] text-xs text-[#7a6e60] leading-relaxed italic",
                  roomCopy?.curatorClassName
                )}
              >
                {curatorNote}
              </p>
            </div>

            <div className="mb-8">
              <button
                type="button"
                aria-expanded={notesOpen}
                aria-controls={`${project.id}-process-notes`}
                onClick={() => setNotesOpen((open) => !open)}
                className="inline-flex items-center gap-3 font-['Geist_Mono',monospace] text-[10px] tracking-[0.18em] uppercase text-[#7a6e60] transition-colors hover:text-[#8a6520]"
              >
                <span>Process notes</span>
                <span className="text-[#9a8e7e]">{notesOpen ? "−" : "+"}</span>
              </button>

              <motion.div
                id={`${project.id}-process-notes`}
                initial={false}
                animate={
                  notesOpen
                    ? { height: "auto", opacity: 1, marginTop: 16 }
                    : { height: 0, opacity: 0, marginTop: 0 }
                }
                transition={
                  reduceMotion ? { duration: 0 } : { duration: 0.24, ease: "easeOut" }
                }
                className="overflow-hidden"
              >
                <div className="rounded-md border border-[#d6cfc0] bg-[#ede7db]/90 p-4">
                  <dl className="space-y-3">
                    <div>
                      <dt className="font-['Geist_Mono',monospace] text-[8px] tracking-[0.22em] uppercase text-[#8a6520]/55 mb-1">
                        Problem
                      </dt>
                      <dd className="font-['Geist_Sans',sans-serif] text-xs leading-relaxed text-[#7a6e60]">
                        {project.detail.problem}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-['Geist_Mono',monospace] text-[8px] tracking-[0.22em] uppercase text-[#8a6520]/55 mb-1">
                        Approach
                      </dt>
                      <dd className="font-['Geist_Sans',sans-serif] text-xs leading-relaxed text-[#7a6e60]">
                        {project.detail.approach}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-['Geist_Mono',monospace] text-[8px] tracking-[0.22em] uppercase text-[#8a6520]/55 mb-1">
                        Result
                      </dt>
                      <dd className="font-['Geist_Sans',sans-serif] text-xs leading-relaxed text-[#7a6e60]">
                        {project.detail.result}
                      </dd>
                    </div>
                  </dl>
                </div>
              </motion.div>
            </div>

            {/* CTA */}
            <ExhibitionLink
              href={project.href}
              className="inline-flex items-center gap-3 font-['Geist_Mono',monospace] text-xs tracking-[0.15em] uppercase text-[#8a6520] border border-[#8a6520]/25 rounded px-5 py-2.5 hover:border-[#8a6520]/70 hover:bg-[#8a6520]/5 transition-all duration-200 group"
            >
              <span>Enter Exhibition</span>
              <span className="transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </ExhibitionLink>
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
              className={clsx(
                "relative rounded-lg overflow-hidden transition-colors duration-200",
                atmosphere?.plaque
              )}
              style={{
                border: hovered ? "1px solid #c8c2b6" : "1px solid #d6cfc0",
                transition: "border-color 0.2s",
              }}
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-[0.08]"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(26,21,16,0.05), transparent 14%, transparent 86%, rgba(26,21,16,0.03)), linear-gradient(90deg, rgba(26,21,16,0.04) 0, transparent 8%, transparent 92%, rgba(26,21,16,0.04) 100%)",
                }}
              />
              {/* Teaser visualization */}
              <div
                className={clsx(
                  "relative flex items-center justify-center p-6",
                  roomCopy?.teaserHeight ?? "h-56 md:h-64"
                )}
              >
                {project.id === "un-speeches" ? (
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-8 top-4 h-16 rounded-full opacity-80 blur-2xl"
                    style={{
                      background:
                        "radial-gradient(circle, rgba(138,101,32,0.15) 0%, rgba(138,101,32,0) 72%)",
                    }}
                  />
                ) : null}
                <div className="w-full h-full">
                  <Teaser type={project.teaser} hovered={hovered} />
                </div>
              </div>

              {/* Exhibit plaque */}
              <div
                className="px-4 py-3 flex items-center justify-between"
                style={{ borderTop: "1px solid #e8e2d6" }}
              >
                <span className="font-['Geist_Mono',monospace] text-[8px] tracking-[0.2em] uppercase text-[#8a7060]">
                  {roomCopy?.teaserLabel ?? project.id} · {project.detail.year}
                </span>
                <span
                  className={clsx(
                    "font-['Geist_Mono',monospace] text-[8px] tracking-[0.2em] uppercase text-[#9a8e7e]",
                    roomCopy?.plaqueRoleClassName
                  )}
                >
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
