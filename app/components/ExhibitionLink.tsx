"use client";

import { useRouter } from "next/navigation";
import { startTransition, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

interface ExhibitionLinkProps {
  href: string;
  children: React.ReactNode;
  className: string;
}

export default function ExhibitionLink({
  href,
  children,
  className,
}: ExhibitionLinkProps) {
  const router = useRouter();
  const reduceMotion = useReducedMotion();
  const [transitioning, setTransitioning] = useState(false);

  function handleClick() {
    if (transitioning) return;
    if (reduceMotion) {
      router.push(href);
      return;
    }

    setTransitioning(true);
    window.setTimeout(() => {
      startTransition(() => router.push(href));
    }, 360);
  }

  return (
    <>
      <button type="button" onClick={handleClick} className={className}>
        {children}
      </button>
      <AnimatePresence>
        {transitioning ? (
          <motion.div
            key="exhibition-transition"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="pointer-events-none fixed inset-0 z-[100]"
            aria-hidden="true"
          >
            <motion.div
              initial={{ opacity: 0.1, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.36, ease: "easeOut" }}
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 50% 46%, rgba(244,239,231,0.3), rgba(138,101,32,0.15) 24%, rgba(237,231,219,0.94) 62%, rgba(244,239,231,0.98) 100%)",
              }}
            />
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 0.95, y: 0 }}
              transition={{ duration: 0.34, delay: 0.06, ease: "easeOut" }}
              className="absolute inset-x-[22%] top-[16%] h-[62%] rounded-[40px] border border-[#8a6520]/30"
              style={{
                boxShadow:
                  "0 0 120px rgba(138,101,32,0.12), inset 0 0 80px rgba(26,21,16,0.04)",
              }}
            />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
