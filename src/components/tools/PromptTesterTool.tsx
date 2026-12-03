"use client";

import React, { useMemo, useState } from "react";
import { AlertTriangle, Check, CheckCircle2, Copy, Terminal } from "lucide-react";

interface PromptPreset {
  id: string;
  label: string;
  system: string;
  user: string;
  vars: Record<string, string>;
}

const PRESETS: PromptPreset[] = [
  {
    id: "rag",
    label: "Grounded RAG Citations",
    system:
      "You are a concise policy assistant. Answer ONLY from <context>. Cite every claim as [DocID]. If the answer is absent, respond: 'Not found in provided records.' Return JSON matching { answer: string, citations: string[] }.",
    user: "<context>\n{{context}}\n</context>\n\nQuestion: {{question}}",
    vars: {
      context: "[SLA-2.1] Uptime below 99.9% grants a 10% monthly credit.",
      question: "What credit applies if uptime drops to 99.7%?",
    },
  },
  {
    id: "extract",
    label: "Invoice Schema Extractor",
    system:
      "Extract structured fields from <document> into valid JSON: { vendor: string, invoice_number: string, total_usd: number, confidence: 'high'|'low' }. Never invent missing fields—use null if unknown.",
    user: "<document>\n{{raw_text}}\n</document>",
    vars: {
      raw_text: "ACME Cloud Services | INV-2026-441 | Amount Due: $1,420.00",
    },
  },
  {
    id: "triage",
    label: "Support Ticket Triage",
    system:
      "Classify the incoming ticket into one of: [billing, bug, feature, security]. If uncertain, set requires_human_review: true. Respond strictly in JSON.",
    user: "Ticket subject: {{subject}}\nBody: {{body}}",
    vars: {
      subject: "Webhook signature mismatch after key rotation",
      body: "Our staging server started returning 401 on X-Signature checks.",
    },
  },
];

export function PromptTesterTool() {
  const [presetId, setPresetId] = useState(PRESETS[0].id);
  const [systemPrompt, setSystemPrompt] = useState(PRESETS[0].system);
  const [userPrompt, setUserPrompt] = useState(PRESETS[0].user);
  const [vars, setVars] = useState<Record<string, string>>(PRESETS[0].vars);
  const [copied, setCopied] = useState(false);

  const applyPreset = (preset: PromptPreset) => {
    setPresetId(preset.id);
    setSystemPrompt(preset.system);
    setUserPrompt(preset.user);
    setVars(preset.vars);
  };

  const detectedVars = useMemo(() => {
    const combined = `${systemPrompt}\n${userPrompt}`;
    const matches = Array.from(combined.matchAll(/\{\{([a-zA-Z0-9_]+)\}\}/g)).map(
      (m) => m[1]
    );
    return Array.from(new Set(matches));
  }, [systemPrompt, userPrompt]);

  const compiledUser = useMemo(() => {
    let out = userPrompt;
    for (const v of detectedVars) {
      out = out.replaceAll(`{{${v}}}`, vars[v] ?? `{{${v}}}`);
    }
    return out;
  }, [detectedVars, userPrompt, vars]);

  const guardrailChecks = useMemo(() => {
    const sys = systemPrompt.toLowerCase();
    const usr = userPrompt.toLowerCase();
    const unresolved = detectedVars.filter((v) => !(vars[v] ?? "").trim());
    return [
      {
        label: "Fallback / refusal rule for missing facts",
        pass:
          sys.includes("if") &&
          (sys.includes("not found") ||
            sys.includes("missing") ||
            sys.includes("unknown") ||
            sys.includes("uncertain") ||
            sys.includes("null")),
      },
      {
        label: "Structured output contract (JSON / schema)",
        pass: sys.includes("json") || sys.includes("schema"),
      },
      {
        label: "XML / boundary tags isolating untrusted input",
        pass:
          (usr.includes("<") && usr.includes(">")) ||
          sys.includes("<context>") ||
          sys.includes("<document>"),
      },
      {
        label: "All {{template}} variables populated",
        pass: unresolved.length === 0,
      },
    ];
  }, [detectedVars, systemPrompt, userPrompt, vars]);

  const fullBundle = `### SYSTEM\n${systemPrompt}\n\n### USER\n${compiledUser}`;
  const estTokens = Math.max(1, Math.ceil(fullBundle.length / 4));

  const copyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(fullBundle);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="glass-surface overflow-hidden rounded-2xl p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[rgba(196,171,228,0.12)] pb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-[#C4ABE4]">
            <Terminal className="h-3.5 w-3.5" /> PROMPT STRUCTURE &amp; GUARDRAIL TESTER
          </span>
          <h2 className="mt-1.5 font-display text-2xl font-semibold text-[#FFFFFF]">
            Compile Variables &amp; Audit Prompt Safety Checks
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => applyPreset(p)}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                presetId === p.id
                  ? "border-[#C4ABE4] bg-[#8B5CF6]/20 text-[#FFFFFF]"
                  : "border-[rgba(196,171,228,0.15)] bg-[#060310] text-[#A89DC2] hover:text-[#FFFFFF]"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-6">
          <div>
            <label htmlFor="pt-sys" className="block text-xs font-medium text-[#EDE5FA]">
              System Instruction
            </label>
            <textarea
              id="pt-sys"
              rows={3}
              value={systemPrompt}
              onChange={(e) => setSystemPrompt(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[rgba(196,171,228,0.16)] bg-[#030108] p-3 font-mono text-xs text-[#FFFFFF] focus:border-[#C4ABE4] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="pt-usr" className="block text-xs font-medium text-[#EDE5FA]">
              User Template (supports {"{{variable}}"} tags)
            </label>
            <textarea
              id="pt-usr"
              rows={3}
              value={userPrompt}
              onChange={(e) => setUserPrompt(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[rgba(196,171,228,0.16)] bg-[#030108] p-3 font-mono text-xs text-[#FFFFFF] focus:border-[#C4ABE4] focus:outline-none"
            />
          </div>

          {detectedVars.length > 0 && (
            <div className="space-y-2.5 rounded-xl border border-[rgba(196,171,228,0.14)] bg-[#090517] p-4">
              <div className="font-mono-tech text-[10px] text-[#C4ABE4]">
                TEMPLATE VARIABLES ({detectedVars.length})
              </div>
              {detectedVars.map((v) => (
                <div key={v}>
                  <label className="block font-mono text-[11px] text-[#EDE5FA]">
                    {`{{${v}}}`}
                  </label>
                  <input
                    type="text"
                    value={vars[v] ?? ""}
                    onChange={(e) =>
                      setVars((prev) => ({ ...prev, [v]: e.target.value }))
                    }
                    className="mt-1 w-full rounded-lg border border-[rgba(196,171,228,0.16)] bg-[#030108] px-3 py-1.5 text-xs text-[#FFFFFF] focus:border-[#C4ABE4] focus:outline-none"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col justify-between gap-4 lg:col-span-6">
          <div className="rounded-xl border border-[rgba(196,171,228,0.14)] bg-[#030108] p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-[10px] text-[#C4ABE4]">
                GUARDRAIL CHECKLIST
              </span>
              <span className="font-mono text-[11px] text-[#EDE5FA]">
                ~{estTokens} total tokens
              </span>
            </div>
            <ul className="mt-3 space-y-2">
              {guardrailChecks.map((chk) => (
                <li
                  key={chk.label}
                  className={`flex items-center gap-2 text-xs ${
                    chk.pass ? "text-emerald-200" : "text-amber-200"
                  }`}
                >
                  {chk.pass ? (
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-300" />
                  ) : (
                    <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-amber-300" />
                  )}
                  <span>{chk.label}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex-1 rounded-xl border border-[rgba(196,171,228,0.14)] bg-[#090517] p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-[10px] text-[#C4ABE4]">
                COMPILED PAYLOAD PREVIEW
              </span>
              <button
                type="button"
                onClick={copyPrompt}
                className="inline-flex items-center gap-1 rounded-full border border-[rgba(196,171,228,0.2)] bg-[#030108] px-3 py-1 text-[11px] font-medium text-[#EDE5FA] hover:border-[#C4ABE4]"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3 text-emerald-300" /> Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" /> Copy Prompt
                  </>
                )}
              </button>
            </div>
            <pre className="mt-3 max-h-56 overflow-auto whitespace-pre-wrap rounded-lg border border-[rgba(196,171,228,0.1)] bg-[#030108] p-3 font-mono text-[11.5px] leading-relaxed text-[#D7E2FF]">
              {fullBundle}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
