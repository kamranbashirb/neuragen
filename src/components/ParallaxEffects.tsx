"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ParallaxContainerProps {
  children: React.ReactNode;
  speed?: number;
  tiltOnScroll?: boolean;
  className?: string;
}

export function ParallaxContainer({
  children,
  speed = -40,
  tiltOnScroll = false,
  className = "",
}: ParallaxContainerProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    // Desktop & large displays: full depth travel
    mm.add("(min-width: 1024px)", () => {
      if (tiltOnScroll) {
        gsap.fromTo(
          el,
          { y: 42, rotateX: 7, scale: 0.96, transformPerspective: 1200 },
          {
            y: speed,
            rotateX: 0,
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "center center",
              scrub: 0.65,
            },
          }
        );
      } else {
        gsap.fromTo(
          el,
          { y: -speed * 0.35 },
          {
            y: speed,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.65,
            },
          }
        );
      }
    });

    // Tablet & mobile: responsive gentler scroll depth
    mm.add("(max-width: 1023px)", () => {
      const mobileSpeed = Math.round(speed * 0.45);
      if (tiltOnScroll) {
        gsap.fromTo(
          el,
          { y: 20, rotateX: 4, scale: 0.975, transformPerspective: 900 },
          {
            y: mobileSpeed,
            rotateX: 0,
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "center center",
              scrub: 0.5,
            },
          }
        );
      } else {
        gsap.fromTo(
          el,
          { y: -mobileSpeed * 0.35 },
          {
            y: mobileSpeed,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.5,
            },
          }
        );
      }
    });

    return () => mm.revert();
  }, [speed, tiltOnScroll]);

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}

interface SpotlightTiltCardProps {
  children: React.ReactNode;
  tone?: "dark" | "light";
  className?: string;
}

export function SpotlightTiltCard({
  children,
  tone = "dark",
  className = "",
}: SpotlightTiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 50, y: 50, active: false });
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const rect = cardRef.current.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    setCoords({ x: px, y: py, active: true });

    if (!prefersReduced) {
      const rx = ((py - 50) / 50) * -3.5;
      const ry = ((px - 50) / 50) * 3.5;
      setTilt({ rx, ry });
    }
  };

  const handleMouseLeave = () => {
    setCoords((prev) => ({ ...prev, active: false }));
    setTilt({ rx: 0, ry: 0 });
  };

  const spotlightTint =
    tone === "light"
      ? "rgba(0, 113, 227, 0.08)"
      : "var(--spotlight-color)";

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: coords.active
          ? "transform 0.14s ease-out"
          : "transform 0.48s cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={`relative overflow-hidden ${className}`}
    >
      {/* Cursor-following radial spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${coords.x}% ${coords.y}%, ${spotlightTint}, transparent 68%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

const MARQUEE_ITEMS = [
  "Intelligent Workflows",
  "Vision & Training Data",
  "Web & SaaS Products",
  "Product Design",
  "Business Dashboards",
  "Game & App Audio",
  "Sonic Branding",
  "Data Quality Review",
];

export function CapabilityMarquee() {
  return (
    <div className="relative overflow-hidden border-y border-[var(--border-subtle)] bg-[var(--bg-secondary)]/85 py-3.5">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[var(--bg-primary)] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[var(--bg-primary)] to-transparent" />
      <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
          <div key={idx} className="inline-flex items-center gap-8">
            <span className="font-mono-tech text-[11px] text-[var(--text-secondary)]">
              {item}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--blue-primary)]/70" />
          </div>
        ))}
      </div>
    </div>
  );
}
