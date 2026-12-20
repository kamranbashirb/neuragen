"use client";

import React, { useEffect } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

export function CursorAmbientGlow() {
  const prefersReduced = useReducedMotion();
  const rawX = useMotionValue(-999);
  const rawY = useMotionValue(-999);

  const smoothX = useSpring(rawX, { stiffness: 120, damping: 24, mass: 0.4 });
  const smoothY = useSpring(rawY, { stiffness: 120, damping: 24, mass: 0.4 });

  const background = useMotionTemplate`radial-gradient(520px circle at ${smoothX}px ${smoothY}px, rgba(245, 245, 247, 0.04), rgba(255, 255, 255, 0.015) 38%, transparent 72%)`;

  useEffect(() => {
    if (prefersReduced) return;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;

    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [prefersReduced, rawX, rawY]);

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ background }}
      className="pointer-events-none fixed inset-0 z-30 hidden md:block"
    />
  );
}
