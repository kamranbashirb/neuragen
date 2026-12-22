"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BrandSymbol } from "./BrandLogo";

export function PageIntroLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      const quick = window.setTimeout(() => setVisible(false), 120);
      return () => window.clearTimeout(quick);
    }

    const startTime = performance.now();
    const minDisplayMs = 680;
    const maxDisplayMs = 1900;
    let dismissTimer: number | null = null;
    let dismissed = false;

    const finish = () => {
      if (dismissed) return;
      dismissed = true;
      const elapsed = performance.now() - startTime;
      const remaining = Math.max(0, minDisplayMs - elapsed);
      dismissTimer = window.setTimeout(() => {
        setVisible(false);
      }, remaining);
    };

    if (document.readyState === "complete") {
      finish();
    } else {
      window.addEventListener("load", finish, { once: true });
    }

    // Hard safety cap so slow external resources never trap visitors
    const safetyTimer = window.setTimeout(() => {
      setVisible(false);
    }, maxDisplayMs);

    return () => {
      window.removeEventListener("load", finish);
      window.clearTimeout(safetyTimer);
      if (dismissTimer !== null) window.clearTimeout(dismissTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="neuragen-intro"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.025,
            transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] },
          }}
          role="status"
          aria-live="polite"
          aria-label="Loading NeuraGen"
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#030304]"
        >
          {/* Soft ambient backdrop glow */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <motion.div
              animate={{
                rotate: [0, 360],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute left-1/2 top-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-[90px]"
              style={{
                background:
                  "conic-gradient(from 0deg, #38bdf8, #818cf8, #a855f7, #f472b6, #fdba74, #38bdf8)",
              }}
            />
          </div>

          {/* Center orb mark + wordmark */}
          <motion.div
            initial={{ scale: 0.92, opacity: 0.7 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center gap-4"
          >
            <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.03] shadow-[0_0_50px_-10px_rgba(129,140,248,0.45)] backdrop-blur-2xl">
              <motion.span
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 3.6, repeat: Infinity, ease: "linear" }}
                className="pointer-events-none absolute inset-0 rounded-full p-[1.5px]"
                style={{
                  background:
                    "conic-gradient(from 90deg, rgba(56,189,248,0.75), rgba(168,85,247,0.75), rgba(244,114,182,0.55), rgba(253,186,116,0.55), rgba(56,189,248,0.75))",
                  WebkitMask:
                    "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
                  WebkitMaskComposite: "xor",
                  maskComposite: "exclude",
                }}
              />
              <BrandSymbol size={40} />
            </div>

            <div className="flex flex-col items-center gap-1.5">
              <span className="font-display text-[19px] font-semibold tracking-[0.22em] text-[#F5F5F7]">
                NEURAGEN
              </span>
              <span className="text-[11px] font-medium tracking-[0.06em] text-[#86868B]">
                Loading experience…
              </span>
            </div>

            {/* Minimal hairline progress sweep */}
            <div className="mt-1 h-[2px] w-36 overflow-hidden rounded-full bg-white/[0.1]">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{
                  duration: 1.05,
                  repeat: Infinity,
                  ease: [0.4, 0, 0.2, 1],
                }}
                className="h-full w-2/3 rounded-full"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, #38bdf8, #a855f7, #f472b6, transparent)",
                }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
