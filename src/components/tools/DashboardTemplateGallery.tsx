"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Code2,
  Download,
  Sparkles,
} from "lucide-react";
import { BiDashboardLab } from "@/components/labs/BiDashboardLab";
import { trackEvent } from "@/lib/analytics";

interface DashboardTemplate {
  id: string;
  title: string;
  badge: string;
  flagship?: boolean;
  summary: string;
  compatible: string[];
  metrics: string[];
  downloadPath: string;
  fileName: string;
  sqlPreview: string;
}

const TEMPLATES: DashboardTemplate[] = [
  {
    id: "meridian",
    title: "Meridian Executive BI & Revenue Cockpit",
    badge: "FLAGSHIP TEMPLATE",
    flagship: true,
    summary:
      "Multi-horizon (30D/90D/12M) executive cockpit uniting net revenue, pipeline velocity, cohort retention, and channel attribution in one canonical KPI schema.",
    compatible: ["Power BI", "Looker", "Superset", "Next.js + SVG"],
    metrics: ["Net MRR / Revenue", "Pipeline Velocity (Days)", "Cohort Retention %", "Channel Attribution"],
    downloadPath: "/templates/meridian-executive-cockpit.json",
    fileName: "meridian-executive-cockpit.json",
    sqlPreview:
      "SELECT DATE_TRUNC('week', event_date) AS period, channel, cohort, SUM(revenue_usd) AS revenue_usd FROM rev_daily_facts GROUP BY 1, 2, 3;",
  },
  {
    id: "saas-nrr",
    title: "SaaS Cohort Retention & NRR Scorecard",
    badge: "SUBSCRIPTION ANALYTICS",
    summary:
      "Track Net Revenue Retention (NRR), Gross Retention (GRR), expansion MRR, and cohort decay curves with clean SQL definitions.",
    compatible: ["dbt + Postgres", "Metabase", "Looker", "Power BI"],
    metrics: ["NRR %", "GRR %", "Expansion MRR", "Logo Churn"],
    downloadPath: "/templates/saas-cohort-nrr.json",
    fileName: "saas-cohort-nrr.json",
    sqlPreview:
      "SELECT cohort_month, month_number, ROUND(SUM(mrr) * 100.0 / MAX(cohort_start_mrr), 1) AS nrr_pct FROM cohort_mrr_matrix GROUP BY 1, 2;",
  },
  {
    id: "ai-unit-econ",
    title: "AI Copilot Usage & Token Unit-Economics",
    badge: "LLM OBSERVABILITY",
    summary:
      "Monitor cost per cited answer, p95 time-to-first-token, grounded refusal rates, and human action-gate approvals across model tiers.",
    compatible: ["Langfuse / SQL", "Superset", "Grafana", "Next.js"],
    metrics: ["Cost / Cited Query", "p95 TTFT (ms)", "Citation Rate %", "Action Gate Approval %"],
    downloadPath: "/templates/ai-copilot-unit-economics.json",
    fileName: "ai-copilot-unit-economics.json",
    sqlPreview:
      "SELECT DATE_TRUNC('day', created_at) AS day, model_id, COUNT(*) AS requests, SUM(total_cost_usd) AS spend_usd FROM llm_telemetry GROUP BY 1, 2;",
  },
  {
    id: "revops-funnel",
    title: "Pipeline Velocity & RevOps Funnel",
    badge: "REVENUE OPERATIONS",
    summary:
      "Expose stage bottlenecks, median deal cycle days, and stage-weighted pipeline attribution across inbound and outbound channels.",
    compatible: ["HubSpot / Salesforce", "Power BI", "Looker"],
    metrics: ["SQL-to-Win %", "Weighted Pipeline", "Days in Stage", "Owner Segment"],
    downloadPath: "/templates/revops-pipeline-velocity.json",
    fileName: "revops-pipeline-velocity.json",
    sqlPreview:
      "SELECT owner_segment, stage, COUNT(*) AS deals, AVG(EXTRACT(DAY FROM NOW() - stage_entered_at)) AS avg_days FROM crm_opportunities GROUP BY 1, 2;",
  },
];

export function DashboardTemplateGallery({
  showEmbeddedMeridian = true,
}: {
  showEmbeddedMeridian?: boolean;
}) {
  const [inspectId, setInspectId] = useState<string>("meridian");

  const inspected = TEMPLATES.find((t) => t.id === inspectId) ?? TEMPLATES[0];

  const handleDownload = (tpl: DashboardTemplate) => {
    trackEvent("resource_download", { resource: `template_${tpl.id}` });
    const a = document.createElement("a");
    a.href = tpl.downloadPath;
    a.download = tpl.fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="space-y-10">
      {/* Flagship Live Meridian Cockpit Preview */}
      {showEmbeddedMeridian && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C4ABE4]/40 bg-[#26164A] px-3.5 py-1 font-mono-tech text-[10.5px] text-[#EDE5FA]">
              <Sparkles className="h-3.5 w-3.5 text-[#C4ABE4]" />
              FLAGSHIP TEMPLATE · INTERACTIVE MERIDIAN COCKPIT
            </div>
            <button
              type="button"
              onClick={() => handleDownload(TEMPLATES[0])}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#8B5CF6] via-[#C4ABE4] to-[#EDE5FA] px-5 py-2 text-xs font-semibold text-[#030108] transition hover:brightness-110"
            >
              <Download className="h-3.5 w-3.5" />
              Download Meridian Schema (JSON + SQL)
            </button>
          </div>

          <BiDashboardLab />
        </div>
      )}

      {/* Template Cards Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {TEMPLATES.map((tpl) => {
          const isInspected = tpl.id === inspectId;
          return (
            <div
              key={tpl.id}
              className={`glass-surface flex flex-col justify-between rounded-2xl p-6 transition ${
                tpl.flagship
                  ? "border-[#C4ABE4]/45"
                  : "border-[rgba(196,171,228,0.14)]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] text-[#C4ABE4]">
                    <BarChart3 className="h-3.5 w-3.5" />
                    {tpl.badge}
                  </span>
                  <span className="font-mono text-[10.5px] text-[#70648A]">
                    JSON + SQL Spec
                  </span>
                </div>

                <h3 className="mt-3 font-display text-xl font-semibold text-[#FFFFFF]">
                  {tpl.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A89DC2]">
                  {tpl.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {tpl.metrics.map((m) => (
                    <span
                      key={m}
                      className="inline-flex items-center gap-1 rounded-full border border-[rgba(196,171,228,0.15)] bg-[#060310] px-2.5 py-0.5 text-[11px] text-[#EDE5FA]"
                    >
                      <CheckCircle2 className="h-3 w-3 text-[#C4ABE4]" />
                      {m}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {tpl.compatible.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-md bg-[#0B061B] px-2 py-0.5 font-mono text-[10.5px] text-[#70648A]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[rgba(196,171,228,0.1)] pt-4">
                <button
                  type="button"
                  onClick={() => setInspectId(tpl.id)}
                  className={`inline-flex items-center gap-1.5 text-xs font-medium transition ${
                    isInspected
                      ? "text-emerald-300"
                      : "text-[#C4ABE4] hover:text-[#EDE5FA]"
                  }`}
                >
                  <Code2 className="h-3.5 w-3.5" />
                  {isInspected ? "Inspecting SQL Below" : "Preview SQL Query"}
                </button>

                <button
                  type="button"
                  onClick={() => handleDownload(tpl)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#C4ABE4]/40 bg-[#26164A] px-4 py-1.5 text-xs font-semibold text-[#FFFFFF] transition hover:border-[#EDE5FA]"
                >
                  <Download className="h-3.5 w-3.5 text-[#C4ABE4]" />
                  Download JSON
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Inline SQL & Schema Inspector */}
      <div className="rounded-2xl border border-[rgba(196,171,228,0.18)] bg-[#030108] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="font-mono-tech text-[10px] text-[#C4ABE4]">
              SQL QUERY PREVIEW · {inspected.title.toUpperCase()}
            </span>
            <p className="mt-1 text-xs text-[#A89DC2]">
              Each JSON download includes canonical KPI formulas, dimensions, and base SQL transforms.
            </p>
          </div>
          <Link
            href={`/contact?service=${encodeURIComponent(
              "Dashboard Development"
            )}&brief=${encodeURIComponent(
              `Interested in customizing the "${inspected.title}" BI template for our data stack.`
            )}#quote-form`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C4ABE4] hover:text-[#EDE5FA]"
          >
            Customize this dashboard with NeuraGen <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <pre className="mt-4 overflow-x-auto rounded-xl border border-[rgba(196,171,228,0.12)] bg-[#090517] p-4 font-mono text-xs leading-relaxed text-[#EDE5FA]">
          {inspected.sqlPreview}
        </pre>
      </div>
    </div>
  );
}
