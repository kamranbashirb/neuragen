"use client";

import React, { useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

interface EclipseBackdropProps {
  variant?: "hero" | "division" | "cta" | "compact";
  className?: string;
}

export function EclipseBackdrop({
  variant = "hero",
  className = "",
}: EclipseBackdropProps) {
  const isHero = variant === "hero";
  const isCta = variant === "cta";
  const prefersReduced = useReducedMotion();

  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Smooth spring-damped pointer parallax (desktop fine pointer)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 70, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 70, damping: 22 });

  const sphereX = useTransform(smoothX, [-1, 1], [-18, 18]);
  const sphereY = useTransform(smoothY, [-1, 1], [-10, 10]);
  const raysX = useTransform(smoothX, [-1, 1], [14, -14]);

  const { scrollYProgress } = useScroll();
  const heroScrollY = useTransform(scrollYProgress, [0, 0.35], [0, 90]);
  const heroScrollScale = useTransform(scrollYProgress, [0, 0.35], [1, 1.07]);

  useEffect(() => {
    if (!isHero || prefersReduced) return;
    const isFine = window.matchMedia("(pointer: fine)").matches;
    if (!isFine) return;

    const onMove = (e: MouseEvent) => {
      mouseX.set((e.clientX / window.innerWidth - 0.5) * 2);
      mouseY.set((e.clientY / window.innerHeight - 0.5) * 2);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [isHero, mouseX, mouseY, prefersReduced]);

  // Living interactive starfield & dust motes canvas for Hero
  useEffect(() => {
    if (!isHero) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let raf = 0;
    const pointer = { x: -9999, y: -9999 };

    interface Mote {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      phase: number;
      speed: number;
      alpha: number;
    }

    let motes: Mote[] = [];

    const seed = () => {
      const count = width < 640 ? 34 : 74;
      motes = Array.from({ length: count }, (_, i) => ({
        x: ((i * 193.7) % 1) * width,
        y: ((i * 317.3) % 1) * (height * 0.72),
        vx: ((i % 5) - 2) * 0.05,
        vy: -(0.06 + (i % 6) * 0.025),
        r: 0.75 + (i % 4) * 0.4,
        phase: i * 0.7,
        speed: 0.016 + (i % 5) * 0.005,
        alpha: 0.2 + (i % 5) * 0.1,
      }));
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width || window.innerWidth;
      height = rect.height || window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (motes.length === 0) seed();
    };

    resize();
    window.addEventListener("resize", resize);

    const onPointer = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    };
    window.addEventListener("mousemove", onPointer, { passive: true });

    const tick = () => {
      ctx.clearRect(0, 0, width, height);
      const isMidnight =
        document.documentElement.getAttribute("data-theme") === "obsidian";
      const rgb = isMidnight ? "186, 210, 255" : "212, 194, 244";

      for (const m of motes) {
        if (!prefersReduced) {
          m.x += m.vx;
          m.y += m.vy;
          m.phase += m.speed;
          if (m.y < -8) m.y = height * 0.72;
          if (m.x < -8) m.x = width + 8;
          if (m.x > width + 8) m.x = -8;
        }

        const dist = Math.hypot(m.x - pointer.x, m.y - pointer.y);
        const boost = dist < 170 ? (1 - dist / 170) * 0.52 : 0;
        const a = Math.min(
          0.95,
          m.alpha + Math.sin(m.phase) * 0.14 + boost
        );

        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r + boost * 1.15, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${a.toFixed(3)})`;
        ctx.fill();
      }

      if (!prefersReduced) {
        raf = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onPointer);
    };
  }, [isHero, prefersReduced]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
    >
      {/* Base obsidian radial atmosphere */}
      <div
        className="absolute inset-0"
        style={{
          background: isHero
            ? "radial-gradient(ellipse 85% 60% at 50% 24%, var(--eclipse-bg-radial) 0%, var(--bg-secondary) 48%, var(--bg-primary) 85%)"
            : isCta
              ? "radial-gradient(ellipse 80% 70% at 50% 65%, var(--eclipse-bg-radial) 0%, var(--bg-primary) 78%)"
              : "radial-gradient(ellipse 75% 60% at 50% 20%, var(--eclipse-bg-radial) 0%, var(--bg-primary) 78%)",
        }}
      />

      {/* Interactive animated volumetric rays (Hero) */}
      {isHero && (
        <motion.div
          style={prefersReduced ? undefined : { x: raysX }}
          className="absolute inset-0"
        >
          <div
            className="animate-rays-a absolute -left-24 -top-24 h-[540px] w-[540px] rotate-[28deg] opacity-45 blur-2xl"
            style={{
              background:
                "linear-gradient(180deg, rgba(196,171,228,0.24) 0%, rgba(139,92,246,0.09) 55%, transparent 100%)",
            }}
          />
          <div
            className="animate-rays-b absolute -right-20 -top-28 h-[540px] w-[480px] -rotate-[26deg] opacity-40 blur-2xl"
            style={{
              background:
                "linear-gradient(180deg, rgba(196,171,228,0.22) 0%, rgba(139,92,246,0.08) 55%, transparent 100%)",
            }}
          />
        </motion.div>
      )}

      {/* Living Starfield Canvas (Hero) */}
      {isHero && (
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      )}

      {/* Vertical fluted shimmer for non-hero sections */}
      {!isHero && (
        <div
          className="absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, rgba(196, 171, 228, 0.05) 0px, rgba(196, 171, 228, 0.05) 1px, rgba(38, 22, 74, 0.14) 28px, transparent 54px)",
            maskImage:
              "radial-gradient(ellipse 82% 72% at 50% 50%, rgba(0,0,0,0.9) 10%, transparent 82%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 82% 72% at 50% 50%, rgba(0,0,0,0.9) 10%, transparent 82%)",
          }}
        />
      )}

      {/* Luminous Planetary Horizon Arc with Smooth Cursor & Scroll Motion */}
      {isHero && (
        <motion.div
          style={
            prefersReduced
              ? {
                  top: "clamp(195px, 29vh, 290px)",
                  width: "clamp(680px, 118vw, 1540px)",
                  aspectRatio: "1 / 1",
                }
              : {
                  top: "clamp(195px, 29vh, 290px)",
                  width: "clamp(680px, 118vw, 1540px)",
                  aspectRatio: "1 / 1",
                  x: sphereX,
                  y: heroScrollY,
                  translateY: sphereY,
                  scale: heroScrollScale,
                }
          }
          className="absolute left-1/2 -translate-x-1/2 will-change-transform"
        >
          {/* Rotating subtle corona sweep */}
          <div
            className="animate-corona absolute -inset-6 rounded-full opacity-55"
            style={{
              background:
                "conic-gradient(from 0deg at 50% 50%, transparent 0deg, var(--eclipse-glow-1) 36deg, transparent 92deg, transparent 210deg, var(--eclipse-glow-2) 260deg, transparent 320deg)",
              filter: "blur(24px)",
              maskImage:
                "radial-gradient(circle, transparent 46%, rgba(0,0,0,0.95) 51%, transparent 66%)",
              WebkitMaskImage:
                "radial-gradient(circle, transparent 46%, rgba(0,0,0,0.95) 51%, transparent 66%)",
            }}
          />

          {/* Outer atmospheric halo above the rim */}
          <div
            className="animate-atmosphere absolute -inset-x-10 -top-12 h-64 rounded-full blur-3xl"
            style={{
              background:
                "radial-gradient(ellipse 55% 50% at 50% 55%, var(--eclipse-glow-1) 0%, var(--eclipse-glow-2) 40%, transparent 75%)",
            }}
          />

          {/* Glowing dark sphere & crisp rim arc */}
          <div
            className="relative h-full w-full rounded-full"
            style={{
              background:
                "radial-gradient(circle at 50% 35%, var(--bg-primary) 42%, var(--bg-secondary) 80%, #090517 100%)",
              boxShadow: `
                inset 0 2px 3px 0 rgba(255, 255, 255, 0.96),
                inset 0 7px 18px -2px var(--blue-primary),
                inset 0 24px 64px -16px var(--blue-electric),
                0 -4px 24px -2px rgba(255, 255, 255, 0.55),
                0 -12px 60px -4px var(--blue-primary),
                0 -26px 110px -8px var(--blue-electric)
              `,
              maskImage:
                "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.96) 42%, rgba(0,0,0,0.22) 68%, transparent 86%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.96) 42%, rgba(0,0,0,0.22) 68%, transparent 86%)",
            }}
          />

          {/* Zenith rim peak flare */}
          <div
            className="animate-atmosphere absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              width: "26%",
              height: "14px",
              background:
                "radial-gradient(ellipse at center, rgba(255,255,255,0.98) 0%, var(--blue-primary) 48%, transparent 80%)",
              filter: "blur(4px)",
            }}
          />
        </motion.div>
      )}

      {/* Non-hero subtle top glow */}
      {!isHero && (
        <div
          className="animate-atmosphere absolute left-1/2 -translate-x-1/2 rounded-full blur-[90px]"
          style={{
            top: isCta ? "18%" : "-10%",
            width: "min(680px, 100vw)",
            height: "280px",
            background:
              "radial-gradient(circle, var(--eclipse-glow-1) 0%, var(--eclipse-glow-2) 45%, transparent 75%)",
          }}
        />
      )}

      {/* Clean bottom horizon fade */}
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[var(--bg-primary)] to-transparent" />
    </div>
  );
}
