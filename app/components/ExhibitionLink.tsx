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
                  "radial-gradient(circle at 50% 46%, rgba(240,235,224,0.2), rgba(196,154,82,0.2) 24%, rgba(14,13,11,0.94) 62%, rgba(8,8,8,0.98) 100%)",
              }}
            />
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 0.95, y: 0 }}
              transition={{ duration: 0.34, delay: 0.06, ease: "easeOut" }}
              className="absolute inset-x-[22%] top-[16%] h-[62%] rounded-[40px] border border-[#c49a52]/30"
              style={{
                boxShadow:
                  "0 0 120px rgba(196,154,82,0.16), inset 0 0 80px rgba(240,235,224,0.05)",
              }}
            />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
