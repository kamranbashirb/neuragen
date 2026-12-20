import React from "react";
import type { Metadata } from "next";
import { ArrowUpRight, Calendar, Globe, Mail, ShieldCheck } from "lucide-react";
import { ContactWorkbenchClient } from "@/components/ContactWorkbenchClient";
import { EclipseBackdrop } from "@/components/EclipseBackdrop";
import { JsonLd, breadcrumbSchema } from "@/components/JsonLd";
import { HeroContentParallax } from "@/components/MotionPrimitives";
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
        <EclipseBackdrop variant="division" />
        <HeroContentParallax className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
          <span className="font-mono-tech text-[11px] text-[#E5E5EA]">
            START A CONVERSATION
          </span>
          <h1 className="text-hero mt-4 max-w-4xl text-[#FFFFFF]">
            Let&apos;s Build Something{" "}
            <span className="text-luminous">Meaningful.</span>
          </h1>
          <p className="text-body-lg mt-6 max-w-2xl text-[#A1A1A6]">
            Tell us what you&apos;re planning. We&apos;ll help identify the
            right approach and capabilities for your project.
          </p>
        </HeroContentParallax>
      </section>

      <section className="border-t border-[rgba(255,255,255,0.12)] bg-[#000000] py-16">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <ContactWorkbenchClient />
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="glass-surface rounded-2xl p-6">
              <span className="font-mono-tech text-[11px] text-[#E5E5EA]">
                BOOK A DISCOVERY CALL
              </span>
              <h2 className="mt-3 font-display text-lg font-semibold text-[#FFFFFF]">
                Prefer a Live Scoping Session?
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#A1A1A6]">
                Schedule a 20-minute technical &amp; creative scoping call directly on Cal.com.
              </p>
              <a
                href={SITE_CONFIG.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/40 bg-[#1D1D1F] px-5 py-2.5 text-sm font-medium text-[#FFFFFF] transition hover:border-[#F5F5F7]"
              >
                <Calendar className="h-4 w-4 text-[#E5E5EA]" />
                Book 20-Min Call (Cal.com)
              </a>
            </div>

            <div className="glass-surface rounded-2xl p-6">
              <span className="font-mono-tech text-[11px] text-[#E5E5EA]">
                DIRECT CONTACT
              </span>
              <h2 className="mt-3 font-display text-lg font-semibold text-[#FFFFFF]">
                Reach NeuraGen Directly
              </h2>
              <div className="mt-4 space-y-3 text-sm text-[#A1A1A6]">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex items-center gap-2.5 text-[#F5F5F7] hover:text-[#FFFFFF]"
                >
                  <Mail className="h-4 w-4 text-[#E5E5EA]" />
                  {SITE_CONFIG.email}
                </a>
                <div className="flex items-start gap-2.5 text-[#A1A1A6]">
                  <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[#E5E5EA]" />
                  <span>{SITE_CONFIG.operatingModel}</span>
                </div>
                <a
                  href={SITE_CONFIG.founder.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#F5F5F7] hover:text-[#FFFFFF]"
                >
                  Founder LinkedIn <ArrowUpRight className="h-4 w-4 text-[#E5E5EA]" />
                </a>
              </div>
            </div>

            <div className="glass-surface rounded-2xl p-6">
              <div className="flex items-center gap-2 font-display text-base font-semibold text-[#FFFFFF]">
                <ShieldCheck className="h-4 w-4 text-[#E5E5EA]" />
                What Happens Next
              </div>
              <ol className="mt-4 space-y-3 text-xs leading-relaxed text-[#A1A1A6]">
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
