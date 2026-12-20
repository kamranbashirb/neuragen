"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  AudioWaveform,
  BarChart3,
  BrainCircuit,
  ChevronRight,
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
      "Consistent typography, balanced contrast, and accessible interactions from wireframe to final code.",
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
      "Original game scores, crisp UI chimes, and Wwise/FMOD crossfading built specifically for your product.",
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
  const liftY = useTransform(scrollYProgress, [0, 1], [44, 0]);
  const liftScale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);
  const liftRotateX = useTransform(scrollYProgress, [0, 1], [7, 0]);

  const bezelX = useMotionValue(50);
  const bezelY = useMotionValue(15);
  const smoothBezelX = useSpring(bezelX, { stiffness: 140, damping: 24 });
  const smoothBezelY = useSpring(bezelY, { stiffness: 140, damping: 24 });
  const bezelSheen = useMotionTemplate`radial-gradient(520px 320px at ${smoothBezelX}% ${smoothBezelY}%, rgba(255, 255, 255, 0.14), rgba(41, 151, 255, 0.08) 40%, transparent 74%)`;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || !containerRef.current) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const rect = containerRef.current.getBoundingClientRect();
    bezelX.set(((e.clientX - rect.left) / rect.width) * 100);
    bezelY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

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
  const lastCoord = coords[coords.length - 1];

  return (
    <motion.div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      style={
        prefersReduced
          ? undefined
          : {
              y: liftY,
              scale: liftScale,
              rotateX: liftRotateX,
              transformPerspective: 1500,
            }
      }
      className="relative mx-auto mt-6 w-full max-w-[980px] will-change-transform"
    >
      {/* Breathing Apple Pro display halo */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReduced
            ? undefined
            : { opacity: [0.65, 1, 0.65], scale: [0.98, 1.02, 0.98] }
        }
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -inset-x-10 -top-8 bottom-10 rounded-[48px] bg-[radial-gradient(ellipse_at_50%_18%,rgba(245,245,247,0.22)_0%,rgba(90,200,250,0.08)_44%,transparent_74%)] blur-2xl"
      />

      {/* macOS Sequoia Studio Frame */}
      <div className="relative overflow-hidden rounded-[22px] border border-white/[0.14] bg-[#161617]/95 text-left shadow-[0_36px_100px_-18px_rgba(0,0,0,0.92),0_0_0_0.5px_rgba(255,255,255,0.1)_inset] backdrop-blur-2xl">
        {/* Specular pointer edge reflection */}
        <motion.div
          aria-hidden="true"
          style={{ background: bezelSheen }}
          className="pointer-events-none absolute inset-0 z-20"
        />

        {/* Top macOS Titlebar */}
        <div className="relative z-10 flex items-center justify-between border-b border-white/[0.08] bg-[#1D1D1F]/90 px-4 py-3 sm:px-5">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-[#FF5F57] shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.25)]" />
            <span className="h-3 w-3 rounded-full bg-[#FEBC2E] shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.25)]" />
            <span className="h-3 w-3 rounded-full bg-[#28C840] shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.25)]" />
            <span className="ml-3 hidden text-[12px] font-medium tracking-[-0.01em] text-[#A1A1A6] sm:inline">
              NeuraGen Studio
            </span>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-white/[0.1] bg-black/45 px-3 py-1">
            <span className="relative flex h-2 w-2 items-center justify-center">
              {!prefersReduced && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#30D158] opacity-60" />
              )}
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#30D158]" />
            </span>
            <span className="text-[11px] font-medium text-[#F5F5F7]">
              Interactive Preview
            </span>
          </div>
        </div>

        <div className="relative z-10 flex flex-col md:flex-row">
          {/* macOS Source-List Sidebar */}
          <aside className="flex gap-1 overflow-x-auto border-b border-white/[0.08] bg-[#161617]/80 p-3 md:w-[236px] md:shrink-0 md:flex-col md:border-b-0 md:border-r md:p-3.5">
            {WORKSPACE_TABS.map((tab) => {
              const Icon = tab.icon;
              const active = tab.id === activeId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveId(tab.id)}
                  className={`relative flex shrink-0 items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-[13px] font-medium tracking-[-0.01em] transition-colors ${
                    active ? "text-white" : "text-[#A1A1A6] hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="studio-sidebar-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-xl bg-[#0071E3] shadow-[0_2px_10px_rgba(0,113,227,0.45)]"
                    />
                  )}
                  <Icon
                    className={`relative z-10 h-4 w-4 shrink-0 ${
                      active ? "text-white" : "text-[#86868B]"
                    }`}
                  />
                  <span className="relative z-10 whitespace-nowrap">
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </aside>

          {/* Main Pro Workspace Canvas */}
          <div className="relative flex-1 overflow-hidden bg-[#0D0D0E] p-6 sm:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={
                  prefersReduced ? false : { opacity: 0, y: 10, scale: 0.99 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={
                  prefersReduced ? undefined : { opacity: 0, y: -8, scale: 0.99 }
                }
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div className="max-w-lg">
                    <div className="text-[12px] font-semibold tracking-[-0.01em] text-[#E5E5EA]">
                      {current.label}
                    </div>
                    <h3 className="mt-1.5 text-[21px] font-semibold leading-[1.18] tracking-[-0.025em] text-[#F5F5F7] sm:text-[25px]">
                      {current.headline}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] leading-[1.5] text-[#A1A1A6]">
                      {current.summary}
                    </p>
                  </div>

                  <div className="shrink-0 rounded-2xl border border-white/[0.1] bg-[#1D1D1F] px-4 py-3.5 sm:min-w-[178px]">
                    <div className="text-[11px] font-medium text-[#86868B]">
                      {current.metricLabel}
                    </div>
                    <div className="mt-1 text-[22px] font-semibold tracking-[-0.02em] text-[#F5F5F7]">
                      {current.metricValue}
                    </div>
                    <div className="mt-1.5 inline-flex items-center rounded-full bg-[#F5F5F7]/15 px-2.5 py-0.5 text-[11px] font-medium text-[#E5E5EA]">
                      {current.subMetric}
                    </div>
                  </div>
                </div>

                {/* Clean Apple Stocks / Telemetry Trend Graph */}
                <div className="mt-6 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#161617] p-4">
                  <div className="mb-2 flex items-center justify-between text-[11.5px]">
                    <span className="font-medium text-[#86868B]">
                      Typical pilot milestone progress
                    </span>
                    <span className="font-medium text-[#E5E5EA]">
                      Sample telemetry
                    </span>
                  </div>
                  <svg
                    viewBox={`0 0 ${w} ${h}`}
                    className="h-32 w-full sm:h-36"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient
                        id={`appleStudioArea-${current.id}`}
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop offset="0%" stopColor="#2997FF" stopOpacity="0.32" />
                        <stop offset="100%" stopColor="#2997FF" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>
                    {[34, 72, 110].map((yPos) => (
                      <line
                        key={yPos}
                        x1="12"
                        y1={yPos}
                        x2={w - 12}
                        y2={yPos}
                        stroke="rgba(255,255,255,0.06)"
                        strokeWidth="1"
                      />
                    ))}
                    <motion.path
                      key={`${current.id}-area`}
                      d={area}
                      fill={`url(#appleStudioArea-${current.id})`}
                      initial={prefersReduced ? false : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.4 }}
                    />
                    <motion.path
                      key={`${current.id}-line`}
                      d={line}
                      fill="none"
                      stroke="#2997FF"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={prefersReduced ? false : { pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    />
                    {coords.map((pt, idx) => {
                      const isLast = idx === coords.length - 1;
                      return (
                        <circle
                          key={idx}
                          cx={pt.x}
                          cy={pt.y}
                          r={isLast ? 4.5 : 3}
                          fill={isLast ? "#FFFFFF" : "#2997FF"}
                          stroke="#2997FF"
                          strokeWidth={isLast ? 2.5 : 0}
                        />
                      );
                    })}
                    {lastCoord && (
                      <motion.circle
                        cx={lastCoord.x}
                        cy={lastCoord.y}
                        r={10}
                        fill="#2997FF"
                        initial={{ opacity: 0.2, scale: 0.85 }}
                        animate={
                          prefersReduced
                            ? undefined
                            : { opacity: [0.22, 0.05, 0.22], scale: [0.9, 1.5, 0.9] }
                        }
                        transition={{
                          duration: 2.6,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      />
                    )}
                  </svg>
                </div>

                {/* Action Footer */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                  <Link
                    href={current.href}
                    className="btn-sheen inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F7] px-5 py-2.5 text-[13.5px] font-medium text-black transition hover:bg-white"
                  >
                    <span>{current.cta}</span>
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-1 text-[13.5px] font-medium text-[#E5E5EA] transition hover:underline"
                  >
                    <span>Explore all 28 services</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
