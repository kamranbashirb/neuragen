"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  AudioWaveform,
  BrainCircuit,
  CheckCircle2,
  ChevronRight,
  Code2,
  Compass,
  Cpu,
  Rocket,
  ScanEye,
  Wrench,
} from "lucide-react";
import { ClientTrustStrip } from "./ClientTrustStrip";
import { SoyHeroOrb } from "./SoyHeroOrb";
import { ParallaxLayer, Reveal } from "./MotionPrimitives";
import { SpotlightTiltCard } from "./ParallaxEffects";
import { FinalCtaSection } from "./FinalCtaSection";
import { TestimonialsSection } from "./TestimonialsSection";
import { CASE_STUDIES } from "@/data/work";
import { trackEvent } from "@/lib/analytics";

const FLAGSHIP_WORK_SLUGS = [
  "neural-knowledge-copilot",
  "visionguard-annotation-pipeline",
  "meridian-bi-telemetry",
  "echoes-interactive-audio",
];

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Discover",
    desc: "Understand the real bottleneck and goals.",
    icon: Compass,
  },
  {
    num: "02",
    title: "Design",
    desc: "Map the simplest reliable path forward.",
    icon: Cpu,
  },
  {
    num: "03",
    title: "Build",
    desc: "Develop, test, and refine with clear feedback.",
    icon: Wrench,
  },
  {
    num: "04",
    title: "Deliver",
    desc: "Launch smoothly with documentation and care.",
    icon: Rocket,
  },
];

export function HomeClient() {
  const prefersReduced = useReducedMotion();
  const flagshipWork = CASE_STUDIES.filter((c) =>
    FLAGSHIP_WORK_SLUGS.includes(c.slug)
  );

  return (
    <>
      {/* 1. LAYERED EDITORIAL NEURAGEN / SOY ORB HERO */}
      <SoyHeroOrb />

      {/* 2. APPLE 2x2 ALTERNATING PRODUCT PROMO GRID WITH SCROLL PARALLAX */}
      <section className="bg-white py-16 text-[#1D1D1F] sm:py-20">
        <div className="mx-auto max-w-[1380px] px-3.5 sm:px-5">
          <Reveal>
            <div className="mx-auto max-w-[720px] px-2 pb-10 text-center sm:pb-12">
              <h2 className="text-shader-dark text-[32px] font-semibold leading-[1.1] tracking-[-0.03em] sm:text-[46px]">
                Six disciplines. One studio.
              </h2>
              <p className="mt-3 text-[17px] leading-[1.4] tracking-[-0.012em] text-[#6E6E73] sm:text-[20px]">
                From grounded document assistants to interactive audio, every
                system is engineered to feel effortless.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
            {/* Tile 1: Light Cool Gray — AI & Copilots */}
            <Reveal className="h-full">
              <div className="group flex h-full flex-col justify-between overflow-hidden rounded-[26px] border border-black/[0.04] bg-[#F5F5F7] px-6 pt-11 text-center text-[#1D1D1F] shadow-[0_12px_36px_-22px_rgba(0,0,0,0.08)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_24px_54px_-22px_rgba(0,0,0,0.14)] sm:px-10 sm:pt-14">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-[13px] font-semibold tracking-[-0.01em] text-[#6E6E73]">
                    <BrainCircuit className="h-4 w-4 text-[#1D1D1F]" />
                    <span>Intelligence</span>
                  </div>
                  <h3 className="mt-1.5 text-[32px] font-semibold leading-[1.1] tracking-[-0.025em] text-[#1D1D1F] sm:text-[38px]">
                    AI &amp; Copilots
                  </h3>
                  <p className="mx-auto mt-2 max-w-[380px] text-[17px] leading-[1.35] text-[#1D1D1F]/80">
                    Grounded answers built from your own files, with clear
                    citations.
                  </p>
                  <div className="mt-5 flex flex-wrap items-center justify-center gap-3.5">
                    <Link
                      href="/services/ai-development"
                      className="btn-sheen rounded-full bg-[#1D1D1F] px-5 py-2 text-[14px] font-normal text-white transition hover:bg-black"
                    >
                      Learn more
                    </Link>
                    <Link
                      href="/work/neural-knowledge-copilot"
                      className="inline-flex items-center gap-0.5 text-[14px] font-normal text-[#1D1D1F] hover:underline"
                    >
                      <span>Try Helios</span>
                      <ChevronRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>

                <ParallaxLayer offset={18} className="mx-auto mt-9 w-full max-w-[420px]">
                  <div className="rounded-t-[20px] border border-black/[0.06] border-b-0 bg-white p-5 text-left shadow-[0_14px_40px_-14px_rgba(0,0,0,0.14)] transition-transform duration-500 group-hover:-translate-y-1">
                    <div className="flex items-center justify-between text-[11px] font-medium text-[#6E6E73]">
                      <span>Helios Retrieval Engine</span>
                      <span className="inline-flex items-center gap-1 text-[#1D1D1F]">
                        <CheckCircle2 className="h-3.5 w-3.5" />3 Sources Verified
                      </span>
                    </div>
                    <div className="mt-3 rounded-xl bg-[#F5F5F7] px-3.5 py-2.5 text-[13px] font-medium text-[#1D1D1F]">
                      “Summarize Q3 SLA changes with policy citations.”
                    </div>
                    <div className="mt-2.5 flex items-center justify-between rounded-xl border border-black/[0.08] bg-black/[0.03] px-3.5 py-2.5 text-[12px] text-[#1D1D1F]">
                      <span>Human approval required before write-back</span>
                      <span className="font-semibold text-[#1D1D1F]">Ready</span>
                    </div>
                  </div>
                </ParallaxLayer>
              </div>
            </Reveal>

            {/* Tile 2: Pure Black — VisionGuard & Data */}
            <Reveal delay={0.05} className="h-full">
              <div className="group flex h-full flex-col justify-between overflow-hidden rounded-[26px] border border-white/[0.08] bg-black px-6 pt-11 text-center text-[#F5F5F7] shadow-[0_18px_48px_-22px_rgba(0,0,0,0.5)] transition duration-500 hover:-translate-y-1 hover:border-white/[0.2] sm:px-10 sm:pt-14">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-[13px] font-semibold tracking-[-0.01em] text-[#A1A1A6]">
                    <ScanEye className="h-4 w-4 text-[#F5F5F7]" />
                    <span>Calibration &amp; QA</span>
                  </div>
                  <h3 className="mt-1.5 text-[32px] font-semibold leading-[1.1] tracking-[-0.025em] text-[#F5F5F7] sm:text-[38px]">
                    Vision &amp; Data Pipelines
                  </h3>
                  <p className="mx-auto mt-2 max-w-[380px] text-[17px] leading-[1.35] text-[#A1A1A6]">
                    Start with a 500-frame calibration batch before scaling
                    labels.
                  </p>
                  <div className="mt-5 flex flex-wrap items-center justify-center gap-3.5">
                    <Link
                      href="/services/data-labeling"
                      className="btn-sheen rounded-full bg-[#F5F5F7] px-5 py-2 text-[14px] font-medium text-black transition hover:bg-white"
                    >
                      Learn more
                    </Link>
                    <Link
                      href="/work/visionguard-annotation-pipeline"
                      className="inline-flex items-center gap-0.5 text-[14px] font-normal text-[#F5F5F7] hover:underline"
                    >
                      <span>Try Canvas</span>
                      <ChevronRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>

                <ParallaxLayer offset={24} className="mx-auto mt-9 w-full max-w-[420px]">
                  <div className="rounded-t-[20px] border border-white/[0.12] border-b-0 bg-[#161617] p-5 text-left transition-transform duration-500 group-hover:-translate-y-1">
                    <div className="flex items-center justify-between text-[11px] font-medium text-[#86868B]">
                      <span>VisionGuard QA Inspector</span>
                      <span className="font-medium text-[#30D158]">
                        98.2% Pass Rate
                      </span>
                    </div>
                    <div className="mt-3 grid grid-cols-3 gap-2">
                      {[
                        { label: "Tightness", val: "0.94 IoU" },
                        { label: "Duplicates", val: "0 found" },
                        { label: "Schema", val: "Valid" },
                      ].map((cell) => (
                        <div
                          key={cell.label}
                          className="rounded-xl border border-white/[0.08] bg-[#1D1D1F] p-2.5"
                        >
                          <div className="text-[10.5px] text-[#86868B]">
                            {cell.label}
                          </div>
                          <div className="mt-0.5 text-[13px] font-semibold text-[#F5F5F7]">
                            {cell.val}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </ParallaxLayer>
              </div>
            </Reveal>

            {/* Tile 3: Pure Black — Web, SaaS & Analytics */}
            <Reveal delay={0.08} className="h-full">
              <div className="group flex h-full flex-col justify-between overflow-hidden rounded-[26px] border border-white/[0.08] bg-black px-6 pt-11 text-center text-[#F5F5F7] shadow-[0_18px_48px_-22px_rgba(0,0,0,0.5)] transition duration-500 hover:-translate-y-1 hover:border-white/[0.2] sm:px-10 sm:pt-14">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-[13px] font-semibold tracking-[-0.01em] text-[#A1A1A6]">
                    <Code2 className="h-4 w-4 text-[#F5F5F7]" />
                    <span>Software &amp; BI</span>
                  </div>
                  <h3 className="mt-1.5 text-[32px] font-semibold leading-[1.1] tracking-[-0.025em] text-[#F5F5F7] sm:text-[38px]">
                    Web, SaaS &amp; Cockpits
                  </h3>
                  <p className="mx-auto mt-2 max-w-[400px] text-[17px] leading-[1.35] text-[#A1A1A6]">
                    Responsive web products and interactive Meridian executive
                    dashboards.
                  </p>
                  <div className="mt-5 flex flex-wrap items-center justify-center gap-3.5">
                    <Link
                      href="/services/saas-development"
                      className="btn-sheen rounded-full bg-[#F5F5F7] px-5 py-2 text-[14px] font-medium text-black transition hover:bg-white"
                    >
                      Learn more
                    </Link>
                    <Link
                      href="/work/meridian-bi-telemetry"
                      className="inline-flex items-center gap-0.5 text-[14px] font-normal text-[#F5F5F7] hover:underline"
                    >
                      <span>Open Meridian</span>
                      <ChevronRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>

                <ParallaxLayer offset={24} className="mx-auto mt-9 w-full max-w-[420px]">
                  <div className="rounded-t-[20px] border border-white/[0.12] border-b-0 bg-[#161617] p-5 text-left transition-transform duration-500 group-hover:-translate-y-1">
                    <div className="flex items-center justify-between text-[11px] font-medium text-[#86868B]">
                      <span>Meridian Executive Cockpit</span>
                      <span className="text-[#F5F5F7]">Live Cohort Filter</span>
                    </div>
                    <div className="mt-3 flex h-12 items-end gap-2 pt-2">
                      {[38, 52, 46, 68, 74, 86, 94].map((h, i) => (
                        <motion.div
                          key={i}
                          initial={prefersReduced ? false : { scaleY: 0.2 }}
                          whileInView={{ scaleY: 1 }}
                          viewport={{ once: true, amount: 0.4 }}
                          transition={{
                            duration: 0.5,
                            delay: i * 0.05,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          style={{ height: `${Math.round(h * 0.45)}px` }}
                          className={`flex-1 origin-bottom rounded-t-md ${
                            i >= 5 ? "bg-[#F5F5F7]" : "bg-white/[0.16]"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </ParallaxLayer>
              </div>
            </Reveal>

            {/* Tile 4: Light Cool Gray — Game & App Audio */}
            <Reveal delay={0.12} className="h-full">
              <div className="group flex h-full flex-col justify-between overflow-hidden rounded-[26px] border border-black/[0.04] bg-[#F5F5F7] px-6 pt-11 text-center text-[#1D1D1F] shadow-[0_12px_36px_-22px_rgba(0,0,0,0.08)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_24px_54px_-22px_rgba(0,0,0,0.14)] sm:px-10 sm:pt-14">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-[13px] font-semibold tracking-[-0.01em] text-[#6E6E73]">
                    <AudioWaveform className="h-4 w-4 text-[#1D1D1F]" />
                    <span>Sonic Identity</span>
                  </div>
                  <h3 className="mt-1.5 text-[32px] font-semibold leading-[1.1] tracking-[-0.025em] text-[#1D1D1F] sm:text-[38px]">
                    Game &amp; App Audio
                  </h3>
                  <p className="mx-auto mt-2 max-w-[390px] text-[17px] leading-[1.35] text-[#1D1D1F]/80">
                    Adaptive Wwise &amp; FMOD stems plus refined UI sound
                    design.
                  </p>
                  <div className="mt-5 flex flex-wrap items-center justify-center gap-3.5">
                    <Link
                      href="/services/game-audio"
                      className="btn-sheen rounded-full bg-[#1D1D1F] px-5 py-2 text-[14px] font-normal text-white transition hover:bg-black"
                    >
                      Learn more
                    </Link>
                    <Link
                      href="/work/echoes-interactive-audio"
                      className="inline-flex items-center gap-0.5 text-[14px] font-normal text-[#1D1D1F] hover:underline"
                    >
                      <span>Play Crossfader</span>
                      <ChevronRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>

                <ParallaxLayer offset={18} className="mx-auto mt-9 w-full max-w-[420px]">
                  <div className="rounded-t-[20px] border border-black/[0.06] border-b-0 bg-white p-5 text-left shadow-[0_14px_40px_-14px_rgba(0,0,0,0.14)] transition-transform duration-500 group-hover:-translate-y-1">
                    <div className="flex items-center justify-between text-[11px] font-medium text-[#6E6E73]">
                      <span>Echoes Adaptive Mixer</span>
                      <span className="text-[#1D1D1F]">48 kHz · 4 Stems</span>
                    </div>
                    <div className="mt-3.5 flex h-11 items-center gap-1.5">
                      {[
                        26, 48, 34, 72, 90, 58, 84, 62, 92, 44, 70, 54, 80, 36,
                        60, 42,
                      ].map((bar, i) => (
                        <motion.div
                          key={i}
                          animate={
                            prefersReduced
                              ? undefined
                              : {
                                  scaleY: [
                                    1,
                                    i % 2 === 0 ? 0.65 : 1.15,
                                    1,
                                  ],
                                }
                          }
                          transition={{
                            duration: 1.8 + (i % 4) * 0.35,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: i * 0.08,
                          }}
                          style={{ height: `${bar}%` }}
                          className={`flex-1 origin-center rounded-full ${
                            i % 3 === 1 ? "bg-[#1D1D1F]" : "bg-[#1D1D1F]/20"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </ParallaxLayer>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. PRIOR COLLABORATION EXPERIENCE STRIP (#F5F5F7) */}
      <Reveal>
        <ClientTrustStrip />
      </Reveal>

      {/* 4. FEATURED INTERACTIVE WORK (#FFFFFF) WITH 3D SPOTLIGHT TILT */}
      <section className="bg-white py-20 text-[#1D1D1F] sm:py-24">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="text-[13px] font-semibold tracking-[-0.01em] text-[#6E6E73]">
                  Interactive Previews
                </span>
                <h2 className="text-shader-dark mt-1.5 text-[32px] font-semibold leading-[1.1] tracking-[-0.03em] sm:text-[42px]">
                  Explore sample builds live.
                </h2>
              </div>
              <Link
                href="/work"
                onClick={() =>
                  trackEvent("cta_click", {
                    location: "home_work",
                    label: "View all work",
                  })
                }
                className="inline-flex items-center gap-0.5 text-[15px] font-normal text-[#1D1D1F] hover:underline"
              >
                <span>View all case studies</span>
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {flagshipWork.map((project, idx) => (
              <Reveal key={project.slug} delay={idx * 0.06} className="h-full">
                <SpotlightTiltCard
                  tone="light"
                  className="h-full rounded-[24px] bg-[#F5F5F7] transition-shadow duration-300 hover:shadow-[0_20px_44px_-20px_rgba(0,0,0,0.14)]"
                >
                  <Link
                    href={`/work/${project.slug}`}
                    onClick={() =>
                      trackEvent("portfolio_click", {
                        slug: project.slug,
                        location: "home_flagship",
                      })
                    }
                    className="group flex h-full flex-col justify-between p-7 sm:p-8"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-[12px] font-semibold tracking-[-0.01em] text-[#6E6E73]">
                          {project.homepageCategory}
                        </span>
                        {project.hasLiveDemo && (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-[#1D1D1F] shadow-sm">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#30D158]" />
                            Interactive Demo
                          </span>
                        )}
                      </div>
                      <h3 className="mt-3 text-[24px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#1D1D1F]">
                        {project.title}
                      </h3>
                      <p className="mt-2.5 text-[15px] leading-[1.5] text-[#6E6E73]">
                        {project.summary}
                      </p>
                    </div>

                    {project.metrics[0] && (
                      <div className="mt-6 flex items-center justify-between border-t border-[#D2D2D7]/70 pt-4 text-[13px]">
                        <span className="text-[#6E6E73]">
                          {project.metrics[0].label}:{" "}
                          <strong className="font-semibold text-[#1D1D1F]">
                            {project.metrics[0].value}
                          </strong>
                        </span>
                        <span className="inline-flex items-center gap-0.5 font-medium text-[#1D1D1F] group-hover:underline">
                          <span>Try it</span>
                          <ChevronRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                        </span>
                      </div>
                    )}
                  </Link>
                </SpotlightTiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. HOW WE WORK (#F5F5F7) */}
      <section className="bg-[#F5F5F7] py-20 text-[#1D1D1F] sm:py-24">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-xl">
                <span className="text-[13px] font-semibold tracking-[-0.01em] text-[#6E6E73]">
                  How we work
                </span>
                <h2 className="text-shader-dark mt-1.5 text-[32px] font-semibold leading-[1.1] tracking-[-0.03em] sm:text-[40px]">
                  Simple steps from idea to launch.
                </h2>
              </div>
              <Link
                href="/tools"
                className="inline-flex items-center gap-0.5 text-[15px] font-normal text-[#1D1D1F] hover:underline"
              >
                <span>Open free planning tools</span>
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step, idx) => {
              const Icon = step.icon;
              return (
                <Reveal key={step.num} delay={idx * 0.06} className="h-full">
                  <div className="flex h-full flex-col justify-between rounded-[22px] border border-black/[0.04] bg-white p-6 shadow-[0_8px_28px_-16px_rgba(0,0,0,0.08)] transition duration-400 hover:-translate-y-1 hover:shadow-[0_22px_44px_-20px_rgba(0,0,0,0.14)] active:scale-[0.985]">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-[12px] font-semibold text-[#6E6E73]">
                          Step {step.num}
                        </span>
                        <Icon className="h-4 w-4 text-[#86868B]" />
                      </div>
                      <h3 className="mt-4 text-[20px] font-semibold tracking-[-0.02em] text-[#1D1D1F]">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-[14.5px] leading-[1.5] text-[#6E6E73]">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. CLIENT NOTES (#FFFFFF) */}
      <TestimonialsSection />

      {/* 7. FINAL CTA (#000000) */}
      <FinalCtaSection />
    </>
  );
}
