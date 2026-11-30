"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  AudioWaveform,
  BarChart3,
  BrainCircuit,
  CheckCircle2,
  Code2,
  Compass,
  Cpu,
  Layers,
  Rocket,
  ScanEye,
  Sparkles,
  Wrench,
} from "lucide-react";
import { EclipseBackdrop } from "./EclipseBackdrop";
import { ClientTrustStrip } from "./ClientTrustStrip";
import { HeroProductDashboard } from "./labs/HeroProductDashboard";
import {
  AnimatedStatNumber,
  ImageMaskReveal,
  MagneticWrapper,
  Reveal,
  ScrollZoomMedia,
} from "./MotionPrimitives";
import { FinalCtaSection } from "./FinalCtaSection";
import {
  DecodeEyebrow,
  KineticHeadline,
  ScrollFadeText,
  ScrubGradientHeading,
} from "./TextEffects";
import {
  CapabilityMarquee,
  ParallaxContainer,
  SpotlightTiltCard,
} from "./ParallaxEffects";
import { INDUSTRIES } from "@/data/solutions-industries";
import { CASE_STUDIES } from "@/data/work";
import { trackEvent } from "@/lib/analytics";

const CAPABILITY_INDICATORS = [
  { label: "AI & Machine Learning", href: "/services/ai-development", icon: BrainCircuit },
  { label: "Data & Computer Vision", href: "/services/data-annotation", icon: ScanEye },
  { label: "Software Development", href: "/services/web-development", icon: Code2 },
  { label: "UI/UX & Product Design", href: "/services/ui-ux-design", icon: Layers },
  { label: "Business Intelligence", href: "/services/business-intelligence", icon: BarChart3 },
  { label: "Sound & Interactive Audio", href: "/services/game-audio", icon: AudioWaveform },
];

const DIVISION_CARDS = [
  {
    num: "01",
    title: "AI & Machine Learning",
    desc: "Develop intelligent applications, automate workflows and integrate AI into business operations.",
    cta: "Explore AI Solutions",
    href: "/services/ai-development",
    icon: BrainCircuit,
    image: "/images/ai-neural-core.jpg",
    imageAlt: "Crystalline neural network lattice representing AI engineering",
  },
  {
    num: "02",
    title: "Data & Computer Vision",
    desc: "Prepare, annotate, organize and validate high-quality datasets for machine learning and computer vision.",
    cta: "Explore Data Services",
    href: "/services/data-annotation",
    icon: ScanEye,
    image: "/images/real-data-vision-lab.jpg",
    imageAlt: "Computer vision optical camera lenses and depth calibration workbench",
  },
  {
    num: "03",
    title: "Web & Software Development",
    desc: "Build modern websites, SaaS platforms and custom digital products designed around business requirements.",
    cta: "Explore Development",
    href: "/services/web-development",
    icon: Code2,
    image: "/images/software-saas-mesh.jpg",
    imageAlt: "Layered dark-glass SaaS platform architecture",
  },
  {
    num: "04",
    title: "UI/UX & Product Design",
    desc: "Create intuitive digital experiences through thoughtful research, interface design and product strategy.",
    cta: "Explore Product Design",
    href: "/services/ui-ux-design",
    icon: Layers,
    image: "/images/real-uiux-workspace.jpg",
    imageAlt: "Minimalist UI/UX product designer desk with wireframes and stylus",
  },
  {
    num: "05",
    title: "Business Intelligence",
    desc: "Transform business data into meaningful insights, reporting systems and interactive dashboards.",
    cta: "Explore Analytics",
    href: "/services/business-intelligence",
    icon: BarChart3,
    image: "/images/bi-telemetry-prism.jpg",
    imageAlt: "Volumetric glass telemetry bars and business intelligence curves",
  },
  {
    num: "06",
    title: "Sound & Interactive Audio",
    desc: "Design immersive sound experiences for games, applications, technology products and interactive environments.",
    cta: "Explore Audio Services",
    href: "/services/game-audio",
    icon: AudioWaveform,
    image: "/images/real-sound-studio.jpg",
    imageAlt: "Sound designer working at acoustic studio desk with monitors",
  },
] as const;

const HOME_WORK_IMAGE_MAP: Record<string, string> = {
  "neural-knowledge-copilot": "/images/enterprise-agentic-orb.jpg",
  "visionguard-annotation-pipeline": "/images/data-cv-spatial.jpg",
  "nexus-saas-command": "/images/real-dev-coding.jpg",
  "orbital-design-system": "/images/uiux-design-craft.jpg",
  "meridian-bi-telemetry": "/images/bi-telemetry-prism.jpg",
  "echoes-interactive-audio": "/images/audio-sonic-waves.jpg",
};

const PILLARS = [
  {
    num: "01",
    title: "Multidisciplinary Expertise",
    desc: "Bringing together technical, analytical and creative capabilities.",
  },
  {
    num: "02",
    title: "Practical Innovation",
    desc: "Applying technology to real business requirements.",
  },
  {
    num: "03",
    title: "Thoughtful Execution",
    desc: "Combining planning, design, engineering and testing.",
  },
  {
    num: "04",
    title: "Collaborative Delivery",
    desc: "Working with clients to develop solutions aligned with their goals.",
  },
];

const PROCESS_STAGES = [
  {
    num: "01",
    title: "Discover",
    desc: "Understand the problem, goals and requirements.",
    icon: Compass,
  },
  {
    num: "02",
    title: "Strategize",
    desc: "Define the appropriate creative and technical approach.",
    icon: Cpu,
  },
  {
    num: "03",
    title: "Build",
    desc: "Develop, implement, test and refine.",
    icon: Wrench,
  },
  {
    num: "04",
    title: "Deliver",
    desc: "Launch, optimize and support the solution where agreed.",
    icon: Rocket,
  },
];

export function HomeClient() {
  const prefersReduced = useReducedMotion();
  const featuredWork = CASE_STUDIES.slice(0, 6);
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroTextY = useTransform(heroScroll, [0, 1], [0, 90]);
  const heroTextOpacity = useTransform(heroScroll, [0, 0.72], [1, 0]);

  return (
    <>
      {/* SECTION 01: CINEMATIC ECLIPSE HERO (PURE APPLE-INSPIRED NEGATIVE SPACE) */}
      <section
        ref={heroRef}
        className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden pb-20 pt-28 sm:pt-32"
      >
        <EclipseBackdrop variant="hero" />

        <motion.div
          style={
            prefersReduced
              ? undefined
              : { y: heroTextY, opacity: heroTextOpacity }
          }
          className="relative z-10 mx-auto w-full max-w-[1280px] px-5 text-center sm:px-8"
        >
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--surface)]/55 px-4 py-1.5 backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-[var(--blue-primary)]" />
            <span className="text-[11.5px] font-medium tracking-[0.14em] uppercase text-[var(--blue-light)]">
              Independent Technology & Creative Studio
            </span>
          </motion.div>

          <div className="mt-8">
            <KineticHeadline
              className="mx-auto max-w-4xl"
              lines={[
                { text: "Build Beyond" },
                { text: "The Expected.", luminous: true },
              ]}
            />
          </div>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.34 }}
            className="text-body-lg mx-auto mt-7 max-w-2xl text-[var(--text-secondary)]"
          >
            Intelligent technology, data-driven solutions and creative
            experiences engineered to move businesses forward.
          </motion.p>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.44 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <MagneticWrapper>
              <Link
                href="/services"
                onClick={() =>
                  trackEvent("cta_click", {
                    location: "hero",
                    label: "Explore Our Services",
                  })
                }
                className="btn-sheen group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[var(--blue-electric)] via-[var(--blue-primary)] to-[var(--blue-light)] px-7 py-3.5 text-[15px] font-semibold text-[#05091C] shadow-[0_0_40px_-8px_var(--blue-primary)] transition-all hover:brightness-110"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </MagneticWrapper>

            <Link
              href="/contact"
              onClick={() =>
                trackEvent("cta_click", { location: "hero", label: "Start a Project" })
              }
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--surface)]/65 px-7 py-3.5 text-[15px] font-medium text-[var(--text-white)] backdrop-blur-md transition hover:border-[var(--blue-primary)]/60 hover:bg-[var(--surface-elevated)]"
            >
              Start a Project
            </Link>
          </motion.div>
        </motion.div>

        <div className="absolute inset-x-0 bottom-8 z-10 flex justify-center">
          <a
            href="#introducing-neuragen"
            aria-label="Scroll to introduction"
            className="inline-flex h-9 w-5 items-start justify-center rounded-full border border-[var(--border-subtle)] p-1.5 backdrop-blur-sm"
          >
            <span className="animate-scroll-dot h-2 w-1 rounded-full bg-[var(--blue-primary)]" />
          </a>
        </div>
      </section>

      <CapabilityMarquee />

      {/* CLIENT & ENTERPRISE TRUST STRIP */}
      <ClientTrustStrip tone="dark" />

      {/* APPLE-STYLE DISCIPLINE SPOTLIGHT BAND */}
      <section className="relative bg-[var(--bg-primary)] py-20 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 text-center sm:px-8">
          <Reveal>
            <span className="text-[12px] font-medium tracking-[0.14em] uppercase text-[var(--blue-primary)]">
              Inside The Studio
            </span>
            <h2 className="text-section mx-auto mt-3 max-w-3xl text-[var(--text-white)]">
              Six disciplines. Designed to work as one.
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <HeroProductDashboard />
          </Reveal>
        </div>
      </section>

      {/* SECTION 02: INTRODUCTION + APPLE INC. CENTERED STATEMENT & BENTO TILES */}
      <section
        id="introducing-neuragen"
        className="apple-light-section relative py-24 sm:py-32"
      >
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <span className="font-display text-sm font-semibold tracking-tight text-[var(--light-accent)]">
                Introducing NeuraGen
              </span>
              <ScrubGradientHeading className="mt-3 text-[#1D1D1F]">
                One studio. Multiple disciplines.{" "}
                <span className="text-[#6E6E73]">A shared vision.</span>
              </ScrubGradientHeading>
              <ScrollFadeText className="text-body-lg mx-auto mt-6 max-w-2xl text-[#6E6E73]">
                We combine artificial intelligence, data, software engineering and
                creative production to help businesses solve problems, build
                products and create better digital experiences.
              </ScrollFadeText>
            </div>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CAPABILITY_INDICATORS.map((cap, idx) => {
              const Icon = cap.icon;
              return (
                <Reveal key={cap.label} delay={idx * 0.05}>
                  <Link
                    href={cap.href}
                    className="apple-card group flex items-center justify-between rounded-[22px] px-6 py-5"
                  >
                    <div className="flex items-center gap-4">
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-[var(--light-accent)] shadow-sm transition-transform duration-300 group-hover:scale-105">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-display text-[16px] font-semibold tracking-tight text-[#1D1D1F]">
                        {cap.label}
                      </span>
                    </div>
                    <ArrowRight className="h-4 w-4 text-[#86868B] transition-all group-hover:translate-x-0.5 group-hover:text-[var(--light-accent)]" />
                  </Link>
                </Reveal>
              );
            })}
          </div>

          {/* Editorial Row 1 (Apple Bento Light Container) */}
          <div className="mt-16 grid grid-cols-1 items-center gap-10 rounded-[28px] bg-[#F5F5F7] p-6 sm:p-10 lg:grid-cols-12">
            <ParallaxContainer speed={-20} className="lg:col-span-6">
              <ImageMaskReveal>
                <ScrollZoomMedia className="rounded-[22px]">
                  <div className="relative aspect-[16/10] w-full">
                    <Image
                      src="/images/real-team-office.jpg"
                      alt="Multidisciplinary studio team collaborating inside a sunlit modern office"
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                </ScrollZoomMedia>
              </ImageMaskReveal>
            </ParallaxContainer>

            <ParallaxContainer speed={14} className="lg:col-span-6 lg:pl-6">
              <Reveal delay={0.08}>
                <span className="font-display text-xs font-semibold tracking-wide uppercase text-[var(--light-accent)]">
                  Unified Delivery
                </span>
                <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#1D1D1F] sm:text-4xl">
                  Built around real workflows.
                  <span className="block text-[#6E6E73]">
                    Not isolated handoffs.
                  </span>
                </h3>
                <ScrollFadeText className="mt-4 text-[16px] leading-relaxed text-[#6E6E73]">
                  High-performing digital products fail when AI pipelines, user
                  interfaces, training data, and sensory feedback are built by
                  disconnected vendors. NeuraGen aligns every discipline under one
                  coherent studio standard.
                </ScrollFadeText>
                <ul className="mt-6 space-y-2.5 text-sm font-medium text-[#1D1D1F]">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[var(--light-accent)]" />
                    Product strategy, design systems & full-stack engineering
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[var(--light-accent)]" />
                    Structured datasets, annotations & BI decision dashboards
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[var(--light-accent)]" />
                    Bespoke game audio, UI sound & sonic branding
                  </li>
                </ul>
              </Reveal>
            </ParallaxContainer>
          </div>
        </div>
      </section>

      {/* DARK STATEMENT BANNER (Scale AI / Apple Contrast Break) */}
      <section className="relative overflow-hidden border-y border-[var(--border-subtle)] bg-[var(--bg-primary)] py-16 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_70%_at_50%_50%,var(--eclipse-bg-radial),transparent_75%)] opacity-60"
        />
        <div className="relative z-10 mx-auto max-w-[1100px] px-5 text-center sm:px-8">
          <Reveal>
            <p className="font-display text-xl font-medium text-[var(--text-white)] sm:text-2xl">
              Engineered across every layer of modern digital products
            </p>
            <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-3">
              <div>
                <div className="text-luminous font-display text-4xl font-semibold sm:text-5xl">
                  <AnimatedStatNumber target={6} padZero />
                </div>
                <div className="mt-1.5 text-xs text-[var(--text-secondary)]">
                  Integrated Technical & Creative Divisions
                </div>
              </div>
              <div>
                <div className="text-luminous font-display text-4xl font-semibold sm:text-5xl">
                  <AnimatedStatNumber target={28} />
                </div>
                <div className="mt-1.5 text-xs text-[var(--text-secondary)]">
                  Dedicated B2B Service Practices
                </div>
              </div>
              <div>
                <div className="text-luminous font-display text-4xl font-semibold sm:text-5xl">
                  <AnimatedStatNumber target={100} suffix="%" />
                </div>
                <div className="mt-1.5 text-xs text-[var(--text-secondary)]">
                  Transparent Scope & Honest Delivery
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* APPLE INC. BENTO EDITORIAL ROWS: REAL ENGINEERING & QA RIGOR */}
      <section className="apple-light-section pb-24 pt-6 sm:pb-32">
        <div className="mx-auto max-w-[1280px] space-y-10 px-5 sm:px-8">
          {/* Row 2: Code & Engineering */}
          <div className="grid grid-cols-1 items-center gap-10 rounded-[28px] bg-[#F5F5F7] p-6 sm:p-10 lg:grid-cols-12">
            <ParallaxContainer speed={14} className="order-2 lg:order-1 lg:col-span-5">
              <Reveal delay={0.08}>
                <span className="font-display text-xs font-semibold tracking-wide uppercase text-[var(--light-accent)]">
                  Production Engineering
                </span>
                <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#1D1D1F] sm:text-4xl">
                  Clean architecture.
                  <span className="block text-[#6E6E73]">
                    Interface to API.
                  </span>
                </h3>
                <ScrollFadeText className="mt-4 text-[15.5px] leading-relaxed text-[#6E6E73]">
                  From Next.js SaaS platforms and grounded LLM integrations to
                  real-time dashboards, every system is written in strongly typed
                  code built for speed, accessibility, and maintainability.
                </ScrollFadeText>
                <Link
                  href="/services/web-development"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--light-accent)] hover:underline"
                >
                  Explore Web & Software <ArrowRight className="h-4 w-4" />
                </Link>
              </Reveal>
            </ParallaxContainer>

            <ParallaxContainer speed={-20} className="order-1 lg:order-2 lg:col-span-7">
              <ImageMaskReveal>
                <ScrollZoomMedia className="rounded-[22px]">
                  <div className="relative aspect-[16/10] w-full">
                    <Image
                      src="/images/real-dev-coding.jpg"
                      alt="Software engineer typing production code on a dark laptop"
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover"
                    />
                  </div>
                </ScrollZoomMedia>
              </ImageMaskReveal>
            </ParallaxContainer>
          </div>

          {/* Row 3: Collaborative Technical Review */}
          <div className="grid grid-cols-1 items-center gap-10 rounded-[28px] bg-[#F5F5F7] p-6 sm:p-10 lg:grid-cols-12">
            <ParallaxContainer speed={-20} className="lg:col-span-7">
              <ImageMaskReveal>
                <ScrollZoomMedia className="rounded-[22px]">
                  <div className="relative aspect-[16/10] w-full">
                    <Image
                      src="/images/real-engineers-review.jpg"
                      alt="Two engineers closely reviewing technical systems on a monitor"
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover"
                    />
                  </div>
                </ScrollZoomMedia>
              </ImageMaskReveal>
            </ParallaxContainer>

            <ParallaxContainer speed={14} className="lg:col-span-5">
              <Reveal delay={0.08}>
                <span className="font-display text-xs font-semibold tracking-wide uppercase text-[var(--light-accent)]">
                  Human-Calibrated Rigor
                </span>
                <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#1D1D1F] sm:text-4xl">
                  Precision review
                  <span className="block text-[#6E6E73]">
                    where accuracy counts.
                  </span>
                </h3>
                <ScrollFadeText className="mt-4 text-[15.5px] leading-relaxed text-[#6E6E73]">
                  Whether auditing computer vision bounding boxes, validating
                  LLM evaluation sets, or tuning Wwise spatial mixes, human
                  craftsmanship ensures systems hold up in real environments.
                </ScrollFadeText>
                <Link
                  href="/solutions"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--light-accent)] hover:underline"
                >
                  See Solutions By Team <ArrowRight className="h-4 w-4" />
                </Link>
              </Reveal>
            </ParallaxContainer>
          </div>
        </div>
      </section>

      {/* SECTION 03: SERVICES OVERVIEW (DEEP DARK ECLIPSE / OBSIDIAN) */}
      <section className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-24 sm:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <DecodeEyebrow text="WHAT WE DO" />
                <ScrubGradientHeading className="mt-4 text-[var(--text-white)]">
                  Specialized capabilities. Connected possibilities.
                </ScrubGradientHeading>
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-sm font-medium text-[var(--blue-primary)] hover:text-[var(--blue-light)]"
              >
                Explore all 28 service pages <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {DIVISION_CARDS.map((card, idx) => {
              const Icon = card.icon;
              const parallaxSpeed = idx % 3 === 1 ? -22 : idx % 3 === 2 ? 16 : -10;
              return (
                <ParallaxContainer key={card.num} speed={parallaxSpeed}>
                  <Reveal delay={idx * 0.05} className="h-full">
                    <SpotlightTiltCard className="glass-card group h-full rounded-[18px]">
                      <Link
                        href={card.href}
                        className="flex h-full flex-col justify-between p-6 sm:p-7"
                      >
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-medium text-[var(--text-muted)]">
                              {card.num}
                            </span>
                            <Icon className="h-4 w-4 text-[var(--blue-primary)] opacity-80" />
                          </div>

                          <div className="relative mt-4 aspect-[16/9] overflow-hidden rounded-2xl bg-[var(--bg-primary)]">
                            <Image
                              src={card.image}
                              alt={card.imageAlt}
                              fill
                              sizes="(max-width: 768px) 100vw, 33vw"
                              className="object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                          </div>

                          <h3 className="mt-6 font-display text-xl font-semibold tracking-tight text-[var(--text-white)]">
                            {card.title}
                          </h3>
                          <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                            {card.desc}
                          </p>
                        </div>

                        <div className="mt-6 inline-flex items-center gap-2 border-t border-[var(--border-subtle)] pt-4 text-sm font-medium text-[var(--blue-primary)] group-hover:text-[var(--blue-light)]">
                          <span>{card.cta}</span>
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </div>
                      </Link>
                    </SpotlightTiltCard>
                  </Reveal>
                </ParallaxContainer>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 04: INDUSTRIES WE SUPPORT (APPLE #F5F5F7 BENTO GRID) */}
      <section className="apple-light-alt relative py-24 sm:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <span className="font-display text-xs font-semibold tracking-wide uppercase text-[var(--light-accent)]">
                  Industries We Support
                </span>
                <ScrubGradientHeading className="mt-3 text-[#1D1D1F]">
                  Solutions for the people{" "}
                  <span className="text-[#6E6E73]">building what&apos;s next.</span>
                </ScrubGradientHeading>
              </div>
              <Link
                href="/industries"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--light-accent)] hover:underline"
              >
                View industry solutions <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {INDUSTRIES.map((ind, idx) => (
              <Reveal key={ind.slug} delay={idx * 0.03}>
                <Link
                  href={`/industries/${ind.slug}`}
                  className="apple-white-tile group flex h-full flex-col justify-between rounded-[22px] p-6"
                >
                  <div>
                    <span className="text-xs font-medium text-[#86868B]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-3 font-display text-[16px] font-semibold tracking-tight text-[#1D1D1F] group-hover:text-[var(--light-accent)]">
                      {ind.name}
                    </h3>
                  </div>
                  <div className="mt-6 inline-flex items-center gap-1 text-xs font-medium text-[var(--light-accent)]">
                    Explore <ArrowUpRight className="h-3.5 w-3.5" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 05: FEATURED WORK (DARK WITH 6 UNIQUE NON-REPEATING IMAGES) */}
      <section className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] py-24 sm:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <DecodeEyebrow text="FEATURED WORK & DEMONSTRATIONS" />
                <ScrubGradientHeading className="mt-4 text-[var(--text-white)]">
                  Selected work. Thoughtful execution.
                </ScrubGradientHeading>
                <p className="mt-3 text-sm text-[var(--text-secondary)]">
                  All featured items below are explicitly labeled conceptual
                  demonstrations and studio prototypes illustrating our
                  technical and creative standards.
                </p>
              </div>
              <Link
                href="/work"
                className="inline-flex items-center gap-2 text-sm font-medium text-[var(--blue-primary)] hover:text-[var(--blue-light)]"
              >
                Explore full portfolio <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredWork.map((project, idx) => {
              const thumb =
                HOME_WORK_IMAGE_MAP[project.slug] ?? "/images/enterprise-agentic-orb.jpg";
              return (
                <ParallaxContainer
                  key={project.slug}
                  speed={idx % 2 === 0 ? -14 : 14}
                >
                  <Reveal delay={idx * 0.05} className="h-full">
                    <SpotlightTiltCard className="glass-card group h-full rounded-[18px]">
                      <Link
                        href={`/work/${project.slug}`}
                        onClick={() =>
                          trackEvent("portfolio_click", {
                            project: project.slug,
                            location: "homepage",
                          })
                        }
                        className="flex h-full flex-col justify-between p-6"
                      >
                        <div>
                          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-[var(--bg-secondary)]">
                            <Image
                              src={thumb}
                              alt={`${project.title} conceptual preview`}
                              fill
                              sizes="(max-width: 768px) 100vw, 33vw"
                              className="object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                          </div>

                          <div className="mt-5 flex items-center justify-between gap-2 text-xs">
                            <span className="font-medium text-[var(--blue-primary)]">
                              {project.homepageCategory}
                            </span>
                            <span className="text-[var(--text-muted)]">
                              {project.statusLabel}
                            </span>
                          </div>

                          <h3 className="mt-2 font-display text-lg font-semibold tracking-tight text-[var(--text-white)] group-hover:text-[var(--blue-light)]">
                            {project.title}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                            {project.summary}
                          </p>
                        </div>

                        <div className="mt-6 inline-flex items-center gap-2 border-t border-[var(--border-subtle)] pt-4 text-sm font-medium text-[var(--blue-primary)]">
                          View project{" "}
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </div>
                      </Link>
                    </SpotlightTiltCard>
                  </Reveal>
                </ParallaxContainer>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 06: WHY NEURAGEN (APPLE INC. PURE WHITE BENTO) */}
      <section className="apple-light-section relative py-24 sm:py-32">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <span className="font-display text-xs font-semibold tracking-wide uppercase text-[var(--light-accent)]">
                Why NeuraGen
              </span>
              <ScrubGradientHeading className="mt-3 text-[#1D1D1F]">
                Technology is only powerful{" "}
                <span className="text-[#6E6E73]">
                  when it solves something meaningful.
                </span>
              </ScrubGradientHeading>
            </div>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((pillar, idx) => (
              <Reveal key={pillar.num} delay={idx * 0.06}>
                <div className="apple-card h-full rounded-[24px] p-7">
                  <span className="text-xs font-semibold text-[var(--light-accent)]">
                    {pillar.num}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold tracking-tight text-[#1D1D1F]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#6E6E73]">
                    {pillar.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 07: OUR PROCESS (DARK) */}
      <section className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-24 sm:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <DecodeEyebrow text="OUR PROCESS" />
              <ScrubGradientHeading className="mt-4 text-[var(--text-white)]">
                From complexity to clarity.
              </ScrubGradientHeading>
            </div>
          </Reveal>

          <div className="relative mt-14">
            <motion.div
              aria-hidden="true"
              initial={prefersReduced ? false : { scaleX: 0, opacity: 0 }}
              whileInView={{ scaleX: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              className="absolute bottom-6 left-5 top-6 w-px origin-top bg-gradient-to-b from-[var(--blue-primary)]/60 via-[var(--blue-electric)]/35 to-transparent lg:bottom-auto lg:left-0 lg:right-0 lg:top-8 lg:h-px lg:w-full lg:origin-left lg:bg-gradient-to-r"
            />
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-4 lg:gap-6">
              {PROCESS_STAGES.map((stage, idx) => {
                const Icon = stage.icon;
                return (
                  <Reveal key={stage.num} delay={idx * 0.08}>
                    <div className="relative pl-14 lg:pl-0 lg:pt-16">
                      <div className="absolute left-0 top-1 flex h-10 w-10 items-center justify-center rounded-full border border-[var(--blue-primary)]/45 bg-[var(--surface)] text-[var(--blue-primary)] shadow-[0_0_24px_-4px_var(--blue-primary)] lg:top-3">
                        <Icon className="h-4 w-4" />
                      </div>
                      <span className="font-mono-tech text-[11px] text-[var(--blue-primary)]">
                        STAGE {stage.num}
                      </span>
                      <h3 className="mt-2 font-display text-xl font-semibold text-[var(--text-white)]">
                        {stage.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {stage.desc}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 08: FINAL CTA (ECLIPSE DARK) */}
      <FinalCtaSection />
    </>
  );
}
