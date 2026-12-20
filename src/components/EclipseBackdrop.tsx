"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface EclipseBackdropProps {
  variant?: "hero" | "division" | "cta" | "compact";
  className?: string;
}

/**
 * Unified neutral monochrome obsidian backdrop matching the Homepage Soy Hero:
 * pure #000000 base, subtle full-width architectural grid (no spotlight square),
 * slow neutral pearl ambient glow, tactile anodized film grain, and zero orbit lines.
 */
export function EclipseBackdrop({
  variant = "hero",
  className = "",
}: EclipseBackdropProps) {
  const prefersReduced = useReducedMotion();
  const isCompact = variant === "compact";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none bg-black ${className}`}
    >
      {/* Subtle Full-Width Architectural Grid (fades seamlessly toward edges — no square patch) */}
      <motion.div
        animate={
          prefersReduced
            ? undefined
            : { backgroundPosition: ["0px 0px", "52px 52px"] }
        }
        transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
        className={`absolute inset-0 ${isCompact ? "opacity-[0.18]" : "opacity-[0.28]"}`}
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.075) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.075) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 72% at 50% 42%, #000 0%, rgba(0,0,0,0.45) 55%, transparent 92%)",
          maskImage:
            "radial-gradient(ellipse 80% 72% at 50% 42%, #000 0%, rgba(0,0,0,0.45) 55%, transparent 92%)",
        }}
      />

      {/* Soft Neutral Pearl / Titanium Ambient Glow */}
      <motion.div
        animate={
          prefersReduced
            ? undefined
            : {
                scale: [0.98, 1.08, 0.98],
                opacity: [0.16, 0.28, 0.16],
              }
        }
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-1/2 top-[34%] h-[380px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[130px]"
        style={{
          background:
            "radial-gradient(ellipse, rgba(245,245,247,0.28) 0%, rgba(161,161,166,0.1) 48%, transparent 76%)",
        }}
      />

      {/* Tactile Anodized Film Grain Texture */}
      <div
        className="absolute inset-0 opacity-[0.045] mix-blend-screen"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 240 240' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E\")",
        }}
      />

      {/* Crisp Hairline Bottom Divider */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/[0.1] to-transparent" />
    </div>
  );
}
