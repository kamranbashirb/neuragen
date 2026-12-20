import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EclipseBackdrop } from "@/components/EclipseBackdrop";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { JsonLd, breadcrumbSchema } from "@/components/JsonLd";
import { HeroContentParallax } from "@/components/MotionPrimitives";
import { DashboardTemplateGallery } from "@/components/tools/DashboardTemplateGallery";

export const metadata: Metadata = {
  title: "BI Dashboard Template Gallery — Meridian Cockpit & SQL Schemas",
  description:
    "Downloadable Business Intelligence dashboard templates with canonical KPI formulas and SQL schemas, featuring the interactive Meridian Executive BI Cockpit.",
  alternates: { canonical: "/templates" },
};

export default function TemplatesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Dashboard Templates", path: "/templates" },
        ])}
      />

      <section className="relative overflow-hidden pb-16 pt-36 sm:pt-44">
        <EclipseBackdrop variant="division" />
        <HeroContentParallax className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
          <span className="font-mono-tech text-[11px] text-[#E5E5EA]">
            DASHBOARD TEMPLATE GALLERY
          </span>
          <h1 className="text-hero mt-4 max-w-4xl text-[#FFFFFF]">
            Downloadable BI Templates{" "}
            <span className="text-luminous">Built for Clarity.</span>
          </h1>
          <p className="text-body-lg mt-6 max-w-2xl text-[#A1A1A6]">
            Start with the interactive Meridian Executive Cockpit flagship or
            download ready-to-adapt JSON + SQL KPI schemas for SaaS retention,
            AI unit economics, and RevOps velocity.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/tools"
              className="inline-flex items-center gap-2 rounded-full border border-[rgba(255,255,255,0.24)] bg-[#111112] px-5 py-2.5 text-sm font-medium text-[#F5F5F7] hover:border-white"
            >
              Explore Free AI &amp; Audio Tools <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </HeroContentParallax>
      </section>

      <section className="border-t border-[rgba(255,255,255,0.12)] bg-[#000000] py-16">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <DashboardTemplateGallery showEmbeddedMeridian />
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
