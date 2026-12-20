import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { EclipseBackdrop } from "@/components/EclipseBackdrop";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { JsonLd, breadcrumbSchema } from "@/components/JsonLd";
import { HeroContentParallax, Reveal } from "@/components/MotionPrimitives";
import { SOLUTIONS } from "@/data/solutions-industries";

export const metadata: Metadata = {
  title: "Solutions By Business Type & Stage",
  description:
    "Tailored multidisciplinary technology, AI, data, software, analytics, and audio solutions for AI startups, SaaS companies, game studios, computer vision teams, enterprises, and agencies.",
  alternates: { canonical: "/solutions" },
};

export default function SolutionsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Solutions", path: "/solutions" },
        ])}
      />

      <section className="relative overflow-hidden pb-20 pt-36 sm:pt-44">
        <EclipseBackdrop variant="division" />
        <HeroContentParallax className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
          <span className="font-mono-tech text-[11px] text-[#E5E5EA]">
            SOLUTIONS BY BUSINESS NEED
          </span>
          <h1 className="text-hero mt-4 max-w-4xl text-[#FFFFFF]">
            Built Around What <span className="text-luminous">You Are Shipping.</span>
          </h1>
          <p className="text-body-lg mt-6 max-w-2xl text-[#A1A1A6]">
            Instead of forcing you to stitch together separate vendors, NeuraGen
            assembles the exact mix of AI, data, product engineering, analytics,
            and sound capabilities your organization needs.
          </p>
        </HeroContentParallax>
      </section>

      <section className="border-t border-[rgba(255,255,255,0.12)] bg-[#000000] py-20">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-6 px-5 sm:px-8 lg:grid-cols-2">
          {SOLUTIONS.map((sol, idx) => (
            <Reveal key={sol.slug} delay={idx * 0.05} className="h-full">
              <div className="glass-card flex h-full flex-col justify-between rounded-2xl p-7">
              <div>
                <span className="font-mono-tech text-[11px] text-[#E5E5EA]">
                  {sol.audience}
                </span>
                <h2 className="mt-3 font-display text-2xl font-semibold text-[#FFFFFF]">
                  {sol.headline}
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-[#A1A1A6]">
                  {sol.summary}
                </p>

                <ul className="mt-5 space-y-2">
                  {sol.deliverableHighlights.map((hl) => (
                    <li key={hl} className="flex items-center gap-2.5 text-sm text-[#F5F5F7]">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E5E5EA]" />
                      {hl}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {sol.recommendedServices.map((svc) => (
                    <Link
                      key={svc.href}
                      href={svc.href}
                      className="rounded-full border border-[rgba(255,255,255,0.15)] bg-[#0D0D0E] px-3 py-1 text-xs text-[#A1A1A6] hover:border-white/40 hover:text-[#FFFFFF]"
                    >
                      {svc.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[rgba(255,255,255,0.1)] pt-5">
                <Link
                  href={`/solutions/${sol.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#E5E5EA] hover:text-[#F5F5F7]"
                >
                  Explore {sol.audience} <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href={`/contact?service=${encodeURIComponent(sol.contactService)}`}
                  className="rounded-full border border-white/35 bg-[#1D1D1F] px-4 py-1.5 text-xs font-medium text-[#FFFFFF] hover:border-[#F5F5F7]"
                >
                  {sol.ctaLabel}
                </Link>
              </div>
            </div>
            </Reveal>
          ))}
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
