"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Reveal } from "./MotionPrimitives";
import { SITE_CONFIG } from "@/data/site";
import { trackEvent } from "@/lib/analytics";

interface FinalCtaSectionProps {
  headline?: string;
  copy?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function FinalCtaSection({
  headline = "Have an idea worth building?",
  copy = "Let's turn your next challenge into a clear, thoughtful digital product.",
  primaryLabel = "Get a Quote",
  primaryHref = "/contact",
  secondaryLabel = "Book a discovery call",
  secondaryHref = SITE_CONFIG.bookingUrl,
}: FinalCtaSectionProps) {
  const isExternalSecondary = /^https?:\/\//.test(secondaryHref);

  return (
    <section className="relative overflow-hidden border-t border-white/[0.08] bg-black py-24 text-center sm:py-28">
      {/* Matching Subtle Hero Architectural Grid & Neutral Pearl Haze */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.28]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 70% at 50% 50%, #000 0%, transparent 88%)",
          maskImage:
            "radial-gradient(ellipse 70% 70% at 50% 50%, #000 0%, transparent 88%)",
        }}
      />
      <div className="relative z-10 mx-auto max-w-[780px] px-5 sm:px-6">
        <Reveal>
          <h2 className="text-section text-shader-apple">{headline}</h2>
          <p className="text-body-lg mx-auto mt-4 max-w-xl text-[#A1A1A6]">
            {copy}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-5">
            <Link
              href={primaryHref}
              onClick={() =>
                trackEvent("cta_click", { location: "final_cta", label: primaryLabel })
              }
              className="rounded-full bg-[#F5F5F7] px-6 py-3 text-[15px] font-medium text-black transition hover:bg-white"
            >
              {primaryLabel}
            </Link>

            {isExternalSecondary ? (
              <a
                href={secondaryHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("cta_click", { location: "final_cta", label: secondaryLabel })
                }
                className="inline-flex items-center gap-0.5 text-[16px] font-normal text-[#A1A1A6] transition hover:text-white"
              >
                {secondaryLabel} <ChevronRight className="h-4 w-4" />
              </a>
            ) : (
              <Link
                href={secondaryHref}
                onClick={() =>
                  trackEvent("cta_click", { location: "final_cta", label: secondaryLabel })
                }
                className="inline-flex items-center gap-0.5 text-[16px] font-normal text-[#A1A1A6] transition hover:text-white"
              >
                {secondaryLabel} <ChevronRight className="h-4 w-4" />
              </Link>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
