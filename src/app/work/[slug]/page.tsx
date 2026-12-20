import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, ChevronRight, Info } from "lucide-react";
import { EclipseBackdrop } from "@/components/EclipseBackdrop";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { JsonLd, breadcrumbSchema } from "@/components/JsonLd";
import { HeroContentParallax } from "@/components/MotionPrimitives";
import { AnnotationStudioLab } from "@/components/labs/AnnotationStudioLab";
import { AudioLaboratory } from "@/components/labs/AudioLaboratory";
import { BiDashboardLab } from "@/components/labs/BiDashboardLab";
import { DesignSystemLab } from "@/components/labs/DesignSystemLab";
import { EchoesAdaptiveAudioLab } from "@/components/labs/EchoesAdaptiveAudioLab";
import { HeliosCopilotDemo } from "@/components/labs/HeliosCopilotDemo";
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
        <EclipseBackdrop variant="division" />
        <HeroContentParallax yExit={-34} className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-[#A1A1A6]">
            <Link href="/" className="hover:text-[#FFFFFF]">Home</Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#86868B]" />
            <Link href="/work" className="hover:text-[#FFFFFF]">Work</Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#86868B]" />
            <span className="text-[#E5E5EA]">{project.title}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-white/35 bg-[#1D1D1F] px-3 py-1 font-mono-tech text-[10.5px] text-[#F5F5F7]">
              {project.statusLabel}
            </span>
            <span className="font-mono-tech text-[11px] text-[#E5E5EA]">
              {project.industry}
            </span>
          </div>

          <h1 className="text-service mt-4 max-w-4xl text-[#FFFFFF] sm:text-[clamp(2.4rem,4.4vw,3.8rem)]">
            {project.title}
          </h1>
          <p className="text-body-lg mt-5 max-w-3xl text-[#A1A1A6]">
            {project.overview}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.servicesDelivered.map((svc) => (
              <span
                key={svc}
                className="rounded-full border border-[rgba(255,255,255,0.16)] bg-[#111112] px-3.5 py-1 text-xs text-[#F5F5F7]"
              >
                {svc}
              </span>
            ))}
          </div>

          {project.metrics.length > 0 && (
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {project.metrics.map((m) => (
                <div
                  key={m.label}
                  className="glass-surface rounded-2xl p-4 sm:p-5"
                >
                  <div className="font-mono-tech text-[10px] text-[#E5E5EA]">
                    {m.label}
                  </div>
                  <div className="mt-1.5 font-display text-2xl font-semibold text-[#FFFFFF]">
                    {m.value}
                  </div>
                  <div className="mt-1 text-xs text-[#A1A1A6]">{m.detail}</div>
                </div>
              ))}
            </div>
          )}
        </HeroContentParallax>
      </section>

      {/* Live Interactive Playground (when available for this project) */}
      {(project.slug === "neural-knowledge-copilot" ||
        project.slug === "visionguard-annotation-pipeline" ||
        project.slug === "meridian-bi-telemetry" ||
        project.slug === "echoes-interactive-audio" ||
        project.slug === "orbital-design-system" ||
        project.slug === "synthvoice-sonic-identity") && (
        <section className="border-t border-[rgba(255,255,255,0.12)] bg-[#0A0A0B] py-14">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            {project.slug === "neural-knowledge-copilot" && <HeliosCopilotDemo />}
            {project.slug === "visionguard-annotation-pipeline" && (
              <AnnotationStudioLab defaultMode="draw" />
            )}
            {project.slug === "meridian-bi-telemetry" && (
              <div className="space-y-5">
                <BiDashboardLab />
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[rgba(255,255,255,0.16)] bg-[#111112] px-5 py-4 text-xs">
                  <span className="text-[#F5F5F7]">
                    Want the Meridian KPI schema &amp; SQL transforms for Power BI, Looker, or Superset?
                  </span>
                  <Link
                    href="/templates"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#E5E5EA] hover:text-[#F5F5F7]"
                  >
                    Open Dashboard Template Gallery <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            )}
            {project.slug === "echoes-interactive-audio" && (
              <EchoesAdaptiveAudioLab />
            )}
            {project.slug === "orbital-design-system" && <DesignSystemLab />}
            {project.slug === "synthvoice-sonic-identity" && <AudioLaboratory />}
          </div>
        </section>
      )}

      {/* 2-8. Structured Case Study Sections */}
      <section className="border-t border-[rgba(255,255,255,0.12)] bg-[#000000] py-20">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-8 px-5 sm:px-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            <div className="glass-surface rounded-2xl p-6 sm:p-7">
              <span className="text-xs font-medium text-[#E5E5EA]">
                Background
              </span>
              <p className="mt-3 text-[15.5px] leading-relaxed text-[#FFFFFF]">
                {project.context}
              </p>
            </div>

            <div className="glass-surface rounded-2xl p-6 sm:p-7">
              <span className="text-xs font-medium text-[#E5E5EA]">
                The challenge
              </span>
              <p className="mt-3 text-[15.5px] leading-relaxed text-[#A1A1A6]">
                {project.businessProblem}
              </p>
            </div>

            <div className="glass-surface rounded-2xl p-6 sm:p-7">
              <span className="text-xs font-medium text-[#E5E5EA]">
                Goals
              </span>
              <ul className="mt-4 space-y-3">
                {project.objectives.map((obj) => (
                  <li key={obj} className="flex items-start gap-3 text-sm text-[#FFFFFF]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E5E5EA]" />
                    {obj}
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-surface rounded-2xl p-6 sm:p-7">
              <span className="text-xs font-medium text-[#E5E5EA]">
                Our approach
              </span>
              <p className="mt-3 text-[15.5px] leading-relaxed text-[#A1A1A6]">
                {project.approach}
              </p>
              <ul className="mt-4 space-y-2.5 border-t border-[rgba(255,255,255,0.1)] pt-4">
                {project.execution.map((ex) => (
                  <li key={ex} className="flex items-start gap-3 text-sm text-[#F5F5F7]">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F5F5F7]" />
                    {ex}
                  </li>
                ))}
              </ul>
            </div>

            {/* Visual Evidence */}
            <div className="glass-surface rounded-2xl p-6 sm:p-7">
              <span className="text-xs font-medium text-[#E5E5EA]">
                Key highlights
              </span>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {project.visualHighlights.map((vh) => (
                  <div
                    key={vh.label}
                    className="rounded-xl border border-[rgba(255,255,255,0.14)] bg-[#0D0D0E] p-4"
                  >
                    <div className="font-display text-sm font-semibold text-[#FFFFFF]">
                      {vh.label}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1A6]">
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
              <span className="font-mono-tech text-[11px] text-[#E5E5EA]">
                DELIVERABLES
              </span>
              <ul className="mt-4 space-y-3">
                {project.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-2.5 text-sm text-[#FFFFFF]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E5E5EA]" />
                    {d}
                  </li>
                ))}
              </ul>
              <Link
                href={`/contact?service=${encodeURIComponent(project.ctaService)}`}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0071E3] to-[#2997FF] px-5 py-3 text-sm font-semibold text-[#FFFFFF] transition hover:brightness-110"
              >
                Build Something Similar <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="rounded-2xl border border-[rgba(255,255,255,0.16)] bg-[#111112] p-5 text-xs leading-relaxed text-[#A1A1A6]">
              <div className="flex items-center gap-2 font-semibold text-[#F5F5F7]">
                <Info className="h-4 w-4 text-[#E5E5EA]" />
                Transparency & Outcomes Note
              </div>
              <p className="mt-2">{project.outcomesNote}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Related Work */}
      {related.length > 0 && (
        <section className="border-t border-[rgba(255,255,255,0.12)] bg-[#0A0A0B] py-20">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <span className="font-mono-tech text-[11px] text-[#E5E5EA]">
              RELATED DEMONSTRATIONS
            </span>
            <h2 className="mt-3 font-display text-2xl font-semibold text-[#FFFFFF]">
              Explore More Studio Work
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/work/${rel.slug}`}
                  className="glass-card rounded-2xl p-6"
                >
                  <div className="font-mono-tech text-[10px] text-[#E5E5EA]">
                    {rel.statusLabel} · {rel.industry}
                  </div>
                  <h3 className="mt-2 font-display text-lg font-semibold text-[#FFFFFF]">
                    {rel.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#A1A1A6]">{rel.summary}</p>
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
