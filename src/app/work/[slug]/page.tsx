import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, ChevronRight, Info } from "lucide-react";
import { EclipseBackdrop } from "@/components/EclipseBackdrop";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { JsonLd, breadcrumbSchema } from "@/components/JsonLd";
import { CASE_STUDIES, getCaseStudyBySlug } from "@/data/work";

export function generateStaticParams() {
  return CASE_STUDIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getCaseStudyBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} — ${project.statusLabel}`,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getCaseStudyBySlug(slug);
  if (!project) notFound();

  const related = project.relatedSlugs
    .map((s) => getCaseStudyBySlug(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
          { name: project.title, path: `/work/${project.slug}` },
        ])}
      />

      {/* 1. Project Overview Hero */}
      <section className="relative overflow-hidden pb-16 pt-32 sm:pt-40">
        <EclipseBackdrop variant="compact" />
        <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-[#A0AAC1]">
            <Link href="/" className="hover:text-[#F5F7FF]">Home</Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#69748E]" />
            <Link href="/work" className="hover:text-[#F5F7FF]">Work</Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#69748E]" />
            <span className="text-[#91AFFF]">{project.title}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-[#91AFFF]/35 bg-[#111B38] px-3 py-1 font-mono-tech text-[10.5px] text-[#C9DBFF]">
              {project.statusLabel}
            </span>
            <span className="font-mono-tech text-[11px] text-[#91AFFF]">
              {project.industry}
            </span>
          </div>

          <h1 className="text-service mt-4 max-w-4xl text-[#F5F7FF] sm:text-[clamp(2.4rem,4.4vw,3.8rem)]">
            {project.title}
          </h1>
          <p className="text-body-lg mt-5 max-w-3xl text-[#A0AAC1]">
            {project.overview}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.servicesDelivered.map((svc) => (
              <span
                key={svc}
                className="rounded-full border border-[rgba(155,180,255,0.16)] bg-[#080E24] px-3.5 py-1 text-xs text-[#C9DBFF]"
              >
                {svc}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 2-8. Structured Case Study Sections */}
      <section className="border-t border-[rgba(155,180,255,0.12)] bg-[#05091C] py-20">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-8 px-5 sm:px-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            <div className="glass-surface rounded-2xl p-6 sm:p-7">
              <span className="font-mono-tech text-[11px] text-[#91AFFF]">
                01. PROJECT CONTEXT
              </span>
              <p className="mt-3 text-[15.5px] leading-relaxed text-[#F5F7FF]">
                {project.context}
              </p>
            </div>

            <div className="glass-surface rounded-2xl p-6 sm:p-7">
              <span className="font-mono-tech text-[11px] text-[#91AFFF]">
                02. BUSINESS PROBLEM
              </span>
              <p className="mt-3 text-[15.5px] leading-relaxed text-[#A0AAC1]">
                {project.businessProblem}
              </p>
            </div>

            <div className="glass-surface rounded-2xl p-6 sm:p-7">
              <span className="font-mono-tech text-[11px] text-[#91AFFF]">
                03. OBJECTIVES
              </span>
              <ul className="mt-4 space-y-3">
                {project.objectives.map((obj) => (
                  <li key={obj} className="flex items-start gap-3 text-sm text-[#F5F7FF]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#91AFFF]" />
                    {obj}
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-surface rounded-2xl p-6 sm:p-7">
              <span className="font-mono-tech text-[11px] text-[#91AFFF]">
                04. APPROACH & EXECUTION
              </span>
              <p className="mt-3 text-[15.5px] leading-relaxed text-[#A0AAC1]">
                {project.approach}
              </p>
              <ul className="mt-4 space-y-2.5 border-t border-[rgba(155,180,255,0.1)] pt-4">
                {project.execution.map((ex) => (
                  <li key={ex} className="flex items-start gap-3 text-sm text-[#C9DBFF]">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#91AFFF]" />
                    {ex}
                  </li>
                ))}
              </ul>
            </div>

            {/* Visual Evidence */}
            <div className="glass-surface rounded-2xl p-6 sm:p-7">
              <span className="font-mono-tech text-[11px] text-[#91AFFF]">
                05. ARCHITECTURE HIGHLIGHTS
              </span>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {project.visualHighlights.map((vh) => (
                  <div
                    key={vh.label}
                    className="rounded-xl border border-[rgba(155,180,255,0.14)] bg-[#070C20] p-4"
                  >
                    <div className="font-display text-sm font-semibold text-[#F5F7FF]">
                      {vh.label}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#A0AAC1]">
                      {vh.caption}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar: Deliverables & Transparency Note */}
          <div className="space-y-6 lg:col-span-4">
            <div className="glass-surface rounded-2xl p-6">
              <span className="font-mono-tech text-[11px] text-[#91AFFF]">
                DELIVERABLES
              </span>
              <ul className="mt-4 space-y-3">
                {project.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-2.5 text-sm text-[#F5F7FF]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#91AFFF]" />
                    {d}
                  </li>
                ))}
              </ul>
              <Link
                href={`/contact?service=${encodeURIComponent(project.ctaService)}`}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#7196FF] to-[#91AFFF] px-5 py-3 text-sm font-semibold text-[#05091C] transition hover:brightness-110"
              >
                Build Something Similar <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="rounded-2xl border border-[rgba(155,180,255,0.16)] bg-[#080E24] p-5 text-xs leading-relaxed text-[#A0AAC1]">
              <div className="flex items-center gap-2 font-semibold text-[#C9DBFF]">
                <Info className="h-4 w-4 text-[#91AFFF]" />
                Transparency & Outcomes Note
              </div>
              <p className="mt-2">{project.outcomesNote}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Related Work */}
      {related.length > 0 && (
        <section className="border-t border-[rgba(155,180,255,0.12)] bg-[#060B1F] py-20">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <span className="font-mono-tech text-[11px] text-[#91AFFF]">
              RELATED DEMONSTRATIONS
            </span>
            <h2 className="mt-3 font-display text-2xl font-semibold text-[#F5F7FF]">
              Explore More Studio Work
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/work/${rel.slug}`}
                  className="glass-card rounded-2xl p-6"
                >
                  <div className="font-mono-tech text-[10px] text-[#91AFFF]">
                    {rel.statusLabel} · {rel.industry}
                  </div>
                  <h3 className="mt-2 font-display text-lg font-semibold text-[#F5F7FF]">
                    {rel.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#A0AAC1]">{rel.summary}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <FinalCtaSection />
    </>
  );
}
