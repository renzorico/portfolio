"use client";

import { useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useInView } from "@/app/lib/hooks";
import { projects } from "@/app/data/portfolio-projects";

const LINKS = [
  { label: "GitHub",   href: "https://github.com/renzorico",       external: true },
  { label: "LinkedIn", href: "https://linkedin.com/in/renzorico",  external: true },
  { label: "Email",    href: "mailto:renzo.rico@proton.me",         external: false },
];

interface CuratorsOfficeProps {
  isActive?: boolean;
  onActive?: () => void;
}

export default function CuratorsOffice({
  isActive = false,
  onActive,
}: CuratorsOfficeProps) {
  const { ref, inView } = useInView({ threshold: 0.08 });

  useEffect(() => {
    if (inView) onActive?.();
  }, [inView, onActive]);

  return (
    <section
      id="curators-office"
      ref={ref}
      className="relative overflow-hidden py-24 px-6 md:px-10 bg-[#f4efe7]"
      style={{ borderTop: "1px solid #e8e2d6" }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(138,101,32,0.02), transparent 28%, transparent 72%, rgba(26,21,16,0.01)), radial-gradient(circle at 84% 18%, rgba(138,101,32,0.03), transparent 0 20%)",
          opacity: isActive ? 1 : 0.76,
          transition: "opacity 220ms ease",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-[12%] bottom-0 h-[28%] opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(26,21,16,0.04) 1px, transparent 1px), linear-gradient(rgba(26,21,16,0.04) 1px, transparent 1px)",
          backgroundSize: "44px 22px",
          clipPath: "polygon(12% 0%, 88% 0%, 100% 100%, 0% 100%)",
        }}
      />
      <div className="max-w-7xl mx-auto">

        {/* Section plaque */}
        <motion.div
          initial={{ opacity: 0, x: -6 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-16"
        >
          <span className="font-['Geist_Mono',monospace] text-[9px] tracking-[0.4em] uppercase text-[#8a6520]/60">
            CLOSING WING
          </span>
          <div className="h-px w-4 bg-[#8a6520]/20" />
          <span className="font-['Geist_Mono',monospace] text-[9px] tracking-[0.25em] uppercase text-[#b8b0a2]">
            CURATOR&apos;S OFFICE
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20">

          {/* Left: Curator profile */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h2 className="font-['Geist_Sans',sans-serif] text-2xl font-semibold text-[#1a1510] tracking-[-0.03em] mb-2">
              Renzo Rico
            </h2>
            <p className="font-['Geist_Mono',monospace] text-[10px] tracking-widest uppercase text-[#9a8e7e] mb-6">
              Data Scientist · London, UK
            </p>

            <div className="h-px bg-[#e2dcd0] mb-6" />

            <p className="font-['Geist_Sans',sans-serif] text-sm text-[#7a6e60] leading-relaxed mb-8">
              My work spans NLP analysis, agent automation, civic technology, network
              analytics, and open-data exploration. I&apos;m interested in the gap between raw data and
              useful systems — and in building the tools that close it.
            </p>

            {/* Contact links */}
            <div className="flex flex-col gap-3">
              {LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  className="flex items-center gap-3 group w-fit"
                >
                  <div className="h-px w-3 bg-[#d6cfc0] transition-all duration-200 group-hover:w-5 group-hover:bg-[#8a6520]/40" />
                  <span className="font-['Geist_Mono',monospace] text-xs tracking-[0.15em] uppercase text-[#8a7060] group-hover:text-[#5a4a38] transition-colors duration-200">
                    {link.label}
                    {link.external && " ↗"}
                  </span>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right: Collection index + desk note */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="font-['Geist_Mono',monospace] text-[9px] tracking-[0.3em] uppercase text-[#b8b0a2] mb-5">
              COLLECTION INDEX
            </p>

            <div className="space-y-0">
              {projects.map((project) => (
                <Link
                  key={project.id}
                  href={project.href}
                  className="flex items-center gap-4 py-3.5 group transition-colors duration-200"
                  style={{ borderBottom: "1px solid #e8e2d6" }}
                >
                  <span className="font-['Geist_Mono',monospace] text-[9px] text-[#c4bdb0] tracking-widest w-4 flex-shrink-0">
                    {project.index}
                  </span>
                  <span className="font-['Geist_Mono',monospace] text-xs text-[#8a7060] group-hover:text-[#5a4a38] flex-1 tracking-wide transition-colors duration-200">
                    {project.title}
                  </span>
                  <span className="font-['Geist_Mono',monospace] text-[9px] text-[#b8b0a2] tracking-wider flex-shrink-0">
                    {project.detail.year}
                  </span>
                  <span className="font-['Geist_Mono',monospace] text-[10px] text-[#c4bdb0] group-hover:text-[#8a6520] transition-colors duration-200 flex-shrink-0">
                    →
                  </span>
                </Link>
              ))}
            </div>

            {/* On the desk */}
            <div
              className="mt-8 p-5 rounded-sm bg-[#ede7db]"
              style={{ border: "1px solid #d6cfc0" }}
            >
              <p className="font-['Geist_Mono',monospace] text-[8px] tracking-[0.25em] uppercase text-[#b8b0a2] mb-2.5">
                ON THE DESK
              </p>
              <p className="font-['Geist_Sans',sans-serif] text-xs text-[#7a6e60] leading-relaxed">
                Extending BJJ Universe into a full graph analytics platform — centrality metrics, rivalry timelines, community detection. Next exhibit in progress.
              </p>
            </div>

            {/* Bottom mark */}
            <div className="flex items-center gap-3 mt-10">
              <div className="h-px w-5 bg-[#8a6520]/20" />
              <span className="font-['Geist_Mono',monospace] text-[8px] tracking-[0.3em] uppercase text-[#c4bdb0]">
                LIVING DATA MUSEUM · LONDON
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
