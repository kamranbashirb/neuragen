import type { Metadata } from "next";
import { EclipseBackdrop } from "@/components/EclipseBackdrop";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { InsightsClient } from "@/components/InsightsClient";
import { ResourceLeadMagnet } from "@/components/ResourceLeadMagnet";
import { JsonLd, breadcrumbSchema } from "@/components/JsonLd";
import { HeroContentParallax } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Insights — AI, Data Annotation, Software, BI & Sound Design",
  description:
    "Original articles and practical guides from NeuraGen on implementing AI, data annotation, computer vision, SaaS architecture, UI/UX, analytics, and interactive sound design.",
  alternates: { canonical: "/insights" },
};

export default function InsightsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Insights", path: "/insights" },
        ])}
      />

      <section className="relative overflow-hidden pb-16 pt-36 sm:pt-44">
        <EclipseBackdrop variant="division" />
        <HeroContentParallax className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
          <span className="font-mono-tech text-[11px] text-[#E5E5EA]">
            EDITORIAL & TECHNICAL INSIGHTS
          </span>
          <h1 className="text-hero mt-4 max-w-4xl text-[#FFFFFF]">
            Practical Thinking Across{" "}
            <span className="text-luminous">Six Disciplines.</span>
          </h1>
          <p className="text-body-lg mt-6 max-w-2xl text-[#A1A1A6]">
            Clear, grounded guides on artificial intelligence, data curation,
            software development, product design, business intelligence, and
            interactive audio.
          </p>
        </HeroContentParallax>
      </section>

      <section className="border-t border-[rgba(255,255,255,0.12)] bg-[#000000] py-16">
        <div className="mx-auto max-w-[1280px] space-y-16 px-5 sm:px-8">
          <InsightsClient />
          <ResourceLeadMagnet />
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
