import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, CheckCircle2, ChevronRight, Info } from "lucide-react";
import { EclipseBackdrop } from "@/components/EclipseBackdrop";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { JsonLd, breadcrumbSchema } from "@/components/JsonLd";
import { HeroContentParallax } from "@/components/MotionPrimitives";
import { INDUSTRIES, getIndustryBySlug } from "@/data/solutions-industries";

export function generateStaticParams() {
  return INDUSTRIES.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const ind = getIndustryBySlug(slug);
  if (!ind) return { title: "Industry Not Found" };
  return {
    title: `${ind.name} Solutions & Capabilities`,
    description: ind.summary,
    alternates: { canonical: `/industries/${ind.slug}` },
  };
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const ind = getIndustryBySlug(slug);
  if (!ind) notFound();

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
          { name: ind.name, path: `/industries/${ind.slug}` },
        ])}
      />

      <section className="relative overflow-hidden pb-20 pt-32 sm:pt-40">
        <EclipseBackdrop variant="division" />
        <HeroContentParallax yExit={-34} className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-[#A1A1A6]">
            <Link href="/" className="hover:text-[#FFFFFF]">Home</Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#86868B]" />
            <Link href="/industries" className="hover:text-[#FFFFFF]">Industries</Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#86868B]" />
            <span className="text-[#E5E5EA]">{ind.name}</span>
          </nav>

          <span className="font-mono-tech text-[11px] text-[#E5E5EA]">
            INDUSTRY FOCUS — {ind.name.toUpperCase()}
          </span>
          <h1 className="text-service mt-4 max-w-4xl text-[#FFFFFF] sm:text-[clamp(2.4rem,4.5vw,4rem)]">
            {ind.headline}
          </h1>
          <p className="text-body-lg mt-6 max-w-2xl text-[#A1A1A6]">
            {ind.summary}
          </p>

          {ind.note && (
            <div className="mt-6 flex max-w-2xl items-start gap-3 rounded-xl border border-[rgba(255,255,255,0.2)] bg-[#161617]/80 p-4 text-xs leading-relaxed text-[#F5F5F7]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#E5E5EA]" />
              <span>{ind.note}</span>
            </div>
          )}

          <div className="mt-8">
            <Link
              href="/contact"
              className="btn-sheen inline-flex items-center gap-2 rounded-full bg-[#F5F5F7] px-7 py-3.5 text-[15px] font-semibold text-black shadow-[0_6px_28px_-6px_rgba(255,255,255,0.2)] transition hover:bg-white"
            >
              Discuss a {ind.name} Project <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </HeroContentParallax>
      </section>

      <section className="border-t border-[rgba(255,255,255,0.12)] bg-[#000000] py-20">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="font-mono-tech text-[11px] text-[#E5E5EA]">
              SECTOR CHALLENGES
            </span>
            <h2 className="mt-3 font-display text-2xl font-semibold text-[#FFFFFF]">
              Where NeuraGen Supports {ind.name}
            </h2>
            <ul className="mt-6 space-y-4">
              {ind.industryChallenges.map((c) => (
                <li
                  key={c}
                  className="flex items-start gap-3 rounded-xl border border-[rgba(255,255,255,0.12)] bg-[#111112] p-4 text-sm text-[#FFFFFF]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E5E5EA]" />
                  {c}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <span className="font-mono-tech text-[11px] text-[#E5E5EA]">
              RELEVANT SERVICES
            </span>
            <h2 className="mt-3 font-display text-2xl font-semibold text-[#FFFFFF]">
              Applicable Studio Divisions
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {ind.relevantServices.map((svc) => (
                <Link
                  key={svc.href}
                  href={svc.href}
                  className="glass-card flex items-center justify-between rounded-xl p-5"
                >
                  <span className="font-display text-base font-semibold text-[#FFFFFF]">
                    {svc.label}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#E5E5EA]" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
