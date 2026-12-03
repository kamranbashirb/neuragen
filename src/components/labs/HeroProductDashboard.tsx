"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  AudioWaveform,
  BarChart3,
  BrainCircuit,
  Code2,
  Layers,
  ScanEye,
} from "lucide-react";

const WORKSPACE_TABS = [
  {
    id: "ai",
    label: "AI & Copilots",
    icon: BrainCircuit,
    headline: "Grounded assistants built on your own documents.",
    summary:
      "Every answer cites its source passage and asks for human approval before making changes.",
    metricLabel: "Pilot lookup speed",
    metricValue: "12m → 38s",
    subMetric: "100% cited answers",
    href: "/work/neural-knowledge-copilot",
    cta: "Try Helios Assistant",
    points: [32, 38, 44, 52, 61, 68, 79, 88],
  },
  {
    id: "data",
    label: "Vision & Data",
    icon: ScanEye,
    headline: "Clean labels and automated checks before training.",
    summary:
      "Spot loose bounding boxes, missing tags, and duplicate frames early with a pilot calibration batch.",
    metricLabel: "Label error drop",
    metricValue: "11.4% → 1.8%",
    subMetric: "Zero schema errors",
    href: "/work/visionguard-annotation-pipeline",
    cta: "Try VisionGuard Canvas",
    points: [85, 76, 68, 54, 42, 30, 22, 14],
  },
  {
    id: "software",
    label: "Web & SaaS",
    icon: Code2,
    headline: "Fast, calm web apps built to last.",
    summary:
      "Clean interfaces, reliable APIs, and responsive dashboards designed around real team workflows.",
    metricLabel: "Audit score",
    metricValue: "98 / 100",
    subMetric: "42 reusable components",
    href: "/work/nexus-saas-command",
    cta: "Explore SaaS Work",
    points: [44, 50, 58, 63, 72, 81, 90, 96],
  },
  {
    id: "design",
    label: "Product Design",
    icon: Layers,
    headline: "Interfaces people understand at a glance.",
    summary:
      "Consistent typography, calm dark surfaces, and accessible interactions from wireframe to final code.",
    metricLabel: "Handoff friction",
    metricValue: "-45%",
    subMetric: "WCAG AA verified",
    href: "/work/orbital-design-system",
    cta: "View Design System",
    points: [40, 48, 55, 62, 70, 78, 84, 92],
  },
  {
    id: "analytics",
    label: "Analytics",
    icon: BarChart3,
    headline: "One clear view instead of six spreadsheets.",
    summary:
      "Filter cohorts, channels, and timeframes interactively so leadership sees what changed in seconds.",
    metricLabel: "Reporting saved",
    metricValue: "9 hrs/wk",
    subMetric: "Instant cohort slices",
    href: "/work/meridian-bi-telemetry",
    cta: "Open Meridian Dashboard",
    points: [28, 35, 42, 51, 58, 66, 75, 86],
  },
  {
    id: "audio",
    label: "Game & App Audio",
    icon: AudioWaveform,
    headline: "Adaptive sound that responds to every moment.",
    summary:
      "Original game scores, calm UI chimes, and Wwise/FMOD crossfading built specifically for your product.",
    metricLabel: "Blend speed",
    metricValue: "< 120ms",
    subMetric: "4 live adaptive layers",
    href: "/work/echoes-interactive-audio",
    cta: "Play Audio Crossfader",
    points: [22, 34, 49, 64, 72, 81, 89, 94],
  },
] as const;

export function HeroProductDashboard() {
  const [activeId, setActiveId] =
    useState<(typeof WORKSPACE_TABS)[number]["id"]>("ai");
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "center center"],
  });
  const liftY = useTransform(scrollYProgress, [0, 1], [36, 0]);
  const liftScale = useTransform(scrollYProgress, [0, 1], [0.955, 1]);
  const liftRotateX = useTransform(scrollYProgress, [0, 1], [6, 0]);

  const current =
    WORKSPACE_TABS.find((t) => t.id === activeId) ?? WORKSPACE_TABS[0];

  const w = 520;
  const h = 150;
  const coords = current.points.map((v, i) => ({
    x: 16 + (i * (w - 32)) / (current.points.length - 1),
    y: h - 18 - (v / 100) * (h - 36),
  }));
  const line = coords
    .map((c, i) => `${i === 0 ? "M" : "L"} ${c.x} ${c.y}`)
    .join(" ");
  const area = `${line} L ${coords[coords.length - 1].x} ${h - 18} L ${coords[0].x} ${h - 18} Z`;

  return (
    <motion.div
      ref={containerRef}
      style={
        prefersReduced
          ? undefined
          : {
              y: liftY,
              scale: liftScale,
              rotateX: liftRotateX,
              transformPerspective: 1400,
            }
      }
      className="relative mx-auto mt-6 w-full max-w-[980px] will-change-transform"
    >
      {/* Breathing violet halo framing the window */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReduced
            ? undefined
            : { opacity: [0.65, 1, 0.65], scale: [0.98, 1.03, 0.98] }
        }
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -inset-x-6 -top-10 h-64 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.34),rgba(38,22,74,0.38)_45%,transparent_75%)] blur-3xl"
      />

      <div className="relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#06030E]/95 shadow-[0_30px_100px_-20px_rgba(0,0,0,0.95),0_0_60px_-24px_rgba(139,92,246,0.45)] backdrop-blur-2xl">
        {/* Minimal macOS-style window header */}
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[#0A0516]/90 px-4 py-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]/70" />
          </div>
          <span className="text-[11.5px] font-medium text-[var(--text-muted)]">
            Studio Overview · {current.label}
          </span>
          <div className="w-10" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Fluid Sidebar Tabs with Shared layoutId Pill */}
          <div className="flex snap-x snap-mandatory gap-1.5 overflow-x-auto border-b border-[var(--border-subtle)] bg-[#05020C] p-3 lg:col-span-3 lg:flex-col lg:border-b-0 lg:border-r lg:p-4">
            {WORKSPACE_TABS.map((tab) => {
              const Icon = tab.icon;
              const isSelected = tab.id === activeId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveId(tab.id)}
                  className={`relative flex shrink-0 snap-start items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-xs font-medium transition-colors ${
                    isSelected
                      ? "text-white"
                      : "text-[var(--text-secondary)] hover:text-white"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="studio-sidebar-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-xl border border-[var(--border-hover)] bg-[#26164A]/70 shadow-[0_0_20px_-8px_rgba(196,171,228,0.45)]"
                    />
                  )}
                  <Icon
                    className={`relative z-10 h-4 w-4 shrink-0 transition-colors ${
                      isSelected ? "text-[var(--blue-primary)]" : "text-[var(--text-muted)]"
                    }`}
                  />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Animated Main Preview Pane */}
          <div className="p-6 text-left sm:p-8 lg:col-span-9">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={prefersReduced ? false : { opacity: 0, y: 10, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -8, filter: "blur(4px)" }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-start">
                  <div className="md:col-span-7">
                    <div className="text-xs font-medium text-[var(--blue-primary)]">
                      {current.label}
                    </div>
                    <h2 className="mt-2 font-display text-2xl font-semibold leading-snug tracking-tight text-white">
                      {current.headline}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {current.summary}
                    </p>

                    <Link
                      href={current.href}
                      className="btn-sheen mt-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#030108] transition hover:scale-[1.02] hover:bg-[var(--blue-light)]"
                    >
                      {current.cta} <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>

                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[#0B0619]/85 p-4 md:col-span-5">
                    <div className="text-[11px] text-[var(--text-muted)]">
                      {current.metricLabel}
                    </div>
                    <div className="mt-1 font-display text-3xl font-semibold text-white">
                      {current.metricValue}
                    </div>
                    <div className="mt-1 text-xs text-[var(--blue-primary)]">
                      {current.subMetric}
                    </div>
                  </div>
                </div>

                {/* Animated Glowing Curve Drawing */}
                <div className="mt-6 rounded-xl border border-[var(--border-subtle)] bg-[#080412]/90 p-4">
                  <svg
                    viewBox={`0 0 ${w} ${h}`}
                    className="block h-32 w-full overflow-visible"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="heroWinArea" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="rgba(139, 92, 246, 0.42)" />
                        <stop offset="100%" stopColor="rgba(139, 92, 246, 0.0)" />
                      </linearGradient>
                    </defs>
                    <motion.path
                      d={area}
                      fill="url(#heroWinArea)"
                      initial={prefersReduced ? false : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.45 }}
                    />
                    <motion.path
                      d={line}
                      fill="none"
                      stroke="#C4ABE4"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={prefersReduced ? false : { pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                    />
                    {coords.map((c, idx) => {
                      const isLast = idx === coords.length - 1;
                      return (
                        <g key={idx}>
                          {isLast && !prefersReduced && (
                            <motion.circle
                              cx={c.x}
                              cy={c.y}
                              r={9}
                              fill="rgba(196, 171, 228, 0.28)"
                              animate={{ scale: [0.85, 1.35, 0.85], opacity: [0.4, 0.85, 0.4] }}
                              transition={{ duration: 2.2, repeat: Infinity }}
                            />
                          )}
                          <circle
                            cx={c.x}
                            cy={c.y}
                            r={isLast ? 4.5 : 2.5}
                            fill={isLast ? "#FFFFFF" : "#C4ABE4"}
                          />
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
