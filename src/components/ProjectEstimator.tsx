"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Calculator,
  Calendar,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { trackEvent } from "@/lib/analytics";

interface ProjectTypeOption {
  id: string;
  label: string;
  serviceOption: string;
  baseMin: number;
  baseMax: number;
  pilotDeliverable: string;
  buildDeliverable: string;
}

const PROJECT_TYPES: ProjectTypeOption[] = [
  {
    id: "ai",
    label: "AI Copilot / Agents / Automation",
    serviceOption: "AI Development",
    baseMin: 4500,
    baseMax: 18000,
    pilotDeliverable: "Grounded retrieval prototype + 30–50 sample eval set",
    buildDeliverable: "Production LLM pipeline, guardrails, API & review UI",
  },
  {
    id: "data",
    label: "Data Annotation & Computer Vision",
    serviceOption: "Data Annotation",
    baseMin: 2000,
    baseMax: 12000,
    pilotDeliverable: "200–500 frame calibration batch + taxonomy spec",
    buildDeliverable: "Full labeled dataset in COCO/YOLO + multi-stage QA audit",
  },
  {
    id: "saas",
    label: "Web Platform / Custom SaaS",
    serviceOption: "SaaS Development",
    baseMin: 6000,
    baseMax: 28000,
    pilotDeliverable: "Clickable architecture & core MVP user flow",
    buildDeliverable: "Full-stack Next.js/TypeScript app, auth, APIs & deployment",
  },
  {
    id: "uiux",
    label: "UI/UX & Product Design System",
    serviceOption: "UI/UX Design",
    baseMin: 3000,
    baseMax: 14000,
    pilotDeliverable: "Information architecture + key wireframe flows",
    buildDeliverable: "Design tokens, component library & developer handoff",
  },
  {
    id: "bi",
    label: "Business Intelligence & Dashboards",
    serviceOption: "Business Intelligence",
    baseMin: 3500,
    baseMax: 15000,
    pilotDeliverable: "KPI metric dictionary + executive dashboard mockup",
    buildDeliverable: "Automated ETL sync, cohort views & interactive reporting",
  },
  {
    id: "audio",
    label: "Game Audio / Sonic Branding / Wwise",
    serviceOption: "Game Audio",
    baseMin: 1800,
    baseMax: 9500,
    pilotDeliverable: "Sonic palette study + 8–10 signature cue prototypes",
    buildDeliverable: "Full SFX/music stems, Wwise/FMOD events & mastering",
  },
];

const TIMELINES = [
  { label: "Immediate (2–4 weeks)", mult: 1.15, cadence: "Sprint-focused calibration" },
  { label: "1–2 months", mult: 1.0, cadence: "Balanced pilot + build" },
  { label: "3–6 months", mult: 1.25, cadence: "Phased multi-milestone delivery" },
  { label: "Flexible / Advisory", mult: 0.85, cadence: "Scoped discovery & audit" },
] as const;

const BUDGETS = [
  "Under $5,000",
  "$5,000 – $15,000",
  "$15,000 – $35,000",
  "$35,000+",
  "Exploring / Need scoping",
] as const;

const SCALES = [
  { id: "pilot", label: "Calibration Pilot / MVP", mult: 0.65 },
  { id: "production", label: "Full Production Build", mult: 1.15 },
  { id: "multi", label: "Multi-Discipline System", mult: 1.55 },
] as const;

export function ProjectEstimator({
  onApplyToForm,
}: {
  onApplyToForm?: (prefill: {
    service: string;
    budget: string;
    timeline: string;
    brief: string;
  }) => void;
}) {
  const router = useRouter();
  const [selectedTypeId, setSelectedTypeId] = useState<string>(PROJECT_TYPES[0].id);
  const [timeline, setTimeline] = useState<string>(TIMELINES[1].label);
  const [budget, setBudget] = useState<string>(BUDGETS[1]);
  const [scaleId, setScaleId] = useState<string>(SCALES[0].id);
  const [applied, setApplied] = useState(false);

  const projectType = useMemo(
    () => PROJECT_TYPES.find((p) => p.id === selectedTypeId) ?? PROJECT_TYPES[0],
    [selectedTypeId]
  );
  const timelineObj = useMemo(
    () => TIMELINES.find((t) => t.label === timeline) ?? TIMELINES[1],
    [timeline]
  );
  const scaleObj = useMemo(
    () => SCALES.find((s) => s.id === scaleId) ?? SCALES[0],
    [scaleId]
  );

  const estimate = useMemo(() => {
    const rawMin = projectType.baseMin * scaleObj.mult * timelineObj.mult;
    const rawMax = projectType.baseMax * scaleObj.mult * timelineObj.mult;
    const roundTo500 = (n: number) => Math.max(1500, Math.round(n / 500) * 500);
    const low = roundTo500(rawMin);
    const high = Math.max(low + 1500, roundTo500(rawMax));
    return {
      low,
      high,
      recommendedScope:
        scaleObj.id === "pilot"
          ? projectType.pilotDeliverable
          : `${projectType.pilotDeliverable} → ${projectType.buildDeliverable}`,
    };
  }, [projectType, scaleObj, timelineObj]);

  const generatedBrief = useMemo(
    () =>
      `[Instant Estimator Scope]\n• Project Focus: ${projectType.label} (${projectType.serviceOption})\n• Engagement Scale: ${scaleObj.label}\n• Target Timeline: ${timeline}\n• Selected Budget Bracket: ${budget}\n• Indicative Studio Estimate: $${estimate.low.toLocaleString()} – $${estimate.high.toLocaleString()}\n• Recommended Deliverables: ${estimate.recommendedScope}\n\nAdditional context / goals: `,
    [budget, estimate, projectType, scaleObj.label, timeline]
  );

  const handleApply = () => {
    trackEvent("estimator_apply", {
      service: projectType.serviceOption,
      budget,
      timeline,
    });
    if (onApplyToForm) {
      onApplyToForm({
        service: projectType.serviceOption,
        budget,
        timeline,
        brief: generatedBrief,
      });
      setApplied(true);
      const target = document.getElementById("quote-form");
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
      window.setTimeout(() => setApplied(false), 2500);
      return;
    }

    const params = new URLSearchParams({
      service: projectType.serviceOption,
      budget,
      timeline,
      brief: generatedBrief,
    });
    router.push(`/contact?${params.toString()}#quote-form`);
  };

  return (
    <div
      id="estimator"
      className="glass-surface overflow-hidden rounded-2xl p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[rgba(196,171,228,0.12)] pb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C4ABE4]">
            <Calculator className="h-3.5 w-3.5" /> Project Estimator
          </span>
          <h2 className="mt-1.5 font-display text-2xl font-semibold text-[#FFFFFF]">
            Estimate Your Project Scope
          </h2>
        </div>
        <span className="rounded-full border border-[rgba(196,171,228,0.2)] bg-[#090517] px-3 py-1 text-xs text-[#A89DC2]">
          3 quick steps
        </span>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-7 lg:grid-cols-12">
        {/* Quiz Controls */}
        <div className="space-y-6 lg:col-span-7">
          <div>
            <div className="text-xs font-medium text-[#C4ABE4]">
              1. What are you building?
            </div>
            <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {PROJECT_TYPES.map((pt) => {
                const active = pt.id === selectedTypeId;
                return (
                  <button
                    key={pt.id}
                    type="button"
                    onClick={() => setSelectedTypeId(pt.id)}
                    className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition ${
                      active
                        ? "border-[#C4ABE4] bg-[#26164A] text-[#FFFFFF] shadow-[0_0_20px_-8px_rgba(196,171,228,0.5)]"
                        : "border-[rgba(196,171,228,0.14)] bg-[#060310] text-[#A89DC2] hover:text-[#FFFFFF]"
                    }`}
                  >
                    {pt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="text-xs font-medium text-[#C4ABE4]">
              2. Scope &amp; timeline
            </div>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {SCALES.map((sc) => (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => setScaleId(sc.id)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                    scaleId === sc.id
                      ? "border-[#C4ABE4] bg-[#8B5CF6]/20 text-[#FFFFFF]"
                      : "border-[rgba(196,171,228,0.14)] bg-[#060310] text-[#A89DC2] hover:text-[#FFFFFF]"
                  }`}
                >
                  {sc.label}
                </button>
              ))}
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {TIMELINES.map((tl) => (
                <button
                  key={tl.label}
                  type="button"
                  onClick={() => setTimeline(tl.label)}
                  className={`rounded-lg border px-3 py-1.5 text-xs transition ${
                    timeline === tl.label
                      ? "border-[#EDE5FA]/60 bg-[#120A27] text-[#EDE5FA]"
                      : "border-[rgba(196,171,228,0.12)] bg-[#030108] text-[#A89DC2] hover:text-[#FFFFFF]"
                  }`}
                >
                  {tl.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="text-xs font-medium text-[#C4ABE4]">
              3. Budget range
            </div>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {BUDGETS.map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => setBudget(b)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                    budget === b
                      ? "border-emerald-400/55 bg-emerald-950/35 text-emerald-200"
                      : "border-[rgba(196,171,228,0.14)] bg-[#060310] text-[#A89DC2] hover:text-[#FFFFFF]"
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Live Output Summary Card */}
        <div className="flex flex-col justify-between rounded-2xl border border-[rgba(196,171,228,0.2)] bg-[#030108] p-5 sm:p-6 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#C4ABE4]">
                Estimated investment
              </span>
              <Sparkles className="h-4 w-4 text-[#C4ABE4]" />
            </div>

            <div className="mt-3 font-display text-3xl font-semibold text-[#FFFFFF]">
              ${estimate.low.toLocaleString()} – ${estimate.high.toLocaleString()}
            </div>
            <p className="mt-1 text-xs text-[#70648A]">
              Starting range for {scaleObj.label} · {timelineObj.cadence}
            </p>

            <div className="mt-5 space-y-2.5 border-t border-[rgba(196,171,228,0.12)] pt-4 text-xs">
              <div className="flex items-start gap-2 text-[#EDE5FA]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C4ABE4]" />
                <span>
                  <strong className="text-[#FFFFFF]">Matched Service:</strong>{" "}
                  {projectType.serviceOption}
                </span>
              </div>
              <div className="flex items-start gap-2 text-[#A89DC2]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C4ABE4]" />
                <span>
                  <strong className="text-[#FFFFFF]">Recommended Scope:</strong>{" "}
                  {estimate.recommendedScope}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-2.5">
            <button
              type="button"
              onClick={handleApply}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#8B5CF6] via-[#C4ABE4] to-[#EDE5FA] px-5 py-3 text-sm font-semibold text-[#030108] shadow-[0_0_28px_-8px_rgba(196,171,228,0.75)] transition hover:brightness-110"
            >
              {applied ? (
                <>
                  <CheckCircle2 className="h-4 w-4" /> Quote Form Pre-Filled!
                </>
              ) : (
                <>
                  Pre-Fill Quote Form <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>

            <a
              href={SITE_CONFIG.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-full border border-[rgba(196,171,228,0.22)] bg-[#0B061B] px-5 py-2.5 text-xs font-medium text-[#EDE5FA] transition hover:border-[#C4ABE4]/55 hover:text-[#FFFFFF]"
            >
              <Calendar className="h-3.5 w-3.5 text-[#C4ABE4]" />
              Or Book a 20-Min Discovery Call (Cal.com)
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
