import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, Info } from "lucide-react";
import { EclipseBackdrop } from "@/components/EclipseBackdrop";
import { ClientTrustStrip } from "@/components/ClientTrustStrip";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { JsonLd, breadcrumbSchema } from "@/components/JsonLd";
import { ImageMaskReveal, Reveal } from "@/components/MotionPrimitives";
import { ParallaxContainer } from "@/components/ParallaxEffects";
import { FOUNDER_PROFILE } from "@/data/founder";
import { SERVICE_DIVISIONS, SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "About NeuraGen & Founder Kamran Bashir",
  description:
    "Different Disciplines. One Vision. Learn about NeuraGen, our philosophy, multidisciplinary capabilities, and founder Kamran Bashir.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: FOUNDER_PROFILE.name,
    jobTitle: "Founder & Multidisciplinary Lead",
    worksFor: {
      "@type": "Organization",
      name: SITE_CONFIG.legalName,
    },
    sameAs: [FOUNDER_PROFILE.linkedinUrl],
  };

  return (
    <>
      <JsonLd data={personJsonLd} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />

      {/* Hero */}
      <section className="relative overflow-hidden pb-20 pt-36 sm:pt-44">
        <EclipseBackdrop variant="division" />
        <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
          <span className="font-mono-tech text-[11px] text-[#91AFFF]">
            ABOUT NEURAGEN
          </span>
          <h1 className="text-hero mt-4 max-w-4xl text-[#F5F7FF]">
            Different Disciplines.{" "}
            <span className="text-luminous">One Vision.</span>
          </h1>
          <p className="text-body-lg mt-6 max-w-2xl text-[#A0AAC1]">
            NeuraGen brings together technology and creative thinking to
            transform complex business requirements into practical digital
            solutions—without the fragmentation of disconnected agencies or
            generic freelancer marketplaces.
          </p>
        </div>
      </section>

      {/* Founder Profile */}
      <section className="border-t border-[rgba(155,180,255,0.12)] bg-[#05091C] py-20">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="glass-surface rounded-2xl p-6 sm:p-8">
              <span className="font-mono-tech text-[11px] text-[#91AFFF]">
                FOUNDER PROFILE
              </span>
              <h2 className="mt-3 font-display text-3xl font-semibold text-[#F5F7FF]">
                {FOUNDER_PROFILE.name}
              </h2>
              <p className="mt-1 text-sm text-[#91AFFF]">
                {FOUNDER_PROFILE.title}
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-[#A0AAC1]">
                {FOUNDER_PROFILE.summary}
              </p>

              <div className="mt-6">
                <a
                  href={FOUNDER_PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#91AFFF]/35 bg-[#111B38] px-5 py-2.5 text-sm font-medium text-[#F5F7FF] transition hover:border-[#C9DBFF]"
                >
                  View LinkedIn Profile
                  <ArrowUpRight className="h-4 w-4 text-[#91AFFF]" />
                </a>
              </div>

              <div className="mt-6 rounded-xl border border-[rgba(155,180,255,0.14)] bg-[#070C20] p-4 text-xs leading-relaxed text-[#A0AAC1]">
                <div className="flex items-center gap-2 font-semibold text-[#C9DBFF]">
                  <Info className="h-4 w-4 text-[#91AFFF]" />
                  Verified Background Policy
                </div>
                <p className="mt-2">{FOUNDER_PROFILE.verifiedNotice}</p>
                <ul className="mt-3 space-y-1.5 text-[11.5px] text-[#69748E]">
                  <li>• Experience: {FOUNDER_PROFILE.linkedinFields.employmentHistoryStatus}</li>
                  <li>• Education: {FOUNDER_PROFILE.linkedinFields.educationStatus}</li>
                  <li>• Certifications: {FOUNDER_PROFILE.linkedinFields.certificationsStatus}</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-7">
            <div className="glass-surface rounded-2xl p-6 sm:p-8">
              <span className="font-mono-tech text-[11px] text-[#91AFFF]">
                OUR PHILOSOPHY
              </span>
              <h2 className="mt-3 font-display text-2xl font-semibold text-[#F5F7FF]">
                Combining Intelligence, Engineering, Data & Craft
              </h2>
              <p className="mt-3 text-[15.5px] leading-relaxed text-[#A0AAC1]">
                Most studios specialize in only one layer—writing code without
                design clarity, shipping AI demos without clean training data,
                or designing interfaces without interactive sound and sensory
                depth. NeuraGen unites all six divisions under one shared
                architectural standard.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {FOUNDER_PROFILE.coreDisciplines.map((disc) => (
                <div
                  key={disc.area}
                  className="rounded-2xl border border-[rgba(155,180,255,0.13)] bg-[#080E24] p-5"
                >
                  <h3 className="font-display text-sm font-semibold text-[#C9DBFF]">
                    {disc.area}
                  </h3>
                  <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#A0AAC1]">
                    {disc.items.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#91AFFF]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skills-to-Services Transparency Mapping */}
      <section className="border-t border-[rgba(155,180,255,0.12)] bg-[#060B1F] py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <span className="font-mono-tech text-[11px] text-[#91AFFF]">
            CAPABILITY TRANSPARENCY MATRIX
          </span>
          <h2 className="mt-3 font-display text-3xl font-semibold text-[#F5F7FF]">
            How Studio Capabilities Map to Client Services
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-[#A0AAC1]">
            We categorize our services transparently across core studio
            capabilities (Tier A), related supported disciplines (Tier B), and
            collaboratively scoped engagements (Tier C).
          </p>

          <div className="mt-10 space-y-4">
            {FOUNDER_PROFILE.skillsToServicesMap.map((row) => (
              <div
                key={row.capability}
                className="glass-surface grid grid-cols-1 gap-5 rounded-2xl p-6 lg:grid-cols-12 lg:items-center"
              >
                <div className="lg:col-span-4">
                  <span className="inline-block rounded-full border border-[#91AFFF]/30 bg-[#111B38] px-2.5 py-0.5 font-mono-tech text-[10px] text-[#91AFFF]">
                    TIER {row.tier} · {row.tierLabel}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-semibold text-[#F5F7FF]">
                    {row.capability}
                  </h3>
                </div>
                <div className="text-sm text-[#A0AAC1] lg:col-span-4">
                  <div className="font-mono-tech text-[10px] text-[#69748E]">
                    PROBLEM ADDRESSED
                  </div>
                  <p className="mt-1 leading-relaxed">{row.businessProblem}</p>
                </div>
                <div className="lg:col-span-4">
                  <Link
                    href={row.serviceHref}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#91AFFF] hover:text-[#C9DBFF]"
                  >
                    {row.serviceOffered} <ArrowRight className="h-4 w-4" />
                  </Link>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {row.targetIndustries.map((ind) => (
                      <span
                        key={ind}
                        className="rounded bg-[#070C20] px-2 py-0.5 text-[11px] text-[#A0AAC1]"
                      >
                        {ind}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Trust Strip */}
      <ClientTrustStrip
        tone="dark"
        heading="Global Enterprises & Teams We Have Worked With"
      />

      {/* Studio Environment & Philosophy (Crisp White Apple-Inspired Contrast Band) */}
      <section className="apple-light-section border-t border-[var(--light-border)] py-20">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12">
          <ParallaxContainer speed={-22} className="lg:col-span-6">
            <ImageMaskReveal>
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[var(--light-border)] shadow-[0_26px_60px_-24px_rgba(6,10,30,0.2)]">
                <Image
                  src="/images/real-engineers-review.jpg"
                  alt="Technical collaboration inside NeuraGen studio"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </ImageMaskReveal>
          </ParallaxContainer>
          <ParallaxContainer speed={16} className="lg:col-span-6">
            <Reveal delay={0.08}>
              <span className="font-mono-tech text-[11px] font-medium text-[var(--light-accent)]">
                STUDIO DISCIPLINE
              </span>
              <h2 className="mt-3 font-display text-3xl font-semibold text-[var(--light-text)]">
                Practical Innovation Grounded in Real Craft.
              </h2>
              <p className="mt-4 text-[16px] leading-relaxed text-[var(--light-text-secondary)]">
                NeuraGen connects technical rigor with expressive design—moving
                fluidly from dataset preparation and model integration to frontend
                interfaces, executive analytics, and original interactive audio.
              </p>
            </Reveal>
          </ParallaxContainer>
        </div>
      </section>

      {/* Six Divisions Overview */}
      <section className="border-t border-[rgba(155,180,255,0.12)] bg-[#05091C] py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <span className="font-mono-tech text-[11px] text-[#91AFFF]">
            OUR CAPABILITIES
          </span>
          <h2 className="mt-3 font-display text-3xl font-semibold text-[#F5F7FF]">
            Six Divisions Under One Roof
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICE_DIVISIONS.map((div) => (
              <Link
                key={div.id}
                href={div.href}
                className="glass-card rounded-2xl p-6"
              >
                <h3 className="font-display text-lg font-semibold text-[#F5F7FF]">
                  {div.title}
                </h3>
                <p className="mt-2 text-sm text-[#A0AAC1]">{div.shortDesc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
