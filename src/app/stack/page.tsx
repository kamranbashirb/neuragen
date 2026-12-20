import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  AudioWaveform,
  BarChart3,
  BrainCircuit,
  Code2,
  Layers,
  ScanEye,
} from "lucide-react";
import { EclipseBackdrop } from "@/components/EclipseBackdrop";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { JsonLd, breadcrumbSchema } from "@/components/JsonLd";
import { HeroContentParallax } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Studio Stack — Tools & Technologies Behind NeuraGen",
  description:
    "Explore the production software, AI frameworks, computer vision annotation tools, BI analytics stack, and game audio middleware (Wwise, FMOD, Next.js) used at NeuraGen.",
  alternates: { canonical: "/stack" },
};

const STACK_GROUPS = [
  {
    division: "Web & Software Engineering",
    icon: Code2,
    href: "/services/web-development",
    summary: "Strongly typed, accessible full-stack web and SaaS infrastructure.",
    tools: [
      { name: "Next.js (App Router)", role: "SSR, static generation & edge routing" },
      { name: "React 19 & TypeScript", role: "Strict component & API contracts" },
      { name: "Tailwind CSS & Framer Motion", role: "Tokenized UI & reduced-motion craft" },
      { name: "Node.js / FastAPI", role: "REST/webhook orchestration & workers" },
      { name: "PostgreSQL & Supabase", role: "Relational storage & row-level isolation" },
      { name: "Vercel & Docker", role: "Zero-downtime deployment & CI checks" },
    ],
  },
  {
    division: "AI & Machine Learning",
    icon: BrainCircuit,
    href: "/services/ai-development",
    summary: "Grounded retrieval, structured tool calling, and evaluation harnesses.",
    tools: [
      { name: "Foundation & Multimodal LLMs", role: "Reasoning, tool use & streaming UX" },
      { name: "Python & PyTorch", role: "Custom inference & model fine-tuning" },
      { name: "pgvector / Hybrid BM25", role: "Permission-scoped semantic retrieval" },
      { name: "JSON Schema / Zod", role: "Deterministic structured tool outputs" },
      { name: "Golden Eval Suites", role: "Regression checks for citation accuracy" },
      { name: "Langfuse / Telemetry", role: "Latency, token cost & guardrail logging" },
    ],
  },
  {
    division: "Data & Computer Vision",
    icon: ScanEye,
    href: "/services/data-annotation",
    summary: "High-precision labeling pipelines and automated schema QA.",
    tools: [
      { name: "CVAT & Label Studio", role: "Bounding box, polygon & video tracking" },
      { name: "COCO JSON & YOLO TXT", role: "Standardized object detection manifests" },
      { name: "OpenCV & FFmpeg", role: "Frame extraction, blur & brightness checks" },
      { name: "Custom IoU Validators", role: "Automated overlap & padding QA scripts" },
      { name: "OCR & NER Pipelines", role: "Document span & entity ground truth" },
      { name: "Split Hygiene Audits", role: "Near-duplicate & leakage prevention" },
    ],
  },
  {
    division: "Sound & Interactive Audio",
    icon: AudioWaveform,
    href: "/services/game-audio",
    summary: "Original synthesis, spatial mixing, and real-time game middleware.",
    tools: [
      { name: "Audiokinetic Wwise", role: "RTPC curves, switches, states & SoundBanks" },
      { name: "FMOD Studio", role: "Adaptive stems, snapshots & parameter logic" },
      { name: "Reaper & Ableton Live", role: "Foley editing, synthesis & stem mastering" },
      { name: "Unreal Engine 5 & Unity", role: "Trigger wiring, occlusion & spatial zones" },
      { name: "Web Audio API", role: "Procedural browser sound & interactive demos" },
      { name: "LUFS Loudness Meters", role: "-23 LUFS game & -14 LUFS web calibration" },
    ],
  },
  {
    division: "Business Intelligence & Analytics",
    icon: BarChart3,
    href: "/services/business-intelligence",
    summary: "Canonical KPI modeling and executive decision cockpits.",
    tools: [
      { name: "SQL & dbt", role: "Clean metric transformations & lineage" },
      { name: "Power BI & Looker", role: "Enterprise BI dashboards & scheduled sync" },
      { name: "Apache Superset", role: "Open-source self-hosted analytics" },
      { name: "Custom React + SVG Charts", role: "Embedded SaaS telemetry & cohort views" },
      { name: "Pandas & DuckDB", role: "Fast exploratory cohort & CSV audits" },
      { name: "CSV / Webhook Exports", role: "Automated reporting snapshots" },
    ],
  },
  {
    division: "UI/UX & Product Design",
    icon: Layers,
    href: "/services/ui-ux-design",
    summary: "Design systems that translate cleanly from Figma to code tokens.",
    tools: [
      { name: "Figma", role: "Wireframes, auto-layout & interactive flows" },
      { name: "Design Tokens", role: "Shared color, elevation & type scales" },
      { name: "WCAG 2.2 AA Audits", role: "Contrast, focus rings & keyboard navigation" },
      { name: "GSAP & ScrollTrigger", role: "Purposeful editorial motion choreography" },
      { name: "Storybook / Component Labs", role: "Isolated state & breakpoint QA" },
      { name: "Usability Walkthroughs", role: "Task-completion friction reviews" },
    ],
  },
];

export default function StudioStackPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Studio Stack", path: "/stack" },
        ])}
      />

      <section className="relative overflow-hidden pb-16 pt-36 sm:pt-44">
        <EclipseBackdrop variant="division" />
        <HeroContentParallax className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
          <span className="font-mono-tech text-[11px] text-[#E5E5EA]">
            STUDIO STACK &amp; TOOLING
          </span>
          <h1 className="text-hero mt-4 max-w-4xl text-[#FFFFFF]">
            The Tools Behind{" "}
            <span className="text-luminous">Six Disciplines.</span>
          </h1>
          <p className="text-body-lg mt-6 max-w-2xl text-[#A1A1A6]">
            From Next.js and PyTorch to CVAT, Wwise, FMOD, and dbt—every tool in
            our stack is chosen for reliability, clean handoff, and long-term
            maintainability.
          </p>
        </HeroContentParallax>
      </section>

      <section className="border-t border-[rgba(255,255,255,0.12)] bg-[#000000] py-16">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-6 px-5 sm:px-8 lg:grid-cols-2">
          {STACK_GROUPS.map((group) => {
            const Icon = group.icon;
            return (
              <div
                key={group.division}
                className="glass-surface flex flex-col justify-between rounded-2xl p-6 sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/30 bg-[#1D1D1F] text-[#E5E5EA]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <h2 className="font-display text-xl font-semibold text-[#FFFFFF]">
                          {group.division}
                        </h2>
                        <p className="text-xs text-[#A1A1A6]">{group.summary}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {group.tools.map((tool) => (
                      <div
                        key={tool.name}
                        className="rounded-xl border border-[rgba(255,255,255,0.12)] bg-[#0D0D0E]/90 p-3.5"
                      >
                        <div className="font-display text-sm font-semibold text-[#F5F5F7]">
                          {tool.name}
                        </div>
                        <div className="mt-1 text-xs text-[#A1A1A6]">
                          {tool.role}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 border-t border-[rgba(255,255,255,0.1)] pt-4">
                  <Link
                    href={group.href}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E5E5EA] hover:text-[#F5F5F7]"
                  >
                    Explore {group.division} services{" "}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
