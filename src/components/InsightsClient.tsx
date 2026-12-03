"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Clock } from "lucide-react";
import { BoxVisualAccent } from "./BoxVisualAccent";
import { Reveal } from "./MotionPrimitives";
import { INSIGHT_CATEGORIES, INSIGHTS, InsightCategory } from "@/data/insights";

const CARD_VISUALS = [
  { type: "image" as const, src: "/images/real-sound-studio.jpg" },
  { type: "accent" as const, variant: "glass-tile" as const },
  { type: "accent" as const, variant: "particle-wave" as const },
  { type: "image" as const, src: "/images/real-dev-coding.jpg" },
  { type: "image" as const, src: "/images/real-data-vision-lab.jpg" },
  { type: "accent" as const, variant: "neural-arc" as const },
];

export function InsightsClient() {
  const [category, setCategory] = useState<"All" | InsightCategory>("All");

  const filtered =
    category === "All"
      ? INSIGHTS
      : INSIGHTS.filter((a) => a.category === category);

  const featured = category === "All" ? filtered[0] : null;
  const gridArticles = featured ? filtered.slice(1) : filtered;

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setCategory("All")}
          className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
            category === "All"
              ? "bg-[var(--text-white)] text-[#030108]"
              : "border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-white)]"
          }`}
        >
          All Articles ({INSIGHTS.length})
        </button>
        {INSIGHT_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
              category === cat
                ? "bg-[var(--text-white)] text-[#030108]"
                : "border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-white)]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Featured Wide Editorial Banner matching Reference 1 */}
      {featured && (
        <Reveal className="mt-10">
          <Link
            href={`/insights/${featured.slug}`}
            className="glass-card group relative grid grid-cols-1 items-center overflow-hidden rounded-[22px] border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/95 lg:grid-cols-12"
          >
            <div className="relative z-10 p-7 sm:p-10 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <span className="rounded-full bg-[var(--blue-electric)]/25 px-3 py-0.5 font-mono-tech text-[10px] font-medium text-[var(--blue-light)]">
                  FEATURED
                </span>
                <span className="font-mono-tech text-[10.5px] text-[var(--text-muted)]">
                  {featured.category} · {featured.readTime}
                </span>
              </div>

              <h2 className="mt-4 font-display text-2xl font-semibold leading-snug tracking-tight text-[var(--text-white)] sm:text-3xl">
                {featured.title}
              </h2>
              <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-[var(--text-secondary)]">
                {featured.excerpt}
              </p>

              <div className="mt-7 inline-flex items-center gap-2.5 text-sm font-medium text-[var(--text-white)]">
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--surface)] transition-colors group-hover:border-[var(--blue-primary)] group-hover:bg-[var(--surface-elevated)]">
                  <ArrowRight className="h-3.5 w-3.5 text-[var(--blue-light)]" />
                </span>
                <span className="inline-flex items-center gap-1">
                  Read Article <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                </span>
              </div>
            </div>

            <div className="relative h-56 w-full overflow-hidden lg:col-span-6 lg:h-full lg:min-h-[290px]">
              <BoxVisualAccent
                variant="ribbon"
                className="h-full w-full scale-105 object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[var(--bg-secondary)] via-transparent to-transparent"
              />
            </div>
          </Link>
        </Reveal>
      )}

      {/* 3-Column Editorial Cards with Seamless Top Visuals */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {gridArticles.map((article, idx) => {
          const vis = CARD_VISUALS[idx % CARD_VISUALS.length];
          return (
            <Reveal key={article.slug} delay={idx * 0.04} className="h-full">
              <Link
                href={`/insights/${article.slug}`}
                className="glass-card group flex h-full flex-col justify-between overflow-hidden rounded-[20px] bg-[var(--bg-secondary)]/92"
              >
                <div>
                  <div className="relative h-36 w-full overflow-hidden border-b border-[var(--border-subtle)]/70 bg-[var(--bg-primary)]">
                    {vis.type === "image" ? (
                      <Image
                        src={vis.src}
                        alt={article.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover opacity-85 transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <BoxVisualAccent
                        variant={vis.variant}
                        className="h-full w-full transition-transform duration-700 group-hover:scale-105"
                      />
                    )}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--bg-secondary)] via-transparent to-transparent"
                    />
                  </div>

                  <div className="p-6 pb-2">
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="font-mono-tech text-[10px] text-[var(--blue-primary)]">
                        {article.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[var(--text-muted)]">
                        <Clock className="h-3 w-3" />
                        {article.readTime}
                      </span>
                    </div>

                    <h2 className="mt-3 font-display text-lg font-semibold leading-snug text-[var(--text-white)] group-hover:text-[var(--blue-light)]">
                      {article.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {article.excerpt}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between px-6 pb-6 pt-4">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--surface)]/80 text-[var(--blue-light)] transition-colors group-hover:border-[var(--blue-primary)]">
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                  <span className="text-xs text-[var(--text-muted)]">
                    {article.publishedAt}
                  </span>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
