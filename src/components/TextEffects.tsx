"use client";

import React from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

export function ScrollProgressBeam() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-[var(--blue-electric)] via-[var(--blue-primary)] to-[var(--blue-light)] shadow-[0_0_12px_var(--blue-primary)]"
    />
  );
}

interface KineticHeadlineProps {
  lines: { text: string; luminous?: boolean }[];
  className?: string;
}

export function KineticHeadline({ lines, className = "" }: KineticHeadlineProps) {
  const prefersReduced = useReducedMotion();

  return (
    <h1 className={`text-hero ${className}`} style={{ perspective: "900px" }}>
      {lines.map((line, lIdx) => {
        const words = line.text.split(" ");
        return (
          <span key={lIdx} className="block">
            {words.map((word, wIdx) => {
              const delay = lIdx * 0.14 + wIdx * 0.06;
              return (
                <span key={wIdx} className="mr-[0.26em] inline-block overflow-hidden py-1 align-bottom">
                  <motion.span
                    initial={
                      prefersReduced
                        ? false
                        : { y: "105%", opacity: 0, rotateX: 28, filter: "blur(6px)" }
                    }
                    animate={{ y: "0%", opacity: 1, rotateX: 0, filter: "blur(0px)" }}
                    transition={{
                      duration: 0.78,
                      delay,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`inline-block origin-bottom ${
                      line.luminous ? "text-luminous" : "text-[var(--text-white)]"
                    }`}
                  >
                    {word}
                  </motion.span>
                </span>
              );
            })}
          </span>
        );
      })}
    </h1>
  );
}

interface ScrubTextProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function ScrubGradientHeading({
  children,
  className = "",
  delay = 0.05,
}: ScrubTextProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <h2 className={`text-section ${className}`}>{children}</h2>;
  }

  return (
    <motion.h2
      initial={{ opacity: 0, y: 32, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.22 }}
      transition={{
        duration: 0.78,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`text-section ${className}`}
    >
      {children}
    </motion.h2>
  );
}

export function ScrollFadeText({
  children,
  className = "",
  delay = 0.12,
}: ScrubTextProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <p className={className}>{children}</p>;
  }

  return (
    <motion.p
      initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.68,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.p>
  );
}

export function DecodeEyebrow({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return (
      <span
        className={`text-[12px] font-medium tracking-[0.12em] uppercase text-[var(--blue-primary)] ${className}`}
      >
        {text}
      </span>
    );
  }

  return (
    <motion.span
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`inline-block text-[12px] font-medium tracking-[0.12em] uppercase text-[var(--blue-primary)] ${className}`}
    >
      {text}
    </motion.span>
  );
}
