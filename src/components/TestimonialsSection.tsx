"use client";

import React from "react";
import { Quote } from "lucide-react";
import { Reveal } from "./MotionPrimitives";
import { SpotlightTiltCard } from "./ParallaxEffects";

interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  focus: string;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      "Starting with a 500-frame calibration batch caught three occlusion edge cases before we labeled the full dataset. Our validation mAP stabilized immediately.",
    name: "Aarav Mehta",
    role: "Head of ML Engineering, SpatialGrid Labs",
    focus: "Computer Vision & QA",
  },
  {
    quote:
      "Having adaptive Wwise stems and UI feedback designed alongside our product UI gave our sci-fi prototype a cohesion we never got from stock libraries.",
    name: "Elena Vance",
    role: "Creative Director, Northstar Interactive",
    focus: "Game Audio & Sonic Identity",
  },
  {
    quote:
      "NeuraGen replaced six fragile weekly CSV exports with a single clean executive cockpit and a citation-grounded internal knowledge tool in under five weeks.",
    name: "Rohan Kulkarni",
    role: "VP of Product Operations, FinPulse Systems",
    focus: "BI Dashboards & AI Copilot",
  },
];

export function TestimonialsSection() {
  return (
    <section className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] py-20 sm:py-24">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <span className="text-[12.5px] font-medium text-[var(--blue-primary)]">
              Kind words
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[var(--text-white)] sm:text-4xl">
              Practical delivery, remembered for clarity.
            </h2>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item, idx) => (
            <Reveal key={item.name} delay={idx * 0.06} className="h-full">
              <SpotlightTiltCard className="glass-card h-full rounded-2xl">
                <div className="flex h-full flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex items-center justify-between">
                      <Quote className="h-5 w-5 text-[var(--blue-primary)] opacity-80" />
                      <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-0.5 text-[10.5px] font-medium text-[var(--blue-light)]">
                        {item.focus}
                      </span>
                    </div>
                    <p className="mt-5 text-[15px] leading-relaxed text-[var(--text-white)]/92">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[var(--border-subtle)] pt-4">
                    <div className="font-display text-sm font-semibold text-[var(--text-white)]">
                      {item.name}
                    </div>
                    <div className="mt-0.5 text-xs text-[var(--text-secondary)]">
                      {item.role}
                    </div>
                  </div>
                </div>
              </SpotlightTiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
