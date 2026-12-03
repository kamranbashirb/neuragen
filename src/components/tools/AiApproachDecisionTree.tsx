"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Database,
  GitBranch,
  RotateCcw,
  Sliders,
  Workflow,
} from "lucide-react";

type ApproachId = "plain-automation" | "rag" | "fine-tuning" | "agents";

interface QuestionNode {
  id: string;
  step: string;
  question: string;
  hint: string;
  options: {
    label: string;
    detail: string;
    next?: string;
    result?: ApproachId;
  }[];
}

const QUESTIONS: Record<string, QuestionNode> = {
  q1: {
    id: "q1",
    step: "Step 1 · Your inputs",
    question: "Are your inputs structured & predictable, or free-form?",
    hint: "For example: fixed spreadsheets and forms vs. PDFs, emails, images, and customer messages.",
    options: [
      {
        label: "Structured & rule-based (APIs, CSVs, fixed forms)",
        detail: "Clear if/then logic without language ambiguity",
        result: "plain-automation",
      },
      {
        label: "Unstructured or natural language (docs, tickets, PDFs)",
        detail: "Requires semantic understanding or extraction",
        next: "q2",
      },
    ],
  },
  q2: {
    id: "q2",
    step: "Step 2 · Knowledge & documents",
    question: "Does the system need to cite or answer over changing company documents?",
    hint: "Policies, product specs, help-center articles, or customer files that update weekly.",
    options: [
      {
        label: "Yes — grounded answers over live or proprietary docs",
        detail: "Citations and fresh knowledge matter more than style",
        next: "q2b",
      },
      {
        label: "No — focused on domain style, classification, or taking actions",
        detail: "Task is behavioral or workflow-execution focused",
        next: "q3",
      },
    ],
  },
  q2b: {
    id: "q2b",
    step: "Step 3 · Read vs. act",
    question: "Should it only look up & answer, or also take multi-step actions?",
    hint: "Read-only cited answers vs. creating tickets and updating external tools.",
    options: [
      {
        label: "Read, summarize & cite sources accurately",
        detail: "Fast, auditable, low risk of mistakes",
        result: "rag",
      },
      {
        label: "Look up docs AND coordinate multi-step actions",
        detail: "Needs reasoning + human approval steps",
        result: "agents",
      },
    ],
  },
  q3: {
    id: "q3",
    step: "Step 3 · Workflow vs. consistency",
    question: "What matters more: coordinating steps across tools, or fast consistent formatting?",
    hint: "Deciding between multi-step assistants and training a compact model on your exact examples.",
    options: [
      {
        label: "Coordinating multi-step decisions across tools & APIs",
        detail: "Dynamic routing, CRM/ticket updates & human review gates",
        result: "agents",
      },
      {
        label: "Consistent niche formatting, tone, or high-volume classification",
        detail: "Thousands of labeled examples where latency/cost per call matters",
        result: "fine-tuning",
      },
    ],
  },
};

const RECOMMENDATIONS: Record<
  ApproachId,
  {
    title: string;
    badge: string;
    icon: React.ComponentType<{ className?: string }>;
    summary: string;
    whenToUse: string[];
    avoidIf: string;
    serviceTitle: string;
    serviceHref: string;
    contactService: string;
  }
> = {
  "plain-automation": {
    title: "Plain Deterministic Automation (No LLM Needed)",
    badge: "LOWEST COST & ZERO HALLUCINATION",
    icon: Workflow,
    summary:
      "Do not force an LLM onto a problem solved better by typed APIs, webhooks, cron jobs, and schema validation. Deterministic code is faster, cheaper, and 100% reproducible.",
    whenToUse: [
      "Syncing CRM, billing, or inventory records with strict schemas",
      "Idempotent webhook pipelines and scheduled ETL/BI jobs",
      "Rule-based routing where inputs follow fixed templates",
    ],
    avoidIf:
      "Incoming inputs vary wildly (free-form emails, scanned PDFs) and break rigid regex/parsers.",
    serviceTitle: "API Integration & Custom Software",
    serviceHref: "/services/api-integration",
    contactService: "Custom Software",
  },
  rag: {
    title: "RAG (Retrieval-Augmented Generation)",
    badge: "BEST FOR CITATIONS & LIVE KNOWLEDGE",
    icon: Database,
    summary:
      "Keep knowledge in a permission-scoped vector + keyword index, retrieve relevant passages at query time, and enforce inline source citations—no model retraining needed when docs change.",
    whenToUse: [
      "Internal knowledge copilots, SOPs, legal/policy Q&A, and support assist",
      "Documentation that changes weekly or varies per tenant permissions",
      "When verifiable citations and honest 'not found' refusals are mandatory",
    ],
    avoidIf:
      "You need the model to learn a completely new syntax or execute multi-step external API mutations.",
    serviceTitle: "AI Development (Grounded RAG)",
    serviceHref: "/services/ai-development",
    contactService: "AI Development",
  },
  "fine-tuning": {
    title: "Fine-Tuning (+ Curated Training Data)",
    badge: "BEST FOR SPECIALIZED STYLE & LATENCY",
    icon: Sliders,
    summary:
      "When prompting is too verbose, expensive, or inconsistent across thousands of high-volume calls, fine-tuning a smaller model on clean labeled examples locks in structure, tone, and speed.",
    whenToUse: [
      "High-volume classification, entity extraction, or strict output schemas",
      "Domain-specific jargon or brand voice that prompt examples miss",
      "Reducing per-token latency and cost using compact distilled models",
    ],
    avoidIf:
      "You only need the model to memorize new facts—RAG handles changing facts far better than fine-tuning.",
    serviceTitle: "Data Curation & AI Development",
    serviceHref: "/services/data-curation",
    contactService: "Data Curation",
  },
  agents: {
    title: "Guardrailed AI Agents",
    badge: "BEST FOR MULTI-STEP WORKFLOWS",
    icon: Bot,
    summary:
      "Combine structured tool definitions, bounded planning loops, and human confirmation gates so an assistant can triage, extract, verify, and propose external API actions safely.",
    whenToUse: [
      "Triage workflows spanning email/PDF extraction + CRM or ticket lookups",
      "Operations assistants that prepare drafts requiring human sign-off",
      "Dynamic branching where the next tool call depends on intermediate results",
    ],
    avoidIf:
      "A single prompt or plain deterministic webhook handles the workflow reliably—simpler systems win in production.",
    serviceTitle: "AI Agents & Workflow Automation",
    serviceHref: "/services/ai-agents",
    contactService: "AI Agents",
  },
};

export function AiApproachDecisionTree() {
  const [currentNodeId, setCurrentNodeId] = useState<string>("q1");
  const [pathHistory, setPathHistory] = useState<
    { question: string; choice: string }[]
  >([]);
  const [resultId, setResultId] = useState<ApproachId | null>(null);

  const reset = () => {
    setCurrentNodeId("q1");
    setPathHistory([]);
    setResultId(null);
  };

  const currentNode = QUESTIONS[currentNodeId];
  const recommendation = resultId ? RECOMMENDATIONS[resultId] : null;

  return (
    <div className="glass-surface overflow-hidden rounded-2xl p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[rgba(196,171,228,0.12)] pb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-[#C4ABE4]">
            <GitBranch className="h-3.5 w-3.5" /> ARCHITECTURE DECISION TREE
          </span>
          <h2 className="mt-1.5 font-display text-2xl font-semibold text-[#FFFFFF]">
            Which AI Approach Do I Need? (RAG vs. Fine-Tuning vs. Agents vs. Automation)
          </h2>
        </div>

        {(pathHistory.length > 0 || resultId) && (
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(196,171,228,0.2)] bg-[#0B061B] px-3.5 py-1.5 text-xs font-medium text-[#EDE5FA] hover:border-[#C4ABE4]"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Restart Tree
          </button>
        )}
      </div>

      {/* Quick Direct Comparison Tabs */}
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <span className="font-mono-tech text-[10px] text-[#70648A]">
          OR INSPECT DIRECTLY:
        </span>
        {(Object.keys(RECOMMENDATIONS) as ApproachId[]).map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => setResultId(id)}
            className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
              resultId === id
                ? "border-[#C4ABE4] bg-[#8B5CF6]/20 text-[#FFFFFF]"
                : "border-[rgba(196,171,228,0.14)] bg-[#060310] text-[#A89DC2] hover:text-[#FFFFFF]"
            }`}
          >
            {id === "plain-automation"
              ? "Plain Automation"
              : id === "rag"
                ? "RAG"
                : id === "fine-tuning"
                  ? "Fine-Tuning"
                  : "AI Agents"}
          </button>
        ))}
      </div>

      {!recommendation ? (
        <div className="mt-6 rounded-2xl border border-[rgba(196,171,228,0.16)] bg-[#030108] p-6">
          <div className="font-mono-tech text-[10.5px] text-[#C4ABE4]">
            {currentNode.step}
          </div>
          <h3 className="mt-2 font-display text-xl font-semibold text-[#FFFFFF]">
            {currentNode.question}
          </h3>
          <p className="mt-1.5 text-sm text-[#A89DC2]">{currentNode.hint}</p>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {currentNode.options.map((opt) => (
              <button
                key={opt.label}
                type="button"
                onClick={() => {
                  setPathHistory((prev) => [
                    ...prev,
                    { question: currentNode.question, choice: opt.label },
                  ]);
                  if (opt.result) {
                    setResultId(opt.result);
                  } else if (opt.next) {
                    setCurrentNodeId(opt.next);
                  }
                }}
                className="group flex flex-col justify-between rounded-xl border border-[rgba(196,171,228,0.18)] bg-[#0B061B] p-5 text-left transition hover:border-[#C4ABE4] hover:bg-[#26164A]"
              >
                <div>
                  <div className="font-display text-base font-semibold text-[#FFFFFF] group-hover:text-[#EDE5FA]">
                    {opt.label}
                  </div>
                  <div className="mt-1.5 text-xs leading-relaxed text-[#A89DC2]">
                    {opt.detail}
                  </div>
                </div>
                <div className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[#C4ABE4]">
                  Select <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </div>
              </button>
            ))}
          </div>

          {pathHistory.length > 0 && (
            <div className="mt-5 border-t border-[rgba(196,171,228,0.1)] pt-4 text-xs text-[#70648A]">
              Selected path:{" "}
              {pathHistory.map((p) => p.choice).join(" → ")}
            </div>
          )}
        </div>
      ) : (
        <div className="mt-6 rounded-2xl border border-[#C4ABE4]/35 bg-[#030108] p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#C4ABE4]/40 bg-[#26164A] text-[#C4ABE4]">
                <recommendation.icon className="h-5 w-5" />
              </span>
              <div>
                <span className="font-mono-tech text-[10px] text-emerald-300">
                  RECOMMENDED ARCHITECTURE · {recommendation.badge}
                </span>
                <h3 className="mt-1 font-display text-2xl font-semibold text-[#FFFFFF]">
                  {recommendation.title}
                </h3>
              </div>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#EDE5FA]">
            {recommendation.summary}
          </p>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-[rgba(196,171,228,0.14)] bg-[#0B061B] p-4">
              <div className="font-mono-tech text-[10px] text-[#C4ABE4]">
                IDEAL USE CASES
              </div>
              <ul className="mt-3 space-y-2 text-xs text-[#FFFFFF]">
                {recommendation.whenToUse.map((u) => (
                  <li key={u} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-300" />
                    <span>{u}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-[rgba(196,171,228,0.14)] bg-[#0B061B] p-4">
              <div>
                <div className="font-mono-tech text-[10px] text-amber-300">
                  WHEN TO CHOOSE ANOTHER PATH
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[#A89DC2]">
                  {recommendation.avoidIf}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <Link
                  href={`/contact?service=${encodeURIComponent(
                    recommendation.contactService
                  )}&brief=${encodeURIComponent(
                    `Decision Tree Result: ${recommendation.title}. Looking to scope a pilot.`
                  )}#quote-form`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#C4ABE4] px-4 py-2 text-xs font-semibold text-[#030108] hover:brightness-110"
                >
                  Scope This Architecture <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href={recommendation.serviceHref}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(196,171,228,0.22)] bg-[#030108] px-4 py-2 text-xs font-medium text-[#EDE5FA] hover:border-[#C4ABE4]"
                >
                  Explore {recommendation.serviceTitle}
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
