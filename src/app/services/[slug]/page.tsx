import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";
import { EclipseBackdrop } from "@/components/EclipseBackdrop";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { JsonLd, breadcrumbSchema } from "@/components/JsonLd";
import { BoxVisualAccent, AccentVariant } from "@/components/BoxVisualAccent";
import { ImageMaskReveal, Reveal } from "@/components/MotionPrimitives";
import { ParallaxContainer } from "@/components/ParallaxEffects";
import { ServiceFaqAccordion } from "@/components/ServiceFaqAccordion";
import { DecodeEyebrow } from "@/components/TextEffects";

const DIVISION_BOX_ACCENTS: Record<string, AccentVariant[]> = {
  "ai-ml": ["neural-arc", "ribbon", "particle-wave", "glass-tile"],
  "data-cv": ["vision-grid", "particle-wave", "ribbon", "glass-tile"],
  "web-software": ["glass-tile", "ribbon", "neural-arc", "particle-wave"],
  "ui-ux": ["glass-tile", "ribbon", "particle-wave", "neural-arc"],
  "bi-analytics": ["particle-wave", "ribbon", "glass-tile", "neural-arc"],
  "sound-audio": ["audio-rings", "ribbon", "particle-wave", "glass-tile"],
};

const DIVISION_HERO_IMAGES: Record<string, { src: string; alt: string }> = {
  "ai-ml": {
    src: "/images/ai-neural-core.jpg",
    alt: "Crystalline neural network architecture visual",
  },
  "data-cv": {
    src: "/images/data-cv-spatial.jpg",
    alt: "Structured spatial annotation and multi-modal dataset architecture",
  },
  "web-software": {
    src: "/images/real-dev-coding.jpg",
    alt: "Software engineer typing production code on dark laptop",
  },
  "ui-ux": {
    src: "/images/real-uiux-workspace.jpg",
    alt: "Product designer desk with interface wireframes and stylus",
  },
  "bi-analytics": {
    src: "/images/bi-telemetry-prism.jpg",
    alt: "Glowing analytical telemetry prisms and trend waves",
  },
  "sound-audio": {
    src: "/images/real-sound-studio.jpg",
    alt: "Sound designer working at acoustic studio desk with monitors",
  },
};

const SERVICE_HERO_IMAGES: Record<string, { src: string; alt: string }> = {
  // Division 01: AI & Machine Learning
  "ai-development": {
    src: "/images/ai-neural-core.jpg",
    alt: "Crystalline neural network architecture for custom AI model engineering",
  },
  "ai-automation": {
    src: "/images/enterprise-agentic-orb.jpg",
    alt: "Autonomous multi-step AI automation workflows and orchestration nodes",
  },
  "ai-integration": {
    src: "/images/real-dev-coding.jpg",
    alt: "Engineer integrating production AI models and APIs into software systems",
  },
  "ai-agents": {
    src: "/images/enterprise-agentic-orb.jpg",
    alt: "Autonomous agent reasoning graph and enterprise tool orchestration",
  },
  "ai-consulting": {
    src: "/images/real-engineers-review.jpg",
    alt: "Principal AI architects reviewing system strategy and evaluation plans",
  },
  "ai-training": {
    src: "/images/real-ai-workshop.jpg",
    alt: "Executive AI engineering workshop and live technical enablement session",
  },
  // Division 02: Data & Computer Vision
  "data-annotation": {
    src: "/images/real-engineers-review.jpg",
    alt: "Data specialists reviewing structured dataset annotation quality",
  },
  "data-labeling": {
    src: "/images/data-cv-spatial.jpg",
    alt: "High-precision multi-modal dataset labeling and taxonomy geometry",
  },
  "data-curation": {
    src: "/images/real-team-office.jpg",
    alt: "Data engineering team auditing and curating benchmark training corpora",
  },
  "computer-vision": {
    src: "/images/real-data-vision-lab.jpg",
    alt: "Computer vision optical camera lenses and depth calibration workbench",
  },
  "image-annotation": {
    src: "/images/data-cv-spatial.jpg",
    alt: "Spatial segmentation and object detection mask geometry for vision datasets",
  },
  "video-annotation": {
    src: "/images/real-video-tracking.jpg",
    alt: "Video analysis workstation displaying frame-by-frame object tracking timelines",
  },
  "text-annotation": {
    src: "/images/real-text-nlp.jpg",
    alt: "Computational linguistics workstation with NLP entity and clause annotation",
  },
  "data-quality-assurance": {
    src: "/images/real-engineers-review.jpg",
    alt: "Quality engineers auditing dataset labels and inter-annotator agreement",
  },
  // Division 03: Web & Software Engineering
  "web-development": {
    src: "/images/real-dev-coding.jpg",
    alt: "Full-stack engineer developing modern web application interfaces",
  },
  "saas-development": {
    src: "/images/software-saas-mesh.jpg",
    alt: "Modular multi-tenant cloud SaaS software platform architecture",
  },
  "custom-software-development": {
    src: "/images/real-dev-coding.jpg",
    alt: "Software architect engineering custom mission-critical application systems",
  },
  "api-integration": {
    src: "/images/software-saas-mesh.jpg",
    alt: "Connected microservice API gateway and distributed data pipeline mesh",
  },
  // Division 04: UI/UX & Digital Product Design
  "ui-ux-design": {
    src: "/images/real-uiux-workspace.jpg",
    alt: "Product designer desk with interface wireframes, grids, and stylus",
  },
  "product-design": {
    src: "/images/uiux-design-craft.jpg",
    alt: "Layered digital product design system tokens and interface surfaces",
  },
  // Division 05: Business Intelligence & Analytics
  "business-intelligence": {
    src: "/images/real-bi-workstation.jpg",
    alt: "Executive analytics workstation displaying clean KPI cards and trend charts",
  },
  "data-analytics": {
    src: "/images/bi-telemetry-prism.jpg",
    alt: "Analytical telemetry waves and multi-dimensional signal modeling",
  },
  "dashboard-development": {
    src: "/images/real-bi-workstation.jpg",
    alt: "Minimalist widescreen executive dashboard displaying real-time metric trends",
  },
  // Division 06: Sound & Audio Engineering
  "game-audio": {
    src: "/images/real-sound-studio.jpg",
    alt: "Sound designer mixing interactive game audio at studio control desk",
  },
  "ui-ux-sound-design": {
    src: "/images/audio-sonic-waves.jpg",
    alt: "Precision acoustic waveforms and tactile UI interaction sound curves",
  },
  "ai-technology-sound-design": {
    src: "/images/audio-sonic-waves.jpg",
    alt: "Harmonic sound design waveforms for intelligent hardware and AI systems",
  },
  "audio-implementation": {
    src: "/images/real-sound-studio.jpg",
    alt: "Spatial audio mixing console and real-time engine middleware workstation",
  },
  "sonic-branding": {
    src: "/images/real-sonic-studio.jpg",
    alt: "Minimalist scoring and sonic branding studio with 88-key master keyboard",
  },
};
import { AiWorkflowLab } from "@/components/labs/AiWorkflowLab";
import { AnnotationStudioLab } from "@/components/labs/AnnotationStudioLab";
import { AudioLaboratory } from "@/components/labs/AudioLaboratory";
import { BiDashboardLab } from "@/components/labs/BiDashboardLab";
import { DesignSystemLab } from "@/components/labs/DesignSystemLab";
import { EchoesAdaptiveAudioLab } from "@/components/labs/EchoesAdaptiveAudioLab";
import { HeliosCopilotDemo } from "@/components/labs/HeliosCopilotDemo";
import {
  ALL_SERVICES,
  getServiceBySlug,
  getServicesByDivision,
} from "@/data/services";
import { SITE_CONFIG } from "@/data/site";
import { getIndustryBySlug } from "@/data/solutions-industries";
import { getCaseStudyBySlug } from "@/data/work";

export function generateStaticParams() {
  return ALL_SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };

  return {
    title: service.seoTitle,
    description: service.seoDescription,
    keywords: service.keywords,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: service.seoTitle,
      description: service.seoDescription,
      url: `${SITE_CONFIG.url}/services/${service.slug}`,
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const siblingServices = getServicesByDivision(service.divisionId);
  const relatedWork = service.relatedWorkSlugs
    .map((wSlug) => getCaseStudyBySlug(wSlug))
    .filter((w): w is NonNullable<typeof w> => Boolean(w));
  const targetIndustries = service.targetIndustrySlugs
    .map((iSlug) => getIndustryBySlug(iSlug))
    .filter((i): i is NonNullable<typeof i> => Boolean(i));

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.divisionName,
    description: service.seoDescription,
    provider: {
      "@type": "Organization",
      name: SITE_CONFIG.legalName,
      url: SITE_CONFIG.url,
    },
    url: `${SITE_CONFIG.url}/services/${service.slug}`,
  };

  return (
    <>
      <JsonLd data={serviceJsonLd} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.title, path: `/services/${service.slug}` },
        ])}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden pb-20 pt-32 sm:pt-40">
        <EclipseBackdrop
          variant={service.divisionId === "ai-ml" ? "division" : "compact"}
        />

        <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#A89DC2]">
            <Link href="/" className="hover:text-[#FFFFFF]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#70648A]" />
            <Link href="/services" className="hover:text-[#FFFFFF]">
              Services
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#70648A]" />
            <span className="text-[#C4ABE4]">{service.title}</span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <DecodeEyebrow text={service.eyebrow} />
              <h1 className="text-service mt-4 max-w-4xl text-[var(--text-white)] sm:text-[clamp(2.4rem,4.4vw,3.9rem)]">
                {service.heroHeadline}
              </h1>
              <p className="text-body-lg mt-6 max-w-2xl text-[var(--text-secondary)]">
                {service.heroSubheadline}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  href={`/contact?service=${encodeURIComponent(service.contactServiceValue)}`}
                  className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[var(--blue-electric)] via-[var(--blue-primary)] to-[var(--blue-light)] px-7 py-3.5 text-[15px] font-semibold text-[#030108] shadow-[0_0_36px_-8px_var(--blue-primary)] transition hover:brightness-110"
                >
                  <span>{service.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/work"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--surface)]/75 px-6 py-3.5 text-[14.5px] font-medium text-[var(--text-white)] transition hover:border-[var(--blue-primary)]/55"
                >
                  View Demonstrations
                </Link>
              </div>
            </div>

            <ParallaxContainer speed={-24} className="lg:col-span-5">
              <ImageMaskReveal>
                <div className="relative aspect-[16/10] overflow-hidden rounded-[22px] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] shadow-[0_26px_70px_-20px_rgba(0,0,0,0.85)]">
                  <Image
                    src={
                      (
                        SERVICE_HERO_IMAGES[service.slug] ??
                        DIVISION_HERO_IMAGES[service.divisionId] ??
                        DIVISION_HERO_IMAGES["ai-ml"]
                      ).src
                    }
                    alt={
                      (
                        SERVICE_HERO_IMAGES[service.slug] ??
                        DIVISION_HERO_IMAGES[service.divisionId] ??
                        DIVISION_HERO_IMAGES["ai-ml"]
                      ).alt
                    }
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                    priority
                  />
                </div>
              </ImageMaskReveal>
            </ParallaxContainer>
          </div>
        </div>
      </section>

      {/* Division Sibling Pills */}
      <section className="border-y border-[rgba(196,171,228,0.12)] bg-[#090517] py-4">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-2 px-5 sm:px-8">
          <span className="mr-2 font-mono-tech text-[10.5px] text-[#70648A]">
            {service.divisionName}:
          </span>
          {siblingServices.map((sib) => {
            const active = sib.slug === service.slug;
            return (
              <Link
                key={sib.slug}
                href={`/services/${sib.slug}`}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                  active
                    ? "border border-[#C4ABE4]/50 bg-[#8B5CF6]/20 text-[#FFFFFF]"
                    : "border border-[rgba(196,171,228,0.12)] bg-[#120A27]/60 text-[#A89DC2] hover:text-[#FFFFFF]"
                }`}
              >
                {sib.title}
              </Link>
            );
          })}
        </div>
      </section>

      {/* Business Problem Section (Crisp Apple-White Editorial Contrast) */}
      <section className="apple-light-section py-20">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <span className="font-mono-tech text-[11px] font-medium text-[var(--light-accent)]">
              THE CHALLENGE
            </span>
            <h2 className="mt-3 font-display text-2xl font-semibold text-[var(--light-text)] sm:text-3xl">
              {service.businessProblem.heading}
            </h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-[var(--light-text-secondary)]">
              {service.businessProblem.summary}
            </p>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="apple-card rounded-2xl p-6 sm:p-7">
              <div className="font-mono-tech text-[11px] text-[var(--light-muted)]">
                COMMON OPERATIONAL BOTTLENECKS WE SOLVE
              </div>
              <ul className="mt-5 space-y-4">
                {service.businessProblem.painPoints.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[var(--light-accent)]" />
                    <span className="text-[15px] leading-relaxed text-[var(--light-text)]">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Interactive Division Lab */}
      {service.interactiveModule && (
        <section className="border-t border-[rgba(196,171,228,0.1)] bg-[#060310] py-16">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <Reveal>
              {service.interactiveModule === "ai" && (
                <div className="space-y-8">
                  <HeliosCopilotDemo />
                  <AiWorkflowLab />
                </div>
              )}
              {service.interactiveModule === "annotation" && <AnnotationStudioLab defaultMode="draw" />}
              {service.interactiveModule === "bi" && <BiDashboardLab />}
              {service.interactiveModule === "audio" && (
                <div className="space-y-8">
                  <EchoesAdaptiveAudioLab />
                  <AudioLaboratory />
                </div>
              )}
              {(service.interactiveModule === "uiux" ||
                service.interactiveModule === "product") && <DesignSystemLab />}
            </Reveal>
          </div>
        </section>
      )}

      {/* Deliverables Grid */}
      <section className="border-t border-[rgba(196,171,228,0.1)] bg-[#030108] py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <Reveal>
            <span className="font-mono-tech text-[11px] text-[#C4ABE4]">
              DELIVERABLES & SCOPE
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold text-[#FFFFFF]">
              {service.deliverablesHeading}
            </h2>
          </Reveal>

          <div
            className={`mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 ${
              service.deliverables.length === 4 ? "lg:grid-cols-2" : "lg:grid-cols-3"
            }`}
          >
            {service.deliverables.map((item, idx) => {
              const accents =
                DIVISION_BOX_ACCENTS[service.divisionId] ?? DIVISION_BOX_ACCENTS["ai-ml"];
              const accent = accents[idx % accents.length];
              return (
                <Reveal key={item.title} delay={idx * 0.05} className="h-full">
                  <div className="glass-card relative h-full overflow-hidden rounded-[20px] p-6 sm:p-7">
                    {/* Right-side seamlessly blended dark-glass / wave accent */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute right-0 top-0 h-32 w-56 opacity-75"
                      style={{
                        maskImage:
                          "radial-gradient(ellipse at top right, rgba(0,0,0,0.95) 20%, transparent 78%)",
                        WebkitMaskImage:
                          "radial-gradient(ellipse at top right, rgba(0,0,0,0.95) 20%, transparent 78%)",
                      }}
                    >
                      <BoxVisualAccent variant={accent} className="h-full w-full" />
                    </div>

                    <div className="relative z-10 max-w-[86%]">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--blue-primary)]/30 bg-[var(--surface)] text-[var(--blue-primary)]">
                        <CheckCircle2 className="h-4 w-4" />
                      </span>
                      <h3 className="mt-5 font-display text-lg font-semibold text-[var(--text-white)]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Use Cases & Target Industries */}
      <section className="border-t border-[rgba(196,171,228,0.1)] bg-[#060310] py-20">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <span className="font-mono-tech text-[11px] text-[#C4ABE4]">
                PRACTICAL USE CASES
              </span>
              <h2 className="mt-3 font-display text-2xl font-semibold text-[#FFFFFF] sm:text-3xl">
                Where This Capability Delivers Impact
              </h2>
            </Reveal>
            <div className="mt-6 space-y-4">
              {service.useCases.map((uc, idx) => (
                <Reveal key={uc.title} delay={idx * 0.06}>
                  <div className="rounded-2xl border border-[rgba(196,171,228,0.13)] bg-[#0B061B]/85 p-5">
                    <h3 className="font-display text-lg font-semibold text-[#FFFFFF]">
                      {uc.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#A89DC2]">
                      {uc.detail}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <Reveal>
              <span className="font-mono-tech text-[11px] text-[#C4ABE4]">
                TARGET INDUSTRIES
              </span>
              <h2 className="mt-3 font-display text-2xl font-semibold text-[#FFFFFF]">
                Industries Served
              </h2>
            </Reveal>
            <div className="mt-6 grid grid-cols-1 gap-3">
              {targetIndustries.map((ind, idx) => (
                <Reveal key={ind.slug} delay={idx * 0.05}>
                  <Link
                    href={`/industries/${ind.slug}`}
                    className="group flex items-center justify-between rounded-xl border border-[rgba(196,171,228,0.13)] bg-[#0B061B]/85 px-5 py-4 transition hover:border-[#C4ABE4]/40"
                  >
                    <div>
                      <div className="font-display text-[15px] font-semibold text-[#FFFFFF] group-hover:text-[#EDE5FA]">
                        {ind.name}
                      </div>
                      <div className="mt-0.5 text-xs text-[#A89DC2]">
                        {ind.headline}
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#C4ABE4]" />
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="border-t border-[rgba(196,171,228,0.1)] bg-[#030108] py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <Reveal>
            <span className="font-mono-tech text-[11px] text-[#C4ABE4]">
              DELIVERY WORKFLOW
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold text-[#FFFFFF]">
              How We Execute {service.title}
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {service.process.map((step, i) => (
              <Reveal key={step.phase} delay={i * 0.06} className="h-full">
                <div className="h-full rounded-2xl border border-[rgba(196,171,228,0.13)] bg-[#0B061B]/80 p-6">
                  <span className="font-mono-tech text-xs text-[#C4ABE4]">
                    STEP {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-[#FFFFFF]">
                    {step.phase}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A89DC2]">
                    {step.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Related Project Demonstrations */}
      {relatedWork.length > 0 && (
        <section className="border-t border-[rgba(196,171,228,0.1)] bg-[#060310] py-20">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="font-mono-tech text-[11px] text-[#C4ABE4]">
                  CONCEPTUAL DEMONSTRATIONS
                </span>
                <h2 className="mt-3 font-display text-3xl font-semibold text-[#FFFFFF]">
                  Related Architecture & Prototypes
                </h2>
              </div>
              <Link
                href="/work"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#C4ABE4]"
              >
                All Demonstrations <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              {relatedWork.map((proj) => (
                <Link
                  key={proj.slug}
                  href={`/work/${proj.slug}`}
                  className="glass-card rounded-2xl p-6"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono-tech text-[#C4ABE4]">
                      {proj.industry}
                    </span>
                    <span className="text-[#70648A]">{proj.statusLabel}</span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-semibold text-[#FFFFFF]">
                    {proj.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#A89DC2]">{proj.summary}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQs */}
      <section className="border-t border-[rgba(196,171,228,0.1)] bg-[#030108] py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="mx-auto max-w-3xl">
            <span className="font-mono-tech text-[11px] text-[#C4ABE4]">
              FREQUENTLY ASKED QUESTIONS
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold text-[#FFFFFF]">
              Common Questions About {service.title}
            </h2>
            <div className="mt-8">
              <ServiceFaqAccordion faqs={service.faqs} />
            </div>
          </div>
        </div>
      </section>

      <FinalCtaSection
        headline={`Ready to scope ${service.title}?`}
        copy="Share your goals, timeline, and technical requirements. We will recommend a clear, practical execution plan."
        primaryLabel={service.ctaLabel}
        primaryHref={`/contact?service=${encodeURIComponent(service.contactServiceValue)}`}
      />
    </>
  );
}
