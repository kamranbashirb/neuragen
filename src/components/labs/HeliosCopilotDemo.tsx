"use client";

import React, { useMemo, useRef, useState } from "react";
import {
  BookOpen,
  CheckCircle2,
  FileText,
  Send,
  ShieldAlert,
  Sparkles,
} from "lucide-react";

interface DocPassage {
  id: string;
  section: string;
  title: string;
  content: string;
  keywords: string[];
}

interface SampleDoc {
  id: string;
  name: string;
  version: string;
  passages: DocPassage[];
}

const SAMPLE_CORPUS: SampleDoc[] = [
  {
    id: "doc-sla",
    name: "Refund & SLA Policy",
    version: "v2.4",
    passages: [
      {
        id: "SLA §1.1",
        section: "§1.1",
        title: "Calibration Pilot Guarantee",
        content:
          "New enterprise clients begin with a 14-day calibration pilot. If agreed acceptance criteria are missed at pilot review, remaining milestone fees are refunded in full within 7 business days.",
        keywords: ["refund", "pilot", "14-day", "guarantee", "business days", "milestone"],
      },
      {
        id: "SLA §2.1",
        section: "§2.1",
        title: "Uptime & Credit Thresholds",
        content:
          "Production AI gateways maintain a 99.9% monthly uptime SLA. Monthly availability below 99.9% triggers a 10% service credit; below 99.0% triggers a 25% credit. Automated refunds above $2,500 require Finance Lead approval.",
        keywords: ["sla", "uptime", "99.9", "credit", "refund", "threshold", "2500", "finance", "approval"],
      },
    ],
  },
  {
    id: "doc-api",
    name: "API & Webhook Spec",
    version: "v3.1",
    passages: [
      {
        id: "API §1.4",
        section: "§1.4",
        title: "Rate Limits & Idempotency",
        content:
          "Standard workspace tokens allow 120 requests/minute with burst tolerance up to 180 req/min. All POST mutation endpoints require an Idempotency-Key header valid for 24 hours to prevent duplicate state writes.",
        keywords: ["rate", "limit", "120", "180", "idempotency", "duplicate", "api", "token", "header"],
      },
      {
        id: "API §2.2",
        section: "§2.2",
        title: "Webhook Verification & Retries",
        content:
          "Every outbound webhook includes an X-NeuraGen-Signature HMAC-SHA256 header and timestamp. Receivers must verify signatures within a 5-minute replay window. Failed deliveries retry 5 times with exponential backoff.",
        keywords: ["webhook", "hmac", "sha256", "signature", "verify", "retry", "retries", "backoff", "replay"],
      },
    ],
  },
  {
    id: "doc-sec",
    name: "SOC2 Access Standard",
    version: "v1.9",
    passages: [
      {
        id: "SEC §3.1",
        section: "§3.1",
        title: "Role-Based Access & Key Rotation",
        content:
          "Workspaces enforce three RBAC tiers: Viewer (read-only), Operator (draft & review), and Admin (policy & billing). API keys must rotate every 90 days, and retrieval queries are strictly filtered by tenant permission scope.",
        keywords: ["rbac", "role", "viewer", "operator", "admin", "key", "rotation", "90", "permission", "security", "soc2"],
      },
      {
        id: "SEC §3.4",
        section: "§3.4",
        title: "Human-in-the-Loop Action Gate",
        content:
          "Copilot tool calls that mutate external billing, CRM, or ticket records cannot execute silently. The model outputs a structured JSON action preview that an Operator or Admin must explicitly confirm.",
        keywords: ["human", "loop", "gate", "approval", "action", "write", "mutate", "confirm", "tool", "crm", "billing"],
      },
    ],
  },
  {
    id: "doc-onboard",
    name: "Onboarding Runbook",
    version: "v2.0",
    passages: [
      {
        id: "ONB §1.2",
        section: "§1.2",
        title: "4-Week Pilot Schedule",
        content:
          "Week 1 covers data ingestion and taxonomy alignment; Week 2 runs a 50-sample golden evaluation set; Week 3 wires staging webhooks; Week 4 completes security sign-off and production handoff.",
        keywords: ["onboarding", "week", "schedule", "pilot", "evaluation", "golden", "staging", "production"],
      },
    ],
  },
];

interface ChatItem {
  id: string;
  role: "user" | "assistant";
  answer: string;
  citations: { docId: string; passageId: string; docName: string; title: string }[];
  actionDraft?: { title: string; endpoint: string; payload: string };
}

const PRESET_QUERIES = [
  "What is the SLA credit & refund approval threshold?",
  "How should webhook signatures and retries be handled?",
  "Which actions require human-in-the-loop approval?",
  "What happens during the 4-week onboarding pilot?",
  "What is the founder's home phone number?",
];

function evaluateQuery(query: string): Omit<ChatItem, "id" | "role"> {
  const q = query.toLowerCase();
  const tokens = q
    .replace(/[^a-z0-9\s.-]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length > 2);

  const scored: {
    doc: SampleDoc;
    passage: DocPassage;
    score: number;
  }[] = [];

  for (const doc of SAMPLE_CORPUS) {
    for (const passage of doc.passages) {
      let score = 0;
      const haystack = `${passage.title} ${passage.content}`.toLowerCase();
      for (const kw of passage.keywords) {
        if (q.includes(kw)) score += 3;
      }
      for (const tok of tokens) {
        if (haystack.includes(tok)) score += 1;
      }
      if (score > 0) {
        scored.push({ doc, passage, score });
      }
    }
  }

  scored.sort((a, b) => b.score - a.score);
  const top = scored.slice(0, 2).filter((s) => s.score >= 2);

  if (top.length === 0) {
    return {
      answer:
        "I cannot answer that from the indexed sample corpus. None of the 4 workspace documents contain verified information matching your question — so Helios refuses to guess rather than hallucinate.",
      citations: [],
    };
  }

  const citations = top.map((t) => ({
    docId: t.doc.id,
    passageId: t.passage.id,
    docName: t.doc.name,
    title: t.passage.title,
  }));

  const summary = top
    .map((t) => `• **${t.passage.title}** [${t.passage.id}]: ${t.passage.content}`)
    .join("\n\n");

  const needsActionGate =
    q.includes("refund") ||
    q.includes("approval") ||
    q.includes("credit") ||
    q.includes("rotate") ||
    q.includes("action");

  return {
    answer: `Based on your authorized workspace documents:\n\n${summary}`,
    citations,
    actionDraft: needsActionGate
      ? {
          title: "Proposed Write Action: Draft SLA Review Ticket",
          endpoint: "POST /api/v1/escalations/draft",
          payload: JSON.stringify(
            {
              policyRef: top[0].passage.id,
              requiresRole: "Finance Lead / Admin",
              status: "PENDING_HUMAN_CONFIRMATION",
            },
            null,
            2
          ),
        }
      : undefined,
  };
}

export function HeliosCopilotDemo() {
  const [activeDocId, setActiveDocId] = useState<string>(SAMPLE_CORPUS[0].id);
  const [highlightedPassageId, setHighlightedPassageId] = useState<string>("SLA §2.1");
  const [input, setInput] = useState("");
  const [actionStatus, setActionStatus] = useState<"pending" | "approved" | "cancelled">("pending");
  const msgCounterRef = useRef(1);
  const [history, setHistory] = useState<ChatItem[]>([
    {
      id: "init-1",
      role: "assistant",
      answer:
        "Ask any question over the 4 sample enterprise documents on the right. Every claim is grounded with clickable source citations — and off-corpus queries are cleanly refused.",
      citations: [
        {
          docId: "doc-sla",
          passageId: "SLA §2.1",
          docName: "Refund & SLA Policy",
          title: "Uptime & Credit Thresholds",
        },
      ],
    },
  ]);

  const activeDoc = useMemo(
    () => SAMPLE_CORPUS.find((d) => d.id === activeDocId) ?? SAMPLE_CORPUS[0],
    [activeDocId]
  );

  const runQuestion = (question: string) => {
    const trimmed = question.trim();
    if (!trimmed) return;
    const result = evaluateQuery(trimmed);
    const userSeq = msgCounterRef.current++;
    const botSeq = msgCounterRef.current++;
    const userItem: ChatItem = {
      id: `u-${userSeq}`,
      role: "user",
      answer: trimmed,
      citations: [],
    };
    const botItem: ChatItem = {
      id: `a-${botSeq}`,
      role: "assistant",
      ...result,
    };
    setHistory((prev) => [...prev, userItem, botItem]);
    setInput("");
    setActionStatus("pending");
    if (result.citations.length > 0) {
      setActiveDocId(result.citations[0].docId);
      setHighlightedPassageId(result.citations[0].passageId);
    }
  };

  return (
    <div className="glass-surface overflow-hidden rounded-2xl p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[rgba(196,171,228,0.12)] pb-5">
        <div>
          <span className="text-xs font-medium text-[#C4ABE4]">
            Interactive Document Assistant
          </span>
          <h3 className="mt-1 font-display text-xl font-semibold text-[#FFFFFF]">
            Ask Questions Over Sample Docs &amp; Inspect Source Citations
          </h3>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-950/35 px-3 py-1 text-[11px] font-medium text-emerald-200">
          <Sparkles className="h-3 w-3" /> 4 sample docs · Cited answers
        </span>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Interactive Chat Workspace */}
        <div className="flex flex-col justify-between rounded-xl border border-[rgba(196,171,228,0.16)] bg-[#040819] p-4 sm:p-5 lg:col-span-7">
          <div>
            <div className="mb-3 flex flex-wrap gap-1.5">
              {PRESET_QUERIES.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => runQuestion(q)}
                  className="rounded-full border border-[rgba(196,171,228,0.16)] bg-[#0B061B] px-3 py-1 text-left text-[11px] text-[#EDE5FA] transition hover:border-[#C4ABE4]/50 hover:bg-[#26164A]"
                >
                  {q}
                </button>
              ))}
            </div>

            <div className="max-h-[340px] space-y-3 overflow-y-auto pr-1">
              {history.map((item) => (
                <div
                  key={item.id}
                  className={`flex flex-col ${
                    item.role === "user" ? "items-end" : "items-start"
                  }`}
                >
                  {item.role === "user" ? (
                    <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-gradient-to-r from-[#8B5CF6] to-[#C4ABE4] px-3.5 py-2 text-xs font-semibold text-[#030108]">
                      {item.answer}
                    </div>
                  ) : (
                    <div className="w-full space-y-2.5 rounded-2xl rounded-bl-sm border border-[rgba(196,171,228,0.14)] bg-[#0B061B]/90 p-3.5 text-xs leading-relaxed text-[#D7E2FF]">
                      <div className="whitespace-pre-line">{item.answer}</div>

                      {item.citations.length > 0 && (
                        <div className="flex flex-wrap items-center gap-1.5 border-t border-[rgba(196,171,228,0.1)] pt-2">
                          <span className="font-mono-tech text-[9.5px] text-[#70648A]">
                            SOURCES:
                          </span>
                          {item.citations.map((cit) => (
                            <button
                              key={cit.passageId}
                              type="button"
                              onClick={() => {
                                setActiveDocId(cit.docId);
                                setHighlightedPassageId(cit.passageId);
                              }}
                              className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] transition ${
                                highlightedPassageId === cit.passageId
                                  ? "border-[#C4ABE4] bg-[#8B5CF6]/25 text-[#FFFFFF]"
                                  : "border-[rgba(196,171,228,0.2)] bg-[#030108] text-[#C4ABE4] hover:border-[#C4ABE4]/50"
                              }`}
                            >
                              <BookOpen className="h-3 w-3" />
                              {cit.docName} · {cit.passageId}
                            </button>
                          ))}
                        </div>
                      )}

                      {item.actionDraft && (
                        <div className="rounded-xl border border-amber-400/25 bg-[#030108] p-3">
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 font-semibold text-amber-200">
                              <ShieldAlert className="h-3.5 w-3.5" />
                              {item.actionDraft.title}
                            </span>
                            <span className="font-mono text-[10px] text-[#70648A]">
                              {item.actionDraft.endpoint}
                            </span>
                          </div>
                          <pre className="mt-2 overflow-x-auto font-mono text-[10.5px] text-[#A89DC2]">
                            {item.actionDraft.payload}
                          </pre>
                          <div className="mt-2.5 flex items-center gap-2">
                            {actionStatus === "pending" ? (
                              <>
                                <button
                                  type="button"
                                  onClick={() => setActionStatus("approved")}
                                  className="rounded-full bg-emerald-400/90 px-3 py-1 text-[11px] font-semibold text-[#030108] hover:bg-emerald-300"
                                >
                                  Approve Action
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setActionStatus("cancelled")}
                                  className="rounded-full border border-[rgba(196,171,228,0.2)] px-3 py-1 text-[11px] text-[#A89DC2] hover:text-[#FFFFFF]"
                                >
                                  Cancel
                                </button>
                              </>
                            ) : (
                              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-emerald-300">
                                <CheckCircle2 className="h-3.5 w-3.5" />
                                {actionStatus === "approved"
                                  ? "Action queued with audit trail"
                                  : "Action cancelled — zero state mutation"}
                              </span>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              runQuestion(input);
            }}
            className="mt-4 flex items-center gap-2 border-t border-[rgba(196,171,228,0.12)] pt-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about SLA credits, rate limits, webhooks, RBAC, or pilot schedule..."
              className="flex-1 rounded-xl border border-[rgba(196,171,228,0.16)] bg-[#0B061B] px-3.5 py-2.5 text-xs text-[#FFFFFF] placeholder:text-[#70648A] focus:border-[#C4ABE4] focus:outline-none"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#C4ABE4] px-4 py-2.5 text-xs font-semibold text-[#030108] transition hover:brightness-110 disabled:opacity-45"
            >
              Ask <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>

        {/* Right: Inspectable Document Corpus Drawer */}
        <div className="flex flex-col rounded-xl border border-[rgba(196,171,228,0.14)] bg-[#090517] p-4 sm:p-5 lg:col-span-5">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#FFFFFF]">
            <FileText className="h-4 w-4 text-[#C4ABE4]" />
            Sample Workspace Corpus
          </div>
          <p className="mt-1 text-xs text-[#70648A]">
            Click any document or citation badge to inspect the exact source passage.
          </p>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {SAMPLE_CORPUS.map((doc) => {
              const active = doc.id === activeDoc.id;
              return (
                <button
                  key={doc.id}
                  type="button"
                  onClick={() => setActiveDocId(doc.id)}
                  className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-medium transition ${
                    active
                      ? "border-[#C4ABE4]/60 bg-[#26164A] text-[#FFFFFF]"
                      : "border-[rgba(196,171,228,0.12)] bg-[#030108] text-[#A89DC2] hover:text-[#FFFFFF]"
                  }`}
                >
                  {doc.name} <span className="text-[#70648A]">{doc.version}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex-1 space-y-3 overflow-y-auto">
            {activeDoc.passages.map((p) => {
              const isHighlighted = highlightedPassageId === p.id;
              return (
                <div
                  key={p.id}
                  className={`rounded-xl border p-3.5 transition ${
                    isHighlighted
                      ? "border-[#C4ABE4] bg-[#26164A]/90 shadow-[0_0_24px_-8px_rgba(196,171,228,0.5)]"
                      : "border-[rgba(196,171,228,0.12)] bg-[#030108]/85"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-[10px] text-[#C4ABE4]">
                      {p.id}
                    </span>
                    {isHighlighted && (
                      <span className="rounded-full bg-[#8B5CF6]/25 px-2 py-0.5 font-mono text-[9.5px] text-[#EDE5FA]">
                        CITED SOURCE
                      </span>
                    )}
                  </div>
                  <div className="mt-1 text-xs font-semibold text-[#FFFFFF]">
                    {p.title}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#A89DC2]">
                    {p.content}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
