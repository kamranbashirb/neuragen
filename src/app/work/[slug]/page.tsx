import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, ChevronRight, Info } from "lucide-react";
import { EclipseBackdrop } from "@/components/EclipseBackdrop";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { JsonLd, breadcrumbSchema } from "@/components/JsonLd";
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
        <EclipseBackdrop variant="compact" />
        <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-[#A89DC2]">
            <Link href="/" className="hover:text-[#FFFFFF]">Home</Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#70648A]" />
            <Link href="/work" className="hover:text-[#FFFFFF]">Work</Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#70648A]" />
            <span className="text-[#C4ABE4]">{project.title}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-[#C4ABE4]/35 bg-[#26164A] px-3 py-1 font-mono-tech text-[10.5px] text-[#EDE5FA]">
              {project.statusLabel}
            </span>
            <span className="font-mono-tech text-[11px] text-[#C4ABE4]">
              {project.industry}
            </span>
          </div>

          <h1 className="text-service mt-4 max-w-4xl text-[#FFFFFF] sm:text-[clamp(2.4rem,4.4vw,3.8rem)]">
            {project.title}
          </h1>
          <p className="text-body-lg mt-5 max-w-3xl text-[#A89DC2]">
            {project.overview}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.servicesDelivered.map((svc) => (
              <span
                key={svc}
                className="rounded-full border border-[rgba(196,171,228,0.16)] bg-[#0B061B] px-3.5 py-1 text-xs text-[#EDE5FA]"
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
                  <div className="font-mono-tech text-[10px] text-[#C4ABE4]">
                    {m.label}
                  </div>
                  <div className="mt-1.5 font-display text-2xl font-semibold text-[#FFFFFF]">
                    {m.value}
                  </div>
                  <div className="mt-1 text-xs text-[#A89DC2]">{m.detail}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Live Interactive Playground (when available for this project) */}
      {(project.slug === "neural-knowledge-copilot" ||
        project.slug === "visionguard-annotation-pipeline" ||
        project.slug === "meridian-bi-telemetry" ||
        project.slug === "echoes-interactive-audio" ||
        project.slug === "orbital-design-system" ||
        project.slug === "synthvoice-sonic-identity") && (
        <section className="border-t border-[rgba(196,171,228,0.12)] bg-[#060310] py-14">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            {project.slug === "neural-knowledge-copilot" && <HeliosCopilotDemo />}
            {project.slug === "visionguard-annotation-pipeline" && (
              <AnnotationStudioLab defaultMode="draw" />
            )}
            {project.slug === "meridian-bi-telemetry" && (
              <div className="space-y-5">
                <BiDashboardLab />
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[rgba(196,171,228,0.16)] bg-[#0B061B] px-5 py-4 text-xs">
                  <span className="text-[#EDE5FA]">
                    Want the Meridian KPI schema &amp; SQL transforms for Power BI, Looker, or Superset?
                  </span>
                  <Link
                    href="/templates"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#C4ABE4] hover:text-[#EDE5FA]"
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
      <section className="border-t border-[rgba(196,171,228,0.12)] bg-[#030108] py-20">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-8 px-5 sm:px-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            <div className="glass-surface rounded-2xl p-6 sm:p-7">
              <span className="text-xs font-medium text-[#C4ABE4]">
                Background
              </span>
              <p className="mt-3 text-[15.5px] leading-relaxed text-[#FFFFFF]">
                {project.context}
              </p>
            </div>

            <div className="glass-surface rounded-2xl p-6 sm:p-7">
              <span className="text-xs font-medium text-[#C4ABE4]">
                The challenge
              </span>
              <p className="mt-3 text-[15.5px] leading-relaxed text-[#A89DC2]">
                {project.businessProblem}
              </p>
            </div>

            <div className="glass-surface rounded-2xl p-6 sm:p-7">
              <span className="text-xs font-medium text-[#C4ABE4]">
                Goals
              </span>
              <ul className="mt-4 space-y-3">
                {project.objectives.map((obj) => (
                  <li key={obj} className="flex items-start gap-3 text-sm text-[#FFFFFF]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C4ABE4]" />
                    {obj}
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-surface rounded-2xl p-6 sm:p-7">
              <span className="text-xs font-medium text-[#C4ABE4]">
                Our approach
              </span>
              <p className="mt-3 text-[15.5px] leading-relaxed text-[#A89DC2]">
                {project.approach}
              </p>
              <ul className="mt-4 space-y-2.5 border-t border-[rgba(196,171,228,0.1)] pt-4">
                {project.execution.map((ex) => (
                  <li key={ex} className="flex items-start gap-3 text-sm text-[#EDE5FA]">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C4ABE4]" />
                    {ex}
                  </li>
                ))}
              </ul>
            </div>

            {/* Visual Evidence */}
            <div className="glass-surface rounded-2xl p-6 sm:p-7">
              <span className="text-xs font-medium text-[#C4ABE4]">
                Key highlights
              </span>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {project.visualHighlights.map((vh) => (
                  <div
                    key={vh.label}
                    className="rounded-xl border border-[rgba(196,171,228,0.14)] bg-[#090517] p-4"
                  >
                    <div className="font-display text-sm font-semibold text-[#FFFFFF]">
                      {vh.label}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#A89DC2]">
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
              <span className="font-mono-tech text-[11px] text-[#C4ABE4]">
                DELIVERABLES
              </span>
              <ul className="mt-4 space-y-3">
                {project.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-2.5 text-sm text-[#FFFFFF]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C4ABE4]" />
                    {d}
                  </li>
                ))}
              </ul>
              <Link
                href={`/contact?service=${encodeURIComponent(project.ctaService)}`}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#C4ABE4] px-5 py-3 text-sm font-semibold text-[#030108] transition hover:brightness-110"
              >
                Build Something Similar <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="rounded-2xl border border-[rgba(196,171,228,0.16)] bg-[#0B061B] p-5 text-xs leading-relaxed text-[#A89DC2]">
              <div className="flex items-center gap-2 font-semibold text-[#EDE5FA]">
                <Info className="h-4 w-4 text-[#C4ABE4]" />
                Transparency & Outcomes Note
              </div>
              <p className="mt-2">{project.outcomesNote}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Related Work */}
      {related.length > 0 && (
        <section className="border-t border-[rgba(196,171,228,0.12)] bg-[#060310] py-20">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <span className="font-mono-tech text-[11px] text-[#C4ABE4]">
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
                  <div className="font-mono-tech text-[10px] text-[#C4ABE4]">
                    {rel.statusLabel} · {rel.industry}
                  </div>
                  <h3 className="mt-2 font-display text-lg font-semibold text-[#FFFFFF]">
                    {rel.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#A89DC2]">{rel.summary}</p>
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
