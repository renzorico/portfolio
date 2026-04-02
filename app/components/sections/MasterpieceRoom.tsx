"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { Project } from "@/app/data/portfolio-projects";
import { usePersona, useInView } from "@/app/lib/hooks";
import GrandInstallation from "../GrandInstallation";
import ExhibitionLink from "../ExhibitionLink";

const WING = "AUTOMATION WING";

interface MasterpieceRoomProps {
  project: Project;
  index: number;
  isActive?: boolean;
  onActive?: (projectId: string) => void;
}

export default function MasterpieceRoom({
  project,
  index,
  isActive = false,
  onActive,
}: MasterpieceRoomProps) {
  const { persona } = usePersona();
  const { ref, inView } = useInView({ threshold: 0.08 });
  const [notesOpen, setNotesOpen] = useState(false);
  const [fieldNotesOpen, setFieldNotesOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (inView) onActive?.(project.id);
  }, [inView, onActive, project.id]);

  const note = persona === "recruiter" ? project.recruiterNote : project.engineerNote;

  return (
    <section
      id={`room-0${index + 1}`}
      ref={ref}
      data-room-id={project.id}
      className="relative overflow-hidden px-6 py-20 md:px-10 md:py-24"
      style={{ borderTop: "1px solid #0e0e0e" }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_18%,rgba(196,154,82,0.09),transparent_0_18%),linear-gradient(180deg,#0d0b08_0%,#090909_55%,#070707_100%)]" />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(240,235,224,0.03) 1px, transparent 1px), linear-gradient(rgba(240,235,224,0.022) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-[9%] bottom-0 h-[28%] opacity-[0.1]"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(240,235,224,0.04) 1px, transparent 1px), linear-gradient(rgba(240,235,224,0.03) 1px, transparent 1px)",
          backgroundSize: "42px 22px",
          clipPath: "polygon(8% 0%, 92% 0%, 100% 100%, 0% 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute left-[9%] top-[9%] h-[68%] w-px bg-gradient-to-b from-transparent via-[#3a2d17] to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute right-[9%] top-[9%] h-[68%] w-px bg-gradient-to-b from-transparent via-[#3a2d17] to-transparent"
      />
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="relative mb-10 overflow-hidden rounded-[30px] border border-[#1b150f] bg-[#090909]/82 px-5 py-5 md:px-7">
          <div
            aria-hidden="true"
            className="absolute inset-x-[12%] top-0 h-full opacity-[0.08]"
            style={{
              background:
                "linear-gradient(180deg, rgba(240,235,224,0.06), transparent 18%, transparent 82%, rgba(240,235,224,0.04))",
              clipPath: "polygon(10% 0%, 90% 0%, 100% 100%, 0% 100%)",
            }}
          />
          <div className="relative grid gap-4 md:grid-cols-[minmax(0,1fr)_240px] md:items-end">
            <div>
              <p className="font-['Geist_Mono',monospace] text-[8px] uppercase tracking-[0.34em] text-[#c49a52]/55">
                Masterpiece threshold
              </p>
              <p className="mt-2 max-w-xl font-['Geist_Sans',sans-serif] text-sm leading-relaxed text-[#9e907b]">
                The hall narrows, the floor lights rise, and the central system comes into view as a single continuous piece.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 text-right">
              <div>
                <p className="font-['Geist_Mono',monospace] text-[8px] uppercase tracking-[0.18em] text-[#3a3020]">
                  Room
                </p>
                <p className="mt-1 font-['Geist_Mono',monospace] text-[10px] uppercase tracking-[0.14em] text-[#8b7b64]">
                  Main gallery
                </p>
              </div>
              <div>
                <p className="font-['Geist_Mono',monospace] text-[8px] uppercase tracking-[0.18em] text-[#3a3020]">
                  Reveal
                </p>
                <p className="mt-1 font-['Geist_Mono',monospace] text-[10px] uppercase tracking-[0.14em] text-[#8b7b64]">
                  Central piece
                </p>
              </div>
            </div>
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0, x: -6 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-10 flex items-center gap-3"
        >
          <span className="font-['Geist_Mono',monospace] text-[9px] tracking-[0.4em] uppercase text-[#c49a52]/50">
            ROOM {project.index}
          </span>
          <div className="h-px w-4 bg-[#c49a52]/15" />
          <span className="font-['Geist_Mono',monospace] text-[9px] tracking-[0.25em] uppercase text-[#2a2a2a]">
            {WING}
          </span>
          {isActive ? (
            <span className="ml-auto font-['Geist_Mono',monospace] text-[8px] tracking-[0.22em] uppercase text-[#5c4a31]">
              ON VIEW
            </span>
          ) : null}
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_320px] lg:items-start">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.1 }}
          >
            <div className="mb-6 max-w-3xl">
              <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-[#1d1711] bg-[#090909]/92 px-3 py-2">
                <span className="font-['Geist_Mono',monospace] text-[8px] uppercase tracking-[0.22em] text-[#4a3a22]">
                  Primary hall
                </span>
                <span className="h-1 w-1 rounded-full bg-[#4a3a22]" />
                <span className="font-['Geist_Mono',monospace] text-[8px] uppercase tracking-[0.18em] text-[#7d6d59]">
                  {project.detail.year}
                </span>
              </div>
              <h2 className="mb-4 font-['Geist_Sans',sans-serif] text-4xl font-semibold leading-[1.02] tracking-[-0.04em] text-[#f0ebe0] md:text-5xl">
                {project.title}
              </h2>
              <p className="mb-5 max-w-2xl font-['Geist_Sans',sans-serif] text-[17px] leading-relaxed text-[#b4a58f]">
                {project.tagline}
              </p>
              <p className="font-['Geist_Mono',monospace] text-[10px] leading-relaxed tracking-wide text-[#5a5040]">
                {note}
              </p>
            </div>

            <div className="overflow-hidden rounded-[28px] border border-[#21180d] bg-[#090909]/95 shadow-[0_0_0_1px_rgba(196,154,82,0.04),0_40px_120px_rgba(0,0,0,0.35)]">
              <div className="flex items-center justify-between border-b border-[#17120b] px-5 py-4">
                <div>
                  <p className="font-['Geist_Mono',monospace] text-[8px] tracking-[0.22em] uppercase text-[#c49a52]/55">
                    Masterpiece Room
                  </p>
                  <p className="mt-1 font-['Geist_Mono',monospace] text-[10px] tracking-[0.14em] uppercase text-[#4d3e2a]">
                    End-to-end autonomous application engine
                  </p>
                </div>
                <button
                  type="button"
                  aria-expanded={fieldNotesOpen}
                  aria-controls={`${project.id}-field-notes`}
                  onClick={() => setFieldNotesOpen((open) => !open)}
                  className="font-['Geist_Mono',monospace] text-[10px] tracking-[0.18em] uppercase text-[#8a7a63] transition-colors hover:text-[#c49a52]"
                >
                  {fieldNotesOpen ? "Hide field notes" : "Show field notes"}
                </button>
              </div>

              <div className="relative overflow-hidden px-3 py-4 md:px-5 md:py-5">
                <div
                  aria-hidden="true"
                  className="absolute inset-x-[8%] top-0 h-full opacity-[0.12]"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(240,235,224,0.08), transparent 22%, transparent 78%, rgba(240,235,224,0.04))",
                    clipPath: "polygon(12% 0%, 88% 0%, 100% 100%, 0% 100%)",
                  }}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-[10%] bottom-0 h-[22%] opacity-[0.14]"
                  style={{
                    backgroundImage:
                      "linear-gradient(90deg, rgba(240,235,224,0.04) 1px, transparent 1px), linear-gradient(rgba(240,235,224,0.03) 1px, transparent 1px)",
                    backgroundSize: "46px 24px",
                    clipPath: "polygon(8% 0%, 92% 0%, 100% 100%, 0% 100%)",
                  }}
                />
                <GrandInstallation
                  focusZone="automation"
                  className="h-[360px] w-full md:h-[440px] lg:h-[500px]"
                />
              </div>

              <motion.div
                id={`${project.id}-field-notes`}
                initial={false}
                animate={
                  fieldNotesOpen
                    ? { height: "auto", opacity: 1 }
                    : { height: 0, opacity: 0 }
                }
                transition={
                  reduceMotion ? { duration: 0 } : { duration: 0.24, ease: "easeOut" }
                }
                className="overflow-hidden border-t border-[#14110d]"
              >
                <div className="grid gap-4 px-5 py-4 md:grid-cols-3">
                  <div>
                    <p className="mb-1 font-['Geist_Mono',monospace] text-[8px] tracking-[0.22em] uppercase text-[#c49a52]/50">
                      Intake
                    </p>
                    <p className="font-['Geist_Sans',sans-serif] text-xs leading-relaxed text-[#7a6d5d]">
                      Nightly crawlers scan ATS boards and remove low-signal roles before they ever reach review.
                    </p>
                  </div>
                  <div>
                    <p className="mb-1 font-['Geist_Mono',monospace] text-[8px] tracking-[0.22em] uppercase text-[#c49a52]/50">
                      Evaluation
                    </p>
                    <p className="font-['Geist_Sans',sans-serif] text-xs leading-relaxed text-[#7a6d5d]">
                      Claude scores fit across domain, seniority, sponsorship, and stack to surface only viable applications.
                    </p>
                  </div>
                  <div>
                    <p className="mb-1 font-['Geist_Mono',monospace] text-[8px] tracking-[0.22em] uppercase text-[#c49a52]/50">
                      Execution
                    </p>
                    <p className="font-['Geist_Sans',sans-serif] text-xs leading-relaxed text-[#7a6d5d]">
                      High-grade roles trigger tailored CV generation and application drafting with a portable TSV state layer.
                    </p>
                  </div>
                  <div>
                    <p className="mb-1 font-['Geist_Mono',monospace] text-[8px] tracking-[0.22em] uppercase text-[#c49a52]/50">
                      Trigger
                    </p>
                    <p className="font-['Geist_Sans',sans-serif] text-xs leading-relaxed text-[#7a6d5d]">
                      Built to remove repetitive job-search triage and reserve human judgment for genuinely strong opportunities.
                    </p>
                  </div>
                  <div>
                    <p className="mb-1 font-['Geist_Mono',monospace] text-[8px] tracking-[0.22em] uppercase text-[#c49a52]/50">
                      Constraint
                    </p>
                    <p className="font-['Geist_Sans',sans-serif] text-xs leading-relaxed text-[#7a6d5d]">
                      Needed to stay cheap, inspectable, and resilient, so the orchestration logic lives in Python with flat-file state.
                    </p>
                  </div>
                  <div>
                    <p className="mb-1 font-['Geist_Mono',monospace] text-[8px] tracking-[0.22em] uppercase text-[#c49a52]/50">
                      Outcome
                    </p>
                    <p className="font-['Geist_Sans',sans-serif] text-xs leading-relaxed text-[#7a6d5d]">
                      The installation now reads like a finished artifact rather than a teaser card, which is what this room needed.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          <motion.aside
            initial={{ opacity: 0, y: 18 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.18 }}
            className="space-y-5"
          >
            <div className="rounded-lg border border-[#17120d] bg-[#0a0a0a]/95 p-5">
              <p className="mb-2 font-['Geist_Mono',monospace] text-[8px] tracking-[0.24em] uppercase text-[#c49a52]/50">
                Exhibit details
              </p>
              <dl className="space-y-3">
                <div>
                  <dt className="font-['Geist_Mono',monospace] text-[8px] tracking-[0.18em] uppercase text-[#3a3020]">
                    Year
                  </dt>
                  <dd className="font-['Geist_Sans',sans-serif] text-sm text-[#d5c9b6]">
                    {project.detail.year}
                  </dd>
                </div>
                <div>
                  <dt className="font-['Geist_Mono',monospace] text-[8px] tracking-[0.18em] uppercase text-[#3a3020]">
                    Role
                  </dt>
                  <dd className="font-['Geist_Sans',sans-serif] text-sm text-[#d5c9b6]">
                    {project.detail.role}
                  </dd>
                </div>
                <div>
                  <dt className="font-['Geist_Mono',monospace] text-[8px] tracking-[0.18em] uppercase text-[#3a3020]">
                    Tags
                  </dt>
                  <dd className="flex flex-wrap gap-2 pt-1">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-sm border border-[#1c1710] bg-[#090909] px-2.5 py-1 font-['Geist_Mono',monospace] text-[9px] uppercase tracking-wider text-[#7b6b55]"
                      >
                        {tag}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="rounded-lg border border-[#171717] bg-[#0a0a0a]/90 p-5">
              <button
                type="button"
                aria-expanded={notesOpen}
                aria-controls={`${project.id}-process-notes`}
                onClick={() => setNotesOpen((open) => !open)}
                className="inline-flex items-center gap-3 font-['Geist_Mono',monospace] text-[10px] tracking-[0.18em] uppercase text-[#8a7a63] transition-colors hover:text-[#c49a52]"
              >
                <span>Process notes</span>
                <span className="text-[#4a4030]">{notesOpen ? "−" : "+"}</span>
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
                <dl className="space-y-3">
                  <div>
                    <dt className="mb-1 font-['Geist_Mono',monospace] text-[8px] tracking-[0.22em] uppercase text-[#c49a52]/55">
                      Problem
                    </dt>
                    <dd className="font-['Geist_Sans',sans-serif] text-xs leading-relaxed text-[#6f6556]">
                      {project.detail.problem}
                    </dd>
                  </div>
                  <div>
                    <dt className="mb-1 font-['Geist_Mono',monospace] text-[8px] tracking-[0.22em] uppercase text-[#c49a52]/55">
                      Approach
                    </dt>
                    <dd className="font-['Geist_Sans',sans-serif] text-xs leading-relaxed text-[#6f6556]">
                      {project.detail.approach}
                    </dd>
                  </div>
                  <div>
                    <dt className="mb-1 font-['Geist_Mono',monospace] text-[8px] tracking-[0.22em] uppercase text-[#c49a52]/55">
                      Result
                    </dt>
                    <dd className="font-['Geist_Sans',sans-serif] text-xs leading-relaxed text-[#6f6556]">
                      {project.detail.result}
                    </dd>
                  </div>
                </dl>
              </motion.div>
            </div>

            <ExhibitionLink
              href={project.href}
              className="inline-flex items-center gap-3 rounded border border-[#c49a52]/25 px-5 py-2.5 font-['Geist_Mono',monospace] text-xs uppercase tracking-[0.15em] text-[#c49a52] transition-all duration-200 hover:border-[#c49a52]/70 hover:bg-[#c49a52]/5"
            >
              <span>Enter Exhibition</span>
              <span>→</span>
            </ExhibitionLink>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
