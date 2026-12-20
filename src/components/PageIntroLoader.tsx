"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BrandSymbol } from "./BrandLogo";

export function PageIntroLoader() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const alreadyShown = sessionStorage.getItem("neuragen_intro_seen");
    if (alreadyShown) return;

    sessionStorage.setItem("neuragen_intro_seen", "1");
    const raf = window.requestAnimationFrame(() => {
      setVisible(true);
    });

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 640);

    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(timer);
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
            transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
          }}
          aria-hidden="true"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.34, ease: "easeOut" }}
            className="relative flex flex-col items-center gap-3.5"
          >
            <div className="absolute -inset-10 rounded-full bg-white/[0.08] blur-2xl" />
            <BrandSymbol size={48} />
            <span className="text-[12px] font-medium tracking-[-0.01em] text-[#A1A1A6]">
              NeuraGen
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
