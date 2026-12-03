import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, CheckCircle2, ChevronRight, Info } from "lucide-react";
import { EclipseBackdrop } from "@/components/EclipseBackdrop";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { JsonLd, breadcrumbSchema } from "@/components/JsonLd";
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
        <EclipseBackdrop variant="compact" />
        <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-[#A89DC2]">
            <Link href="/" className="hover:text-[#FFFFFF]">Home</Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#70648A]" />
            <Link href="/industries" className="hover:text-[#FFFFFF]">Industries</Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#70648A]" />
            <span className="text-[#C4ABE4]">{ind.name}</span>
          </nav>

          <span className="font-mono-tech text-[11px] text-[#C4ABE4]">
            INDUSTRY FOCUS — {ind.name.toUpperCase()}
          </span>
          <h1 className="text-service mt-4 max-w-4xl text-[#FFFFFF] sm:text-[clamp(2.4rem,4.5vw,4rem)]">
            {ind.headline}
          </h1>
          <p className="text-body-lg mt-6 max-w-2xl text-[#A89DC2]">
            {ind.summary}
          </p>

          {ind.note && (
            <div className="mt-6 flex max-w-2xl items-start gap-3 rounded-xl border border-[rgba(196,171,228,0.2)] bg-[#120A27]/80 p-4 text-xs leading-relaxed text-[#EDE5FA]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#C4ABE4]" />
              <span>{ind.note}</span>
            </div>
          )}

          <div className="mt-8">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#8B5CF6] via-[#C4ABE4] to-[#EDE5FA] px-7 py-3.5 text-[15px] font-semibold text-[#030108] transition hover:brightness-110"
            >
              Discuss a {ind.name} Project <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-[rgba(196,171,228,0.12)] bg-[#030108] py-20">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="font-mono-tech text-[11px] text-[#C4ABE4]">
              SECTOR CHALLENGES
            </span>
            <h2 className="mt-3 font-display text-2xl font-semibold text-[#FFFFFF]">
              Where NeuraGen Supports {ind.name}
            </h2>
            <ul className="mt-6 space-y-4">
              {ind.industryChallenges.map((c) => (
                <li
                  key={c}
                  className="flex items-start gap-3 rounded-xl border border-[rgba(196,171,228,0.12)] bg-[#0B061B] p-4 text-sm text-[#FFFFFF]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C4ABE4]" />
                  {c}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <span className="font-mono-tech text-[11px] text-[#C4ABE4]">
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
                  <ArrowUpRight className="h-4 w-4 text-[#C4ABE4]" />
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
