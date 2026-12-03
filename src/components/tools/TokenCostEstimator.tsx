"use client";

import React, { useMemo, useState } from "react";
import { Coins, Cpu } from "lucide-react";

interface ModelTier {
  id: string;
  name: string;
  badge: string;
  inputPer1M: number;
  outputPer1M: number;
  notes: string;
}

const MODEL_TIERS: ModelTier[] = [
  {
    id: "flash",
    name: "Fast / Lite Tier",
    badge: "CLASSIFICATION & TRIAGE",
    inputPer1M: 0.1,
    outputPer1M: 0.4,
    notes: "High-volume routing, extraction, and low-latency chat.",
  },
  {
    id: "balanced",
    name: "Balanced Multimodal Tier",
    badge: "PRODUCTION RAG & COPILOTS",
    inputPer1M: 0.6,
    outputPer1M: 2.4,
    notes: "Best price-performance for cited Q&A and tool calling.",
  },
  {
    id: "frontier",
    name: "Frontier Reasoning Tier",
    badge: "COMPLEX PLANNING & AUDIT",
    inputPer1M: 2.5,
    outputPer1M: 10.0,
    notes: "Deep multi-step synthesis, code review, and eval grading.",
  },
];

export function TokenCostEstimator() {
  const [samplePrompt, setSamplePrompt] = useState(
    "You are an enterprise support assistant. Answer using only the retrieved policy passages below and cite each section ID. If the answer is missing, say you cannot confirm it."
  );
  const [contextTokens, setContextTokens] = useState(1800);
  const [outputTokens, setOutputTokens] = useState(320);
  const [monthlyRequests, setMonthlyRequests] = useState(25000);
  const [cacheHitPct, setCacheHitPct] = useState(30);

  const promptTokens = useMemo(() => {
    const trimmed = samplePrompt.trim();
    if (!trimmed) return 0;
    return Math.max(1, Math.ceil(trimmed.length / 4));
  }, [samplePrompt]);

  const totalInputPerReq = promptTokens + contextTokens;
  const effectiveInputPerReq = Math.round(
    totalInputPerReq * (1 - (cacheHitPct / 100) * 0.75)
  );

  const monthlyInputM = (effectiveInputPerReq * monthlyRequests) / 1_000_000;
  const monthlyOutputM = (outputTokens * monthlyRequests) / 1_000_000;

  return (
    <div className="glass-surface overflow-hidden rounded-2xl p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[rgba(196,171,228,0.12)] pb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-[#C4ABE4]">
            <Coins className="h-3.5 w-3.5" /> TOKEN &amp; API COST ESTIMATOR
          </span>
          <h2 className="mt-1.5 font-display text-2xl font-semibold text-[#FFFFFF]">
            Size Prompt Tokens &amp; Monthly LLM Inference Spend
          </h2>
        </div>
        <span className="rounded-full border border-[rgba(196,171,228,0.2)] bg-[#090517] px-3 py-1 font-mono text-[11px] text-[#EDE5FA]">
          ~{promptTokens} base prompt tokens
        </span>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-6">
          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="tok-prompt" className="font-medium text-[#EDE5FA]">
                Paste System / Base Prompt (live ~4 chars/token estimate)
              </label>
              <span className="font-mono text-[#C4ABE4]">
                {samplePrompt.length} chars · ~{promptTokens} tok
              </span>
            </div>
            <textarea
              id="tok-prompt"
              rows={3}
              value={samplePrompt}
              onChange={(e) => setSamplePrompt(e.target.value)}
              className="mt-2 w-full rounded-xl border border-[rgba(196,171,228,0.16)] bg-[#030108] p-3 text-xs leading-relaxed text-[#FFFFFF] focus:border-[#C4ABE4] focus:outline-none"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs">
              <label htmlFor="tok-ctx" className="font-medium text-[#EDE5FA]">
                Retrieved RAG Context + User Message / Request
              </label>
              <span className="font-mono text-[#FFFFFF]">
                {contextTokens.toLocaleString()} tokens
              </span>
            </div>
            <input
              id="tok-ctx"
              type="range"
              min={100}
              max={16000}
              step={100}
              value={contextTokens}
              onChange={(e) => setContextTokens(Number(e.target.value))}
              className="mt-1.5 w-full accent-[#C4ABE4]"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs">
              <label htmlFor="tok-out" className="font-medium text-[#EDE5FA]">
                Average Output Completion / Request
              </label>
              <span className="font-mono text-[#FFFFFF]">
                {outputTokens.toLocaleString()} tokens
              </span>
            </div>
            <input
              id="tok-out"
              type="range"
              min={50}
              max={4000}
              step={25}
              value={outputTokens}
              onChange={(e) => setOutputTokens(Number(e.target.value))}
              className="mt-1.5 w-full accent-[#C4ABE4]"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <div className="flex justify-between text-xs">
                <label htmlFor="tok-vol" className="font-medium text-[#EDE5FA]">
                  Monthly Requests
                </label>
                <span className="font-mono text-[#FFFFFF]">
                  {monthlyRequests.toLocaleString()}
                </span>
              </div>
              <input
                id="tok-vol"
                type="range"
                min={1000}
                max={500000}
                step={1000}
                value={monthlyRequests}
                onChange={(e) => setMonthlyRequests(Number(e.target.value))}
                className="mt-1.5 w-full accent-[#C4ABE4]"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs">
                <label htmlFor="tok-cache" className="font-medium text-[#EDE5FA]">
                  Prompt Cache Hit Rate
                </label>
                <span className="font-mono text-[#FFFFFF]">{cacheHitPct}%</span>
              </div>
              <input
                id="tok-cache"
                type="range"
                min={0}
                max={80}
                step={5}
                value={cacheHitPct}
                onChange={(e) => setCacheHitPct(Number(e.target.value))}
                className="mt-1.5 w-full accent-[#C4ABE4]"
              />
            </div>
          </div>
        </div>

        {/* Tier Cost Cards */}
        <div className="space-y-3 lg:col-span-6">
          <div className="flex items-center justify-between rounded-xl border border-[rgba(196,171,228,0.14)] bg-[#030108] px-4 py-2.5 text-xs">
            <span className="text-[#A89DC2]">
              Monthly Volume:{" "}
              <strong className="text-[#FFFFFF]">
                {monthlyInputM.toFixed(1)}M in
              </strong>{" "}
              ·{" "}
              <strong className="text-[#FFFFFF]">
                {monthlyOutputM.toFixed(1)}M out
              </strong>
            </span>
            <span className="font-mono text-[11px] text-[#C4ABE4]">
              {effectiveInputPerReq.toLocaleString()} eff. in-tok/req
            </span>
          </div>

          {MODEL_TIERS.map((tier) => {
            const cost =
              monthlyInputM * tier.inputPer1M + monthlyOutputM * tier.outputPer1M;
            const per1k = (cost / monthlyRequests) * 1000;
            return (
              <div
                key={tier.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[rgba(196,171,228,0.14)] bg-[#090517] p-4"
              >
                <div className="max-w-sm">
                  <div className="flex items-center gap-2">
                    <Cpu className="h-4 w-4 text-[#C4ABE4]" />
                    <span className="font-display text-sm font-semibold text-[#FFFFFF]">
                      {tier.name}
                    </span>
                    <span className="rounded-full bg-[#26164A] px-2 py-0.5 font-mono-tech text-[9px] text-[#C4ABE4]">
                      {tier.badge}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#A89DC2]">{tier.notes}</p>
                </div>

                <div className="text-right">
                  <div className="font-display text-xl font-semibold text-[#EDE5FA]">
                    ${cost.toFixed(2)}
                    <span className="text-xs font-normal text-[#70648A]">/mo</span>
                  </div>
                  <div className="font-mono text-[10.5px] text-[#70648A]">
                    ${per1k.toFixed(2)} / 1k reqs
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
