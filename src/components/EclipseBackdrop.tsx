"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface EclipseBackdropProps {
  variant?: "hero" | "division" | "cta" | "compact";
  className?: string;
}

const PARTICLES = [
  { id: 1, left: "14%", top: "24%", size: 2, delay: "0s", dur: "6s", opacity: 0.45 },
  { id: 2, left: "26%", top: "16%", size: 1.5, delay: "1.2s", dur: "7.5s", opacity: 0.3 },
  { id: 3, left: "38%", top: "30%", size: 2.5, delay: "0.7s", dur: "8s", opacity: 0.5 },
  { id: 4, left: "51%", top: "14%", size: 2, delay: "2.1s", dur: "6.8s", opacity: 0.6 },
  { id: 5, left: "63%", top: "22%", size: 1.5, delay: "1.8s", dur: "7.2s", opacity: 0.35 },
  { id: 6, left: "77%", top: "18%", size: 2, delay: "0.5s", dur: "8.5s", opacity: 0.45 },
  { id: 7, left: "84%", top: "34%", size: 2.5, delay: "2.5s", dur: "6.4s", opacity: 0.4 },
  { id: 8, left: "21%", top: "48%", size: 1.5, delay: "1.1s", dur: "9s", opacity: 0.25 },
  { id: 9, left: "44%", top: "68%", size: 2, delay: "0.9s", dur: "7.1s", opacity: 0.55 },
  { id: 10, left: "56%", top: "73%", size: 1.8, delay: "1.9s", dur: "6.7s", opacity: 0.65 },
  { id: 11, left: "49%", top: "78%", size: 2.2, delay: "0.3s", dur: "7.9s", opacity: 0.7 },
  { id: 12, left: "68%", top: "58%", size: 1.5, delay: "2.8s", dur: "8.2s", opacity: 0.3 },
];

export function EclipseBackdrop({
  variant = "hero",
  className = "",
}: EclipseBackdropProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement>(null);
  const raysRef = useRef<HTMLDivElement>(null);
  const planetRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  const isHero = variant === "hero";
  const isCta = variant === "cta";
  const isCompact = variant === "compact";

  // High-DPI animated starfield + luminous cosmic motes for Hero
  useEffect(() => {
    if (!isHero) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx2d = canvas.getContext("2d");
    if (!ctx2d) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    const mouse = { x: -9999, y: -9999 };

    interface StarMote {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      phase: number;
      speed: number;
      baseAlpha: number;
    }

    let motes: StarMote[] = [];

    const initMotes = () => {
      const count = width < 768 ? 42 : 88;
      motes = Array.from({ length: count }, (_, i) => ({
        x: ((i * 197.3) % 1) * width,
        y: ((i * 431.7) % 1) * height,
        vx: (((i % 5) - 2) * 0.045),
        vy: -(0.08 + (i % 7) * 0.03),
        r: 0.7 + (i % 4) * 0.45,
        phase: i * 0.65,
        speed: 0.015 + (i % 5) * 0.006,
        baseAlpha: 0.18 + (i % 6) * 0.09,
      }));
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width || window.innerWidth;
      height = rect.height || window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (motes.length === 0) initMotes();
    };

    resize();
    window.addEventListener("resize", resize);

    const onPointerMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    window.addEventListener("mousemove", onPointerMove, { passive: true });

    const renderFrame = () => {
      ctx2d.clearRect(0, 0, width, height);
      const isObsidian =
        document.documentElement.getAttribute("data-theme") === "obsidian";
      const rgb = isObsidian ? "186, 178, 255" : "201, 219, 255";

      for (const m of motes) {
        if (!prefersReduced) {
          m.x += m.vx;
          m.y += m.vy;
          m.phase += m.speed;

          if (m.y < -10) m.y = height + 10;
          if (m.x < -10) m.x = width + 10;
          if (m.x > width + 10) m.x = -10;
        }

        const dx = m.x - mouse.x;
        const dy = m.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        const proximityBoost = dist < 160 ? (1 - dist / 160) * 0.48 : 0;

        const alpha = Math.min(
          0.95,
          m.baseAlpha + Math.sin(m.phase) * 0.14 + proximityBoost
        );

        ctx2d.beginPath();
        ctx2d.arc(m.x, m.y, m.r + proximityBoost * 1.1, 0, Math.PI * 2);
        ctx2d.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
        ctx2d.fill();
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onPointerMove);
    };
  }, [isHero]);

  // GSAP Scroll & Cursor Parallax
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
    if (prefersReduced || !isDesktop) return;

    const ctx = gsap.context(() => {
      const scrollConfig = (speed: number, extra: Record<string, unknown> = {}) => ({
        y: () => speed * 340,
        ease: "none",
        ...extra,
        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      if (bgRef.current) gsap.to(bgRef.current, scrollConfig(0.06));
      if (particlesRef.current) gsap.to(particlesRef.current, scrollConfig(0.14));
      if (raysRef.current) gsap.to(raysRef.current, scrollConfig(0.18));
      if (glowRef.current) gsap.to(glowRef.current, scrollConfig(0.22, { scale: 1.08 }));
      if (planetRef.current) gsap.to(planetRef.current, scrollConfig(0.34));
    }, containerRef);

    const handleMouseMove = (e: MouseEvent) => {
      if (!planetRef.current || !glowRef.current || !particlesRef.current) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;

      gsap.to(planetRef.current, {
        x: nx * 18,
        y: ny * 12,
        duration: 1.4,
        ease: "power2.out",
        overwrite: "auto",
      });
      gsap.to(glowRef.current, {
        x: nx * 26,
        y: ny * 16,
        duration: 1.6,
        ease: "power2.out",
        overwrite: "auto",
      });
      gsap.to(particlesRef.current, {
        x: -nx * 14,
        y: -ny * 10,
        duration: 1.8,
        ease: "power2.out",
        overwrite: "auto",
      });
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      ctx.revert();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
    >
      {/* Layer 1: Deep navy / obsidian + radial gradient */}
      <div
        ref={bgRef}
        className="absolute inset-0"
        style={{
          background: isCta
            ? "radial-gradient(ellipse 75% 65% at 50% 60%, var(--eclipse-bg-radial) 0%, var(--bg-secondary) 55%, var(--bg-primary) 100%)"
            : "radial-gradient(ellipse 85% 65% at 50% 18%, var(--eclipse-bg-radial) 0%, var(--bg-secondary) 55%, var(--bg-primary) 100%)",
        }}
      />

      {/* Blended horizon reference image on hero */}
      {isHero && (
        <div
          className="absolute inset-0 bg-cover bg-top opacity-25 mix-blend-screen"
          style={{
            backgroundImage: "url('/images/eclipse-horizon.jpg')",
            maskImage:
              "radial-gradient(ellipse 85% 75% at 50% 35%, rgba(0,0,0,0.9) 25%, transparent 82%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 85% 75% at 50% 35%, rgba(0,0,0,0.9) 25%, transparent 82%)",
          }}
        />
      )}

      {/* Layer 2: Live animated high-DPI starfield & luminous cosmic dust */}
      {isHero && (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full"
        />
      )}

      {/* Layer 3: Dual Shimmering Vertical Light Rays */}
      <div ref={raysRef} className="absolute inset-x-0 top-0 h-[76%]">
        <div
          className="animate-rays-a absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(90deg, transparent 22%, rgba(145,175,255,0.03) 26%, transparent 30%, rgba(145,175,255,0.06) 36%, transparent 39%, rgba(201,219,255,0.08) 47%, rgba(145,175,255,0.03) 53%, transparent 57%, rgba(145,175,255,0.05) 64%, transparent 69%, rgba(145,175,255,0.03) 76%, transparent 80%)",
            maskImage:
              "linear-gradient(to bottom, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.45) 55%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.45) 55%, transparent 100%)",
          }}
        />
        {isHero && (
          <div
            className="animate-rays-b absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(90deg, transparent 30%, rgba(201,219,255,0.045) 42%, transparent 48%, rgba(145,175,255,0.065) 52%, transparent 62%, rgba(201,219,255,0.04) 71%, transparent 78%)",
              maskImage:
                "linear-gradient(to bottom, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.3) 50%, transparent 95%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.3) 50%, transparent 95%)",
            }}
          />
        )}
      </div>

      {/* Layer 4 & 5: Breathing Atmospheric Glow */}
      <div
        ref={glowRef}
        className="animate-atmosphere absolute left-1/2 -translate-x-1/2"
        style={{
          top: isHero ? "6%" : isCompact ? "-22%" : "-8%",
          width: isHero ? "min(1220px, 145vw)" : "min(960px, 130vw)",
          height: isHero ? "700px" : "460px",
          background:
            "radial-gradient(ellipse 52% 45% at 50% 34%, var(--eclipse-glow-1) 0%, var(--eclipse-glow-2) 28%, rgba(45, 82, 185, 0.08) 55%, transparent 78%)",
          filter: "blur(28px)",
        }}
      />

      {/* Layer 6: Planetary Eclipse Sphere with Slowly Rotating Luminous Corona */}
      {!isCta && (
        <div
          ref={planetRef}
          className="absolute left-1/2 -translate-x-1/2"
          style={{
            top: isHero
              ? "clamp(95px, 15vh, 170px)"
              : isCompact
                ? "-120px"
                : "40px",
            width: isHero
              ? "clamp(460px, 68vw, 940px)"
              : isCompact
                ? "clamp(420px, 55vw, 720px)"
                : "clamp(420px, 60vw, 820px)",
            aspectRatio: "1 / 1",
          }}
        >
          {/* Rotating luminous solar corona sweep */}
          <div
            className="animate-corona absolute -inset-8 rounded-full opacity-75"
            style={{
              background:
                "conic-gradient(from 0deg at 50% 50%, transparent 0deg, var(--eclipse-glow-1) 35deg, transparent 90deg, transparent 190deg, var(--eclipse-glow-2) 245deg, transparent 310deg, transparent 360deg)",
              filter: "blur(24px)",
              maskImage:
                "radial-gradient(circle, transparent 44%, rgba(0,0,0,0.95) 51%, transparent 66%)",
              WebkitMaskImage:
                "radial-gradient(circle, transparent 44%, rgba(0,0,0,0.95) 51%, transparent 66%)",
            }}
          />

          <div
            className="animate-atmosphere absolute -inset-6 rounded-full"
            style={{
              background:
                "radial-gradient(circle at 50% 0%, var(--eclipse-glow-1) 0%, var(--eclipse-glow-2) 26%, transparent 58%)",
              filter: "blur(18px)",
            }}
          />

          <div
            className="relative h-full w-full rounded-full"
            style={{
              background:
                "radial-gradient(circle at 50% 54%, var(--bg-primary) 42%, var(--bg-secondary) 78%, var(--surface) 100%)",
              boxShadow: `
                inset 0 2px 3px 0 rgba(245, 247, 255, 0.96),
                inset 0 8px 22px -4px var(--blue-primary),
                inset 0 28px 65px -18px var(--blue-electric),
                0 -6px 32px -4px var(--blue-primary),
                0 -18px 80px -10px var(--blue-electric)
              `,
              maskImage:
                "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 45%, rgba(0,0,0,0.18) 76%, transparent 94%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 45%, rgba(0,0,0,0.18) 76%, transparent 94%)",
            }}
          />

          {/* Breathing Zenith Core Flare */}
          <div
            className="animate-atmosphere absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              width: "30%",
              height: "20px",
              background:
                "radial-gradient(ellipse at center, rgba(245, 247, 255, 0.98) 0%, var(--blue-light) 45%, transparent 78%)",
              filter: "blur(5px)",
            }}
          />
        </div>
      )}

      {/* Animated Lower Horizon Wave */}
      {isHero && (
        <div
          className="animate-horizon absolute inset-x-0 bottom-0 h-56"
          style={{
            background:
              "radial-gradient(ellipse 68% 48% at 50% 94%, var(--eclipse-glow-2) 0%, rgba(113, 150, 255, 0.12) 42%, transparent 78%)",
          }}
        />
      )}

      {/* Layer 7: Subtle Floating Particles */}
      <div ref={particlesRef} className="absolute inset-0">
        {PARTICLES.map((p) => (
          <span
            key={p.id}
            className="absolute rounded-full bg-[var(--blue-light)]"
            style={{
              left: p.left,
              top: p.top,
              width: `${p.size}px`,
              height: `${p.size}px`,
              opacity: p.opacity,
              boxShadow: "0 0 8px var(--blue-primary)",
              animation: `float-particle ${p.dur} ease-in-out ${p.delay} infinite`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
