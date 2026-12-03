"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { EclipseBackdrop } from "./EclipseBackdrop";
import { MagneticWrapper, Reveal } from "./MotionPrimitives";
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
  copy = "Let's turn your next challenge into a meaningful digital experience.",
  primaryLabel = "Get a Quote",
  primaryHref = "/contact",
  secondaryLabel = "Book a Discovery Call",
  secondaryHref = SITE_CONFIG.bookingUrl,
}: FinalCtaSectionProps) {
  const isExternalSecondary = /^https?:\/\//.test(secondaryHref);
  return (
    <section className="relative overflow-hidden border-t border-[var(--border-subtle)] py-24 sm:py-32">
      <EclipseBackdrop variant="cta" />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 text-center sm:px-8">
        <Reveal>
          <span className="text-[12.5px] font-medium text-[var(--blue-primary)]">
            Start a conversation
          </span>
          <h2 className="text-section mx-auto mt-4 max-w-3xl text-[var(--text-white)]">
            {headline}
          </h2>
          <p className="text-body-lg mx-auto mt-5 max-w-xl text-[var(--text-secondary)]">
            {copy}
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <MagneticWrapper>
              <Link
                href={primaryHref}
                onClick={() =>
                  trackEvent("cta_click", { location: "final_cta", label: primaryLabel })
                }
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-[15px] font-semibold text-[#030108] shadow-[0_0_36px_-8px_rgba(196,171,228,0.6)] transition hover:bg-[var(--blue-light)]"
              >
                <span>{primaryLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </MagneticWrapper>

            {isExternalSecondary ? (
              <a
                href={secondaryHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("cta_click", { location: "final_cta", label: secondaryLabel })
                }
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--surface)]/75 px-7 py-3.5 text-[15px] font-medium text-[var(--text-white)] transition hover:border-[var(--blue-primary)]/60 hover:bg-[var(--surface-elevated)]"
              >
                <Calendar className="h-4 w-4 text-[var(--blue-primary)]" />
                {secondaryLabel}
              </a>
            ) : (
              <Link
                href={secondaryHref}
                onClick={() =>
                  trackEvent("cta_click", { location: "final_cta", label: secondaryLabel })
                }
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--surface)]/75 px-7 py-3.5 text-[15px] font-medium text-[var(--text-white)] transition hover:border-[var(--blue-primary)]/60 hover:bg-[var(--surface-elevated)]"
              >
                {secondaryLabel}
              </Link>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
