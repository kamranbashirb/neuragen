"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const SHOWCASE_SLIDES = [
  {
    id: "ai",
    label: "AI & ML",
    headline: "Intelligence engineered for everyday operations.",
    description:
      "Custom AI applications, grounded assistants, and workflow automation built around real business decisions.",
    href: "/services/ai-development",
    cta: "Explore AI & ML",
    image: "/images/enterprise-agentic-orb.jpg",
    alt: "NeuraGen AI architecture visualization",
  },
  {
    id: "data",
    label: "Data & Vision",
    headline: "Ground truth calibrated with precision.",
    description:
      "Structured image, video, text, and audio annotation workflows backed by disciplined quality assurance.",
    href: "/services/data-annotation",
    cta: "Explore Data Services",
    image: "/images/real-data-vision-lab.jpg",
    alt: "Computer vision calibration and sensor workbench",
  },
  {
    id: "software",
    label: "Software",
    headline: "Digital products built to feel effortless.",
    description:
      "Modern web platforms, multi-user SaaS systems, and clean APIs crafted for clarity and long-term scale.",
    href: "/services/web-development",
    cta: "Explore Development",
    image: "/images/real-dev-coding.jpg",
    alt: "Software engineer crafting clean code on laptop",
  },
  {
    id: "design",
    label: "Design",
    headline: "Interfaces people understand at a glance.",
    description:
      "Thoughtful user research, interactive prototypes, and cohesive design systems across desktop and mobile.",
    href: "/services/ui-ux-design",
    cta: "Explore Product Design",
    image: "/images/real-uiux-workspace.jpg",
    alt: "Product designer workspace with clean interface wireframes",
  },
  {
    id: "analytics",
    label: "Analytics",
    headline: "Clarity across every metric that matters.",
    description:
      "Executive KPI dashboards, automated reporting pipelines, and clean exploratory data analysis.",
    href: "/services/business-intelligence",
    cta: "Explore Intelligence",
    image: "/images/bi-telemetry-prism.jpg",
    alt: "Clean business intelligence prism and analytical curves",
  },
  {
    id: "audio",
    label: "Audio",
    headline: "Sound that brings digital worlds to life.",
    description:
      "Original game audio, subtle UI feedback, AI voice cues, and Wwise/FMOD engine implementation.",
    href: "/services/game-audio",
    cta: "Explore Sound Studio",
    image: "/images/real-sound-studio.jpg",
    alt: "Sound designer at modern studio console with monitors",
  },
] as const;

export function HeroProductDashboard() {
  const [activeId, setActiveId] = useState<(typeof SHOWCASE_SLIDES)[number]["id"]>("ai");
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
    if (prefersReduced || !isDesktop) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        {
          y: 34,
          rotateX: 7,
          scale: 0.97,
          transformPerspective: 1400,
        },
        {
          y: -52,
          rotateX: 0,
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  const current = SHOWCASE_SLIDES.find((s) => s.id === activeId) ?? SHOWCASE_SLIDES[0];

  return (
    <div ref={wrapperRef} className="relative mx-auto mt-14 w-full max-w-[1060px]">
      {/* Soft Horizon Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-10 -top-12 h-32 rounded-full bg-[radial-gradient(ellipse_at_center,var(--eclipse-glow-2),transparent_70%)] blur-2xl"
      />

      {/* Apple-style Segmented Selector Pills */}
      <div className="mb-5 flex justify-center">
        <div
          role="tablist"
          aria-label="Studio discipline showcase"
          className="inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-[var(--border-subtle)] bg-[var(--surface)]/75 p-1.5 backdrop-blur-xl"
        >
          {SHOWCASE_SLIDES.map((slide) => {
            const active = slide.id === activeId;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveId(slide.id)}
                className={`shrink-0 rounded-full px-4 py-1.5 text-[13px] font-medium transition-all duration-200 ${
                  active
                    ? "bg-[var(--text-white)] text-[#05091C] shadow-sm"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-white)]"
                }`}
              >
                {slide.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Calm, High-Whitespace Apple-Inspired Showcase Frame */}
      <div className="relative overflow-hidden rounded-[26px] border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/90 shadow-[0_-16px_80px_-24px_var(--spotlight-color),0_32px_90px_-30px_rgba(0,0,0,0.92)] backdrop-blur-2xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0.4, scale: 1.01 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.4 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 items-center lg:grid-cols-12"
          >
            {/* Left Clean Editorial Copy */}
            <div className="p-8 text-left sm:p-11 lg:col-span-5">
              <div className="text-[12px] font-medium tracking-wide text-[var(--blue-primary)]">
                {current.label}
              </div>
              <h2 className="mt-3 font-display text-2xl font-semibold leading-snug tracking-tight text-[var(--text-white)] sm:text-[28px]">
                {current.headline}
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                {current.description}
              </p>
              <Link
                href={current.href}
                className="group mt-7 inline-flex items-center gap-2 text-[14.5px] font-medium text-[var(--blue-light)] transition hover:text-[var(--text-white)]"
              >
                <span>{current.cta}</span>
                <ArrowRight className="h-4 w-4 text-[var(--blue-primary)] transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            {/* Right Edge-Blended Studio Visual */}
            <div className="relative aspect-[16/10] w-full overflow-hidden lg:col-span-7 lg:aspect-[16/11]">
              <Image
                src={current.image}
                alt={current.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 620px"
                className="object-cover"
                style={{
                  maskImage:
                    "linear-gradient(to left, rgba(0,0,0,1) 52%, rgba(0,0,0,0.45) 82%, transparent 100%)",
                  WebkitMaskImage:
                    "linear-gradient(to left, rgba(0,0,0,1) 52%, rgba(0,0,0,0.45) 82%, transparent 100%)",
                }}
                priority
              />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
