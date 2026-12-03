import type { Metadata } from "next";
import { EclipseBackdrop } from "@/components/EclipseBackdrop";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { JsonLd, breadcrumbSchema } from "@/components/JsonLd";
import { WorkPortfolioClient } from "@/components/WorkPortfolioClient";
import { WorkInteractiveShowcase } from "@/components/WorkInteractiveShowcase";

export const metadata: Metadata = {
  title: "Work & Conceptual Demonstrations",
  description:
    "Explore NeuraGen's conceptual demonstrations and studio prototypes across AI & Automation, Data Annotation, Computer Vision, Web & SaaS, UI/UX, Business Analytics, and Game Audio.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
        ])}
      />

      <section className="relative overflow-hidden pb-16 pt-36 sm:pt-44">
        <EclipseBackdrop variant="compact" />
        <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
          <span className="font-mono-tech text-[11px] text-[#C4ABE4]">
            PORTFOLIO & STUDIO DEMONSTRATIONS
          </span>
          <h1 className="text-hero mt-4 max-w-4xl text-[#FFFFFF]">
            Work That Connects Ideas{" "}
            <span className="text-luminous">With Execution.</span>
          </h1>
          <p className="text-body-lg mt-6 max-w-2xl text-[#A89DC2]">
            Every demonstration below is transparently labeled as a conceptual
            demonstration or studio prototype—highlighting architecture, craft,
            and execution without fabricated client claims.
          </p>
        </div>
      </section>

      <section className="border-t border-[rgba(196,171,228,0.12)] bg-[#060310] py-16">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <WorkInteractiveShowcase />
        </div>
      </section>

      <section className="border-t border-[rgba(196,171,228,0.12)] bg-[#030108] py-16">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <WorkPortfolioClient />
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
