"use client";

import React from "react";
import { Reveal } from "./MotionPrimitives";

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
    <section className="bg-white py-20 text-[#1D1D1F] sm:py-24">
      <div className="mx-auto max-w-[1024px] px-5 sm:px-6">
        <Reveal>
          <div className="text-center">
            <p className="text-[14px] font-medium text-[#6E6E73]">Client notes</p>
            <h2 className="text-shader-dark mt-2 font-display text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
              Built for teams who care about the details.
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((item, idx) => (
            <Reveal key={item.name} delay={idx * 0.06} className="h-full">
              <div className="flex h-full flex-col justify-between rounded-[24px] border border-black/[0.04] bg-[#F5F5F7] p-7 shadow-[0_8px_28px_-18px_rgba(0,0,0,0.08)] transition duration-400 hover:-translate-y-1 hover:shadow-[0_22px_44px_-22px_rgba(0,0,0,0.14)] active:scale-[0.985]">
                <div>
                  <span className="text-[12px] font-medium text-[#6E6E73]">
                    {item.focus}
                  </span>
                  <p className="mt-4 text-[15px] leading-relaxed text-[#1D1D1F]">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-7 border-t border-black/[0.08] pt-4">
                  <div className="text-sm font-semibold text-[#1D1D1F]">
                    {item.name}
                  </div>
                  <div className="mt-0.5 text-xs text-[#6E6E73]">
                    {item.role}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
