"use client";

import React, { useState } from "react";
import { BrainCircuit, CheckCircle2, Database, FileText, ShieldAlert } from "lucide-react";

const NODES = [
  {
    id: "ingest",
    title: "1. Input & Parsing",
    icon: FileText,
    summary: "Normalize PDFs, tickets, or API payloads into structured chunks.",
    contract: "Metadata: source_id, permission_scope, timestamp",
  },
  {
    id: "retrieve",
    title: "2. Grounded Retrieval",
    icon: Database,
    summary: "Semantic + keyword hybrid lookup strictly scoped to authorized records.",
    contract: "Returns top-k cited passages with provenance links",
  },
  {
    id: "reason",
    title: "3. Model Inference",
    icon: BrainCircuit,
    summary: "Structured schema generation with deterministic tool definitions.",
    contract: "Output validated against TypeScript / JSON schema",
  },
  {
    id: "guard",
    title: "4. Review & Action Gate",
    icon: ShieldAlert,
    summary: "Confidence checks escalate ambiguous items to human operators.",
    contract: "Audit logged · Zero silent state mutations",
  },
];

export function AiWorkflowLab() {
  const [activeId, setActiveId] = useState(NODES[0].id);
  const current = NODES.find((n) => n.id === activeId) ?? NODES[0];

  return (
    <div className="glass-surface rounded-2xl p-5 sm:p-7">
      <div className="border-b border-[rgba(196,171,228,0.12)] pb-4">
        <span className="font-mono-tech text-[11px] text-[#C4ABE4]">
          AI ARCHITECTURE BLUEPRINT · INTERACTIVE PIPELINE INSPECTOR
        </span>
        <h3 className="mt-1 font-display text-xl font-semibold text-[#FFFFFF]">
          How NeuraGen Keeps AI Applications Dependable
        </h3>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {NODES.map((node) => {
          const Icon = node.icon;
          const active = node.id === activeId;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setActiveId(node.id)}
              className={`rounded-xl border p-4 text-left transition ${
                active
                  ? "border-[#C4ABE4]/50 bg-[#26164A]"
                  : "border-[rgba(196,171,228,0.12)] bg-[#090517]/80 hover:border-[#C4ABE4]/30"
              }`}
            >
              <Icon className={`h-5 w-5 ${active ? "text-[#C4ABE4]" : "text-[#70648A]"}`} />
              <div className="mt-3 text-sm font-semibold text-[#FFFFFF]">{node.title}</div>
              <div className="mt-1 text-xs text-[#A89DC2]">{node.summary}</div>
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[rgba(196,171,228,0.12)] bg-[#030108] px-4 py-3 text-xs">
        <span className="inline-flex items-center gap-2 font-medium text-[#EDE5FA]">
          <CheckCircle2 className="h-4 w-4 text-[#C4ABE4]" />
          {current.title} Contract:
        </span>
        <span className="font-mono text-[#A89DC2]">{current.contract}</span>
      </div>
    </div>
  );
}
