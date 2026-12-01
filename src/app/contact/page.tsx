import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ArrowUpRight, Globe, Mail, ShieldCheck } from "lucide-react";
import { ContactFormClient } from "@/components/ContactFormClient";
import { EclipseBackdrop } from "@/components/EclipseBackdrop";
import { JsonLd, breadcrumbSchema } from "@/components/JsonLd";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact NeuraGen — Start a Project",
  description:
    "Tell us what you are planning across AI, data annotation, web & SaaS engineering, UI/UX design, business intelligence, or interactive audio.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />

      <section className="relative overflow-hidden pb-16 pt-36 sm:pt-44">
        <EclipseBackdrop variant="compact" />
        <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
          <span className="font-mono-tech text-[11px] text-[#91AFFF]">
            START A CONVERSATION
          </span>
          <h1 className="text-hero mt-4 max-w-4xl text-[#F5F7FF]">
            Let&apos;s Build Something{" "}
            <span className="text-luminous">Meaningful.</span>
          </h1>
          <p className="text-body-lg mt-6 max-w-2xl text-[#A0AAC1]">
            Tell us what you&apos;re planning. We&apos;ll help identify the
            right approach and capabilities for your project.
          </p>
        </div>
      </section>

      <section className="border-t border-[rgba(155,180,255,0.12)] bg-[#05091C] py-16">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Suspense
              fallback={
                <div className="glass-surface h-[520px] animate-pulse rounded-2xl" />
              }
            >
              <ContactFormClient />
            </Suspense>
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="glass-surface rounded-2xl p-6">
              <span className="font-mono-tech text-[11px] text-[#91AFFF]">
                DIRECT CONTACT
              </span>
              <h2 className="mt-3 font-display text-lg font-semibold text-[#F5F7FF]">
                Reach NeuraGen Directly
              </h2>
              <div className="mt-4 space-y-3 text-sm text-[#A0AAC1]">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex items-center gap-2.5 text-[#C9DBFF] hover:text-[#F5F7FF]"
                >
                  <Mail className="h-4 w-4 text-[#91AFFF]" />
                  {SITE_CONFIG.email}
                </a>
                <div className="flex items-start gap-2.5 text-[#A0AAC1]">
                  <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[#91AFFF]" />
                  <span>{SITE_CONFIG.operatingModel}</span>
                </div>
                <a
                  href={SITE_CONFIG.founder.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#C9DBFF] hover:text-[#F5F7FF]"
                >
                  Founder LinkedIn <ArrowUpRight className="h-4 w-4 text-[#91AFFF]" />
                </a>
              </div>
            </div>

            <div className="glass-surface rounded-2xl p-6">
              <div className="flex items-center gap-2 font-display text-base font-semibold text-[#F5F7FF]">
                <ShieldCheck className="h-4 w-4 text-[#91AFFF]" />
                What Happens Next
              </div>
              <ol className="mt-4 space-y-3 text-xs leading-relaxed text-[#A0AAC1]">
                <li>1. We review your inquiry, scope, and optional attachment.</li>
                <li>2. We respond with clarifying questions or a scoped approach.</li>
                <li>3. Where relevant, we propose a small calibration pilot before scaling.</li>
              </ol>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
