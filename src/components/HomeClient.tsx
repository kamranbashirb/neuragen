"use client";

import React, { useRef } from "react";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowDownCircle,
  ArrowRight,
  AudioWaveform,
  BarChart3,
  BrainCircuit,
  Code2,
  Compass,
  Cpu,
  Rocket,
  Wrench,
} from "lucide-react";
import { EclipseBackdrop } from "./EclipseBackdrop";
import { ClientTrustStrip } from "./ClientTrustStrip";
import { HeroProductDashboard } from "./labs/HeroProductDashboard";
import { MagneticWrapper, Reveal } from "./MotionPrimitives";
import { SpotlightTiltCard } from "./ParallaxEffects";
import { FinalCtaSection } from "./FinalCtaSection";
import { TestimonialsSection } from "./TestimonialsSection";
import {
  KineticHeadline,
  ScrubGradientHeading,
  ScrollFadeText,
} from "./TextEffects";
import { BoxVisualAccent } from "./BoxVisualAccent";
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
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroContentY = useTransform(heroScroll, [0, 1], [0, 72]);
  const heroContentOpacity = useTransform(heroScroll, [0, 0.72], [1, 0]);

  const flagshipWork = CASE_STUDIES.filter((c) =>
    FLAGSHIP_WORK_SLUGS.includes(c.slug)
  );

  return (
    <>
      {/* 1. LIVING ECLIPSE HORIZON HERO */}
      <section
        ref={heroRef}
        className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden pb-16 pt-32 sm:pt-36"
      >
        <EclipseBackdrop variant="hero" />

        <motion.div
          style={
            prefersReduced
              ? undefined
              : { y: heroContentY, opacity: heroContentOpacity }
          }
          className="relative z-10 mx-auto w-full max-w-[960px] px-5 pt-12 text-center sm:px-8 sm:pt-16"
        >
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hover)] bg-[var(--surface)]/65 px-4 py-1.5 backdrop-blur-md"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--blue-primary)] shadow-[0_0_8px_var(--blue-primary)]" />
            <span className="text-[12px] font-medium text-[var(--blue-primary)]">
              Digital Product &amp; Creative Studio
            </span>
          </motion.div>

          <div className="mt-7">
            <KineticHeadline
              className="mx-auto max-w-3xl"
              lines={[
                { text: "Building the Future of" },
                { text: "Intelligent Products", luminous: false },
              ]}
            />
          </div>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 16, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.65, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-6 max-w-xl text-[15.5px] leading-relaxed text-[var(--text-secondary)] sm:text-[16.5px]"
          >
            NeuraGen brings together practical AI, clean training data, modern
            software, and expressive sound—crafted under one studio.
          </motion.p>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex justify-center"
          >
            <MagneticWrapper strength={0.22}>
              <a
                href="#studio-overview"
                onClick={() =>
                  trackEvent("cta_click", {
                    location: "hero",
                    label: "Learn more",
                  })
                }
                className="btn-sheen group inline-flex items-center gap-2.5 rounded-full border border-[var(--border-hover)] bg-[#26164A]/45 p-1 shadow-[0_0_32px_-8px_rgba(196,171,228,0.45)] backdrop-blur-md transition hover:border-[var(--blue-primary)] hover:bg-[#26164A]/75"
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[#0B061B]/85 px-5 py-2 text-[13.5px] font-medium text-white">
                  <span>Learn more</span>
                  <ArrowDownCircle className="h-4 w-4 text-[var(--blue-primary)] transition-transform duration-300 group-hover:translate-y-0.5" />
                </span>
              </a>
            </MagneticWrapper>
          </motion.div>
        </motion.div>
      </section>

      {/* 2. INTERACTIVE STUDIO OVERVIEW WINDOW */}
      <section
        id="studio-overview"
        className="relative scroll-mt-16 bg-[var(--bg-primary)] pb-16 pt-6"
      >
        <div className="mx-auto w-full max-w-[1160px] px-5 sm:px-8">
          <HeroProductDashboard />
        </div>
      </section>

      {/* 3. QUIET MONOCHROME EXPERIENCE STRIP */}
      <ClientTrustStrip tone="dark" />

      {/* 4. ASYMMETRIC BENTO GRID WITH 3D SPOTLIGHT TILT */}
      <section className="relative bg-[var(--bg-primary)] py-20 sm:py-24">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <ScrubGradientHeading className="text-white">
              Six disciplines, designed to work as{" "}
              <span className="text-[var(--blue-primary)]">one team.</span>
            </ScrubGradientHeading>
            <ScrollFadeText className="mt-4 text-[15.5px] leading-relaxed text-[var(--text-secondary)]">
              Instead of coordinating separate vendors for AI, design, data, and
              audio, NeuraGen brings every layer together cleanly.
            </ScrollFadeText>
          </div>

          {/* Row 1: 5/7 Asymmetric Bento */}
          <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-12">
            <Reveal delay={0.04} className="lg:col-span-5">
              <SpotlightTiltCard className="glass-card h-full rounded-2xl">
                <Link
                  href="/services/ai-development"
                  className="group relative flex h-full flex-col justify-between p-7"
                >
                  <div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[#130A26] text-[var(--blue-primary)] transition-transform duration-300 group-hover:scale-110">
                      <BrainCircuit className="h-5 w-5" />
                    </div>
                    <div className="mt-8 transition-transform duration-500 group-hover:scale-[1.03]">
                      <BoxVisualAccent variant="neural-arc" className="h-24 w-full opacity-90" />
                    </div>
                  </div>
                  <div className="mt-6">
                    <h3 className="font-display text-xl font-semibold text-white transition-colors group-hover:text-[var(--blue-primary)]">
                      AI &amp; Workflow Automation
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      Grounded document assistants, custom automations, and clear human approval steps.
                    </p>
                  </div>
                </Link>
              </SpotlightTiltCard>
            </Reveal>

            <Reveal delay={0.09} className="lg:col-span-7">
              <SpotlightTiltCard className="glass-card h-full rounded-2xl">
                <Link
                  href="/services/web-development"
                  className="group relative flex h-full flex-col justify-between p-7"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[#130A26] text-[var(--blue-primary)] transition-transform duration-300 group-hover:scale-110">
                      <Code2 className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-[var(--border-subtle)] bg-[#0E071D] px-3 py-1 text-xs text-[var(--blue-primary)]">
                      Web · SaaS · Product Design
                    </span>
                  </div>

                  <div className="my-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {[
                      { k: "Interfaces", v: "Clean UI" },
                      { k: "Architecture", v: "Fast & Typed" },
                      { k: "Accessibility", v: "WCAG AA" },
                    ].map((tile) => (
                      <div
                        key={tile.k}
                        className="rounded-xl border border-[var(--border-subtle)] bg-[#040209]/80 p-3.5 transition-colors group-hover:border-[var(--border-hover)]"
                      >
                        <div className="text-[11px] text-[var(--text-muted)]">{tile.k}</div>
                        <div className="mt-1 font-display text-sm font-semibold text-white">
                          {tile.v}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div>
                    <h3 className="font-display text-xl font-semibold text-white transition-colors group-hover:text-[var(--blue-primary)]">
                      Web Platforms, SaaS &amp; Product Design
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      Calm, responsive websites, multi-user applications, and cohesive design systems built from scratch.
                    </p>
                  </div>
                </Link>
              </SpotlightTiltCard>
            </Reveal>
          </div>

          {/* Row 2: 7/5 Asymmetric Bento */}
          <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
            <Reveal delay={0.12} className="lg:col-span-7">
              <SpotlightTiltCard className="glass-card h-full rounded-2xl">
                <Link
                  href="/services/business-intelligence"
                  className="group relative flex h-full flex-col justify-between p-7"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[#130A26] text-[var(--blue-primary)] transition-transform duration-300 group-hover:scale-110">
                      <BarChart3 className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-[var(--border-subtle)] bg-[#0E071D] px-3 py-1 text-xs text-[var(--blue-primary)]">
                      Vision Data · Analytics
                    </span>
                  </div>

                  <div className="my-6 transition-transform duration-500 group-hover:scale-[1.02]">
                    <BoxVisualAccent variant="particle-wave" className="h-28 w-full" />
                  </div>

                  <div>
                    <h3 className="font-display text-xl font-semibold text-white transition-colors group-hover:text-[var(--blue-primary)]">
                      Data Quality &amp; Business Dashboards
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      Accurate computer vision labeling, dataset hygiene, and interactive dashboards that turn messy tables into clear answers.
                    </p>
                  </div>
                </Link>
              </SpotlightTiltCard>
            </Reveal>

            <Reveal delay={0.16} className="lg:col-span-5">
              <SpotlightTiltCard className="glass-card h-full rounded-2xl">
                <Link
                  href="/services/game-audio"
                  className="group relative flex h-full flex-col justify-between p-7"
                >
                  <div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[#130A26] text-[var(--blue-primary)] transition-transform duration-300 group-hover:scale-110">
                      <AudioWaveform className="h-5 w-5" />
                    </div>
                    <div className="mt-8 transition-transform duration-500 group-hover:scale-105">
                      <BoxVisualAccent variant="audio-rings" className="h-24 w-full opacity-90" />
                    </div>
                  </div>
                  <div className="mt-6">
                    <h3 className="font-display text-xl font-semibold text-white transition-colors group-hover:text-[var(--blue-primary)]">
                      Game Audio &amp; Sonic Identity
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      Adaptive game scores, Wwise &amp; FMOD implementation, and subtle sound feedback for apps.
                    </p>
                  </div>
                </Link>
              </SpotlightTiltCard>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. FEATURED INTERACTIVE WORK */}
      <section className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-20 sm:py-24">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="text-xs font-medium text-[var(--blue-primary)]">
                  Interactive demos
                </span>
                <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  Try our work directly in your browser.
                </h2>
              </div>
              <Link
                href="/work"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--blue-primary)] hover:text-white"
              >
                View all 8 projects <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {flagshipWork.map((project, idx) => (
              <Reveal key={project.slug} delay={idx * 0.06} className="h-full">
                <SpotlightTiltCard className="glass-card h-full rounded-2xl">
                  <Link
                    href={`/work/${project.slug}`}
                    onClick={() =>
                      trackEvent("portfolio_click", {
                        project: project.slug,
                        location: "homepage",
                      })
                    }
                    className="group flex h-full flex-col justify-between p-6 sm:p-7"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-medium text-[var(--blue-primary)]">
                          {project.homepageCategory}
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-950/35 px-2.5 py-0.5 text-[11px] font-medium text-emerald-200">
                          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-300" />
                          Interactive
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-xl font-semibold text-white transition-colors group-hover:text-[var(--blue-primary)]">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {project.summary}
                      </p>
                    </div>

                    {project.metrics[0] && (
                      <div className="mt-6 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4 text-xs">
                        <span className="text-[var(--text-muted)]">
                          {project.metrics[0].label}:{" "}
                          <strong className="font-semibold text-white">
                            {project.metrics[0].value}
                          </strong>
                        </span>
                        <span className="inline-flex items-center gap-1 font-medium text-[var(--blue-primary)]">
                          Try it{" "}
                          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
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

      {/* 6. HOW WE WORK WITH ANIMATED TIMELINE BEAM */}
      <section className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] py-20">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <Reveal>
            <div className="max-w-xl">
              <span className="text-xs font-medium text-[var(--blue-primary)]">
                How we work
              </span>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white">
                Simple steps from idea to launch.
              </h2>
            </div>
          </Reveal>

          <div className="relative mt-10">
            <motion.div
              aria-hidden="true"
              initial={prefersReduced ? false : { scaleX: 0, opacity: 0 }}
              whileInView={{ scaleX: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute left-0 right-0 top-1/2 hidden h-px origin-left -translate-y-1/2 bg-gradient-to-r from-[var(--blue-electric)]/50 via-[var(--blue-primary)]/40 to-transparent lg:block"
            />
            <div className="relative z-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS_STEPS.map((step, idx) => {
                const Icon = step.icon;
                return (
                  <Reveal key={step.num} delay={idx * 0.07} className="h-full">
                    <div className="group h-full rounded-2xl border border-[var(--border-subtle)] bg-[#080412]/90 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--border-hover)]">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-[var(--blue-primary)]">
                          Step {step.num}
                        </span>
                        <Icon className="h-4 w-4 text-[var(--text-muted)] transition-colors group-hover:text-[var(--blue-primary)]" />
                      </div>
                      <h3 className="mt-4 font-display text-lg font-semibold text-white">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {step.desc}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <TestimonialsSection />

      {/* 7. FINAL CTA */}
      <FinalCtaSection />
    </>
  );
}
