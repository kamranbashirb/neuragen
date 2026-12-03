import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { EclipseBackdrop } from "@/components/EclipseBackdrop";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { JsonLd, breadcrumbSchema } from "@/components/JsonLd";
import { SERVICE_DIVISIONS, SITE_CONFIG } from "@/data/site";
import { getServicesByDivision } from "@/data/services";

export const metadata: Metadata = {
  title: "Services — AI, Data, Software, Design, BI & Sound",
  description:
    "Explore all six NeuraGen studio divisions and 28 specialized services spanning AI & Machine Learning, Data & Computer Vision, Web & SaaS, UI/UX, Business Intelligence, and Interactive Audio.",
  alternates: { canonical: "/services" },
};

export default function ServicesOverviewPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />

      <section className="relative overflow-hidden pb-20 pt-36 sm:pt-44">
        <EclipseBackdrop variant="compact" />
        <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
          <span className="font-mono-tech text-[11px] text-[#C4ABE4]">
            STUDIO CAPABILITIES DIRECTORY
          </span>
          <h1 className="text-hero mt-4 max-w-4xl text-[#FFFFFF]">
            Six Disciplines. <span className="text-luminous">One Studio.</span>
          </h1>
          <p className="text-body-lg mt-6 max-w-2xl text-[#A89DC2]">
            {SITE_CONFIG.tagline} Every division operates as a dedicated
            practice with clear deliverables, structured execution, and unified
            visual and technical standards.
          </p>
        </div>
      </section>

      <section className="border-t border-[rgba(196,171,228,0.12)] bg-[#030108] py-20">
        <div className="mx-auto max-w-[1280px] space-y-12 px-5 sm:px-8">
          {SERVICE_DIVISIONS.map((division, idx) => {
            const services = getServicesByDivision(division.id);
            return (
              <div
                key={division.id}
                className="glass-surface rounded-2xl p-6 sm:p-8"
              >
                <div className="flex flex-col justify-between gap-4 border-b border-[rgba(196,171,228,0.12)] pb-6 md:flex-row md:items-end">
                  <div>
                    <span className="font-mono-tech text-[11px] text-[#C4ABE4]">
                      DIVISION {String(idx + 1).padStart(2, "0")}
                    </span>
                    <h2 className="mt-2 font-display text-2xl font-semibold text-[#FFFFFF] sm:text-3xl">
                      {division.title}
                    </h2>
                    <p className="mt-2 max-w-2xl text-[15px] text-[#A89DC2]">
                      {division.shortDesc}
                    </p>
                  </div>
                  <Link
                    href={division.href}
                    className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#C4ABE4]/35 bg-[#26164A] px-5 py-2.5 text-sm font-medium text-[#FFFFFF] transition hover:border-[#EDE5FA]"
                  >
                    Division Overview <ArrowRight className="h-4 w-4 text-[#C4ABE4]" />
                  </Link>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {services.map((svc) => (
                    <Link
                      key={svc.slug}
                      href={`/services/${svc.slug}`}
                      className="group rounded-xl border border-[rgba(196,171,228,0.12)] bg-[#090517]/85 p-4 transition-all hover:-translate-y-1 hover:border-[#C4ABE4]/40"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-[15px] font-semibold text-[#FFFFFF] group-hover:text-[#EDE5FA]">
                          {svc.title}
                        </span>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-[#70648A] transition-colors group-hover:text-[#C4ABE4]" />
                      </div>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#A89DC2]">
                        {svc.heroSubheadline}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
