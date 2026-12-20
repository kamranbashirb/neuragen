import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, CheckCircle2, ChevronRight } from "lucide-react";
import { EclipseBackdrop } from "@/components/EclipseBackdrop";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { JsonLd, breadcrumbSchema } from "@/components/JsonLd";
import { HeroContentParallax } from "@/components/MotionPrimitives";
import { SOLUTIONS, getSolutionBySlug } from "@/data/solutions-industries";
import { CASE_STUDIES } from "@/data/work";

export function generateStaticParams() {
  return SOLUTIONS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const sol = getSolutionBySlug(slug);
  if (!sol) return { title: "Solution Not Found" };
  return {
    title: `${sol.audience} — Technology & Creative Solutions`,
    description: sol.summary,
    alternates: { canonical: `/solutions/${sol.slug}` },
  };
}

export default async function SolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const sol = getSolutionBySlug(slug);
  if (!sol) notFound();

  const demos = CASE_STUDIES.slice(0, 3);

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Solutions", path: "/solutions" },
          { name: sol.audience, path: `/solutions/${sol.slug}` },
        ])}
      />

      <section className="relative overflow-hidden pb-20 pt-32 sm:pt-40">
        <EclipseBackdrop variant="division" />
        <HeroContentParallax yExit={-34} className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-[#A1A1A6]">
            <Link href="/" className="hover:text-[#FFFFFF]">Home</Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#86868B]" />
            <Link href="/solutions" className="hover:text-[#FFFFFF]">Solutions</Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#86868B]" />
            <span className="text-[#E5E5EA]">{sol.audience}</span>
          </nav>

          <span className="font-mono-tech text-[11px] text-[#E5E5EA]">
            {sol.audience}
          </span>
          <h1 className="text-service mt-4 max-w-4xl text-[#FFFFFF] sm:text-[clamp(2.4rem,4.5vw,4rem)]">
            {sol.headline}
          </h1>
          <p className="text-body-lg mt-6 max-w-2xl text-[#A1A1A6]">
            {sol.summary}
          </p>

          <div className="mt-8">
            <Link
              href={`/contact?service=${encodeURIComponent(sol.contactService)}`}
              className="btn-sheen inline-flex items-center gap-2 rounded-full bg-[#F5F5F7] px-7 py-3.5 text-[15px] font-semibold text-black shadow-[0_6px_28px_-6px_rgba(255,255,255,0.2)] transition hover:bg-white"
            >
              {sol.ctaLabel} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </HeroContentParallax>
      </section>

      <section className="border-t border-[rgba(255,255,255,0.12)] bg-[#000000] py-20">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="font-mono-tech text-[11px] text-[#E5E5EA]">
              PROBLEMS SOLVED
            </span>
            <h2 className="mt-3 font-display text-2xl font-semibold text-[#FFFFFF]">
              Addressing Key Bottlenecks
            </h2>
            <ul className="mt-6 space-y-4">
              {sol.problemsSolved.map((p) => (
                <li
                  key={p}
                  className="flex items-start gap-3 rounded-xl border border-[rgba(255,255,255,0.12)] bg-[#111112] p-4 text-sm leading-relaxed text-[#FFFFFF]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E5E5EA]" />
                  {p}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <span className="font-mono-tech text-[11px] text-[#E5E5EA]">
              RECOMMENDED CAPABILITIES
            </span>
            <h2 className="mt-3 font-display text-2xl font-semibold text-[#FFFFFF]">
              Connected NeuraGen Services
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {sol.recommendedServices.map((svc) => (
                <Link
                  key={svc.href}
                  href={svc.href}
                  className="glass-card group rounded-2xl p-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-base font-semibold text-[#FFFFFF] group-hover:text-[#F5F5F7]">
                      {svc.label}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#E5E5EA]" />
                  </div>
                  <p className="mt-2 text-sm text-[#A1A1A6]">{svc.reason}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[rgba(255,255,255,0.12)] bg-[#0A0A0B] py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <span className="font-mono-tech text-[11px] text-[#E5E5EA]">
            STUDIO EXAMPLES
          </span>
          <h2 className="mt-3 font-display text-2xl font-semibold text-[#FFFFFF]">
            Conceptual Demonstrations
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {demos.map((d) => (
              <Link key={d.slug} href={`/work/${d.slug}`} className="glass-card rounded-2xl p-6">
                <div className="font-mono-tech text-[10px] text-[#E5E5EA]">{d.statusLabel}</div>
                <h3 className="mt-2 font-display text-lg font-semibold text-[#FFFFFF]">{d.title}</h3>
                <p className="mt-2 text-sm text-[#A1A1A6]">{d.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaSection
        primaryLabel={sol.ctaLabel}
        primaryHref={`/contact?service=${encodeURIComponent(sol.contactService)}`}
      />
    </>
  );
}
