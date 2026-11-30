import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { EclipseBackdrop } from "@/components/EclipseBackdrop";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { JsonLd, breadcrumbSchema } from "@/components/JsonLd";
import { Reveal } from "@/components/MotionPrimitives";
import { INDUSTRIES } from "@/data/solutions-industries";

export const metadata: Metadata = {
  title: "Industries We Support",
  description:
    "Discover how NeuraGen serves AI startups, gaming studios, SaaS companies, fintech, e-commerce, robotics, healthcare technology, media agencies, EdTech, and research teams.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
        ])}
      />

      <section className="relative overflow-hidden pb-20 pt-36 sm:pt-44">
        <EclipseBackdrop variant="compact" />
        <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
          <span className="font-mono-tech text-[11px] text-[#91AFFF]">
            INDUSTRIES WE SERVE
          </span>
          <h1 className="text-hero mt-4 max-w-4xl text-[#F5F7FF]">
            Solutions for Teams Building{" "}
            <span className="text-luminous">What&apos;s Next.</span>
          </h1>
          <p className="text-body-lg mt-6 max-w-2xl text-[#A0AAC1]">
            We focus exclusively on sectors where our multidisciplinary blend of
            AI, structured data, software engineering, analytics, and audio
            delivers tangible value.
          </p>
        </div>
      </section>

      <section className="border-t border-[rgba(155,180,255,0.12)] bg-[#05091C] py-20">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-6 px-5 sm:grid-cols-2 sm:px-8">
          {INDUSTRIES.map((ind, idx) => (
            <Reveal key={ind.slug} delay={idx * 0.04} className="h-full">
              <Link
                href={`/industries/${ind.slug}`}
                className="glass-card group flex h-full flex-col justify-between rounded-2xl p-6 sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-[11px] text-[#91AFFF]">
                      SECTOR {String(idx + 1).padStart(2, "0")}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#91AFFF] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <h2 className="mt-3 font-display text-2xl font-semibold text-[#F5F7FF] group-hover:text-[#C9DBFF]">
                    {ind.name}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A0AAC1]">
                    {ind.summary}
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap gap-2 border-t border-[rgba(155,180,255,0.1)] pt-4">
                  {ind.relevantServices.map((s) => (
                    <span
                      key={s.href}
                      className="rounded-full bg-[#070C20] px-2.5 py-0.5 text-xs text-[#C9DBFF]"
                    >
                      {s.label}
                    </span>
                  ))}
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
