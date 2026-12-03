"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "./MotionPrimitives";
import { SpotlightTiltCard } from "./ParallaxEffects";
import { CASE_STUDIES, WORK_CATEGORIES, WorkCategory } from "@/data/work";
import { trackEvent } from "@/lib/analytics";

const WORK_IMAGE_MAP: Record<string, string> = {
  "neural-knowledge-copilot": "/images/enterprise-agentic-orb.jpg",
  "visionguard-annotation-pipeline": "/images/data-cv-spatial.jpg",
  "nexus-saas-command": "/images/software-saas-mesh.jpg",
  "orbital-design-system": "/images/uiux-design-craft.jpg",
  "meridian-bi-telemetry": "/images/bi-telemetry-prism.jpg",
  "echoes-interactive-audio": "/images/audio-sonic-waves.jpg",
  "synthvoice-sonic-identity": "/images/real-sound-studio.jpg",
  "aether-commerce-core": "/images/real-team-office.jpg",
};

export function WorkPortfolioClient() {
  const [activeFilter, setActiveFilter] = useState<"All" | WorkCategory>("All");

  const filtered =
    activeFilter === "All"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((p) => p.categories.includes(activeFilter));

  return (
    <div>
      {/* Filter Pills */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setActiveFilter("All")}
          className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
            activeFilter === "All"
              ? "bg-[#8B5CF6] text-[#030108]"
              : "border border-[rgba(196,171,228,0.16)] bg-[#0B061B] text-[#A89DC2] hover:text-[#FFFFFF]"
          }`}
        >
          All ({CASE_STUDIES.length})
        </button>
        {WORK_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveFilter(cat)}
            className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
              activeFilter === cat
                ? "bg-[#8B5CF6] text-[#030108]"
                : "border border-[rgba(196,171,228,0.16)] bg-[#0B061B] text-[#A89DC2] hover:text-[#FFFFFF]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Portfolio Grid */}
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project, idx) => {
          const thumb =
            WORK_IMAGE_MAP[project.slug] ?? "/images/ai-neural-core.jpg";
          return (
            <Reveal key={project.slug} delay={idx * 0.05} className="h-full">
              <SpotlightTiltCard className="glass-card group h-full rounded-2xl">
                <Link
                  href={`/work/${project.slug}`}
                  onClick={() =>
                    trackEvent("portfolio_click", {
                      project: project.slug,
                      location: "work_page",
                    })
                  }
                  className="flex h-full flex-col justify-between p-6"
                >
                  <div>
                    <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-[var(--bg-primary)]">
                      <Image
                        src={thumb}
                        alt={`${project.title} preview`}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      {project.hasLiveDemo && (
                        <span className="absolute right-3 top-3 rounded-full border border-emerald-400/45 bg-[#030108]/88 px-2.5 py-0.5 text-[10.5px] font-medium text-emerald-300 backdrop-blur-md">
                          Try it live
                        </span>
                      )}
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-2 text-xs">
                      <span className="font-medium text-[var(--blue-primary)]">
                        {project.industry}
                      </span>
                      <span className="text-[var(--text-muted)]">
                        {project.statusLabel}
                      </span>
                    </div>

                    <h2 className="mt-2 font-display text-xl font-semibold tracking-tight text-[var(--text-white)] group-hover:text-[var(--blue-light)]">
                      {project.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {project.summary}
                    </p>

                    {project.metrics[0] && (
                      <div className="mt-4 flex items-center justify-between rounded-xl border border-[rgba(196,171,228,0.12)] bg-[#060310]/90 px-3 py-2 text-xs">
                        <span className="text-[#A89DC2]">{project.metrics[0].label}</span>
                        <span className="font-mono font-semibold text-[#EDE5FA]">
                          {project.metrics[0].value}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="mt-6 inline-flex items-center gap-2 border-t border-[var(--border-subtle)] pt-4 text-sm font-medium text-[var(--blue-primary)]">
                    View Case Study{" "}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              </SpotlightTiltCard>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
